# PR 19194 — consolidated code review

Typesense search migration. 18 files, base `dev` (`origin/dev` @ effe265e), 19 commits, ~1,836 insertions excluding the lockfile. No linked issue — the PR description served as the spec.

Merged from three review passes:

| # | Session | Pass |
|---|---------|------|
| A | `31e6764c` | `/code-review PR 19194` — 8 angles, 47 candidates → 13 verified → 10 reported |
| B | `e332962c` | `/ponytail-review` — over-engineering only |
| C | `d4edbfc3` | mattpocock two-axis — Standards + Spec |

Agreement column: which passes independently found it. Three-pass agreement is the strongest signal in this doc.

---

## Blockers

### 1. CJK collections get no tokenizer — `typesense/scraper-config.json:32` (A)
`field_definitions` carry no `locale`, and the workflow never sets `TYPESENSE_COLLECTION_LOCALE`. Chinese, Japanese and Korean text indexes as a single whitespace token, so `/zh/` searching 智能合约 returns near-zero hits. **Every promote gate passes**, so the broken index ships silently.
Fix: set `.locale` on `content` and `hierarchy.lvl*` in the jq step; map `zh-tw`→`zh`, `pt-br`→`pt`.

### 2. Prune deletes the real rollback target — `src/scripts/typesense/promote.ts:225` (A + C)
The README promises live + one predecessor so rollback is a single alias flip. Prune sorts leftovers newest-first and keeps only the newest. **After any refused run the newest leftover is the rejected collection**, so the last known-good index is deleted. (It does correctly never delete the current live one.)
Fix: keep whatever the alias pointed to before the swap; prune everything else.

### 3. The relevance gate scores a ranking config production never serves (C)
The scoring function sends no `sort_by`, while the site sends the bucketed text-match + pagerank sort. The gate measures a configuration that is never shipped, and its 35% floor sits far below the claimed 67%.

### 4. The 67% headline benchmark has no held-out set (C)
`curation.json`'s own comment says it was "Seeded from the hand-labelled queries in groundtruth.json". 43 of 45 labelled queries carry a curation pin; all 43 scorable ones overlap. With pins live, true hit@1 on that set is 100% by construction — so the 67% figure must be pre-curation and is mislabelled "as shipped" in the table.

### 5. Env var names contradict themselves in four places — `src/scripts/typesense/client.ts:14` (A + B + C)
Code reads `TYPESENSE_API_KEY` / `TYPESENSE_API_SEARCH_KEY`. `src/global.d.ts`, `.env.example` and the new README all say `TYPESENSE_ADMIN_KEY` / `TYPESENSE_SEARCH_KEY`. The workflow hides it by remapping the secret; the typed `ProcessEnv` block types names no code reads. A contributor following `.env.example` gets `Missing environment variables: TYPESENSE_API_KEY` — the documented manual recovery path fails on first run. Pick one spelling.

### 6. Search-key fallback guarantees a 401 — `client.ts:15` (A + B + C)
`SEARCH_KEY = ... || ADMIN_KEY`, while the file's own docstring says the admin key cannot search. The fallback converts a clear missing-env error into an opaque 401.
Fix: drop `|| ADMIN_KEY`, add `SEARCH_KEY` to `requireEnv`.

### 7. Unvalidated numeric CLI flags silently disable safeguards — `promote.ts:75` (A + C)
`Number()` with no validation. `--keep` NaN → `slice(NaN)` returns every element → **prune deletes all non-live collections**. `--min-ratio` NaN → size comparison always false → shrink gate off. `--locale` as last arg silently falls back to `en`. `curate.ts:131` has the same shape.

### 8. Unpromoted locale gives a silently dead modal — `src/components/Search/index.tsx:104` (A)
A missing alias returns HTTP 200 with a 404 *inside* `results[0]`. The fork skips the adapter's error guard, so the modal ends in `idle` with no error screen plus a TypeError per keystroke.

### 9. Sentry check-in never closes (C)
The start step posts `in_progress` without capturing a check-in id; the result step hits the same base URL with a status param, creating a *second* check-in and leaving the first open until it times out.

---

## Correctness, lower severity

- **A locale with no staged collection counts as promoted** (C) — promote logs "skipped" and returns `true`, so a locale whose crawl produced nothing inflates the promoted count instead of raising.
- **Zero labelled queries would pass the gate** (C) — `0/0` → NaN, and `NaN < floor` is false.
- **No `filter_by: language:=<locale>`** in the modal — `index.tsx:112` (A) — despite `metadata.ts` claiming the app sends it. Locale isolation rests entirely on the crawl never following a cross-locale anchor. One-line guard.
- **Scraper hard-codes port 443 / https** — `.github/workflows/typesense-index.yml:143` (A) — while `TYPESENSE_URL` is free-form, so any non-443 URL works for promote/curate and breaks the scrape.
- **Dead prefix filter** — `promote.ts:217` (B) — promoted collections keep the scraper's `ethereumorg-staging-<locale>_<ts>` name, which never matches the `ethereumorg-<locale>_` prefix. Only the L218 branch fires.
- **Suffix leaks into no-results suggestions** — `index.tsx:122` (A) — DocSearchModal builds suggestion chips from raw `lvl0` before `transformItems` runs, so `" | ethereum.org"` and the bidi isolates still show there.
- **Algolia leftovers** (A + C) — the stack doc still lists Algolia for site indexing (and links to the search doc that now describes Typesense), the API-keys doc still names it as an `.env.local` consumer; plus `next.config.js` and 25 locale JSONs. None of those files are touched by the diff.

---

## Simplification (net ≈ −110 lines, B unless noted)

**`src/components/Search/index.tsx`**
- `L33-62` `stripTitleSuffix` (A + B + C): 30-line depth-6 recursive walk with a 2-element Set and a JSON clone per hit, mutating an untyped record through a double cast, hunting key shapes the adapter never emits, with no unit coverage. Three direct assignments — or `JSON.parse(JSON.stringify(item).replaceAll(" | ethereum.org",""))` at the existing clone site. Keep the walk only if titles with two pipes must collapse to the first segment.
- `L~90-95`: `NEXT_PUBLIC_TYPESENSE_PORT` / `_PROTOCOL` / `_COLLECTION_PREFIX` are three browser env vars with one value each, all defaulted in code. Inline `443`, `"https"`, `"ethereumorg"`; drop from `.env.example` and Netlify.

**`src/scripts/typesense/client.ts`**
- `L22`: exported `Locale` type has zero consumers and resolves to `string` anyway (`LOCALES` is `string[]`); every function takes `locale: string` (B + C).
- `L35-43`: `TypesenseError` carrying `status`/`body` nobody reads — both `main()` handlers print `error.message`. One `throw new Error(...)`.
- `L45-56`: 12-line tuple/filter/map to name 2 missing vars → 2-line `for...of Object.entries`.
- `SITE_ORIGIN = "https://ethereum.org"` belongs in `src/lib/constants.ts`, which already holds that same fallback (C). Same for the re-implemented helpers in `src/lib/utils/url.ts` (A).

**`src/scripts/typesense/promote.ts`**
- `--force` and `--skip-relevance` are config nobody sets, and `--force` is exactly `--min-ratio 0 --skip-relevance`. Cut both plus their 3 conditional clauses. `--keep` overrides a constant no caller overrides — use `KEEP_PER_LOCALE` directly. (C flags all four knobs as unrequested scope, two of which disable gates the PR advertises.)
- `L180`: `existsSync(GROUNDTRUTH_PATH)` guards a file committed in this same PR.
- `L167-173`: hand-rolled origin-strip / hash-split / slash-trim → `new URL(u, SITE_ORIGIN).pathname.replace(/\/?$/, "/")` — the base arg also handles bare paths in groundtruth.

**`src/scripts/typesense/curate.ts`**
- `L100-115`: two consecutive `if (!dryRun && items.length)` blocks → one.
- `L76`: `resolveAlias()` spends a `/aliases` round-trip to build a path Typesense resolves aliases in anyway → `const collection = alias` (verify PATCH accepts an alias first).
- `L42-47`: 6-line slugifier for a curation item id → `rule.q.replace(/\W+/g,"-").slice(0,48)`.
- Two hand-rolled argv parsers in one PR (`curate.ts:126-132` re-implements `promote.ts:64-78`) → one `parseLocales(argv)` in `client.ts` (B + C).
- The collection-name/alias template is duplicated across curate, promote (staging prefix twice) and the client-side default — and the prefix is env-configurable on the client only, so the halves can drift (C). One exported helper.

**`.github/workflows/typesense-index.yml`**
- `L~110-120`: 10-line loop with indirect expansion to assert three secrets → `: "${TYPESENSE_URL:?}" "${TYPESENSE_ADMIN_KEY:?}" "${TYPESENSE_SEARCH_KEY:?}"`.
- Inlined setup-pnpm-node composite across 25 matrix jobs (A).

**Other (A)**: sequential searches that could be one `multi_search`; `hitAtOne` gating on non-production search params; redundant `.dark` CSS vars; 42 curation rules duplicating groundtruth.

---

## Conventions / process

- **Comment volume** (A + C) violates the project's one-to-two-line rule: 37 comment lines of 179 in the workflow, 35 of 251 in promote, 25 of 154 in curate, 29 of 233 in the search component. Worst is a six-line inline benchmark history on `sort_by` ending with a hit@10 figure — move measurement history to the README.
- **Modal restyle exceeds the swap** (C): `docsearch.css` hides vendor attribution, rewrites the footer flex direction, and changes the dark palette.
- **No tests and no Storybook stories** anywhere in the diff (C) — notably none for the title walker.
- **Branch is 171 commits behind `dev`** (C); only `package.json` + lockfile overlap, so the rebase is cheap.
- Local interfaces inside `src/scripts/` match existing precedent — not flagged.

---

## Verified correct / claims refuted

Don't re-raise these; each was checked against the code.

- The live English collection is **100% `language:en`** today (A).
- **No real title contains the `" | "` separator** the suffix-stripper splits on (A).
- **Anchors are deliberately dropped**, so pin-resolution-by-anchor is a non-issue (C).
- The locale list genuinely comes from `i18n.config.json` in both the workflow matrix and the scripts, and both yield the same 25 (C).
- The staging alias is cleared before each crawl (C).
- The ranking string matches the spec exactly (C).
- All four promote gates exist, and every failure path returns before the alias write (C).
- The English-only relevance gate returns `null` rather than failing for other locales (C).
- Curation resolves URL → document id at run time (C) — though in the separate curate step, not at promote time as the spec says (minor).
- Sentry tags one environment per locale (C).
- The staging-alias delete, the promote gate, the per-locale matrix and `curation.json` living in the repo are all load-bearing (B).

---

## Suggested order of work

1. Fix #5 + #6 together (one env-name decision, touching `client.ts`, `global.d.ts`, `.env.example`, README, workflow).
2. Fix #2 and #7 — both are "prune destroys the rollback" paths.
3. Fix #1 (CJK locale) — it ships silently green, so it won't be caught later.
4. Re-run the relevance gate with production `sort_by` and a held-out query set, then correct the PR's benchmark table (#3 + #4).
5. #8 and #9, then the lower-severity correctness list.
6. Simplifications and comment trimming last — mostly mechanical, ≈110 lines out.
