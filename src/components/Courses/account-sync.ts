"use client"

import { useEffect, useMemo, useState, useSyncExternalStore } from "react"

import { ensureSession, requestJson } from "@/components/Account/api"
import { useAccount } from "@/components/Account/use-account"

import { withTrailingSlash } from "@/lib/utils/api-path"

import {
  clearAccountHint,
  COURSE_ACCOUNT_KEY,
  COURSE_ACCOUNT_USER_KEY,
  COURSE_SYNC_PENDING_KEY,
  COURSE_UNSAVED_KEY,
  flagProgress,
  isProgressOutdated,
  markProgressOutdated,
  readStoredProgress,
  writeStoredProgress,
} from "./progress-storage"
import type { CourseProgress } from "./useCourseProgress"

import { authClient } from "@/lib/auth/client"
import { lessonProgressKey } from "@/lib/courses/constants"
import {
  EMPTY_PROGRESS,
  hasAnyProgress,
  isNewerProgress,
  mergeProgress,
  type ProgressState,
  withAccountProgress,
} from "@/lib/courses/progress"
import {
  type AccountStreak,
  joiningDays,
  unconfirmedDays,
} from "@/lib/courses/streak"

/** The account's progress; its streak is worked out from every device's days */
export interface ServerProgress extends AccountStreak {
  /** The signed-in account's id */
  account: string
  /** The progress record saved from the account's devices, if any yet */
  state: ProgressState | null
  lessons: {
    courseId: string
    lessonId: string
    verified: boolean
    accuracy: number
    completedAt: string
  }[]
  masteries: {
    courseId: string
    verified: boolean
    score: number
    passedAt: string
  }[]
  attemptsLeft: Record<string, number>
  verifiedXp: number
}

/** The account's answer to an upload: its record with this one merged in */
interface SavedProgress extends AccountStreak {
  state: ProgressState
}

const IMPORT_PATH = "/api/courses/progress/import"

const writeLocal = (progress: CourseProgress | null) => {
  writeStoredProgress(progress)
  flagProgress(!!progress && hasAnyProgress(progress))
}

/** Lessons and trophies the server recorded (e.g. graded there) as progress */
const fromRecords = ({
  lessons,
  masteries,
}: ServerProgress): ProgressState => ({
  ...EMPTY_PROGRESS,
  lessons: Object.fromEntries(
    lessons.map(({ courseId, lessonId, accuracy, completedAt }) => [
      lessonProgressKey(courseId, lessonId),
      { completedAt, accuracy },
    ])
  ),
  exams: Object.fromEntries(
    masteries.map(({ courseId, score, passedAt }) => [
      courseId,
      { best: score, passedAt },
    ])
  ),
})

/**
 * Progress saved here that the account hasn't stored yet: whose it is, and
 * an id that changes with every save, so an upload only clears what it
 * carried. Kept in storage, so it outlives the tab until the upload lands.
 */
interface PendingUpload {
  account: string
  id: number
}

const readPending = (): PendingUpload | null => {
  try {
    return JSON.parse(
      window.localStorage.getItem(COURSE_SYNC_PENDING_KEY) ?? "null"
    )
  } catch {
    return null
  }
}

const markPending = (account: string) => {
  try {
    window.localStorage.setItem(
      COURSE_SYNC_PENDING_KEY,
      JSON.stringify({ account, id: Math.random() } satisfies PendingUpload)
    )
  } catch {
    // Storage blocked: the upload still runs, just not again after a reload
  }
}

/** Forgets the pending upload; with `id`, only if nothing was saved since */
export const clearPendingUpload = (id?: number) => {
  if (id === undefined || readPending()?.id === id)
    try {
      window.localStorage.removeItem(COURSE_SYNC_PENDING_KEY)
    } catch {
      // Storage blocked: nothing was kept
    }
}

/** Progress set aside by account, from sessions that ended before it saved */
type UnsavedProgress = Record<string, CourseProgress>

const readUnsaved = (): UnsavedProgress => {
  try {
    return JSON.parse(window.localStorage.getItem(COURSE_UNSAVED_KEY) ?? "{}")
  } catch {
    return {}
  }
}

const writeUnsaved = (unsaved: UnsavedProgress) => {
  try {
    if (Object.keys(unsaved).length)
      window.localStorage.setItem(COURSE_UNSAVED_KEY, JSON.stringify(unsaved))
    else window.localStorage.removeItem(COURSE_UNSAVED_KEY)
  } catch {
    // Storage full or blocked: it can't be kept
  }
}

/** Sets aside progress its account never got, joining any already set aside for it */
const keepUnsaved = (account: string, progress: CourseProgress) => {
  const unsaved = readUnsaved()
  const earlier = unsaved[account]
  unsaved[account] = earlier ? mergeProgress(progress, earlier) : progress
  writeUnsaved(unsaved)
}

const signedInHere = () => {
  try {
    return !!window.localStorage.getItem(COURSE_ACCOUNT_KEY)
  } catch {
    return false
  }
}

/** The account this page synced with; uploads only happen while it's set */
let syncedAccount: string | null = null
let syncedAt = 0
let syncing: Promise<ServerProgress | null> | null = null
let syncInFlight = false
let pushing: Promise<boolean> | null = null
/** Bumped on every release, so a sync still out from before can't restore it */
let releases = 0
let pushAgain = false

const RETRY_MS = 2_000
const MAX_RETRY_MS = 5 * 60_000
/** A tab coming back after this long pulls the account's progress again */
const STALE_MS = 60_000
/** Beacons carry 64 KiB at most */
const BEACON_MAX = 60_000

let retryTimer: ReturnType<typeof setTimeout> | undefined
let retries = 0

// Pulls and uploads take turns, so an answer the account gave before an
// upload landed can't overwrite the newer one that upload brought back
let turn: Promise<unknown> = Promise.resolve()
const exclusive = <T>(step: () => Promise<T>) => {
  const run = turn.then(step, step)
  turn = run.catch(() => undefined)
  return run
}

const stopRetrying = () => {
  clearTimeout(retryTimer)
  retryTimer = undefined
  retries = 0
}

const scheduleRetry = () => {
  if (retryTimer || !readPending() || !signedInHere()) return
  const delay = Math.min(MAX_RETRY_MS, RETRY_MS * 2 ** retries++)
  retryTimer = setTimeout(() => {
    retryTimer = undefined
    void flushProgress()
  }, delay)
}

const upload = (progress: CourseProgress) => {
  const { account: _, ...state } = progress
  return requestJson<SavedProgress>(IMPORT_PATH, state)
}

/**
 * The account's answer to an upload, onto whatever was saved here since:
 * records merge, the days it confirmed leave, and the streak is the
 * account's, extended by any days still waiting
 */
const applySaved = (
  account: string,
  saved: SavedProgress,
  sent: CourseProgress
) => {
  const current = readStoredProgress()
  if (current?.account !== account) return
  writeLocal(
    withAccountProgress(
      current,
      saved,
      unconfirmedDays(current.days, sent.days)
    )
  )
}

/** One upload of this browser's progress, if the account lacks some of it */
const pushOnce = () =>
  exclusive(async () => {
    const account = syncedAccount
    const pending = readPending()
    if (isProgressOutdated()) return true
    if (!account || !pending) return !pending
    const progress = readStoredProgress()
    // Left by another account, or replaced since: nothing of this one's to save
    if (pending.account !== account || progress?.account !== account) {
      clearPendingUpload()
      return true
    }
    const { ok, status, data } = await upload(progress)
    if (!ok || !data) {
      // The session ended: what's here stays for the next sign-in to it
      if (status === 401) {
        syncedAccount = null
        clearAccountHint()
      }
      return false
    }
    applySaved(account, data, progress)
    clearPendingUpload(pending.id)
    return true
  })

/** Uploads one at a time, so an older answer can't land after a newer one */
const push = (): Promise<boolean> => {
  if (pushing) {
    pushAgain = true
    return pushing
  }
  pushing = (async () => {
    try {
      let ok = true
      do {
        pushAgain = false
        ok = await pushOnce()
      } while (ok && pushAgain)
      if (ok) retries = 0
      else scheduleRetry()
      return ok
    } finally {
      pushing = null
    }
  })()
  return pushing
}

/**
 * Leaving the page with an upload still owed: sends it on its way. Nothing
 * answers, so the pending mark stays and the next visit sends it again.
 */
const beaconPending = () => {
  const account = syncedAccount
  const progress = readStoredProgress()
  if (isProgressOutdated()) return
  if (!account || readPending()?.account !== account) return
  if (progress?.account !== account || !navigator.sendBeacon) return
  const { account: _, ...state } = progress
  const body = JSON.stringify(state)
  if (body.length < BEACON_MAX)
    navigator.sendBeacon(withTrailingSlash(IMPORT_PATH), body)
}

const onVisibility = () => {
  if (document.visibilityState === "hidden") return beaconPending()
  if (!signedInHere()) return
  // Back after a while: other devices may have moved on
  if (Date.now() - syncedAt > STALE_MS) void syncProgress(true)
  else if (readPending()) {
    stopRetrying()
    void flushProgress()
  }
}

const onOnline = () => {
  if (!readPending()) return
  stopRetrying()
  void flushProgress()
}

let listening = false
const listen = () => {
  if (listening) return
  listening = true
  window.addEventListener("online", onOnline)
  document.addEventListener("visibilitychange", onVisibility)
}

/**
 * Account progress down, browser progress up. This browser's progress joins
 * the account unless it belongs to another account, which it then replaces.
 * The streak shown is the account's, worked out from every device's days,
 * plus this browser's days still on their way. Reuses a sync from the last
 * minute unless `force`d, e.g. right after signing in.
 */
export const syncProgress = (force = false) => {
  const fresh = syncInFlight || Date.now() - syncedAt < STALE_MS
  if (syncing && fresh && !force) return syncing
  listen()
  syncInFlight = true
  const run = pull().finally(() => {
    if (syncing === run) syncInFlight = false
  })
  syncing = run
  return run
}

/** The account's progress in, merged with this browser's, and what it lacks up */
const pull = async () => {
  const { data, owed } = await exclusive(merge)
  if (!data) scheduleRetry()
  else if (owed) {
    markPending(data.account)
    await push()
  }
  return data
}

const merge = async () => {
  const release = releases
  const { data, status } = await requestJson<ServerProgress>(
    "/api/courses/progress"
  )
  if (release !== releases) return { data: null, owed: false }
  // Signed out (the session ended) or no accounts here: forget the hint
  if (status === 401 || status === 404) {
    syncedAccount = null
    clearAccountHint()
  }
  if (!data) return { data, owed: false }
  // Saved by a later release: leave it be, and this page asks for a reload
  if (isNewerProgress(data.state) || isProgressOutdated()) {
    markProgressOutdated()
    return { data: null, owed: false }
  }
  const stored = readStoredProgress()
  // Another account's progress (its session ended here) isn't this one's
  const own = stored?.account && stored.account !== data.account ? null : stored
  // Set aside when this account's session ended before it saved: it joins
  // again like progress from before signing in
  const unsaved = readUnsaved()
  const rejoining = unsaved[data.account]
  const local: CourseProgress | null = rejoining
    ? { ...mergeProgress(rejoining, own ?? EMPTY_PROGRESS), account: undefined }
    : own
  // Joining the account (or saved before days were kept): every day of
  // its streak goes up, not only the ones it kept
  const days =
    local && (!local.account || !local.days)
      ? joiningDays(local)
      : (local?.days ?? [])
  writeLocal({
    ...mergeProgress(
      withAccountProgress(local ?? EMPTY_PROGRESS, data, days),
      fromRecords(data)
    ),
    account: data.account,
  })
  try {
    window.localStorage.setItem(COURSE_ACCOUNT_KEY, "1")
  } catch {
    // Storage blocked: the hint is only a head start on the next load
  }
  if (rejoining) {
    delete unsaved[data.account]
    writeUnsaved(unsaved)
  }
  syncedAccount = data.account
  syncedAt = Date.now()
  // Up only what the account lacks: progress joining it, days on their
  // way, or saves an earlier upload didn't get through
  const owed =
    (!!local && !local.account && hasAnyProgress(local)) ||
    days.length > 0 ||
    readPending()?.account === data.account
  return { data, owed }
}

/**
 * Saves this browser's progress to the account now, if the account lacks
 * some of it. False when that failed (offline, say); it's retried with
 * backoff, when the browser comes back online or the tab back into view,
 * and on the next page load.
 */
export const flushProgress = async (): Promise<boolean> => {
  if (!readPending()) return true
  if (syncedAccount) return push()
  if (!signedInHere()) return false
  return !!(await syncProgress(true)) && !readPending()
}

/**
 * After a lesson or exam while signed in: save the new progress to the
 * account right away, and keep trying until it gets there
 */
export const queueProgressUpload = () => {
  if (!signedInHere()) return
  const account = syncedAccount ?? readStoredProgress()?.account
  // Not synced with an account yet: the sync takes this progress along
  if (!account) return void syncProgress(true)
  markPending(account)
  void flushProgress()
}

/**
 * Signing out: the progress here is the account's, so it leaves with it.
 * Any of it that never reached the account is set aside, out of sight, until
 * the next sign-in to it. Deleting the account keeps it as this browser's own
 * progress instead. Progress that never joined the account stays as it is.
 */
export const releaseAccountProgress = (keep: boolean) => {
  const progress = readStoredProgress()
  const account = progress?.account
  const unsaved = !!account && readPending()?.account === account
  releases++
  syncedAccount = null
  syncedAt = 0
  syncing = null
  stopRetrying()
  clearAccountHint()
  clearPendingUpload()
  if (!progress || !account) return
  const { account: _, ...own } = progress
  if (keep) return writeLocal(own)
  if (unsaved) keepUnsaved(account, progress)
  writeLocal(null)
}

/**
 * A session that ended without signing out here (it expired, or was signed
 * out elsewhere) releases the account's progress just the same, so a
 * signed-out page never shows it. Mounted once, in the courses layout.
 */
export const useReleaseEndedSession = () => {
  const { status } = useAccount()
  useEffect(() => {
    if (status !== "signed-out") return
    if (!readStoredProgress()?.account && !signedInHere() && !readAccountHint())
      return
    let live = true
    // The status can be a stale answer from before a sign-in in another tab:
    // only a fresh check releases anything
    void authClient
      .getSession()
      .then(({ data, error }) => {
        const signedOut = !data || data.user.isAnonymous
        if (live && signedOut && (!error || error.status === 401))
          releaseAccountProgress(false)
      })
      .catch(() => {
        // Offline: the next check decides
      })
    return () => {
      live = false
    }
  }, [status])
}

/** Account progress for a signed-in visitor, synced on first use */
export const useServerProgress = () => {
  const { status } = useAccount()
  const [progress, setProgress] = useState<ServerProgress | null>(null)

  useEffect(() => {
    if (status !== "signed-in") {
      setProgress(null)
      return
    }
    let live = true
    void syncProgress().then((data) => live && setProgress(data))
    return () => {
      live = false
    }
  }, [status])

  return { progress }
}

/** A lesson's start token; signed out, through a guest account made first */
const startToken = async (
  courseId: string,
  lessonId: string,
  signedIn: boolean
) => {
  if (!signedIn && !(await ensureSession())) return null
  const { data } = await requestJson<{ token: string }>(
    "/api/courses/lessons/start",
    { courseId, lessonId }
  )
  return data?.token ?? null
}

/**
 * Server record of a lesson: `start` when it opens, `complete` at the end.
 * Signed out, a guest account keeps the record (made on the first lesson),
 * so lessons are verified before anyone signs in, and they join the account
 * on sign-in. Opening a lesson or Course Mastery signed in also syncs, so
 * what it awards builds on the account's latest progress, the streak from
 * other devices included.
 */
export const useLessonSession = (
  courseId: string,
  lessonId: string,
  enabled = true
) => {
  const { status } = useAccount()
  const [token, setToken] = useState<string | null>(null)
  const signedIn = status === "signed-in"
  const active = enabled && (signedIn || status === "signed-out")

  useEffect(() => {
    if (signedIn) void syncProgress()
  }, [signedIn])

  useEffect(() => {
    if (!active) return
    let live = true
    void startToken(courseId, lessonId, signedIn).then(
      (started) => live && setToken(started)
    )
    return () => {
      live = false
    }
    // Signing in mid-lesson keeps the token: it moves to the account
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, courseId, lessonId])

  const complete = (accuracy: number) => {
    if (!token) return
    void requestJson("/api/courses/lessons/complete", { token, accuracy })
    setToken(null)
  }

  /** A replay gets a fresh token */
  const restart = async () => {
    if (!active) return
    setToken(await startToken(courseId, lessonId, signedIn))
  }

  return { complete, restart }
}

interface AccountHint {
  id: string
  name: string
}

const readAccountHint = () => {
  try {
    return window.localStorage.getItem(COURSE_ACCOUNT_USER_KEY)
  } catch {
    return null
  }
}
const noSubscribe = () => () => {}

/**
 * The account, plus who was signed in here last while the session check is
 * still out, so account UI shows the learner at once instead of a stand-in
 */
export const useCourseAccount = () => {
  const { status, user } = useAccount()
  const raw = useSyncExternalStore(noSubscribe, readAccountHint, () => null)
  const hint = useMemo(() => {
    try {
      return raw ? (JSON.parse(raw) as AccountHint) : null
    } catch {
      return null
    }
  }, [raw])

  useEffect(() => {
    try {
      if (status === "signed-in" && user)
        window.localStorage.setItem(
          COURSE_ACCOUNT_USER_KEY,
          JSON.stringify({ id: user.id, name: user.name } satisfies AccountHint)
        )
      else if (status === "unavailable")
        window.localStorage.removeItem(COURSE_ACCOUNT_USER_KEY)
    } catch {
      // Storage blocked: the hint is only a head start on the next load
    }
  }, [status, user])

  const shown: AccountHint | null =
    status === "signed-in" && user
      ? { id: user.id, name: user.name }
      : status === "loading"
        ? hint
        : null
  return { status, user: shown }
}
