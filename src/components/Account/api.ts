"use client"

import { solveChallenge } from "altcha-lib"
import { deriveKey } from "altcha-lib/algorithms/web/pbkdf2"

import { fetchInTime, withTrailingSlash } from "@/lib/utils/api-path"

import { authClient } from "@/lib/auth/client"

/** Must match `CHALLENGE_HEADER` in `src/lib/auth/challenge.ts` */
export const CHALLENGE_HEADER = "x-altcha"

/** Must match `TIME_ZONE_HEADER` in `src/lib/courses/server/api.ts` */
const TIME_ZONE_HEADER = "x-time-zone"

/**
 * Solves the server's proof-of-work challenge (about a second of compute)
 * for a sign-in that may create an account. Returns the header value.
 */
export const solveAccountChallenge = async () => {
  const response = await fetchInTime("/api/account/challenge/", undefined, true)
  const challenge = await response.json()
  const solution = await solveChallenge({ challenge, deriveKey })
  if (!solution) throw new Error("Challenge not solved")
  return btoa(JSON.stringify({ challenge, solution }))
}

let sessionRequest: Promise<boolean> | null = null

/**
 * A session to verify lessons with: the visitor's own, or else a guest
 * account made now, which nothing on the page shows. False when neither works
 */
export const ensureSession = () =>
  (sessionRequest ??= (async () => {
    const { data, error: unknown } = await authClient.getSession()
    if (data) return true
    // There may be a session, which a guest's would replace
    if (unknown) return false
    const { error } = await authClient.signIn.anonymous({
      fetchOptions: {
        headers: { [CHALLENGE_HEADER]: await solveAccountChallenge() },
      },
    })
    return !error
  })()
    .catch(() => false)
    .finally(() => {
      sessionRequest = null
    }))

/** Lets a guest account being made finish first, so a sign-in replaces it */
export const settleSession = async () => {
  await sessionRequest
}

/** Resetting progress also deletes a guest account's copy of it */
export const forgetGuest = async () => {
  try {
    const { data } = await authClient.getSession()
    if (data?.user.isAnonymous) await authClient.deleteAnonymousUser()
  } catch {
    // Offline: the guest goes with the sweep once its session ends
  }
}

export interface ApiResult<T> {
  ok: boolean
  status: number
  data: T | null
}

/**
 * POSTs the server can take twice: a second exam start resumes the attempt,
 * an unused lesson token expires and a used one is refused
 */
const REPEATABLE = [
  "/api/courses/exams/start",
  "/api/courses/lessons/start",
  "/api/courses/lessons/complete",
]

/** JSON request to a same-origin API; status 0 when no answer comes in time */
export const requestJson = async <T>(
  path: string,
  body?: unknown,
  headers: Record<string, string> = {}
): Promise<ApiResult<T>> => {
  try {
    const response = await fetchInTime(
      withTrailingSlash(path),
      {
        method: body === undefined ? "GET" : "POST",
        headers: {
          "content-type": "application/json",
          // Daily limits follow the learner's own calendar day
          [TIME_ZONE_HEADER]: Intl.DateTimeFormat().resolvedOptions().timeZone,
          ...headers,
        },
        body: body === undefined ? undefined : JSON.stringify(body),
      },
      body === undefined || REPEATABLE.includes(path)
    )
    // The session ended (expired, or revoked elsewhere): have the page
    // re-read it, so account UI shows signed out instead of failing quietly
    if (response.status === 401) authClient.$store.notify("$sessionSignal")
    const data = (await response.json().catch(() => null)) as T | null
    return { ok: response.ok, status: response.status, data }
  } catch {
    return { ok: false, status: 0, data: null }
  }
}

/**
 * A refusal because the session is too old for a sensitive change (Better
 * Auth's `freshAge`): confirming it's you, then trying again, gets through.
 * Takes a Better Auth client result or an `ApiResult`.
 */
export const needsFreshSession = (result: unknown) => {
  const { error, data } = (result ?? {}) as {
    error?: { code?: unknown } | null
    data?: { code?: unknown } | null
  }
  const code = error?.code ?? data?.code
  return code === "SESSION_NOT_FRESH" || code === "SESSION_EXPIRED"
}

/** A passkey prompt the person closed or let time out: not an error to show */
export const isCancelled = (error: unknown) =>
  error instanceof DOMException &&
  (error.name === "NotAllowedError" || error.name === "AbortError")
