# Translation Pipeline -- Future Features

> **Maintenance:** Remove or update entries here as they are implemented. Do not let this file accumulate stale items.

---

## Pipeline Quality

### 1. Deep JSON Validation

**Problem:** Current validation only checks top-level JSON keys (`validateTranslatedJson` in `lib/llm/output-validation.ts`). Nested namespaces can have dropped or renamed keys at depth > 1 without detection.

**Proposed solution:** Recursive key comparison that walks the full object tree, reporting missing/added/renamed keys at any depth.

### 1b. Send heading lines to the LLM as translatable content

**Problem:** `buildSectionList` sends a section's body and passes its heading text as a prompt attribute, so headings are never translated by the incremental path. Phase 5 now supplies the heading deterministically (issue #18940), which keeps structure intact but leaves two gaps: a newly added section gets english-B's heading line until the next full pass, and a section whose English heading was relabelled (a rename with `labelHashChanged`) keeps its old translated label.

**Proposed solution:** Include the heading line in TRANSLATE content and validate that the response's `{#id}` matches, instead of routing the label around the model. Touches the prompt contract, `extractSections`, and `replaceSections`, so it needs its own change.

### 1c. Backfill image alt text in existing translations

**Problem:** Markdown image alt text is now translated, but only in sections the pipeline retranslates. Manifests are English-section hashes, so alt text in unchanged sections stays English (about 93% of comparable alts on dev, known-patterns #119), and `mode=full` must not be used on existing files (#104).

**Proposed solution:** An `alt_backfill` mode: for each file+locale whose `source.json` matches current English, pair English and locale images by src and send only the alts the locale left identical to English, one small call per file+locale through `callGeminiRaw`, with the image's translated paragraph as context and the file's glossary. Apply with `rebuildImage`, gate with `structuralRegressions` (incremental, baseline = the locale), and write no manifests (English did not move). `estimate.ts` needs a matching branch rendering the same prompts. Projected at about $0.01 per call, roughly $0.50 per locale.

---

## Pipeline Features

### 2. Restore Split PRs (one PR per language) -- nice-to-have

**Problem:** Large multi-language runs produce a single massive PR that's hard to review. This previously worked via a `SPLIT_PRS` workflow input (commit `a52be9ddd9`) but was removed during the pipeline rewrite.

**Nuance:** Today's orchestration assumes one `intl/pending-<base>` per base. Restoring split PRs means applying the full orchestration contract (base-into-pending merge, fail-fast, local-tree sync, temp branch, PR) independently per language -- e.g. `intl/pending-<base>-<lang>`. The old implementation predates this model, so it needs adaptation rather than cherry-pick.

---

## Automation

### 3. Auto-trigger Translations on Content Merge

**Problem:** Content changes merged to dev currently require manual triggering of the translation pipeline.

**Proposed solution:**

- GitHub Action that watches for merges to dev affecting `public/content/` or `src/intl/en/`
- Automatically triggers the translation workflow for changed files
- Should respect a cooldown/batch window to avoid triggering on every small merge

### 4. Full-language Retroactive Cleanup

**Problem:** Many languages were translated before current pipeline improvements. Those translations have the same class of issues found in Arabic (brand garbles, wrong compounds, etc.).

**Proposed solution:** After pending language reviews are complete:

- Run the full sanitizer against every translated language
- Apply transliteration banks and language-group-specific rules
- Re-translate files flagged as having too many issues

---

## Image Translation

### 5. Translate Text in Diagrams and Infographics

**Problem:** Educational diagrams and infographics contain English text that remains untranslated, creating a jarring experience on otherwise fully translated pages.

**Proposed approach:**

- Use Gemini's image generation capabilities to edit text within images
- Build a pipeline: identify images with translatable text, extract, translate, generate localized variants
- Track image freshness the same way as content files (by source SHA)

**Key challenges:** Text detection, visual quality with RTL scripts, maintenance when source diagrams update.

---

## Package Extraction

### 6. Extract i18n Tooling into Standalone Packages

**Problem:** Glossary, translation pipeline, and (future) image pipeline are embedded in the repo. Creates bloat and prevents reuse.

**Proposed approach:** Phased extraction:

1. Extract glossary (data + lookup) into its own package
2. Extract pipeline core (prompt builder, normalizer, batcher, language groups) once stable
3. Repo-specific glue (Actions, sanitizer, manifests) stays in ethereum-org-website
