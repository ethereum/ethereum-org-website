---
name: intl-pipeline
description: Use when working on the translation pipeline (`src/scripts/intl-pipeline/`), the post-import sanitizer (`intl-sanitizer.ts`), the `intl/pending-*` branches, the `intl-pipeline.yml` GitHub Actions workflow, ETHGlossary integration, or any translation-related issue (broken translations, missing locales, manifest drift, sanitizer false positives, ETHGlossary term lookups, language-group transliteration questions). Provides the manifest-driven incremental pipeline mental model, the "don't hand-propagate" rule, recovery procedures, the ETHGlossary-as-canonical-source policy, and the `intl/pending-{base}` orchestration contract.
---

# intl-pipeline

LLM-based, manifest-driven, incremental translation pipeline for ethereum.org. Translates English content (markdown in `public/content/`, JSON UI strings in `src/intl/en/`) into 24 target languages via Gemini — reached either directly or through OpenRouter (`LLM_PROVIDER`), whose keys carry a server-side spend limit — with a post-import sanitizer normalizing common artifacts. **The workflow is manual-dispatch only**; the daily cron was removed after a run billed $1,108 unattended (`references/runbooks/cost-guard-tripped.md`). ETHGlossary is the authoritative source for all Ethereum-ecosystem term translations consumed by the pipeline. Read this file fully on activation; pull from `references/` only when the listed trigger applies.

## The Core Rule: Don't Hand-Propagate English Changes

The single highest-leverage habit for keeping translations correct: **never hand-edit translated content to reflect an English change.** The pipeline tracks state via manifests (`.manifests/{destPath}/source.json` + `translation.json` per file+locale); hand-edits that follow an English change desynchronize the manifest from reality, and the next pipeline run either re-translates over your edit or produces merge conflicts.

The rule is NOT "never edit locales." It IS "don't hand-propagate English updates":

- **Allowed:** Fixing a translation error when the English side hasn't moved (review-time corrections, sanitizer follow-ups). The manifest's English-to-locale map stays valid.
- **Not allowed:** Editing a locale to reflect a new English value (URL change, attribute change, restructured paragraph). The manifest map becomes wrong.
- **If English-to-locale sync is genuinely urgent**: run the pipeline on just that file (`target_path`). `stamp_only: true` is not a sync: it rewrites `source.json` from current English for pairs whose English changed and touches no locale file, so any locale you didn't fix by hand stays stale while its manifest claims it is current. Use it only after hand-fixing every affected locale, with no `intl/pending-{base}` branch open; procedure in `references/non-english-edits.md`.

**Deletions go through English too.** To remove a string — including an orphaned key code no longer references — delete it from the English source only; the pipeline propagates the removal on its next run. Hand-deleting the locale copies is hand-propagation.

## Top Rules

1. **ETHGlossary is canonical for term translations.** Brand names, people's names, programming languages, OS/platform names, concept terms — all live in ETHGlossary. Don't maintain parallel term banks. The pipeline queries the API via `GLOSSARY_API_URL` (default in `src/scripts/intl-pipeline/config.ts`). One policy override: software, company and tool names whose glossary form is not the English name reach the prompt as keep-Latin, except a short list of official Chinese brand names (`references/ethglossary.md`).
2. **One translation PR at a time per base branch.** The pipeline commits to `intl/pending-{base}` (e.g., `intl/pending-dev`). Subsequent runs merge `{base}` into pending first, then translate the delta. Parallel translation PRs against the same base will conflict.
3. **The pipeline only targets `dev` in production.** Hot fixes to `staging` / `master` go out English-only and catch up via prepare-release. Don't translate against `staging` / `master` unless you have a specific reason and use a custom `target_branch`.
4. **Manifests are inseparable from their locale file.** Each translated file has two manifests, centralized under `.manifests/{destPath}/`: `source.json` and `translation.json`. Delete one, you must regenerate both — easiest via the pipeline in `full` mode for that file+locale. Never hand-edit a manifest.
5. **The sanitizer runs post-translation, not pre.** Its job is to fix Gemini-introduced artifacts (BiDi mistakes, code-fence drift, brand-name mistranslations). It receives translation outputs, never English source.
6. **Don't add transliteration data here.** All term/brand/person transliteration policy lives in ETHGlossary's `docs/translation-policy.md` and per-language entries. The intl-pipeline consumes; it does not author.
7. **Sanitizer fixes must split on code blocks first.** Every text transformation in `intl-sanitizer.ts` MUST start with the code-block split pattern. Modifying code-fence contents breaks Solidity / Python / TypeScript examples in tutorials.
8. **An untagged code fence is code.** Fence bodies never reach the model; only a prose-tagged fence (```` ```text ````, `txt`, `md`, `markdown`, `mdx` -- `PROSE_FENCE_TAGS` in `lib/shared-patterns.ts`) is translatable. To make a fence's prose translatable, tag it ```` ```text ```` in the English source. `code-fence-content` fails any other fence whose body drifts from English, comments excepted.
9. **Pipeline failures are not always pipeline bugs.** A "translation looks wrong" report may be: bad Gemini output (file upstream), missing ETHGlossary term (add there), correct per language-group policy (read translation-policy.md), or an actual pipeline bug. Triage before patching.

## Highest-Value Gotchas

These are landmines where the obvious-looking action is wrong. The full set is in `references/gotchas.md`; these come up most often.

### Naming legacy

Old names are dead — `src/scripts/i18n/`, `gemini-translations.yml`, `main-incremental.ts`, "i18n pipeline"; the canonical name everywhere is `intl-pipeline`. Update old names on sight.

### Manifests are centralized under `.manifests/`, not next to the locale file

Two manifests per file+locale at `.manifests/{destPath}/source.json` + `translation.json` (e.g. `.manifests/src/intl/ja/common.json/source.json`). Structure, lifecycle, and debugging: `references/manifests.md`.

### Spend bounds are input-side, and the tell is input tokens per call

Healthy runs average 4k–9k input tokens per call; the input:output ratio is NOT a signal. Before merging anything that touches batching, prompt assembly, or context selection, run `pnpm intl:estimate` and compare per-request input tokens against that range. Bounds, triage, and the incident that motivated them: `references/runbooks/cost-guard-tripped.md`.

### `intl/pending-{base}` branch lifecycle

The pipeline creates `intl/pending-{base}` on first run, commits translations to it, opens a PR against `{base}`. Subsequent runs MERGE `{base}` into pending first, then translate the delta. After the pending PR is merged, the branch is deleted; the next run creates a fresh one.

Do NOT rebase, squash, or force-push `intl/pending-{base}`. The pipeline depends on its history.

A `mode=estimate` dispatch prices that same merged state (the workflow overlays `intl/pending-{base}` merged with `{base}` before `estimate.ts`), so files already translated in the open PR are not re-listed; it fails when the merge conflicts, as a translate run would. Local `pnpm intl:estimate` reads only the working tree.

Before dispatching a run over many files, dry-run it: check out `{base}` with `intl/pending-{base}` merged in (what the run itself starts from) and run `pnpm intl:identity-sweep --pairs`. It merges every pair whose English moved with the model replaced by the planner's own section bodies, then runs the sanitizer and gates, so a failure it lists fails on the real run whatever the model returns. It also lists the pairs that will fall back to full translation, the expensive part of a run, with the reason.

### Incremental output keeps committed text where English did not change

- **Blocks:** in a changed section where the locale mirrors old English block for block, each whole block or list item English left unchanged and still translated, with its numbers, links and code intact, is kept out of the prompt and put back verbatim. A name item has no words outside link labels in English or the locale, locale labels byte-identical to English's once RTL `<span dir="ltr">` wrappers are removed, and the same numbers: nothing of a neighbour can be in it, so it skips the swap test and is no one's swap partner. It may stay English only when every label, letters and digits only, spells the last two labels of the host of its own link, alone or with its TLD (`[Web3 Army](https://web3army.xyz/)`, `[Crypto Valley Jobs](https://cryptovalley.jobs/)`, `[GitHub](https://github.com/...)`; not `[Web3 Jobs](https://web3.career)`, `[Foundry book](https://book.getfoundry.sh/)`, `[Flashbots docs](https://docs.flashbots.net/)` or a hyphenated domain); any other English label goes to the model. A translated or re-cased label (zh-tw `[ethereum.org 工作機會]`, de `[ethereum.org Jobs]`) is not a name item. Every other block under 60 characters is kept only when its order is provable against every non-name block of its kind: swapping them would clearly break length ratios, or a Latin word that appears in one unit and not the other proves order; otherwise they and their ambiguous partners go to the model. When a short English unit's Latin word appears anywhere else in the locale (link labels included) but not in its own unit, nothing in that section or list is kept (safe; costs a retranslation, as on `community/get-involved`, where English-left job-board labels share `jobs` with translated ones). Queue 67 tried excusing words inside link labels and letting pinned units skip the proof; review showed each letting a merged sentence ship twice: change these checks only with a probe for merge-plus-split, and give each guard a test that fails when it alone is removed. An unchanged heading keeps the locale's wording only when that wording is not English, by similarity or vocabulary (a heading made only of English words, `Ethereum-Staking-Pools` included, takes the model's), and keeps its numbers, links and code. Unchanged JSON keys never reach the model. Blocks and list items of 60+ characters must agree in length ratio, measured on translatable text only (code spans, link targets, URLs and fixed attributes excluded; tables are skipped, being mostly names, numbers and alignment padding), and a prose-less unit (bare URL, code) must face a prose-less locale unit, or nothing in that section or list is kept; a prose-less unit itself is never kept; a unit's links and code may be in another order only when no sibling unit carries the same set; a number glued to a non-Latin suffix (`2022లో`) still counts. A loose list (blank line between items) is a run of blocks, not one list block.
- **URL-only changes:** a block, list item or JSON value whose English changed only in link targets, `href` values or bare URLs is kept with the URL swapped (`substituteUrls`), no model, when the locale unit is translated and each changed URL occurs exactly once in old English and in the locale unit; otherwise it goes to the model.
- **Fence comments:** a comment in a lifted fence whose English text old English had keeps the locale's committed text and is not sent (`fenceCommentTranslations`, `translateFenceComments`); no call when every comment is reused. Pairs come only from fences the locale mirrors (same section and position, language, comment-stripped code, comment lines and line count); a pair then applies to any lifted fence in the file whose comment has that English text. Still sent: a text the locale translated two ways, emptied, or stripped of a number, 0x hex or code span, and one it left English that reads as prose (`proseComment`: two words, or a single word that is not a literal like `true`); program output (literals, `42n`, quoted strings, hex, `{ ... }`) is reused only when the locale kept it English (sw `// kweli` for `// true` is sent). `mode=full` sends every comment.
- **Renamed JSON keys:** a new key whose English equals a removed key's carries that key's locale value with no model call when every removed key with that English has the same value; the `json-renamed-english` gate fails a renamed key shipped in English when the locale had a translation and kept English under none of those keys.
- **Merge and sanitizer:** `finishOutput` (`pipeline.ts`, called by main.ts and the identity sweep) ends every output: `keepCommittedText` for an incremental one, sanitized or not, else `matchTrailingNewline`. Section bodies are trimmed on the way in and out, so a kept unit that ends its section loses its trailing space; lines pair with the locale file ignoring trailing whitespace and get the locale's bytes back. A locale's end-of-file newline state (present or missing) is kept until English changes its own ending. On committed text whose English is unchanged (JSON keys, carried keys, frontmatter fields, sections and blocks), it undoes only cosmetic edits: the case of an all-lowercase or all-caps parenthesized abbreviation (`(l2)`, glossary-sourced; making it stand would churn thousands of lines) outside links, URLs and code; quoting of a frontmatter value YAML reads the same unquoted; internal or trailing whitespace. Everything else stands: ICU apostrophes, hrefs, tags, brand case (`Github`), digit-bearing acronym case outside parentheses (`fixLowercasedAcronyms` restores English's `ETH2`, `EIP-7702` over `Eth2`, `Eip-7702` outside URLs and code; transliterations like `ईटीएच2` are not caught), YAML-required quoting (` #`, `: `, numbers, booleans, dates), indentation, code-fence lines and lines it cannot pair.
- **Not restored, revised:** a table row, frontmatter list item or sentence inside a unit whose English changed; the whole unit is the model's reply. Deterministic sentence/row/item restore was tried and dropped (position pairing shipped stale text on clause-boundary shifts, merges, splits and reorders); do not retry it. Instead a modified unit (in old English and the locale, English changed) goes out after a `<REFERENCE>` block holding its old English and existing translation, and the prompt tells the model to change only what the edit requires and copy every other sentence verbatim (queue 65: the probe kept every unchanged sentence in 10 of 10 values; the old prompt kept 8 of 37). A JSON value or frontmatter field gets none when the locale is still old or new English or (JSON) English renamed an ICU argument, and each of its lines that is still English or lost a number shows as `<HTML-PLACEHOLDER-TRANSLATE-ANEW />` (a field whose line count differs from old English gets none). A markdown section gets a reference only when the locale mirrors old English block for block (`liftUnchangedBlocks`; a merged, split or #139 headingless locale gets none). In it, a prose unit the keep checks reject (unchanged: any keep check; changed, or unpaired in any gap: still old English, still the new English it pairs with, unproven order or lost numbers) is shown as `<HTML-PLACEHOLDER-TRANSLATE-ANEW />`, so a defect is never offered for copying; fences are never marked. References are lifted like the section (`liftReference`, `liftReferenceLinks`): kept-unit markers and the section's own tags (a repeated fence or image takes its own tag; inline code spans may share one); any other code, image, element (by tag name), link target, href or bare URL becomes `<HTML-PLACEHOLDER-REFERENCE-ONLY />` (a copied component or attribute value is left to the gates). In markdown both tags fail the residue check if a reply keeps them, and a reply carrying a `](target` or `href` target more often than its section, or a whole number (thousands groups joined) old English had and English dropped more often than its section (a stale link or number copied from the reference), is re-requested like lost code; in JSON a kept tag fails the placeholder-residue gate instead, with no per-batch retry. A reference is dropped when no prose is left outside markers and tags in it (insert-only edit) or in the section sent (delete-only edit: nothing to revise, only a deleted unit to restore). The file is planned first without references and refused as before; references count in batching, and the budget is credited the full projected bytes they add, so they never refuse a file: the file budget no longer limits reference-driven growth, only the batch cap and the run fuse do. A section whose reference would pass the content budget goes without one; when the plan with references passes the batch cap, adds an irreducible batch or throws, the file goes without any (logged with the reason). Added units and `mode=full` are unchanged. Reviewers still check those units.

### SOV-language inline element reordering

For Korean, Urdu, and other SOV (subject-object-verb) languages, inline elements (links, inline code, JSX components) often appear in REVERSE order vs. English. The pipeline's inert-propagation pass matches elements by **value**, not by position. Any logic that assumes positional order will silently corrupt those languages.

### JSX attribute translation is a separate pass

JSX attribute values are NOT translated in the main Phase 4 LLM call. Phase 4b is a dedicated pass with an allow-list of translatable attribute names (`title`, `description`, `alt`, `label`, `aria-label`, `placeholder`, etc.) defined in `src/scripts/intl-pipeline/lib/shared-patterns.ts`. Touching attribute translation means touching that pass, not Phase 4.

### The sanitizer runs inside each task, before the gates

Since the gates landed, `runSanitizer` is called per task on that task's own output (`sanitizeAndGate` in `main.ts`), then the gates judge the sanitized bytes, then content and manifest are recorded together. There is no post-squash sanitize commit any more; a sanitizer change is exercised on the next run's tasks, not on a branch sweep.

### Sanitizer test scope is per-file, never per-language sweep

NEVER run the sanitizer against an entire language. It processes thousands of files and hangs for 30+ minutes. There is no per-file env var — the only env-based scoping is per-language via `TARGET_LANGUAGES` (e.g. `TARGET_LANGUAGES=ja`), which still sweeps that whole language. Scope to specific files programmatically by calling the exported `runSanitizer(filesWithContent)` from `intl-sanitizer.ts` with just the affected file(s). The slash command `/fix-sanitizer-bug` enforces this; if you script around it, preserve the constraint.

## Quick "Where Do I Look?" Cheatsheet

| I need...                               | Path                                                                                  |
| --------------------------------------- | ------------------------------------------------------------------------------------- |
| Pipeline entry                          | `src/scripts/intl-pipeline/main.ts`                                                   |
| Sanitizer                               | `src/scripts/intl-pipeline/intl-sanitizer.ts`                                         |
| Gemini adapter                          | `src/scripts/intl-pipeline/lib/llm/gemini.ts`                                         |
| OpenRouter transport                    | `src/scripts/intl-pipeline/lib/llm/openrouter.ts`                                     |
| Adapter registry / provider selection   | `src/scripts/intl-pipeline/lib/llm/adapters.ts`, `constants.ts`                       |
| Spend bounds (budget + run fuse)        | `src/scripts/intl-pipeline/lib/llm/cost-meter.ts`                                     |
| Pre-commit gates (structure, MDX, JSON) | `src/scripts/intl-pipeline/lib/gates.ts`                                              |
| Deterministic-failure quarantine        | `src/scripts/intl-pipeline/lib/quarantine.ts`, `.manifests/quarantine.json`           |
| Work planner (shared with estimate)     | `src/scripts/intl-pipeline/lib/llm/plan.ts`                                           |
| Cost estimate, no LLM calls             | `pnpm intl:estimate` (`src/scripts/intl-pipeline/estimate.ts`)                        |
| Alt backfill (`mode: alt_backfill`)     | `src/scripts/intl-pipeline/lib/llm/alt-backfill.ts`                                   |
| Structural gate, standalone CLI         | `src/scripts/intl-pipeline/verify-structure.ts` (checks in `lib/verify-structure.ts`) |
| One-off repairs (never run by a run)    | `migrate-manifests.ts`, `repair-anchors.ts` -- see "One-off repair scripts"           |
| Prompt builder                          | `src/scripts/intl-pipeline/lib/llm/prompt-builder.ts`                                 |
| Content normalizer                      | `src/scripts/intl-pipeline/lib/llm/content-normalizer.ts`                             |
| Shared patterns (JSX attrs allow-list)  | `src/scripts/intl-pipeline/lib/shared-patterns.ts`                                    |
| Glossary config                         | `src/scripts/intl-pipeline/config.ts`                                                 |
| Workflow file                           | `.github/workflows/intl-pipeline.yml`                                                 |
| Per-file pipeline spec (canonical)      | `tests/specs/PIPELINE-SPEC.md`                                                        |
| Concurrency / chunking spec             | `tests/specs/CONCURRENCY-SPEC.md`                                                     |
| Test fixture mutation table             | `tests/specs/SPEC.md`                                                                 |
| Sanitizer test suite                    | `tests/unit/intl-pipeline/sanitizer/`                                                 |
| Pipeline test suite                     | `tests/unit/intl-pipeline/`                                                           |
| Future-work backlog                     | `src/scripts/intl-pipeline/FUTURE.md`                                                 |
| Language config (canonical list)        | `i18n.config.json`                                                                    |
| ETHGlossary repo                        | https://github.com/ethereum/ethglossary                                               |
| ETHGlossary API root                    | https://glossary.ethereum.org                                                         |

## When to Load Each Reference

Pull these in only when the trigger applies. Don't read them all upfront.

- **`references/architecture.md`** — debugging pipeline behavior; the phase-by-phase walkthrough.
- **`references/manifests.md`** — manifests misbehave, or changing what the pipeline tracks.
- **`references/orchestration.md`** — working with `intl/pending-{base}` branches.
- **`references/recovery.md`** — translations broken, triaging "the pipeline did something wrong."
- **`references/sanitizer.md`** — sanitizer behavior, false positives/negatives, fix-function catalog.
- **`references/runbooks/fix-sanitizer-bug.md`** — confirmed sanitizer bug; when (not) to run `/fix-sanitizer-bug`.
- **`references/runbooks/cost-guard-tripped.md`** — `[cost-guard]` aborts, budget skips, cost-bound design, provider selection.
- **`references/ethglossary.md`** — term lookups, `script_rule`/`term_role` semantics, missing terms.
- **`references/non-english-edits.md`** — about to hand-edit a translated file.
- **`references/gotchas.md`** — something feels off and it isn't inline above.

## Other Project Skills That May Apply

- **`intl-review`** — For translation quality review (scoring rubric, language-group rules, brand-name policies, per-language findings). The review side of the same coin; the pipeline produces, intl-review evaluates.
- **`data-layer`** — For data fetching, if pipeline changes touch externally-sourced content.

## Pre-Merge Smoke Test

Before opening a PR that touches the pipeline:

- [ ] Sanitizer test suite passes (`npx playwright test --project=unit tests/unit/intl-pipeline/sanitizer/`)
- [ ] Pipeline test suite passes (`npx playwright test --project=unit tests/unit/intl-pipeline/`)
- [ ] `pnpm intl:identity-sweep` reports 0 failing pages (normalizer, reconstruction, sanitizer or gate changes: English through the pipeline with an echo model must pass every gate)
- [ ] `pnpm intl:identity-sweep --pairs` reports 0 failing pairs (incremental merge, routing or gate changes; run with `intl/pending-dev` merged in)
- [ ] No hand-edits to `public/content/translations/` or `src/intl/{non-en}/` files
- [ ] No manual changes to manifest files under `.manifests/`
- [ ] If renaming workflow / config paths, all doc references updated (search for old names)
- [ ] If adding pipeline-affecting code, `src/scripts/intl-pipeline/FUTURE.md` updated (or item removed if completed)
- [ ] If new sanitizer fix function, the code-block-split pattern is the first operation inside it
- [ ] If touching term policy or transliteration, change goes in ETHGlossary first — never duplicate term data here
- [ ] If touching the orchestration model (pending branch, temp branch, stamp_only), `references/orchestration.md` updated alongside
- [ ] If touching batching, prompt assembly, or context selection: `pnpm intl:estimate` run and per-request input tokens sane (4k–9k), plus `tests/unit/intl-pipeline/cost-incident.spec.ts` passing
- [ ] No new LLM call site that bypasses `callGeminiRaw` — it is the single choke point where the per-call ceiling and run fuse are enforced
