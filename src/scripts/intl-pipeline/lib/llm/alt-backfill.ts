/**
 * Alt backfill (`mode: alt_backfill`, FUTURE.md 1c).
 *
 * Manifests hash English sections, so a section whose English never moves is
 * never retranslated, and its image alts stay English in every locale that
 * predates alt translation. For a pair whose manifest matches current English,
 * this sends only the alts the locale left identical to English, in one small
 * call, and writes them back through `rebuildImage`. Nothing else in the file
 * changes and no manifest is written: English did not move.
 */

import i18nConfig from "../../../../../i18n.config.json"
import { GLOSSARY_API_URL } from "../../config"
import { MAX_PROMPT_BYTES } from "../../constants"
import { runGates } from "../gates"
import {
  FENCED_BLOCK_RE,
  FRONTMATTER_RE,
  IMAGE_RE,
  INLINE_CODE_RE,
  inlineCodeDrift,
  isProseAlt,
  rebuildImage,
} from "../shared-patterns"

import { liftInlineCode, restoreInlineCode } from "./code-block-extractor"
import { buildAltPrompt, loadGlossary } from "./prompt-builder"

/** Most characters of translated context sent per image */
export const ALT_CONTEXT_CHARS = 400

/** A locale image whose alt is still the English one */
export interface AltCandidate {
  /** The whole `![alt](src)` as it stands in the locale file */
  image: string
  /** Offset of `image` in the locale file */
  start: number
  /** The alt, line endings normalized */
  alt: string
  /** The alt as sent: inline code lifted to numbered tags */
  prose: string
  spans: string[]
  context: string
}

interface ProseImage {
  start: number
  length: number
  alt: string
  src: string
}

const blank = (s: string) => s.replace(/[^\n]/g, " ")
const anchoredImage = new RegExp(`^${IMAGE_RE.source}$`)

/** Frontmatter, fences and HTML comments blanked, offsets and line breaks kept */
const maskBlocks = (markdown: string) =>
  markdown
    .replace(FRONTMATTER_RE, blank)
    .replace(FENCED_BLOCK_RE, blank)
    .replace(/<!--[\s\S]*?-->/g, blank)

/** Markdown images outside frontmatter, fences, comments and inline code */
function proseImages(markdown: string, blocksMasked: string): ProseImage[] {
  const masked = blocksMasked.replace(INLINE_CODE_RE, blank)
  const out: ProseImage[] = []
  for (const m of masked.matchAll(IMAGE_RE)) {
    const parsed = anchoredImage.exec(
      markdown.slice(m.index, m.index + m[0].length)
    )
    if (parsed)
      out.push({
        start: m.index,
        length: m[0].length,
        alt: parsed[1],
        src: parsed[2],
      })
  }
  return out
}

/** Offset in `original` (CRLF or LF) of offset `n` in its LF-normalized form */
function originalOffset(original: string, n: number): number {
  let seen = 0
  for (let i = 0; i < original.length; i++) {
    if (seen === n) return i
    if (original[i] !== "\r" || original[i + 1] !== "\n") seen++
  }
  return original.length
}

/**
 * The translated paragraph holding the image, or the nearest one before it
 * when the image stands alone; images, list and quote markers removed.
 */
function contextAt(
  markdown: string,
  blocksMasked: string,
  offset: number
): string {
  const masked = blocksMasked.split("\n")
  const lines = markdown.split("\n")
  const isBlank = (i: number) => !masked[i].trim()
  let line = 0
  for (let pos = 0; pos + masked[line].length < offset; line++)
    pos += masked[line].length + 1
  const text = (a: number, b: number) =>
    lines
      .slice(a, b + 1)
      .map((l) => l.replace(/^\s*(?:>\s*)*(?:(?:[-*+]|\d+[.)])\s+)?/, ""))
      .join(" ")
      .replace(IMAGE_RE, " ")
      .replace(/\{#[^}]*\}/g, "")
      .replace(/\s+/g, " ")
      .trim()
  let end = line
  for (let tries = 0; tries < 4 && end >= 0; tries++) {
    while (end >= 0 && isBlank(end)) end--
    if (end < 0) break
    let start = end
    while (start > 0 && !isBlank(start - 1)) start--
    let stop = end
    while (stop < lines.length - 1 && !isBlank(stop + 1)) stop++
    const found = text(start, stop)
    if (found) return found.slice(0, ALT_CONTEXT_CHARS)
    end = start - 1
  }
  return ""
}

const lf = (s: string) => s.replace(/\r\n/g, "\n")

/**
 * Locale images paired with English by src (in order per src, as the gate
 * pairs them) whose alt is byte-identical to English and reads as words.
 */
export function findAltCandidates(
  english: string,
  locale: string
): AltCandidate[] {
  const en = lf(english)
  const loc = lf(locale)
  const enAlts = new Map<string, string[]>()
  for (const { alt, src } of proseImages(en, maskBlocks(en)))
    enAlts.set(src, [...(enAlts.get(src) ?? []), alt])
  const localeMasked = maskBlocks(loc)
  const out: AltCandidate[] = []
  for (const img of proseImages(loc, localeMasked)) {
    const enAlt = enAlts.get(img.src)?.shift()
    if (enAlt === undefined || enAlt !== img.alt || !isProseAlt(enAlt)) continue
    const { prose, spans } = liftInlineCode(enAlt)
    const start = originalOffset(locale, img.start)
    out.push({
      image: locale.slice(
        start,
        originalOffset(locale, img.start + img.length)
      ),
      start,
      alt: enAlt,
      prose,
      spans,
      context: contextAt(loc, localeMasked, img.start),
    })
  }
  return out
}

/**
 * A pair's candidates and the exact prompt they are sent with. main.ts sends
 * it and estimate.ts prices it; null when nothing is left in English.
 */
export async function planAltBackfill(opts: {
  english: string
  locale: string
  targetLanguage: string
  glossary?: (english: string) => Promise<Map<string, string>>
}): Promise<{ candidates: AltCandidate[]; prompt: string } | null> {
  const candidates = findAltCandidates(opts.english, opts.locale)
  if (candidates.length === 0) return null
  const glossary =
    opts.glossary ??
    ((english: string) =>
      loadGlossary(english, "markdown", opts.targetLanguage, GLOSSARY_API_URL))
  const prompt = buildAltPrompt({
    alts: candidates.map((c) => ({ alt: c.prose, context: c.context })),
    languageName:
      i18nConfig.find((l) => l.code === opts.targetLanguage)?.name ??
      opts.targetLanguage,
    targetLanguage: opts.targetLanguage,
    glossaryTerms: await glossary(opts.english),
  })
  return { candidates, prompt }
}

/** key -> alt from the model's JSON reply, or null when it is not one */
export function parseAltReply(text: string): Record<string, string> | null {
  const body = text
    .trim()
    .replace(/^```(?:json)?\s*\n?/i, "")
    .replace(/\n?```\s*$/, "")
  let parsed: unknown
  try {
    parsed = JSON.parse(body)
  } catch {
    return null
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
    return null
  const out: Record<string, string> = Object.create(null)
  for (const [k, v] of Object.entries(parsed))
    if (typeof v === "string") out[k] = v
  return out
}

/**
 * Write each usable reply into its image. A reply that lost or invented inline
 * code, or kept a placeholder, leaves that image as it was and counts as
 * `broken`; `kept` counts replies that returned the English alt unchanged.
 * A missing, empty or unusable reply counts as none of the three. `only`
 * limits the pass to those candidate indices.
 */
export function applyAltReplies(
  locale: string,
  candidates: AltCandidate[],
  reply: Record<string, string>,
  only?: ReadonlySet<number>
): {
  content: string
  applied: number[]
  kept: number
  broken: number
} {
  let content = locale
  const applied: number[] = []
  let kept = 0
  let broken = 0
  for (let i = candidates.length - 1; i >= 0; i--) {
    if (only && !only.has(i)) continue
    const c = candidates[i]
    const raw = reply[`a${i}`]
    if (raw === undefined) continue
    const alt = restoreInlineCode(raw, c.spans)
    if (alt.trim() === c.alt.trim()) {
      kept++
      continue
    }
    const drift = inlineCodeDrift(c.alt, alt)
    if (
      /HTML-PLACEHOLDER-/i.test(alt) ||
      drift.missing.length ||
      drift.extra.length
    ) {
      broken++
      continue
    }
    const rebuilt = rebuildImage(c.image, alt)
    if (rebuilt === c.image) continue
    content =
      content.slice(0, c.start) +
      rebuilt +
      content.slice(c.start + c.image.length)
    applied.unshift(i)
  }
  return { content, applied, kept, broken }
}

export interface AltBackfillResult {
  /** The file to commit, or null when there is nothing to change */
  content: string | null
  tokens: { input: number; output: number }
  detail: string
}

/**
 * One pair end to end: plan, call, apply, gate. The pair fails, leaving its
 * file unchanged, on a prompt over the per-call ceiling, an unparsable reply,
 * a reply that changed nothing while missing, emptying or breaking an alt, or
 * a gate failure no subset of the alts clears. With at least one alt applied
 * it ships, naming the alts left in English for the next run; a reply that
 * kept every alt in English (names, product terms) is a skip.
 */
export async function backfillAlts(opts: {
  destPath: string
  english: string
  locale: string
  targetLanguage: string
  glossary?: (english: string) => Promise<Map<string, string>>
  call: (
    prompt: string
  ) => Promise<{ text: string; tokensUsed: { input: number; output: number } }>
}): Promise<AltBackfillResult> {
  const plan = await planAltBackfill(opts)
  if (!plan)
    return {
      content: null,
      tokens: { input: 0, output: 0 },
      detail: "no English alts",
    }
  const { candidates, prompt } = plan
  const n = candidates.length
  const fail = (why: string) =>
    new Error(`[alt-backfill] ${opts.destPath}: ${why}; file left unchanged`)
  const bytes = Buffer.byteLength(prompt, "utf-8")
  if (bytes > MAX_PROMPT_BYTES)
    throw fail(
      `prompt is ${bytes} bytes, over the ${MAX_PROMPT_BYTES}-byte ceiling`
    )
  const { text, tokensUsed } = await opts.call(prompt)

  const reply = parseAltReply(text)
  if (!reply) throw fail("unparsable reply")
  const first = applyAltReplies(opts.locale, candidates, reply)
  const { kept, broken } = first
  let { content, applied } = first
  const missing = n - kept - broken - applied.length
  if (applied.length === 0) {
    if (missing > 0 || broken > 0)
      throw fail(
        `no alt applied: ${missing}/${n} missing or empty, ${broken}/${n} broke inline code`
      )
    return {
      content: null,
      tokens: tokensUsed,
      detail: `no alt changed (${kept}/${n} kept in English)`,
    }
  }

  const gate = (output: string) =>
    runGates({
      destPath: opts.destPath,
      fileType: "markdown",
      english: opts.english,
      output,
      baseline: opts.locale,
      baselineEnglish: opts.english,
      mode: "incremental",
    })
  let result = await gate(content)
  const sent = applied.length
  if (!result.ok && sent > 1) {
    // Find the alts that pass on their own and ship those
    const good = new Set<number>()
    for (const i of applied) {
      const one = applyAltReplies(opts.locale, candidates, reply, new Set([i]))
      if ((await gate(one.content)).ok) good.add(i)
    }
    if (good.size > 0) {
      ;({ content, applied } = applyAltReplies(
        opts.locale,
        candidates,
        reply,
        good
      ))
      result = await gate(content)
    }
  }
  if (!result.ok) throw fail(`gate: ${result.failures.slice(0, 3).join("; ")}`)
  const notes = [
    [missing, "missing"],
    [broken, "broke inline code"],
    [sent - applied.length, "dropped by the gate"],
  ].flatMap(([count, what]) => (count ? [`${count} ${what}`] : []))
  return {
    content,
    tokens: tokensUsed,
    detail: `${applied.length}/${n} alts${notes.length ? ` (${notes.join(", ")})` : ""}`,
  }
}
