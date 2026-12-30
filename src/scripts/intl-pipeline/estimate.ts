/**
 * Cost estimate for a translation run -- assembles every prompt, sends none.
 *
 * Usage:
 *   pnpm intl:estimate                                  # whole tree, all locales
 *   TARGET_PATH=src/intl/en/learn-quizzes.json pnpm intl:estimate
 *   TARGET_LANGUAGES=ar,de pnpm intl:estimate
 *   ESTIMATE_MODE=full pnpm intl:estimate              # cost of a forced full run
 *   ESTIMATE_MODE=alt_backfill pnpm intl:estimate      # cost of an alt_backfill run
 *
 * Exits 1 if any file+locale would be refused by the per-file budget, so this
 * doubles as a regression check: a batching bug shows up as a projected-cost
 * blowup and a non-zero exit instead of an invoice.
 *
 * Reads the same local inputs as the pipeline (working tree, .manifests/, git
 * history for the manifest's source commit) and shares its planner, so the
 * numbers are the run's numbers. No LLM calls; the only network calls are
 * ETHGlossary lookups (one per file+locale needing a plan), which is ours and
 * free.
 */

import * as fs from "fs"
import * as path from "path"

import i18nConfig from "../../../i18n.config.json"

import { getDestinationFromPath } from "./lib/github/commits"
import { planAltBackfill } from "./lib/llm/alt-backfill"
import {
  chunkProse,
  PROSE_SIZE_THRESHOLD,
} from "./lib/llm/code-block-extractor"
import { reasoningTokensFor, resetMeter } from "./lib/llm/cost-meter"
import { chunkJson } from "./lib/llm/json-batcher"
import {
  englishForManifest,
  hasEnglishChanged,
} from "./lib/llm/manifest-adapter"
import { isIrreducibleChunk, planIncrementalBatches } from "./lib/llm/plan"
import { loadGlossary } from "./lib/llm/prompt-builder"
import {
  config,
  getExcludedReason,
  GLOSSARY_API_URL,
  normalizeTargetPath,
  validateTargetPath,
} from "./config"
import {
  INPUT_RATE_USD_PER_1M,
  MANIFESTS_DIR,
  MAX_PROMPT_BYTES,
  OUTPUT_RATE_USD_PER_1M,
  REASONING_BASE_TOKENS,
  REASONING_PER_OUTPUT_TOKEN,
} from "./constants"
import { getLlmSectionIds } from "./pipeline"

// Bytes per token, calibrated against run 31149083965's metered usage: mixed
// English-source/non-Latin-context prompts came in at 2.65, Latin-script ~4.
// Estimates only -- the guards measure bytes, which is what we control.
const LATIN_LOCALES = new Set([
  "cs",
  "de",
  "es",
  "fr",
  "id",
  "it",
  "pl",
  "pt-br",
  "sw",
  "tr",
  "vi",
])
const bytesPerToken = (locale: string) =>
  LATIN_LOCALES.has(locale) ? 4.0 : 2.65

// Visible output tokens per English source byte; calibration in
// runbooks/cost-guard-tripped.md.
const outputTokensPerSourceByte = (locale: string) =>
  LATIN_LOCALES.has(locale) ? 0.27 : 0.35

// Output tokens of <SECTION id="..."> envelope per returned section
const ENVELOPE_TOKENS_PER_SECTION = 18
// Output tokens of "aN": "" per returned alt
const ENVELOPE_TOKENS_PER_ALT = 6

interface Row {
  file: string
  locale: string
  mode: "incremental" | "full" | "alt_backfill"
  /** LLM requests this plan would make */
  calls: number
  chunks: number
  plannedBytes: number
  budgetBytes: number | null
  inputTokens: number
  costUsd: number
  verdict: "ok" | "REFUSED"
  /** Why a plan was refused, when it was */
  note?: string
  /** Alts an alt_backfill call would send */
  alts?: number
}

function walkForExt(dir: string, ext: string): string[] {
  const out: string[] = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory() && entry.name === "translations") continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walkForExt(full, ext))
    else if (entry.isFile() && full.endsWith(ext)) out.push(full)
  }
  return out
}

function expandTargets(): Array<{
  path: string
  content: string
  type: "markdown" | "json"
}> {
  const seeds = config.targetPaths.length
    ? config.targetPaths
    : [config.jsonRoot, config.mdRoot]

  const paths: string[] = []
  const missing: string[] = []
  for (const seed of seeds) {
    const normalized = normalizeTargetPath(seed)
    validateTargetPath(normalized)
    const abs = path.join(process.cwd(), normalized)
    if (!fs.existsSync(abs)) {
      missing.push(normalized)
    } else if (fs.statSync(abs).isDirectory()) {
      const ext = normalized.startsWith(config.jsonRoot) ? ".json" : ".md"
      paths.push(
        ...walkForExt(abs, ext).map((p) => path.relative(process.cwd(), p))
      )
    } else {
      paths.push(normalized)
    }
  }
  // The run itself refuses these, so a mistyped path must not price as free
  if (missing.length > 0)
    throw new Error(`Target path(s) not found on disk: ${missing.join(", ")}`)

  return paths
    .filter((p) => !getExcludedReason(p))
    .map((p) => ({
      path: p,
      content: fs.readFileSync(path.join(process.cwd(), p), "utf-8"),
      type: p.endsWith(".md") ? ("markdown" as const) : ("json" as const),
    }))
}

/**
 * Full translation sends disjoint chunks of the whole file, so its cost is the
 * file itself plus per-call boilerplate -- no drift detection involved.
 */
function planFull(
  file: { path: string; content: string; type: "markdown" | "json" },
  locale: string
): Row {
  const chunks =
    file.type === "json"
      ? chunkJson(file.content).length
      : chunkProse(file.content, PROSE_SIZE_THRESHOLD).length
  // Each chunk carries its content plus rules/glossary; 4KB is the observed
  // boilerplate for the full-translation prompt.
  const plannedBytes = Buffer.byteLength(file.content, "utf-8") + chunks * 4096
  // A chunk the chunkers could not split is sent irreducible; anything else over
  // the per-call ceiling would be refused at the choke point.
  const largestChunkBytes =
    file.type === "json"
      ? Math.max(
          ...chunkJson(file.content).map((c) => Buffer.byteLength(c, "utf-8"))
        )
      : Math.max(
          ...chunkProse(file.content, PROSE_SIZE_THRESHOLD).map((c) =>
            Buffer.byteLength(c, "utf-8")
          )
        )
  // Same predicate the pipeline applies per chunk -- irreducibility is a
  // property of the chunk, not of how many chunks the file produced.
  const chunkIrreducible = isIrreducibleChunk(largestChunkBytes)
  const inputTokens = Math.round(plannedBytes / bytesPerToken(locale))
  // Full translation renders the whole file, plus thinking for each chunk.
  const visibleTokens =
    Buffer.byteLength(file.content, "utf-8") * outputTokensPerSourceByte(locale)
  const outputTokens = Math.round(
    visibleTokens +
      chunks * reasoningTokensFor(visibleTokens / Math.max(chunks, 1))
  )
  return {
    file: file.path,
    locale,
    mode: "full",
    calls: chunks,
    chunks,
    plannedBytes,
    budgetBytes: null,
    inputTokens,
    costUsd:
      (inputTokens / 1_000_000) * INPUT_RATE_USD_PER_1M +
      (outputTokens / 1_000_000) * OUTPUT_RATE_USD_PER_1M,
    verdict:
      !chunkIrreducible && largestChunkBytes + 4096 > MAX_PROMPT_BYTES
        ? "REFUSED"
        : "ok",
  }
}

async function main() {
  // Belt to the braces: nothing in this file's import graph reaches an LLM call
  // site, and a zero fuse means that if one is ever added, the first request
  // throws instead of spending. Set at runtime -- assigning
  // process.env.INTL_MAX_COST_USD here would be too late, since ./constants
  // reads it when the hoisted imports evaluate.
  resetMeter(0)

  const rows: Row[] = []
  const files = expandTargets()
  const locales = config.allInternalCodes
  // MODE is taken by the estimator itself, so the run being estimated is chosen
  // with ESTIMATE_MODE (default: what a normal "auto" run would do).
  const simulatedMode =
    process.env.ESTIMATE_MODE === "full" ||
    process.env.ESTIMATE_MODE === "alt_backfill"
      ? process.env.ESTIMATE_MODE
      : "auto"

  console.log(
    `[estimate] ${files.length} file(s) x ${locales.length} locale(s), estimating a "${simulatedMode}" run, no LLM calls`
  )

  for (const file of files) {
    // Plans are synchronous; only the glossary lookups overlap.
    await Promise.all(
      locales.map(async (locale) => {
        const destPath = getDestinationFromPath(file.path, locale)
        const manifestPath = path.join(
          process.cwd(),
          MANIFESTS_DIR,
          destPath,
          "source.json"
        )
        const localePath =
          file.type === "markdown"
            ? path.join(process.cwd(), destPath)
            : path.join(
                process.cwd(),
                `src/intl/${locale}/${path.basename(file.path)}`
              )

        const hasLocale = fs.existsSync(localePath)
        const hasManifest = fs.existsSync(manifestPath)

        if (simulatedMode === "alt_backfill") {
          if (file.type !== "markdown" || !hasLocale || !hasManifest) return
          const manifest = fs.readFileSync(manifestPath, "utf-8")
          if (hasEnglishChanged(file.content, manifest, file.type)) return
          const plan = await planAltBackfill({
            english: file.content,
            locale: fs.readFileSync(localePath, "utf-8"),
            targetLanguage: locale,
          })
          if (!plan) return
          const { candidates, prompt } = plan
          const plannedBytes = Buffer.byteLength(prompt, "utf-8")
          const inputTokens = Math.round(plannedBytes / bytesPerToken(locale))
          const visibleTokens =
            candidates.reduce((n, c) => n + Buffer.byteLength(c.alt), 0) *
              outputTokensPerSourceByte(locale) +
            candidates.length * ENVELOPE_TOKENS_PER_ALT
          const outputTokens = Math.round(
            visibleTokens + reasoningTokensFor(visibleTokens)
          )
          rows.push({
            file: file.path,
            locale,
            mode: "alt_backfill",
            calls: 1,
            chunks: 1,
            plannedBytes,
            budgetBytes: null,
            inputTokens,
            costUsd:
              (inputTokens / 1_000_000) * INPUT_RATE_USD_PER_1M +
              (outputTokens / 1_000_000) * OUTPUT_RATE_USD_PER_1M,
            verdict: plannedBytes > MAX_PROMPT_BYTES ? "REFUSED" : "ok",
            alts: candidates.length,
          })
          return
        }

        if (simulatedMode === "full" || !hasLocale || !hasManifest) {
          rows.push(planFull(file, locale))
          return
        }

        const sourceManifestJson = fs.readFileSync(manifestPath, "utf-8")
        if (!hasEnglishChanged(file.content, sourceManifestJson, file.type)) {
          return
        }

        // Old English from the manifest -- same lookup the pipeline does.
        const found = englishForManifest(
          sourceManifestJson,
          file.path,
          file.type
        )
        if (!found) {
          console.log(
            `[estimate] ${locale} ${file.path}: manifest commit and rootHash unresolvable, priced as FULL`
          )
          rows.push(planFull(file, locale))
          return
        }
        if (found.recovered)
          console.log(
            `[estimate] ${locale} ${file.path}: sourceCommitSha unresolvable, old English found by rootHash at ${found.sha}`
          )
        const englishA = found.content
        // CRLF English is translated in full (see runIncremental)
        if (englishA.includes("\r\n") || file.content.includes("\r\n")) {
          rows.push(planFull(file, locale))
          return
        }

        const localeContent = fs.readFileSync(localePath, "utf-8")
        const sectionIds = getLlmSectionIds(
          englishA,
          file.content,
          file.type,
          localeContent
        )
        if (sectionIds.length === 0) return

        const langEntry = i18nConfig.find(
          (l: { code: string }) => l.code === locale
        )
        // Glossary bytes decide the batch count, so fetch what the run fetches
        const glossaryTerms = await loadGlossary(
          file.content,
          file.type,
          locale,
          GLOSSARY_API_URL
        )
        let planned
        try {
          planned = planIncrementalBatches({
            filePath: file.path,
            fileType: file.type,
            locale,
            languageName: langEntry?.name ?? locale,
            englishContent: file.content,
            localeContent,
            sectionIds,
            glossaryTerms,
            englishAContent: englishA,
          })
        } catch (err) {
          // The planner refuses plans the pipeline would refuse (over budget,
          // unfittable under the per-call ceiling). Report, don't crash.
          rows.push({
            file: file.path,
            locale,
            mode: "incremental",
            calls: 0,
            chunks: 0,
            plannedBytes: 0,
            budgetBytes: null,
            inputTokens: 0,
            costUsd: 0,
            verdict: "REFUSED",
            note: err instanceof Error ? err.message : String(err),
          })
          return
        }
        if (!planned) return

        const inputTokens = Math.round(
          planned.projectedBytes / bytesPerToken(locale)
        )
        const visibleTokens =
          planned.translatableContentBytes * outputTokensPerSourceByte(locale) +
          planned.translateCount * ENVELOPE_TOKENS_PER_SECTION
        const calls = planned.batches.length
        const outputTokens = Math.round(
          visibleTokens + calls * reasoningTokensFor(visibleTokens / calls)
        )
        rows.push({
          file: file.path,
          locale,
          mode: "incremental",
          calls: planned.batches.length,
          chunks: planned.budget.chunks,
          plannedBytes: planned.projectedBytes,
          budgetBytes: planned.budget.limitBytes,
          inputTokens,
          costUsd:
            (inputTokens / 1_000_000) * INPUT_RATE_USD_PER_1M +
            (outputTokens / 1_000_000) * OUTPUT_RATE_USD_PER_1M,
          verdict:
            planned.overBudget || planned.tooManyBatches ? "REFUSED" : "ok",
        })
      })
    )
  }

  if (rows.length === 0) {
    console.log("[estimate] Nothing to translate -- no drift detected")
    return 0
  }

  rows.sort(
    (a, b) => a.file.localeCompare(b.file) || a.locale.localeCompare(b.locale)
  )
  const fmt = (n: number) => n.toLocaleString("en-US")
  const refused = rows.filter((r) => r.verdict === "REFUSED")

  // Per-file rollup, then the worst offenders in full.
  const byFile = new Map<
    string,
    { locales: number; bytes: number; cost: number; refused: number }
  >()
  for (const r of rows) {
    const agg = byFile.get(r.file) ?? {
      locales: 0,
      bytes: 0,
      cost: 0,
      refused: 0,
    }
    agg.locales += 1
    agg.bytes += r.plannedBytes
    agg.cost += r.costUsd
    if (r.verdict === "REFUSED") agg.refused += 1
    byFile.set(r.file, agg)
  }

  console.log(
    `\n${"file".padEnd(62)}${"locales".padStart(8)}${"prompt bytes".padStart(15)}${"est. $".padStart(10)}${"refused".padStart(9)}`
  )
  console.log("-".repeat(104))
  for (const [file, agg] of [...byFile.entries()].sort(
    (a, b) => b[1].cost - a[1].cost
  )) {
    console.log(
      `${file.slice(0, 60).padEnd(62)}${String(agg.locales).padStart(8)}${fmt(agg.bytes).padStart(15)}${("$" + agg.cost.toFixed(2)).padStart(10)}${(agg.refused || "").toString().padStart(9)}`
    )
  }

  const totalCost = rows.reduce((s, r) => s + r.costUsd, 0)
  const totalInput = rows.reduce((s, r) => s + r.inputTokens, 0)
  console.log("-".repeat(104))
  console.log(
    `${"TOTAL".padEnd(62)}${String(rows.length).padStart(8)}${fmt(rows.reduce((s, r) => s + r.plannedBytes, 0)).padStart(15)}${("$" + totalCost.toFixed(2)).padStart(10)}${(refused.length || "").toString().padStart(9)}`
  )
  const totalCalls = rows.reduce((s, r) => s + r.calls, 0)
  const totalAlts = rows.reduce((s, r) => s + (r.alts ?? 0), 0)
  console.log(
    `\n  ${fmt(rows.length)} file+locale plan(s), ${fmt(totalCalls)} LLM request(s), ${fmt(totalInput)} est. input tokens, ${fmt(Math.round(totalInput / Math.max(totalCalls, 1)))} per request${totalAlts ? `, ${fmt(totalAlts)} alt(s) to backfill` : ""}`
  )
  console.log(
    `  Rates: $${INPUT_RATE_USD_PER_1M}/1M input, $${OUTPUT_RATE_USD_PER_1M}/1M output. Token counts are byte-derived estimates; reasoning is modelled as ${REASONING_BASE_TOKENS} + ${REASONING_PER_OUTPUT_TOKEN} x visible output tokens per call.`
  )

  if (refused.length > 0) {
    console.log(
      `\n[estimate] ${refused.length} file+locale plan(s) EXCEED the per-file budget (${fmt(MAX_PROMPT_BYTES)} bytes per call x chunks):`
    )
    for (const r of refused.slice(0, 20)) {
      console.log(
        r.note
          ? `  ${r.file} (${r.locale}): ${r.note}`
          : `  ${r.file} (${r.locale}): ${fmt(r.plannedBytes)} planned vs ${fmt(r.budgetBytes ?? 0)} budget, ${r.chunks} chunk(s)`
      )
    }
    if (refused.length > 20) {
      console.log(`  ... and ${refused.length - 20} more`)
    }
    return 1
  }

  console.log("\n[estimate] All plans within budget")
  return 0
}

main()
  .then((code) => process.exit(code))
  .catch((err) => {
    console.error(
      `[estimate] Failed: ${err instanceof Error ? err.stack : err}`
    )
    process.exit(2)
  })
