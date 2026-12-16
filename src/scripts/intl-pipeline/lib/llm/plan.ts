/**
 * Incremental work planning: what a file+locale will send, before it sends it.
 *
 * Prompts are assembled from local files only, so the entire cost of a
 * translation task is knowable with zero network calls. This module is that
 * calculation, shared by the pipeline (which refuses plans over budget) and by
 * `MODE=estimate` (which prints them and spends nothing). Sharing it is the
 * point: an estimator that reimplements planning eventually lies about it.
 */

import {
  MAX_BATCHES_PER_FILE,
  MAX_CHUNK_BYTES,
  MAX_CONTEXT_BYTES,
  MAX_PLANNED_PROMPT_BYTES,
  MIN_CONTENT_BUDGET_BYTES,
} from "../../constants"
import { keptMarkerLoss, liftUnchangedBlocks } from "../../pipeline"

import {
  type CodeBlock,
  extractCodeFencesOnly,
  extractComments,
  liftSectionProse,
} from "./code-block-extractor"
import { createFileBudget, type FileBudget } from "./cost-meter"
import { FRONTMATTER_PREFIX } from "./frontmatter"
import {
  batchSections,
  buildIncrementalPrompt,
  buildSectionList,
  type CodeLoss,
  extractJsonSections,
  extractSections,
  sectionCodeLoss,
  sectionWireBytes,
} from "./incremental-translate"
import { buildCommentPrompt } from "./prompt-builder"

export interface PlannedBatch {
  prompt: string
  bytes: number
  /** Section ids this batch asks for; the parser requires all of them back. */
  translateIds: string[]
  /**
   * Carries one section already past the content budget, so no smaller call
   * exists and the per-call ceiling does not apply.
   */
  irreducible: boolean
  /** Over the per-call ceiling despite being splittable -- must not be sent */
  overCeiling: boolean
}

export interface IncrementalPlan {
  batches: PlannedBatch[]
  /** Total prompt bytes this file+locale will send if the plan runs */
  projectedBytes: number
  /** Wire bytes of content being translated (drives the budget) */
  translatableBytes: number
  /** Content bytes only, no envelope -- what the model actually renders */
  translatableContentBytes: number
  /** Rules and scaffolding bytes every call carries; glossary terms vary per batch */
  overheadBytes: number
  translateCount: number
  budget: FileBudget
  overBudget: boolean
  tooManyBatches: boolean
  /**
   * Code fences lifted out of each TRANSLATE section, keyed by section id.
   * The caller must restore these into the model's reply; the planner does the
   * extraction because the prompt bytes it measures are the post-extraction
   * ones.
   */
  codeBlocks: Map<string, CodeBlock[]>
  /** Code a TRANSLATE section's reply lost against what was sent; null for JSON */
  codeLoss: ((id: string, reply: string) => CodeLoss | null) | null
  /** Inline code spans lifted out of each TRANSLATE section, by tag index */
  inlineCode: Map<string, string[]>
  /** Markdown images lifted out of each TRANSLATE section, by tag index; restored before inline code */
  images: Map<string, string[]>
  /** The locale's text for units English left unchanged (by KEEP_BLOCK index), and the section as sent */
  keptBlocks: Map<string, { kept: string[]; sent: string }>
  /**
   * Prompt bytes for the separate code-comment call, 0 when the lifted fences
   * hold no comments. Rendered from the real prompt and counted in
   * projectedBytes, because that call is money too.
   */
  commentPromptBytes: number
}

export interface PlanOptions {
  filePath: string
  fileType: "markdown" | "json"
  locale: string
  languageName: string
  englishContent: string
  localeContent: string
  /** Section IDs drift detection says need the LLM */
  sectionIds: string[]
  /** English the locale was translated from; unchanged units are kept by marker */
  englishAContent?: string
  glossaryTerms: Map<string, string>
}

/**
 * Plan the batches for one file+locale. Returns null when nothing needs the LLM.
 * Never throws on budget: callers decide whether to refuse or report.
 */
export function planIncrementalBatches(
  options: PlanOptions
): IncrementalPlan | null {
  const {
    filePath,
    fileType,
    locale,
    languageName,
    englishContent,
    localeContent,
    sectionIds,
    glossaryTerms,
    englishAContent,
  } = options

  if (sectionIds.length === 0) return null

  const extract = fileType === "json" ? extractJsonSections : extractSections
  const sectionList = buildSectionList(
    extract(englishContent),
    extract(localeContent),
    sectionIds,
    fileType
  )

  // Units English left unchanged never reach the model: the locale keeps its
  // wording for them, by marker (see liftUnchangedBlocks).
  const keptBlocks = new Map<string, { kept: string[]; sent: string }>()
  if (fileType === "markdown" && englishAContent !== undefined) {
    const before = new Map(extract(englishAContent).map((s) => [s.id, s.body]))
    const current = new Map(extract(localeContent).map((s) => [s.id, s.body]))
    for (const section of sectionList) {
      if (section.action !== "TRANSLATE" || section.headingText === undefined)
        continue
      if (section.id.startsWith(FRONTMATTER_PREFIX)) continue
      const [englishA, locale] = [
        before.get(section.id),
        current.get(section.id),
      ]
      if (englishA === undefined || locale === undefined) continue
      const { prose, kept } = liftUnchangedBlocks(
        section.content || "",
        englishA,
        locale
      )
      if (kept.length === 0) continue
      section.content = prose
      keptBlocks.set(section.id, { kept, sent: prose })
    }
  }

  // Lift code fences out before anything measures or sends a section. The
  // incremental path used to send section bodies completely raw, so a
  // `solidity` fence reached the model with nothing marking it as code -- and
  // this is the path nearly every file takes. Prose-tagged fences stay inline;
  // JSON sections hold string values, never fences.
  const codeBlocks = new Map<string, CodeBlock[]>()
  if (fileType === "markdown") {
    for (const section of sectionList) {
      const { prose, blocks } = extractCodeFencesOnly(section.content || "")
      if (blocks.length === 0) continue
      section.content = prose
      // CONTEXT sections are never returned, so nothing restores into them.
      if (section.action === "TRANSLATE") codeBlocks.set(section.id, blocks)
    }
  }

  // What each TRANSLATE section carries before its inline code is lifted: the
  // reply, once restored, is checked against it.
  const sentContent = new Map(
    sectionList
      .filter((s) => s.action === "TRANSLATE")
      .map((s) => [s.id, s.content || ""])
  )
  const inlineCode = new Map<string, string[]>()
  const images = new Map<string, string[]>()
  if (fileType === "markdown") {
    for (const section of sectionList) {
      if (section.action !== "TRANSLATE") continue
      const lifted = liftSectionProse(section.content || "")
      if (lifted.spans.length) inlineCode.set(section.id, lifted.spans)
      if (lifted.images.length) images.set(section.id, lifted.images)
      section.content = lifted.prose
    }
  }

  // Markers are checked against the section exactly as it goes out
  for (const section of sectionList) {
    const keep = keptBlocks.get(section.id)
    if (keep) keep.sent = section.content || ""
  }

  const translateSections = sectionList.filter((s) => s.action === "TRANSLATE")
  if (translateSections.length === 0) return null

  // Build, measure, tighten. Predicting a prompt's size from a budget means
  // every future prompt change can silently break the arithmetic -- the first
  // attempt at this missed the "Sections to translate:" id list and ran 307
  // bytes over. Instead the planner renders the real prompts and shrinks the
  // content budget until no splittable batch exceeds the per-call ceiling.
  const buildPlan = (budget: number): PlannedBatch[] => {
    const batches = batchSections(
      sectionList.map((s) => ({
        id: s.id,
        content: s.content || "",
        action: s.action,
        headingText: s.headingText,
      })),
      budget
    )
    return batches.map((batch) => {
      const sections = sectionList.filter((s) =>
        batch.some((b) => b.id === s.id)
      )
      const prompt = buildIncrementalPrompt({
        filePath,
        fileType,
        targetLanguage: locale,
        languageName,
        sections,
        glossaryTerms,
      })
      const translate = sections.filter((s) => s.action === "TRANSLATE")
      const bytes = Buffer.byteLength(prompt, "utf-8")
      // One section that alone exceeds the content budget is as small as this
      // call gets; anything else over the ceiling is a batching error.
      const irreducible =
        translate.length === 1 &&
        sectionWireBytes({
          id: translate[0].id,
          content: translate[0].content || "",
          action: "TRANSLATE",
          headingText: translate[0].headingText,
          level: translate[0].level,
        }) > budget
      return {
        prompt,
        bytes,
        translateIds: translate.map((t) => t.id),
        irreducible,
        overCeiling: !irreducible && bytes > MAX_PLANNED_PROMPT_BYTES,
      }
    })
  }

  let contentBudget = MAX_CHUNK_BYTES
  let planned = buildPlan(contentBudget)
  for (
    let attempt = 0;
    attempt < 8 && planned.some((b) => b.overCeiling);
    attempt++
  ) {
    // Shrink by the worst overshoot plus a margin, so this converges in one or
    // two passes rather than crawling.
    const worst = Math.max(
      ...planned.filter((b) => b.overCeiling).map((b) => b.bytes)
    )
    contentBudget = Math.max(
      MIN_CONTENT_BUDGET_BYTES,
      contentBudget - (worst - MAX_PLANNED_PROMPT_BYTES) - 1024
    )
    planned = buildPlan(contentBudget)
    if (contentBudget <= MIN_CONTENT_BUDGET_BYTES) break
  }

  // Overhead is what every call carries regardless of content: rules and the
  // prompt scaffolding (each batch adds only the glossary terms it uses).
  // Reported so a run can see why its content budget shrank.
  const overheadBytes = Buffer.byteLength(
    buildIncrementalPrompt({
      filePath,
      fileType,
      targetLanguage: locale,
      languageName,
      sections: [],
      glossaryTerms,
    }),
    "utf-8"
  )

  if (planned.some((b) => b.overCeiling)) {
    throw new Error(
      `[cost-guard] ${filePath} (${locale}): cannot fit batches under the ` +
        `${MAX_PLANNED_PROMPT_BYTES.toLocaleString("en-US")}-byte planning ceiling. Prompt overhead is ` +
        `${overheadBytes.toLocaleString("en-US")} bytes of rules, plus each batch's share of ${glossaryTerms.size} glossary terms, ` +
        `and context is capped at ${MAX_CONTEXT_BYTES.toLocaleString("en-US")}. Refusing to send.`
    )
  }

  const translatableBytes = translateSections.reduce(
    (sum, s) =>
      sum +
      sectionWireBytes({
        id: s.id,
        content: s.content || "",
        action: "TRANSLATE",
        headingText: s.headingText,
        level: s.level,
      }),
    0
  )
  const translatableContentBytes = translateSections.reduce(
    (sum, s) => sum + Buffer.byteLength(s.content || "", "utf-8"),
    0
  )
  // Comments inside the lifted fences are still translated, in one small call
  // of their own (`translateFenceComments`). Render it here so the projection
  // covers every request the task will make.
  const fenceComments = [...codeBlocks.values()]
    .flat()
    .flatMap((b) =>
      extractComments(b.content, b.language).comments.map((c) => c.text)
    )
    .filter((text) => text.trim())
  const commentPromptBytes =
    fenceComments.length === 0
      ? 0
      : Buffer.byteLength(
          buildCommentPrompt({
            comments: fenceComments,
            languageName,
            glossaryTerms,
          }),
          "utf-8"
        )

  const budget = createFileBudget(`${filePath} (${locale})`, translatableBytes)
  const projectedBytes =
    planned.reduce((sum, p) => sum + p.bytes, 0) + commentPromptBytes

  return {
    batches: planned,
    projectedBytes,
    translatableBytes,
    translatableContentBytes,
    overheadBytes,
    translateCount: translateSections.length,
    budget,
    overBudget: projectedBytes > budget.limitBytes,
    tooManyBatches: planned.length > MAX_BATCHES_PER_FILE,
    codeBlocks,
    codeLoss:
      fileType === "markdown"
        ? (id, reply) => {
            const sent = sentContent.get(id)
            if (sent === undefined) return null
            const code = sectionCodeLoss(
              sent,
              reply,
              inlineCode.get(id),
              images.get(id)
            )
            const kept = keptMarkerLoss(keptBlocks.get(id)?.sent ?? "", reply)
            if (!kept) return code
            return {
              markers: (code?.markers ?? 0) + 1,
              spans: code?.spans ?? 0,
              detail: [code?.detail, kept].filter(Boolean).join(", "),
            }
          }
        : null,
    inlineCode,
    images,
    keptBlocks,
    commentPromptBytes,
  }
}

/**
 * A chunk past the chunk budget is one the chunkers could not split -- one
 * paragraph, one JSON key, one section. There is no smaller call to make, so
 * the per-call ceiling does not apply to it. Shared by the full-translation
 * path and the estimator so they cannot disagree about what gets sent.
 */
export function isIrreducibleChunk(chunkBytes: number): boolean {
  return chunkBytes > MAX_CHUNK_BYTES
}
