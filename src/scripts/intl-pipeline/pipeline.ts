/**
 * Incremental Translation Pipeline
 *
 * Given an English content change (A -> B), updates locale translations with
 * minimum LLM usage. Changes that don't affect translatable prose are
 * propagated deterministically. Only actual prose changes go to the LLM.
 *
 * Uses intl-content-tree for Merkle-tree-based change detection.
 */

import {
  type ChangeSet,
  type ContentTreeConfig,
  diff,
  type DiffResult,
  extractChanges,
  getNodeByPath,
  LABEL_NODE_ID,
  parseJson,
  parseMarkdown,
  type TreeNode,
  walk,
} from "intl-content-tree"

import { TRANSLATE_ANEW_TAG } from "./lib/llm/code-block-extractor"
import {
  applyFrontmatterChange,
  FRONTMATTER_PREFIX,
  frontmatterFieldText,
  frontmatterKey,
  isWholeField,
  parseFrontmatterDoc,
  serializeFrontmatter,
  setFrontmatterFieldText,
} from "./lib/llm/frontmatter"
import type { SectionReference } from "./lib/llm/incremental-translate"
import {
  fenceLanguage,
  INLINE_CODE_RE,
  PROSE_FENCE_TAGS,
  TRANSLATABLE_ATTRIBUTES,
} from "./lib/shared-patterns"
import { fenceCode } from "./lib/verify-structure"

/** Pseudo-section id for prose between the frontmatter and the first heading */
export const PREAMBLE_ID = "_preamble"

const TRANSLATABLE_KEYS = new Set<string>(TRANSLATABLE_ATTRIBUTES)

/** `frontmatter:<key>` (or a path under it) whose key the LLM translates */
function isTranslatableFrontmatter(id: string): boolean {
  return (
    id.startsWith(FRONTMATTER_PREFIX) &&
    TRANSLATABLE_KEYS.has(frontmatterKey(id))
  )
}

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

export const PIPELINE_CONFIG: Partial<ContentTreeConfig> = {
  depth: "element",
  translatableAttributes: [...TRANSLATABLE_ATTRIBUTES],
}

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type LlmTranslator = (
  sectionId: string,
  englishContent: string
) => string

// ---------------------------------------------------------------------------
// Text helpers (fence-aware)
// ---------------------------------------------------------------------------

export function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

/**
 * Where the section starting at `startFrom` ends: the next heading with an
 * anchor. A heading without one (`##### Geth`) stays inside the section, as it
 * does in the content tree and in the planner's `extractSections`, which sends
 * it to the model as part of this section's body. English anchors every h1-h4,
 * so an unanchored h1-h4 is a locale heading that lost its anchor: it still ends
 * the section rather than be replaced along with it.
 */
const startsSection = (line: string) =>
  /^#{1,4}\s/.test(line) || /^#{5,6}\s.*\{#[^}]+\}\s*$/.test(line)

function findNextHeading(text: string, startFrom: number): number {
  let inFence = false
  const lines = text.slice(startFrom).split("\n")
  let pos = startFrom
  for (let i = 0; i < lines.length; i++) {
    if (i === 0) {
      pos += lines[i].length + 1
      continue
    }
    const line = lines[i]
    if (line.startsWith("```")) {
      inFence = !inFence
    }
    if (!inFence && startsSection(line)) {
      return pos
    }
    pos += line.length + 1
  }
  return text.length
}

export function findSection(
  text: string,
  sectionId: string
): { start: number; end: number; headingLine: string } | null {
  const pattern = new RegExp(
    `(^#{1,6}\\s+[^\\n]*\\{#${escapeRegex(sectionId)}\\}[^\\n]*)`,
    "m"
  )
  const match = text.match(pattern)
  if (!match || match.index === undefined) return null
  const lineStart = text.lastIndexOf("\n", match.index) + 1
  const afterHeading = match.index + match[0].length
  const end = findNextHeading(text, afterHeading)
  return { start: lineStart, end, headingLine: match[0] }
}

export function getSectionOrder(text: string): string[] {
  const ids: string[] = []
  let inFence = false
  for (const line of text.split("\n")) {
    if (line.startsWith("```")) inFence = !inFence
    if (inFence) continue
    const m = line.match(/^#{2,6}\s+[^\n]*\{#([^}]+)\}/)
    if (m) ids.push(m[1])
  }
  return ids
}

interface HeadingInfo {
  level: number
  id: string | null
  lineIdx: number
}

/** All heading lines outside code fences, in document order. */
function scanHeadings(text: string): HeadingInfo[] {
  const out: HeadingInfo[] = []
  let inFence = false
  const lines = text.split("\n")
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith("```")) {
      inFence = !inFence
      continue
    }
    if (inFence) continue
    const m = lines[i].match(/^(#{1,6})\s+(.*)$/)
    if (!m) continue
    out.push({
      level: m[1].length,
      id: m[2].match(/\{#([^}]+)\}/)?.[1] ?? null,
      lineIdx: i,
    })
  }
  return out
}

function anchorSet(text: string): Set<string> {
  const ids = new Set<string>()
  for (const h of scanHeadings(text)) if (h.id) ids.add(h.id)
  return ids
}

/**
 * Nearest enclosing heading section for a tree path. Element segments carry a
 * colon (`link:0`, `component:8`, `frontmatter:image`); section segments don't.
 */
function containingSectionId(path: string): string | null {
  const segments = path.split("/").filter((s) => !s.includes(":"))
  return segments.length ? segments[segments.length - 1] : null
}

/**
 * Run a text transform over one section of the locale file instead of the whole
 * document, so a changed value can't rewrite identical values elsewhere. Falls
 * back to document scope when the section can't be located (root-level content,
 * or an anchor that has drifted out of the locale).
 */
function applyInSection(
  text: string,
  sectionId: string | null,
  transform: (scope: string) => string
): string {
  if (sectionId) {
    const sec = findSection(text, sectionId)
    if (sec) {
      return (
        text.slice(0, sec.start) +
        transform(text.slice(sec.start, sec.end)) +
        text.slice(sec.end)
      )
    }
  }
  return transform(text)
}

/** Drop lines [start, end) and collapse the blank run left at the seam. */
function spliceLines(lines: string[], start: number, end: number): string[] {
  const out = [...lines.slice(0, start), ...lines.slice(end)]
  while (
    start > 0 &&
    out[start - 1]?.trim() === "" &&
    out[start]?.trim() === ""
  ) {
    out.splice(start, 1)
  }
  return out
}

/** Drop text [start, end) and collapse the blank run left at the seam. */
function spliceRange(text: string, start: number, end: number): string {
  const before = text.slice(0, start)
  let after = text.slice(end)
  if (/\n\s*\n$/.test(before)) after = after.replace(/^\s*\n+/, "")
  return before + after
}

/**
 * Remove a locale section whose English counterpart was deleted. Stops at any
 * heading whose anchor still exists in English, so a surviving subsection is
 * never collateral damage.
 */
function removeLocaleSection(
  text: string,
  sectionId: string,
  keepAnchors: Set<string>
): string {
  const headings = scanHeadings(text)
  const idx = headings.findIndex((h) => h.id === sectionId)
  if (idx === -1) return text
  const lines = text.split("\n")
  const start = headings[idx].lineIdx
  let end = lines.length
  for (let i = idx + 1; i < headings.length; i++) {
    const h = headings[i]
    if (h.level <= headings[idx].level || (h.id && keepAnchors.has(h.id))) {
      end = h.lineIdx
      break
    }
  }
  return spliceLines(lines, start, end).join("\n")
}

/**
 * Remove a JSX component the English side deleted. Matched by tag name plus its
 * inert attribute values, never by position -- SOV locales reorder elements.
 */
function removeLocaleComponent(
  text: string,
  node: TreeNode,
  sectionId: string | null
): string {
  const tag = node.meta?.tagName
  if (!tag) return text
  // Inert values only: a translated `title` never matches the English one
  const attrValues = node.children
    .filter(
      (c) =>
        c.elementType === "component-attribute" &&
        c.contentType === "inert" &&
        c.value
    )
    .map((c) => c.value as string)

  return applyInSection(text, sectionId, (scope) => {
    const openTagPattern = new RegExp(
      `<${escapeRegex(tag)}(?=[\\s/>])([^>]*?)(/)?>`,
      "g"
    )
    let match: RegExpExecArray | null
    while ((match = openTagPattern.exec(scope)) !== null) {
      if (!attrValues.every((v) => match![1].includes(v))) continue
      let end: number
      if (match[2] === "/") {
        end = match.index + match[0].length
      } else {
        const closeIdx = scope.indexOf(`</${tag}>`, match.index)
        if (closeIdx === -1) continue
        end = closeIdx + tag.length + 3
      }
      return spliceRange(scope, match.index, end)
    }
    return scope
  })
}

/** Tag name plus sorted attribute values -- a component's identity, order-free. */
function componentIdentity(node: TreeNode): string {
  const attrs = node.children
    .filter((c) => c.elementType === "component-attribute" && c.value)
    .map((c) => `${c.meta?.name ?? ""}=${c.value}`)
    .sort()
  return `${node.meta?.tagName ?? ""}|${attrs.join(",")}`
}

function countComponents(tree: TreeNode, identity: string): number {
  let n = 0
  for (const node of walk(tree)) {
    if (
      node.elementType === "component" &&
      componentIdentity(node) === identity
    )
      n++
  }
  return n
}

/** Force `{#sectionId}` onto a heading line, replacing any other anchor. */
function withAnchor(headingLine: string, sectionId: string): string {
  const trimmed = headingLine.trimEnd()
  if (trimmed.includes(`{#${sectionId}}`)) return trimmed
  return `${trimmed.replace(/\s*\{#[^}]*\}\s*$/, "")} {#${sectionId}}`
}

/**
 * Join a heading line with an LLM section translation.
 *
 * The prompt sends the heading as an attribute and asks only for body content
 * back, so the heading must be supplied here rather than trusted to appear in
 * the model output. A model that echoes one anyway wins (it is the fresher
 * label), with its anchor forced back to the expected ID. A deeper heading
 * opening the body is not an echo but a subsection without an anchor
 * (`##### _update` under `#### Internal Update Functions`).
 */
function assembleSection(
  headingLine: string,
  translated: string,
  sectionId: string
): string {
  const body = translated.replace(/^\s+/, "").trimEnd()
  const firstBreak = body.indexOf("\n")
  const firstLine = firstBreak === -1 ? body : body.slice(0, firstBreak)
  const level = (line: string) => line.match(/^#*/)?.[0].length ?? 0
  if (
    /^#{1,6}\s/.test(firstLine) &&
    (level(firstLine) <= level(headingLine) ||
      firstLine.includes(`{#${sectionId}}`))
  ) {
    const rest =
      firstBreak === -1 ? "" : body.slice(firstBreak + 1).replace(/^\n+/, "")
    const heading = withAnchor(firstLine, sectionId)
    return rest ? `${heading}\n\n${rest}` : heading
  }
  return body ? `${headingLine}\n\n${body}` : headingLine
}

/** Replace a located section with `content`, keeping a blank line before the next heading. */
function spliceSection(
  text: string,
  section: { start: number; end: number },
  content: string
): string {
  const separator = section.end < text.length ? "\n\n" : "\n"
  return (
    text.slice(0, section.start) + content + separator + text.slice(section.end)
  )
}

// ---------------------------------------------------------------------------
// Structural invariants
// ---------------------------------------------------------------------------

export interface StructuralRegression {
  kind:
    | "anchor"
    | "heading-count"
    | "href"
    | "code-fence"
    | "code-span"
    | "section-order"
  detail: string
}

function stripFences(text: string): string {
  return text.replace(/```[\s\S]*?```/g, "")
}

/** MDN serves one article per locale; any locale's copy is the same link. */
const MDN_LOCALE_RE =
  /^(https?:\/\/developer\.mozilla\.org\/)[a-z]{2}(?:-[A-Za-z]{2,4})?\//

function hrefList(text: string): string[] {
  const body = stripFences(text)
  return [
    ...[...body.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]),
    ...[...body.matchAll(/href="([^"]+)"/g)].map((m) => m[1]),
  ].map((href) => href.replace(MDN_LOCALE_RE, "$1en-US/"))
}

/** Inline code spans outside fenced code and outside `skip` sections, counted. */
function codeSpans(text: string, skip: Set<string>): Map<string, number> {
  const counts = new Map<string, number>()
  let section: string | null = PREAMBLE_ID
  let inFence = false
  for (const line of text.split("\n")) {
    if (line.trimStart().startsWith("```")) inFence = !inFence
    if (inFence) continue
    if (startsSection(line))
      section = line.match(/\{#([^}]+)\}\s*$/)?.[1] ?? null
    if (section !== null && skip.has(section)) continue
    for (const [span] of line.matchAll(INLINE_CODE_RE))
      counts.set(span, (counts.get(span) ?? 0) + 1)
  }
  return counts
}

/** Multiset difference: items in `actual` that `expected` does not account for. */
function surplus(expected: string[], actual: string[]): string[] {
  const budget = new Map<string, number>()
  for (const x of expected) budget.set(x, (budget.get(x) ?? 0) + 1)
  const out: string[] = []
  for (const x of actual) {
    const left = budget.get(x) ?? 0
    if (left === 0) out.push(x)
    else budget.set(x, left - 1)
  }
  return out
}

interface StructuralDelta {
  missingAnchors: string[]
  extraAnchors: string[]
  headingDelta: number
  missingHrefs: string[]
  extraHrefs: string[]
  missingFences: string[]
  extraFences: string[]
  outOfOrder: boolean
}

function structuralDelta(english: string, locale: string): StructuralDelta {
  const enAnchors = [...anchorSet(english)]
  const locAnchors = [...anchorSet(locale)]
  const enHrefs = hrefList(english)
  const locHrefs = hrefList(locale)
  const enFences = fenceCode(english)
  const locFences = fenceCode(locale)
  // The anchors both share, in each text's order: the merge reorders h2
  // sections only, so a subsection English moved stays where it was
  const enIds = scanHeadings(english).flatMap((h) => (h.id ? [h.id] : []))
  const locIds = scanHeadings(locale).flatMap((h) => (h.id ? [h.id] : []))
  const shared = (xs: string[], ys: string[]) =>
    xs.filter((x) => ys.includes(x))
  return {
    missingAnchors: surplus(locAnchors, enAnchors),
    extraAnchors: surplus(enAnchors, locAnchors),
    headingDelta: scanHeadings(english).length - scanHeadings(locale).length,
    missingHrefs: surplus(locHrefs, enHrefs),
    extraHrefs: surplus(enHrefs, locHrefs),
    missingFences: surplus(locFences, enFences),
    extraFences: surplus(enFences, locFences),
    outOfOrder: shared(enIds, locIds).join() !== shared(locIds, enIds).join(),
  }
}

/** `fenceCode` entries are the language tag, then the code. */
const describeFence = (fence: string) => {
  const [tag, first = ""] = fence.split("\n")
  return `\`${tag || "untagged"}\` fence \`${first.trim().slice(0, 60)}\``
}

/**
 * Structure the incremental merge lost or duplicated relative to English.
 *
 * Reported against the pre-run baseline, not against English outright: locale
 * files legitimately trail English (roughly 7% of them differ on anchors before
 * any run), so only regressions this run introduced are actionable. A non-empty
 * result means the merged output should be discarded in favour of a full
 * translation of that file.
 */
export function findStructuralRegressions(
  englishA: string,
  localeA: string,
  englishB: string,
  localeB: string,
  format: "markdown" | "json" = "markdown"
): StructuralRegression[] {
  if (format !== "markdown") return []

  const before = structuralDelta(englishA, localeA)
  const after = structuralDelta(englishB, localeB)
  const out: StructuralRegression[] = []

  for (const id of surplus(before.missingAnchors, after.missingAnchors)) {
    out.push({ kind: "anchor", detail: `{#${id}} dropped from locale` })
  }
  for (const id of surplus(before.extraAnchors, after.extraAnchors)) {
    out.push({ kind: "anchor", detail: `{#${id}} not in English` })
  }
  if (Math.abs(after.headingDelta) > Math.abs(before.headingDelta)) {
    out.push({
      kind: "heading-count",
      detail: `heading count off by ${after.headingDelta} (was ${before.headingDelta})`,
    })
  }
  for (const href of surplus(before.missingHrefs, after.missingHrefs)) {
    out.push({ kind: "href", detail: `${href} dropped from locale` })
  }
  for (const href of surplus(before.extraHrefs, after.extraHrefs)) {
    out.push({ kind: "href", detail: `stale ${href} left in locale` })
  }
  // Blind spot of the old-English baseline: a link or code span new to English
  // that the locale already had, left with more copies than English and the locale had
  const hrefCounts = (text: string) => {
    const counts = new Map<string, number>()
    for (const href of hrefList(text))
      counts.set(href, (counts.get(href) ?? 0) + 1)
    return counts
  }
  const noSkip = new Set<string>()
  for (const [kind, tally] of [
    ["href", hrefCounts],
    ["code-span", (text: string) => codeSpans(text, noSkip)],
  ] as const) {
    const [cEnA, cEnB, cLocA, cLocB] = [
      englishA,
      englishB,
      localeA,
      localeB,
    ].map(tally)
    for (const [item, n] of cLocB) {
      const [enA, enB, locA] = [cEnA, cEnB, cLocA].map(
        (counts) => counts.get(item) ?? 0
      )
      if (enA === 0 && enB > 0 && locA > 0 && n > enB && n > locA) {
        out.push({ kind, detail: `${item} duplicated in locale` })
      }
    }
  }
  for (const fence of surplus(before.missingFences, after.missingFences)) {
    out.push({
      kind: "code-fence",
      detail: `${describeFence(fence)} missing from locale`,
    })
  }
  for (const fence of surplus(before.extraFences, after.extraFences)) {
    out.push({
      kind: "code-fence",
      detail: `stale ${describeFence(fence)} left in locale`,
    })
  }
  // A section sent to the model replaces the locale's copy of it; a locale
  // without that section keeps nothing of the change
  const placed = anchorSet(localeB)
  const retranslated = new Set<string>()
  for (const id of getLlmSectionIds(englishA, englishB, "markdown")) {
    if (id === PREAMBLE_ID || placed.has(id)) retranslated.add(id)
    else if (anchorSet(englishB).has(id)) {
      out.push({ kind: "anchor", detail: `{#${id}} changed but not in locale` })
    }
  }
  // An inline code span English changed has to change in the locale as often
  // outside the retranslated sections: a substitution finds nothing to rewrite
  // when the locale words the span differently, and no other check compares
  // inline code
  const [spansA, spansLocA, spansB, spansLocB] = [
    englishA,
    localeA,
    englishB,
    localeB,
  ].map((text) => codeSpans(text, retranslated))
  for (const span of new Set([...spansA.keys(), ...spansB.keys()])) {
    const english = (spansB.get(span) ?? 0) - (spansA.get(span) ?? 0)
    const locale = (spansLocB.get(span) ?? 0) - (spansLocA.get(span) ?? 0)
    if (english !== 0 && locale !== english) {
      out.push({
        kind: "code-span",
        detail: `${span} not updated in locale`,
      })
    }
  }
  if (after.outOfOrder && !before.outOfOrder) {
    out.push({ kind: "section-order", detail: "sections out of English order" })
  }
  return out
}

/**
 * Character range of the preamble: prose after the frontmatter (or file start)
 * and before the first heading. `end` equals `start` when there is none.
 */
function preambleRange(text: string): { start: number; end: number } {
  const lines = text.split("\n")
  let startLine = 0
  if (lines[0]?.trim() === "---") {
    const close = lines.findIndex((l, i) => i > 0 && l.trim() === "---")
    startLine = close === -1 ? 0 : close + 1
  }
  const firstHeading = scanHeadings(text).find((h) => h.lineIdx >= startLine)
  const endLine = firstHeading ? firstHeading.lineIdx : lines.length
  const offset = (line: number) =>
    lines.slice(0, line).reduce((n, l) => n + l.length + 1, 0)
  return { start: offset(startLine), end: offset(endLine) }
}

/** Replace (or insert) the preamble, keeping one blank line on each side. */
function replacePreamble(text: string, body: string): string {
  const { start, end } = preambleRange(text)
  const trimmed = body.trim()
  const replacement = trimmed ? `\n${trimmed}\n\n` : "\n"
  return text.slice(0, start) + replacement + text.slice(end)
}

// ---------------------------------------------------------------------------
// JSON Pipeline
// ---------------------------------------------------------------------------

// A link target, href value or bare URL; trailing sentence punctuation is not part of a bare one
const URL_TOKEN_RE =
  /\]\(([^)\s]+)|\bhref=(?:"([^"]+)"|'([^']+)')|(https?:\/\/[^\s<>"'\])]*[^\s<>"'\]).,;:!?])/g

function urlTokens(text: string): Array<{ url: string; at: number }> {
  return [...text.matchAll(URL_TOKEN_RE)].map((m) => {
    const url = m[1] ?? m[2] ?? m[3] ?? m[4]
    return { url, at: m.index + m[0].indexOf(url) }
  })
}

/**
 * The locale unit with English's URL change applied, when English A -> B
 * changed nothing but URLs and each changed URL occurs exactly once in A and
 * in the locale; otherwise null, and the unit goes to the model.
 */
export function substituteUrls(
  englishA: string,
  englishB: string,
  locale: string
): string | null {
  const [ta, tb, tl] = [englishA, englishB, locale].map(urlTokens)
  if (ta.length !== tb.length) return null
  const skeleton = (text: string, tokens: typeof ta) =>
    tokens.reduceRight(
      (s, t) => s.slice(0, t.at) + "\0" + s.slice(t.at + t.url.length),
      text
    )
  if (skeleton(englishA, ta) !== skeleton(englishB, tb)) return null
  const count = (tokens: typeof ta, url: string) =>
    tokens.filter((t) => t.url === url).length
  const swaps = ta.flatMap((t, i) => (t.url === tb[i].url ? [] : [i]))
  if (swaps.length === 0) return null
  if (
    swaps.some((i) => count(ta, ta[i].url) !== 1 || count(tl, ta[i].url) !== 1)
  )
    return null
  return swaps
    .map((i) => ({ ...tl.find((t) => t.url === ta[i].url)!, to: tb[i].url }))
    .sort((x, y) => y.at - x.at)
    .reduce(
      (s, e) => s.slice(0, e.at) + e.to + s.slice(e.at + e.url.length),
      locale
    )
}

/**
 * Locale values that need no model: keys English renamed with unchanged text
 * (PR #20137), when the removed keys' values agree, and keys whose English
 * changed only in URLs, with the URL swapped.
 */
export function carriedJsonValues(
  englishA: string,
  englishB: string,
  localeA: string
): Map<string, string> {
  const [enA, enB, locA] = [englishA, englishB, localeA].map(
    (t) => JSON.parse(t) as Record<string, unknown>
  )
  const removed = Object.keys(enA).filter(
    (k) => !Object.hasOwn(enB, k) && typeof enA[k] === "string"
  )
  const carried = new Map<string, string>()
  for (const [key, english] of Object.entries(enB)) {
    if (typeof english !== "string") continue
    if (Object.hasOwn(enA, key)) {
      const [before, locale] = [enA[key], locA[key]]
      if (typeof before !== "string" || typeof locale !== "string") continue
      // An untranslated value is the model's to translate
      if (stillEnglish(before, locale)) continue
      const moved = substituteUrls(before, english, locale)
      if (moved !== null) carried.set(key, moved)
      continue
    }
    const values = new Set(
      removed
        .filter((k) => enA[k] === english && typeof locA[k] === "string")
        .map((k) => locA[k] as string)
    )
    if (values.size === 1) carried.set(key, [...values][0])
  }
  return carried
}

function pipelineJson(
  englishA: string,
  englishB: string,
  localeA: string,
  config: Partial<ContentTreeConfig>,
  llm?: LlmTranslator
): string {
  const enB = JSON.parse(englishB) as Record<string, unknown>
  const locA = JSON.parse(localeA) as Record<string, unknown>

  const treeA = parseJson(englishA, config)
  const treeB = parseJson(englishB, config)
  const dr = diff(treeA, treeB)
  const cs = extractChanges(treeA, treeB)

  const unchangedIds = new Set(dr.unchanged.map((e) => e.id))
  const inertIds = new Set(dr.inertDrift.map((e) => e.id))
  const translatableIds = new Set(dr.translatableDrift.map((e) => e.id))
  // A key English renamed with its text unchanged is a new key to the locale
  const addedIds = new Set([...dr.added, ...dr.renamed].map((e) => e.id))
  const removedIds = new Set(dr.removed.map((e) => e.id))
  const carried = carriedJsonValues(englishA, englishB, localeA)

  const result: Record<string, unknown> = {}

  for (const key of Object.keys(enB)) {
    if (removedIds.has(key)) continue

    if (addedIds.has(key)) {
      const kept = carried.get(key)
      result[key] = kept ?? (llm ? llm(key, String(enB[key])) : enB[key])
      continue
    }

    // Nested objects
    if (
      typeof enB[key] === "object" &&
      enB[key] !== null &&
      !Array.isArray(enB[key])
    ) {
      if (translatableIds.has(key)) {
        if (llm) {
          result[key] = llm(key, JSON.stringify(enB[key]))
        } else {
          const nested = { ...(locA[key] as Record<string, unknown>) }
          for (const change of cs.changes) {
            if (
              change.path.startsWith(key + "/") &&
              change.action === "update"
            ) {
              const subKey = change.path.split("/").pop()!
              if (change.contentType === "translatable") continue
              if (
                subKey &&
                subKey in nested &&
                change.oldValue &&
                change.newValue
              ) {
                nested[subKey] = String(nested[subKey]).replace(
                  change.oldValue,
                  change.newValue
                )
              }
            }
          }
          result[key] = nested
        }
        continue
      }
      result[key] = locA[key] ?? enB[key]
      continue
    }

    if (unchangedIds.has(key)) {
      result[key] = locA[key]
      continue
    }

    if (translatableIds.has(key)) {
      const kept = carried.get(key)
      if (kept !== undefined) result[key] = kept
      else if (!llm) result[key] = locA[key] ?? enB[key]
      else result[key] = llm(key, String(enB[key]))
      continue
    }

    if (inertIds.has(key)) {
      let value = String(locA[key] ?? enB[key])
      const keyChanges = cs.changes.filter(
        (c) => c.path.startsWith(key + "/") || c.path === key
      )
      for (const change of keyChanges) {
        if (
          change.action !== "update" ||
          change.oldValue === undefined ||
          change.newValue === undefined
        )
          continue

        if (change.elementType === "icu-variable") {
          const oldVarName = change.oldValue.match(/^\{(\w+)/)?.[1]
          const newVarName = change.newValue.match(/^\{(\w+)/)?.[1]
          if (oldVarName && newVarName) {
            value = value.replace(
              new RegExp(`\\{${escapeRegex(oldVarName)}([,}])`, "g"),
              `{${newVarName}$1`
            )
          }
        } else if (change.key === "href") {
          value = value.replace(`"${change.oldValue}"`, `"${change.newValue}"`)
        }
      }
      result[key] = value
      continue
    }

    result[key] = locA[key] ?? enB[key]
  }

  return JSON.stringify(result, null, 2) + "\n"
}

// ---------------------------------------------------------------------------
// Routing
// ---------------------------------------------------------------------------

/**
 * Ordered hashes of a subtree's translatable leaves, excluding the heading
 * label. A section's own `contentHash` also folds in inert children, so it moves
 * when only a URL or attribute changed.
 */
function translatableFingerprint(node: TreeNode): string {
  const hashes: string[] = []
  for (const child of walk(node)) {
    if (child.id === LABEL_NODE_ID) continue
    if (child.children.length === 0 && child.contentType === "translatable") {
      hashes.push(child.contentHash)
    }
  }
  return hashes.join("|")
}

interface Routing {
  addedIds: Set<string>
  renamedOldIds: Set<string>
  llmSectionIds: Set<string>
}

interface Trees {
  treeA: TreeNode
  treeB: TreeNode
  dr: DiffResult
  cs: ChangeSet
}

function route(
  { treeA, treeB, dr, cs }: Trees,
  format: "markdown" | "json"
): Routing {
  // Leaf translatableDrift sections only -- parents would duplicate their children
  const tdPaths = dr.translatableDrift.map((e) => e.path)
  const leafTdPaths = tdPaths.filter(
    (p) => !tdPaths.some((o) => o !== p && o.startsWith(p + "/"))
  )
  // An element entry (`prose:0`, or a heading without an anchor, `_auto:geth`)
  // translates as part of its nearest anchored section: no section answers to
  // the element's own id. Root-level elements are the preamble's, which
  // translates as one pseudo-section.
  const isElement = (e: { id: string }) =>
    e.id.includes(":") && !e.id.startsWith(FRONTMATTER_PREFIX)
  const toSectionId = (e: { id: string; path: string }) =>
    isElement(e) ? (containingSectionId(e.path) ?? PREAMBLE_ID) : e.id
  const leafTdIds = dr.translatableDrift
    .filter((e) => leafTdPaths.includes(e.path))
    .map(toSectionId)

  const renamedOldIds = new Set(cs.sectionRenames.map((r) => r.oldId))
  const renamedNewIds = new Set(cs.sectionRenames.map((r) => r.newId))

  // Only whole new sections are inserted. diff() reports no addition for a
  // subsection English adds under a section that had none, so new anchors are
  // also found by comparing the trees, in English-B order so a new section is
  // inserted after a new one it follows. JSON keys are never sections.
  const anchored = (tree: TreeNode) =>
    [...walk(tree)]
      .filter((n) => n.nodeType === "section" && !n.id.includes(":"))
      .map((n) => n.id)
  const idsA = new Set(anchored(treeA))
  const reportedAdded = dr.added
    .filter((e) => !renamedNewIds.has(e.id) && !isElement(e))
    .map((e) => e.id)
  const addedIds = new Set(
    format === "json"
      ? reportedAdded
      : anchored(treeB).filter(
          (id) =>
            !renamedNewIds.has(id) &&
            (reportedAdded.includes(id) || !idsA.has(id))
        )
  )

  // A renamed section whose translatable content also changed has to be
  // retranslated: it lands in neither `added` nor `translatableDrift`, so
  // renaming the anchor alone would leave the old body under the new heading.
  const renamedRetranslateIds = new Set<string>()
  for (const rename of cs.sectionRenames) {
    const oldPath = dr.removed.find((e) => e.id === rename.oldId)?.path
    const newPath = dr.added.find((e) => e.id === rename.newId)?.path
    if (!oldPath || !newPath) continue
    const oldNode = getNodeByPath(treeA, oldPath)
    const newNode = getNodeByPath(treeB, newPath)
    if (!oldNode || !newNode) continue
    if (translatableFingerprint(oldNode) !== translatableFingerprint(newNode)) {
      renamedRetranslateIds.add(rename.newId)
    }
  }

  // A translatable frontmatter field is rewritten whole by the LLM whatever
  // kind of drift it shows: an item reorder or removal arrives as inert or
  // structural drift, and applying those edits by hand would put English item
  // text into a translated list.
  // A field English added counts too: without a section to route it, a run
  // with no other change built no translator and inserted the English value.
  const translatableFmIds = [
    ...dr.inertDrift,
    ...dr.structuralDrift,
    ...dr.added,
  ]
    .map((e) => e.id)
    .filter((id) => isTranslatableFrontmatter(id))

  const llmSectionIds = new Set([
    ...leafTdIds,
    ...addedIds,
    ...renamedRetranslateIds,
    ...translatableFmIds,
    // A renamed key is new to the locale; only markdown applies renames
    ...(format === "json" ? dr.renamed.map((e) => e.id) : []),
  ])

  return { addedIds, renamedOldIds, llmSectionIds }
}

/** A section's body without its heading line, whitespace-normalized. */
function sectionBody(text: string, sectionId: string): string | null {
  let body: string
  if (sectionId === PREAMBLE_ID) {
    const { start, end } = preambleRange(text)
    body = text.slice(start, end)
  } else {
    const sec = findSection(text, sectionId)
    if (!sec) return null
    body = text.slice(sec.start, sec.end)
    body = body.slice(body.indexOf("\n") + 1)
  }
  return body
    .replace(/[ \t]+$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
}

/**
 * Markdown routing. Beyond what the diff reports, a section goes to the model
 * whenever the deterministic steps can't carry it from English-A to English-B:
 * they are run once with English-A standing in for the locale, and any section
 * that doesn't come out as English-B's is retranslated. That covers edits the
 * diff leaves out (a parent's own body, a fence's code or tag, a value whose
 * id repeats after a fence), edits no step applies, and substitutions that hit
 * an unchanged copy of the value.
 */
function routeMarkdown(
  englishA: string,
  englishB: string,
  trees: Trees
): Routing {
  const routing = route(trees, "markdown")
  // A pass-through model, so steps that defer to the model skip as they will
  const probe = mergeMarkdown(
    englishA,
    englishB,
    englishA,
    trees,
    routing,
    (_, english) => english
  )
  const ids = [
    PREAMBLE_ID,
    ...[...walk(trees.treeB)]
      .filter((n) => n.nodeType === "section" && !n.id.includes(":"))
      .map((n) => n.id),
  ]
  for (const id of ids) {
    if (routing.llmSectionIds.has(id)) continue
    if (sectionBody(probe, id) !== sectionBody(englishB, id)) {
      routing.llmSectionIds.add(id)
    }
  }
  return routing
}

/**
 * Section IDs the LLM must translate for this English diff. With the locale
 * file, a JSON key whose value `carriedJsonValues` carries over is left out.
 */
export function getLlmSectionIds(
  englishA: string,
  englishB: string,
  format: "markdown" | "json",
  localeA?: string,
  config: Partial<ContentTreeConfig> = PIPELINE_CONFIG
): string[] {
  const parse = format === "markdown" ? parseMarkdown : parseJson
  const treeA = parse(englishA, config)
  const treeB = parse(englishB, config)
  const trees = {
    treeA,
    treeB,
    dr: diff(treeA, treeB),
    cs: extractChanges(treeA, treeB),
  }
  if (format === "markdown")
    return [...routeMarkdown(englishA, englishB, trees).llmSectionIds]
  const carried =
    localeA === undefined
      ? new Map<string, string>()
      : carriedJsonValues(englishA, englishB, localeA)
  return [...route(trees, "json").llmSectionIds].filter(
    (id) => !carried.has(id)
  )
}

// ---------------------------------------------------------------------------
// Markdown Pipeline
// ---------------------------------------------------------------------------

function pipelineMarkdown(
  englishA: string,
  englishB: string,
  localeA: string,
  config: Partial<ContentTreeConfig>,
  llm?: LlmTranslator
): string {
  const treeA = parseMarkdown(englishA, config)
  const treeB = parseMarkdown(englishB, config)
  const trees = {
    treeA,
    treeB,
    dr: diff(treeA, treeB),
    cs: extractChanges(treeA, treeB),
  }
  const routing = routeMarkdown(englishA, englishB, trees)
  return mergeMarkdown(englishA, englishB, localeA, trees, routing, llm)
}

function mergeMarkdown(
  englishA: string,
  englishB: string,
  localeA: string,
  { treeA, treeB, dr, cs }: Trees,
  { addedIds, renamedOldIds, llmSectionIds }: Routing,
  llm?: LlmTranslator
): string {
  const renames = cs.sectionRenames

  let result = localeA

  // Frontmatter edits go through the YAML document, never the text. If the
  // locale block does not parse, frontmatter is left exactly as it was.
  const localeFm = parseFrontmatterDoc(localeA)
  const englishFm = parseFrontmatterDoc(englishB)
  let fmDirty = false

  // --- Phase 3: Deterministic Propagation ---

  // 3a. Heading ID renames
  for (const rename of renames) {
    result = result.replace(
      new RegExp(`\\{#${escapeRegex(rename.oldId)}\\}`, "g"),
      `{#${rename.newId}}`
    )
  }

  // 3b. Remove what English deleted: whole sections by anchor, components by
  // tag + inert attribute values. Prose and list items are not removed here --
  // deleting a block whose translated counterpart can't be matched by an
  // identifier would be a guess. Those live inside a section whose contentHash
  // changed, so the LLM retranslates the section from English-B instead; if it
  // doesn't, findStructuralRegressions catches the leftovers.
  const enBAnchors = anchorSet(englishB)
  const componentPaths = new Set<string>()

  const removedFmFields = new Set<string>()
  for (const removed of dr.removed) {
    if (renamedOldIds.has(removed.id)) continue
    const node = getNodeByPath(treeA, removed.path)
    if (node?.elementType === "frontmatter-field") {
      // A field English dropped entirely; its items are not removed one by one
      removedFmFields.add(removed.id)
      if (
        localeFm &&
        applyFrontmatterChange(localeFm.doc, {
          action: "remove",
          path: removed.id,
        })
      ) {
        fmDirty = true
      }
      continue
    }
    if (node?.elementType === "component") {
      componentPaths.add(removed.path)
      continue
    }
    if (node?.nodeType === "section" && !enBAnchors.has(removed.id)) {
      result = removeLocaleSection(result, removed.id, enBAnchors)
    }
  }

  // A component with children is reported as removals of those children, not of
  // the component node, so collect the enclosing component path either way.
  for (const change of cs.changes) {
    if (change.action !== "remove") continue
    const componentPath = change.path.match(/^(.*component:\d+)(?:\/|$)/)?.[1]
    if (componentPath) componentPaths.add(componentPath)
  }

  // Budget per identity: only as many copies as English actually lost, so a tag
  // that still appears elsewhere in English is left alone.
  const removalBudget = new Map<string, number>()
  for (const path of componentPaths) {
    const node = getNodeByPath(treeA, path)
    if (node?.elementType !== "component") continue
    const identity = componentIdentity(node)
    if (!removalBudget.has(identity)) {
      removalBudget.set(
        identity,
        countComponents(treeA, identity) - countComponents(treeB, identity)
      )
    }
    if ((removalBudget.get(identity) ?? 0) <= 0) continue
    const pruned = removeLocaleComponent(
      result,
      node,
      containingSectionId(path)
    )
    if (pruned !== result) {
      result = pruned
      removalBudget.set(identity, (removalBudget.get(identity) ?? 0) - 1)
    }
  }

  // 3c-fm. Frontmatter: inert edits, item additions and removals are applied
  // to the YAML document in place. Translatable fields the LLM will rewrite
  // (Phase 5) are skipped here; without an LLM, English stands in for them the
  // same way it does for body sections.
  if (localeFm) {
    for (const change of cs.changes) {
      if (change.elementType !== "frontmatter-field") continue
      if (!change.path.startsWith(FRONTMATTER_PREFIX)) continue
      const fieldId = `${FRONTMATTER_PREFIX}${frontmatterKey(change.path)}`
      if (removedFmFields.has(fieldId)) continue
      if (llm && isTranslatableFrontmatter(fieldId)) continue
      if (
        applyFrontmatterChange(
          localeFm.doc,
          {
            action: change.action,
            path: change.path,
            oldValue: change.oldValue,
            newValue: change.newValue,
          },
          englishFm?.doc
        )
      ) {
        fmDirty = true
      }
    }
  }

  // 3c. Apply inert value updates from extractChanges
  for (const change of cs.changes) {
    if (change.action !== "update") continue
    if (change.oldValue === undefined || change.newValue === undefined) continue
    if (change.elementType === "frontmatter-field") continue

    // Only a change's own section is retranslated; a routed parent does not
    // cover its anchored subsections.
    const belongsToLlmSection = llmSectionIds.has(
      containingSectionId(change.path) ?? PREAMBLE_ID
    )

    // Skip changes inside LLM sections when mock is provided
    if (belongsToLlmSection && llm) continue

    // Skip translatable changes without LLM
    if (change.contentType === "translatable") continue

    // Value substitutions are scoped to the section the change belongs to: the
    // same URL, path or code span routinely appears in several sections, and a
    // document-wide replace rewrites every one of them.
    const scopeId = containingSectionId(change.path)

    if (change.elementType === "component-attribute" && change.key) {
      const attrPattern = new RegExp(
        `(${escapeRegex(change.key)}=")${escapeRegex(change.oldValue)}"`,
        "g"
      )
      const jsxPattern = new RegExp(
        `(${escapeRegex(change.key)}=\\{)${escapeRegex(change.oldValue)}(\\})`,
        "g"
      )
      result = applyInSection(result, scopeId, (scope) =>
        attrPattern.test(scope)
          ? scope.replace(attrPattern, `$1${change.newValue}"`)
          : scope.replace(jsxPattern, `$1${change.newValue}$2`)
      )
      continue
    }

    if (change.elementType === "inline-code") {
      const pattern = new RegExp("`" + escapeRegex(change.oldValue) + "`", "g")
      result = applyInSection(result, scopeId, (scope) =>
        scope.replace(pattern, "`" + change.newValue + "`")
      )
      continue
    }

    if (
      (change.elementType === "link" || change.elementType === "image") &&
      (change.key === "href" || change.key === "src")
    ) {
      const pattern = new RegExp(
        `\\]\\(${escapeRegex(change.oldValue)}\\)`,
        "g"
      )
      result = applyInSection(result, scopeId, (scope) =>
        scope.replace(pattern, `](${change.newValue})`)
      )
      continue
    }

    if (change.elementType === "html-tag" && change.key === "href") {
      const pattern = new RegExp(`href="${escapeRegex(change.oldValue)}"`, "g")
      result = applyInSection(result, scopeId, (scope) =>
        scope.replace(pattern, `href="${change.newValue}"`)
      )
      continue
    }
  }

  // 3d. Apply structural additions
  for (const change of cs.changes) {
    if (change.action !== "add") continue

    const attrName = change.key || change.path.match(/attr:(\w+)$/)?.[1]

    if (
      change.elementType === "component-attribute" &&
      attrName &&
      change.newValue
    ) {
      for (const enBLine of englishB.split("\n")) {
        if (!enBLine.includes(`${attrName}="${change.newValue}"`)) continue
        const hrefMatch = enBLine.match(/href="([^"]+)"/)
        if (hrefMatch) {
          const href = hrefMatch[1]
          const enAHasIt = englishA
            .split("\n")
            .some((l) => l.includes(`href="${href}"`) && l.includes(attrName))
          if (!enAHasIt) {
            const pattern = new RegExp(
              `(<\\w+\\s+href="${escapeRegex(href)}")`,
              "g"
            )
            result = applyInSection(
              result,
              containingSectionId(change.path),
              (scope) =>
                scope.replace(pattern, `$1 ${attrName}="${change.newValue}"`)
            )
          }
        }
        break
      }
      continue
    }
  }

  // 3e. Supplementary pass: propagate attribute changes extractChanges missed
  const inertOrStructIds = new Set([
    ...dr.inertDrift.map((e) => e.id),
    ...dr.structuralDrift.map((e) => e.id),
  ])
  for (const sectionId of inertOrStructIds) {
    if (sectionId.startsWith("frontmatter:") || sectionId.includes(":"))
      continue

    const enASec = findSection(englishA, sectionId)
    const enBSec = findSection(englishB, sectionId)
    if (!enASec || !enBSec) continue

    const enAContent = englishA.slice(enASec.start, enASec.end)
    const enBContent = englishB.slice(enBSec.start, enBSec.end)

    // Compare heading lines for attribute changes
    const enAHeading = enAContent.split("\n")[0]
    const enBHeading = enBContent.split("\n")[0]
    if (enAHeading !== enBHeading) {
      const headingAttrPattern = /(\w+)="([^"]*)"/g
      const headingAAttrs: Array<[string, string]> = []
      const headingBAttrs: Array<[string, string]> = []
      let m: RegExpExecArray | null
      while ((m = headingAttrPattern.exec(enAHeading)) !== null) {
        headingAAttrs.push([m[1], m[2]])
      }
      headingAttrPattern.lastIndex = 0
      while ((m = headingAttrPattern.exec(enBHeading)) !== null) {
        headingBAttrs.push([m[1], m[2]])
      }
      for (let i = 0; i < headingAAttrs.length; i++) {
        if (
          headingBAttrs[i] &&
          headingAAttrs[i][0] === headingBAttrs[i][0] &&
          headingAAttrs[i][1] !== headingBAttrs[i][1]
        ) {
          const oldAttr = `${headingAAttrs[i][0]}="${headingAAttrs[i][1]}"`
          const newAttr = `${headingBAttrs[i][0]}="${headingBAttrs[i][1]}"`
          result = applyInSection(result, sectionId, (scope) =>
            scope.replace(oldAttr, newAttr)
          )
        }
      }
    }

    // Compare component attributes within the section
    const enALines = enAContent.split("\n").slice(1)
    const enBLines = enBContent.split("\n").slice(1)
    for (let i = 0; i < Math.min(enALines.length, enBLines.length); i++) {
      if (enALines[i] === enBLines[i]) continue
      if (enALines[i].match(/^\s*</) || enBLines[i].match(/^\s*</)) {
        const attrPat = /(\w+)="([^"]*)"/g
        const aAttrs = new Map<string, string>()
        const bAttrs = new Map<string, string>()
        let am: RegExpExecArray | null
        while ((am = attrPat.exec(enALines[i])) !== null)
          aAttrs.set(am[1], am[2])
        attrPat.lastIndex = 0
        while ((am = attrPat.exec(enBLines[i])) !== null)
          bAttrs.set(am[1], am[2])
        for (const [key, oldVal] of aAttrs) {
          const newVal = bAttrs.get(key)
          if (newVal && newVal !== oldVal) {
            const alreadyHandled = cs.changes.some(
              (c) => c.oldValue === oldVal && c.newValue === newVal
            )
            if (!alreadyHandled) {
              result = applyInSection(result, sectionId, (scope) =>
                scope.replace(`${key}="${oldVal}"`, `${key}="${newVal}"`)
              )
            }
          }
        }
      }
    }
  }

  // --- Phase 4 & 5: LLM Translation + Assembly ---

  const headinglessPlaced = new Set<string>()
  for (const sectionId of llmSectionIds) {
    if (headinglessPlaced.has(sectionId)) continue
    if (sectionId.startsWith(FRONTMATTER_PREFIX)) {
      if (!localeFm || !englishFm || !isWholeField(sectionId)) continue
      const key = frontmatterKey(sectionId)
      const englishText = frontmatterFieldText(englishFm.doc, key)
      if (!englishText) continue
      const translated = llm ? llm(sectionId, englishText) : englishText
      if (!translated.trim()) continue
      // A list that came back with a different item count is applied from
      // English instead: the shape must match English, the words can catch up.
      const applied =
        setFrontmatterFieldText(localeFm.doc, key, translated, englishFm.doc) ||
        setFrontmatterFieldText(localeFm.doc, key, englishText, englishFm.doc)
      if (applied) fmDirty = true
      continue
    }

    if (sectionId === PREAMBLE_ID) {
      const { start, end } = preambleRange(englishB)
      const englishContent = englishB.slice(start, end).trim()
      if (!englishContent) continue
      const translated = llm ? llm(sectionId, englishContent) : englishContent
      if (!translated.trim()) continue
      result = replacePreamble(result, translated)
      continue
    }

    const enBSec = findSection(englishB, sectionId)
    if (!enBSec) continue
    const englishContent = englishB.slice(enBSec.start, enBSec.end).trimEnd()

    // Without an LLM the English body stands in, so the pipeline stays testable
    // and a missing API key degrades to untranslated rather than to data loss.
    const translated = llm ? llm(sectionId, englishContent) : englishContent

    if (addedIds.has(sectionId)) {
      const enBOrder = getSectionOrder(englishB)
      const idx = enBOrder.indexOf(sectionId)
      if (idx < 0) continue
      // After the section English puts before it; a new first section, or one
      // whose predecessor the locale lacks, goes before the next one it has.
      const prevSec = idx > 0 ? findSection(result, enBOrder[idx - 1]) : null
      const at =
        prevSec?.end ??
        enBOrder
          .slice(idx + 1)
          .map((id) => findSection(result, id))
          .find((sec) => sec !== null)?.start
      if (at === undefined) continue
      // New section: no locale heading exists yet, so English-B's stands in when
      // the model returns body only.
      const section = assembleSection(enBSec.headingLine, translated, sectionId)
      const run = [sectionId]
      for (const id of enBOrder.slice(idx + 1)) {
        if (!addedIds.has(id) || findSection(result, id)) break
        run.push(id)
      }
      const bodies = run.map((id) => sectionBody(englishB, id) ?? "")
      const cut = bodies.findIndex((body) => !body)
      if (cut !== -1) run.length = bodies.length = cut
      // A retranslated predecessor already holds English-B's content
      const prevId = enBOrder[idx - 1]
      const prev = prevSec
        ? (llmSectionIds.has(prevId)
            ? [englishB]
            : [englishB, englishA]
          ).flatMap((text) => sectionBody(text, prevId) ?? [])
        : []
      const match =
        prevSec && run.length && prev.length
          ? headinglessRun(
              result.slice(
                result.indexOf("\n", prevSec.start) + 1,
                prevSec.end
              ),
              result.indexOf("\n", prevSec.start) + 1,
              bodies,
              prev,
              sectionId
            )
          : null
      // A new section ahead of the headingless ones goes in before them
      if (match && match.first > 0) {
        const o = match.offsets[0]
        result =
          result.slice(0, o).replace(/\n+$/, "\n\n") +
          section +
          "\n\n" +
          result.slice(o)
        continue
      }
      if (match) {
        const ends = [...match.offsets.slice(1), at]
        let rebuilt = result.slice(0, match.offsets[0]).replace(/\n+$/, "\n\n")
        const headingOf = (id: string) => {
          const sec = findSection(englishB, id)
          if (!sec) return ""
          const content = englishB.slice(sec.start, sec.end).trimEnd()
          return assembleSection(
            sec.headingLine,
            llm ? llm(id, content) : content,
            id
          )
        }
        match.offsets.forEach((o, k) => {
          const heading = k === 0 ? section : headingOf(run[k])
          rebuilt +=
            heading.split("\n")[0] +
            "\n\n" +
            result.slice(o, ends[k]).replace(/\n*$/, "\n\n")
          headinglessPlaced.add(run[k])
        })
        result = rebuilt + result.slice(at)
        continue
      }
      result = result.slice(0, at) + section + "\n\n" + result.slice(at)
      continue
    }

    const localeSec = findSection(result, sectionId)
    if (!localeSec) continue
    // English emptied the section's own body: nothing to translate, and the
    // English fallback is just the English heading
    if (!englishContent.includes("\n")) {
      result = spliceSection(result, localeSec, localeSec.headingLine)
      continue
    }
    // An empty model response must never be written back: it would delete the
    // whole section, heading included.
    if (!translated.trim()) continue
    result = spliceSection(
      result,
      localeSec,
      assembleSection(localeSec.headingLine, translated, sectionId)
    )
  }

  // --- Section Reordering ---
  const enBH2Order = getSectionOrder(englishB).filter((id) => {
    const match = englishB.match(
      new RegExp(`^##\\s+[^\\n]*\\{#${escapeRegex(id)}\\}`, "m")
    )
    return match !== null
  })

  const h2Sections: { id: string; content: string }[] = []
  let beforeFirstH2 = ""

  {
    const lines = result.split("\n")
    let inFence = false
    const h2Starts: { id: string; lineIdx: number }[] = []
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].startsWith("```")) inFence = !inFence
      if (inFence) continue
      const m = lines[i].match(/^## [^\n]*\{#([^}]+)\}/)
      if (m) h2Starts.push({ id: m[1], lineIdx: i })
    }

    if (h2Starts.length > 0) {
      beforeFirstH2 = lines.slice(0, h2Starts[0].lineIdx).join("\n") + "\n"
      for (let i = 0; i < h2Starts.length; i++) {
        const startLine = h2Starts[i].lineIdx
        const endLine =
          i + 1 < h2Starts.length ? h2Starts[i + 1].lineIdx : lines.length
        h2Sections.push({
          id: h2Starts[i].id,
          content:
            lines.slice(startLine, endLine).join("\n") +
            (endLine < lines.length ? "\n" : ""),
        })
      }
    }
  }

  if (h2Sections.length > 0 && enBH2Order.length > 0) {
    const sectionMap = new Map(h2Sections.map((s) => [s.id, s.content]))
    const reordered: string[] = []
    for (const id of enBH2Order) {
      const content = sectionMap.get(id)
      if (content) {
        reordered.push(content)
        sectionMap.delete(id)
      }
    }
    for (const [, content] of sectionMap) {
      reordered.push(content)
    }
    result = beforeFirstH2 + reordered.join("")
  }

  if (localeFm && fmDirty) {
    const bodyStart = result.indexOf("\n---", 3) + 4
    result = serializeFrontmatter({
      doc: localeFm.doc,
      body: result.slice(bodyStart),
    })
  }

  return result.trimEnd() + "\n"
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export function pipeline(
  englishA: string,
  englishB: string,
  localeA: string,
  format: "markdown" | "json",
  llm?: LlmTranslator,
  config: Partial<ContentTreeConfig> = PIPELINE_CONFIG
): string {
  if (format === "json") {
    return pipelineJson(englishA, englishB, localeA, config, llm)
  }
  return restoreUnchangedHeadings(
    englishA,
    englishB,
    localeA,
    pipelineMarkdown(englishA, englishB, localeA, config, llm)
  )
}

/** A heading line's text and trailing `{#id}`, or null without an id. */
function splitHeading(line: string) {
  const m = line.match(/^(#{1,6}\s+)(.*?)(\s*\{#([^}]+)\}\s*)$/)
  return m ? { prefix: m[1], text: m[2].trim(), suffix: m[3], id: m[4] } : null
}

/** Heading text by trailing anchor id; ids that repeat are left out. */
function headingTexts(text: string): Map<string, string> {
  const lines = text.split("\n")
  const out = new Map<string, string>()
  const seen = new Set<string>()
  for (const h of scanHeadings(text)) {
    const parts = splitHeading(lines[h.lineIdx])
    if (!parts) continue
    if (seen.has(parts.id)) out.delete(parts.id)
    else out.set(parts.id, parts.text)
    seen.add(parts.id)
  }
  return out
}

/**
 * A heading English left unchanged keeps the locale's wording. A retranslated
 * section sometimes comes back with its heading echoed, in English
 * (known-patterns #121) or reworded, undoing a translation nothing asked to
 * change.
 */
export function restoreUnchangedHeadings(
  englishA: string,
  englishB: string,
  localeA: string,
  merged: string
): string {
  const [enA, enB, locA] = [englishA, englishB, localeA].map(headingTexts)
  // A locale heading in any English wording, still English by similarity, or
  // with other numbers is no translation to protect
  const englishWording = new Set([...enA.values(), ...enB.values()])
  // A heading of only English words (`How staking works`, `Non-Fungible
  // Tokens`) is English too, however far its bigrams are from the current one
  const stem = (w: string) => w.toLowerCase().replace(/(?:ing|ed|es|s)$/, "")
  const words = (t: string) => t.match(/\p{L}+/gu) ?? []
  const vocabulary = new Set(words(englishA + englishB).map(stem))
  const allEnglish = (t: string) =>
    words(t).length > 0 &&
    words(t).every((w) => /^[A-Za-z]+$/.test(w) && vocabulary.has(stem(w)))
  const lines = merged.split("\n")
  for (const h of scanHeadings(merged)) {
    const parts = splitHeading(lines[h.lineIdx])
    if (!parts) continue
    const english = enB.get(parts.id)
    const before = locA.get(parts.id)
    if (english === undefined || before === undefined) continue
    if (enA.get(parts.id) !== english || englishWording.has(before)) continue
    if (allEnglish(before) || !keepable([english], [before], true)) continue
    lines[h.lineIdx] = `${parts.prefix}${before}${parts.suffix}`
  }
  return lines.join("\n")
}

/** Blank-line-separated blocks of `lines[start, end)` as line ranges, fence-aware. */
function blockRanges(
  lines: string[],
  start: number,
  end: number
): Array<[number, number]> {
  const out: Array<[number, number]> = []
  let open = -1
  let inFence = false
  for (let i = start; i < end; i++) {
    if (/^\s*(```|~~~)/.test(lines[i])) inFence = !inFence
    if (!inFence && lines[i].trim() === "") {
      if (open !== -1) out.push([open, i])
      open = -1
    } else if (open === -1) open = i
  }
  if (open !== -1) out.push([open, end])
  return out
}

// Inline HTML opening a paragraph (the RTL sanitizer's `<span dir="ltr">5</span>`) is still text
const INLINE_TAG_RE =
  /^<(?:span|a|b|i|em|strong|code|bdi|bdo|abbr|sub|sup|kbd|mark|small)\b/

const LIST_ITEM_RE = /^\s*([-*+]|\d+[.)])\s/

/** Kind, line count and list-item count: what a faithful translation keeps. */
function blockShape(block: string[]): string {
  const first = block[0].trimStart()
  const kind = /^(```|~~~)/.test(first)
    ? "fence"
    : /^#{1,6}\s/.test(first)
      ? "heading"
      : LIST_ITEM_RE.test(first)
        ? "list"
        : first.startsWith(">")
          ? "quote"
          : first.startsWith("|")
            ? "table"
            : first.startsWith("<") && !INLINE_TAG_RE.test(first)
              ? `tag${first.match(/^<\/?([\w.]*)/)?.[1] ?? ""}`
              : first.startsWith("![")
                ? "image"
                : "text"
  const items = block.filter((l) => LIST_ITEM_RE.test(l)).length
  return `${kind}:${block.length}:${items}`
}

/** Link targets and code spans: what a translation of a block carries over verbatim. */
function blockFingerprint(block: string[]): string {
  const text = block.join("\n")
  const urls = [...text.matchAll(/\]\(([^)\s]+)|href="([^"]+)"/g)].map(
    (m) => m[1] ?? m[2]
  )
  const code = text.match(/`[^`\n]+`/g) ?? []
  return [...urls, ...code].join("\0")
}

/**
 * Locale-to-English length ratios of a section's longer prose blocks agree
 * within 2x when the blocks really pair up; a paragraph merged in one place and
 * split in another keeps every shape but breaks the ratio. Blocks are picked by
 * full length, as `isShort` does, so each is checked here or there; the ratio
 * is of prose, which translation rewrites, and a block with none has no ratio.
 */
function ratiosAgree(english: string[][], locale: string[][]): boolean {
  // A prose-less block (bare URL, code) has no ratio: its partner must have none either
  if (english.some((b, i) => hasProse(b) !== hasProse(locale[i]))) return false
  // A table's line count keeps it from absorbing a neighbor, and its cells are
  // mostly names, numbers and alignment padding (secret-state, PR #20213)
  const ratios = english
    .flatMap((b, i) =>
      isShort(b) || !hasProse(b) || blockKind(b) === "table"
        ? []
        : [[proseLength(b), proseLength(locale[i])]]
    )
    .map(([en, loc]) => loc / en)
  if (ratios.length < 2) return true
  const median = [...ratios].sort((x, y) => x - y)[ratios.length >> 1]
  return ratios.every((r) => r >= median / 2 && r <= median * 2)
}

/**
 * The text a translation rewrites: no code spans, link targets, URLs, tags or
 * fixed attribute values (`eventName`), which it leaves as they are.
 */
const translatableText = (t: string) =>
  t
    .replace(/`[^`\n]*`/g, " ")
    .replace(/\]\([^)]*\)/g, "]")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/([\w-]+)=("[^"]*"|'[^']*'|\{[^}]*\})/g, (_, name, value) =>
      TRANSLATABLE_KEYS.has(name) ? ` ${value.slice(1, -1)} ` : " "
    )
    .replace(/<\/?[\w.]+|\/?>/g, " ")

/** A unit's translatable text without list markers. */
const prose = (block: string[]) =>
  translatableText(block.map((l) => l.replace(MARKER_RE, "")).join("\n")).trim()

const proseLength = (block: string[]) => prose(block).length

/** Whether a unit has words to translate; a bare URL, code or `[`/`![]` residue has none. */
const hasProse = (block: string[]) => /[\p{L}\p{N}]/u.test(prose(block))

function bigrams(text: string): Map<string, number> {
  const t = text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ")
  const out = new Map<string, number>()
  for (let i = 0; i + 1 < t.length; i++) {
    const g = t.slice(i, i + 2)
    out.set(g, (out.get(g) ?? 0) + 1)
  }
  return out
}

function wordCounts(text: string): Map<string, number> {
  const out = new Map<string, number>()
  for (const w of text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [])
    out.set(w, (out.get(w) ?? 0) + 1)
  return out
}

/** Dice coefficient over character bigrams; script-agnostic, so CJK works too. */
function similarity(a: string, b: string): number {
  return dice(bigrams(a), bigrams(b))
}

/** Dice coefficient over words; a CJK run is one word, so it stays low. */
function wordSimilarity(a: string, b: string): number {
  return dice(wordCounts(a), wordCounts(b))
}

function dice(x: Map<string, number>, y: Map<string, number>): number {
  let shared = 0
  let total = 0
  for (const [g, n] of x) {
    shared += Math.min(n, y.get(g) ?? 0)
    total += n
  }
  for (const n of y.values()) total += n
  return total ? (2 * shared) / total : 1
}

// Zero code points of the native digit sets our locales use
const DIGIT_ZEROS = [0x660, 0x6f0, 0x966, 0x9e6, 0xbe6, 0xc66, 0xff10]

// Non-Latin letters glued to a number are a suffix (`2022లో`) or an unspaced
// script (`2021年`), never part of a name like `L2`
const NON_LATIN_LETTER_RE = /(?!\p{Script=Latin})\p{L}/gu

/** `text` with native digits read as ASCII and non-Latin letters as spaces. */
const asciiNumerals = (text: string) =>
  text
    .replace(/\p{Nd}/gu, (d) => {
      const cp = d.codePointAt(0) ?? 0
      const zero = DIGIT_ZEROS.find((z) => cp >= z && cp <= z + 9)
      return zero === undefined ? d : String(cp - zero)
    })
    .replace(NON_LATIN_LETTER_RE, " ")

/** Standalone numbers in order, native digits read as ASCII; `L2`, `web3` are names. */
function numbers(text: string): string {
  return (
    asciiNumerals(text).match(/(?<![\p{L}\d])\d+(?![\p{L}\d])/gu) ?? []
  ).join(" ")
}

/** Standalone numbers with their thousands groups joined: `100,000` and `100 000` are 100000. */
export const wholeNumbers = (text: string) =>
  (
    asciiNumerals(text).match(
      /(?<![\p{L}\d])\d+(?:[,. \u00a0\u202f]\d{3})*(?![\p{L}\d])/gu
    ) ?? []
  ).map((n) => n.replace(/\D/g, ""))

/** Index pairs of equal items in a longest common subsequence. */
function lcsPairs(a: string[], b: string[]): Array<[number, number]> {
  const dp = Array.from({ length: a.length + 1 }, () =>
    new Array<number>(b.length + 1).fill(0)
  )
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      dp[i][j] =
        a[i] === b[j]
          ? dp[i + 1][j + 1] + 1
          : Math.max(dp[i + 1][j], dp[i][j + 1])
  const pairs: Array<[number, number]> = []
  let i = 0
  let j = 0
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      pairs.push([i, j])
      i++
      j++
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++
    else j++
  }
  return pairs
}

const unitKey = (unit: string[]) => unit.join("\n")

const FENCE_LINE_RE = /^\s*(```|~~~)/
const MARKER_RE = /^\s*(?:[-*+]|\d+[.)])\s+/

/** A restored list item takes the merge's marker and indent, so `*` among `-` doesn't split the list. */
function withMarker(unit: string[], freshFirst: string): string[] {
  const fresh = freshFirst.match(MARKER_RE)?.[0]
  const old = unit[0].match(MARKER_RE)?.[0]
  if (!fresh || !old || fresh === old) return unit
  return [fresh + unit[0].slice(old.length), ...unit.slice(1)]
}

/** Unpaired units between LCS anchors, paired by position when both gaps are the same size. */
function gapPairs(
  pairs: Array<[number, number]>,
  aLen: number,
  bLen: number
): Array<[number, number]> {
  const out: Array<[number, number]> = []
  const anchors: Array<[number, number]> = [[-1, -1], ...pairs, [aLen, bLen]]
  for (let k = 1; k < anchors.length; k++) {
    const [pi, pj] = anchors[k - 1]
    const [ni, nj] = anchors[k]
    if (ni - pi !== nj - pj) continue
    for (let d = 1; pi + d < ni; d++) out.push([pi + d, pj + d])
  }
  return out
}

/** Line ranges of a list block's top-level items, continuation lines included. */
function listItemRanges(block: string[]): Array<[number, number]> {
  const indent = (line: string) => line.match(/^\s*/)?.[0].length ?? 0
  const top = indent(block[0])
  const starts = block
    .map((line, i) =>
      LIST_ITEM_RE.test(line) && indent(line) === top ? i : -1
    )
    .filter((i) => i !== -1)
  return starts.map((s, k): [number, number] => [
    s,
    starts[k + 1] ?? block.length,
  ])
}

const listItems = (block: string[]) =>
  listItemRanges(block).map(([s, e]) => block.slice(s, e))

const blocksOf = (text: string): string[][] => {
  const lines = text.split("\n")
  return blockRanges(lines, 0, lines.length).map(([s, e]) => lines.slice(s, e))
}

const sameShapes = (x: string[][], y: string[][]) =>
  x.length === y.length && x.every((b, i) => blockShape(b) === blockShape(y[i]))

export const KEEP_MARKER_RE = /<!-- KEEP_BLOCK_(\d+) -->/g
const keepMarker = (n: number) => `<!-- KEEP_BLOCK_${n} -->`

/** A fence opener holding prose (`text`, `md`, ...); untagged fences are code */
const proseFence = (line: string) =>
  PROSE_FENCE_TAGS.has(fenceLanguage(line.replace(/^\s*(?:```|~~~)/, "")))

/**
 * The locale's text for an English unit (block or list item) English left
 * unchanged, when it can stand in for it: a translation (not English still),
 * carrying the same links, code spans and numbers, and no fence. Links and code
 * may sit in another order (`[EIP-2930]` after `[Berlin]`) only when `anyOrder`:
 * the unit's set of them is its own among its siblings. A `named` unit naming
 * its sites (`siteName`) may stay English.
 */
function keepable(
  english: string[],
  locale: string[],
  anyOrder: boolean,
  named = false
): boolean {
  // Openers only: a closing fence is bare, its opener decides
  const openers = (unit: string[]) => {
    let open = false
    return unit.filter((l) => FENCE_LINE_RE.test(l) && (open = !open))
  }
  if ([...openers(english), ...openers(locale)].some((l) => !proseFence(l)))
    return false
  // An indented block is a list continuation or indented code, never standalone
  if (/^\s/.test(english[0]) || /^\s/.test(locale[0])) return false
  // No prose means nothing pins it to its locale block (a bare URL), and an
  // aligned one is English as it stands anyway
  if (!hasProse(english)) return false
  if (
    !(named && siteName(english)) &&
    stillEnglish(unitKey(english), unitKey(locale))
  )
    return false
  return (
    (anyOrder
      ? blockTokens(locale) === blockTokens(english)
      : blockFingerprint(locale) === blockFingerprint(english)) &&
    numbersKept(english, locale)
  )
}

/**
 * Whether `locale` is `english` untranslated, judged on the words: a long
 * shared URL or code span would make a translated list of links look
 * untranslated, and a component's tag and fixed attributes (`eventName`) one
 * whose title is translated.
 */
export function stillEnglish(english: string, locale: string): boolean {
  const [loc, en] = [locale, english].map(translatableText)
  // Bigrams alone read German compounds of English terms
  // (`PQ-Signaturaggregation`) as English; whole words do not
  return (
    locale === english ||
    (similarity(loc, en) >= 0.7 && wordSimilarity(loc, en) >= 0.6)
  )
}

const isShort = (unit: string[]) => unitKey(unit).length < 60

const LABEL_RE = /(?<!!)\[[^\]]*\]/g

/** A unit's link labels as written, RTL `<span dir="ltr">` wrappers removed; `null` with words outside them. */
function labelText(unit: string[]): string | null {
  if (/\p{L}/u.test(prose(unit).replace(LABEL_RE, ""))) return null
  const raw = unitKey(unit).replace(/<span dir="ltr">([^<]*)<\/span>/g, "$1")
  return (raw.match(LABEL_RE) ?? []).join(" ")
}

/** Only link labels and numbers, left as English wrote them: nothing of a neighbour can be in it. */
function nameItem(english: string[], locale: string[]): boolean {
  const en = labelText(english)
  return (
    en !== null &&
    en === labelText(locale) &&
    numbers(unitKey(english)) === numbers(unitKey(locale))
  )
}

/**
 * Every label spells the second-to-last host label it links to, alone or with the TLD
 * (`[Web3 Army](https://web3army.xyz/)`, `[Crypto Valley Jobs](https://cryptovalley.jobs/)`),
 * so it may stay English; a hyphenated domain never matches.
 */
function siteName(english: string[]): boolean {
  const links = [
    ...unitKey(english).matchAll(/(?<!!)\[([^\]]*)\]\(<?([^)\s>]*)/g),
  ]
  const spelled = (t: string) => t.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
  return (
    links.length > 0 &&
    links.every(([, label, url]) => {
      const host = url.match(/^https?:\/\/([^/:?#]+)/i)?.[1] ?? ""
      const [name, tld] = host.toLowerCase().split(".").slice(-2)
      return !!tld && [name, name + tld].includes(spelled(label))
    })
  )
}

/** Latin words of 3+ letters outside link targets, lowercased. */
const latinWords = (unit: string[]) =>
  new Set(
    (
      unitKey(unit)
        .replace(/\]\([^)]*\)/g, "]")
        .match(/[A-Za-z]{3,}/g) ?? []
    ).map((w) => w.toLowerCase())
  )

/**
 * Units not to keep because a short one (under the 60 characters
 * `ratiosAgree` judges) may sit in another order in the locale. A Latin word an
 * English short unit shares with the locale must sit in its own unit, or
 * nothing is kept; a short unit swapped with any unit of its kind must clearly
 * break their length ratios or be shown by shared words, or every short unit
 * and that partner go to the model. `names` (`nameItem`) hold nothing to move,
 * so they skip the swap test.
 */
function unprovenOrder(
  english: string[][],
  locale: string[][],
  names: Set<number>
): Set<number> {
  const short = english.flatMap((u, i) => (isShort(u) ? [i] : []))
  const all = new Set(english.keys())
  const words = locale.map(latinWords)
  const anywhere = new Set(words.flatMap((w) => [...w]))
  // A word proves order only when it tells the two units apart
  const separates = (i: number, k: number) => {
    const other = latinWords(english[k])
    return [...latinWords(english[i])].some(
      (w) => words[i].has(w) && !other.has(w)
    )
  }
  for (const i of short)
    if (
      [...latinWords(english[i])].some(
        (w) => anywhere.has(w) && !words[i].has(w)
      )
    )
      return all
  const out = new Set<number>()
  const len = (u: string[]) => Math.max(unitKey(u).length, 1)
  for (const i of short.filter((x) => !names.has(x)))
    for (let k = 0; k < english.length; k++) {
      if (k === i || names.has(k)) continue
      if (blockKind(english[i]) !== blockKind(english[k])) continue
      const [ei, ek, li, lk] = [
        english[i],
        english[k],
        locale[i],
        locale[k],
      ].map(len)
      const kept = Math.abs(Math.log(li / ei) - Math.log(lk / ek))
      const swapped = Math.abs(Math.log(lk / ei) - Math.log(li / ek))
      if (swapped - kept >= Math.log(1.3) || separates(i, k) || separates(k, i))
        continue
      out.add(k)
      for (const x of short) out.add(x)
    }
  return out
}

/**
 * Before a changed section goes to the model, swap each block or list item
 * English left byte-identical for a marker, and keep the locale's text for it
 * (known-patterns #130-#138); one whose English changed only in URLs is kept
 * with the URLs swapped (`substituteUrls`). The model translates only what
 * changed and keeps the markers; `restoreKeptBlocks` puts the locale's text
 * back by marker, so no unit is ever paired by guesswork. A section is left
 * whole unless the locale mirrors old English block for block. `reference`:
 * both with those markers, locale units the checks reject as TRANSLATE_ANEW_TAG.
 */
export function liftUnchangedBlocks(
  english: string,
  englishA: string,
  locale: string
): { prose: string; kept: string[]; reference?: SectionReference } {
  const [b, a, loc] = [english, englishA, locale].map(blocksOf)
  // Not mirrored (merged, split, or the next section's text, #139): no reference either
  if (!sameShapes(a, loc) || !ratiosAgree(a, loc))
    return { prose: english, kept: [] }
  const kept: string[] = []
  const keep = (lines: string[]) => {
    kept.push(unitKey(lines))
    return keepMarker(kept.length - 1)
  }
  const replaced = new Map<number, string[]>()
  // Old English and the locale share block indices (sameShapes)
  const refA = new Map<number, string[]>()
  const refLoc = new Map<number, string[]>()
  const keepWhole = (i: number, j: number, lines: string[]) => {
    const marker = keep(lines)
    replaced.set(j, [marker])
    refA.set(i, [marker])
    refLoc.set(i, [marker])
  }
  // A fence holds nothing to reword, and the reference must keep its marker
  const anew = (i: number) => {
    if (!hasProse(a[i]) || FENCE_LINE_RE.test(a[i][0])) return
    if (!refLoc.has(i)) refLoc.set(i, [TRANSLATE_ANEW_TAG])
  }
  const pairs = lcsPairs(a.map(unitKey), b.map(unitKey))
  const sameMarker = (x: string, y: string) =>
    x.match(MARKER_RE)?.[0] === y.match(MARKER_RE)?.[0]
  const { keeps: keepsA, unproven } = keepableUnits(a, loc)
  for (const [i, j] of pairs)
    if (!keepsA(i)) anew(i)
    else if (sameMarker(loc[i][0], b[j][0])) keepWhole(i, j, loc[i])
  const urlMoved = (x: string[], y: string[], l: string[]) =>
    substituteUrls(unitKey(x), unitKey(y), unitKey(l))?.split("\n") ?? null
  const gaps = gapPairs(pairs, a.length, b.length)
  for (const [i, j] of gaps) {
    const moved = urlMoved(a[i], b[j], loc[i])
    if (moved && keepsA(i) && sameMarker(loc[i][0], b[j][0])) {
      keepWhole(i, j, moved)
      continue
    }
    // A list with one changed item is a changed block: keep its other items
    if (!LIST_ITEM_RE.test(a[i][0]) || !LIST_ITEM_RE.test(b[j][0])) continue
    // A fence inside the list would hide items from the splitter
    if ([a[i], b[j], loc[i]].some((u) => u.some((l) => FENCE_LINE_RE.test(l))))
      continue
    const [ia, ib, iloc] = [a[i], b[j], loc[i]].map(listItems)
    if (!sameShapes(ia, iloc) || !ratiosAgree(ia, iloc)) continue
    const { keeps: keepsItem, unproven: itemUnproven } = keepableUnits(ia, iloc)
    // Per item, its replacement line: in English, old English and the locale
    const [keptItems, keptItemsA, locItems] = [0, 1, 2].map(
      () => new Map<number, string>()
    )
    const itemPairs = lcsPairs(ia.map(unitKey), ib.map(unitKey))
    const itemGaps = gapPairs(itemPairs, ia.length, ib.length)
    const candidates: Array<[number, number, string[] | null]> = [
      ...itemPairs.map(([x, y]): [number, number, string[]] => [x, y, iloc[x]]),
      ...itemGaps.map(([x, y]): [number, number, string[] | null] => [
        x,
        y,
        urlMoved(ia[x], ib[y], iloc[x]),
      ]),
    ]
    for (const [x, y, text] of candidates)
      if (
        text &&
        keepsItem(x) &&
        // Rebasing a multi-line item onto another marker would break its nesting
        (iloc[x].length === 1 || sameMarker(iloc[x][0], ib[y][0]))
      ) {
        const marker = keep(withMarker(text, ib[y][0]))
        keptItems.set(y, indentOf(ib[y][0]) + marker)
        keptItemsA.set(x, indentOf(ia[x][0]) + marker)
        locItems.set(x, indentOf(iloc[x][0]) + marker)
      }
    const anewItem = (x: number) => {
      if (hasProse(ia[x]) && !locItems.has(x))
        locItems.set(
          x,
          (iloc[x][0].match(MARKER_RE)?.[0] ?? "") + TRANSLATE_ANEW_TAG
        )
    }
    const pairedItems = new Set(itemPairs.map(([x]) => x))
    const itemGap = new Map(itemGaps.map(([x, y]) => [x, ib[y]]))
    for (const x of ia.keys())
      if (
        pairedItems.has(x)
          ? !keepsItem(x)
          : untrusted(ia[x], iloc[x], itemUnproven.has(x), itemGap.get(x))
      )
        anewItem(x)
    if (keptItems.size > 0) {
      replaced.set(j, markItems(ib, keptItems))
      refA.set(i, markItems(ia, keptItemsA))
    }
    if (locItems.size > 0) refLoc.set(i, markItems(iloc, locItems))
  }
  // Every unit English changed, in even gaps or not
  const paired = new Set(pairs.map(([i]) => i))
  const gap = new Map(gaps.map(([i, j]) => [i, b[j]]))
  for (const i of a.keys())
    if (!paired.has(i) && untrusted(a[i], loc[i], unproven.has(i), gap.get(i)))
      anew(i)
  return {
    prose: replaced.size ? spliceBlocks(english, replaced) : english,
    kept,
    reference: {
      english: spliceBlocks(englishA, refA),
      existing: spliceBlocks(locale, refLoc),
    },
  }
}

const indentOf = (line: string) => line.match(/^\s*/)?.[0] ?? ""

/** A changed unit's locale text the reference must not offer: still old or new English, unproven order or lost numbers. */
const untrusted = (
  english: string[],
  locale: string[],
  unproven: boolean,
  newEnglish?: string[]
) =>
  unproven ||
  stillEnglish(unitKey(english), unitKey(locale)) ||
  (!!newEnglish && stillEnglish(unitKey(newEnglish), unitKey(locale))) ||
  !numbersKept(english, locale)

/** List items with item `k` swapped for `lines.get(k)`. */
const markItems = (items: string[][], lines: Map<number, string>) =>
  items.flatMap((item, k) => {
    const line = lines.get(k)
    return line === undefined ? item : [line]
  })

/** `text` with block `j` (by `blockRanges`) replaced by `lifts.get(j)`. */
function spliceBlocks(text: string, lifts: Map<number, string[]>): string {
  if (lifts.size === 0) return text
  const lines = text.split("\n")
  const ranges = blockRanges(lines, 0, lines.length)
  for (let j = ranges.length - 1; j >= 0; j--) {
    const lift = lifts.get(j)
    if (lift) lines.splice(ranges[j][0], ranges[j][1] - ranges[j][0], ...lift)
  }
  return lines.join("\n")
}

/** Whether unit `i` may keep its locale text: in proven order and `keepable`. */
function keepableUnits(
  english: string[][],
  locale: string[][]
): { keeps: (i: number) => boolean; unproven: Set<number> } {
  const names = new Set(
    [...english.keys()].filter((i) => nameItem(english[i], locale[i]))
  )
  const own = ownTokens(english)
  const unproven = unprovenOrder(english, locale, names)
  return {
    keeps: (i) =>
      !unproven.has(i) && keepable(english[i], locale[i], own(i), names.has(i)),
    unproven,
  }
}

/** A block's link targets and code spans, sorted: SOV locales reorder them. */
const blockTokens = (block: string[]) =>
  blockFingerprint(block).split("\0").filter(Boolean).sort().join("\0")

/** Whether unit `i`'s links and code, as a set, are its alone among `units`. */
function ownTokens(units: string[][]): (i: number) => boolean {
  const sets = units.map(blockTokens)
  return (i) => sets.filter((t) => t === sets[i]).length === 1
}

const blockKind = (block: string[]) => blockShape(block).split(":")[0]

function tokenCounts(blocks: string[][]): Map<string, number> {
  const counts = new Map<string, number>()
  for (const b of blocks)
    for (const t of blockFingerprint(b).split("\0").filter(Boolean))
      counts.set(t, (counts.get(t) ?? 0) + 1)
  return counts
}

/** Every English number is in the locale block, which may write more (`100K` as `100 000`). */
export function numbersKept(english: string[], locale: string[]): boolean {
  const have = numbers(unitKey(locale)).split(" ")
  return numbers(unitKey(english))
    .split(" ")
    .filter(Boolean)
    .every((n) => {
      const i = have.indexOf(n)
      if (i !== -1) have.splice(i, 1)
      return i !== -1
    })
}

/** ratiosAgree needs two long blocks; a lone one still has to be of a translation's length. */
function lengthInBand(english: string[], locale: string[]): boolean {
  const en = unitKey(english).length
  const ratio = unitKey(locale).length / en
  return en < 60 || (ratio >= 0.2 && ratio <= 4)
}

const lineOffset = (lines: string[], line: number) =>
  lines.slice(0, line).reduce((n, l) => n + l.length + 1, 0)

/** Sections of `run` the locale carries headingless at the end of the section
 * before (known-patterns #139): the first one's index and each one's offset. */
function headinglessRun(
  region: string,
  offset: number,
  run: string[],
  prev: string[],
  sectionId: string
): { first: number; offsets: number[] } | null {
  const lines = region.split("\n")
  const ranges = blockRanges(lines, 0, lines.length)
  const units = ranges.map(([a, z]) => lines.slice(a, z))
  const english = run.map((body) => blocksOf(body.trim()))
  const prevBlocks = prev.map(blocksOf)
  // The predecessor keeps exactly the blocks English gives it, so none of its
  // own paragraphs (split, added or token-free) is taken for an orphan
  for (let s = 0; s < run.length; s++) {
    for (let e = run.length - 1; e >= s; e--) {
      const want = english.slice(s, e + 1)
      const flat = want.flat()
      const keep = units.length - flat.length
      const own = prevBlocks.filter((p) => p.length === keep)
      if (keep < 0 || own.length === 0) continue
      // Only links or code pin where a section starts: a section without them, or
      // a match opening on a block without them, is inserted whole instead
      if (want.some((sec) => sec.every((b) => blockTokens(b) === ""))) continue
      if (blockTokens(flat[0]) === "") continue
      const [rest, tail] = [units.slice(0, keep), units.slice(keep)]
      const matches = tail.every(
        (b, i) =>
          blockTokens(b) === blockTokens(flat[i]) &&
          blockKind(b) === blockKind(flat[i]) &&
          numbersKept(flat[i], b) &&
          lengthInBand(flat[i], b)
      )
      if (!matches) continue
      // What stays carries the predecessor's own links and code, and lengths scale alike
      const restTokens = tokenCounts(rest)
      const fits = own.some(
        (p) =>
          [...tokenCounts(p)].every(
            ([t, n]) => (restTokens.get(t) ?? 0) >= n
          ) && ratiosAgree([...p, ...flat], [...rest, ...tail])
      )
      if (!fits) continue
      let k = keep
      const offsets = want.map((section) => {
        const at = offset + lineOffset(lines, ranges[k][0])
        k += section.length
        return at
      })
      return { first: s, offsets }
    }
  }
  if (
    english[0].every((b) => blockTokens(b) === "") &&
    units.length > Math.min(...prevBlocks.map((p) => p.length))
  ) {
    console.warn(
      `  Section "${sectionId}" is new in English and has no links or code to tell whether the locale already carries it without a heading; inserting it whole`
    )
  }
  return null
}

const KEEP_LINE_RE = /^\s*<!-- KEEP_BLOCK_(0|[1-9]\d*) -->\s*$/
const CODE_LINE_RE = /^\s*<!-- CODE_BLOCK_(0|[1-9]\d*) -->\s*$/

/**
 * The shape of a section as tokens: kept and code markers, list items by
 * bullet, other text, and paragraph breaks. Breaks that change nothing
 * structural (around a fence marker, between sibling items) are dropped, and
 * a heading the model echoed on top is ignored (`assembleSection` strips it).
 */
function keepSkeleton(text: string): string {
  const lines = text.split("\n")
  while (lines.length && !lines[0].trim()) lines.shift()
  if (lines.length && /^#{1,6}\s/.test(lines[0])) lines.shift()
  const tokens: string[] = []
  for (const line of lines) {
    const keep = line.match(KEEP_LINE_RE)
    const code = line.match(CODE_LINE_RE)
    const item = line.match(/^\s*([-*+]|\d+[.)])\s/)
    const token = !line.trim()
      ? "|"
      : keep
        ? `K${keep[1]}`
        : code
          ? `C${code[1]}`
          : item
            ? `i${/\d/.test(item[1]) ? "1" : item[1]}`
            : "t"
    const last = tokens[tokens.length - 1]
    if ((token === "|" || token === "t") && last === token) continue
    tokens.push(token)
  }
  return tokens
    .filter((t, k) => {
      if (t !== "|") return true
      const [prev, next] = [tokens[k - 1], tokens[k + 1]]
      if (prev === undefined || next === undefined) return false
      if (prev.startsWith("C") || next.startsWith("C")) return false
      return !(prev.startsWith("i") && next.startsWith("i"))
    })
    .join(" ")
}

/**
 * Why a reply cannot be assembled from the section as sent, or null. Shared
 * by the re-send check and the restore, on the reply as returned (placeholders
 * unexpanded): kept and code markers in the same places, the same list items
 * and paragraph breaks, and no other KEEP_BLOCK text in any spelling.
 */
export function keptMarkerLoss(sent: string, reply: string): string | null {
  const stray = reply
    .split("\n")
    .find((l) => /keep_block/i.test(l) && !KEEP_LINE_RE.test(l))
  if (stray !== undefined)
    return `kept-paragraph marker not alone on its line: ${stray.trim().slice(0, 80)}`
  if (!sent.includes("KEEP_BLOCK"))
    return reply.includes("KEEP_BLOCK")
      ? "kept-paragraph marker in a section with nothing kept"
      : null
  const [want, got] = [keepSkeleton(sent), keepSkeleton(reply)]
  if (want === got) return null
  return `reply shape [${got.slice(0, 120)}] does not match the section sent [${want.slice(0, 120)}]`
}

/**
 * Put the locale's kept units back into a reply as returned, validated before
 * inline code, images and fences expand (those then run over the restored
 * text too, which holds no placeholders). Throws when `keptMarkerLoss` objects.
 */
export function restoreKeptBlocks(
  reply: string,
  keep: { kept: string[]; sent: string } | undefined,
  label: string
): string {
  const loss = keptMarkerLoss(keep?.sent ?? "", reply)
  if (loss) throw new Error(`${label}: ${loss}`)
  if (!keep) return reply
  return reply
    .split("\n")
    .map((line) => {
      const m = line.match(KEEP_LINE_RE)
      return m ? keep.kept[Number(m[1])] : line
    })
    .join("\n")
}

/** Index pairs of identical `a` and `b` lines in diff order. */
function sameLinePairs(a: string[], b: string[]): Array<[number, number]> {
  let head = 0
  while (head < a.length && head < b.length && a[head] === b[head]) head++
  let tail = 0
  while (
    tail < a.length - head &&
    tail < b.length - head &&
    a[a.length - 1 - tail] === b[b.length - 1 - tail]
  )
    tail++
  const [ma, mb] = [
    a.slice(head, a.length - tail),
    b.slice(head, b.length - tail),
  ]
  // The LCS table is quadratic: past this size the middle pairs nothing
  const middle =
    ma.length * mb.length > 4_000_000
      ? []
      : lcsPairs(ma, mb).map(([i, j]): [number, number] => [i + head, j + head])
  const ends = (n: number, from: (k: number) => [number, number]) =>
    Array.from({ length: n }, (_, k) => from(k))
  return [
    ...ends(head, (k) => [k, k]),
    ...middle,
    ...ends(tail, (k) => [a.length - tail + k, b.length - tail + k]),
  ]
}

/**
 * Lines of `baseline` (the locale file) whose English did not change from
 * `englishA` to `englishB`: frontmatter fields, whole sections, and blocks and
 * list items of changed sections where the locale mirrors old English.
 */
function unchangedEnglishLines(
  baseline: string,
  englishA: string,
  englishB: string
): Set<number> {
  const lines = baseline.split("\n")
  const out = new Set<number>()
  const add = (start: number, end: number) => {
    for (let i = start; i < end; i++) out.add(i)
  }
  const fmEnd =
    lines[0]?.trim() === "---"
      ? lines.findIndex((l, i) => i > 0 && l.trim() === "---")
      : -1
  if (fmEnd > 0) {
    const [fa, fb] = [englishA, englishB].map(
      (t) =>
        (parseFrontmatterDoc(t)?.doc.toJSON() ?? {}) as Record<string, unknown>
    )
    out.add(0)
    out.add(fmEnd)
    let key: string | null = null
    for (let i = 1; i < fmEnd; i++) {
      key = lines[i].match(/^([\w-]+):/)?.[1] ?? key
      if (key !== null && JSON.stringify(fa[key]) === JSON.stringify(fb[key]))
        out.add(i)
    }
  }
  const bodyStart = fmEnd > 0 ? fmEnd + 1 : 0
  const heads = scanHeadings(baseline).filter((h) => h.lineIdx >= bodyStart)
  const units = [
    {
      id: PREAMBLE_ID,
      start: bodyStart,
      end: heads[0]?.lineIdx ?? lines.length,
    },
    ...heads.map((h, k) => ({
      id: h.id,
      start: h.lineIdx,
      end: heads[k + 1]?.lineIdx ?? lines.length,
    })),
  ]
  const englishOf = (text: string, id: string) => {
    const range =
      id === PREAMBLE_ID ? preambleRange(text) : findSection(text, id)
    return range ? text.slice(range.start, range.end) : null
  }
  // A repeated id names more than one section: findSection sees only the first
  const once = (id: string) =>
    [baseline, englishA, englishB].every(
      (t) => scanHeadings(t).filter((h) => h.id === id).length <= 1
    )
  for (const { id, start, end } of units) {
    if (id === null || (id !== PREAMBLE_ID && !once(id))) continue
    const [ea, eb] = [englishA, englishB].map((t) => englishOf(t, id))
    if (ea === null || eb === null) continue
    if (ea.trimEnd() === eb.trimEnd()) {
      add(start, end)
      continue
    }
    const ranges = blockRanges(lines, start, end)
    const [a, b] = [ea, eb].map(blocksOf)
    const loc = ranges.map(([s, e]) => lines.slice(s, e))
    if (!sameShapes(a, loc) || !ratiosAgree(a, loc)) continue
    const pairs = lcsPairs(a.map(unitKey), b.map(unitKey))
    for (const [i] of pairs) add(...ranges[i])
    for (const [i, j] of gapPairs(pairs, a.length, b.length)) {
      if (!LIST_ITEM_RE.test(a[i][0]) || !LIST_ITEM_RE.test(b[j][0])) continue
      const [ia, ib] = [a[i], b[j]].map(listItems)
      const il = listItemRanges(loc[i])
      if (ia.length !== il.length) continue
      for (const [x] of lcsPairs(ia.map(unitKey), ib.map(unitKey)))
        add(ranges[i][0] + il[x][0], ranges[i][0] + il[x][1])
    }
  }
  return out
}

// Values YAML needs quoted, or would read as another type unquoted (`2`,
// `yes`, a date, `1:30`, empty): quoting them is a real fix, never cosmetic
const YAML_NEEDS_QUOTES_RE =
  /^[#&*!|>%@`'"[{?,-]|: | #|:$|^$|^[-+]?\d[\d_]*(?::[0-5]?\d)+(?:\.\d*)?$|^(?:[-+]?(?:\d[\d_]*(?:\.\d*)?|\.\d+)(?:e[-+]?\d+)?|0x[\da-f]+|0o[0-7]+|true|false|null|yes|no|on|off|y|n|~|[-+]?\.inf|\.nan|\d{4}-\d\d?-\d\d?(?:[Tt ].*)?)$/i

/**
 * The sanitizer's edit only changed an all-lowercase or all-caps parenthesized
 * abbreviation's case (`(l2)`) outside links, URLs and code; a frontmatter
 * line's quoting; or whitespace runs and trailing whitespace. Real fixes
 * (ICU apostrophes, hrefs, tags, brands, `Github`, `Eth2` outside parentheses)
 * differ in more and stand.
 */
function cosmeticEdit(
  before: string,
  after: string,
  frontmatter = false
): boolean {
  if (before === after) return false
  const unquote = (_: string, key: string, dq?: string, sq?: string) => {
    const value =
      dq !== undefined ? dq.replace(/\\(.)/g, "$1") : sq!.replace(/''/g, "'")
    return YAML_NEEDS_QUOTES_RE.test(value) ? _ : key + value
  }
  const norm = (t: string) => {
    const quoted = frontmatter
      ? t.replace(
          /^([\w-]+:\s+)(?:"((?:[^"\\]|\\.)*)"|'((?:[^']|'')*)')\s*$/,
          unquote
        )
      : t
    return quoted
      .replace(
        // `(L2s)` is the sanitizer's plural of `(l2s)`
        /(\]\([^)]*\)|https?:\/\/\S+|`[^`\n]*`)|\(([a-z0-9]{1,6}|[A-Z0-9]{1,6})(s?)\)/g,
        (_, opaque?: string, abbr?: string, plural?: string) =>
          opaque ?? `(${abbr!.toLowerCase()}${plural})`
      )
      .replace(/(?<=\S)[ \t]+(?=\S)/g, " ")
      .replace(/\s+$/, "")
  }
  return norm(before) === norm(after)
}

/**
 * Finish every incremental output: committed lines only cosmetically changed get
 * the locale's bytes back, and the file keeps the locale's ending unless English's moved.
 */
export function keepCommittedText(
  fileType: "markdown" | "json",
  before: string,
  after: string,
  baseline: string,
  baselineEnglish: string,
  english: string
): string {
  const out = restoreCommitted(
    fileType,
    before,
    after,
    baseline,
    baselineEnglish,
    english
  )
  const ending = (t: string) => t.match(/\n*$/)?.[0] ?? ""
  const wanted =
    ending(baselineEnglish) === ending(english)
      ? ending(baseline)
      : ending(english)
  return out && out.replace(/\n*$/, wanted)
}

/** A full output takes its English source's file ending: models often drop the final newline. */
export function matchTrailingNewline(output: string, english: string): string {
  if (!output) return output
  const wanted = english.match(/\n*$/)?.[0] ?? ""
  return output.replace(/\n*$/, wanted)
}

/** The sanitized output as committed: `keepCommittedText` given the file it replaces, else English's ending. */
export function finishOutput(
  fileType: "markdown" | "json",
  output: string,
  sanitized: string,
  english: string,
  baseline?: string,
  baselineEnglish?: string
): string {
  return baseline !== undefined && baselineEnglish !== undefined
    ? keepCommittedText(
        fileType,
        output,
        sanitized,
        baseline,
        baselineEnglish,
        english
      )
    : matchTrailingNewline(sanitized, english)
}

function restoreCommitted(
  fileType: "markdown" | "json",
  before: string,
  after: string,
  baseline: string,
  baselineEnglish: string,
  english: string
): string {
  if (fileType === "json") {
    let pre: Record<string, unknown>
    let post: Record<string, unknown>
    let base: Record<string, unknown>
    let enA: Record<string, unknown>
    let enB: Record<string, unknown>
    try {
      ;[pre, post, base, enA, enB] = [
        before,
        after,
        baseline,
        baselineEnglish,
        english,
      ].map((t) => JSON.parse(t))
    } catch {
      return after
    }
    const carried = carriedJsonValues(baselineEnglish, english, baseline)
    const committed = (k: string) =>
      Object.hasOwn(base, k)
        ? pre[k] === base[k] &&
          Object.hasOwn(enA, k) &&
          JSON.stringify(enA[k]) === JSON.stringify(enB[k])
        : carried.get(k) === pre[k]
    let changed = false
    for (const [k, v] of Object.entries(post)) {
      if (typeof v !== "string" || typeof pre[k] !== "string") continue
      if (!committed(k) || !cosmeticEdit(pre[k] as string, v)) continue
      post[k] = pre[k]
      changed = true
    }
    if (!changed) return after
    return JSON.stringify(post, null, 2) + (after.endsWith("\n") ? "\n" : "")
  }
  const [pre, post, base] = [before, after, baseline].map((t) => t.split("\n"))
  // Committed: paired by diff with a baseline line whose English is unchanged.
  // Section trims drop the trailing space of a kept unit's last line.
  const unchanged = unchangedEnglishLines(baseline, baselineEnglish, english)
  const trimmed = (lines: string[]) => lines.map((l) => l.trimEnd())
  const committed = new Map(
    sameLinePairs(trimmed(base), trimmed(pre))
      .filter(([x]) => unchanged.has(x))
      .map(([x, i]) => [i, x])
  )
  const fmEnd =
    pre[0]?.trim() === "---"
      ? pre.findIndex((l, i) => i > 0 && l.trim() === "---")
      : -1
  let open = false
  const code = pre.map((line) => {
    const fence = FENCE_LINE_RE.test(line)
    const inside = open || fence
    if (fence) open = !open
    return inside
  })
  const pairs = sameLinePairs(pre, post)
  for (const [i, j] of [
    ...pairs,
    ...gapPairs(pairs, pre.length, post.length),
  ]) {
    const x = committed.get(i)
    if (
      x !== undefined &&
      !code[i] &&
      cosmeticEdit(base[x], post[j], i < fmEnd)
    )
      post[j] = base[x]
  }
  return post.join("\n")
}
