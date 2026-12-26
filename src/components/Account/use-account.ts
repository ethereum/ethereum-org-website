"use client"

import { useTranslations } from "next-intl"

import { authClient } from "@/lib/auth/client"
import {
  DISPLAY_NAME_MAX,
  DISPLAY_NAME_MIN,
  type DisplayNameProblem,
  displayNameProblem,
  normalizeDisplayName,
} from "@/lib/auth/display-name"

export type AccountUser = NonNullable<
  ReturnType<typeof authClient.useSession>["data"]
>["user"]

type AccountStatus = "loading" | "unavailable" | "signed-out" | "signed-in"

// Last settled answer for the page. The session refetches whenever the
// window regains focus, and its pending state then would hide account UI
let settled: AccountStatus | null = null
let settledUser: AccountUser | null = null
// The last session check got no answer at all (stalled, or offline)
let unanswered = false
// Signed in at some point on this page: signed out later, the session ended
let wasSignedIn = false

/**
 * The visitor's account. `unavailable` where the deploy has no learner
 * database (the auth API answers 404), so callers hide account UI entirely.
 * `ended`: signed out after being signed in on this page (the session
 * expired, was revoked, or was signed out in another tab), so callers can
 * say so instead of showing a first visit's sign-in offer. A guest account
 * (`guest`, made to verify lessons) is signed out everywhere else.
 * `unreachable`: `unavailable` because the session check got no answer, so
 * `refetch` may still find an account.
 */
export const useAccount = () => {
  const { data, isPending, error, refetch } = authClient.useSession()
  const live: AccountStatus = isPending
    ? "loading"
    : error
      ? error.status === 401
        ? "signed-out"
        : // A failed refetch (offline for a moment) keeps the last answer
          error.status === 404 || !settled
          ? "unavailable"
          : settled
      : data && !data.user.isAnonymous
        ? "signed-in"
        : "signed-out"
  if (live !== "loading") {
    settled = live
    unanswered = !!error && !error.status
    settledUser = live === "signed-in" ? (data?.user ?? null) : null
  }
  if (live === "signed-in") wasSignedIn = true
  const status = live === "loading" && settled ? settled : live
  const user =
    live === "loading"
      ? settledUser
      : live === "signed-in"
        ? (data?.user ?? null)
        : null
  const ended = wasSignedIn && status === "signed-out"
  const guest = live === "signed-out" && !!data?.user.isAnonymous
  const unreachable = status === "unavailable" && unanswered
  return { status, user, ended, guest, unreachable, refetch } as const
}

const NAME_PROBLEMS: DisplayNameProblem[] = [
  "length",
  "characters",
  "link",
  "reserved",
  "language",
]

/**
 * Saves a display name, checked here first and again on the server (which
 * also filters words). Resolves to the refusal's wording, or null once saved
 */
export const useSaveDisplayName = () => {
  const t = useTranslations("component-account")
  const { refetch } = useAccount()
  const limits = { min: DISPLAY_NAME_MIN, max: DISPLAY_NAME_MAX }

  return async (draft: string): Promise<string | null> => {
    const name = normalizeDisplayName(draft)
    const problem = displayNameProblem(name)
    if (problem) return t(`account-name-${problem}`, limits)
    const result = await authClient.updateUser({ name })
    if (result.error) {
      const code = result.error.message as DisplayNameProblem
      return NAME_PROBLEMS.includes(code)
        ? t(`account-name-${code}`, limits)
        : t("account-error")
    }
    refetch()
    return null
  }
}
