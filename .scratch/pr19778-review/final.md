## Review: architecture, scaling and performance

Reviewed at d2c9273. Great to see accounts land on top of the courses: server-side grading, single-use lesson tokens and the no-IP stance are solid. Most of this is about how things scale as the curriculum grows, plus a few things that are cheap to change now and expensive once real learner data exists.

### Before merge (hard to change later)

**1. Migrations run against the live DB before the build** (`src/scripts/learner-db/prepare.ts:170`)
`netlify.toml` runs `learner-db:prepare && pnpm build`, so prod/dev/staging migrations apply while the previous deploy is still serving. A failed build or a Netlify instant rollback leaves the schema ahead of the running code. Suggest committing to expand-only migrations (documented in `accounts.md`, ideally checked), or migrating as a separate step after a successful build. A `pg_advisory_lock` around `migrate` also makes overlapping builds wait instead of failing.

**2. Provisioner credential reachable from preview builds** (`src/scripts/learner-db/prepare.ts:105`)
Preview builds run PR code with `LEARNER_DB_MIGRATE_URL`, which can create roles/databases and owns every preview DB. Netlify's untrusted-deploys policy covers unapproved forks, but an approved bounty/fork build gets it, and log masking doesn't stop a script sending it elsewhere. Preview passwords are an HMAC of the role name with `LEARNER_PREVIEW_DB_SECRET`, which preview functions hold, so any preview can derive every other preview's password. Suggest a provisioner limited to `preview_*` databases (or provisioning from a trusted workflow, not the build) and a per-PR salt the runtime never sees.

**3. Timing columns without time zone** (`src/lib/db/courses-schema.ts:67`)
`started_at` / `answered_at` are `timestamp` without time zone; `started_at` uses `defaultNow()` (session zone) while comparisons use JS `Date`s written as UTC, and nothing sets the session `TimeZone`. Fine on a UTC cluster, off by the offset anywhere else (minimum-time check, daily attempt window). `{ withTimezone: true }` is cheap now and painful once there's data.

**4. Returning to the exam page spends an attempt** (`src/components/Courses/exam-gate.tsx:84`)
The effect calls `start()` on mount for signed-in learners, and `startExam` creates a new attempt once the last one is finished. Each return visit after finishing costs one of the two daily attempts, which also contradicts the confirm dialog saying submitting is what uses one. Suggest a "Start" step showing attempts left, calling `/api/courses/exams/start` only on click (keep reusing an unfinished attempt).

### Performance (grows with every course)

**5. Whole `page-courses` namespace on every courses page** (`app/[locale]/courses/[course]/[lesson]/page.tsx:35`)
486 KB raw / ~124 KB gz, 4,335 keys, sent to the client provider on every lesson load and client-side lesson change; each new course adds ~22 KB. Suggest passing only the current course's `${courseId}-` keys plus the shared ones (those are ~25 KB gz themselves, worth a trim), or splitting the namespace per course. Same for hub, course, exam and profile pages.

**6. All widgets bundled into every lesson** (`src/components/Courses/steps/interactive-step.tsx:100`)
`WIDGETS` statically imports 58 widgets (~10.5k lines plus art), so every lesson downloads and parses all of them to render one or two. Mobile INP is already 240–360 ms site-wide. Suggest `next/dynamic` entries keyed by `CourseWidgetId`, keeping `graded` in a separate static map since `isGradedWidget` reads it.

### Worth a decision

**7. Encrypted exam key** (`src/lib/courses/server/exams.ts:249`)
A pass returns the correct option for every question, the set is fixed (order only), and `LEARNER_EXAM_KEY_SECRET` is shared across all contexts including previews. Meanwhile every question edit needs the secret holder to re-encrypt `exam-key.ts`. Either use a question pool and stop revealing answers after a pass, or treat the key as public and drop the encryption. At minimum keep the secret out of previews.

**8. Abuse controls** (`src/lib/auth/server.ts:61`)
Rate limiting is off everywhere (I see the no-per-IP rationale), PoW `"0000"` is a few ms of hashing, `/siwe/nonce` and passkey options write `verification` rows unauthenticated, and `redeemChallenge` selects then inserts on a non-unique index (`challenge.ts:58-74`), so one solution can be redeemed concurrently. Suggest the limiter with generous windows and nothing retained past them, higher difficulty, and redeem as an insert that fails on a unique identifier.

**9. Leaderboard and session growth** (`src/lib/courses/server/leaderboard.ts:13`)
Public, `force-dynamic` + `no-store`, not rate-limited, aggregating both completion tables on every hit, with no caller yet. Could it be cached (`revalidate`, ideally over a stored XP column) or held back until the UI ships? `course_lesson_session` also gains a row per signed-in lesson start with no pruning.

### Nits

- **Progress blob versioning** (`src/lib/courses/server/progress.ts:27`): pinned to `z.literal(1)`; decide now that v2 arrives via a union/upgrade so v1 tabs don't silently stop syncing.
- **robots.txt + noindex** (`app/robots.txt/route.ts:21`): disallowed URLs never get their `noindex` read, can still be indexed URL-only, and some preview bots (Twitterbot) skip them, so shared lessons lose their card. Drop the `Disallow` lines.
- **Hard-coded "two attempts"** (`src/intl/en/page-courses.json:70`, `:79`): use `{count}` with `EXAM_ATTEMPTS_PER_DAY` like the confirm string.
