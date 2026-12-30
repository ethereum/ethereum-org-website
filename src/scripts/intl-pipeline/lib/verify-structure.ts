/**
 * Structural fidelity checks for translated content -- the library half of
 * `verify-structure.ts`. Every check compares a translated file against its
 * English source and asserts an invariant that must hold regardless of target
 * language. Meaning is not checked, only structure.
 *
 * Kept free of `import.meta` and process-level code so the pipeline's
 * pre-commit gates (`lib/gates.ts`) and the unit tests can import it under a
 * CJS build; the CLI wrapper stays in `verify-structure.ts`.
 */

import path from "path"

import matter from "gray-matter"
import {
  isArgumentElement,
  isDateElement,
  isNumberElement,
  isPluralElement,
  isPoundElement,
  isSelectElement,
  isTagElement,
  isTimeElement,
  type MessageFormatElement,
  parse,
} from "@formatjs/icu-messageformat-parser"

import { extractComments } from "./llm/code-block-extractor"
import {
  FENCED_BLOCK_RE,
  fenceLanguage,
  IMAGE_RE,
  inlineCodeDrift,
  isProseAlt,
  PLACEHOLDER_RESIDUE_RE,
  PROSE_FENCE_TAGS,
  proseLineMask,
  replaceOutsideInlineCode,
} from "./shared-patterns"

/**
 * `error` -- a structural invariant that can never legitimately differ between
 * a source file and its translation. Always a defect; fails the gate.
 *
 * `warn` -- a coverage heuristic. A translation CAN legitimately be
 * byte-identical to English ("Maintenance" is a French word), so these are
 * reported for a human to judge and do not fail the gate.
 */
export type Severity = "error" | "warn"

export type Finding = {
  file: string
  check: string
  detail: string
  severity: Severity
  /**
   * The locale fence a finding is about, as `fenceIdentities` names it, so the
   * gate can recognize a fence the locale already had wrong after English
   * renumbered it.
   */
  key?: string
}

// --- helpers ---------------------------------------------------------------

/**
 * Each `<Flowchart>`'s list as nesting level plus whether the item opens with a
 * **bold** edge label: `remarkFlowchart` draws boxes, arrows and decisions from
 * exactly that, and throws when the list is gone.
 */
function flowchartShapes(src: string): string[] {
  return [...src.matchAll(/<Flowchart\b[^>]*>([\s\S]*?)<\/Flowchart>/g)].map(
    (m) => {
      const items = [
        ...m[1].matchAll(/^([ \t]*)(?:[-*+]|\d+[.)])[ \t]+(\*\*|__)?/gm),
      ]
      const indents = [...new Set(items.map((i) => i[1].length))].sort(
        (a, b) => a - b
      )
      return items
        .map((i) => `${indents.indexOf(i[1].length)}${i[2] ? "b" : ""}`)
        .join(" ")
    }
  )
}

/** Heading scan that ignores fenced code (a shell `# comment` is not a heading). */
function headings(src: string) {
  const out: {
    line: number
    level: number
    text: string
    anchor: string | null
  }[] = []
  const lines = src.split("\n")
  const prose = proseLineMask(lines)
  lines.forEach((line, i) => {
    if (!prose[i]) return
    const h = line.match(/^(#{1,6})\s+(.*)$/)
    if (!h) return
    const anchor = h[2].match(/\{#[^}]*\}/)
    out.push({
      line: i + 1,
      level: h[1].length,
      text: h[2].replace(/\s*\{#[^}]*\}\s*$/, "").trim(),
      anchor: anchor ? anchor[0] : null,
    })
  })
  return out
}

const multiset = (xs: string[]) => {
  const m = new Map<string, number>()
  for (const x of xs) m.set(x, (m.get(x) ?? 0) + 1)
  return m
}

function diffMultiset(a: string[], b: string[]) {
  const ma = multiset(a)
  const mb = multiset(b)
  const out: string[] = []
  for (const [k, n] of ma)
    if ((mb.get(k) ?? 0) !== n) out.push(`${k} (en=${n} tr=${mb.get(k) ?? 0})`)
  for (const [k, n] of mb) if (!ma.has(k)) out.push(`${k} (en=0 tr=${n})`)
  return out
}

const all = (src: string, re: RegExp) => [...src.matchAll(re)].map((m) => m[1])

/** Component tag names, opening and closing, in document order. */
const tags = (src: string) => all(src, /<\/?([A-Z][A-Za-z0-9]*)/g)
const fences = (src: string) => src.match(/```[\s\S]*?```/g) ?? []

type Fence = { language: string; body: string }

/** Fences with their language tag and body, in document order. */
function fenceBlocks(src: string): Fence[] {
  const out: Fence[] = []
  // FENCED_BLOCK_RE is a global regex shared across modules; reset lastIndex
  // so a previous caller's position cannot make this scan start mid-file.
  FENCED_BLOCK_RE.lastIndex = 0
  for (const m of src.matchAll(FENCED_BLOCK_RE)) {
    out.push({
      language: fenceLanguage(m[3] ?? m[7] ?? ""),
      body: m[4] ?? "",
    })
  }
  return out
}

/**
 * The part of a fence body that must be byte-identical to English.
 *
 * Comments are dropped: a translated code comment is wanted, not a defect, and
 * comparing them would bury the real signal under 8,431 corpus findings.
 * Trailing whitespace goes too -- invisible, and Prettier rewrites it per
 * file. What is left is the code, which no translation may touch.
 */
export const fenceBody = (body: string, language: string) =>
  extractComments(body, language)
    .strippedCode.split("\n")
    .map((l) => l.replace(/[ \t]+$/, ""))
    .filter((l) => l !== "")
    .join("\n")

/** A fence as its language tag, then its code (see `fenceBody`). */
const fenceIdentity = (f: Fence) =>
  `${f.language}\n${fenceBody(f.body, f.language)}`

/** Every fence, in document order. */
export const fenceIdentities = (src: string) =>
  fenceBlocks(src).map(fenceIdentity)

/** Every fence the model never translates, in document order. */
export const fenceCode = (src: string) =>
  fenceBlocks(src)
    .filter((f) => !PROSE_FENCE_TAGS.has(f.language))
    .map(fenceIdentity)

/** Headings outside fenced code. */
export const headingCount = (src: string) => headings(src).length
/** Internal link targets as the `internal-href` check counts them. */
export const hrefs = (src: string) => all(src, /(?:\]\(|href=")(\/[^)"\s]*)/g)
const images = (src: string) =>
  [...src.matchAll(IMAGE_RE)].map((m) => ({ alt: m[1], src: m[2] }))
const attrValues = (src: string, attr: string) =>
  all(src, new RegExp(`<[A-Z][A-Za-z0-9]*[^>]*?\\s${attr}="([^"]*)"`, "g"))

/** `{#}` in prose -- outside fenced code and outside inline code spans. */
function hasEmptyAnchor(src: string): boolean {
  const lines = src.split("\n")
  const prose = proseLineMask(lines)
  return lines.some((line, i) => {
    if (!prose[i] || !line.includes("{#}")) return false
    let found = false
    replaceOutsideInlineCode(line, (run) => {
      if (run.includes("{#}")) found = true
      return run
    })
    return found
  })
}

// --- markdown checks -------------------------------------------------------

export function verifyMarkdown(
  enSrc: string,
  trSrc: string,
  file: string
): Finding[] {
  const f: Finding[] = []
  const add = (
    check: string,
    detail: string,
    severity: Severity = "error",
    key?: string
  ) => f.push({ file, check, detail, severity, ...(key ? { key } : {}) })

  const eh = headings(enSrc)
  const th = headings(trSrc)

  if (eh.length !== th.length) {
    add("heading-count", `en=${eh.length} tr=${th.length}`)
  } else {
    // Level sequence must match exactly.
    const lvl = th.findIndex((h, i) => h.level !== eh[i].level)
    if (lvl !== -1)
      add(
        "heading-level",
        `heading ${lvl + 1} (line ${th[lvl].line}): en=h${eh[lvl].level} tr=h${th[lvl].level}`
      )

    // Each heading must carry its own English anchor -- this is the PR #19115 bug.
    th.forEach((h, i) => {
      if ((eh[i].anchor ?? null) !== (h.anchor ?? null))
        add(
          "heading-anchor",
          `line ${h.line}: expected ${eh[i].anchor ?? "(none)"}, found ${h.anchor ?? "(none)"}`
        )
    })
  }

  // Component tags: same names, same counts. Catches </ExpandableCard> -> </ButtonLink>
  // and any orphaned or duplicated closer.
  const tagDiff = diffMultiset(tags(enSrc), tags(trSrc))
  if (tagDiff.length) add("jsx-tags", tagDiff.join(", "))

  // A differing <Flowchart> count is already a jsx-tags finding.
  const efc = flowchartShapes(enSrc)
  const tfc = flowchartShapes(trSrc)
  if (efc.length === tfc.length)
    efc.forEach((shape, i) => {
      if (shape !== tfc[i])
        add(
          "flowchart-shape",
          `flowchart ${i + 1}: list nesting or **bold** edge labels differ from English`
        )
    })

  // Internal links must be byte-identical.
  const hrefDiff = diffMultiset(hrefs(enSrc), hrefs(trSrc))
  if (hrefDiff.length) add("internal-href", hrefDiff.join(", "))

  // Inline code is copied, not translated. A warning, so the gate ships the
  // file and the translation review restores the span from English.
  const code = inlineCodeDrift(enSrc, trSrc)
  const listed = (label: string, spans: string[]) => [
    ...spans.slice(0, 5).map((c) => `${label} ${c}`),
    ...(spans.length > 5 ? [`(+${spans.length - 5} more ${label})`] : []),
  ]
  if (code.missing.length || code.extra.length)
    add(
      "inline-code",
      [
        ...listed("missing", code.missing),
        ...listed("unexpected", code.extra),
      ].join(", "),
      "warn"
    )

  // Code fences must survive untouched.
  const ef = fences(enSrc)
  const tf = fences(trSrc)
  const eb = fenceBlocks(enSrc)
  const tb = fenceBlocks(trSrc)
  if (ef.length !== tf.length)
    add("code-fence-count", `en=${ef.length} tr=${tf.length}`)
  // A ~~~ fence, or one whose closing line no longer parses as a fence
  else if (eb.length !== tb.length)
    add("code-fence-count", `en=${eb.length} tr=${tb.length} parsed fences`)
  else {
    // Body-level comparison, not just the count. Only a prose-tagged fence
    // (```text and friends) is ever sent to the model, so any other fence
    // whose contents differ from English has been translated by accident --
    // the `clef` transcript whose `<path>` placeholder came back German.
    for (let i = 0; i < eb.length; i++) {
      if (eb[i].language !== tb[i].language) {
        add(
          "code-fence-lang",
          `fence ${i + 1}: en=\`${eb[i].language || "(none)"}\` tr=\`${tb[i].language || "(none)"}\``,
          "error",
          fenceIdentity(tb[i])
        )
        continue
      }
      if (PROSE_FENCE_TAGS.has(eb[i].language)) continue
      const lang = eb[i].language
      if (fenceBody(eb[i].body, lang) !== fenceBody(tb[i].body, lang))
        add(
          "code-fence-content",
          `fence ${i + 1} (\`${eb[i].language || "untagged"}\`) body differs from English`,
          "error",
          fenceIdentity(tb[i])
        )
    }
  }

  // Translatable attributes: same count, and none left identical to English
  // while the file was otherwise translated.
  for (const attr of ["title", "description"]) {
    const ea = attrValues(enSrc, attr)
    const ta = attrValues(trSrc, attr)
    if (ea.length !== ta.length) {
      add(`attr-count:${attr}`, `en=${ea.length} tr=${ta.length}`)
      continue
    }
    ta.forEach((v, i) => {
      if (v === ea[i] && /[A-Za-z]{3}/.test(v))
        add(`attr-untranslated:${attr}`, `${attr}="${v}"`, "warn")
    })
  }

  // Images: same count, every src (and title) byte-identical, and an alt
  // English gives is never emptied. Alt left identical to English only warns.
  // Paired by src, in order per src: the model may reorder images in a sentence.
  const eimg = images(enSrc)
  const timg = images(trSrc)
  // One finding per src: the incremental gate fails only findings the locale it
  // replaces did not have, so a combined one would let an old mismatch hide a new.
  for (const d of diffMultiset(
    eimg.map((i) => i.src),
    timg.map((i) => i.src)
  ))
    add("img-src", d)
  if (eimg.length !== timg.length)
    add("img-alt-count", `en=${eimg.length} tr=${timg.length}`)
  const enAlts = new Map<string, string[]>()
  for (const { alt, src } of eimg)
    enAlts.set(src, [...(enAlts.get(src) ?? []), alt])
  for (const { alt: v, src } of timg) {
    const en = enAlts.get(src)?.shift()
    if (en === undefined) continue
    if (en.trim() && !v.trim()) add("img-alt-empty", `image ${src}`)
    if (v === en && isProseAlt(v)) add("img-alt-untranslated", `"${v}"`, "warn")
  }

  // Headings left verbatim English (whole-block translation miss).
  if (eh.length === th.length) {
    const same = th.filter(
      (h, i) =>
        h.text === eh[i].text &&
        /[A-Za-z]{3}/.test(h.text) &&
        h.text.trim().split(/\s+/).length > 1
    )
    // A couple of identical headings can be legitimate (e.g. "Hardware");
    // a majority means the block was never translated.
    if (same.length > 2 && same.length >= th.length / 2)
      add(
        "headings-untranslated",
        `${same.length}/${th.length} headings identical to English`,
        "warn"
      )
  }

  // Frontmatter must parse, and every field must keep the SHAPE English gave it.
  // An unquoted YAML scalar containing ": " silently becomes a mapping, so a
  // summaryPoints entry turns into an object and React throws at render --
  // after a clean MDX compile, which is why compiling is not sufficient.
  let enFm: Record<string, unknown> | null = null
  let trFm: Record<string, unknown> | null = null
  try {
    enFm = matter(enSrc).data
  } catch {
    enFm = null // English broken: not this file's problem
  }
  try {
    trFm = matter(trSrc).data
  } catch (e) {
    add(
      "frontmatter-parse",
      e instanceof Error ? e.message.split("\n")[0] : String(e)
    )
  }
  if (enFm && trFm) {
    const shape = (v: unknown): string =>
      Array.isArray(v)
        ? "array"
        : v === null
          ? "null"
          : v instanceof Date
            ? "date"
            : typeof v
    for (const [k, ev] of Object.entries(enFm)) {
      if (!(k in trFm)) {
        add("frontmatter-missing-key", k)
        continue
      }
      const tv = trFm[k]
      if (shape(ev) !== shape(tv)) {
        add("frontmatter-shape", `${k}: en=${shape(ev)} tr=${shape(tv)}`)
        continue
      }
      // A translated string that parsed as an object is the colon-in-scalar bug.
      if (Array.isArray(ev) && Array.isArray(tv)) {
        if (ev.length !== tv.length)
          add(
            "frontmatter-array-length",
            `${k}: en=${ev.length} tr=${tv.length}`
          )
        tv.forEach((x, i) => {
          if (shape(x) !== shape(ev[i] ?? x))
            add(
              "frontmatter-shape",
              `${k}[${i}]: en=${shape(ev[i])} tr=${shape(x)}${
                shape(x) === "object"
                  ? ` -- unquoted YAML scalar containing ": "?`
                  : ""
              }`
            )
        })
      }
    }
  }

  // Placeholder residue must never reach shipped output.
  const residue = trSrc.match(PLACEHOLDER_RESIDUE_RE)
  if (residue) add("placeholder-residue", [...new Set(residue)].join(", "))

  // Empty {#} anchors break the MDX parser (KB pattern 23). Scoped to prose:
  // inside a fence or a code span the braces are literal text and parse fine,
  // and the sanitizer deliberately will not edit either -- a finding there
  // would be one nothing can repair.
  if (hasEmptyAnchor(trSrc)) add("empty-anchor", "found `{#}`")

  // A tag with attributes nested inside a JSX attribute value breaks parsing.
  const nested = trSrc.match(
    /\s(?:title|description)="[^"]*<[a-zA-Z][^>]*"[^>]*"/g
  )
  if (nested) add("nested-tag-in-attr", nested[0].slice(0, 80))

  return f
}

// --- json checks -----------------------------------------------------------

/**
 * What a message's placeholders look like, in the two ways worth comparing.
 *
 * Counting every occurrence -- the original implementation -- rejects correct
 * translations: a plural has one branch per CLDR category, so Czech
 * (one/few/other) repeats `{count}` three times where English (one/other)
 * repeats it twice, and the message is right in both. Comparing only the set
 * of names would then stop catching a genuinely dropped repeat in flat prose.
 * So names are compared as a set, and occurrences are counted only for names
 * that no plural or select branch uses.
 */
interface IcuShape {
  names: Set<string>
  /** Names used inside a plural/select branch, where counts are language-specific */
  inBranch: Set<string>
  /** Occurrences per name, branch contents and plural/select selectors excluded */
  flatCounts: Map<string, number>
  /** Selector uses per name outside any branch */
  selectors: Map<string, number>
  /** Of those, plurals rendering `#` in every branch that needs its number */
  numberSelectors: Map<string, number>
  /**
   * Per plural/select argument, the names each branch uses. Branch COUNTS are
   * language-specific, but a branch that silently drops a placeholder is a
   * defect the set comparison alone cannot see.
   */
  branchNames: Map<string, Map<string, Set<string>>>
}

function icuShape(message: string): IcuShape | null {
  const shape: IcuShape = {
    names: new Set(),
    inBranch: new Set(),
    flatCounts: new Map(),
    selectors: new Map(),
    numberSelectors: new Map(),
    branchNames: new Map(),
  }
  let ast: MessageFormatElement[]
  try {
    // ignoreTag: our strings carry HTML with attributes (`<a href="...">`),
    // which ICU tag syntax rejects -- 200 English strings fail to parse without
    // this. Tags are checked separately, below.
    ast = parse(message, { ignoreTag: true })
  } catch {
    return null
  }

  const record = (name: string, branch: boolean, selector = false) => {
    shape.names.add(name)
    if (branch) shape.inBranch.add(name)
    else if (selector)
      shape.selectors.set(name, (shape.selectors.get(name) ?? 0) + 1)
    else shape.flatCounts.set(name, (shape.flatCounts.get(name) ?? 0) + 1)
  }

  const walk = (nodes: MessageFormatElement[], branch: boolean): void => {
    for (const node of nodes) {
      if (
        isArgumentElement(node) ||
        isNumberElement(node) ||
        isDateElement(node) ||
        isTimeElement(node)
      ) {
        record(node.value, branch)
      } else if (isPluralElement(node) || isSelectElement(node)) {
        record(node.value, branch, true)
        if (
          !branch &&
          isPluralElement(node) &&
          Object.entries(node.options).every(
            ([n, o]) => IDIOMATIC_WITHOUT_NUMBER.has(n) || hasPound(o.value)
          )
        )
          shape.numberSelectors.set(
            node.value,
            (shape.numberSelectors.get(node.value) ?? 0) + 1
          )
        const perBranch =
          shape.branchNames.get(node.value) ?? new Map<string, Set<string>>()
        for (const [branchName, option] of Object.entries(node.options)) {
          walk(option.value, true)
          const names = namesIn(option.value)
          const seen = perBranch.get(branchName)
          perBranch.set(branchName, seen ? new Set([...seen, ...names]) : names)
        }
        shape.branchNames.set(node.value, perBranch)
      } else if (isTagElement(node)) {
        walk(node.children, branch)
      }
    }
  }
  walk(ast, false)
  return shape
}

function hasPound(nodes: MessageFormatElement[]): boolean {
  return nodes.some(
    (n) => isPoundElement(n) || (isTagElement(n) && hasPound(n.children))
  )
}

/** Placeholder names directly reachable in a branch body. */
function namesIn(nodes: MessageFormatElement[]): Set<string> {
  const out = new Set<string>()
  const visit = (ns: MessageFormatElement[]): void => {
    for (const n of ns) {
      if (
        isArgumentElement(n) ||
        isNumberElement(n) ||
        isDateElement(n) ||
        isTimeElement(n)
      ) {
        out.add(n.value)
      } else if (isPluralElement(n) || isSelectElement(n)) {
        out.add(n.value)
        for (const o of Object.values(n.options)) visit(o.value)
      } else if (isTagElement(n)) {
        visit(n.children)
      }
    }
  }
  visit(nodes)
  return out
}

/** HTML elements that never close, so they must not sit on the balance stack. */
const VOID_TAGS = new Set(["br", "hr", "img", "input", "meta", "link"])

/**
 * Tag names in order, opens and closes distinguished.
 *
 * Attributes are matched too: 213 English strings carry `<a href="...">`, and
 * seeing only their `</a>` made every one of them look unbalanced, which
 * silently skipped the balance check for the whole string.
 */
const bareTags = (s: string) =>
  [
    ...String(s).matchAll(/<(\/?)([a-zA-Z][a-zA-Z0-9]*)(\s[^<>]*?)?(\/?)>/g),
  ].map((m) => ({
    close: m[1] === "/",
    name: m[2],
    void: m[4] === "/" || VOID_TAGS.has(m[2].toLowerCase()),
  }))

/** True when every tag opens and closes in order. */
function tagsBalanced(s: string): boolean {
  const stack: string[] = []
  for (const t of bareTags(s)) {
    if (t.void) continue
    if (!t.close) stack.push(t.name)
    else if (stack.pop() !== t.name) return false
  }
  return stack.length === 0
}

/**
 * Plural categories whose wording commonly omits the number entirely.
 *
 * `two` is here for the dual: Arabic "سنتان" already means "two years", and
 * Slovenian and Hebrew behave the same way. Each of these categories matches
 * exactly one count, so the noun form carries it and the numeral is optional.
 * `few`, `many` and `other` cover ranges and genuinely need their number.
 */
const IDIOMATIC_WITHOUT_NUMBER = new Set([
  "zero",
  "one",
  "two",
  "=0",
  "=1",
  "=2",
])

const setsEqual = (a: Set<string>, b: Set<string>) =>
  a.size === b.size && [...a].every((x) => b.has(x))

const sorted = (xs: Iterable<string>) => [...xs].sort().join(",")

/** The ICU argument names a message uses, sorted; null when it does not parse. */
export const icuNames = (message: string) => {
  const shape = icuShape(message)
  return shape ? sorted(shape.names) : null
}

export function verifyJson(
  enRaw: string,
  trRaw: string,
  file: string
): Finding[] {
  const f: Finding[] = []
  const add = (check: string, detail: string, severity: Severity = "error") =>
    f.push({ file, check, detail, severity })

  let en: Record<string, unknown>
  let tr: Record<string, unknown>
  try {
    en = JSON.parse(enRaw)
  } catch {
    return f // English broken: not this file's problem
  }
  try {
    tr = JSON.parse(trRaw)
  } catch (e) {
    add("json-parse", e instanceof Error ? e.message : String(e))
    return f
  }

  const missing = Object.keys(en).filter((k) => !(k in tr))
  const extra = Object.keys(tr).filter((k) => !(k in en))
  if (missing.length)
    add(
      "json-missing-keys",
      `${missing.length}: ${missing.slice(0, 5).join(", ")}`
    )
  if (extra.length)
    add("json-extra-keys", `${extra.length}: ${extra.slice(0, 5).join(", ")}`)

  for (const k of Object.keys(en)) {
    if (!(k in tr)) continue
    const enStr = String(en[k])
    const trStr = String(tr[k])

    const a = icuShape(enStr)
    const b = icuShape(trStr)
    if (a === null) {
      // English does not parse: not this file's problem.
    } else if (b === null) {
      add("json-icu-parse", `${k}: translation is not valid ICU`)
    } else {
      if (!setsEqual(a.names, b.names))
        add(
          "json-placeholder",
          `${k}: en={${sorted(a.names)}} tr={${sorted(b.names)}}`
        )
      else {
        // `other` is mandatory in ICU and is the catch-all every unmatched
        // count falls back to, so a name missing from it is unambiguously
        // lost. A name missing from one of the language-specific branches is
        // not: Czech `few {roky}` for "2 years" is a defect, but `one {rok}`
        // for "a year" is idiomatic, so that is a warning for a human.
        for (const [arg, enBranches] of a.branchNames) {
          const trBranches = b.branchNames.get(arg)
          if (!trBranches) continue
          const enOther = enBranches.get("other")
          const trOther = trBranches.get("other")
          if (!enOther || !trOther) continue
          const lost = [...enOther].filter((n) => !trOther.has(n))
          if (lost.length)
            add(
              "json-plural-placeholder",
              `${k}: {${arg}} "other" branch drops ${lost.map((n) => `{${n}}`).join(", ")}`
            )
          for (const [branchName, names] of trBranches) {
            if (branchName === "other") continue
            const missing = [...enOther].filter((n) => !names.has(n))
            if (!missing.length) continue
            add(
              "json-plural-branch",
              `${k}: {${arg}} "${branchName}" branch omits ${missing.map((n) => `{${n}}`).join(", ")}`,
              // "a year" and "no years" read naturally without the numeral, so
              // those two are a human's call. Any other category -- few, many,
              // two, an =N selector, a select case -- wants its number.
              IDIOMATIC_WITHOUT_NUMBER.has(branchName) ? "warn" : "error"
            )
          }
        }

        for (const name of a.names) {
          // A name a plural branch uses repeats once per CLDR category, which
          // is language-specific; only flat occurrences are comparable.
          if (a.inBranch.has(name) || b.inBranch.has(name)) continue
          const count = a.flatCounts.get(name) ?? 0
          const got = b.flatCounts.get(name) ?? 0
          // A selector may repeat for agreement (hi/ta select noun and verb on
          // {count}) or become a plain {count} in a plural-less language (ja),
          // so without a translated selector each English one needs a plain use.
          // A plural rendering `#` where it needs the number shows it (pl/ru).
          const enSel = a.selectors.get(name) ?? 0
          const ok = b.selectors.has(name)
            ? got + (b.numberSelectors.get(name) ?? 0) >= count &&
              got <= count + enSel
            : got >= count + Math.min(enSel, 1) && got <= count + enSel
          if (!ok)
            add(
              "json-placeholder",
              `${k}: {${name}} appears ${count}x in en, ${got}x in tr`
            )
        }
      }

      const enTags = new Set(bareTags(enStr).map((t) => t.name))
      const trTags = new Set(bareTags(trStr).map((t) => t.name))
      if (!setsEqual(enTags, trTags))
        add("json-tag", `${k}: en=<${sorted(enTags)}> tr=<${sorted(trTags)}>`)
      else if (tagsBalanced(enStr) && !tagsBalanced(trStr))
        add("json-tag-unbalanced", k)
    }

    if (/HTML-PLACEHOLDER/i.test(trStr)) add("placeholder-residue", k)
  }
  return f
}

/** Map a translated path to its English counterpart, or null if there is none. */
export function englishCounterpart(file: string): string | null {
  let m = file.match(/^(.*\/)?public\/content\/translations\/[^/]+\/(.*)$/)
  if (m) return path.join("public/content", m[2])
  m = file.match(/^(.*\/)?src\/intl\/([^/]+)\/(.*\.json)$/)
  if (m && m[2] !== "en") return path.join("src/intl/en", m[3])
  return null
}
