/**
 * Incremental Translation Pipeline -- Entry Point
 *
 * Modes:
 *   "full"  -- Translate entire files from scratch via LLM
 *   "auto"  -- Detect drift since last run; propagate inert changes by script,
 *              send only changed prose to LLM (default)
 *   "alt_backfill" -- For pairs whose English has not moved, translate only the
 *              image alts the locale left in English; no manifests written
 *
 * Environment variables: see config.ts
 */

import { execFileSync } from "child_process"
import * as fs from "fs"
import * as path from "path"

import i18nConfig from "../../../i18n.config.json"

import {
  gateWithRerequest,
  keptEnglishInGlossary,
  keptEnglishInLocale,
  runGates,
  seedErrors,
} from "./lib/gates"
import {
  branchExists,
  createBranchFromSha,
  deleteBranch,
  ensurePendingBranch,
  getBranchObject,
  mergeBranchInto,
} from "./lib/github/branches"
import { getDestinationFromPath, SharedCommitter } from "./lib/github/commits"
import { backfillAlts, findAltCandidates } from "./lib/llm/alt-backfill"
import {
  restoreCodeBlocksStrict,
  restoreSectionProse,
} from "./lib/llm/code-block-extractor"
import {
  callReserveUsd,
  minimumFuseUsd,
  runFuseUsd,
  usageTotals,
} from "./lib/llm/cost-meter"
import {
  callGeminiRaw,
  isLlmAvailable,
  translateFenceComments,
  translateFile,
} from "./lib/llm/gemini"
import {
  PARSE_ATTEMPTS,
  translateBatchWithParseRetry,
} from "./lib/llm/incremental-translate"
import {
  extractAttributeLeaves,
  translateJsxAttributes,
} from "./lib/llm/jsx-attribute-translator"
import {
  buildJsonManifest,
  buildMarkdownManifest,
  englishForManifest,
  hasEnglishChanged,
  seedManifests,
} from "./lib/llm/manifest-adapter"
import { openRouterKeyStatus } from "./lib/llm/openrouter"
import { planIncrementalBatches } from "./lib/llm/plan"
import {
  KEEP_NAMES_RULE,
  loadGlossary,
  loadTermRoles,
} from "./lib/llm/prompt-builder"
import {
  failureClass,
  modeTracksQuarantine,
  Quarantine,
} from "./lib/quarantine"
import { generateTempBranchName } from "./lib/utils/branch-naming"
import type { TaskResult } from "./lib/utils/task-pool"
import { createTaskPool } from "./lib/utils/task-pool"
import {
  createOrUpdateTranslationPR,
  type SkippedPair,
} from "./lib/workflows/pr-creation"
import { logSection, shouldAbortRun } from "./lib/workflows/utils"
import {
  config,
  getExcludedReason,
  getUserExcludedReason,
  GLOSSARY_API_URL,
  normalizeTargetPath,
  routePair,
  validateTargetPath,
} from "./config"
import {
  INPUT_RATE_USD_PER_1M,
  LLM,
  LLM_PROVIDER,
  MANIFESTS_DIR,
  MAX_BATCHES_PER_FILE,
  MAX_PLANNED_PROMPT_BYTES,
  MAX_PROMPT_BYTES,
  MIN_CONTENT_BUDGET_BYTES,
  OUTPUT_RATE_USD_PER_1M,
  QUARANTINE_LANG,
  QUARANTINE_PATH,
} from "./constants"
import { runSanitizer, stripRunAbbreviations } from "./intl-sanitizer"
import type { LlmTranslator } from "./pipeline"
import {
  findStructuralRegressions,
  finishOutput,
  getLlmSectionIds,
  pipeline,
  restoreKeptBlocks,
} from "./pipeline"

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface FileContext {
  path: string
  content: string
  type: "markdown" | "json"
}

/** One line of the end-of-run table. */
interface PairResult {
  file: string
  locale: string
  status: "pass" | "skip" | "fail"
  detail: string
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function log(msg: string, level: "log" | "warn" | "error" = "log") {
  const prefix =
    level === "log" ? "[pipeline]" : `[pipeline] [${level.toUpperCase()}]`
  console[level](`${prefix} ${msg}`)
}

/**
 * Get manifest path (relative to repo root) for a given destination file.
 * Structure: .manifests/{destPath}/source.json or translation.json
 * Example: .manifests/public/content/translations/ar/about/index.md/source.json
 */
function getManifestPath(
  destPath: string,
  type: "source" | "translation"
): string {
  return path.join(MANIFESTS_DIR, destPath, `${type}.json`)
}

/**
 * Recursively collect files under `dir` whose name ends with `ext`.
 * Used to expand directory entries in TARGET_PATH (e.g. "public/content/videos/")
 * into their constituent files, restoring the pipeline's historical behavior
 * where directories were valid target paths.
 */
function walkForExt(dir: string, ext: string): string[] {
  const out: string[] = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    // Never descend into the translation output tree -- those are translated
    // files, not source files (validateTargetPath rejects them). Matters when
    // expanding the markdown root (public/content) for a full-tree run.
    if (entry.isDirectory() && entry.name === "translations") continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      out.push(...walkForExt(full, ext))
    } else if (entry.isFile() && full.endsWith(ext)) {
      out.push(full)
    }
  }
  return out
}

/**
 * The base-branch commit whose English this run reads, for the manifests. Not
 * the live branch tip: base can move after the checkout or the merge into
 * pending, and an edit stamped but never read is never translated.
 */
function englishCommit(pendingBranch: string | null): string {
  const git = (...args: string[]) =>
    execFileSync("git", args, { encoding: "utf-8" }).trim()
  if (!pendingBranch) return git("rev-parse", "HEAD")
  git("fetch", "origin", config.baseBranch)
  return git("merge-base", pendingBranch, "FETCH_HEAD")
}

function readLocalePath(
  destPath: string,
  fileType: string,
  locale: string,
  fileName: string
): string {
  if (fileType === "markdown") {
    return path.join(process.cwd(), destPath)
  }
  return path.join(process.cwd(), `src/intl/${locale}/${fileName}`)
}

function printTokenSummary(
  stats: Record<
    string,
    {
      totalInputTokens: number
      totalOutputTokens: number
      tasksCompleted: number
    }
  >,
  pipelineDurationMs: number
) {
  logSection("Token Usage Summary")

  const fmt = (n: number) => n.toLocaleString("en-US")
  const pad = (s: string, w: number) => s.padStart(w)

  console.log(
    `${"Language".padEnd(10)}| ${"Calls".padStart(5)} | ${"Input".padStart(10)} | ${"Output".padStart(10)} | ${"Total".padStart(10)}`
  )
  const sep = `${"-".repeat(10)}|${"-".repeat(7)}|${"-".repeat(12)}|${"-".repeat(12)}|${"-".repeat(12)}`
  console.log(sep)

  let grandInput = 0
  let grandOutput = 0
  let grandCalls = 0

  for (const [lang, s] of Object.entries(stats)) {
    const total = s.totalInputTokens + s.totalOutputTokens
    grandInput += s.totalInputTokens
    grandOutput += s.totalOutputTokens
    grandCalls += s.tasksCompleted

    console.log(
      `${lang.padEnd(10)}| ${pad(String(s.tasksCompleted), 5)} | ${pad(fmt(s.totalInputTokens), 10)} | ${pad(fmt(s.totalOutputTokens), 10)} | ${pad(fmt(total), 10)}`
    )
  }

  console.log(sep)
  const grandTotal = grandInput + grandOutput
  console.log(
    `${"TOTAL".padEnd(10)}| ${pad(String(grandCalls), 5)} | ${pad(fmt(grandInput), 10)} | ${pad(fmt(grandOutput), 10)} | ${pad(fmt(grandTotal), 10)}`
  )

  const estCost =
    (grandInput / 1_000_000) * INPUT_RATE_USD_PER_1M +
    (grandOutput / 1_000_000) * OUTPUT_RATE_USD_PER_1M

  const pipelineSecs = (pipelineDurationMs / 1000).toFixed(1)
  console.log(
    `\n  Estimated cost: ~$${estCost.toFixed(4)} (${LLM.models[0]}: $${INPUT_RATE_USD_PER_1M}/1M input, $${OUTPUT_RATE_USD_PER_1M}/1M output)`
  )
  // The meter counts every billed call, including retries and blocked
  // responses the per-language stats above never see.
  const metered = usageTotals()
  console.log(
    `  Metered: ${metered.calls} call(s), $${metered.costUsd.toFixed(4)} against the $${runFuseUsd().toFixed(2)} run fuse` +
      // Thinking tokens are billed as output. On the OpenRouter path they are
      // inside the output column above; the Gemini SDK omits them entirely.
      (metered.reasoningTokens
        ? `, of which ${metered.reasoningTokens.toLocaleString("en-US")} reasoning token(s) (~$${((metered.reasoningTokens / 1_000_000) * OUTPUT_RATE_USD_PER_1M).toFixed(2)})`
        : "")
  )
  console.log(`  Wall time: ${pipelineSecs}s`)
}

/**
 * One line per file+locale, so a run's outcome can be read without grepping,
 * and the same table as a GitHub job summary when running in Actions.
 */
function printResultTable(results: PairResult[]) {
  if (results.length === 0) return
  logSection("Results")
  const order = { fail: 0, skip: 1, pass: 2 } as const
  const sorted = [...results].sort(
    (a, b) =>
      order[a.status] - order[b.status] ||
      a.file.localeCompare(b.file) ||
      a.locale.localeCompare(b.locale)
  )
  const counts = { pass: 0, skip: 0, fail: 0 }
  for (const r of sorted) counts[r.status]++
  for (const r of sorted) {
    if (r.status === "pass") continue
    console.log(
      `${r.status.toUpperCase().padEnd(4)} [${r.locale}] ${r.file}${r.detail ? ` -- ${r.detail}` : ""}`
    )
  }
  console.log(
    `PASS ${counts.pass}  SKIP ${counts.skip}  FAIL ${counts.fail}  (${results.length} file+locale pair(s))`
  )

  const summaryPath = process.env.GITHUB_STEP_SUMMARY
  if (!summaryPath) return
  const rows = sorted
    .filter((r) => r.status !== "pass")
    .map(
      (r) =>
        `| ${r.status} | \`${r.file}\` | ${r.locale} | ${r.detail.replace(/\|/g, "\\|")} |`
    )
  const md = [
    `## Intl pipeline: ${counts.pass} passed, ${counts.skip} skipped, ${counts.fail} failed`,
    "",
    ...(rows.length
      ? ["| status | file | locale | detail |", "|---|---|---|---|", ...rows]
      : ["All pairs passed."]),
    "",
  ].join("\n")
  fs.appendFileSync(summaryPath, md)
}

/**
 * Build an LLM translator that batches section translations.
 * Uses batchSections for byte-size-aware splitting of large section lists.
 */
async function buildGeminiTranslator(
  englishContent: string,
  localeContent: string,
  fileType: "markdown" | "json",
  filePath: string,
  locale: string,
  sectionIds: string[],
  englishAContent: string
): Promise<{
  translator: LlmTranslator
  tokens: { input: number; output: number }
}> {
  if (sectionIds.length === 0) {
    return {
      translator: (_, content) => content,
      tokens: { input: 0, output: 0 },
    }
  }

  const langEntry = i18nConfig.find((l: { code: string }) => l.code === locale)
  const languageName = langEntry
    ? (langEntry as { code: string; name: string }).name
    : locale

  const glossaryTerms = await loadGlossary(
    englishContent,
    fileType,
    locale,
    GLOSSARY_API_URL
  )
  if (config.verbose && glossaryTerms.size > 0) {
    log(`  Glossary: ${glossaryTerms.size} terms for ${locale}`)
  }

  // Same planner MODE=estimate uses, so the projection and the run agree.
  const planned = planIncrementalBatches({
    filePath,
    fileType,
    locale,
    languageName,
    englishContent,
    localeContent,
    sectionIds,
    glossaryTerms,
    englishAContent,
  })

  if (!planned) {
    log(`  No sections matched for translation`)
    return {
      translator: (_, content) => content,
      tokens: { input: 0, output: 0 },
    }
  }

  const {
    batches: plan,
    budget,
    projectedBytes,
    translateCount,
    codeBlocks,
    codeLoss,
    inlineCode,
    images,
    keptBlocks,
    commentReuse,
  } = planned

  // A sane incremental update is a handful of batches. Hundreds means the
  // batching collapsed (see MAX_BATCHES_PER_FILE) and every batch would resend
  // the file's context -- fail the file instead of billing for it.
  if (planned.tooManyBatches) {
    throw new Error(
      `[cost-guard] ${filePath} (${locale}): incremental batching produced ` +
        `${plan.length} batches for ${translateCount} changed section(s), over the ` +
        `${MAX_BATCHES_PER_FILE} cap. Refusing to send; rerun this file with MODE=full.`
    )
  }

  // A splittable batch over the per-call ceiling means the batching budget and
  // the ceiling disagree -- fail the file rather than have callGeminiRaw refuse
  // mid-run, which would waste the calls already made for it.
  const oversized = plan.filter((b) => b.overCeiling)
  if (oversized.length > 0) {
    throw new Error(
      `[cost-guard] ${filePath} (${locale}): ${oversized.length} batch(es) exceed the ` +
        `${MAX_PLANNED_PROMPT_BYTES}-byte planning ceiling (largest ${Math.max(...oversized.map((b) => b.bytes))} bytes) ` +
        `despite being splittable. Refusing to send.`
    )
  }

  // Refuse the whole plan before the first request when it exceeds the budget.
  budget.assertProjected(
    projectedBytes,
    `${plan.length} incremental batch(es) for ${translateCount} changed section(s)`
  )
  log(
    `  Incremental plan: ${plan.length} batch(es), ${projectedBytes} of ${budget.limitBytes} budgeted prompt bytes`
  )

  // Null prototype -- see parseIncrementalResponse; a section id of
  // "constructor" must not resolve to Object through the chain.
  const allTranslations: Record<string, string> = Object.create(null)
  let totalInput = 0
  let totalOutput = 0

  for (const [index, batch] of plan.entries()) {
    budget.spend(batch.bytes, `batch ${index + 1}/${plan.length}`)

    log(
      `  Calling LLM: ${batch.translateIds.length} sections, ${batch.prompt.length} chars`
    )

    // A batch that cannot be parsed must fail the task. Continuing would leave
    // its sections untranslated, fall them back to English in assembly, commit
    // that, and stamp the manifest -- after which no drift is detected and the
    // English text is permanent in the locale file. Failing here costs this
    // file+locale's calls; every other locale's completed work is already
    // committed to the temp branch and still merges.
    //
    // So the batch is re-sent first: a malformed envelope is a sampling slip
    // that a fresh sample clears. The file budget is not charged for the
    // re-sends (see createFileBudget) -- the run fuse still meters them.
    const { translations, tokens, complaint } =
      await translateBatchWithParseRetry(
        batch,
        (prompt) =>
          callGeminiRaw(prompt, {
            filePath,
            targetLanguage: locale,
            label: "incremental",
            irreducible: batch.irreducible,
          }),
        (attempt, error) =>
          log(
            `  batch ${index + 1}/${plan.length} rejected (attempt ${attempt}/${PARSE_ATTEMPTS}), re-sending: ${error.message.split("\n")[0]}`,
            "warn"
          ),
        codeLoss ?? undefined
      )
    if (complaint)
      log(
        complaint.includes("kept-paragraph") ||
          complaint.includes("section sent")
          ? `  batch ${index + 1}/${plan.length} still breaks its kept paragraphs; the section will fail at restore: ${complaint}`
          : `  batch ${index + 1}/${plan.length} still loses code; shipping the closest reply for review: ${complaint}`,
        "warn"
      )
    Object.assign(allTranslations, translations)
    totalInput += tokens.input
    totalOutput += tokens.output
  }

  // Fence bodies never went to the model, so their comments are translated
  // here, in place, before anything restores them. Skipping this would revert
  // a retranslated section's comments to English.
  const lifted = [...codeBlocks.values()].flat()
  if (lifted.length > 0) {
    const commentTokens = await translateFenceComments({
      blocks: lifted,
      targetLanguage: locale,
      glossaryTerms,
      filePath,
      reuse: commentReuse,
    })
    totalInput += commentTokens.input
    totalOutput += commentTokens.output
  }

  const translatedIds = Object.keys(allTranslations)
  log(
    `  LLM returned ${translatedIds.length} sections (${totalInput} in, ${totalOutput} out)`
  )

  for (const id of sectionIds) {
    if (!Object.hasOwn(allTranslations, id)) {
      console.warn(`  Section "${id}" not returned by LLM`)
    }
  }

  return {
    translator: (sectionId: string, englishFallback: string) => {
      const translated = Object.hasOwn(allTranslations, sectionId)
        ? allTranslations[sectionId]
        : undefined
      const label = `${filePath} (${locale}) section "${sectionId}"`
      const keep = keptBlocks.get(sectionId)
      // English stands in for a missing reply, which would also drop the
      // locale's kept paragraphs: fail instead
      if (!translated) {
        if (keep)
          throw new Error(
            `${label}: no reply for a section with kept paragraphs`
          )
        return englishFallback
      }
      const withKept = restoreKeptBlocks(translated, keep, label)
      const prose = restoreSectionProse(
        withKept,
        inlineCode.get(sectionId),
        images.get(sectionId)
      )
      const blocks = codeBlocks.get(sectionId)
      return blocks && blocks.length > 0
        ? restoreCodeBlocksStrict(prose, blocks, label)
        : prose
    },
    tokens: { input: totalInput, output: totalOutput },
  }
}

/**
 * Sanitize the output and run the pre-commit gates. Returns the content to
 * record; throws GateError when the bytes must not be committed. The sanitizer
 * runs here, on the task's own output, rather than on the branch after the
 * squash: the gates have to judge what the sanitizer will actually ship.
 */
async function sanitizeAndGate(opts: {
  destPath: string
  content: string
  file: FileContext
  baseline?: string
  baselineEnglish?: string
  mode: "incremental" | "full"
  locale: string
}): Promise<{ content: string; tokens: { input: number; output: number } }> {
  return gateWithRerequest({
    destPath: opts.destPath,
    fileType: opts.file.type,
    english: opts.file.content,
    content: opts.content,
    baseline: opts.baseline,
    baselineEnglish: opts.baselineEnglish,
    keptEnglish: async () => {
      const glossary = await loadGlossary(
        opts.file.content,
        "json",
        opts.locale,
        GLOSSARY_API_URL
      )
      return new Set([
        ...keptEnglishInLocale(
          process.cwd(),
          opts.locale,
          path.basename(opts.destPath)
        ),
        ...keptEnglishInGlossary(glossary),
      ])
    },
    sanitize: async (output) => {
      // Before the sanitizer: lines it rewrites would read as this run's
      const text = stripRunAbbreviations({
        fileType: opts.file.type,
        output,
        english: opts.file.content,
        ...(opts.mode === "incremental" && {
          baseline: opts.baseline,
          baselineEnglish: opts.baselineEnglish,
        }),
      }).content
      const sanitized = await runSanitizer(
        [{ path: opts.destPath, content: text }],
        undefined,
        new Map([[opts.file.path, opts.file.content]])
      )
      const fixed =
        sanitized.changedFiles?.find((f) => f.path === opts.destPath)
          ?.content ?? text
      // The merge itself drops committed bytes too, not only the sanitizer
      const incremental = opts.mode === "incremental"
      return finishOutput(
        opts.file.type,
        text,
        fixed,
        opts.file.content,
        incremental ? opts.baseline : undefined,
        incremental ? opts.baselineEnglish : undefined
      )
    },
    gate: (output) =>
      runGates({
        destPath: opts.destPath,
        fileType: opts.file.type,
        english: opts.file.content,
        output,
        baseline: opts.baseline,
        baselineEnglish: opts.baselineEnglish,
        mode: opts.mode,
      }),
    translate: isLlmAvailable()
      ? async (json) => {
          const glossaryTerms = await loadGlossary(
            json,
            "json",
            opts.locale,
            GLOSSARY_API_URL
          )
          const r = await translateFile({
            filePath: opts.file.path,
            fileContent: json,
            fileType: "json",
            targetLanguage: opts.locale,
            glossaryTerms,
            useNormalizer: false,
            extraRule: KEEP_NAMES_RULE,
          })
          return { content: r.translatedContent, tokens: r.tokensUsed }
        }
      : null,
    onRerequest: (keys) =>
      log(
        `[${opts.locale}] ${opts.file.path}: re-requesting ${keys.length} key(s) the gate rejected or left in English (${keys.join(", ")})`
      ),
    onRerequestError: (message) =>
      log(
        `[${opts.locale}] ${opts.file.path}: re-request failed (${message})`,
        "warn"
      ),
  })
}

// ---------------------------------------------------------------------------
// Full Translation
// ---------------------------------------------------------------------------

async function runFullTranslation(
  file: FileContext,
  locale: string,
  destPath: string,
  committer: SharedCommitter,
  baseBranchSha: string,
  committedFiles: Array<{ path: string; content: string }>,
  localeBaseline?: string
): Promise<TaskResult> {
  log(`[${locale}] ${file.path}: full translation...`)

  const glossaryTerms = await loadGlossary(
    file.content,
    file.type,
    locale,
    GLOSSARY_API_URL
  )
  if (config.verbose && glossaryTerms.size > 0) {
    log(`[${locale}] Glossary: ${glossaryTerms.size} terms`)
  }

  const result = await translateFile({
    filePath: file.path,
    fileContent: file.content,
    fileType: file.type,
    targetLanguage: locale,
    glossaryTerms,
    useNormalizer: file.type === "markdown",
  })

  log(
    `[${locale}] ${file.path}: translated (${result.tokensUsed.input} in, ${result.tokensUsed.output} out)`
  )

  // Phase 4b: JSX attribute translation pass (markdown only)
  let finalContent = result.translatedContent
  if (file.type === "markdown") {
    const leaves = extractAttributeLeaves(file.content)
    if (leaves.length > 0) {
      const attrResult = await translateJsxAttributes({
        leaves,
        localeContent: finalContent,
        targetLanguage: locale,
        glossary: glossaryTerms,
        filePath: file.path,
      })
      finalContent = attrResult.content
      if (attrResult.appliedCount > 0 || attrResult.failedCount > 0) {
        log(
          `[${locale}] ${file.path}: jsx-attrs translated=${attrResult.appliedCount} skipped=${attrResult.skippedCount} failed=${attrResult.failedCount}`
        )
      }
      // Per PIPELINE-SPEC.md "On partial failure": skip manifest stamping if
      // any attr leaf failed to translate. Throwing here forces the pool to
      // mark this task failed; the next run will re-detect and retry.
      if (attrResult.failedCount > 0) {
        throw new Error(
          `[${locale}] ${file.path}: ${attrResult.failedCount} jsx-attr leaf(s) failed to translate; aborting before manifest stamp`
        )
      }
    }
  }

  const gated = await sanitizeAndGate({
    destPath,
    content: finalContent,
    file,
    baseline: localeBaseline,
    mode: "full",
    locale,
  })
  finalContent = gated.content

  // Build the manifests BEFORE recording any blob. Manifest construction is
  // pure and can throw (parse/serialize); doing it first means a builder error
  // aborts the task without leaving content recorded sans its manifest -- the
  // same content-without-manifest desync the ref-race fix already closed.
  const { source: sourceManifest, translation: translationManifest } =
    seedManifests(
      file.content,
      file.path,
      file.type,
      locale,
      baseBranchSha,
      result.placeholderOrder && result.placeholderMap
        ? {
            placeholderOrder: result.placeholderOrder,
            placeholderMap: result.placeholderMap,
          }
        : null
    )
  const smDest = getManifestPath(destPath, "source")
  const tmDest = getManifestPath(destPath, "translation")

  // Record content and its manifest(s) together, manifests last.
  await committer.commitFile(destPath, finalContent, locale)
  committedFiles.push({ path: destPath, content: finalContent })
  await committer.commitFile(smDest, sourceManifest, locale)
  if (translationManifest) {
    await committer.commitFile(tmDest, translationManifest, locale)
  }

  log(`[${locale}] ${destPath}: committed`)
  return {
    tokens: {
      input: result.tokensUsed.input + gated.tokens.input,
      output: result.tokensUsed.output + gated.tokens.output,
    },
  }
}

// ---------------------------------------------------------------------------
// Incremental Translation
// ---------------------------------------------------------------------------

async function runIncremental(
  file: FileContext,
  locale: string,
  destPath: string,
  sourceManifestJson: string,
  localeContent: string,
  committer: SharedCommitter,
  baseBranchSha: string,
  committedFiles: Array<{ path: string; content: string }>
): Promise<TaskResult> {
  let englishA: string
  try {
    validateTargetPath(file.path)
    const found = englishForManifest(sourceManifestJson, file.path, file.type)
    if (!found)
      throw new Error("manifest commit and rootHash both unresolvable")
    if (found.recovered)
      log(
        `[${locale}] ${file.path}: sourceCommitSha unresolvable, old English found by rootHash at ${found.sha}`
      )
    englishA = found.content
  } catch (err) {
    log(
      `[${locale}] ${file.path}: cannot retrieve old English (${err instanceof Error ? err.message : String(err)}), falling back to full translation`
    )
    return runFullTranslation(
      file,
      locale,
      destPath,
      committer,
      baseBranchSha,
      committedFiles,
      localeContent
    )
  }

  const englishB = file.content

  // The content tree finds no headings in CRLF text, so the merge would take the
  // whole page for its preamble and write English over the translation.
  if (englishA.includes("\r\n") || englishB.includes("\r\n")) {
    log(
      `[${locale}] ${file.path}: CRLF English, falling back to full translation`
    )
    return runFullTranslation(
      file,
      locale,
      destPath,
      committer,
      baseBranchSha,
      committedFiles,
      localeContent
    )
  }

  const llmSectionIds = getLlmSectionIds(
    englishA,
    englishB,
    file.type,
    localeContent
  )
  log(`[${locale}] ${file.path}: ${llmSectionIds.length} section(s) need LLM`)

  let translator: LlmTranslator | undefined
  let tokens = { input: 0, output: 0 }
  if (llmSectionIds.length > 0) {
    const geminiResult = await buildGeminiTranslator(
      englishB,
      localeContent,
      file.type,
      file.path,
      locale,
      llmSectionIds,
      englishA
    )
    translator = geminiResult.translator
    tokens = geminiResult.tokens
  }

  const result = pipeline(
    englishA,
    englishB,
    localeContent,
    file.type,
    translator
  )

  // Post-assembly invariants: if the merge lost or duplicated structure relative
  // to English, discard it and retranslate the file rather than commit it.
  const regressions = findStructuralRegressions(
    englishA,
    localeContent,
    englishB,
    result,
    file.type
  )
  if (regressions.length > 0) {
    log(
      `[${locale}] ${file.path}: structural regression (${regressions.map((r) => r.detail).join("; ")}), falling back to full translation`
    )
    return runFullTranslation(
      file,
      locale,
      destPath,
      committer,
      baseBranchSha,
      committedFiles,
      localeContent
    )
  }

  // Phase 4b: JSX attribute translation pass (markdown only)
  let finalContent = result
  if (file.type === "markdown") {
    const leaves = extractAttributeLeaves(file.content)
    if (leaves.length > 0) {
      const glossaryTerms = await loadGlossary(
        file.content,
        "markdown",
        locale,
        GLOSSARY_API_URL
      )
      const attrResult = await translateJsxAttributes({
        leaves,
        localeContent: finalContent,
        targetLanguage: locale,
        glossary: glossaryTerms,
        filePath: file.path,
      })
      finalContent = attrResult.content
      if (attrResult.appliedCount > 0 || attrResult.failedCount > 0) {
        log(
          `[${locale}] ${file.path}: jsx-attrs translated=${attrResult.appliedCount} skipped=${attrResult.skippedCount} failed=${attrResult.failedCount}`
        )
      }
      if (attrResult.failedCount > 0) {
        throw new Error(
          `[${locale}] ${file.path}: ${attrResult.failedCount} jsx-attr leaf(s) failed to translate; aborting before manifest stamp`
        )
      }
    }
  }

  const gated = await sanitizeAndGate({
    destPath,
    content: finalContent,
    file,
    baseline: localeContent,
    baselineEnglish: englishA,
    mode: "incremental",
    locale,
  })
  finalContent = gated.content
  tokens = {
    input: tokens.input + gated.tokens.input,
    output: tokens.output + gated.tokens.output,
  }

  // Build the source manifest before recording any blob (see runFullTranslation):
  // a builder throw must not leave content recorded without its manifest.
  const sourceManifest =
    file.type === "markdown"
      ? buildMarkdownManifest(englishB, file.path, baseBranchSha)
      : buildJsonManifest(englishB, file.path, baseBranchSha)
  const smDest = getManifestPath(destPath, "source")

  await committer.commitFile(destPath, finalContent, locale)
  committedFiles.push({ path: destPath, content: finalContent })
  await committer.commitFile(smDest, sourceManifest, locale)

  log(`[${locale}] ${destPath}: committed (incremental)`)
  return { tokens }
}

// ---------------------------------------------------------------------------
// Alt backfill
// ---------------------------------------------------------------------------

async function runAltBackfill(
  file: FileContext,
  locale: string,
  destPath: string,
  localeContent: string,
  committer: SharedCommitter,
  committedFiles: Array<{ path: string; content: string }>
): Promise<TaskResult & { skipped?: string }> {
  const result = await backfillAlts({
    destPath,
    english: file.content,
    locale: localeContent,
    targetLanguage: locale,
    call: (prompt) =>
      callGeminiRaw(prompt, {
        filePath: file.path,
        targetLanguage: locale,
        label: "alt-backfill",
      }),
  })
  if (result.content === null)
    return { tokens: result.tokens, skipped: result.detail }
  await committer.commitFile(destPath, result.content, locale)
  committedFiles.push({ path: destPath, content: result.content })
  log(`[${locale}] ${destPath}: committed (${result.detail})`)
  return { tokens: result.tokens }
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
  const startTime = Date.now()
  logSection("Incremental Translation Pipeline")

  // MODE=estimate belongs to estimate.ts. Reaching main.ts with it means the
  // caller's routing is broken (as the workflow's was on run 31743585214), and
  // every non-"full" value otherwise falls through to a real translating run --
  // so refuse rather than spend money under a mode that promises not to.
  if (config.mode === "estimate") {
    throw new Error(
      `MODE=estimate must run estimate.ts, not main.ts. ` +
        `Use "pnpm intl:estimate" locally, or dispatch intl-pipeline.yml with mode=estimate ` +
        `from a ref whose run step routes estimate mode. Refusing to translate.`
    )
  }

  if (config.mode === "alt_backfill" && config.stampOnly) {
    throw new Error("MODE=alt_backfill writes no manifests; unset STAMP_ONLY.")
  }
  if (config.mode === "full" && config.stampOnly) {
    throw new Error("MODE=full translates every pair; unset STAMP_ONLY.")
  }

  if (config.dryRun)
    throw new Error(
      "DRY_RUN is not supported: this run would call the model and commit. Use `pnpm intl:estimate` for a preview."
    )
  // Without a key, changed sections would ship in English and be stamped current
  if (!config.stampOnly && !isLlmAvailable())
    throw new Error(`No API key set for LLM provider "${LLM_PROVIDER}"`)

  // Blank TARGET_PATH means "translate everything": seed with the JSON and
  // markdown source roots, which the directory-expansion pass below resolves to
  // every source file (excluding the translation output tree and the
  // do-not-translate list).
  const targetPaths = config.targetPaths.length
    ? config.targetPaths
    : [config.jsonRoot, config.mdRoot]
  if (!config.targetPaths.length) {
    log("TARGET_PATH is blank -- translating all source files (full tree)")
  }

  const targetLanguages = config.allInternalCodes
  const baseBranch = config.baseBranch
  const targetBranch = config.targetBranch

  log(`Target: ${targetBranch} (base: ${baseBranch})`)
  log(`Files: ${targetPaths.join(", ")}`)
  log(`Languages: ${targetLanguages.join(", ")}`)
  log(`Mode: ${config.mode}`)
  log(`Concurrency: ${config.concurrency}`)
  log(
    `Bounds: ${MAX_PROMPT_BYTES} bytes per call x chunks of changed content per file+locale, $${runFuseUsd().toFixed(2)} run fuse (INTL_MAX_COST_USD)`
  )
  // Reservations for calls in flight count against the fuse. Say what one wave
  // at this concurrency holds, and refuse a fuse that cannot clear even the
  // smallest possible wave -- that run would trip on reservations alone.
  const minFuse = minimumFuseUsd(config.concurrency)
  log(
    `Reserve per call: $${callReserveUsd(MIN_CONTENT_BUDGET_BYTES).toFixed(3)} (smallest) .. $${callReserveUsd(MAX_PROMPT_BYTES).toFixed(2)} (ceiling); one wave of ${config.concurrency}: $${minFuse.toFixed(2)} .. $${(config.concurrency * callReserveUsd(MAX_PROMPT_BYTES)).toFixed(2)}`
  )
  if (runFuseUsd() < minFuse) {
    throw new Error(
      `INTL_MAX_COST_USD=$${runFuseUsd().toFixed(2)} cannot clear one wave of ${config.concurrency} calls ` +
        `(minimum reservation $${minFuse.toFixed(2)}). Raise the fuse or lower the concurrency input.`
    )
  }
  log(`Provider: ${LLM.name} (${LLM_PROVIDER})`)

  // The provider-side ceiling is the one guard that survives a bug in the ones
  // above it, so state it -- or say plainly that there isn't one.
  if (LLM_PROVIDER === "openrouter") {
    try {
      const key = await openRouterKeyStatus()
      // Print the reset window: a $100 daily limit and a $100 lifetime limit
      // read identically on limit/limit_remaining alone.
      const window = key.limitReset ? `per ${key.limitReset}` : "total"
      log(
        key.limit === null
          ? `[WARN] OpenRouter key has NO credit limit set -- only this run's own guards apply`
          : `OpenRouter key limit: $${key.limit.toFixed(2)} ${window}, $${(key.limitRemaining ?? 0).toFixed(2)} remaining`
      )
    } catch (err) {
      log(
        `[WARN] OpenRouter key lookup failed: ${err instanceof Error ? err.message : String(err)}`
      )
    }
  } else {
    log(
      `[WARN] Gemini direct: no provider-side spend ceiling exists on this key`
    )
  }

  // Before any task: a failure inside one is recorded per file, not fatal
  const termRoles = await loadTermRoles(GLOSSARY_API_URL)
  log(`Glossary term roles: ${termRoles.size}`)

  // If the pending branch already exists (prior run against the same base),
  // use it as the baseline: merge current base into it first (fail-fast on
  // conflict), sync local working tree from it so drift detection reads the
  // latest stamped manifests, and branch the temp branch off of it.
  const pendingExists = await branchExists(targetBranch)
  let tempBranchSourceSha: string

  if (pendingExists) {
    log(`Pending branch exists: ${targetBranch}`)
    log(`Merging ${baseBranch} into ${targetBranch}...`)
    const merged = await mergeBranchInto(baseBranch, targetBranch)
    if (!merged) {
      throw new Error(
        `Cannot merge ${baseBranch} into ${targetBranch}. ` +
          `Either resolve conflicts on ${targetBranch} manually, or delete the branch and retry. ` +
          `Aborting before any translation work.`
      )
    }
    tempBranchSourceSha = (await getBranchObject(targetBranch)).sha

    // Force-update the local ref and check out pending's versions of the
    // manifest and content paths. This is destructive to any local edits in
    // those paths and is intended to run in CI (GitHub Actions) only, where
    // the working tree is ephemeral. The pipeline requires GEMINI_API_KEY
    // which is loaded from GH Secrets, so accidental local invocation is
    // unlikely, but edits in the listed paths will be clobbered if it happens.
    log(`Syncing local working tree from ${targetBranch}...`)
    execFileSync(
      "git",
      ["fetch", "origin", `+${targetBranch}:${targetBranch}`],
      { stdio: "inherit" }
    )
    execFileSync(
      "git",
      [
        "checkout",
        targetBranch,
        "--",
        ".manifests",
        "public/content",
        "src/intl",
      ],
      { stdio: "inherit" }
    )
  } else {
    tempBranchSourceSha = (await getBranchObject(baseBranch)).sha
  }

  // Create temp working branch for crash safety (from pending if it exists, otherwise base)
  const tempBranch = generateTempBranchName()
  log(`Temp branch: ${tempBranch}`)
  await createBranchFromSha(tempBranch, tempBranchSourceSha)
  const baseBranchSha = englishCommit(pendingExists ? targetBranch : null)
  const committer = new SharedCommitter(tempBranch)
  await committer.init()

  const committedFiles: Array<{ path: string; content: string }> = []
  let hasCommits = false
  // Per-task failures captured with file context. Populated by submitWithContext
  // wrapper so we can report rich failure info in the PR body and surface
  // copy-pasteable rerun commands. Pool's own error tracking still runs in
  // parallel for the orchestration-level "did anything fail" check.
  const failures: Array<{
    locale: string
    file: string
    message: string
    quarantined?: boolean
  }> = []
  const results: PairResult[] = []
  const skipped: SkippedPair[] = []

  // Pairs that failed deterministically on an earlier run against the same
  // English are skipped, not retried. `mode: full` is a human asking for the
  // pair and bypasses the list.
  const quarantine = Quarantine.load(process.cwd())
  if (quarantine.size > 0) {
    log(
      `Quarantine: ${quarantine.size} entr(y/ies) loaded from ${QUARANTINE_PATH}`
    )
  }
  const englishHashes = new Map<string, string>()
  const englishHashOf = (file: FileContext): string => {
    let h = englishHashes.get(file.path)
    if (!h) {
      const manifest =
        file.type === "markdown"
          ? buildMarkdownManifest(file.content, file.path)
          : buildJsonManifest(file.content, file.path)
      h = (JSON.parse(manifest) as { rootHash: string }).rootHash
      englishHashes.set(file.path, h)
    }
    return h
  }

  // Resolve target paths in five passes:
  //   1. Normalize  (log-level: auto-prefix and strip accidental locale paths)
  //   2. Exist?     (error-level: fail early if any path is missing on disk)
  //   3. Expand     (directory entries -> their constituent files)
  //   4. Validate   (hard errors still throw)
  //   5. Excluded?  (warn-level: skip and continue; throw only if all excluded)
  const normalizedPaths = targetPaths.map((fp) =>
    normalizeTargetPath(fp, (from, to) =>
      log(`Normalizing "${from}" -> "${to}"`)
    )
  )

  const missing = normalizedPaths.filter(
    (fp) => !fs.existsSync(path.resolve(fp))
  )
  if (missing.length > 0) {
    log(`${missing.length} target path(s) do not exist on disk:`, "error")
    for (const m of missing) log(`  - ${m}`, "error")
    throw new Error(`Target path(s) not found on disk: ${missing.join(", ")}`)
  }

  // Expand directories to their constituent files. Markdown roots get every
  // .md file under the dir; JSON roots get every .json file under the dir.
  const expandedPaths: string[] = []
  for (const fp of normalizedPaths) {
    const abs = path.resolve(fp)
    if (fs.statSync(abs).isDirectory()) {
      const ext = fp.startsWith("src/intl/en") ? ".json" : ".md"
      const files = walkForExt(abs, ext).map((f) =>
        path.relative(process.cwd(), f)
      )
      log(`Expanded "${fp}" -> ${files.length} ${ext} file(s)`)
      expandedPaths.push(...files)
    } else {
      expandedPaths.push(fp)
    }
  }

  for (const fp of expandedPaths) {
    validateTargetPath(fp)
  }

  for (const excluded of config.excludePaths) {
    if (!expandedPaths.some((fp) => getUserExcludedReason(fp, [excluded])))
      log(`exclude_path "${excluded}" matches no target file`, "warn")
  }

  const activeTargetPaths: string[] = []
  for (const fp of expandedPaths) {
    const excludedBy = getExcludedReason(fp)
    if (excludedBy) {
      log(`Skipping "${fp}" -- in excluded list (${excludedBy})`, "warn")
      continue
    }
    activeTargetPaths.push(fp)
  }

  if (activeTargetPaths.length === 0) {
    const msg =
      "All target paths are in the excluded list; nothing to translate."
    log(msg, "error")
    throw new Error(msg)
  }

  // Load English files from disk
  const englishFiles: FileContext[] = activeTargetPaths.map((fp) => ({
    path: fp,
    content: fs.readFileSync(path.resolve(fp), "utf-8"),
    type: fp.endsWith(".json") ? ("json" as const) : ("markdown" as const),
  }))

  // Build task pool with per-language completion logging
  const pool = createTaskPool({
    concurrency: config.concurrency,
    onLanguageComplete: (lang, stats) => {
      log(
        `[${lang}] Complete: ${stats.tasksCompleted} tasks, ${stats.totalInputTokens} input, ${stats.totalOutputTokens} output tokens`
      )
    },
  })

  // Wraps pool.submit to attach file context to any thrown error -- the pool
  // only knows the locale; we want (locale, file, reason) for PR reporting.
  const tracksQuarantine = modeTracksQuarantine(config.mode)
  const submitWithContext = (
    locale: string,
    file: FileContext,
    fn: () => Promise<(TaskResult & { skipped?: string }) | void>
  ) => {
    pool.submit(locale, async () => {
      try {
        const out = await fn()
        if (tracksQuarantine) quarantine.clear(file.path, locale)
        results.push({
          file: file.path,
          locale,
          status: out?.skipped ? "skip" : "pass",
          detail: out?.skipped ?? "",
        })
        return out
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err)
        const cls = failureClass(message, config.mode)
        let quarantined = false
        if (cls) {
          const { entry, active } = quarantine.record({
            file: file.path,
            locale,
            englishHash: englishHashOf(file),
            class: cls,
            reason: message,
          })
          quarantined = active
          if (active) {
            log(
              `[${locale}] ${file.path}: quarantined (${cls}, attempt ${entry.attempts}) until ${entry.expiresAt.slice(0, 10)}`,
              "warn"
            )
          }
        }
        failures.push({ locale, file: file.path, message, quarantined })
        results.push({
          file: file.path,
          locale,
          status: "fail",
          detail: `${quarantined ? "quarantined: " : ""}${message.slice(0, 160)}`,
        })
        throw err
      }
    })
  }

  // Submit all file x language tasks to the pool
  for (const file of englishFiles) {
    for (const locale of targetLanguages) {
      const destPath = getDestinationFromPath(file.path, locale)
      const smPath = path.join(
        process.cwd(),
        getManifestPath(destPath, "source")
      )
      const localePath = readLocalePath(
        destPath,
        file.type,
        locale,
        path.basename(file.path)
      )

      const hasLocale = fs.existsSync(localePath)
      const hasManifest = fs.existsSync(smPath)

      // `mode: full` bypasses the list because a human asked for that pair.
      // `stamp_only` does not: stamping a pair that never translated cleanly
      // would declare a missing translation current and strand it.
      if (config.mode !== "full" && tracksQuarantine) {
        const held = quarantine.active(file.path, locale, englishHashOf(file))
        if (held) {
          log(
            `[${locale}] ${file.path}: skipped, quarantined (${held.class}) until ${held.expiresAt.slice(0, 10)}`,
            "warn"
          )
          skipped.push({
            locale,
            file: file.path,
            class: held.class,
            reason: held.reason,
            expiresAt: held.expiresAt,
          })
          results.push({
            file: file.path,
            locale,
            status: "skip",
            detail: `quarantined (${held.class}) until ${held.expiresAt.slice(0, 10)}`,
          })
          continue
        }
      }

      if (config.mode === "alt_backfill") {
        if (
          file.type !== "markdown" ||
          !hasLocale ||
          !hasManifest ||
          hasEnglishChanged(
            file.content,
            fs.readFileSync(smPath, "utf-8"),
            file.type
          )
        )
          continue
        const localeContent = fs.readFileSync(localePath, "utf-8")
        if (findAltCandidates(file.content, localeContent).length === 0)
          continue
        if (!isLlmAvailable()) {
          console.warn(`[${locale}] Skipping: LLM API key not set`)
          continue
        }
        submitWithContext(locale, file, () =>
          runAltBackfill(
            file,
            locale,
            destPath,
            localeContent,
            committer,
            committedFiles
          )
        )
        continue
      }

      const route = routePair({
        mode: config.mode,
        stampOnly: config.stampOnly,
        hasLocale,
        hasManifest,
      })

      if (route === "skip") {
        log(`[${locale}] ${file.path}: stamp only, no locale file to stamp`)
        results.push({
          file: file.path,
          locale,
          status: "skip",
          detail: "stamp only: no locale file",
        })
        continue
      }

      // A locale file with no manifest that was translated elsewhere (copy
      // migrated from another file): record it as current, never retranslate it
      if (route === "seed") {
        log(
          `[${locale}] ${file.path}: no manifest, seeding from the existing translation`
        )
        const localeContent = fs.readFileSync(localePath, "utf-8")
        submitWithContext(locale, file, async () => {
          // Stamping an incomplete file current would strand its gaps for good
          const errors = seedErrors(
            file.type,
            file.content,
            localeContent,
            destPath
          )
          if (errors.length > 0)
            throw new Error(
              `[${locale}] ${file.path}: not seeded, the locale file fails ${errors.length} structure check(s): ${errors.slice(0, 5).join("; ")}`
            )
          const seeded = seedManifests(
            file.content,
            file.path,
            file.type,
            locale,
            baseBranchSha
          )
          await committer.commitFile(
            getManifestPath(destPath, "source"),
            seeded.source,
            locale
          )
          if (seeded.translation)
            await committer.commitFile(
              getManifestPath(destPath, "translation"),
              seeded.translation,
              locale
            )
          hasCommits = true
        })
        continue
      }

      if (route === "full") {
        const reason =
          config.mode === "full"
            ? "forced full"
            : !hasLocale
              ? "no locale file"
              : "no manifest"
        log(`[${locale}] ${file.path}: ${reason} -> full translation`)

        if (!isLlmAvailable()) {
          console.warn(`[${locale}] Skipping: LLM API key not set`)
          continue
        }

        submitWithContext(locale, file, () =>
          runFullTranslation(
            file,
            locale,
            destPath,
            committer,
            baseBranchSha,
            committedFiles,
            hasLocale ? fs.readFileSync(localePath, "utf-8") : undefined
          )
        )
        continue
      }

      // Incremental: check if English changed
      const sourceManifestJson = fs.readFileSync(smPath, "utf-8")
      if (!hasEnglishChanged(file.content, sourceManifestJson, file.type)) {
        if (config.verbose) log(`[${locale}] ${file.path}: no changes`)
        continue
      }

      const localeContent = fs.readFileSync(localePath, "utf-8")

      if (config.stampOnly) {
        log(`[${locale}] ${file.path}: stamp only`)
        submitWithContext(locale, file, async () => {
          const sourceManifest =
            file.type === "markdown"
              ? buildMarkdownManifest(file.content, file.path, baseBranchSha)
              : buildJsonManifest(file.content, file.path, baseBranchSha)
          await committer.commitFile(
            getManifestPath(destPath, "source"),
            sourceManifest,
            locale
          )
          hasCommits = true
        })
        continue
      }

      submitWithContext(locale, file, () =>
        runIncremental(
          file,
          locale,
          destPath,
          sourceManifestJson,
          localeContent,
          committer,
          baseBranchSha,
          committedFiles
        )
      )
    }
  }

  // Wait for all tasks to complete
  await pool.drain()

  // Log task failures but don't abort -- partial successes ship. Failures are
  // recorded with file context (via submitWithContext) and surfaced in the PR
  // body with rerun commands. A failed task records NEITHER its content nor its
  // manifest (content+manifests are built then recorded together per task, and
  // commitFile no longer touches the branch ref mid-run -- see SharedCommitter),
  // so a failed file simply doesn't appear this run and a rerun re-detects it.
  // This invariant is what keeps manifest tracking in sync; before it, a
  // ref-race could ship content without its manifest and desync every rerun.
  if (failures.length > 0) {
    log(
      `${failures.length} task(s) failed (continuing with successes):`,
      "warn"
    )
    for (const f of failures) {
      log(`  [${f.locale}] ${f.file}: ${f.message}`, "warn")
    }
  }

  // Hard abort before recording anything else: a run with no translated file
  // and no refreshed manifest, whose failures a retry could still fix, has
  // nothing to ship and needs eyes. Tracked separately from the quarantine
  // file below, which is bookkeeping, not output.
  if (
    shouldAbortRun({
      unhandledFailures: failures.filter((f) => !f.quarantined).length,
      translatedFiles: committedFiles.length,
      stampedManifests: hasCommits,
    })
  ) {
    const skips = results.filter((r) => r.status === "skip").length
    throw new Error(
      `Pipeline aborted: ${failures.length} task(s) failed and none produced a file or manifest` +
        `${skips ? ` (${skips} skipped)` : ""}. Temp branch ${tempBranch} preserved.`
    )
  }

  // What the quarantine learned this run ships with the run, so the next one
  // skips those pairs instead of paying for them again.
  let quarantineCommitted = false
  if (quarantine.changed) {
    await committer.commitFile(
      QUARANTINE_PATH,
      quarantine.toJson(),
      QUARANTINE_LANG
    )
    quarantineCommitted = true
  }

  const hasOutput =
    committedFiles.length > 0 || hasCommits || quarantineCommitted

  // Squash interleaved commits into one per language
  if (hasOutput) {
    await committer.squashByLanguage()
  }

  // Merge temp branch into pending, then clean up the temp.
  // If pending didn't exist at the start, create it from base now.
  if (hasOutput) {
    log(`Merging ${tempBranch} -> ${targetBranch}`)
    if (!pendingExists) {
      await ensurePendingBranch(targetBranch, baseBranch)
    }
    const merged = await mergeBranchInto(tempBranch, targetBranch)
    if (!merged) {
      throw new Error(
        `Failed to merge ${tempBranch} into ${targetBranch}. Temp branch preserved for manual resolution.`
      )
    }
    log(`Merged successfully`)

    // Clean up temp branch -- its work is now on pending
    await deleteBranch(tempBranch)
  } else {
    // A stamp run that found no locale file to seed did nothing the operator
    // asked for; ending green would invite lifting the exclusion too early
    const unseeded = results.filter(
      (r) => r.status === "skip" && r.detail === "stamp only: no locale file"
    )
    if (config.stampOnly && unseeded.length > 0)
      throw new Error(
        `stamp only: no locale file for ${unseeded.length} named pair(s) (${unseeded
          .slice(0, 10)
          .map((r) => `${r.locale} ${r.file}`)
          .join(", ")}); nothing was seeded.`
      )
    log(`No changes to merge`)
    // Nothing landed on the temp branch -- clean it up
    await deleteBranch(tempBranch)
  }

  // Create or update PR unless skipped
  if (hasOutput && !config.skipPr) {
    const languagePairs = targetLanguages.map((code) => {
      const entry = i18nConfig.find((l: { code: string }) => l.code === code)
      return {
        internalLanguageCode: code,
        languageName: entry
          ? (entry as { code: string; name: string }).name
          : code,
      }
    })
    try {
      await createOrUpdateTranslationPR(
        targetBranch,
        committedFiles,
        languagePairs,
        config.mode,
        failures,
        skipped
      )
    } catch (error) {
      // The translations are already on the pending branch, so finish the
      // summaries, but end the run red: a rerun with no new English skips this.
      log(
        `PR creation or update failed: ${error instanceof Error ? error.message : String(error)}. ` +
          `The translations are on ${targetBranch}; open or update its PR by hand.`,
        "error"
      )
      process.exitCode = 1
    }
  }

  // Print token summary from pool stats
  const poolStats = pool.getStats()
  if (Object.keys(poolStats).length > 0) {
    printTokenSummary(poolStats, Date.now() - startTime)
  }

  printResultTable(results)

  logSection("Complete")
  log(`Finished in ${((Date.now() - startTime) / 1000).toFixed(1)}s`)
}

main().catch((error) => {
  console.error("\n========== ERROR ==========")
  console.error(error instanceof Error ? error.message : String(error))
  if (error instanceof Error && error.stack) console.error(error.stack)
  process.exit(1)
})
