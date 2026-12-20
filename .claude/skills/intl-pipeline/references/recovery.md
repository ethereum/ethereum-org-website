# Pipeline Recovery — When Things Break

Load this when "the pipeline did something wrong" — bad translation in production, corrupted manifests, build failure on a locale, pending PR stuck. Triage with the matrix below; details follow.

## Triage matrix

| Symptom                                                                       | First check                                                                                                             | Likely fix                                                                                                        |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Run reported "success" but content looks incomplete                           | Read the PR body's "N task(s) failed" and "skipped -- quarantined" blocks; the run log ends with a PASS/SKIP/FAIL table | "Success" ships partial failures; see "Diagnosing a completed run" and "Quarantined pairs" below                  |
| A pair is skipped every run                                                   | `.manifests/quarantine.json` holds it                                                                                   | Fix the cause (or the English), or rerun the pair with `mode: full`; see "Quarantined pairs"                      |
| Task fails with `[gate] ...`                                                  | The output would have shipped a structural or MDX regression                                                            | Read the listed checks; the file is retried next run and quarantined on the second strike; see "Pre-commit gates" |
| Lots of content changed but few/no manifests in the PR diff                   | Content and manifests desynced (manifest drift)                                                                         | See "Manifest drift after a run" below                                                                            |
| Translation looks wrong, not yet merged                                       | Is it a glossary deviation?                                                                                             | `/review-translations` auto-fixes glossary deviations; otherwise re-run that file+locale with `mode: full`        |
| Translation already merged to `dev`, looks wrong                              | Is the English version up to date?                                                                                      | Re-run with `mode: full` for that file                                                                            |
| Manifest file is invalid / missing                                            | One of the two manifests gone?                                                                                          | Delete both manifests for that file+locale; pipeline auto-runs full mode                                          |
| Build fails on a locale (MDX compile error)                                   | Is it the sanitizer's fault or content?                                                                                 | Triage MDX error → fix sanitizer (test-first) OR scope-fix the affected file                                      |
| `intl/pending-{base}` PR has merge conflicts on base side                     | Was base force-pushed/rebased?                                                                                          | Don't rebase pending; merge base→pending again, or close pending and start fresh                                  |
| LLM returned garbage / refused                                                | Check `finishReason` in logs                                                                                            | See "LLM returned garbage / refused" below                                                                        |
| English-locale structural mismatch (locale missing inline element vs English) | `verify-structure.ts --changed`                                                                                         | Re-run `mode: full` for that file; pipeline regenerates from scratch                                              |
| Heading anchors missing or wrong across many locales                          | `pnpm exec tsx src/scripts/intl-pipeline/verify-structure.ts --changed` reports `heading-anchor`                        | One-off `repair-anchors.ts`; see "One-off repair scripts"                                                         |
| Hand-edit slipped through review                                              | Was it pre- or post-English-change?                                                                                     | If pre-: leave it, manifest still valid. If post-: re-run pipeline; will overwrite OR conflict                    |

## Quarantined pairs

A file+locale that fails **deterministically** -- a provider refusal (`finishReason=RECITATION` / `PROHIBITED_CONTENT`), an output-validation floor it legitimately sits under, a plan the per-file budget refuses, or a pre-commit gate it fails twice -- is written to `.manifests/quarantine.json` (`lib/quarantine.ts`) and **skipped on later runs** instead of retried byte-identically every morning. The entry is pinned to the English `rootHash` it failed against, so any English edit releases it; it also expires (14 days, doubling per repeat, capped at 90) so nothing is forgotten. A run whose only failures are quarantined exits green: it recorded them, and retrying the same input would fail the same way. Transient errors (timeouts, 5xx, rate limits, GitHub API hiccups, the run fuse) are never quarantined.

The PR body lists skipped pairs with class, reason and expiry. To force a pair now: rerun it with `mode: full` (bypasses the list), or delete its entry from `.manifests/quarantine.json`. The list travels through `intl/pending-{base}` with the manifests.

## Pre-commit gates

Every task's output passes through `lib/gates.ts` after the sanitizer and before anything is recorded: `verify-structure` checks (heading anchors, tag parity, hrefs, fence count/language/body, frontmatter shape), an MDX compile with the site's parser setup (`src/lib/md/compile.ts`: heading-id escape, gfm, heading-id, slug; the ToC/JSX/image passes run after parsing and cannot change validity), and for JSON a nested key-path parity check. Incremental output is held to **no new structural errors relative to the locale it replaces** -- about a fifth of the corpus carries pre-existing errors, and an absolute bar would freeze those files -- while full translations must be clean. A gate failure fails the task (`[gate] ...`), nothing is stamped, the pair retries next run and quarantines on the second strike. The sanitizer runs inside the task on the task's own output, so the gates judge exactly what ships. `finishOutput` (`pipeline.ts`) sets the file ending inside sanitize, before the gates. A full translation takes its English source's ending (`matchTrailingNewline`): the model drops the trailing newline often, and mirroring English leaves the six English files that end without one alone. An incremental output keeps the ending of the locale file it replaces (`keepCommittedText`) until English changes its own ending, so the 5,640 of 8,182 translated markdown files that end without a newline are not touched by unrelated English edits; each takes English's ending when that changes, or gains the newline when retranslated in full.

Two model artifacts are repaired deterministically rather than failed. An invented empty `{#}` anchor -- English requires one on h1-h4 only, so an h5 legitimately has none and the prompt still tells the model to preserve anchors -- is stripped by `fixEmptyHeadingAnchors`, which scans lines with a fence counter. **Never reintroduce a code-block split there**: the previous version split on a regex whose inline-code alternative matches across newlines, so one stray backtick swallowed every heading up to the next one, and PR #19474 stripped 9 of 11 anchors and failed the gate on the rest in all 24 locales. And a `frontmatter:<key>` value returned with its YAML key attached (`title: "..."`) has that exact prefix stripped by `stripEmittedKeyPrefix` before it is applied.

JSON placeholder checks compare the ICU **AST**, not raw occurrences. A plural carries one branch per CLDR category, so Czech (one/few/other) repeats `{count}` three times where English (one/other) repeats it twice and both are correct -- counting occurrences quarantined five locales of `page-organizations-enterprise.json` in PR #19474. It was rejecting 65 strings across 37 files in the committed corpus, of which only 4 were plural counts -- 61 were the tag half of the same multiset, a single `<strong>` pair in English legitimately becoming two in Hindi, Japanese or German word order -- and exactly one is a real defect. Placeholder **names** are compared as a set; occurrences are counted only for names no plural or select branch uses, so a dropped repeat in flat prose still fails. Branches are then checked individually, because a name surviving in one branch keeps the set equal while another branch silently loses it: missing from `other` is an error, missing from `one`/`zero`/`=0`/`=1` is a warning (idiomatic -- "a year", "no years"), missing from any other category is an error. Parsing uses `ignoreTag: true` because our strings carry HTML with attributes (`<a href="...">`), which ICU tag syntax rejects -- 200 English strings fail to parse without it -- and bare `<tag>` names are checked separately for set equality and balance. A translation that fails to parse while English parses is `json-icu-parse`.

`code-fence-content` is the backstop for fence protection: it compares every non-prose fence body against English with comments and trailing whitespace ignored. Tool directives such as `// SPDX-License-Identifier: MIT` count as code, not comments. Comments are exempt because a translated code comment is wanted, not a defect -- 8,431 corpus fences carry one. The corpus baseline is ~1,575 `code-fence-content` and ~101 `code-fence-lang` findings, a mix of translated ASCII diagrams from the untagged-fence bug and translations that predate an English code edit; incremental output is judged against that baseline, so they do not block.

## One-off repair scripts

Two scripts under `src/scripts/intl-pipeline/` repair the corpus. **Neither is part of a pipeline run, and that is deliberate**: both rewrite committed content or manifests outside the manifest model, so they belong in a reviewable PR of their own where a human reads the diff. Wiring either into `main.ts` would let it paper over exactly the regressions the gates exist to surface. Both are idempotent and both take `--dry-run`.

| Script                 | Run it when                                                   | What it does                                                                                 |
| ---------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `migrate-manifests.ts` | `intl-content-tree` bumps `MANIFEST_VERSION`                  | Re-derives every `source.json` from its own recorded English. See `references/manifests.md`. |
| `repair-anchors.ts`    | `verify-structure` reports `heading-anchor` across many files | Copies each translated heading's `{#id}` from its English counterpart, positionally.         |

`repair-anchors.ts` only touches a file whose heading count **and** level sequence match English exactly -- that match is what makes "the Nth heading" a safe identity -- and discards any repair that would raise the file's error count. Files whose outline genuinely diverged are reported and left for retranslation; they need `mode: full`, not a mechanical fix. Heading IDs are the same ASCII slugs in every locale, so copying from English is restoration, not invention.

It exists because run 29962972384 (2026-07-22) returned headings without their `{#id}` and Phase 5 took the model's heading line, dropping 815 anchors across 322 files. The propagation bug was fixed in `6126795b7e` a week later, but nothing repaired the corpus, and since `findStructuralRegressions` scores a run against the locale it starts from, the loss became the baseline every later run preserved (PR #19325 cleared it: 935 `heading-anchor` errors down to 15).

The gates added in #19316 are what stop this recurring -- a run that drops an anchor now fails its task instead of stamping. If `repair-anchors.ts` ever finds a large batch again, treat that as a gate escape and investigate the run, rather than repairing and moving on.

## Diagnosing a completed run

A run finished. Before trusting it, audit it — a green "success" conclusion can still hide skipped files (RECITATION etc.). This is the recipe; it's faster than reading the whole log top-to-bottom.

**1. Read the PR body first.** The pipeline's PR body carries the per-run summary and a "N task(s) failed" block with copy-paste rerun commands. That block is the authoritative list of what did NOT translate. (If the PR step itself failed — see "PR body too large" below — the body may be a hand-written recovery summary instead.)

**2. Grep the log for the high-signal lines** (logs are huge; the head is just ~30k-file checkout noise — grep, don't scroll):

```bash
gh run view <run-id> --log > /tmp/run.log
grep -iE "\[ERROR\]|##\[error\]|RECITATION|finishReason|Failed to update ref|Merge conflict|TARGET_PATH|task\(s\) failed" /tmp/run.log
# RECITATION victims (discount large chunked files like apis/json-rpc — chunk fan-out inflates counts):
grep -oE "file=public/content/[^ ]+ lang=[a-z-]+" /tmp/run.log | sort | uniq -c | sort -rn
```

**3. Verify content/manifest parity on the branch** (catches manifest drift — see next section):

```bash
git fetch origin
git diff --name-only origin/dev...origin/intl/pending-dev > /tmp/changed.txt
grep -c "content/translations/.*\.md$" /tmp/changed.txt     # translated markdown
grep -c "^src/intl/.*\.json$" /tmp/changed.txt              # translated JSON (minus manifests)
grep -c "^\.manifests/.*source\.json$" /tmp/changed.txt     # source manifests
grep -c "^\.manifests/.*translation\.json$" /tmp/changed.txt # translation manifests
```

Healthy run: every translated content file has a matching `.manifests/<destPath>/source.json` (+ `translation.json` where placeholders apply). Manifests live in `.manifests/{destPath}/` — NOT next to the locale file. If content counts vastly exceed manifest counts, you have drift.

Error-string -> source map (where to look when a signature appears):

| Log signature                                       | Source                                      |
| --------------------------------------------------- | ------------------------------------------- |
| `Failed to update ref` / squash errors              | `lib/github/commits.ts` (`SharedCommitter`) |
| `Key set mismatch` / `Suspiciously short` / refusal | `lib/llm/output-validation.ts`              |
| `FINISH_REASON` / `RECITATION`                      | `lib/llm/gemini.ts`                         |
| PR body assembly / length                           | `lib/workflows/pr-creation.ts`              |
| rate-limit backoff (403/429)                        | `lib/utils/fetch.ts`                        |

## Manifest drift after a run

**Symptom:** the PR diff shows many translated content files but few/no `.manifests/` updates (content/manifest parity check in step 3 above fails badly).

**What it means:** content shipped without its manifest. The manifest still reflects the pre-run English state, so the NEXT run sees those files as still-needing-translation and re-translates all of them — a churn loop that also blocks running the pipeline on every merge.

**Historical cause (FIXED):** a `SharedCommitter` ref race — guarded since by `tests/unit/intl-pipeline/commit-ref-race.spec.ts`. Fresh drift therefore means a NEW throw point between a content commit and its manifest commit in `main.ts` (`runFullTranslation`/`runIncremental`), not the committer.

**Recovery for a branch already in a drift state:** the content on the branch is correct, only the manifests are stale. Cheapest correct path is to discard and re-run clean; the alternative is a `stamp_only` pass, which rewrites only the `source.json` of pairs whose English moved (asserting their committed content is current) and leaves `translation.json` stale; fragile, and only worth it to preserve an expensive run.

## PR body too large

**Symptom:** the run translates fine but the pipeline's own PR-creation step fails because the auto-generated body (which lists every changed file) exceeds GitHub's 65,536-char limit. Common on full-tree runs (~900+ files).

**Recovery:** open the PR manually with a consolidated summary (per-language + per-area counts, omit the per-file list), pointing at the run. The translations are already committed to `intl/pending-{base}`; only the PR-body generation failed. Durable fix: cap/clip the body in `lib/workflows/pr-creation.ts`.

## Wedged pending branch (`intl/pending-intl-pending-*`)

**Symptom:** runs fail at the pre-flight merge gate with a doubled branch name like `intl/pending-intl-pending-dev`, and dispatch retries keep cancelling each other under the workflow's concurrency group.

**Cause:** a run was dispatched with a `target_branch`/base that produced a doubled `intl/pending-` prefix; that branch has conflicts so every retry aborts.

**Recovery:** delete the wedged branch, then re-run with the correct (blank or `dev`) base so the target resolves to plain `intl/pending-dev`.

## Bad translation (not yet merged)

The pending PR has a wrong translation. Causes: bad Gemini output, missing ETHGlossary term, false-positive sanitizer fix, prompt context confusion.

**Fix:** re-run the pipeline for that file+locale with `mode: full`. A default (`auto`) re-run skips any pair whose English hasn't changed since its manifest, so it leaves the bad translation in place.

```bash
gh workflow run intl-pipeline.yml \
  -f target_path="public/content/some-page/index.md" \
  -f target_languages="ja" \
  -f mode=full
```

If the issue is a glossary deviation, the auto-fix step in `/review-translations` will catch it. If the issue is something the policy doesn't yet cover, the right fix is upstream — either add the term to ETHGlossary or correct the per-language entry there.

## Bad translation (already merged to dev)

The bad translation made it past review and is now on `dev`. The next pipeline run won't notice because the manifest matches the (bad) locale state.

**Fix:** re-run with `mode: full` for that file.

```bash
gh workflow run intl-pipeline.yml \
  -f target_path="public/content/some-page/index.md" \
  -f target_languages="ja" \
  -f mode="full"
```

`mode: full` ignores manifest state and regenerates from scratch.

## Corrupted manifests

Either manifest file is malformed, missing, or out-of-sync with the locale content (e.g., hand-edited locale + stamped manifest no longer matches).

**Fix:** delete the manifest files for the affected file+locale. The pipeline auto-detects "no manifest" and runs full translation, regenerating both manifests.

```bash
rm -r .manifests/public/content/translations/ja/some-page/index.md/
gh workflow run intl-pipeline.yml -f target_path=public/content/some-page/index.md -f target_languages=ja
```

**Important:** delete BOTH manifests if you delete one. The translation manifest is meaningless without its source manifest companion.

## Nuclear recovery

Worst case: a whole locale is corrupted, or you want a clean sweep for a language.

**Fix:** delete all manifests for that locale and re-run full.

```bash
rm -rf .manifests/public/content/translations/ja .manifests/src/intl/ja
gh workflow run intl-pipeline.yml -f target_languages=ja -f mode=full
```

This is expensive (full retranslation of the language) but always safe. Equivalent to a fresh translation sweep.

## Build failure on a locale

`pnpm build` fails for a specific locale; English builds fine. Almost always one of:

1. **MDX syntax error** — raw `<` before numeric, unclosed backtick, orphaned closing tag, JSX attribute with inner unescaped quote. The sanitizer should have caught it; if it didn't, that's a sanitizer bug.
2. **Translated href** — internal link translated (e.g., `/governance` → `/gobernanza`); the destination doesn't exist.
3. **Missing component import** — locale references a JSX component the English doesn't (or vice versa); structural drift the pipeline missed.

**Fix:**

- Run `/fix-sanitizer-bug --language={lang} --issue="..."` if the pattern is a sanitizer gap
- Otherwise: scoped manual fix on the specific file. The manifest stays valid as long as the fix doesn't propagate an English change (see `references/non-english-edits.md`).

For systemic patterns: file a sanitizer test research entry in `docs/solutions/integration-issues/sanitizer-test-research.md` and add a sanitizer fix function (test-first).

## Pending branch stuck

The `intl/pending-{base}` PR has merge conflicts you can't resolve, or the branch's history looks wrong.

**Do NOT:** rebase, squash, or force-push `intl/pending-{base}`. The pipeline depends on its history. Force-pushing breaks future drift detection because the manifests on pending refer to specific commits.

**Options:**

- If base moved forward cleanly (no conflicts with pending's translations): the next pipeline run will merge base→pending automatically.
- If there's a real conflict (someone hand-edited a locale on base, conflicting with pending's translation of the same file): close the pending PR without merging, delete the pending branch, re-run the pipeline. It creates a fresh pending from current base and translates the delta from there.

```bash
# Close pending PR (after confirming no work is lost)
gh pr close --delete-branch <pending-pr-number>
gh workflow run intl-pipeline.yml -f target_languages=<affected-langs>
```

## LLM returned garbage / refused (`finishReason`)

The Gemini adapter at `src/scripts/intl-pipeline/lib/llm/gemini.ts` checks `response.candidates[0].finishReason` after every call and handles retries. Non-STOP finish reasons are logged at WARNING level — search workflow logs for `FINISH_REASON` if a section seems to be missing translation output. Values to know:

- `STOP` — normal completion
- `MAX_TOKENS` — output truncated; section probably too large. Chunking in `src/scripts/intl-pipeline/lib/llm/json-batcher.ts` should handle it, but adversarial cases can slip through; re-running with `mode: full` for that file forces a fresh chunking pass.
- `SAFETY` — content filter blocked it. Safety settings are `BLOCK_NONE` in the adapter, but blocks can still trigger on some edge content (mining/attack descriptions in certain non-Latin languages). If `BLOCK_NONE` doesn't help, the prompt or content needs rework, not the safety settings.
- `RECITATION` — model declined to reproduce training data. **Deterministic per file+language**, NOT transient: the adapter retries the byte-identical prompt up to 3x and gets the identical `RECITATION` every time (`tokens_out=0`), then gives up. The file+lang is then skipped — it ships untranslated (keeps its prior/English state), is recorded as a failed task, and listed in the PR body's failure block. Restarting the whole run will hit the exact same combos. Recurring victims are long reference docs (consensus-mechanisms `pos`/`poa`, `defi`, `ethash`, whitepaper) in fr/es/pt-br. The real fix is upstream of a plain retry: mutate before retrying (smaller chunks, secondary model, reworded prompt) or accept the skip and handle those files out-of-band. Don't burn time expecting a re-run to clear them.
- `OTHER` — bucket catchall. Log shows full response; debug case-by-case.

For one-off malformed output, just re-run. For systemic failures, scope down to a single file+locale, copy the LLM call from the logs, and reproduce locally (prompt contamination from a neighboring section usually clears on re-run; if not, isolate to one section and bisect).

## Hand-edit damage assessment

Someone hand-edited a translated file. The fork is "was English unchanged when the edit happened?" — pre-English-change edits are fine, post-change edits desync the manifest. Full decision tree and the `stamp_only` procedure: `references/non-english-edits.md`.
