# PR #19778 review draft

Target SHA: d2c9273f1cb3651fd672927668e7436fc8bad430. Event: COMMENT (not request-changes).
Status: VERIFIED against head (subagent pass, Nov 19). Not posted.

## Review body

Great to see accounts land on top of the courses. The server-side grading, single-use lesson tokens and no-IP stance are solid. Most comments below are about how this scales as the curriculum grows, plus a few things that are cheap to change now and expensive once real learner data exists.

**Before merge (hard to change later):**
- Migrations run against the live DB before `next build` (prepare.ts)
- Provisioner credential reachable from preview builds (prepare.ts)
- `timestamp` without time zone on the timing columns (courses-schema.ts)
- Returning to the exam page after finishing spends a daily attempt (exam-gate.tsx)

**Scaling / performance (grows with every course):**
- Full `page-courses` namespace (~124 KB gz per load) shipped to every courses page
- All ~60 widgets statically bundled into every lesson

**Worth a decision:**
- Encrypted exam key: protection vs maintenance cost
- Abuse controls (rate limit off, PoW difficulty, redeem race)
- Public uncached leaderboard + unbounded `course_lesson_session`
- Progress blob versioning
- robots.txt `Disallow` + `noindex` on the same URLs

Inline comments below.

---

## Inline comments

### 1. `app/[locale]/courses/[course]/[lesson]/page.tsx:35`

Every courses page passes the entire `page-courses` namespace to the client `I18nProvider`: 486 KB raw / ~124 KB gzipped, 4,335 keys, of which a lesson uses a small fraction. `getRequiredNamespacesForPage` maps `/courses/` to the full namespace and, with only `en` present, `request.ts` merges it into every locale. That's ~124 KB gz per lesson load and again per client-side lesson change, and each new course adds ~22 KB raw to every page.

Suggestion: pass only the current course's keys (the `${courseId}-` prefix `stepKey` builds) plus the shared `page-courses-*` keys, or split the namespace per course. Note the shared keys alone are ~25 KB gz, so they may be worth trimming too. Same applies to the hub, course, exam and profile pages.

### 2. `src/components/Courses/steps/interactive-step.tsx:100`

`WIDGETS` statically imports all 58 interactive widgets (~10.5k lines plus course art), and `lesson-player` (client) imports it, so every lesson downloads and parses all of them while rendering one or two. Mobile INP is already 240–360 ms site-wide, so main-thread parse cost matters here.

Suggestion: make the components `next/dynamic(() => import(...))` entries keyed by `CourseWidgetId`. Keep the `graded` flag in a separate static map, since `isGradedWidget` (line 177) reads it without rendering.

### 3. `src/scripts/learner-db/prepare.ts:170`

Production (and dev/staging) migrations run before `next build` (`netlify.toml`: `learner-db:prepare && pnpm build`), against the live DB, while the previous deploy is still serving. A failed build or a Netlify instant rollback leaves the schema ahead of the running code. Two overlapping builds can also race; drizzle runs migrations in one transaction so the loser most likely fails its deploy rather than corrupting anything, but it's still noisy.

Suggestion: commit to expand-only (backward-compatible) migrations and write that down in `accounts.md` (ideally with a check), or run migrations as a separate step after a successful build. A `pg_advisory_lock` around `migrate` makes concurrent builds wait instead of failing.

### 4. `src/scripts/learner-db/prepare.ts:105`

Deploy-preview builds run PR code with `LEARNER_DB_MIGRATE_URL` available, which can create roles/databases and owns every preview DB. Netlify's untrusted-deploys policy keeps it from unapproved fork builds, but an approved bounty/fork build (~20% of our PRs) gets it, and log masking doesn't stop a script from sending it elsewhere. Preview functions also hold `LEARNER_PREVIEW_DB_SECRET`, and passwords are an HMAC of the role name, so any preview can derive every other preview's password.

Suggestion: give previews a provisioner limited to creating `preview_*` databases, or create them from a trusted GitHub workflow rather than the build; derive passwords with a per-PR salt the runtime never sees. Worth confirming what else lives on the cluster that role can reach.

### 5. `src/lib/courses/server/exams.ts:249`

The encrypted answer key protects less than it costs. A pass returns the correct option for every question (`review`), the question set is fixed (only order shuffles), and `LEARNER_EXAM_KEY_SECRET` is the same in every context including previews. Meanwhile every exam-question edit needs whoever holds the secret to re-encrypt `src/data/courses/exam-key.ts`, which contributors can't do.

Suggestion: either draw from a question pool and stop revealing correct options after a pass, or accept the key is effectively public and drop the encryption step. At minimum keep the secret out of deploy previews.

### 6. `src/lib/db/courses-schema.ts:67`

`started_at` / `answered_at` are `timestamp` without time zone. `started_at` is filled by `defaultNow()` (session time zone) while comparisons use JS `Date`s that drizzle writes as UTC, and nothing sets the session `TimeZone`. On a UTC cluster this is fine; on any other it shifts the minimum-time check on the first answer and the daily attempt window by the offset. Cheap insurance now with `{ withTimezone: true }` (the auth tables use the same type), painful once there's data.

### 7. `src/components/Courses/exam-gate.tsx:84`

The effect calls `start()` as soon as a signed-in learner opens the exam page, and `startExam` inserts a new attempt that counts toward the 2/day limit (an unfinished attempt is reused, a finished one isn't). So each return visit after finishing, e.g. to look at the result or via an accidental click, costs an attempt until the learner's local midnight. It also contradicts the submit dialog (`page-courses-exam-confirm-description`), which says submitting is what uses an attempt.

Suggestion: show a "Start" step with the attempts left and only call `/api/courses/exams/start` on click, keeping the reuse of an unfinished attempt.

### 8. `src/lib/auth/server.ts:61`

Abuse controls are thinner than the design assumes:
- Better Auth rate limiting is off for every endpoint (I see the no-per-IP rationale in `accounts.md`).
- PoW with `keyPrefix: "0000"` is ~65k SHA-256 hashes, a few milliseconds on one core.
- `/siwe/nonce` and the passkey registration/authentication options write `verification` rows unauthenticated and unbounded.
- `redeemChallenge` selects then inserts (`challenge.ts:58-74`) and the `verification.identifier` index isn't unique, so concurrent requests can redeem one solution.

Suggestion: re-enable the limiter with generous windows (database storage, nothing kept past the window), raise the difficulty, and make redeem a single insert that fails on a unique identifier.

### 9. `src/lib/courses/server/leaderboard.ts:13`

`GET /api/courses/leaderboard` is public, `force-dynamic` + `no-store` and not rate-limited, aggregating both completion tables (top 50) on every request, with no caller yet. I know it's there for the planned UI; until then, could it be cached (`revalidate`, ideally over a stored XP column) or held back? Separately, `course_lesson_session` gains a row per signed-in lesson start and nothing prunes it; a cleanup for completed/stale sessions would keep it bounded.

### 10. `src/lib/courses/server/progress.ts:27` (nit)

The progress blob is pinned to `version: z.literal(1)`. Not urgent, since the blob is unverified and the tables already drive XP/records, but worth deciding now that a v2 will be accepted via a union/upgrade step, so tabs still on v1 don't start getting 400s and silently stop syncing.

### 11. `app/robots.txt/route.ts:21` (nit)

Lesson and exam URLs are both `Disallow`ed and `noindex`. Crawlers never fetch the page, so they never see the `noindex`, and a disallowed URL can still be indexed URL-only from external links. Some preview bots (e.g. Twitterbot) also respect robots.txt, so shared lesson links lose their card. Dropping the `Disallow` lines and relying on `noindex` fixes both.

### 12. `src/intl/en/page-courses.json:79` (nit)

`page-courses-exam-limit-reached` (line 70) and `page-courses-exam-limit-description` hard-code "two attempts"; pass `count: EXAM_ATTEMPTS_PER_DAY` and use `{count}` like the confirm string at line 67 does.
