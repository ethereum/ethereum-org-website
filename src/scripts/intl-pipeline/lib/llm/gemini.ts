/**
 * Core file translation via Gemini (direct, no Crowdin).
 *
 * Sends whole files (no segmentation) with site-specific context.
 * Gemini handles the linguistics; we handle the guardrails.
 */

import { GoogleGenAI, HarmBlockThreshold, HarmCategory } from "@google/genai"

import i18nConfig from "../../../../../i18n.config.json"
import {
  GEMINI_TIMEOUT_MS,
  LLM,
  LLM_PROVIDER,
  MAX_PROMPT_BYTES,
  MAX_SPLIT_DEPTH,
} from "../../constants"
import { rebuildImage, wrapperTags } from "../shared-patterns"
import { delay } from "../workflows/utils"

import {
  applyBlockComments,
  chunkProse,
  type CodeBlock,
  type CodeComment,
  collectBlockComments,
  extractCodeBlocks,
  extractComments,
  getCommentSyntax,
  PROSE_SIZE_THRESHOLD,
  restoreCodeBlocks,
  restoreComments,
  reuseBlockComments,
} from "./code-block-extractor"
import { type ContentNode, normalizeContent } from "./content-normalizer"
import { recordUsage, reserveForCall, RunFuseExceededError } from "./cost-meter"
import {
  chunkJson,
  mergeJsonBatches,
  prepareJsonBatches,
  restoreJsonBatch,
} from "./json-batcher"
import { generateViaOpenRouter, type ProviderResponse } from "./openrouter"
import {
  validateTranslatedJson,
  validateTranslatedMarkdown,
  type ValidationResult,
} from "./output-validation"
import { isIrreducibleChunk } from "./plan"
import { buildCommentPrompt, buildTranslationPrompt } from "./prompt-builder"

/**
 * Check if the active LLM is available (API key present)
 */
export function isLlmAvailable(): boolean {
  return LLM.isAvailable()
}

const MAX_RETRIES = 3
const RETRY_DELAY_MS = 5000

/**
 * Disable safety filters for all categories. Translation content (educational
 * blockchain docs) should never be blocked. Without this, Gemini silently
 * returns empty candidates for content that triggers false positives (e.g.,
 * mining/attack descriptions in certain non-Latin languages).
 */
const SAFETY_SETTINGS = [
  {
    category: HarmCategory.HARM_CATEGORY_HARASSMENT,
    threshold: HarmBlockThreshold.BLOCK_NONE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
    threshold: HarmBlockThreshold.BLOCK_NONE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
    threshold: HarmBlockThreshold.BLOCK_NONE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
    threshold: HarmBlockThreshold.BLOCK_NONE,
  },
]

const LANGUAGE_NAMES: Record<string, string> = Object.fromEntries(
  i18nConfig.map(({ code, name }: { code: string; name: string }) => [
    code,
    name,
  ])
)

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not set")
  }
  return new GoogleGenAI({ apiKey })
}

export interface TranslateFileOptions {
  filePath: string
  fileContent: string
  fileType: "markdown" | "json"
  targetLanguage: string
  glossaryTerms: Map<string, string>
  /** Set by JSON batching when HTML tags have been extracted to placeholders */
  htmlExtracted?: boolean
  /** Use the content normalizer for placeholder-based translation */
  useNormalizer?: boolean
  /** Content has been normalized with HTML-PLACEHOLDER tags (set internally) */
  normalized?: boolean
  /** A rule appended to the format rules for this call only */
  extraRule?: string
}

/** Inert value associated with a placeholder (URL, path, className, etc.) */
export interface PlaceholderInert {
  type: string
  values: Record<string, string>
}

export interface TranslateFileResult {
  translatedContent: string
  tokensUsed: { input: number; output: number }
  /** Placeholder IDs in the order they appear in the translated output */
  placeholderOrder?: string[]
  /** Map of placeholder ID -> inert values (URLs, paths, classNames) */
  placeholderMap?: Record<string, PlaceholderInert>
}

/** Optional metadata for richer Gemini API call logging */
interface GeminiCallMetadata {
  filePath?: string
  targetLanguage?: string
  chunkIndex?: number
  totalChunks?: number
  label?: string
  /**
   * This prompt carries one indivisible unit already over the chunk budget, so
   * the per-call ceiling does not apply -- there is no smaller call to make.
   * Set from a computed fact, never to silence the guard.
   */
  irreducible?: boolean
}

/**
 * Translate a single file via Gemini.
 *
 * For markdown files:
 *   1. Extract fenced code blocks -> placeholders (reduces payload)
 *   2. If prose still too large, chunk by headings recursively
 *   3. Translate prose (single call or per-chunk)
 *   4. Restore code blocks
 *   5. Extract and translate code comments separately
 *   6. Restore translated comments into code blocks
 *
 * For JSON files: translate directly (no code blocks).
 */
export async function translateFile(
  options: TranslateFileOptions
): Promise<TranslateFileResult> {
  const { filePath, fileContent, fileType, targetLanguage, glossaryTerms } =
    options

  // JSON files: batch large files, extract HTML from values
  if (fileType === "json") {
    return translateJsonFile(options)
  }

  // Markdown with normalizer: placeholder-based translation
  if (options.useNormalizer) {
    return translateNormalizedMarkdown(options)
  }

  // Markdown legacy path: extract code blocks first
  const { prose, blocks } = extractCodeBlocks(fileContent)

  if (blocks.length > 0) {
    console.log(
      `  [extract] ${filePath}: ${blocks.length} code blocks removed (${fileContent.length} -> ${prose.length} chars)`
    )
  }

  // Check if prose needs chunking
  const chunks = chunkProse(prose, PROSE_SIZE_THRESHOLD)
  let translatedProse: string
  let totalTokens = { input: 0, output: 0 }

  if (chunks.length === 1) {
    // Single chunk: translate normally
    const result = await callGemini(
      { ...options, fileContent: prose },
      { filePath, targetLanguage }
    )
    translatedProse = result.translatedContent
    totalTokens = result.tokensUsed
  } else {
    // Multiple chunks: translate each, reassemble
    console.log(`  [chunk] ${filePath}: split into ${chunks.length} chunks`)
    const translatedChunks: string[] = []
    for (let i = 0; i < chunks.length; i++) {
      const result = await callGemini(
        { ...options, fileContent: chunks[i] },
        { filePath, targetLanguage, chunkIndex: i, totalChunks: chunks.length }
      )
      translatedChunks.push(result.translatedContent)
      totalTokens.input += result.tokensUsed.input
      totalTokens.output += result.tokensUsed.output
    }
    translatedProse = translatedChunks.join("\n\n")
  }

  // Restore code blocks
  let finalContent = restoreCodeBlocks(translatedProse, blocks)

  // Translate code comments (best-effort, non-fatal)
  if (blocks.length > 0) {
    try {
      finalContent = await translateCodeComments(
        finalContent,
        blocks,
        targetLanguage,
        glossaryTerms,
        filePath
      )
    } catch (error) {
      console.warn(
        `  [comments] ${filePath}: comment translation failed (non-fatal): ${error instanceof Error ? error.message : String(error)}`
      )
    }
  }

  return {
    translatedContent: finalContent,
    tokensUsed: totalTokens,
  }
}

/**
 * Translate markdown using the content normalizer.
 *
 * Flow:
 *   1. Normalize: replace non-translatable content with placeholders
 *   2. Chunk if needed (same heading-based chunking as legacy path)
 *   3. Send normalized prose to Gemini (with placeholder rules in prompt)
 *   4. Verify all placeholders survived in response
 *   5. Reconstruct: replace block placeholders with originals,
 *      rebuild wrapper placeholders with translated text
 *   6. Translate code comments separately (from normalizer tree)
 */
async function translateNormalizedMarkdown(
  options: TranslateFileOptions
): Promise<TranslateFileResult> {
  const { filePath, fileContent, targetLanguage, glossaryTerms } = options

  // Step 1: Normalize
  const { normalized, tree, extractions } = normalizeContent(fileContent)

  const blockCount = Array.from(extractions.keys()).filter(
    (k) => !/^(?:LINK|IMAGE|HTMLTAG):/.test(k)
  ).length
  const wrapperCount = extractions.size - blockCount

  console.log(
    `  [normalize] ${filePath}: ${blockCount} block + ${wrapperCount} wrapper placeholders ` +
      `(${fileContent.length} -> ${normalized.length} chars)`
  )

  // Step 2: Chunk if needed
  const chunks = chunkProse(normalized, PROSE_SIZE_THRESHOLD)
  let translatedProse: string
  let totalTokens = { input: 0, output: 0 }

  if (chunks.length === 1) {
    const result = await callGemini(
      { ...options, fileContent: normalized, normalized: true },
      { filePath, targetLanguage }
    )
    translatedProse = result.translatedContent
    totalTokens = result.tokensUsed
  } else {
    console.log(`  [chunk] ${filePath}: split into ${chunks.length} chunks`)
    const translatedChunks: string[] = []
    for (let i = 0; i < chunks.length; i++) {
      const result = await callGemini(
        { ...options, fileContent: chunks[i], normalized: true },
        { filePath, targetLanguage, chunkIndex: i, totalChunks: chunks.length }
      )
      translatedChunks.push(result.translatedContent)
      totalTokens.input += result.tokensUsed.input
      totalTokens.output += result.tokensUsed.output
    }
    translatedProse = translatedChunks.join("\n\n")
  }

  // Step 4: Verify placeholders survived
  const missingPlaceholders = verifyPlaceholders(normalized, translatedProse)
  if (missingPlaceholders.length > 0) {
    console.warn(
      `  [normalize] ${filePath}: ${missingPlaceholders.length} placeholder(s) missing in translation:\n` +
        missingPlaceholders.map((p) => `    - ${p}`).join("\n")
    )
  }

  // Step 5: Capture placeholderOrder from Gemini's response (before reconstruction)
  const placeholderOrder = extractPlaceholderOrder(translatedProse)

  // Step 6: Build placeholderMap from the normalizer tree
  const placeholderMap = buildPlaceholderMap(tree)

  // Steps 7-8: Reconstruct, then restore heading anchor IDs from English.
  let finalContent = restoreNormalizedMarkdown(
    translatedProse,
    extractions,
    normalized,
    fileContent
  )

  // Step 9: Translate code comments (from normalizer tree)
  const commentNodes = collectCommentNodes(tree)
  if (commentNodes.length > 0) {
    try {
      finalContent = await translateNormalizedComments(
        finalContent,
        commentNodes,
        targetLanguage,
        glossaryTerms,
        filePath
      )
    } catch (error) {
      console.warn(
        `  [comments] ${filePath}: comment translation failed (non-fatal): ${error instanceof Error ? error.message : String(error)}`
      )
    }
  }

  return {
    translatedContent: finalContent,
    tokensUsed: totalTokens,
    placeholderOrder,
    placeholderMap,
  }
}

/**
 * Extract placeholder IDs from translated text in the order they appear.
 * Called BEFORE reconstruction so the tags are still present.
 */
function extractPlaceholderOrder(translated: string): string[] {
  const order: string[] = []
  // Match all placeholder tags (self-closing and wrapper open tags, not close tags)
  const re = /<HTML-PLACEHOLDER-([A-Z]+-[a-f0-9]+)(?:\s\/)?>/g
  let match
  while ((match = re.exec(translated)) !== null) {
    order.push(match[1])
  }
  return order
}

/**
 * Build a map from placeholder ID to its inert values.
 *
 * Sources data from the normalizer tree nodes, keyed by the same
 * placeholder IDs that appear in the normalized output.
 */
function buildPlaceholderMap(
  tree: ContentNode[]
): Record<string, PlaceholderInert> {
  const map: Record<string, PlaceholderInert> = {}

  function visit(node: ContentNode): void {
    if (node.type === "link" && "meta" in node) {
      // Extract hash from placeholder: "<HTML-PLACEHOLDER-LINK-abc123>...</...>"
      const hashMatch = node.placeholder.match(/LINK-([a-f0-9]+)/)
      if (hashMatch) {
        map[`LINK-${hashMatch[1]}`] = {
          type: "link",
          values: { url: node.meta.url },
        }
      }
    }

    if (node.type === "image" && "meta" in node) {
      const hashMatch = node.placeholder.match(/IMAGE-([a-f0-9]+)/)
      if (hashMatch) {
        map[`IMAGE-${hashMatch[1]}`] = {
          type: "image",
          values: { path: node.meta.path },
        }
      }
    }

    if (node.type === "html-tag" && "meta" in node) {
      const hashMatch = node.placeholder.match(/HTMLTAG-([a-f0-9]+)/)
      if (hashMatch) {
        map[`HTMLTAG-${hashMatch[1]}`] = {
          type: "html-tag",
          values: { tagName: node.meta.tagName, ...node.meta.inertAttributes },
        }
      }
    }

    if (node.type === "component" && "meta" in node) {
      const hashMatch = node.placeholder.match(/COMPONENT-([a-f0-9]+)/)
      if (hashMatch) {
        map[`COMPONENT-${hashMatch[1]}`] = {
          type: "component",
          values: {
            componentName: node.meta.componentName,
            ...node.meta.inertAttributes,
          },
        }
      }
    }

    if (node.type === "code-fence") {
      const hashMatch = node.placeholder.match(/CODEBLOCK-([a-f0-9]+)/)
      if (hashMatch) {
        map[`CODEBLOCK-${hashMatch[1]}`] = {
          type: "code-fence",
          values: {},
        }
      }
    }

    if (node.type === "inline-code") {
      const hashMatch = node.placeholder.match(/CODE-([a-f0-9]+)/)
      if (hashMatch) {
        map[`CODE-${hashMatch[1]}`] = {
          type: "inline-code",
          values: { content: node.content },
        }
      }
    }

    if ("children" in node && node.children) {
      for (const child of node.children) {
        visit(child)
      }
    }
  }

  for (const node of tree) {
    visit(node)
  }

  return map
}

/**
 * Restore heading anchor IDs from the English source onto translated headings.
 *
 * Matches by heading level and sequential position. The normalizer strips
 * {#anchor-id} before sending to Gemini; this copies them back from English.
 */
function restoreHeadingIds(translated: string, english: string): string {
  const HEADING_RE = /^(#{1,6})\s+/gm
  const HEADING_ID_RE = /^(#{1,6}\s+.+?)[ \t]*(\{#[^}]+\})[ \t]*$/gm

  // Extract IDs from English in order
  const englishIds: string[] = []
  let match
  while ((match = HEADING_ID_RE.exec(english)) !== null) {
    englishIds.push(match[2])
  }

  if (englishIds.length === 0) return translated

  // Find headings in translated text (without IDs) and append the English ID.
  // Skip lines inside code fences to avoid matching # comments as headings.
  let idIndex = 0
  let inFence = false
  const lines = translated.split("\n")
  for (let i = 0; i < lines.length; i++) {
    if (idIndex >= englishIds.length) break
    if (lines[i].startsWith("```")) inFence = !inFence
    if (inFence) continue
    HEADING_RE.lastIndex = 0
    if (HEADING_RE.test(lines[i]) && !lines[i].includes("{#")) {
      // Keep a CRLF source's `\r`: trimEnd() would strip it from this line only.
      const cr = lines[i].endsWith("\r") ? "\r" : ""
      lines[i] = `${lines[i].trimEnd()} ${englishIds[idIndex]}${cr}`
      idIndex++
    }
  }

  if (idIndex < englishIds.length) {
    console.warn(
      `  [heading-ids] Restored ${idIndex}/${englishIds.length} heading IDs (translated file has fewer headings)`
    )
  }

  return lines.join("\n")
}

/** Inline-code placeholders the translation dropped or repeated: per tag, and how many copies are off in all. */
function codePlaceholderIssues(
  source: string,
  translated: string
): { issues: string[]; off: number } {
  const count = (text: string) => {
    const m = new Map<string, number>()
    for (const tag of text.match(/<HTML-PLACEHOLDER-CODE-[a-f0-9]+ \/>/g) ?? [])
      m.set(tag, (m.get(tag) ?? 0) + 1)
    return m
  }
  const want = count(source)
  const got = count(translated)
  const issues: string[] = []
  let off = 0
  for (const tag of new Set([...want.keys(), ...got.keys()])) {
    const w = want.get(tag) ?? 0
    const g = got.get(tag) ?? 0
    if (w !== g) issues.push(`${tag} x${g} (expected x${w})`)
    off += Math.abs(w - g)
  }
  return { issues, off }
}

/**
 * Verify all placeholder tags from the normalized input survive in the translation.
 * Returns a list of missing placeholders.
 */
function verifyPlaceholders(normalized: string, translated: string): string[] {
  const missing: string[] = []

  // Block placeholders (self-closing)
  const blockRe = /<HTML-PLACEHOLDER-(?:CODE|IMAGE)-[a-f0-9]+ \/>/g
  let match
  while ((match = blockRe.exec(normalized)) !== null) {
    if (!translated.includes(match[0])) {
      missing.push(match[0])
    }
  }

  // Self-closing CODEBLOCK (true code), COMPONENT and HTMLTAG (childless)
  const selfClosingRe =
    /<HTML-PLACEHOLDER-(?:CODEBLOCK|COMPONENT|HTMLTAG)-[a-f0-9]+ \/>/g
  while ((match = selfClosingRe.exec(normalized)) !== null) {
    if (!translated.includes(match[0])) {
      missing.push(match[0])
    }
  }

  // Wrapper open tags
  const wrapperOpenRe =
    /<HTML-PLACEHOLDER-(?:CODEBLOCK|LINK|IMAGE|HTMLTAG|COMPONENT)-[a-f0-9]+>/g
  while ((match = wrapperOpenRe.exec(normalized)) !== null) {
    if (!translated.includes(match[0])) {
      missing.push(match[0])
    }
  }

  // Wrapper close tags
  const wrapperCloseRe =
    /<\/HTML-PLACEHOLDER-(?:CODEBLOCK|LINK|IMAGE|HTMLTAG|COMPONENT)-[a-f0-9]+>/g
  while ((match = wrapperCloseRe.exec(normalized)) !== null) {
    if (!translated.includes(match[0])) {
      missing.push(match[0])
    }
  }

  return missing
}

/**
 * Reconstruct final markdown from Gemini's translated output and the extraction map.
 *
 * Block placeholders are replaced with their originals.
 * Wrapper placeholders are rebuilt with the (potentially translated) text
 * that Gemini placed between the tags.
 */
/** Placeholder TYPE -> the extraction-key prefix used in the extractions Map. */
type WrapperType = "LINK" | "IMAGE" | "HTMLTAG" | "COMPONENT" | "CODEBLOCK"
const WRAPPER_TYPES: WrapperType[] = [
  "LINK",
  "IMAGE",
  "HTMLTAG",
  "COMPONENT",
  "CODEBLOCK",
]
const isWrapperKey = (key: string) =>
  WRAPPER_TYPES.some((type) => key.startsWith(`${type}:`))
type SelfClosingType = "CODE" | "IMAGE" | "CODEBLOCK" | "COMPONENT" | "HTMLTAG"

/**
 * Rebuild the final markup for a single wrapper extraction, given the
 * translated text Gemini placed between the (possibly corrupted) tags.
 *
 * Returns null when the original cannot be parsed for that type (caller then
 * leaves the residual untouched).
 */
function rebuildWrapper(
  type: WrapperType,
  original: string,
  translatedText: string
): string | null {
  switch (type) {
    case "LINK": {
      const urlMatch = original.match(/\]\(([^)]+)\)/)
      if (!urlMatch) return null
      return `[${translatedText}](${urlMatch[1]})`
    }
    case "IMAGE":
      return rebuildImage(original, translatedText)
    case "HTMLTAG":
    case "COMPONENT": {
      const tags = wrapperTags(original)
      return tags ? `${tags.open}${translatedText}${tags.close}` : null
    }
    case "CODEBLOCK": {
      const fenceMatch = original.match(/^([ \t]*)(```|~~~)([^\n]*)/)
      if (!fenceMatch) return null
      // Drop the blank lines around the body but keep its first line's indent.
      const body = translatedText
        .replace(/^(?:[ \t]*\r?\n)+/, "")
        .replace(/(?:\n[ \t\r]*)+$/, "")
      return `${fenceMatch[1]}${fenceMatch[2]}${fenceMatch[3]}\n${body}\n${fenceMatch[1]}${fenceMatch[2]}`
    }
  }
}

/**
 * Positional-fallback recovery for placeholder tokens whose hash was corrupted
 * by Gemini (observed: a real hash like `a1b2c3` returned as `000000` or `0`).
 *
 * The exact-hash passes restore tokens by hash lookup; a corrupted hash misses
 * and the raw token leaks into output (shipped broken ButtonLinks in PR #18429).
 *
 * Strategy, per TYPE: collect the extraction entries of that type whose correct
 * token was NEVER present in the model's raw output (`originalTranslated`) --
 * those are the ones the exact-hash pass could not have restored. Collect the
 * residual tokens of that type still present in `result`, in document order.
 * ONLY when those two counts match do we map the Nth residual (document order)
 * to the Nth unconsumed extraction (insertion order) and rebuild it. If the
 * counts disagree we do not guess -- residuals are left untouched.
 */
function recoverPlaceholdersByPosition(
  result: string,
  originalTranslated: string,
  extractions: Map<string, string>,
  sent: string
): string {
  const selfClosingTypes: SelfClosingType[] = [
    "CODE",
    "IMAGE",
    "CODEBLOCK",
    "COMPONENT",
    "HTMLTAG",
  ]
  let recovered = 0

  // Only tokens the model was sent can be missing from its output; one held
  // inside another extraction (`<hr />` in inline code) never reached it.
  const missing = (token: string) =>
    sent.includes(token) && !originalTranslated.includes(token)

  // --- Wrapper recovery (open/close tag pairs) ---
  for (const type of WRAPPER_TYPES) {
    const prefix = `${type}:`
    // Unconsumed extraction entries of this type, in insertion (document) order:
    // their correctly-hashed open tag was absent from the model's raw output,
    // so the exact-hash pass could not have restored them.
    const unconsumed: string[] = []
    extractions.forEach((original, key) => {
      if (!key.startsWith(prefix)) return
      const hash = key.slice(prefix.length)
      const openTag = `<HTML-PLACEHOLDER-${type}-${hash}>`
      if (missing(openTag)) unconsumed.push(original)
    })
    if (unconsumed.length === 0) continue

    // Residual wrapper tokens of this type still in result, in document order.
    const residualOpenRe = new RegExp(
      `<HTML-PLACEHOLDER-${type}-([A-Za-z0-9]+)>`,
      "g"
    )
    const residualHashes: string[] = []
    let m: RegExpExecArray | null
    while ((m = residualOpenRe.exec(result)) !== null) {
      residualHashes.push(m[1])
    }
    if (residualHashes.length !== unconsumed.length) continue

    // Counts match: map Nth residual -> Nth unconsumed entry.
    for (let i = 0; i < residualHashes.length; i++) {
      const hash = residualHashes[i]
      const openTag = `<HTML-PLACEHOLDER-${type}-${hash}>`
      const closeTag = `</HTML-PLACEHOLDER-${type}-${hash}>`
      const openIdx = result.indexOf(openTag)
      if (openIdx < 0) continue
      const closeIdx = result.indexOf(closeTag, openIdx)
      if (closeIdx < 0) continue
      const translatedText = result.slice(openIdx + openTag.length, closeIdx)
      const rebuilt = rebuildWrapper(type, unconsumed[i], translatedText)
      if (rebuilt === null) continue
      result =
        result.slice(0, openIdx) +
        rebuilt +
        result.slice(closeIdx + closeTag.length)
      recovered++
    }
  }

  // --- Self-closing recovery (single token, replaced verbatim) ---
  for (const type of selfClosingTypes) {
    // Block types are keyed by their full token string; CODEBLOCK/COMPONENT
    // self-closing forms are likewise stored under their full token. Collect
    // unconsumed entries whose self-closing token was absent from raw output.
    const unconsumed: string[] = []
    extractions.forEach((original, key) => {
      // Wrapper-keyed entries (prefixed) are handled above; skip them here.
      if (isWrapperKey(key)) return
      const selfCloseRe = new RegExp(
        `^<HTML-PLACEHOLDER-${type}-([A-Za-z0-9]+) />$`
      )
      if (selfCloseRe.test(key) && missing(key)) unconsumed.push(original)
    })
    if (unconsumed.length === 0) continue

    const residualRe = new RegExp(
      `<HTML-PLACEHOLDER-${type}-([A-Za-z0-9]+) />`,
      "g"
    )
    const residualTokens: string[] = []
    let m: RegExpExecArray | null
    while ((m = residualRe.exec(result)) !== null) {
      residualTokens.push(m[0])
    }
    if (residualTokens.length !== unconsumed.length) continue

    for (let i = 0; i < residualTokens.length; i++) {
      result = result.split(residualTokens[i]).join(unconsumed[i])
      recovered++
    }
  }

  if (recovered > 0) {
    console.warn(
      `  [normalize] Placeholder hash mismatch: recovered ${recovered} placeholder(s) by position`
    )
  }

  return result
}

/**
 * Model output for normalized prose -> final markdown: placeholders restored
 * and English heading IDs reattached. The identity sweep runs this exact path.
 */
export function restoreNormalizedMarkdown(
  translatedProse: string,
  extractions: Map<string, string>,
  normalized: string,
  english: string
): string {
  return restoreHeadingIds(
    reconstructFromPlaceholders(translatedProse, extractions, normalized),
    english
  )
}

function reconstructFromPlaceholders(
  translated: string,
  extractions: Map<string, string>,
  sent: string
): string {
  let result = translated

  // Block placeholders: replace ALL occurrences with originals.
  // Content-addressed placeholders can appear multiple times when the
  // same inline code/image appears repeatedly (e.g., `base fee` x5).
  // Reverse insertion order: a later pass can capture an earlier placeholder
  // (inline code `<hr />` holds an HTMLTAG token), so outer expands first.
  const expandBlocks = () =>
    [...extractions].reverse().forEach(([placeholder, original]) => {
      if (isWrapperKey(placeholder)) return
      result = result.split(placeholder).join(original)
    })
  expandBlocks()

  // Wrapper placeholders, rebuilt around the translated text between them.
  // Loop per key: content-addressed duplicates share one hash.
  for (const type of WRAPPER_TYPES) {
    extractions.forEach((original, key) => {
      if (!key.startsWith(`${type}:`)) return
      const hash = key.slice(type.length + 1)
      const openTag = `<HTML-PLACEHOLDER-${type}-${hash}>`
      const closeTag = `</HTML-PLACEHOLDER-${type}-${hash}>`
      let openIdx = result.indexOf(openTag)
      while (openIdx >= 0) {
        const closeIdx = result.indexOf(closeTag, openIdx)
        if (closeIdx < 0) break
        const rebuilt = rebuildWrapper(
          type,
          original,
          result.slice(openIdx + openTag.length, closeIdx)
        )
        if (rebuilt === null) break
        result =
          result.slice(0, openIdx) +
          rebuilt +
          result.slice(closeIdx + closeTag.length)
        openIdx = result.indexOf(openTag)
      }
    })
  }
  // An emptied image alt falls back to English, which may hold inline-code tokens.
  expandBlocks()

  // Final pass: positional fallback for tokens the exact-hash passes could not
  // restore because Gemini corrupted the hash (e.g. -> 000000). Only fires when
  // residual/unconsumed counts match per type; otherwise leaves residuals as-is.
  result = recoverPlaceholdersByPosition(result, translated, extractions, sent)

  return result
}

/**
 * Translate the comments inside fences the incremental path lifted out, in
 * place.
 *
 * The fence bodies themselves never reach the model, so this is the only way a
 * code comment gets localized on that path -- without it, retranslating a
 * section would quietly revert its comments to English. Mirrors the full path's
 * pass: one small call for the whole file+locale, and non-fatal, because an
 * English comment is a blemish while a failed task costs the whole file.
 *
 * A comment `reuse` holds (its English is unchanged, see
 * `fenceCommentTranslations`) keeps the locale's committed text and is not
 * sent, so an edit to the code does not reword every comment around it.
 */
export async function translateFenceComments(options: {
  blocks: CodeBlock[]
  targetLanguage: string
  glossaryTerms: Map<string, string>
  filePath: string
  reuse?: ReadonlyMap<string, string>
  call?: typeof callGeminiRaw
}): Promise<{ input: number; output: number }> {
  const {
    blocks,
    targetLanguage,
    glossaryTerms,
    filePath,
    reuse = new Map(),
    call = callGeminiRaw,
  } = options
  const noTokens = { input: 0, output: 0 }

  const found = collectBlockComments(blocks)
  if (found.length === 0) return noTokens

  const { reused, pending } = reuseBlockComments(found, reuse)
  applyBlockComments(found, reused)
  if (pending.length < found.length)
    console.log(
      `  [comments] ${filePath}: kept ${found.length - pending.length} of ${found.length} fence comment(s) from the existing translation`
    )
  if (pending.length === 0) return noTokens

  const prompt = buildCommentPrompt({
    comments: pending.map((f) => f.comment.text),
    languageName: LANGUAGE_NAMES[targetLanguage] || targetLanguage,
    glossaryTerms,
  })

  let translatedMap: Record<string, string>
  let tokensUsed = noTokens
  try {
    const result = await call(prompt, {
      filePath,
      targetLanguage,
      label: "code-comments",
    })
    tokensUsed = result.tokensUsed
    translatedMap = JSON.parse(stripCodeBlockWrapping(result.text, "json"))
  } catch (error) {
    console.warn(
      `  [comments] ${filePath}: fence comment translation failed (non-fatal): ${error instanceof Error ? error.message : String(error)}`
    )
    return tokensUsed
  }

  applyBlockComments(pending, translatedMap)

  return tokensUsed
}

/**
 * Collect code comment nodes from the normalizer tree.
 */
function collectCommentNodes(tree: ContentNode[]): Array<{
  text: string
  language: string
  line: string
  commentType: string
}> {
  const comments: Array<{
    text: string
    language: string
    line: string
    commentType: string
  }> = []

  function visit(node: ContentNode): void {
    if (node.type === "code-comment") {
      comments.push({
        text: node.content,
        language: node.meta.language,
        line: node.meta.line,
        commentType: node.meta.commentType,
      })
    }
    if ("children" in node && node.children) {
      for (const child of node.children) {
        visit(child)
      }
    }
  }

  for (const node of tree) {
    visit(node)
  }
  return comments
}

/**
 * Translate code comments using data from the normalizer tree.
 * Same approach as translateCodeComments but sources from the tree.
 */
async function translateNormalizedComments(
  content: string,
  commentNodes: Array<{
    text: string
    language: string
    line: string
    commentType: string
  }>,
  targetLanguage: string,
  glossaryTerms: Map<string, string>,
  filePath: string
): Promise<string> {
  if (commentNodes.length === 0) return content

  const commentPrompt = buildCommentPrompt({
    comments: commentNodes.map((n) => n.text),
    languageName: LANGUAGE_NAMES[targetLanguage] || targetLanguage,
    glossaryTerms,
  })

  const result = await callGeminiRaw(commentPrompt, {
    filePath,
    targetLanguage,
    label: "code-comments",
  })

  let translatedMap: Record<string, string>
  try {
    const cleaned = stripCodeBlockWrapping(result.text, "json")
    translatedMap = JSON.parse(cleaned)
  } catch {
    console.warn("  [comments] Could not parse comment translation response")
    return content
  }

  // Replace English comments with translated ones in the final content
  for (let i = 0; i < commentNodes.length; i++) {
    const original = commentNodes[i].text
    const translated = translatedMap[`c${i}`]
    // typeof: the map came from JSON.parse. Function replacement: a string one
    // would read `$&` and friends in the comment as replacement patterns.
    if (
      typeof translated === "string" &&
      translated &&
      translated !== original
    ) {
      // Replace first occurrence (comments may repeat, handle one at a time)
      content = content.replace(original, () => translated)
    }
  }

  return content
}

/**
 * Translate a JSON batch with progressive split-on-failure fallback.
 *
 * Wraps callGemini. On retry exhaustion (validation failure or hard timeout
 * after MAX_RETRIES inner attempts), splits the batch into two sub-batches via
 * chunkJson(halfBudget) and recursively translates each. Recurses up to
 * MAX_SPLIT_DEPTH levels deep before giving up.
 *
 * The returned content has placeholders still inline. Placeholder restoration
 * happens in the caller after this returns -- splitting is safe because the
 * placeholder map is shared across sub-batches and restoration is keyed by
 * placeholder ID, which is preserved through the split.
 */
async function translateBatchWithSplitFallback(
  options: TranslateFileOptions,
  batchContent: string,
  metadata: GeminiCallMetadata,
  depth: number = 0
): Promise<{
  translatedContent: string
  tokensUsed: { input: number; output: number }
}> {
  try {
    const result = await callGemini(
      { ...options, fileContent: batchContent },
      metadata
    )
    return {
      translatedContent: result.translatedContent,
      tokensUsed: result.tokensUsed,
    }
  } catch (err) {
    if (depth >= MAX_SPLIT_DEPTH) throw err

    // Halve the byte budget and rechunk. If the batch contains a single
    // oversized key, chunkJson will return it as a single chunk -- detect that
    // and bail out so we don't recurse forever on an irreducible batch.
    const batchBytes = Buffer.byteLength(batchContent, "utf-8")
    const halfBudget = Math.max(1, Math.floor(batchBytes / 2))
    const halves = chunkJson(batchContent, halfBudget)
    if (halves.length < 2) throw err

    const errMsg =
      err instanceof Error
        ? err.message.slice(0, 200)
        : String(err).slice(0, 200)
    console.warn(
      `  [json-batch] ${metadata.filePath ?? ""}${metadata.targetLanguage ? ` [${metadata.targetLanguage}]` : ""}: split-fallback depth=${depth + 1}, splitting batch into ${halves.length} sub-batches (error: ${errMsg})`
    )

    // Translate sub-batches SERIALLY rather than via Promise.all. The outer
    // task-pool (task-pool.ts) gates concurrency on a per-task basis, so
    // each parallel Gemini call inside a single task amplifies actual
    // in-flight requests beyond GEMINI_CONCURRENCY. Serial keeps the
    // per-task request rate bounded; worst-case wall time grows but the
    // path only engages on failures, not the happy path.
    const subResults: Array<{
      translatedContent: string
      tokensUsed: { input: number; output: number }
    }> = []
    for (let idx = 0; idx < halves.length; idx++) {
      subResults.push(
        await translateBatchWithSplitFallback(
          options,
          halves[idx],
          {
            ...metadata,
            label: `${metadata.label ?? "split"}.s${depth + 1}.${idx + 1}`,
          },
          depth + 1
        )
      )
    }

    return {
      translatedContent: mergeJsonBatches(
        subResults.map((r) => r.translatedContent)
      ),
      tokensUsed: subResults.reduce(
        (acc, r) => ({
          input: acc.input + r.tokensUsed.input,
          output: acc.output + r.tokensUsed.output,
        }),
        { input: 0, output: 0 }
      ),
    }
  }
}

/**
 * Translate a JSON file with batching and HTML placeholder extraction.
 *
 * 1. Parse and split into ~100-key batches (if large)
 * 2. Extract HTML tags from values into numbered placeholders
 * 3. Translate each batch via Gemini (with progressive split-fallback on
 *    persistent failure -- see translateBatchWithSplitFallback)
 * 4. Restore HTML tags from placeholders
 * 5. Merge batches and validate against full English source
 */
async function translateJsonFile(
  options: TranslateFileOptions
): Promise<TranslateFileResult> {
  const { filePath, fileContent, targetLanguage } = options

  const prepared = prepareJsonBatches(fileContent)
  const totalTokens = { input: 0, output: 0 }

  if (prepared.batchContents.length > 1) {
    console.log(
      `  [json-batch] ${filePath}: ${prepared.totalKeys} keys -> ${prepared.batchContents.length} batches (${prepared.batchSizes.join(", ")})`
    )
  }
  if (prepared.htmlExtracted) {
    console.log(
      `  [html-extract] ${filePath}: HTML tags replaced with placeholders`
    )
  }

  const translatedBatches: string[] = []

  for (let i = 0; i < prepared.batchContents.length; i++) {
    const batchContent = prepared.batchContents[i]
    const isMultiBatch = prepared.batchContents.length > 1

    // Translate this batch. callGemini handles inner retries; the split-
    // fallback wrapper kicks in only after those retries are exhausted.
    const result = await translateBatchWithSplitFallback(
      {
        ...options,
        fileContent: batchContent,
        htmlExtracted: prepared.htmlExtracted,
      },
      batchContent,
      {
        filePath,
        targetLanguage,
        chunkIndex: isMultiBatch ? i : undefined,
        totalChunks: isMultiBatch ? prepared.batchContents.length : undefined,
        label: isMultiBatch ? "json-batch" : undefined,
      }
    )

    totalTokens.input += result.tokensUsed.input
    totalTokens.output += result.tokensUsed.output

    // Restore HTML placeholders in translated output
    const placeholderMap = prepared.placeholderMaps[i]
    if (placeholderMap.size > 0) {
      const { content, failures } = restoreJsonBatch(
        result.translatedContent,
        placeholderMap
      )
      if (failures.length > 0) {
        console.warn(
          `  [html-restore] ${filePath}${isMultiBatch ? ` batch ${i + 1}` : ""}: ${failures.length} placeholder(s) missing:\n` +
            failures.map((f) => `    - ${f}`).join("\n")
        )
      }
      translatedBatches.push(content)
    } else {
      translatedBatches.push(result.translatedContent)
    }
  }

  // Merge batches into final JSON
  const finalContent = mergeJsonBatches(translatedBatches)

  // Hard guard: a raw placeholder token must never reach a shipped file
  // (PR #18418 leaked <HTML-PLACEHOLDER-HTMLTAG-...> into 7 locales). Restoration
  // already strips and reports any survivor per value; if one still reaches the
  // merged output, fail the file loudly so the caller records it instead of
  // committing broken markup.
  const leakedPlaceholder = finalContent.match(
    /<\/?HTML-PLACEHOLDER-[A-Z]+-[a-f0-9]+(?:\s*\/)?>/
  )
  if (leakedPlaceholder) {
    throw new Error(
      `${filePath}: unrestored placeholder reached output (${leakedPlaceholder[0]}); refusing to ship`
    )
  }

  // Final validation: merged result against original English
  if (prepared.batchContents.length > 1) {
    const validation = validateTranslatedJson(finalContent, fileContent)
    if (!validation.valid) {
      console.warn(
        `  [json-batch] ${filePath}: merged validation warning: ${validation.error}`
      )
    }
  }

  return {
    translatedContent: finalContent,
    tokensUsed: totalTokens,
  }
}

/**
 * Extract comments from all code blocks, translate them in a single
 * Gemini call, and restore them into the final content.
 */
async function translateCodeComments(
  content: string,
  blocks: CodeBlock[],
  targetLanguage: string,
  glossaryTerms: Map<string, string>,
  filePath: string
): Promise<string> {
  // Extract comments from all blocks
  const allComments: CodeComment[] = []
  const blockData: Array<{
    block: CodeBlock
    strippedCode: string
    comments: CodeComment[]
  }> = []

  for (const block of blocks) {
    if (!block.language || !block.content.trim()) continue
    const { strippedCode, comments } = extractComments(
      block.content,
      block.language
    )
    // Tag comments with their block index
    const tagged = comments.map((c) => ({ ...c, blockIndex: block.index }))
    allComments.push(...tagged)
    blockData.push({ block, strippedCode, comments: tagged })
  }

  if (allComments.length === 0) return content

  const commentPrompt = buildCommentPrompt({
    comments: allComments.map((c) => c.text),
    languageName: LANGUAGE_NAMES[targetLanguage] || targetLanguage,
    glossaryTerms,
  })

  const result = await callGeminiRaw(commentPrompt, {
    filePath,
    targetLanguage,
    label: "code-comments",
  })
  let translatedMap: Record<string, string>

  try {
    const cleaned = stripCodeBlockWrapping(result.text, "json")
    translatedMap = JSON.parse(cleaned)
  } catch {
    console.warn("  [comments] Could not parse comment translation response")
    return content
  }

  // Restore translated comments into the code blocks within content
  for (const { block, strippedCode, comments } of blockData) {
    if (comments.length === 0) continue

    const syntax = getCommentSyntax(block.language)

    // Map translated text back onto comment objects
    const translatedComments = comments.map((c) => {
      const key = `c${allComments.indexOf(c)}`
      return { ...c, text: translatedMap[key] || c.text }
    })

    // Find and replace the code block in content
    // Use strippedCode (English comments removed) instead of block.content
    // to avoid duplicating English comments alongside translated ones
    const fence = "```"
    const ind = block.indent || ""
    const originalBlock = `${fence}${block.language}\n${block.content}\n${ind}${fence}`
    const restoredCode = restoreComments(
      strippedCode,
      translatedComments,
      syntax
    )
    const newBlock = `${fence}${block.language}\n${restoredCode}\n${ind}${fence}`
    content = content.replace(originalBlock, newBlock)
  }

  return content
}

/**
 * Core Gemini API call with retries and model fallback.
 * Used by both prose translation and comment translation.
 */
async function callGemini(
  options: TranslateFileOptions,
  metadata?: GeminiCallMetadata,
  raw: typeof callGeminiRaw = callGeminiRaw
): Promise<TranslateFileResult> {
  const {
    filePath,
    fileContent,
    fileType,
    targetLanguage,
    glossaryTerms,
    htmlExtracted,
    normalized,
    extraRule,
  } = options

  const languageName = LANGUAGE_NAMES[targetLanguage] || targetLanguage
  const basePrompt = buildTranslationPrompt({
    filePath,
    fileContent,
    fileType,
    targetLanguage,
    languageName,
    glossaryTerms,
    htmlExtracted,
    normalized,
    extraRule,
  })
  let prompt = basePrompt
  // chunkProse / chunkJson only exceed MAX_CHUNK_BYTES for a unit they cannot
  // split (one paragraph, one JSON key). Such a chunk is irreducible: there is
  // no smaller call to make, so the per-call ceiling does not apply to it.
  const irreducible =
    metadata?.irreducible ??
    isIrreducibleChunk(Buffer.byteLength(fileContent, "utf-8"))

  // Every attempt is billed, so its tokens count.
  const tokensUsed = { input: 0, output: 0 }
  // The valid reply that lost the least so far: other placeholders first (a
  // lost link or component fails the gate), then inline-code tags. Lost code
  // never fails the file: what re-sending can't clear ships for review.
  let best: {
    text: string
    issues: string[]
    off: number
    otherLost: number
  } | null = null
  const shipBest = (why: string) => {
    console.warn(
      `[WARN] ${filePath}: ${why}; shipping the reply that lost the least inline code (${best!.issues.join(", ")}) for review`
    )
    return { translatedContent: best!.text, tokensUsed }
  }

  // Retry loop for validation failures (API call retries are in callGeminiRaw)
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    let result: Awaited<ReturnType<typeof callGeminiRaw>>
    try {
      result = await raw(prompt, { ...metadata, irreducible })
    } catch (error) {
      if (!best || error instanceof RunFuseExceededError) throw error
      return shipBest(
        `re-send failed (${error instanceof Error ? error.message.split("\n")[0] : error})`
      )
    }

    tokensUsed.input += result.tokensUsed.input
    tokensUsed.output += result.tokensUsed.output

    let text = result.text
    text = stripCodeBlockWrapping(text, fileType)

    const validation: ValidationResult =
      fileType === "json"
        ? validateTranslatedJson(text, fileContent)
        : validateTranslatedMarkdown(text, fileContent, targetLanguage)

    if (validation.valid) {
      const { issues, off } =
        normalized && fileType === "markdown"
          ? codePlaceholderIssues(fileContent, text)
          : { issues: [], off: 0 }
      const otherLost =
        normalized && fileType === "markdown"
          ? verifyPlaceholders(fileContent, text).filter(
              (p) => !p.includes("PLACEHOLDER-CODE-")
            ).length
          : 0
      if (
        !best ||
        otherLost < best.otherLost ||
        (otherLost === best.otherLost && off < best.off)
      )
        best = { text, issues, off, otherLost }
      if (!best.issues.length) {
        return { translatedContent: best.text, tokensUsed }
      }
      // The same prompt would come back the same at temperature 0
      const withNote =
        basePrompt +
        `\n\nA previous attempt lost or repeated inline-code placeholders (${best.issues.slice(0, 10).join(", ")}${best.issues.length > 10 ? ` (+${best.issues.length - 10} more)` : ""}). Every <HTML-PLACEHOLDER-CODE-****** /> tag must appear exactly as many times as in the source.`
      if (
        attempt < MAX_RETRIES &&
        (irreducible ||
          Buffer.byteLength(withNote, "utf-8") <= MAX_PROMPT_BYTES)
      ) {
        console.warn(
          `[WARN] ${filePath} attempt ${attempt}: inline code ${best.issues.join(", ")}. Retrying...`
        )
        prompt = withNote
        continue
      }
      return shipBest("inline code still differs")
    }

    if (attempt < MAX_RETRIES) {
      console.warn(
        `[WARN] ${filePath} validation attempt ${attempt}: ${validation.error}. Retrying...`
      )
      await delay(RETRY_DELAY_MS * attempt)
      continue
    }

    if (best) return shipBest(`re-send failed validation (${validation.error})`)

    throw new Error(
      `Output validation failed after ${MAX_RETRIES} attempts: ${validation.error}`
    )
  }

  throw new Error(`Translation failed for ${filePath}`)
}

/**
 * Raw Gemini API call with retries, model fallback, and verbose logging.
 *
 * Logging behavior:
 * - Always: timestamped REQUEST/RESPONSE lines with model, duration, tokens
 * - Verbose: full prompt content between === PROMPT START/END === markers
 *
 * Returns the raw text response and token usage.
 */
export async function callGeminiRaw(
  prompt: string,
  metadata?: GeminiCallMetadata
): Promise<{ text: string; tokensUsed: { input: number; output: number } }> {
  const client = LLM_PROVIDER === "openrouter" ? null : getGeminiClient()
  const verbose = process.env.VERBOSE === "true"
  const ts = () => new Date().toISOString()

  const modelsToTry = LLM.models

  // Build context string for log lines
  const ctx = [
    metadata?.filePath && `file=${metadata.filePath}`,
    metadata?.targetLanguage && `lang=${metadata.targetLanguage}`,
    metadata?.chunkIndex != null &&
      `chunk=${(metadata.chunkIndex ?? 0) + 1}/${metadata.totalChunks}`,
    metadata?.label,
  ]
    .filter(Boolean)
    .join(" ")

  let lastError: Error | null = null
  const modelNotFound = new Set<string>()

  for (const modelId of modelsToTry) {
    let modelFailed = false

    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
      const startTime = Date.now()

      // Temperature 0 gives the best, deterministic translation on the first
      // attempt. But RECITATION (Gemini's recitation/content checker) is
      // deterministic at temp 0, so identical retries -- and even fallback
      // models fed the same input -- get blocked identically. Escalate the
      // temperature on retries to introduce variation that dodges the
      // recitation match (e.g. on our own open-licensed whitepaper content).
      const temperature = attempt === 1 ? 0 : Math.min(0.5 * (attempt - 1), 1)

      // Prompt-size guard first, so a refusal cannot leak a reservation: this
      // throw leaves the try/catch that would settle it.
      //
      // The ceiling refuses prompts we could have made smaller. It does not
      // refuse content that cannot be split: a single section or chunk already
      // past the chunk budget is as small as this call gets, and the chunkers
      // only exceed the budget for such indivisible units. Those are sent at
      // whatever size they are (metadata.irreducible), while the overhead we
      // chose to add around them stays bounded by the batching budget.
      const promptBytes = Buffer.byteLength(prompt, "utf-8")
      if (!metadata?.irreducible && promptBytes > MAX_PROMPT_BYTES) {
        throw new Error(
          `[cost-guard] prompt for ${ctx} is ${promptBytes} bytes, ` +
            `over the ${MAX_PROMPT_BYTES}-byte ceiling -- refusing to send`
        )
      }

      // Spend guard runs before the request, so a runaway call pattern stops at
      // the cap instead of at the end of the run. The reservation covers this
      // call while it is in flight -- see reserveForCall.
      const settleReservation = reserveForCall(
        `${ctx} (${prompt.length} chars)`,
        promptBytes,
        metadata?.irreducible ?? false
      )

      console.log(
        `[${ts()}] [gemini] REQUEST model=${modelId} ${ctx}${attempt > 1 ? ` attempt=${attempt} temp=${temperature}` : ""}`
      )

      if (verbose) {
        // Split prompt into sections for collapsible groups
        const sourceMatch = prompt.match(
          /([\s\S]*?)(=== SOURCE FILE ===[\s\S]*?=== END SOURCE FILE ===)([\s\S]*)/
        )
        if (sourceMatch) {
          const [, preamble, sourceFile] = sourceMatch
          console.log(
            `::group::Prompt preamble: ${ctx} (rules, glossary, hints)`
          )
          console.log(preamble.trim())
          console.log("::endgroup::")
          console.log(`::group::Source file: ${ctx} (${prompt.length} chars)`)
          console.log(sourceFile)
          console.log("::endgroup::")
        } else {
          console.log(`::group::Prompt: ${ctx} (${prompt.length} chars)`)
          console.log(prompt)
          console.log("::endgroup::")
        }
      }

      try {
        const controller = new AbortController()
        const timeout = setTimeout(() => controller.abort(), GEMINI_TIMEOUT_MS)
        const request: Promise<ProviderResponse> =
          LLM_PROVIDER === "openrouter"
            ? generateViaOpenRouter({
                modelId,
                prompt,
                temperature,
                signal: controller.signal,
              })
            : (client!.models.generateContent({
                model: modelId,
                contents: prompt,
                config: {
                  temperature,
                  safetySettings: SAFETY_SETTINGS,
                  abortSignal: controller.signal,
                },
              }) as unknown as Promise<ProviderResponse>)
        const response = await request.finally(() => clearTimeout(timeout))
        const usage = response.usageMetadata
        const duration = ((Date.now() - startTime) / 1000).toFixed(1)

        // Thinking tokens are billed as output by both providers but reported
        // differently: OpenRouter folds them into completion_tokens, while the
        // Gemini SDK keeps them out of candidatesTokenCount and reports them as
        // thoughtsTokenCount. Normalize to billable output so the meter, the
        // fuse, and the per-language summary all reflect the invoice.
        const reasoningTokens =
          response.reasoningTokens ?? usage?.thoughtsTokenCount ?? 0
        const visibleOutput = usage?.candidatesTokenCount || 0
        const billableOutput =
          LLM_PROVIDER === "openrouter"
            ? visibleOutput
            : visibleOutput + reasoningTokens

        // Meter every billed call, including ones that come back blocked or
        // empty below -- those still charge for the prompt. costUsd is the
        // provider's own figure when it reports one. Recording replaces this
        // call's reservation with its real cost.
        recordUsage(
          usage?.promptTokenCount || 0,
          billableOutput,
          response.costUsd,
          reasoningTokens
        )
        settleReservation(0)

        // Inspect response for non-obvious failure modes before accessing .text
        const candidate = (
          response as unknown as {
            candidates?: Array<{
              finishReason?: string
              safetyRatings?: Array<{ category?: string; probability?: string }>
            }>
          }
        ).candidates?.[0]
        const finishReason: string | undefined = candidate?.finishReason

        // Log non-STOP finish reasons (these explain silent failures)
        if (finishReason && finishReason !== "STOP") {
          const safetyInfo = candidate?.safetyRatings
            ?.map(
              (r: { category?: string; probability?: string }) =>
                `${r.category}=${r.probability}`
            )
            .join(", ")
          console.warn(
            `[${ts()}] [gemini] FINISH_REASON model=${modelId} ${ctx} ` +
              `duration=${duration}s reason=${finishReason}` +
              (safetyInfo ? ` safety=[${safetyInfo}]` : "")
          )
        }

        // Check prompt-level blocking
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const blockReason = (response as any).promptFeedback?.blockReason
        if (blockReason) {
          console.warn(
            `[${ts()}] [gemini] PROMPT_BLOCKED model=${modelId} ${ctx} ` +
              `duration=${duration}s reason=${blockReason}`
          )
        }

        console.log(
          `[${ts()}] [gemini] RESPONSE model=${modelId} ${ctx} ` +
            `duration=${duration}s ` +
            `tokens_in=${usage?.promptTokenCount || 0} ` +
            // tokens_out is the BILLABLE output on both transports, so the
            // number means the same thing whichever provider served the call.
            // reasoning is a subset of it, not an addition: OpenRouter folds
            // thinking into completion_tokens, and the Gemini branch above adds
            // thoughtsTokenCount in. Cost triage can read tokens_out alone.
            `tokens_out=${billableOutput}` +
            (reasoningTokens
              ? ` (of which reasoning=${reasoningTokens}, visible=${billableOutput - reasoningTokens})`
              : "") +
            (response.costUsd != null
              ? ` cost=$${response.costUsd.toFixed(6)}`
              : "") +
            (finishReason && finishReason !== "STOP"
              ? ` finishReason=${finishReason}`
              : "")
        )

        // Access .text -- may be empty/undefined if blocked
        const text = response.text ?? ""
        if (!text && finishReason && finishReason !== "STOP") {
          throw new Error(
            `Gemini returned no content (finishReason=${finishReason}). ` +
              `This file/language combination may be triggering content filters.`
          )
        }

        return {
          text,
          tokensUsed: {
            input: usage?.promptTokenCount || 0,
            output: billableOutput,
          },
        }
      } catch (error) {
        settleReservation(0)
        const duration = ((Date.now() - startTime) / 1000).toFixed(1)
        lastError = error instanceof Error ? error : new Error(String(error))

        if (
          lastError.message.includes("404") ||
          lastError.message.includes("not found") ||
          lastError.message.includes("deprecated")
        ) {
          console.warn(
            `[${ts()}] [gemini] MODEL_UNAVAILABLE model=${modelId} duration=${duration}s error="${lastError.message}"`
          )
          modelNotFound.add(modelId)
          modelFailed = true
          break
        }

        if (
          lastError.message.includes("429") ||
          lastError.message.includes("RESOURCE_EXHAUSTED")
        ) {
          const backoff = RETRY_DELAY_MS * Math.pow(2, attempt)
          console.warn(
            `[${ts()}] [gemini] RATE_LIMITED model=${modelId} ${ctx} duration=${duration}s backoff=${backoff / 1000}s`
          )
          await delay(backoff)
          continue
        }

        if (attempt < MAX_RETRIES) {
          console.warn(
            `[${ts()}] [gemini] ERROR model=${modelId} ${ctx} attempt=${attempt} duration=${duration}s error="${lastError.message.slice(0, 200)}"`
          )
          await delay(RETRY_DELAY_MS * attempt)
          continue
        }

        console.error(
          `[${ts()}] [gemini] FAILED model=${modelId} ${ctx} duration=${duration}s error="${lastError.message.slice(0, 200)}"`
        )
      }
    }

    if (!modelFailed) break
  }

  if (modelNotFound.size === modelsToTry.length) {
    throw new Error(
      `All ${LLM.name} models unavailable (${[...modelNotFound].join(", ")}). ` +
        `Update models in lib/llm/adapters.ts.`
    )
  }

  throw lastError || new Error("Translation failed")
}

/**
 * Gemini sometimes wraps output in ```markdown or ```json blocks.
 * Strip that wrapping to get raw content.
 */
function stripCodeBlockWrapping(
  text: string,
  fileType: "markdown" | "json"
): string {
  // Match ```markdown\n...\n``` or ```json\n...\n``` or just ```\n...\n```
  const patterns = [
    new RegExp(
      `^\`\`\`(?:${fileType}|md|mdx)?\\s*\\n([\\s\\S]*?)\\n\`\`\`\\s*$`
    ),
    /^```\s*\n([\s\S]*?)\n```\s*$/,
  ]

  for (const re of patterns) {
    const match = text.match(re)
    if (match) return match[1]
  }

  return text
}

/** Test-only exports for internal helpers (not part of the public API). */
export const _testOnly = {
  reconstructFromPlaceholders,
  codePlaceholderIssues,
  callGemini,
}
