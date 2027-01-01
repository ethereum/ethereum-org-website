# Pipeline Architecture — Phase Walkthrough

The per-file pipeline is a deterministic pure function from English changes to a translated locale file with refreshed manifests. Six phases (plus a JSX attribute pass), each with explicit inputs/outputs and assertions. Canonical spec: `tests/specs/PIPELINE-SPEC.md` — this reference is a condensed walkthrough for debugging.

## Inputs

- **english-A**: previous English content, retrieved via `git show {sourceCommitSha}:{path}` from the stored source manifest
- **english-B**: current English content on disk
- **locale-A**: existing translation on disk, corresponding to english-A
- **source manifest** (`.manifests/{destPath}/source.json`): Merkle tree of english-A's content, including `sourceCommitSha`
- **translation manifest** (`.manifests/{destPath}/translation.json`): the `englishManifestHash` it was translated against, the placeholder order/values Gemini returned, and per-section status (no locale hashes)

## Output

- **locale-B**: updated translation reflecting all A→B changes

## Phase 1: Change Detection

Parses english-A and english-B into content trees (`parseMarkdown` or `parseJson` from `intl-content-tree`), runs `extractChanges` and `diff` to produce:

- **ChangeSet** — node-level changes: action (`update`/`add`/`remove`), path, elementType, contentType, old/new values; plus relocations (same hash, different path) and section renames (heading ID changed, content overlaps)
- **DiffResult** — section-level classifications: `unchanged`, `inertDrift`, `structuralDrift`, `translatableDrift`, `added`, `removed`, `renamed`, `reordered`

No false positives (unchanged content reported as changed). No false negatives (actual changes missed).

## Phase 2: Routing

Classifies each section into three lists:

- **deterministic**: applied by script — `inertDrift`, `structuralDrift`, `removed`, `renamed`, `reordered`
- **llm-required**: needs Gemini — `translatableDrift`, `added`
- **no-op**: `unchanged`

Key rule: a section with `translatableDrift` goes ENTIRELY to llm-required. The LLM receives english-B content (which already has the new inert values), so Phase 3 must NOT apply inert changes to llm-required sections.

Section-depth deduplication: `diff()` propagates hash changes up the tree, so an h3 change flags h2 and h1 ancestors as `translatableDrift`. Routing must pick only the **deepest** (leaf) section per change. A parent section flagged only because a child changed must NOT be re-translated.

Frontmatter fields are classified independently per field, by `TRANSLATABLE_ATTRIBUTES` (`lib/shared-patterns.ts`, the single list the manifest and the router share):

- `description`, `title`, `alt`, `summaryPoints`, `tags` → translatable; routed to the LLM as `frontmatter:<key>` pseudo-sections (a sequence travels as one item per line)
- everything else (`image`, `lang`, `template`, `published`, `topic`, `breadcrumb`, ...) → inert; propagated deterministically

Prose before the first heading has no anchor of its own; its root-level element changes collapse into the `_preamble` pseudo-section.

## Phase 3: Deterministic Propagation

Operates ONLY on deterministic-list sections. Ordering matters:

1. Heading ID renames first (so subsequent operations can locate sections by new IDs)
2. Section removals
3. Inert value updates (scoped to deterministic sections only)
4. Structural changes (component add/remove, attribute add)
5. Section reorders (last)

Inert replacement is precise, not naive find/replace:

- Scope to the narrowest heading section (by `{#id}`)
- Use element-type context patterns (`href="oldValue"` for links, `` `oldValue` `` for inline code)
- Match by OLD VALUE, never by position — SOV languages (Korean, Urdu) reorder inline elements
- Verify the old value exists before replacing; skip with warning if not

JSON: walk the parsed object to the target key, apply targeted replacement within the value string (hrefs, ICU variables, HTML attributes), `JSON.stringify` with 2-space indent.

Frontmatter (markdown): every edit goes through the `yaml` Document API (`lib/llm/frontmatter.ts`), mutating nodes in place so quoting, block vs flow sequences, and comments survive. Sequence items are matched by old value before index, so a locale list that drifted out of step with English is not edited at the wrong position. Item additions and removals and whole-field additions and removals are applied here too. If the locale's frontmatter is not valid YAML, it is left untouched.

## Phase 4: LLM Translation

For each llm-required section:

1. Extract section content from english-B (by heading ID)
2. Include surrounding context from locale-A (neighboring sections) for tone consistency
3. Send to Gemini with instructions: translate only this section, preserve markdown/components/links/code, do NOT translate code bodies / URLs / heading IDs
4. Receive translated section

Code fences never reach the model on either path. The full path replaces each with an opaque `<HTML-PLACEHOLDER-CODEBLOCK-* />` and restores the English fence verbatim (`content-normalizer.ts`); the incremental path lifts them out per section into `IncrementalPlan.codeBlocks` and restores them into the model's reply (`extractCodeFencesOnly` / `restoreCodeBlocksStrict`). The single exception is a **prose-tagged** fence -- ` ```text `, `txt`, `md`, `markdown`, `mdx`, listed in `PROSE_FENCE_TAGS` in `lib/shared-patterns.ts` -- whose body IS translated. An untagged fence counts as code: it used to count as prose, which is how German words landed inside a reproduced `clef` console transcript. If a fence holds prose that should be translated, tag it ` ```text ` in the English source; nothing else makes it translatable. A reply that dropped or duplicated a `<!-- CODE_BLOCK_n -->` placeholder is re-sent with a note (up to 3 attempts, keeping the reply that lost the least); only when every reply lost one does the task fail (classified `parse`, so it quarantines on the second strike) rather than commit a file with the fence missing. Inline code is lifted the same way on the incremental path (`liftInlineCode`, numbered `<HTML-PLACEHOLDER-CODE-n />` tags) and checked by `sectionCodeLoss`; lost inline code alone never fails a file (known-patterns #110).

Markdown image alt text is translated on both paths; the src and title never reach the model. The full path wraps the alt (`<HTML-PLACEHOLDER-IMAGE-hash>alt</...>`, like a link), the incremental path lifts each image after inline code into a numbered wrapper and restores it before inline code (`liftSectionProse` / `restoreSectionProse`, `IncrementalPlan.images`). Inside a prose fence (```` ```md ````) the paths differ, as they do for inline code: the full path wraps the alt, the incremental path sends the image raw. Both rebuild through `rebuildImage` (`lib/shared-patterns.ts`): src and title byte-for-byte from English, newlines collapsed, unescaped brackets, braces and any `<` that does not start a balanced tag pair, a self-closing tag or a placeholder escaped (backslash runs counted; so `a<b`, an unclosed `<br>` or `<https://x.org>` become literal text while the RTL `<span dir="ltr">...</span>` passes; inline code and the inside of kept tags are untouched), a dangling trailing backslash dropped, an emptied alt falls back to English. Images are paired by src, not position, when the gate checks alts. An image with an empty alt stays a self-closing `<HTML-PLACEHOLDER-IMAGE-* />`. An incremental reply whose images differ from English by src (dropped, repeated or invented; a raw `![alt](src)` with the right src and an alt counts as kept) or that empties an alt English gives is re-sent and ranks with a lost fence marker. The gate fails such a loss in a full translation, and in an incremental one unless the locale it replaces already had the same finding; in that case a loss every retry kept ships with only the retry warning; `verify-structure` fails a changed src or title (`img-src`) and an alt English has but the translation emptied (`img-alt-empty`). HTML `<img alt>` is not covered, nor is an alt with unescaped nested brackets, which neither path nor the gate parses (known instance: `![The change in Storage[6]](storage6.png)` in `developers/tutorials/reverse-engineering-a-contract/index.md`). Alt text in sections whose English never moves stays as it is (known-patterns #119) until a `mode: alt_backfill` run, described below.

### Alt backfill (`mode: alt_backfill`)

A separate mode, not a phase of the per-file pipeline (`lib/llm/alt-backfill.ts`). For each markdown file+locale whose `source.json` matches current English, it pairs English and locale images by src (in order per src, outside frontmatter, fences, HTML comments and inline code; CRLF files are matched on an LF view and edited in place) and collects the alts the locale left byte-identical to English that read as words (`isProseAlt`, the predicate behind the `img-alt-untranslated` warning: three letters and more than one word, so bare names and acronyms stay). One `callGeminiRaw` call per pair (`label: "alt-backfill"`, so the run fuse applies) sends those alts, inline code lifted to numbered tags, each with up to 400 characters of the translated paragraph around its image (the paragraph before it when the image stands alone) and the glossary terms the alts use (`buildAltPrompt`, reusing `IMAGE_ALT_RULE`). Replies are applied through `rebuildImage` with src and title taken from the locale file; a reply that lost or invented inline code or kept a placeholder is dropped. The result goes through `runGates` in incremental mode with the locale as baseline; a prompt over `MAX_PROMPT_BYTES` (refused before the call, as `estimate.ts` marks it), an unparsable reply, a reply that applied nothing while missing, emptying or breaking an alt, or a gate failure throws (with at least one alt applied the pair ships and its detail names the missing ones, e.g. "9/10 alts (1 missing)"; those stay English for the next run); when the gate fails with several alts applied, each is gated on its own and the ones that pass ship if the gate then passes. A throw leaves the file unchanged and lists the pair as failed in the results table and PR body (never quarantined); a run with failures and no file or manifest written aborts. A reply that keeps every alt in English (names such as "ethereum.org POAP") is a skip, and the next run sends those alts again. The sanitizer does not run: it works on whole files and would rewrite text outside the alts, and its alt-relevant fixes (RTL spans, brand forms) are either already in the locale file or covered by the prompt; `rebuildImage` and the MDX gate keep a bad alt from shipping. No manifest is written, and the mode neither reads nor writes the quarantine (`modeTracksQuarantine` / `failureClass` in `lib/quarantine.ts`). `ESTIMATE_MODE=alt_backfill` (workflow `mode: estimate_alt_backfill`) calls the same `planAltBackfill` main.ts sends from and prices its prompts.

Comments inside those fences are still translated, on both paths, in a small call of their own (`buildCommentPrompt`; `translateFenceComments`, which writes each translation back inside its own fence, never into the finished page). Without it, retranslating a section would silently revert its comments to English. The call is non-fatal -- an English comment is a blemish, a failed task costs the whole file -- and the planner renders the real prompt into `commentPromptBytes` so the projection covers it. Tool directives (`// SPDX-License-Identifier: MIT`, `solhint-disable`, `eslint-disable`, `@ts-ignore`, `#!`, `# noqa`; `DIRECTIVE_COMMENT_RE` in `lib/shared-patterns.ts`) are not comments to `extractComments`, so no path sends them and `code-fence-content` compares them as code; the sanitizer's `restoreDirectiveComments` restores any that still come back translated. The comment prompt tells the model to keep identifiers, call expressions (`address(0)`), URLs and file names verbatim and to add no glosses; the sanitizer's `restoreFenceCode` puts back code lines that drifted from the English fence and the English text of a comment that gained a pasted glossary note (known-patterns 116-118).

Glossary entries reach every prompt through `relevantGlossary`, which rewrites two kinds: a "long form (ABBR)" entry whose prompt text (frontmatter text values included; paths, URLs and JSON keys excluded) has only the abbreviation is shown as `"ABBR" -> "ABBR"`, and a software, company or tool name (ETHGlossary `termRole` brand-or-project, programming-language or os-platform, from `/style-guide`) whose glossary form is not the English name is shown mapped to itself. Only those two kinds of line carry the "(English form, Latin script; inflect only if the language requires)" suffix; ordinary identity entries (pl `token`, `blockchain`) stay unmarked so they still decline. Only an abbreviation-like trailing parenthetical (short, letters or digits, a capital or `dapp`) splits off, and those of 4 characters or fewer match whole words only. A directive anywhere in a block comment keeps the whole block English. Names containing Ethereum, Ether or Bitcoin and the zh/zh-tw official brand names in `OFFICIAL_NATIVE_NAMES` keep their glossary forms. ETHGlossary notes stay out of the translation value (`FileGlossary.notes`): the full and incremental prompts show a note on its own "Usage note" line under its term, and the comment and JSX-attribute prompts never show one (known-patterns 116).

JSX components in the normalized path are replaced with `<HTML-PLACEHOLDER-COMPONENT-* />` placeholders BEFORE the prompt is built. Translatable attribute values are extracted as separate leaves and handled by Phase 4b. Non-normalized path (JSON files) preserves component tags raw with a "preserve exactly" prompt rule.

New sections: send english-B section content, get fresh translation.

Frontmatter translatable fields: the field's text is a `frontmatter:<key>` TRANSLATE section (sequences as one item per line); the model must return the same number of lines as English has items, or the field is rewritten from English so its shape matches. Without an LLM, English stands in, never a silent skip.

## Phase 4b: JSX Attribute Translation Pass

Separate pass because the Phase 4 prompt instructs the model to preserve component tags exactly. Doing attribute-value translation in the same call is unreliable (over- or under-translates).

What it does:

1. Reuse the english-B content tree
2. Walk for `elementType === "component-attribute"` nodes
3. Filter: attribute name in the allow-list (`TRANSLATABLE_ATTRIBUTES` in `src/scripts/intl-pipeline/lib/shared-patterns.ts`: `title`, `description`, `alt`, `label`, `aria-label`, `placeholder`, `buttonLabel`, `name`, `caption`, `contentPreview`, `location`) AND value passes the translatability heuristic (rejects URLs, paths, identifiers, code)
4. **Self-healing filter**: drop leaves whose English value no longer appears in the locale file (already translated). This makes the pass idempotent — re-running on a file with already-translated attrs is a no-op.
5. Batch leaves per language. Focused prompt: component name + attribute name + English value + glossary terms; instructions = translate value naturally, preserve product names per glossary, don't translate identifiers.
6. Receive translations; map back to leaves.
7. Apply via regex-based replacement (`attr="oldValue"` → `attr="newValue"`).
8. Failure isolation: malformed batch → skip those leaves, leave file untouched for those attrs, log warning.

Manifest impact: source manifest unchanged (source didn't change); translation manifest updated to reflect translated values.

### Phase 4 batching and its bounds

Changed sections are packed into as few calls as fit, not one per section. Packing rules, budgets, and the choke point live in `references/runbooks/cost-guard-tripped.md` ("How batching packs calls").

## Phase 5: Assembly

Splices LLM-translated sections (Phase 4) into the deterministically-updated locale file (Phase 3 output):

1. For each translated section, find its position by heading ID
2. **Section replacement**: replace the section body; the heading line is supplied deterministically (the locale's own for an existing section, english-B's for a new one). The LLM contract is body-only, so a heading is never taken from the model response -- and an empty response is discarded rather than written back.
3. For new sections, insert at the position matching english-B's section order. A locale can already carry a new section's paragraphs without its heading, at the end of the section before (known-patterns #139); when those last blocks match the English section by kind, links and code spans, numbers and length, the first of them carries a link or code span, and the predecessor keeps exactly as many blocks as English gives it plus its links and code, only the translated heading is inserted above them (`headinglessRun`). Sections without links or code, a new first section, and one whose predecessor the locale lacks are always inserted whole.
4. For translated frontmatter fields, replace the value in the frontmatter block

**Post-assembly invariants** (`findStructuralRegressions`, markdown only): the merged output is compared to english-B on heading count, `{#anchor}` set and href multiset, minus the same comparison for english-A vs locale-A so pre-existing drift isn't counted. Any regression this run introduced discards the merge and falls that file back to `runFullTranslation`. This is what makes `auto` safe as the default; `mode=full` is the fallback, not the routine choice. Because that baseline is english-A, a link new to english-B that locale-A already carried is invisible to it; a separate check flags such a link or inline code span when the merge leaves more copies than english-B and locale-A both have (the #139 duplicate). Accepted cost: the same condition trips, and sends the file to full translation, when a locale kept a link from an older English that English then adds again (48 pairs on dev at the time, e.g. slither findbugs, gaming `/get-eth/`), or when English swaps a link to one the locale already carries elsewhere.

## Phase 5b: Sanitize and gate

The task first drops abbreviation parentheticals the translation added where English has neither the parenthetical nor the bare token (`stripRunAbbreviations`, known-patterns 142), only in what the run translated: JSON messages that are new or whose English changed, and markdown lines the locale file did not already have, compared with code, link targets, URLs and `{#id}` masked so a target copied from English is not new text (everything in a full translation); it runs before the sanitizer so lines the sanitizer rewrites never read as new. It then sanitizes its own output (`runSanitizer` on the single file) and then runs the pre-commit gates (`lib/gates.ts`): `verify-structure` error checks, an MDX compile with the site's parser setup, nested JSON key parity. Incremental output must introduce no new structural errors relative to the locale it replaces; full output must be clean. A JSON file gets one re-request (`gateWithRerequest`) for the keys the gate rejects on per-key findings plus the new or changed values left byte-identical to English with a lowercase word of 4+ letters, or with any word of 4+ letters (`mayBeTranslated`) when the file already fails `json-english` (a lost batch, known-patterns 140); the request carries `KEEP_NAMES_RULE` (names, brands, units and identifiers stay English), and a re-requested English value the gate then names goes back to its earlier value, so the retry never makes a file worse; after it, `json-english` fails the file when more than `ENGLISH_VALUES_MAX_SHARE` (8%) and at least `ENGLISH_VALUES_MIN` (3) of the new values whose English has a lowercase word of 4+ letters (`shouldBeTranslated`, outside ICU syntax, tags, URLs, domains, inline code, numbers and the units gwei/wei/ether/eth) still equal English; a value the locale rightly keeps in English is neither counted nor re-requested: its English (case-insensitive) is kept unchanged under some key of any committed `src/intl/<locale>/*.json` (`keptEnglishInLocale`, read once per locale) or of the file being replaced, or the locale's ETHGlossary entry writes it as in English (`keptEnglishInGlossary`; loaded only when a value is left English). A re-request that fails, or whose re-gate throws, leaves the pre-retry bytes and verdict. Unchanged values (English equal to the manifest English and present in the baseline) never count. A failing gate throws `GateError`, the task fails, nothing below runs, and the pair is quarantined on its second strike (`references/recovery.md`).

## Phase 6: Manifest Update

1. Serialize english-B tree as the new source manifest
2. Record the base-branch commit the English was read from (the checkout, or the one merged into pending) as `sourceCommitSha`, not the live branch tip
3. Update translation manifest to reflect new locale state
4. Store both manifests for next incremental run

**On partial failure**: do NOT update either manifest. The next run should re-detect those changes and retry. Stamp manifests only when all phases successfully completed.

## Open questions / known gaps

Surfaced in `tests/specs/PIPELINE-SPEC.md`; load that doc when you hit one:

- Structural mismatch handling when a locale drops inline elements vs. English (e.g., Urdu drops 2 of 4 links in a sentence). Pipeline should flag, not silently skip — exact surfacing TBD.
- Duplicate inert values within one section (same URL twice, only one changed): match-by-value is ambiguous. Surrounding paragraph context may be a tiebreaker.
- Code fence insertion point for added structural fences — needs implementation-level definition relative to other elements.
- Partial-failure strategy is currently all-or-nothing on manifest stamping. Wasteful on retry; may revisit for per-section stamping later.
