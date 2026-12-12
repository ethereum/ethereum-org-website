/**
 * Pre-commit gates for translated output.
 *
 * Until now nothing between the model and the commit checked structure, so
 * anchors slid, closers were renamed and unquoted YAML shipped, and the first
 * thing to notice was the Netlify build. These run on the exact bytes about to
 * be recorded; a failure fails the task, the manifest is not stamped, and the
 * pair is retried next run (or quarantined once it repeats).
 *
 * Structure is judged against `verify-structure.ts`, the same checks the review
 * tooling runs. Incremental output is held to "no worse than the locale it
 * replaces" -- roughly a fifth of the corpus already carries pre-existing
 * errors, and an absolute bar would freeze those files forever. Full
 * translations start from nothing, so they get the absolute bar.
 */

import * as fs from "fs"
import * as path from "path"

import matter from "gray-matter"

import { escapeHeadingIds } from "../../../lib/md/escapeHeadingIds"

import { RunFuseExceededError } from "./llm/cost-meter"
import { TRANSLATABLE_ATTRIBUTES } from "./shared-patterns"
import {
  fenceIdentities,
  type Finding,
  headingCount,
  verifyJson,
  verifyMarkdown,
} from "./verify-structure"

export interface GateInput {
  destPath: string
  fileType: "markdown" | "json"
  /** Current English source */
  english: string
  /** The content about to be committed */
  output: string
  /** The locale file being replaced; absent for a first translation */
  baseline?: string
  /** The English `baseline` was translated from (its manifest's commit) */
  baselineEnglish?: string
  mode: "incremental" | "full"
}

export interface GateResult {
  ok: boolean
  failures: string[]
}

/** Strip line numbers so a finding matches itself after lines shift. */
const identity = (f: Finding) =>
  `${f.check}: ${f.detail.replace(/\bline \d+/g, "line N")}`

const countBy = (fs: Finding[]) => {
  const m = new Map<string, number>()
  for (const f of fs) m.set(f.check, (m.get(f.check) ?? 0) + 1)
  return m
}

/**
 * Structural findings the output introduces. Incremental: a finding counts only
 * if the baseline did not already have it and the check's error count grew.
 * Full: every error counts.
 *
 * Fences and the heading count are judged against the baseline's own English
 * (`baselineEnglish`) instead: against current English a fence that merely
 * trails an English edit looks like an old defect, so stale code would pass,
 * and English adding or deleting fences and sections renumbers a defect the
 * locale already had without making it new. A fence whose code English has
 * elsewhere is out of place, not wrong (subsections English reordered).
 */
export function structuralRegressions(input: GateInput): string[] {
  const verify = input.fileType === "json" ? verifyJson : verifyMarkdown
  const errors = (english: string, output: string) =>
    verify(english, output, input.destPath).filter(
      (f) => f.severity === "error"
    )
  const after = errors(input.english, input.output)
  if (input.mode === "full" || input.baseline === undefined) {
    return after.map(identity)
  }
  const own = input.baselineEnglish ?? input.english

  // Fences English-B has somewhere: right code, only out of place
  const englishFences = new Set(fenceIdentities(input.english))
  // Baseline fences no fence of its own English matches (tag and code)
  const broken = new Map<string, number>()
  for (const id of fenceIdentities(input.baseline))
    broken.set(id, (broken.get(id) ?? 0) + 1)
  for (const id of fenceIdentities(own))
    if (broken.get(id)) broken.set(id, (broken.get(id) ?? 0) - 1)

  // A locale short of (or over) its own English by n headings may stay so
  const gap = (english: string, locale: string) =>
    headingCount(english) - headingCount(locale)
  const ownGap = gap(own, input.baseline)
  const outGap = gap(input.english, input.output)
  const knownGap =
    Math.sign(outGap) === Math.sign(ownGap) &&
    Math.abs(outGap) <= Math.abs(ownGap)

  const positional = (f: Finding) => !f.key && f.check !== "heading-count"
  const before = errors(input.english, input.baseline).filter(positional)
  const known = new Set(before.map(identity))
  const beforeCounts = countBy(before)
  const afterCounts = countBy(after.filter(positional))
  return after
    .filter((f) => {
      if (f.key) {
        if (englishFences.has(f.key)) return false
        const left = broken.get(f.key) ?? 0
        if (left > 0) broken.set(f.key, left - 1)
        return left === 0
      }
      if (f.check === "heading-count") return !knownGap
      return (
        !known.has(identity(f)) &&
        (afterCounts.get(f.check) ?? 0) > (beforeCounts.get(f.check) ?? 0)
      )
    })
    .map(identity)
}

/** Every key path in a JSON document, `a.b.c` style, arrays by index. */
export function jsonKeyPaths(value: unknown, prefix = ""): string[] {
  if (value === null || typeof value !== "object") return []
  const out: string[] = []
  if (Array.isArray(value)) {
    value.forEach((v, i) => {
      const p = `${prefix}[${i}]`
      out.push(p, ...jsonKeyPaths(v, p))
    })
    return out
  }
  for (const [k, v] of Object.entries(value)) {
    const p = prefix ? `${prefix}.${k}` : k
    out.push(p, ...jsonKeyPaths(v, p))
  }
  return out
}

/** Nested key parity: top-level checks miss a key dropped inside a namespace. */
export function jsonDeepParity(english: string, output: string): string[] {
  let en: unknown
  let out: unknown
  try {
    en = JSON.parse(english)
  } catch {
    return []
  }
  try {
    out = JSON.parse(output)
  } catch (e) {
    return [`json-parse: ${e instanceof Error ? e.message : String(e)}`]
  }
  const a = new Set(jsonKeyPaths(en))
  const b = new Set(jsonKeyPaths(out))
  const missing = [...a].filter((k) => !b.has(k))
  const extra = [...b].filter((k) => !a.has(k))
  const failures: string[] = []
  if (missing.length)
    failures.push(
      `json-missing-paths: ${missing.length} (${missing.slice(0, 5).join(", ")})`
    )
  if (extra.length)
    failures.push(
      `json-extra-paths: ${extra.length} (${extra.slice(0, 5).join(", ")})`
    )
  return failures
}

interface MdxChain {
  serialize: typeof import("next-mdx-remote/serialize").serialize
  remarkPlugins: unknown[]
}
let mdxChain: Promise<MdxChain> | null = null

/**
 * The parsing half of the site's MDX setup (`src/lib/md/compile.ts`): the same
 * heading-id escape and the same syntax-shaping remark plugins. The site's ToC
 * and JSX-preserve passes and the image pass run on the parsed tree and cannot
 * make a file fail or pass parsing, so they are left out; they also pull in
 * ESM-only deps the CJS test build cannot load.
 *
 * The packages themselves are ESM-only (next-mdx-remote/serialize with
 * top-level await), so they are imported lazily -- the same reason the
 * sanitizer imports franc-min dynamically.
 */
function loadMdxChain(): Promise<MdxChain> {
  mdxChain ??= (async () => {
    const [
      { serialize },
      { default: remarkGfm },
      { default: remarkHeadingId },
      { default: remarkSlug },
    ] = await Promise.all([
      import("next-mdx-remote/serialize"),
      import("remark-gfm"),
      import("remark-heading-id"),
      import("rehype-slug"),
    ])
    return {
      serialize,
      remarkPlugins: [remarkGfm, remarkHeadingId, remarkSlug],
    }
  })()
  return mdxChain
}

/**
 * Compile with the site's parser setup. The frontmatter is parsed too, so an
 * unquoted `key: a: b` fails here as well.
 */
export async function mdxCompileError(
  markdown: string
): Promise<string | null> {
  const chain = await loadMdxChain()
  try {
    await chain.serialize(escapeHeadingIds(markdown), {
      parseFrontmatter: true,
      mdxOptions: { remarkPlugins: chain.remarkPlugins },
    } as never)
    return null
  } catch (e) {
    const lines = (e instanceof Error ? e.message : String(e)).split("\n")
    // next-mdx-remote prefixes a one-line banner; the parser's message follows
    return (lines.find((l, i) => i > 0 && l.trim()) ?? lines[0]).trim()
  }
}

function frontmatterData(markdown: string): Record<string, unknown> {
  try {
    return matter(markdown).data
  } catch {
    return {}
  }
}

/**
 * Translatable frontmatter strings an incremental run shipped in English where
 * the locale had a translation (known-patterns #120, #132).
 */
export function englishFrontmatter(input: GateInput): string[] {
  if (input.fileType !== "markdown" || input.mode !== "incremental") return []
  if (input.baseline === undefined) return []
  const [en, out, base] = [input.english, input.output, input.baseline].map(
    frontmatterData
  )
  const baseEn = frontmatterData(input.baselineEnglish ?? input.english)
  return TRANSLATABLE_ATTRIBUTES.filter((key) => {
    const value = en[key]
    return (
      typeof value === "string" &&
      // A one-word name (`EVM`, `Pectra`) rightly stays as it is
      /\p{L}\S*\s+\S*\p{L}/u.test(value.trim()) &&
      out[key] === value &&
      typeof base[key] === "string" &&
      base[key] !== value &&
      base[key] !== baseEn[key]
    )
  }).map((key) => `frontmatter-english: ${key}`)
}

/** New JSON keys shipped in English though the locale translated them under a removed key (PR #20137). */
export function renamedJsonEnglish(input: GateInput): string[] {
  if (input.fileType !== "json" || input.mode !== "incremental") return []
  if (input.baseline === undefined || input.baselineEnglish === undefined)
    return []
  const [en, out, base, baseEn] = [
    input.english,
    input.output,
    input.baseline,
    input.baselineEnglish,
  ].map(flatStrings)
  const removed = Object.keys(baseEn).filter((k) => !Object.hasOwn(en, k))
  const sameEnglish = (k: string) =>
    removed.filter((r) => baseEn[r] === en[k] && Object.hasOwn(base, r))
  return Object.keys(en)
    .filter(
      (k) =>
        !Object.hasOwn(baseEn, k) &&
        out[k] === en[k] &&
        sameEnglish(k).some((r) => base[r] !== en[k]) &&
        // A locale that kept the English under one of them may rightly do so
        !sameEnglish(k).some((r) => base[r] === en[k])
    )
    .map((k) => `json-renamed-english: ${k}`)
}

/** Structure errors that keep a locale file from being seeded as current. */
export function seedErrors(
  fileType: "markdown" | "json",
  english: string,
  locale: string,
  destPath: string
): string[] {
  const verify = fileType === "json" ? verifyJson : verifyMarkdown
  const errors = verify(english, locale, destPath)
    .filter((f) => f.severity === "error")
    .map((f) => `${f.check}: ${f.detail}`)
  if (fileType === "json" && errors.length === 0) {
    const untranslated = untranslatedShare(english, locale)
    if (untranslated !== null) errors.push(untranslated)
  }
  return errors
}

/**
 * A JSON file still mostly in English: half or more of its multi-word string
 * values equal the English. A few equal values (names) are normal.
 */
function untranslatedShare(english: string, locale: string): string | null {
  const leaves = (value: unknown, out: Map<string, string>, path = "") => {
    if (typeof value === "string") out.set(path, value)
    else if (value && typeof value === "object")
      for (const [k, v] of Object.entries(value))
        leaves(v, out, path ? `${path}.${k}` : k)
    return out
  }
  const [en, loc] = [english, locale].map((t) =>
    leaves(JSON.parse(t), new Map())
  )
  const prose = [...en].filter(([, v]) => /\p{L}\S*\s+\S*\p{L}/u.test(v))
  const same = prose.filter(([k, v]) => loc.get(k) === v)
  if (prose.length === 0 || same.length * 2 < prose.length) return null
  return `untranslated: ${same.length} of ${prose.length} multi-word values equal the English (${same
    .slice(0, 3)
    .map(([k]) => k)
    .join(", ")})`
}

export async function runGates(input: GateInput): Promise<GateResult> {
  const failures: string[] = []

  for (const f of structuralRegressions(input)) failures.push(`structure ${f}`)
  for (const f of englishFrontmatter(input)) failures.push(`structure ${f}`)
  for (const f of renamedJsonEnglish(input)) failures.push(`structure ${f}`)

  if (input.fileType === "markdown") {
    const err = await mdxCompileError(input.output)
    if (err) failures.push(`mdx ${err}`)
  } else {
    for (const f of jsonDeepParity(input.english, input.output))
      failures.push(`structure ${f}`)
  }

  return { ok: failures.length === 0, failures }
}

/** JSON checks whose finding names one message and nothing outside it. */
const PER_KEY_CHECKS =
  "json-placeholder|json-plural-placeholder|json-plural-branch|json-icu-parse|json-tag|json-tag-unbalanced|placeholder-residue|json-renamed-english"
const PER_KEY_RE = new RegExp(`^structure (?:${PER_KEY_CHECKS}): ([^\\s:]+)`)

/**
 * The JSON keys a failed gate names, when every failure is confined to one
 * message: re-requesting those keys alone can pass the file, where failing it
 * would discard the whole translation (run 46553443032 lost ~$7 to one key).
 * Null when any failure is file-level.
 */
export function rerequestableKeys(failures: string[]): string[] | null {
  const keys = new Set<string>()
  for (const f of failures) {
    const key = f.match(PER_KEY_RE)?.[1]
    if (!key) return null
    keys.add(key)
  }
  return keys.size ? [...keys] : null
}

/** The JSON keys any per-key failure names. */
function failureKeys(failures: string[]): Set<string> {
  return new Set(failures.flatMap((f) => f.match(PER_KEY_RE)?.[1] ?? []))
}

/** The English messages for `keys`, as a JSON document; null when none exist. */
export function englishSubset(english: string, keys: string[]): string | null {
  const en = JSON.parse(english) as Record<string, unknown>
  const found = keys.filter((k) => typeof en[k] === "string")
  if (!found.length) return null
  return JSON.stringify(
    Object.fromEntries(found.map((k) => [k, en[k]])),
    null,
    2
  )
}

/** `output` with each of `keys` that `fresh` translated replaced by it. */
export function mergeKeys(
  output: string,
  fresh: string,
  keys: string[]
): string {
  const merged = JSON.parse(output) as Record<string, unknown>
  const values = JSON.parse(fresh) as Record<string, unknown>
  for (const k of keys) if (typeof values[k] === "string") merged[k] = values[k]
  return JSON.stringify(merged, null, 2)
}

/**
 * A new or changed JSON value still equal to its English fails the file once
 * more than this share of such values (that should be translated) stayed
 * English after the re-request, and at least `ENGLISH_VALUES_MIN` did.
 */
export const ENGLISH_VALUES_MAX_SHARE = 0.08
export const ENGLISH_VALUES_MIN = 3

/** Units that stay as written in every locale (`2 gwei`) */
const UNIT_WORDS = new Set(["gwei", "wei", "ether", "eth"])

/** Words of a JSON message outside ICU syntax, tags, URLs and inline code. */
function messageWords(value: string): string[] {
  const prose = value
    .replace(/`[^`]*`/g, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/\bhttps?:\/\/\S+|\b[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}\b/g, " ")
    .replace(/\{\s*[\w.-]+\s*\}/g, " ")
    .replace(/\{\s*[\w.-]+\s*,\s*\w+\s*,/g, " ")
    .replace(/(?:=\d+|[\w-]+)\s*\{/g, " ")
  return (prose.match(/[\w.@]+/g) ?? [])
    .map((w) => w.replace(/^\.+|\.+$/g, ""))
    .filter((w) => !/^\d/.test(w) && !UNIT_WORDS.has(w.toLowerCase()))
}

/**
 * A value whose English text needs translating: a lowercase word of 4+
 * letters. Names, tickers, units and identifiers (`ETH`, `Gwei`, `blockHash`)
 * have none, and may rightly stay English.
 */
export function shouldBeTranslated(value: string): boolean {
  return messageWords(value).some((w) => /^[a-z]{4,}$/.test(w))
}

/**
 * Looser test for the re-request: any word of 4+ letters, so a capitalized
 * one-word term (`Liquidity`) is asked for again, though it can't fail a file.
 */
export function mayBeTranslated(value: string): boolean {
  return messageWords(value).some((w) => /^[A-Z]?[a-z]{3,}$/.test(w))
}

function flatStrings(json: string): Record<string, string> {
  const out: Record<string, string> = {}
  try {
    for (const [k, v] of Object.entries(JSON.parse(json)))
      if (typeof v === "string") out[k] = v
  } catch {
    // An unparseable document has no values to compare
  }
  return out
}

/**
 * Keys of the messages this run translates: unchanged ones (English equal to
 * `baselineEnglish`, and present in `baseline`) are the locale's, not this
 * run's output. Without `baselineEnglish` every message is new.
 */
export function changedJsonKeys(opts: {
  english: string
  baseline?: string
  baselineEnglish?: string
}): string[] {
  const en = flatStrings(opts.english)
  const before = opts.baselineEnglish ? flatStrings(opts.baselineEnglish) : null
  const baseline = opts.baseline ? flatStrings(opts.baseline) : {}
  return Object.keys(en).filter(
    (k) => !(before && before[k] === en[k] && k in baseline)
  )
}

/** Of {@link changedJsonKeys}, those `output` left identical to English. */
export function untranslatedJsonKeys(opts: {
  english: string
  output: string
  baseline?: string
  baselineEnglish?: string
  test?: (value: string) => boolean
}): { keys: string[]; candidates: number } {
  const en = flatStrings(opts.english)
  const out = flatStrings(opts.output)
  const test = opts.test ?? shouldBeTranslated
  const candidates = changedJsonKeys(opts).filter((k) => test(en[k]))
  return {
    keys: candidates.filter((k) => out[k] === en[k]),
    candidates: candidates.length,
  }
}

const keptByLocale = new Map<string, Map<string, Set<string>>>()

/**
 * English texts (lowercased) a locale's committed JSON keeps unchanged under
 * some key: loanwords like `Hard fork` in it/cs. Read once per locale.
 * `exclude` (a file name) leaves out the file being translated, so a lost
 * batch already committed there does not excuse itself.
 */
export function keptEnglishInLocale(
  root: string,
  locale: string,
  exclude?: string
): Set<string> {
  const cacheKey = `${root}\0${locale}`
  let byFile = keptByLocale.get(cacheKey)
  if (!byFile) {
    byFile = new Map()
    const dir = path.join(root, "src/intl", locale)
    for (const file of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
      const enPath = path.join(root, "src/intl/en", file)
      if (!file.endsWith(".json") || !fs.existsSync(enPath)) continue
      const en = flatStrings(fs.readFileSync(enPath, "utf8"))
      const loc = flatStrings(fs.readFileSync(path.join(dir, file), "utf8"))
      const kept = new Set<string>()
      for (const [k, v] of Object.entries(en))
        if (loc[k] === v) kept.add(v.toLowerCase())
      byFile.set(file, kept)
    }
    keptByLocale.set(cacheKey, byFile)
  }
  const kept = new Set<string>()
  for (const [file, values] of byFile)
    if (file !== exclude) for (const v of values) kept.add(v)
  return kept
}

/** Glossary terms (lowercased) the locale writes exactly as in English. */
export function keptEnglishInGlossary(
  glossary: Map<string, string>
): Set<string> {
  return new Set(
    [...glossary]
      .filter(([term, form]) => term.toLowerCase() === form.toLowerCase())
      .map(([term]) => term.toLowerCase())
  )
}

interface EnglishCheck {
  english: string
  output: string
  baseline?: string
  baselineEnglish?: string
  /** English texts (lowercased) the locale rightly keeps in English */
  kept?: Set<string>
}

/**
 * Values that may rightly stay English: kept so by the glossary or elsewhere
 * in the locale (`kept`), or under another key of the file being replaced.
 */
function keptEnglish(opts: EnglishCheck): (value: string) => boolean {
  const en = opts.baselineEnglish ? flatStrings(opts.baselineEnglish) : {}
  const base = opts.baseline ? flatStrings(opts.baseline) : {}
  const precedent = new Set(
    Object.keys(en)
      .filter((k) => base[k] === en[k])
      .map((k) => en[k].toLowerCase())
  )
  return (value) => {
    const v = value.toLowerCase()
    return precedent.has(v) || !!opts.kept?.has(v)
  }
}

/** The gate finding for too many new values left in English, or null. */
export function englishValuesFailure(opts: EnglishCheck): string | null {
  const kept = keptEnglish(opts)
  const { keys, candidates } = untranslatedJsonKeys({
    ...opts,
    test: (value) => shouldBeTranslated(value) && !kept(value),
  })
  if (
    keys.length < ENGLISH_VALUES_MIN ||
    keys.length <= candidates * ENGLISH_VALUES_MAX_SHARE
  )
    return null
  return `structure json-english: ${keys.length} of ${candidates} new values equal the English (${keys
    .slice(0, 5)
    .join(", ")})`
}

type Tokens = { input: number; output: number }

/**
 * Sanitize and gate `content`. A JSON file gets one re-request for the keys
 * the gate rejects on per-key findings and the new or changed values left
 * identical to English (a lost batch, known-patterns #140), and is gated
 * again. Throws GateError with the gate's findings when the bytes must not be
 * committed. A re-request that fails, or whose re-gate throws, leaves the
 * pre-retry content and verdict; a cost-guard abort is rethrown.
 */
export async function gateWithRerequest(opts: {
  destPath: string
  fileType: "markdown" | "json"
  english: string
  content: string
  /** The locale file being replaced and the English it was translated from */
  baseline?: string
  baselineEnglish?: string
  /** English texts (lowercased) the locale rightly keeps; asked for only when needed */
  keptEnglish?: () => Promise<Set<string>>
  sanitize: (text: string) => Promise<string>
  gate: (text: string) => Promise<GateResult>
  /** Translate a JSON document of English messages; null when no LLM is available */
  translate:
    | ((json: string) => Promise<{ content: string; tokens: Tokens }>)
    | null
  onRerequest?: (keys: string[]) => void
  onRerequestError?: (message: string) => void
}): Promise<{ content: string; tokens: Tokens }> {
  const tokens = { input: 0, output: 0 }
  const json = opts.fileType === "json"
  let content = await opts.sanitize(opts.content)
  let result = await opts.gate(content)
  const anyEnglish =
    json &&
    untranslatedJsonKeys({
      english: opts.english,
      output: content,
      baseline: opts.baseline,
      baselineEnglish: opts.baselineEnglish,
      test: mayBeTranslated,
    }).keys.length > 0
  const kept =
    anyEnglish && opts.keptEnglish ? await opts.keptEnglish() : undefined
  const against = (output: string): EnglishCheck => ({
    english: opts.english,
    output,
    baseline: opts.baseline,
    baselineEnglish: opts.baselineEnglish,
    kept,
  })
  const gateKeys = !result.ok && json ? rerequestableKeys(result.failures) : []
  // A Title Case value is as often a name as a term: asked for again only
  // when the file looks like a lost batch, not for a stray `Signal`
  const lostBatch =
    anyEnglish && englishValuesFailure(against(content)) !== null
  const isKept = keptEnglish(against(content))
  const loose = lostBatch ? mayBeTranslated : shouldBeTranslated
  const englishKeys =
    anyEnglish && gateKeys
      ? untranslatedJsonKeys({
          ...against(content),
          test: (value) => loose(value) && !isKept(value),
        }).keys.filter((k) => !gateKeys.includes(k))
      : []
  const keys = gateKeys ? [...gateKeys, ...englishKeys] : []
  const subset = keys.length ? englishSubset(opts.english, keys) : null
  if (subset && opts.translate) {
    opts.onRerequest?.(keys)
    try {
      const fresh = await opts.translate(subset)
      tokens.input += fresh.tokens.input
      tokens.output += fresh.tokens.output
      let next = await opts.sanitize(mergeKeys(content, fresh.content, keys))
      let nextResult = await opts.gate(next)
      // An English value the retry broke goes back: it never makes a file worse
      const named = failureKeys(nextResult.failures)
      const broken = englishKeys.filter((k) => named.has(k))
      if (broken.length) {
        next = await opts.sanitize(mergeKeys(next, content, broken))
        nextResult = await opts.gate(next)
      }
      content = next
      result = nextResult
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      if (err instanceof RunFuseExceededError || /\[cost-guard\]/.test(message))
        throw err
      // The pre-retry bytes and verdict stand, so the pair is classed by those
      opts.onRerequestError?.(message)
    }
  }
  const failures = [...result.failures]
  const untranslated = json ? englishValuesFailure(against(content)) : null
  if (untranslated) failures.push(untranslated)
  if (!result.ok && failures.length === 0)
    failures.push("gate failed without a finding")
  if (failures.length) throw new GateError(opts.destPath, failures)
  return { content, tokens }
}

/** Error thrown by tasks when a gate fails; classified for quarantine. */
export class GateError extends Error {
  constructor(destPath: string, failures: string[]) {
    super(
      `[gate] ${destPath}: ${failures.length} check(s) failed -- ${failures.slice(0, 3).join("; ")}${failures.length > 3 ? ` (+${failures.length - 3} more)` : ""}`
    )
    this.name = "GateError"
  }
}
