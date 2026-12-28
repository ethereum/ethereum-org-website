/**
 * Extract, restore, and process fenced code blocks in markdown.
 *
 * Used to reduce translation payload size: code blocks are replaced
 * with lightweight placeholders before sending to Gemini, then
 * restored afterward. Code comments can optionally be extracted
 * for separate translation.
 */

import { MAX_CHUNK_BYTES } from "../../constants"
import {
  DIRECTIVE_COMMENT_RE,
  FENCED_BLOCK_RE,
  fenceLanguage,
  FRONTMATTER_RE,
  IMAGE_RE,
  INLINE_CODE_RE,
  PROSE_FENCE_TAGS,
  rebuildImage,
} from "../shared-patterns"

import type { SectionReference } from "./incremental-translate"

/** A single extracted code block */
export interface CodeBlock {
  index: number
  language: string
  content: string
  /** Indentation prefix (spaces/tabs) of the original fence */
  indent: string
}

/** Result of extracting code blocks from markdown */
export interface ExtractionResult {
  /** Markdown with code blocks replaced by placeholders */
  prose: string
  /** Map of placeholder index -> original code block */
  blocks: CodeBlock[]
}

/** A single extracted comment from a code block */
export interface CodeComment {
  blockIndex: number
  line: number
  /** Last line of a multi-line comment (for collapsing placeholder lines) */
  endLine?: number
  type: "single" | "multi"
  text: string
}

const PLACEHOLDER_PREFIX = "<!-- CODE_BLOCK_"
const PLACEHOLDER_SUFFIX = " -->"

/** Any fence placeholder line a prose reply must keep exactly once. */
export const CODE_BLOCK_MARKER_RE = /<!-- CODE_BLOCK_\d+ -->/g

/** Code fence and kept-paragraph markers: each must come back exactly once */
export const BLOCK_MARKER_RE = /<!-- (?:CODE|KEEP)_BLOCK_\d+ -->/g

function makePlaceholder(index: number): string {
  return `${PLACEHOLDER_PREFIX}${index}${PLACEHOLDER_SUFFIX}`
}

/**
 * Extract all fenced code blocks from markdown, replacing each
 * with a numbered HTML comment placeholder.
 *
 * Handles both ``` and ~~~ fences, with or without language tags.
 * Preserves the fence's indentation level in the placeholder.
 */
export function extractCodeBlocks(markdown: string): ExtractionResult {
  const blocks: CodeBlock[] = []

  const prose = markdown.replace(
    FENCED_BLOCK_RE,
    (...args: (string | undefined)[]) => {
      // Non-empty: groups 1-4, Empty: groups 5-7
      const indent = args[1] ?? args[5] ?? ""
      const langTag = args[3] ?? args[7] ?? ""
      const content = args[4] ?? ""
      const ind = indent
      const lang = langTag.trim().toLowerCase()
      const index = blocks.length
      blocks.push({
        index,
        language: lang,
        content,
        indent: ind,
      })
      return `${ind}${makePlaceholder(index)}`
    }
  )

  return { prose, blocks }
}

/**
 * Restore code blocks from placeholders.
 * Rebuilds the original fences using the stored language tag.
 */
export function restoreCodeBlocks(prose: string, blocks: CodeBlock[]): string {
  let result = prose

  for (const block of blocks) {
    const placeholder = makePlaceholder(block.index)
    const fence = "```"
    const langTag = block.language ? block.language : ""
    // Opening fence gets indent from the prose context (placeholder was indented).
    // Closing fence needs explicit indent since it's on a new line in the replacement.
    const restored = `${fence}${langTag}\n${block.content}\n${block.indent}${fence}`
    // Function replacement: a string one would read `$&`, `$$`, "$`" and `$'`
    // in the code as replacement patterns and corrupt the fence.
    result = result.replace(placeholder, () => restored)
  }

  return result
}

/**
 * Extract only the fences whose bodies must never be translated, leaving
 * prose-tagged fences (```text and friends) inline for the model to work on.
 *
 * Block indices stay those of the original scan, so the numbering is stable
 * and unique even though the returned list is a subset.
 */
export function extractCodeFencesOnly(markdown: string): ExtractionResult {
  const { prose, blocks } = extractCodeBlocks(markdown)
  const proseBlocks = blocks.filter((b) =>
    PROSE_FENCE_TAGS.has(fenceLanguage(b.language))
  )
  if (proseBlocks.length === 0) return { prose, blocks }
  return {
    prose: restoreCodeBlocks(prose, proseBlocks),
    blocks: blocks.filter((b) => !proseBlocks.includes(b)),
  }
}

export const inlineCodeTag = (i: number) => `<HTML-PLACEHOLDER-CODE-${i} />`
const INLINE_CODE_TAG_RE = /<HTML-PLACEHOLDER-CODE-(\d+)\s*\/?>/g

/**
 * Swap each inline code span outside fences for a numbered placeholder, as the
 * full path's normalizer does, so the model can't translate or reword code.
 * `spans[i]` is what tag i stands for.
 */
export function liftInlineCode(markdown: string): {
  prose: string
  spans: string[]
} {
  const spans: string[] = []
  const prose = outsideFences(markdown, (text) =>
    text.replace(INLINE_CODE_RE, (span) => inlineCodeTag(spans.push(span) - 1))
  )
  return { prose, spans }
}

/** `markdown` with `lift` applied to the text between fences only. */
function outsideFences(
  markdown: string,
  lift: (text: string) => string
): string {
  let out = ""
  let last = 0
  FENCED_BLOCK_RE.lastIndex = 0
  for (const m of markdown.matchAll(FENCED_BLOCK_RE)) {
    out += lift(markdown.slice(last, m.index)) + m[0]
    last = m.index + m[0].length
  }
  return out + lift(markdown.slice(last))
}

const imageTag = (i: number, alt: string) =>
  alt.trim()
    ? `<HTML-PLACEHOLDER-IMAGE-${i}>${alt}</HTML-PLACEHOLDER-IMAGE-${i}>`
    : `<HTML-PLACEHOLDER-IMAGE-${i} />`
const IMAGE_TAG_RE =
  /<HTML-PLACEHOLDER-IMAGE-(\d+)>([\s\S]*?)<\/HTML-PLACEHOLDER-IMAGE-\1>|<HTML-PLACEHOLDER-IMAGE-(\d+)\s*\/>/g

/**
 * Swap each image outside fences for a numbered wrapper around its alt text,
 * as the full path's normalizer does: the model translates the alt and never
 * sees the src. `images[i]` is the markdown tag i stands for. Like inline
 * code, an image inside a prose fence (```md) stays raw on this path.
 */
export function liftImages(markdown: string): {
  prose: string
  images: string[]
} {
  const images: string[] = []
  const prose = outsideFences(markdown, (text) =>
    text.replace(IMAGE_RE, (image, alt: string) =>
      imageTag(images.push(image) - 1, alt)
    )
  )
  return { prose, images }
}

/** Rebuild lifted images around the reply's alt text; a tag the reply mangled stays for the checks to see. */
export function restoreImages(text: string, images: string[]): string {
  if (images.length === 0) return text
  return text.replace(IMAGE_TAG_RE, (tag, i, alt, bare) => {
    const original = images[Number(i ?? bare)]
    if (original === undefined) return tag
    return bare === undefined ? rebuildImage(original, alt) : original
  })
}

const imagesIn = (text: string) =>
  [...text.replace(INLINE_CODE_RE, "").matchAll(IMAGE_RE)].map((m) => ({
    alt: m[1],
    src: m[2],
  }))

/**
 * Images the restored reply has that English doesn't, or lacks, compared by
 * src as the gate does (dropped, repeated or invented), plus an alt English
 * gives that came back empty. A raw `![alt](src)` the model wrote with the
 * right src and an alt is fine. Details name tag indices, never the src, so a
 * re-send isn't invited to paste raw images.
 */
export function imageLoss(
  sent: string,
  reply: string,
  translated: string,
  images: string[]
): string[] {
  const enAlts = new Map<string, string[]>()
  for (const { alt, src } of imagesIn(sent))
    enAlts.set(src, [...(enAlts.get(src) ?? []), alt])
  const lifted = images.map((image) => imagesIn(image)[0]?.src)
  const used = new Set(
    [...reply.matchAll(IMAGE_TAG_RE)].map((m) => Number(m[1] ?? m[3]))
  )
  const named = (src: string, prefer: (i: number) => boolean) => {
    const i = lifted.findIndex((s, j) => s === src && prefer(j))
    const j = i < 0 ? lifted.indexOf(src) : i
    return j < 0 ? "an image" : `image ${j}`
  }
  const out: string[] = []
  for (const { alt, src } of imagesIn(translated)) {
    const en = enAlts.get(src)?.shift()
    if (en === undefined) {
      out.push(
        lifted.includes(src)
          ? `repeated ${named(src, (i) => used.has(i))}`
          : "an image that is not in the English"
      )
    } else if (en.trim() && !alt.trim()) {
      out.push(`empty alt for ${named(src, () => true)}`)
    }
  }
  for (const [src, alts] of enAlts) {
    const unused = lifted.flatMap((s, i) =>
      s === src && !used.has(i) ? [i] : []
    )
    alts.forEach((_, k) =>
      out.push(
        `missing ${unused[k] !== undefined ? `image ${unused[k]}` : named(src, () => true)}`
      )
    )
  }
  return out
}

/** Put lifted spans back; a tag the reply dropped stays lost for the checks to see. */
export function restoreInlineCode(text: string, spans: string[]): string {
  if (spans.length === 0) return text
  return text.replace(INLINE_CODE_TAG_RE, (tag, i) => spans[Number(i)] ?? tag)
}

/**
 * What the incremental path lifts out of a TRANSLATE section's prose: inline
 * code first, then images, so a span inside an alt is already a tag.
 */
export function liftSectionProse(markdown: string): {
  prose: string
  spans: string[]
  images: string[]
} {
  const code = liftInlineCode(markdown)
  const { prose, images } = liftImages(code.prose)
  return { prose, spans: code.spans, images }
}

/** Stands in a revise reference for what the TRANSLATE section does not carry; a reply that keeps it fails the residue check. */
export const REFERENCE_ONLY_TAG = "<HTML-PLACEHOLDER-REFERENCE-ONLY />"

/** Stands in a revise reference for an existing unit not fit to copy (still English, unproven order, lost numbers). */
export const TRANSLATE_ANEW_TAG = "<HTML-PLACEHOLDER-TRANSLATE-ANEW />"

/** A revise reference lifted as its section was; code and images the section lacks become REFERENCE_ONLY_TAG. */
export function liftReference(
  reference: SectionReference,
  sent: string,
  blocks: CodeBlock[],
  spans: string[],
  images: string[]
): SectionReference {
  const [en, loc] = [reference.english, reference.existing].map(
    extractCodeFencesOnly
  )
  const unused = [...blocks]
  // Locale fences pair with old English by order: translated comments keep them from matching by content
  const targets = en.blocks.map((b) => {
    const k = unused.findIndex(
      (s) => s.language === b.language && s.content === b.content
    )
    return k < 0 ? undefined : unused.splice(k, 1)[0].index
  })
  const srcs = images.map((image) => imagesIn(image)[0]?.src)
  const lift = ({ prose, blocks: own }: ExtractionResult) => {
    const target = new Map(
      own.map((b, k) => [
        b.index,
        own.length === en.blocks.length ? targets[k] : undefined,
      ])
    )
    const fenced = prose.replace(/<!-- CODE_BLOCK_(\d+) -->/g, (_, n) => {
      const t = target.get(Number(n))
      return t === undefined ? REFERENCE_ONLY_TAG : makePlaceholder(t)
    })
    const code = outsideFences(fenced, (text) =>
      text.replace(INLINE_CODE_RE, (span) => {
        const i = spans.indexOf(span)
        return i < 0 ? REFERENCE_ONLY_TAG : inlineCodeTag(i)
      })
    )
    const used = new Set<number>()
    return outsideFences(code, (text) =>
      text.replace(IMAGE_RE, (_, alt: string, src: string) => {
        const i = srcs.findIndex((s, k) => s === src && !used.has(k))
        if (i < 0) return REFERENCE_ONLY_TAG
        used.add(i)
        return imageTag(i, alt)
      })
    )
  }
  return liftReferenceLinks({ english: lift(en), existing: lift(loc) }, sent)
}

// Link targets, hrefs and bare URLs (ASCII, trailing punctuation left out): links are not lifted on the incremental path
const LINK_TARGET_RE =
  /(\]\(<?)([^)\s>]+)|(\bhref=["'])([^"']+)|()(https?:\/\/[^\s)"'<>\]\u0080-\uffff]*[^\s)"'<>\]\u0080-\uffff.,;:!?])/g

// Bare URLs left out: CJK text and trailing punctuation blur where they end
const MARKUP_TARGET_RE = /\]\(<?([^)\s>]+)|\bhref=["']([^"']+)/g

/** Link and href targets `reply` carries more often than `sent`: stale ones copied from a reference. */
export function extraLinkTargets(sent: string, reply: string): string[] {
  const targets = (text: string) =>
    [...text.matchAll(MARKUP_TARGET_RE)].map((m) => m[1] ?? m[2])
  const left = targets(sent)
  return targets(reply).filter((t) => {
    const k = left.indexOf(t)
    if (k !== -1) left.splice(k, 1)
    return k === -1
  })
}

const TAG_RE = /<\/?([A-Za-z][\w.-]*)(?=[\s/>])(?:[^<>"']|"[^"]*"|'[^']*')*>/g

/** A reference with elements and link targets the section lacks as REFERENCE_ONLY_TAG. */
export function liftReferenceLinks(
  reference: SectionReference,
  sent: string
): SectionReference {
  const have = new Set(
    [...sent.matchAll(LINK_TARGET_RE)].map((m) => m[2] ?? m[4] ?? m[6])
  )
  const tags = new Set([...sent.matchAll(TAG_RE)].map((m) => m[1]))
  // Placeholders are the section's own; span is the RTL direction wrapper
  const ownTag = (name: string) =>
    tags.has(name) || name === "span" || name.startsWith("HTML-PLACEHOLDER")
  const lift = (text: string) =>
    text
      .replace(TAG_RE, (whole, name: string) =>
        ownTag(name) ? whole : REFERENCE_ONLY_TAG
      )
      .replace(LINK_TARGET_RE, (whole, ...m: Array<string | undefined>) => {
        const target = m[1] ?? m[3] ?? m[5] ?? ""
        if (have.has(target)) return whole
        return (m[0] ?? m[2] ?? "") + REFERENCE_ONLY_TAG
      })
  return {
    english: lift(reference.english),
    existing: lift(reference.existing),
  }
}

/** Undo {@link liftSectionProse} on a reply: images, then inline code. */
export function restoreSectionProse(
  text: string,
  spans: string[] = [],
  images: string[] = []
): string {
  return restoreInlineCode(restoreImages(text, images), spans)
}

/**
 * Restore code blocks, refusing to proceed when the model dropped a
 * placeholder. Restoring a partial set would leave bare
 * `<!-- CODE_BLOCK_n -->` comments in the committed file and lose the fence
 * entirely, so a missing placeholder fails the task and is retried instead.
 */
export function restoreCodeBlocksStrict(
  prose: string,
  blocks: CodeBlock[],
  label: string
): string {
  // Count, don't just look: restoreCodeBlocks fills the FIRST match only, so a
  // duplicated placeholder would ship as a bare HTML comment.
  const wrong = blocks
    .map((b) => ({
      index: b.index,
      seen: prose.split(makePlaceholder(b.index)).length - 1,
    }))
    .filter((b) => b.seen !== 1)
  if (wrong.length > 0) {
    throw new Error(
      `${label}: dropped ${wrong.length} code block placeholder(s) ` +
        `(${wrong.map((b) => `CODE_BLOCK_${b.index}x${b.seen}`).join(", ")}) of ${blocks.length}`
    )
  }
  return restoreCodeBlocks(prose, blocks)
}

/** One comment found inside one lifted code block. */
export interface BlockComment {
  block: CodeBlock
  comment: CodeComment
}

/** Every non-blank comment in a set of lifted code blocks, in order. */
export function collectBlockComments(blocks: CodeBlock[]): BlockComment[] {
  const found: BlockComment[] = []
  for (const block of blocks) {
    for (const comment of extractComments(block.content, block.language)
      .comments) {
      if (comment.text.trim()) found.push({ block, comment })
    }
  }
  return found
}

/** `found` split into what `reuse` translates (keys `c<i>` over `found`) and the comments left for the model. */
export function reuseBlockComments(
  found: BlockComment[],
  reuse: ReadonlyMap<string, string>
): { reused: Record<string, string>; pending: BlockComment[] } {
  const reused: Record<string, string> = {}
  const pending: BlockComment[] = []
  found.forEach((f, i) => {
    const text = reuse.get(f.comment.text)
    if (text === undefined) pending.push(f)
    else reused[`c${i}`] = text
  })
  return { reused, pending }
}

/**
 * Write translated comments back into their blocks, in place.
 *
 * Each translation is applied within its comment's own line span rather than
 * by a whole-block replace, so a comment whose text also appears in the code
 * cannot be swapped at the wrong place. Keys are `c<i>` over `found`, matching
 * the comment prompt's payload.
 */
export function applyBlockComments(
  found: BlockComment[],
  translations: Record<string, string>
): void {
  found.forEach(({ block, comment }, i) => {
    const translated = translations[`c${i}`]
    // The map came from JSON.parse, so a non-string value is possible; writing
    // one in would put `123` or `null` in the comment.
    if (typeof translated !== "string") return
    if (!translated || translated === comment.text) return

    const lines = block.content.split("\n")
    const last = Math.min(comment.endLine ?? comment.line, lines.length - 1)
    // A `//` or `#` comment ends its line, so its text is the last copy there (`sign("Sign") // Sign`)
    const swap = (text: string) => {
      const at =
        comment.type === "single"
          ? text.lastIndexOf(comment.text)
          : text.indexOf(comment.text)
      return at < 0
        ? text
        : text.slice(0, at) + translated + text.slice(at + comment.text.length)
    }

    const hit = lines.findIndex(
      (line, ln) =>
        ln >= comment.line && ln <= last && line.includes(comment.text)
    )
    if (hit !== -1) {
      lines[hit] = swap(lines[hit])
    } else {
      // A multi-line comment's text spans lines, so no single line holds it
      // all. Rewrite the span only -- a whole-block replace could land on an
      // earlier copy of the same text.
      lines.splice(
        comment.line,
        last - comment.line + 1,
        ...swap(lines.slice(comment.line, last + 1).join("\n")).split("\n")
      )
    }
    block.content = lines.join("\n")
  })
}

// ---------------------------------------------------------------------------
// Comment extraction state machine
// ---------------------------------------------------------------------------

type CommentSyntax = "js" | "python" | "shell"

/** Map fence language tags to comment syntax family */
function getCommentSyntax(language: string): CommentSyntax {
  // Strip metadata after the language name (e.g., "sh copy", "solidity showLineNumbers")
  const lang = language.toLowerCase().split(/\s+/)[0]

  // JS/Solidity/TS family: // and /* */
  if (
    [
      "js",
      "javascript",
      "ts",
      "typescript",
      "jsx",
      "tsx",
      "solidity",
      "sol",
      "java",
      "c",
      "cpp",
      "c++",
      "cs",
      "csharp",
      "go",
      "rust",
      "rs",
      "swift",
      "kotlin",
    ].includes(lang)
  ) {
    return "js"
  }

  // Python/Vyper family: # and """ """
  if (["python", "py", "vyper", "ruby", "rb"].includes(lang)) {
    return "python"
  }

  // Shell family: # only
  if (
    ["bash", "sh", "shell", "zsh", "fish", "yaml", "yml", "toml"].includes(lang)
  ) {
    return "shell"
  }

  // Default to JS syntax (most common in ethereum.org docs)
  return "js"
}

/**
 * Extract comments from a code block using a state machine.
 *
 * Tracks string literals to avoid false positives (e.g., "https://..."
 * is not a comment, '#fff' is not a comment).
 *
 * Returns the code with comments replaced by empty lines (preserving
 * line count for reinsertion) and a list of extracted comments. Tool
 * directives (`DIRECTIVE_COMMENT_RE`) count as code: every comment
 * translation path and the fence-code gate start here.
 */
export function extractComments(
  code: string,
  language: string
): { strippedCode: string; comments: CodeComment[] } {
  const syntax = getCommentSyntax(language)
  const lines = code.split("\n")
  const comments: CodeComment[] = []
  const outputLines: string[] = []

  let inMultiLineComment = false
  let multiLineBuffer = ""
  let multiLineStart = -1
  let inString: string | null = null // tracks the opening delimiter

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]

    // If we're inside a multi-line comment, accumulate
    if (inMultiLineComment) {
      const endIndex =
        syntax === "js"
          ? line.indexOf("*/")
          : line.indexOf('"""') >= 0
            ? line.indexOf('"""')
            : line.indexOf("'''")

      if (endIndex >= 0) {
        const endLen = syntax === "js" ? 2 : 3
        multiLineBuffer += "\n" + line.substring(0, endIndex)
        const text = multiLineBuffer.trim()
        // A directive on any line keeps the whole block English; output lines
        // map 1:1 to input lines, so the span is restored in place
        if (
          text
            .split("\n")
            .some((l) => DIRECTIVE_COMMENT_RE.test(l.replace(/^\s*\*?/, "")))
        ) {
          outputLines.splice(
            multiLineStart,
            i - multiLineStart,
            ...lines.slice(multiLineStart, i)
          )
          outputLines.push(line)
        } else {
          comments.push({
            blockIndex: -1, // filled in by caller
            line: multiLineStart,
            endLine: i,
            type: "multi",
            text,
          })
          // Keep any code after the comment end
          outputLines.push(line.substring(endIndex + endLen).trim())
        }
        inMultiLineComment = false
        multiLineBuffer = ""
      } else {
        multiLineBuffer += "\n" + line
        outputLines.push("")
      }
      continue
    }

    // Scan character by character for comments (respecting strings)
    let result = ""
    let foundComment = false
    let j = 0

    while (j < line.length) {
      const ch = line[j]
      const next = j + 1 < line.length ? line[j + 1] : ""

      // String tracking
      if (inString) {
        result += ch
        if (ch === "\\" && next) {
          result += next
          j += 2
          continue
        }
        if (ch === inString) {
          inString = null
        }
        j++
        continue
      }

      // Check for string openers
      if (ch === '"' || ch === "'" || ch === "`") {
        // Python triple-quote check
        if (
          syntax === "python" &&
          (ch === '"' || ch === "'") &&
          line.substring(j, j + 3) === ch + ch + ch
        ) {
          // Multi-line docstring
          const closer = ch + ch + ch
          const endIdx = line.indexOf(closer, j + 3)
          if (endIdx >= 0) {
            // Single-line docstring
            const docContent = line.substring(j + 3, endIdx)
            comments.push({
              blockIndex: -1,
              line: i,
              type: "multi",
              text: docContent.trim(),
            })
            j = endIdx + 3
            continue
          } else {
            // Starts multi-line
            inMultiLineComment = true
            multiLineStart = i
            multiLineBuffer = line.substring(j + 3)
            outputLines.push(result)
            foundComment = true
            break
          }
        }
        inString = ch
        result += ch
        j++
        continue
      }

      // A single-line directive stays in the code, comment marker and all
      if (
        ((syntax === "js" && ch === "/" && next === "/") ||
          (syntax !== "js" && ch === "#")) &&
        DIRECTIVE_COMMENT_RE.test(line.substring(j + (ch === "#" ? 1 : 2)))
      ) {
        outputLines.push(result + line.substring(j))
        foundComment = true
        break
      }

      // JS-style single-line comment
      if (syntax === "js" && ch === "/" && next === "/") {
        const commentText = line.substring(j + 2).trim()
        if (commentText) {
          comments.push({
            blockIndex: -1,
            line: i,
            type: "single",
            text: commentText,
          })
        }
        foundComment = true
        outputLines.push(result)
        break
      }

      // JS-style multi-line comment
      if (syntax === "js" && ch === "/" && next === "*") {
        const endIdx = line.indexOf("*/", j + 2)
        if (endIdx >= 0) {
          // Inline multi-line comment
          const commentText = line.substring(j + 2, endIdx).trim()
          if (DIRECTIVE_COMMENT_RE.test(commentText)) {
            result += line.substring(j, endIdx + 2)
          } else if (commentText) {
            comments.push({
              blockIndex: -1,
              line: i,
              type: "multi",
              text: commentText,
            })
          }
          j = endIdx + 2
          continue
        } else {
          // Spans multiple lines
          inMultiLineComment = true
          multiLineStart = i
          multiLineBuffer = line.substring(j + 2)
          outputLines.push(result)
          foundComment = true
          break
        }
      }

      // Python/Shell single-line comment
      if ((syntax === "python" || syntax === "shell") && ch === "#") {
        const commentText = line.substring(j + 1).trim()
        if (commentText) {
          comments.push({
            blockIndex: -1,
            line: i,
            type: "single",
            text: commentText,
          })
        }
        foundComment = true
        outputLines.push(result)
        break
      }

      result += ch
      j++
    }

    // `result` is the line minus any inline `/* */` or one-line docstring it held
    if (!foundComment && !inMultiLineComment) {
      outputLines.push(result)
    }
  }

  return { strippedCode: outputLines.join("\n"), comments }
}

/**
 * Restore translated comments into code.
 *
 * For single-line comments, appends the translated text at the original
 * line position. For multi-line comments, replaces the content.
 */
export function restoreComments(
  code: string,
  comments: CodeComment[],
  syntax: CommentSyntax
): string {
  if (comments.length === 0) return code

  const lines = code.split("\n")

  // Process in reverse line order so insertions don't shift indices
  const sorted = [...comments].sort((a, b) => b.line - a.line)

  for (const comment of sorted) {
    if (comment.line >= lines.length) continue

    const prefix = syntax === "js" ? "// " : "# "
    const existing = lines[comment.line]

    if (comment.type === "single") {
      // Append comment to the existing line content
      const trimmed = existing.trimEnd()
      const indent = existing.match(/^(\s*)/)?.[1] || ""
      if (trimmed) {
        lines[comment.line] = `${trimmed} ${prefix}${comment.text}`
      } else {
        lines[comment.line] = `${indent}${prefix}${comment.text}`
      }
    } else {
      // Multi-line: wrap in block comment syntax
      const indent = existing.match(/^(\s*)/)?.[1] || ""
      if (syntax === "js") {
        lines[comment.line] = `${indent}/* ${comment.text} */`
      } else {
        lines[comment.line] = `${indent}# ${comment.text}`
      }
      // Collapse empty placeholder lines left by multi-line comment extraction.
      // Preserve the endLine if it has code after the comment close (e.g., "*/ doSomething()").
      if (comment.endLine != null && comment.endLine > comment.line) {
        const endContent = lines[comment.endLine]?.trim() || ""
        if (endContent) {
          // Keep endLine (has code after */), remove only the middle lines
          const removeCount = comment.endLine - comment.line - 1
          if (removeCount > 0) {
            lines.splice(comment.line + 1, removeCount)
          }
        } else {
          // endLine is empty too -- remove all placeholder lines
          lines.splice(comment.line + 1, comment.endLine - comment.line)
        }
      }
    }
  }

  return lines.join("\n")
}

// ---------------------------------------------------------------------------
// Prose chunking
// ---------------------------------------------------------------------------

/** Size threshold in characters. ~40KB leaves headroom under 65k output token limit */
export const PROSE_SIZE_THRESHOLD = 40_000

/**
 * Recursively chunk prose by heading boundaries.
 *
 * Splits at ## headings first, then ### if chunks are still too large,
 * then #### etc. Falls back to splitting at blank lines, then hard
 * truncation as a last resort.
 *
 * Each chunk includes the file's frontmatter (if any) and a heading
 * breadcrumb for translation context.
 */
export function chunkProse(
  prose: string,
  threshold: number = PROSE_SIZE_THRESHOLD
): string[] {
  if (prose.length <= threshold) return [prose]

  // Extract frontmatter if present
  let frontmatter = ""
  let body = prose
  const fmMatch = prose.match(FRONTMATTER_RE)
  if (fmMatch) {
    frontmatter = fmMatch[1]
    body = prose.slice(fmMatch[1].length)
  }

  const chunks = splitRecursive(body, threshold - frontmatter.length, 2)

  // Prepend frontmatter to the first chunk only
  if (frontmatter && chunks.length > 0) {
    chunks[0] = frontmatter + chunks[0]
  }

  return chunks
}

/**
 * Recursively split text at heading boundaries.
 * headingLevel starts at 2 (##) and increases to 6 (######).
 */
function splitRecursive(
  text: string,
  threshold: number,
  headingLevel: number
): string[] {
  if (text.length <= threshold) return [text]

  // Try splitting at current heading level
  if (headingLevel <= 6) {
    const headingPrefix = "#".repeat(headingLevel) + " "
    const sections = splitAtHeadings(text, headingPrefix)

    if (sections.length > 1) {
      // Recursively check each section
      const result: string[] = []
      for (const section of sections) {
        if (section.length <= threshold) {
          result.push(section)
        } else {
          // Try next heading level
          result.push(...splitRecursive(section, threshold, headingLevel + 1))
        }
      }
      return result
    }

    // Couldn't split at this level, try next
    return splitRecursive(text, threshold, headingLevel + 1)
  }

  // Exhausted heading levels -- split at blank lines
  const paragraphs = text.split(/\n\n+/)
  if (paragraphs.length > 1) {
    const result: string[] = []
    let current = ""
    for (const para of paragraphs) {
      if (current.length + para.length + 2 > threshold && current) {
        result.push(current)
        current = para
      } else {
        current = current ? current + "\n\n" + para : para
      }
    }
    if (current) result.push(current)
    return result
  }

  // Last resort: hard split
  const result: string[] = []
  for (let i = 0; i < text.length; i += threshold) {
    result.push(text.slice(i, i + threshold))
  }
  return result
}

/**
 * Split text at heading markers, keeping each heading with its content.
 */
function splitAtHeadings(text: string, headingPrefix: string): string[] {
  const escaped = headingPrefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  const re = new RegExp(`(?=^${escaped})`, "gm")
  const parts = text.split(re).filter((s) => s.trim())
  return parts
}

// ---------------------------------------------------------------------------
// Byte-size-aware markdown chunking (CONCURRENCY-SPEC.md Part 2B)
// ---------------------------------------------------------------------------

/**
 * Chunk markdown prose by byte size. Uses heading boundaries first,
 * then paragraph boundaries for oversized sections. Each chunk of a
 * split section includes the heading for context.
 *
 * Guarantees:
 * - At least 1 paragraph per chunk (even if it exceeds budget)
 * - Code fences are not split mid-fence
 * - Heading context preserved in each chunk of a split section
 */
export function chunkMarkdownProse(
  prose: string,
  maxBytes: number = MAX_CHUNK_BYTES
): string[] {
  if (Buffer.byteLength(prose, "utf-8") <= maxBytes) return [prose]

  // Extract frontmatter if present
  let frontmatter = ""
  let body = prose
  const fmMatch = prose.match(FRONTMATTER_RE)
  if (fmMatch) {
    frontmatter = fmMatch[1]
    body = prose.slice(fmMatch[1].length)
  }

  const fmBytes = Buffer.byteLength(frontmatter, "utf-8")
  const chunks = splitByByteSize(body, maxBytes - fmBytes, 2)

  // Prepend frontmatter to the first chunk only
  if (frontmatter && chunks.length > 0) {
    chunks[0] = frontmatter + chunks[0]
  }

  // Filter out empty chunks
  return chunks.filter((c) => c.trim().length > 0)
}

/**
 * Recursively split at heading boundaries, falling back to paragraphs.
 * Uses byte size instead of character count.
 */
function splitByByteSize(
  text: string,
  maxBytes: number,
  headingLevel: number
): string[] {
  if (Buffer.byteLength(text, "utf-8") <= maxBytes) return [text]

  // Try splitting at current heading level
  if (headingLevel <= 6) {
    const headingPrefix = "#".repeat(headingLevel) + " "
    const sections = splitAtHeadings(text, headingPrefix)

    if (sections.length > 1) {
      const result: string[] = []
      for (const section of sections) {
        if (Buffer.byteLength(section, "utf-8") <= maxBytes) {
          result.push(section)
        } else {
          result.push(...splitByByteSize(section, maxBytes, headingLevel + 1))
        }
      }
      return result
    }

    return splitByByteSize(text, maxBytes, headingLevel + 1)
  }

  // Exhausted heading levels -- split at paragraph boundaries
  // Ensure code fences stay intact by treating fenced blocks as atomic units
  const blocks = splitIntoBlocks(text)
  if (blocks.length > 1) {
    const result: string[] = []
    let current = ""
    // Extract heading from the first line if present (for context in each chunk)
    const headingMatch = text.match(/^(#{1,6}\s+[^\n]*\{#[^}]+\}[^\n]*)\n/)
    const headingContext = headingMatch ? headingMatch[1] : ""

    for (const block of blocks) {
      const candidateBytes = Buffer.byteLength(
        current ? current + "\n\n" + block : block,
        "utf-8"
      )
      if (candidateBytes > maxBytes && current) {
        result.push(current)
        // Prepend heading context to continuation chunks
        current = headingContext ? headingContext + "\n\n" + block : block
      } else {
        current = current ? current + "\n\n" + block : block
      }
    }
    if (current) result.push(current)
    return result
  }

  // Last resort: return as single chunk (minimum guarantee)
  return [text]
}

/**
 * Split text into blocks at blank lines, keeping code fences atomic.
 * A code fence (```...```) is never split across blocks.
 */
function splitIntoBlocks(text: string): string[] {
  const lines = text.split("\n")
  const blocks: string[] = []
  let current: string[] = []
  let inFence = false

  for (const line of lines) {
    if (line.startsWith("```")) {
      inFence = !inFence
      current.push(line)
      continue
    }

    if (inFence) {
      current.push(line)
      continue
    }

    if (line.trim() === "" && current.length > 0) {
      // Blank line outside fence: potential split point
      const lastNonEmpty = current[current.length - 1]?.trim()
      if (lastNonEmpty === "") {
        // Consecutive blank lines -- just add
        current.push(line)
      } else {
        // End of block
        blocks.push(current.join("\n"))
        current = []
      }
    } else {
      current.push(line)
    }
  }
  if (current.length > 0) {
    blocks.push(current.join("\n"))
  }
  return blocks
}

// Re-export getCommentSyntax for restoreComments callers
export { getCommentSyntax }
