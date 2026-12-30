/**
 * Shared regex patterns and heuristics for the i18n pipeline.
 *
 * Single source of truth for patterns used across:
 *   - content-normalizer.ts
 *   - code-block-extractor.ts
 *   - manifest-generator.ts
 *   - jsx-attributes/
 *
 * All regex constants use the _RE suffix by convention.
 */

// ---------------------------------------------------------------------------
// Fenced code blocks
// ---------------------------------------------------------------------------

/**
 * Matches ``` or ~~~ fenced code blocks with optional language tag.
 * Handles both non-empty content and empty blocks (just fences, no body).
 *
 * WARNING: This regex uses the /g flag. When used with String.replace()
 * this is safe (replace resets lastIndex). When used with RegExp.exec()
 * in a loop, reset lastIndex to 0 before each new input string.
 *
 * Capture groups (non-empty block):
 *   1: indent, 2: fence chars, 3: language tag, 4: content
 * Capture groups (empty block):
 *   5: indent, 6: fence chars, 7: language tag
 */
export const FENCED_BLOCK_RE =
  /^([ \t]*)(```|~~~)([^\n]*)\n([\s\S]*?)\n\1\2[ \t]*$|^([ \t]*)(```|~~~)([^\n]*)\n\5\6[ \t]*$/gm

/**
 * Fence language tags whose body is prose, not code -- the only fences whose
 * contents may be translated.
 *
 * An untagged fence (`""`) is deliberately absent. It used to be treated as
 * prose, which sent every untagged fence body to the model and is how German
 * words ended up inside a reproduced `clef` console transcript. Prose that
 * wants translating must say so with an explicit ```text tag. Matches
 * `intl-content-tree`'s `proseFenceTags` default.
 *
 * Lives here so the normalizer (which decides what to send) and
 * `verify-structure` (which checks what came back) cannot drift apart -- them
 * disagreeing is the bug this constant was extracted to prevent.
 */
export const PROSE_FENCE_TAGS: ReadonlySet<string> = new Set([
  "md",
  "markdown",
  "mdx",
  "text",
  "txt",
])

/**
 * Split a document into alternating prose and code segments.
 *
 * `split()` with a capturing group yields prose at even indices and code at
 * odd ones, which is why every call site reads `if (i % 2 === 1) continue`.
 *
 * The inline-code alternative excludes newlines deliberately. A CommonMark
 * code span never spans a line, but `` `[^`]+` `` happily does: because the
 * alternation matches leftmost, one stray backtick in prose pairs with the
 * first backtick of the next fence, and every line between them -- headings,
 * JSX tags, anchors -- is handed back as "code" and skipped. That is how the
 * empty-anchor fixer cleared 8 of the 11 anchors in `developers/docs/networks`
 * and left 3 for the gate to fail on, in all 24 locales.
 *
 * Shared rather than redeclared so a fix lands everywhere at once;
 * `tests/unit/intl-pipeline/prose-segments.spec.ts` keeps local copies from
 * creeping back in.
 */
export const CODE_SPLIT_RE = /(```[\s\S]*?```|~~~[\s\S]*?~~~|`[^`\n]+`)/g

/**
 * Like {@link CODE_SPLIT_RE}, but inline code counts as prose.
 *
 * For fixers that must reach inside a code span -- repairing the span itself,
 * or text the author wrapped in backticks for emphasis.
 */
export const FENCE_SPLIT_RE = /(```[\s\S]*?```|~~~[\s\S]*?~~~)/g

/**
 * Mark which lines of a markdown document sit outside fenced code.
 *
 * Fence state follows the fence CHARACTER, so a ``` line inside a ~~~ block
 * does not close it; a plain toggle gets that wrong. The fence delimiters
 * themselves are marked as code.
 *
 * Shared so that a gate and the fixer meant to satisfy it cannot disagree
 * about where code begins -- #19481 exists because they did.
 */
export function proseLineMask(lines: readonly string[]): boolean[] {
  let fence: string | null = null
  return lines.map((line) => {
    const f = line.match(/^\s*(`{3,}|~{3,})/)
    if (f) {
      if (!fence) fence = f[1][0]
      else if (line.trim().startsWith(fence)) fence = null
      return false
    }
    return fence === null
  })
}

/** Inline code span, bounded to one line -- see {@link CODE_SPLIT_RE}. */
export const INLINE_CODE_RE = /`[^`\n]+`/g

/** Any placeholder text, however mangled; none may reach shipped output. */
export const PLACEHOLDER_RESIDUE_RE = /HTML-PLACEHOLDER-[^\s>]*/gi

/**
 * Rewrite the prose runs of a single line, leaving inline code spans alone.
 *
 * `fn` sees each run between code spans, never the spans themselves, so a
 * documented literal such as `` `{#}` `` survives a fixer that strips the
 * same characters from prose.
 */
export function replaceOutsideInlineCode(
  line: string,
  fn: (prose: string) => string
): string {
  let out = ""
  let last = 0
  for (const m of line.matchAll(INLINE_CODE_RE)) {
    out += fn(line.slice(last, m.index)) + m[0]
    last = m.index + m[0].length
  }
  return out + fn(line.slice(last))
}

/**
 * Markdown image `![alt](src "title")`. Groups: 1 alt (backslash escapes
 * allowed, so `\]` does not end it), 2 src plus any title. Known limit: an
 * alt with unescaped nested brackets (`![Storage[6]](x.png)`) is not matched.
 */
export const IMAGE_RE = /!\[((?:\\[\s\S]|[^\\\]])*)\]\(([^)]+)\)/g

/** An HTML/JSX tag: 1 closing slash, 2 name, 3 self-closing slash */
const ALT_TAG_RE =
  /<(\/)?([A-Za-z][\w.-]*)(?:\s(?:[^<>"'{}]|"[^"]*"|'[^']*'|\{[^{}]*\})*?)?(\/)?>/g

/**
 * Escape what would end an image or break MDX in alt text: brackets, braces and
 * any `<` that does not start a self-closing tag, a placeholder or one half of
 * a balanced tag pair (so `a<b`, an unclosed `<br>` or `<https://x.org>` are
 * escaped while the RTL `<span dir="ltr">...</span>` passes). Inline code and
 * the inside of kept tags are left alone.
 */
function escapeAltText(alt: string): string {
  const keep: Array<[number, number]> = []
  for (const m of alt.matchAll(INLINE_CODE_RE))
    keep.push([m.index, m.index + m[0].length])
  const masked = alt.replace(INLINE_CODE_RE, (s) => "x".repeat(s.length))
  const open: Array<{ name: string; span: [number, number] }> = []
  for (const m of masked.matchAll(ALT_TAG_RE)) {
    const span: [number, number] = [m.index, m.index + m[0].length]
    if (m[3] || m[2].startsWith("HTML-PLACEHOLDER-")) keep.push(span)
    else if (!m[1]) open.push({ name: m[2], span })
    else {
      const i = open.map((o) => o.name).lastIndexOf(m[2])
      if (i >= 0) {
        keep.push(open[i].span, span)
        open.length = i
      }
    }
  }
  keep.sort((a, b) => a[0] - b[0])
  const escape = (text: string) =>
    text.replace(/(?<!\\)((?:\\\\)*)([[\]{}<])/g, "$1\\$2")
  let out = ""
  let last = 0
  for (const [start, end] of keep) {
    if (start < last) continue
    out += escape(alt.slice(last, start)) + alt.slice(start, end)
    last = end
  }
  return out + escape(alt.slice(last))
}

/**
 * `original` (one IMAGE_RE match) with its alt replaced by a translation, src
 * and title kept byte-for-byte. Newlines are collapsed, unsafe characters
 * escaped ({@link escapeAltText}) and a dangling trailing backslash dropped;
 * an empty reply keeps the English alt.
 */
export function rebuildImage(original: string, translatedAlt: string): string {
  const anchored = new RegExp(`^${IMAGE_RE.source}$`)
  const m = anchored.exec(original)
  if (!m || translatedAlt === m[1]) return original
  const alt = escapeAltText(translatedAlt.replace(/\s*\n\s*/g, " ")).replace(
    /(?<!\\)((?:\\\\)*)\\$/,
    "$1"
  )
  const rebuilt = `![${alt.trim() ? alt : m[1]}](${m[2]})`
  // A bracket hidden in a code span (or an odd backtick) defeats the escape.
  return anchored.test(rebuilt) ? rebuilt : original
}

/**
 * An alt that reads as English words, not a bare name or acronym: what the
 * `img-alt-untranslated` warning and the alt backfill expect to see translated.
 */
export const isProseAlt = (alt: string) =>
  /[A-Za-z]{3}/.test(alt) && alt.trim().split(/\s+/).length > 1

/** Inline code spans outside fenced blocks, backticks included, in order. */
export function inlineCodeSpans(text: string): string[] {
  FENCED_BLOCK_RE.lastIndex = 0
  const prose = text.replace(FENCED_BLOCK_RE, "")
  return prose.match(INLINE_CODE_RE) ?? []
}

/**
 * Inline code is copied, never translated: spans English has that the
 * translation lacks, and spans the translation has that English doesn't.
 */
export function inlineCodeDrift(
  english: string,
  translated: string
): { missing: string[]; extra: string[] } {
  const left = new Map<string, number>()
  for (const span of inlineCodeSpans(english))
    left.set(span, (left.get(span) ?? 0) + 1)
  const extra: string[] = []
  for (const span of inlineCodeSpans(translated)) {
    const n = left.get(span) ?? 0
    if (n) left.set(span, n - 1)
    else extra.push(span)
  }
  const missing = [...left].flatMap(([span, n]) => Array(n).fill(span))
  return { missing, extra }
}

/** Normalize a fence info string to its bare language tag. */
export function fenceLanguage(infoString: string): string {
  return infoString.trim().toLowerCase().split(/\s+/)[0] || ""
}

/** Comment text a compiler, linter or tool reads; never translated (known-patterns 114) */
const DIRECTIVE = [
  String.raw`SPDX-[A-Za-z]+(?:-[A-Za-z]+)*:`,
  String.raw`(?:solhint|solium|ethlint|slither|eslint|tslint|jshint)-(?:disable|enable)`,
  String.raw`\/\s*<(?:reference|amd-module)\b`,
  String.raw`yaml-language-server:`,
  String.raw`eslint-env\b`,
  String.raw`prettier-ignore`,
  String.raw`@ts-(?:ignore|expect-error|nocheck|check)\b`,
  String.raw`(?:istanbul|c8|v8)\s+ignore\b`,
  String.raw`forgefmt:`,
  String.raw`biome-ignore\b`,
  String.raw`deno-lint-ignore`,
  String.raw`cspell:`,
  String.raw`!\/`,
  String.raw`type:\s*ignore\b`,
  String.raw`(?:noqa|NOQA)\b`,
  String.raw`(?:pylint|pyright|mypy|isort):`,
  String.raw`fmt:\s*(?:off|on|skip)\b`,
  String.raw`shellcheck\s+(?:disable|enable|source|shell)=`,
  String.raw`pragma(?:\s+version\b|:)`,
  String.raw`@version\b`,
  String.raw`(?:nolint|NOLINT)\b`,
  String.raw`go:(?:build|generate|embed)\b`,
  String.raw`\+build\b`,
  String.raw`-\*-.*-\*-`,
].join("|")

/** Comment text (after its `//`, `#` or `/*`) that is a tool directive. */
export const DIRECTIVE_COMMENT_RE = new RegExp(String.raw`^\s*(?:${DIRECTIVE})`)

const directiveLine = (marker: string) =>
  new RegExp(String.raw`^(.*?(?:${marker}))\s*(?:${DIRECTIVE})`)

/**
 * A directive comment within a code line, by comment syntax (`//` and `/*`
 * for the JS family, `#` for Python and shell); group 1 ends at the marker.
 */
export const DIRECTIVE_LINE_RE = {
  js: directiveLine(String.raw`\/\/|\/\*`),
  hash: directiveLine("#"),
} as const

// ---------------------------------------------------------------------------
// JSX/HTML attributes
// ---------------------------------------------------------------------------

/**
 * Opening and closing tag of an extracted `<Tag ...>children</Tag>`. The closer
 * is the element's own trailing tag, never the first one among its children.
 */
export function wrapperTags(
  original: string
): { open: string; close: string } | null {
  const open = original.match(/^<[A-Za-z][\w.-]*(?:\s[^>]*)?>/)
  const close = original.match(/<\/[A-Za-z][\w.-]*>(?=\s*$)/)
  return open && close ? { open: open[0], close: close[0] } : null
}

/**
 * Matches JSX/HTML-style attributes with quoted values.
 * Handles both double and single quotes, with escape sequences.
 *
 * Capture groups:
 *   1: attribute name, 2: double-quoted value, 3: single-quoted value
 */
export const ATTRIBUTE_RE =
  /\b([a-zA-Z][\w-]*)\s*=\s*(?:"([^"\\]*(?:\\.[^"\\]*)*)"|'([^'\\]*(?:\\.[^'\\]*)*)')/g

/**
 * Attributes that contain human-readable text requiring translation.
 * Used by both the JSX attribute translator and the content normalizer.
 */
export const TRANSLATABLE_ATTRIBUTES = [
  "title",
  "description",
  "alt",
  "label",
  "aria-label",
  "placeholder",
  "ctaLabel",
  "name",
  "caption",
  "contentPreview",
  "location",
  // Frontmatter-only fields. Rendered to readers, so the LLM translates them;
  // `topic` and other taxonomy slugs stay inert.
  "metaTitle",
  "breadcrumb",
  "summary",
  "summaryPoints",
  "tags",
] as const

export type TranslatableAttribute = (typeof TRANSLATABLE_ATTRIBUTES)[number]

// ---------------------------------------------------------------------------
// Translatable value heuristic
// ---------------------------------------------------------------------------

/**
 * Check if a string value looks like human-readable text that should
 * be translated, as opposed to a URL, path, variable, or identifier.
 *
 * Used for filtering JSX attribute values before sending to Gemini.
 */
export function isTranslatableValue(value: string): boolean {
  if (!value || value.length < 3) return false
  // Any URI scheme (http, https, ftp, mailto, data, javascript, etc.)
  if (/^[a-zA-Z][\w+.-]*:/.test(value)) return false
  // Absolute or relative paths
  if (/^[/.]/.test(value)) return false
  // Path-like values with slashes but no spaces (e.g., "images/foo")
  if (/\//.test(value) && !/\s/.test(value)) return false
  // File extensions
  if (/\.(png|jpg|svg|gif|json|md|webp|css|js|ts)$/i.test(value)) return false
  // JSX expressions / template variables
  if (/^\{.*\}$/.test(value)) return false
  // Single-word identifiers (camelCase, kebab-case, PascalCase)
  if (/^[a-zA-Z][a-zA-Z0-9-]*$/.test(value) && !value.includes(" "))
    return false
  // Numeric-only values
  if (/^[\d.,\s%$]+$/.test(value)) return false
  return true
}

// ---------------------------------------------------------------------------
// Frontmatter
// ---------------------------------------------------------------------------

/**
 * Matches YAML frontmatter at the start of a markdown file.
 * Capture group 1 is the entire frontmatter block including delimiters.
 */
export const FRONTMATTER_RE = /^(---\n[\s\S]*?\n---\n)/
