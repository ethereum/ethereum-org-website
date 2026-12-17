import { BASE_ERROR_CODES, betterAuth } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import {
  APIError,
  createAuthEndpoint,
  createAuthMiddleware,
  getIP,
  getSessionFromCtx,
  sessionMiddleware,
} from "better-auth/api"
import { anonymous } from "better-auth/plugins/anonymous"
import { siwe } from "better-auth/plugins/siwe"
import type {
  BetterAuthPlugin,
  BetterAuthRateLimitOptions,
} from "better-auth/types"
import { and, eq, exists, gt, inArray, lt, sql } from "drizzle-orm"
import { createHmac, randomBytes } from "node:crypto"
import { passkey } from "@better-auth/passkey"

import { CHALLENGE_HEADER, redeemChallenge } from "./challenge"
import { generateDisplayName } from "./display-name"
import { checkDisplayName } from "./name-filter"
import { AUTH_DOMAIN, AUTH_HOST, AUTH_ORIGIN } from "./origin"
import { verifyWalletSignature } from "./verify-wallet"
import {
  countSignInMethods,
  isFreshSession,
  walletLinking,
} from "./wallet-linking"

import { adoptGuestProgress } from "@/lib/courses/server/guest"
import { getDb } from "@/lib/db"
import * as schema from "@/lib/db/schema"

/** Label a password manager shows for a passkey made before any account exists */
const PASSKEY_USER_NAME = "ethereum.org learner"

/** Adding a passkey: to the signed-in account, or else starting one */
const PASSKEY_REGISTRATION_PATHS = [
  "/passkey/generate-register-options",
  "/passkey/verify-registration",
]

/** Changes a stolen session mustn't make without a recent sign-in */
const FRESH_SESSION_PATHS = [
  "/passkey/delete-passkey",
  "/revoke-session",
  "/revoke-sessions",
  "/revoke-other-sessions",
]

const DAY_SECONDS = 24 * 60 * 60

/** Sign-ins that replace this browser's session with an account's */
const ACCOUNT_SIGN_IN_PATHS = ["/siwe/verify", "/passkey/verify-authentication"]

/** How long a guest account outlives its last session, then goes */
const GUEST_GRACE_DAYS = 7

/** At most this many guests a sweep, at most once an hour per instance */
const GUEST_SWEEP_BATCH = 200
const GUEST_SWEEP_EVERY_MS = 60 * 60_000
let lastGuestSweep = 0

/**
 * Guests no one can reach any more: without a live session there's no way
 * back in (no passkey or wallet), and the browser keeps its own copy.
 * Best effort: a failed sweep never fails a sign-in
 */
const sweepGuests = async (logger: {
  error: (message: string, ...args: unknown[]) => void
}) => {
  if (Date.now() - lastGuestSweep < GUEST_SWEEP_EVERY_MS) return
  lastGuestSweep = Date.now()
  const { session, user } = schema
  const cutoff = sql`now() - make_interval(days => ${GUEST_GRACE_DAYS})`
  const db = getDb()
  const unreachable = db
    .select({ id: user.id })
    .from(user)
    .where(
      and(
        eq(user.isAnonymous, true),
        lt(user.createdAt, cutoff),
        sql`not ${exists(
          db
            .select({ id: session.id })
            .from(session)
            .where(
              and(
                eq(session.userId, user.id),
                sql`${session.expiresAt} > ${cutoff}`
              )
            )
        )}`
      )
    )
    .limit(GUEST_SWEEP_BATCH)
  try {
    await db.delete(user).where(inArray(user.id, unreachable))
  } catch (error) {
    logger.error("Guest sweep failed", error)
  }
}

const bucketKey = (key: string) =>
  createHmac("sha256", process.env.LEARNER_AUTH_SECRET ?? "")
    .update(key)
    .digest("hex")

/** Counts one request in a bucket and returns the bucket after it, atomically */
const countBucket = async (key: string, window: number) => {
  const { authRateLimit } = schema
  const expired = sql`${authRateLimit.resetsAt} <= now()`
  const [bucket] = await getDb()
    .insert(authRateLimit)
    .values({
      key: bucketKey(key),
      count: 1,
      resetsAt: sql`now() + make_interval(secs => ${window})`,
    })
    .onConflictDoUpdate({
      target: authRateLimit.key,
      set: {
        count: sql`case when ${expired} then 1 else ${authRateLimit.count} + 1 end`,
        resetsAt: sql`case when ${expired} then excluded.resets_at else ${authRateLimit.resetsAt} end`,
      },
    })
    .returning({
      count: authRateLimit.count,
      resetsAt: authRateLimit.resetsAt,
    })
  // A window just began: sweep out every bucket whose window is over
  if (bucket.count === 1)
    await getDb()
      .delete(authRateLimit)
      .where(lt(authRateLimit.resetsAt, sql`now()`))
  return bucket
}

/**
 * Per-address request buckets in Postgres, so the limit holds across
 * serverless instances. Keys are HMACs, and a bucket is deleted once its
 * window ends: nothing about who asked outlives the limit
 */
const rateLimitStorage: NonNullable<
  BetterAuthRateLimitOptions["customStorage"]
> = {
  consume: async (key, { window, max }) => {
    // No trusted address (missing proxy header): don't pool everyone together
    if (key.startsWith("no-trusted-ip|"))
      return { allowed: true, retryAfter: null }
    const bucket = await countBucket(key, window)
    return bucket.count <= max
      ? { allowed: true, retryAfter: null }
      : {
          allowed: false,
          retryAfter: Math.max(
            1,
            Math.ceil((bucket.resetsAt.getTime() - Date.now()) / 1000)
          ),
        }
  },
}

/** Netlify's own client address header, which a client can't set */
const IP_OPTIONS = {
  advanced: { ipAddress: { ipAddressHeaders: ["x-nf-client-connection-ip"] } },
}

/** The same per-address limit, for course routes outside Better Auth */
export const withinRateLimit = async (
  request: Request,
  path: string,
  rule: { window: number; max: number }
) => {
  // As Better Auth's own limiter keys it: an IPv6 address by its /64
  const ip = getIP(request, IP_OPTIONS) ?? "no-trusted-ip"
  const { allowed } = await rateLimitStorage.consume(`${ip}|${path}`, rule)
  return allowed
}

/** One limit for everyone, which changing addresses can't get around; logs
 * once per window when it's first reached */
export const withinSiteLimit = async (
  path: string,
  rule: { window: number; max: number }
) => {
  const { count } = await countBucket(`site|${path}`, rule.window)
  if (count === rule.max + 1)
    console.error(`Site-wide limit reached for ${path}`)
  return count <= rule.max
}

/** Requests a minute from one address: roomy enough for a classroom behind
 * one school address, tight enough to stop a script */
const SIGN_IN_PER_MINUTE = 120

/** New accounts from one address, per hour and per day: a class signing up
 * together fits, a script making accounts in a loop doesn't */
const NEW_ACCOUNT_RULES = [
  { window: 60 * 60, max: 40 },
  { window: DAY_SECONDS, max: 100 },
]

/** New accounts an hour across the whole site: past the first, an error is
 * logged; past the second (well beyond a few addresses), sign-ups pause */
const NEW_ACCOUNTS_ALERT_PER_HOUR = 100
const NEW_ACCOUNTS_PER_HOUR = 1000
const SITE_KEY = "site|new-account"

/** A bucket's count in its current window (counts nothing) */
const bucketCount = async (key: string) => {
  const { authRateLimit } = schema
  const [bucket] = await getDb()
    .select({ count: authRateLimit.count })
    .from(authRateLimit)
    .where(
      and(
        eq(authRateLimit.key, bucketKey(key)),
        gt(authRateLimit.resetsAt, sql`now()`)
      )
    )
  return bucket?.count ?? 0
}

/**
 * Refuses a new account over any limit; signing in to an existing account
 * never counts. Read before a passkey is made, so a refusal then leaves
 * none on the device; counted as the account is created. The site-wide cap
 * also covers requests without a trusted address
 */
const limitNewAccounts = async (
  ctx: {
    request?: Request
    headers?: Headers
    context: { logger: { error: (message: string) => void } }
  } | null,
  { count }: { count: boolean }
) => {
  const from = ctx?.request ?? ctx?.headers
  const ip = from ? getIP(from, IP_OPTIONS) : null
  const buckets = [
    ...(ip
      ? NEW_ACCOUNT_RULES.map((rule) => ({
          key: `${ip}|new-account|${rule.window}`,
          rule,
        }))
      : []),
    {
      key: SITE_KEY,
      rule: { window: 60 * 60, max: NEW_ACCOUNTS_PER_HOUR },
    },
  ]
  const refuse = (key: string) => {
    if (key === SITE_KEY)
      ctx?.context.logger.error("New account cap reached; sign-ups paused")
    throw new APIError("TOO_MANY_REQUESTS", {
      message: "Too many new accounts, try again later",
    })
  }
  for (const { key, rule } of buckets)
    if ((await bucketCount(key)) >= rule.max) refuse(key)
  if (!count) return
  // Counting re-checks, so sign-ups arriving together can't pass the limit;
  // each count goes to one request, so the alert logs once an hour
  for (const { key, rule } of buckets) {
    const { count: total } = await countBucket(key, rule.window)
    if (total > rule.max) refuse(key)
    if (key === SITE_KEY && total === NEW_ACCOUNTS_ALERT_PER_HOUR)
      ctx?.context.logger.error("Unusually many new accounts this hour")
  }
}

/**
 * The account's sessions for its settings page, with dates only. Better
 * Auth's own list hands out every session's token, so it needs a fresh
 * sign-in
 */
const sessionList = () =>
  ({
    id: "session-list",
    endpoints: {
      listAccountSessions: createAuthEndpoint(
        "/sessions/list",
        { method: "GET", use: [sessionMiddleware] },
        async (ctx) => {
          const { session, user } = ctx.context.session
          const now = Date.now()
          const sessions = await ctx.context.internalAdapter.listSessions(
            user.id
          )
          return ctx.json(
            sessions
              .filter(({ expiresAt }) => new Date(expiresAt).getTime() > now)
              .map(({ id, createdAt }) => ({
                id,
                createdAt,
                current: id === session.id,
              }))
              // This one first, then the newest
              .sort(
                (a, b) =>
                  Number(b.current) - Number(a.current) ||
                  new Date(b.createdAt).getTime() -
                    new Date(a.createdAt).getTime()
              )
          )
        }
      ),
    },
  }) satisfies BetterAuthPlugin

/** Sign-ins that can create an account answer a proof-of-work challenge first */
const requireChallenge = async (headers: Headers | undefined) => {
  if (!(await redeemChallenge(headers?.get(CHALLENGE_HEADER) ?? null)))
    throw new APIError("FORBIDDEN", { message: "Challenge required" })
}

const createAuth = () =>
  betterAuth({
    baseURL: AUTH_ORIGIN,
    secret: process.env.LEARNER_AUTH_SECRET,
    database: drizzleAdapter(getDb(), { provider: "pg", schema }),
    telemetry: { enabled: false },
    // Generous per-address limits (a school or office shares one address);
    // account creation also needs the proof-of-work challenge
    rateLimit: {
      enabled: true,
      window: 60,
      max: 600,
      customStorage: rateLimitStorage,
      customRules: {
        // Every page load asks; it writes nothing
        "/get-session": false,
        // Unauthenticated, and each writes a row
        "/siwe/nonce": { window: 60, max: SIGN_IN_PER_MINUTE },
        "/siwe/verify": { window: 60, max: SIGN_IN_PER_MINUTE },
        "/passkey/*": { window: 60, max: SIGN_IN_PER_MINUTE },
        // Better Auth's default here is 3 per 10 seconds
        "/sign-in/*": { window: 60, max: SIGN_IN_PER_MINUTE },
      },
    },
    advanced: {
      ipAddress: IP_OPTIONS.advanced.ipAddress,
    },
    // Rolling: a day of use pushes expiry 60 days out again, so active
    // learners stay signed in. Sensitive actions want a sign-in within
    // `freshAge` (a day) and ask to confirm otherwise
    session: { expiresIn: 60 * DAY_SECONDS, updateAge: DAY_SECONDS },
    user: {
      additionalFields: {
        // The browser's last reported IANA zone, for daily limits; set by
        // the course API, not by the learner
        timeZone: { type: "string", required: false, input: false },
      },
      deleteUser: { enabled: true },
    },
    databaseHooks: {
      // Every new account is rate limited, then starts with a generated name
      // the sign-in dialog offers to change (never a wallet's address)
      user: {
        create: {
          before: async (user, ctx) => {
            await limitNewAccounts(ctx, { count: true })
            return { data: { ...user, name: generateDisplayName() } }
          },
        },
      },
      session: {
        create: {
          // Sessions don't need to know where or on what device someone is
          before: async (session) => ({
            data: { ...session, ipAddress: null, userAgent: null },
          }),
        },
      },
    },
    hooks: {
      before: createAuthMiddleware(async (ctx) => {
        // A guest account verifies lessons for someone who hasn't signed in
        if (ctx.path === "/sign-in/anonymous") {
          if (await getSessionFromCtx(ctx, { disableRefresh: true }))
            throw new APIError("FORBIDDEN", { message: "Already signed in" })
          await requireChallenge(ctx.headers)
        }
        if (PASSKEY_REGISTRATION_PATHS.includes(ctx.path)) {
          const session = await getSessionFromCtx(ctx)
          // Signed in, the passkey joins the account: only soon after a
          // sign-in, so a stolen session can't add one of its own. A guest's
          // first passkey makes the guest a real account
          if (
            session &&
            !session.user.isAnonymous &&
            !isFreshSession(ctx, session)
          )
            throw APIError.from("FORBIDDEN", BASE_ERROR_CODES.SESSION_NOT_FRESH)
          if (!session && ctx.path === "/passkey/verify-registration")
            await requireChallenge(ctx.headers)
          if (!session && ctx.path === "/passkey/generate-register-options")
            await limitNewAccounts(ctx, { count: false })
        }
        if (ctx.path === "/siwe/verify") await requireChallenge(ctx.headers)
        // Signed in, a passkey sign-in confirms it's you: it can't switch to
        // another account (signing out comes first)
        if (ctx.path === "/passkey/verify-authentication") {
          const session = await getSessionFromCtx(ctx, { disableRefresh: true })
          const credentialID = ctx.body?.response?.id
          if (
            session &&
            !session.user.isAnonymous &&
            typeof credentialID === "string"
          ) {
            const used = await ctx.context.adapter.findOne<{ userId: string }>({
              model: "passkey",
              where: [{ field: "credentialID", value: credentialID }],
            })
            if (used && used.userId !== session.user.id)
              throw new APIError("FORBIDDEN", {
                message: "This passkey belongs to another account",
              })
          }
        }
        // The message is the problem's code; the client words it
        if (ctx.path === "/update-user" && ctx.body?.name !== undefined) {
          const problem =
            typeof ctx.body.name === "string"
              ? checkDisplayName(ctx.body.name)
              : "characters"
          if (problem) throw new APIError("BAD_REQUEST", { message: problem })
        }
        if (FRESH_SESSION_PATHS.includes(ctx.path)) {
          const session = await getSessionFromCtx(ctx)
          if (session && !isFreshSession(ctx, session))
            throw APIError.from("FORBIDDEN", BASE_ERROR_CODES.SESSION_NOT_FRESH)
        }
        if (ctx.path === "/passkey/delete-passkey") {
          const session = await getSessionFromCtx(ctx)
          if (
            session &&
            (await countSignInMethods(ctx.context.adapter, session.user.id)) <=
              1
          )
            throw new APIError("BAD_REQUEST", {
              message: "An account needs at least one way to sign in",
            })
        }
      }),
      after: createAuthMiddleware(async (ctx) => {
        if (ctx.path === "/sign-in/anonymous" && ctx.context.newSession) {
          await sweepGuests(ctx.context.logger)
          return
        }
        const replacement = ctx.context.newSession
        if (!ACCOUNT_SIGN_IN_PATHS.includes(ctx.path) || !replacement) return
        const previous = await ctx.getSignedCookie(
          ctx.context.authCookies.sessionToken.name,
          ctx.context.secret
        )
        if (!previous || previous === replacement.session.token) return
        const before = await ctx.context.internalAdapter.findSession(previous)
        // A guest signing in: its progress joins the account, and the guest
        // (no way back into it now) goes
        if (
          before?.user.isAnonymous &&
          before.user.id !== replacement.user.id
        ) {
          const adopt = () =>
            adoptGuestProgress(before.user.id, replacement.user.id)
          try {
            // Once more on a failure: the guest's lessons have no other way in
            await adopt().catch(adopt)
            await ctx.context.internalAdapter.deleteUser(before.user.id)
          } catch (error) {
            // Signed in all the same; the guest stays until its session ends
            ctx.context.logger.error("Couldn't adopt guest progress", error)
          }
          return
        }
        // Confirming with a passkey signed in again: the new session
        // replaces the one this browser had
        if (ctx.path === "/passkey/verify-authentication")
          await ctx.context.internalAdapter.deleteSession(previous)
      }),
    },
    plugins: [
      siwe({
        domain: AUTH_DOMAIN,
        // 128 bits from the CSPRNG; viem's generateSiweNonce uses Math.random
        getNonce: async () => randomBytes(16).toString("hex"),
        verifyMessage: verifyWalletSignature,
      }),
      passkey({
        rpID: AUTH_HOST,
        rpName: "ethereum.org",
        origin: AUTH_ORIGIN,
        registration: {
          // A passkey can start an account, not only join a signed-in one
          requireSession: false,
          resolveUser: () => ({
            id: crypto.randomUUID(),
            name: PASSKEY_USER_NAME,
          }),
          // Signed in: the passkey joins that account. Otherwise create one
          afterVerification: async ({ ctx, user }) => {
            // The adapter's type leaves out plugin fields
            const existing = (await ctx.context.internalAdapter.findUserById(
              user.id
            )) as { id: string; isAnonymous?: boolean | null } | null
            if (existing) {
              // A guest's first passkey makes it the account. Its sessions
              // end (a fresh one follows), so a copied guest cookie can't
              // walk into the account
              if (existing.isAnonymous) {
                await ctx.context.internalAdapter.deleteUserSessions(
                  existing.id
                )
                await ctx.context.internalAdapter.updateUser(existing.id, {
                  isAnonymous: false,
                })
              }
              return
            }
            const created = await ctx.context.internalAdapter.createUser(
              {
                // Replaced by the `user.create` hook
                name: PASSKEY_USER_NAME,
                email: `${user.id}@passkey.placeholder.invalid`,
                emailVerified: false,
              },
              { method: "passkey" }
            )
            return { userId: created.id }
          },
        },
      }),
      walletLinking(),
      sessionList(),
      // Guests get a generated name from the `user.create` hook too
      anonymous({
        // The plugin's hook runs after the one above on passkey sign-ins,
        // with nothing left to move unless that failed: then it tries again
        // before the plugin deletes the guest. A failure never fails the
        // sign-in; the browser's own copy still joins, unverified
        onLinkAccount: async ({ anonymousUser, newUser, ctx }) => {
          try {
            await adoptGuestProgress(anonymousUser.user.id, newUser.user.id)
          } catch (error) {
            ctx.context.logger.error("Couldn't adopt guest progress", error)
          }
        },
      }),
    ],
  })

let auth: ReturnType<typeof createAuth> | undefined

/** Created on first use, so deploys without a learner database never connect */
export const getAuth = () => (auth ??= createAuth())

/** The signed-in user for an API request, or null */
export const getSessionUser = async (request: Request) => {
  const session = await getAuth().api.getSession({ headers: request.headers })
  return session?.user ?? null
}
