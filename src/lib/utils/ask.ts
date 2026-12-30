// Client side of Ask AI, plus the query matching the route shares. Prompt, retrieval and
// citation numbering live with the route, in app/api/ask/grounding.ts.

import { type Referral, SEARCH_REFERRALS } from "@/data/search-referrals"

import { redactSeedPhrase } from "./seedPhrase"

// Production origin on purpose: the index stores ethereum.org URLs on every deploy.
export const SITE_ORIGIN = "https://ethereum.org"

export interface Source {
  n: number
  url: string
  title: string
}

/** Error codes the route streams; each has a `docsearch-ask-error-*` message. */
export type AskErrorCode = "address" | "empty" | "truncated"

/**
 * Codes on the route's 422 when nothing grounds an answer. `buy-route` means the query
 * named a local payment app or exchange, so the panel points to the country picker.
 */
export type AskNoMatchCode = "no-match" | "buy-route"

/**
 * A link the model wrote renders only if it is on this site or on the site of the
 * referral this answer was given, whose pages it may cite; anything else is likely
 * injected. Resolved, not prefix-matched, since `//evil.example` looks relative.
 */
export const isAllowedAnswerLink = (
  href: string | undefined,
  referral?: string
): boolean => {
  if (!href) return false
  try {
    const { origin } = new URL(href, SITE_ORIGIN)
    return (
      origin === SITE_ORIGIN ||
      (!!referral && origin === new URL(referral).origin)
    )
  } catch {
    return false
  }
}

/**
 * Drop a citation the next one on the same line repeats, keeping the last of the run.
 * A different citation in between, or a line break, ends the run.
 */
export const collapseRepeatedCitations = (text: string) =>
  text
    .split("\n")
    .map((line) => {
      const runs = [...line.matchAll(/[ \t]*(?:\[\d{1,2}\])+/g)]
      const key = (run: string) =>
        [...run.matchAll(/\d{1,2}/g)]
          .map(Number)
          .sort((a, b) => a - b)
          .join(",")
      // Right to left, so a removal does not shift the offsets still to check.
      return runs.reduceRight(
        (acc, run, index) =>
          index < runs.length - 1 && key(run[0]) === key(runs[index + 1][0])
            ? acc.slice(0, run.index) + acc.slice(run.index + run[0].length)
            : acc,
        line
      )
    })
    .join("\n")

const CITATION_RUN = /[ \t]*(\[\d{1,2}\])+/g

/** Close up the spaced em dashes the model writes, to the site's unspaced style. */
export const closeEmDashes = (text: string) =>
  text.replace(/[ \t]+—[ \t]+/g, "—")

/**
 * A `#` heading the model writes anyway (the fallback model does) becomes a bold line of its
 * own. Only `#` lines: text over a `---` underline would turn bold while a list streams in.
 */
export const headingsAsBold = (text: string) =>
  text.replace(/^#{1,6}[ \t]+(.+?)[ \t#]*$/gm, "**$1**\n")

/** Move a citation that landed before closing punctuation to after it. */
export const citationsAfterPunctuation = (text: string) =>
  text.replace(/[ \t]*((?:\[\d{1,2}\])+)([.,;:!?]+)/g, "$2$1")

/**
 * Link each `[n]` to its source once sources are known. `[[1]](url)` keeps the brackets
 * in the link text, the site's citation form (see the design-system skill).
 */
export const withCitationLinks = (text: string, sources: Source[]) => {
  if (!sources.length) return text
  return citationsAfterPunctuation(collapseRepeatedCitations(text)).replace(
    CITATION_RUN,
    (run) => {
      const numbers = [...run.matchAll(/\[(\d{1,2})\]/g)].map((m) =>
        Number(m[1])
      )
      const links = numbers
        .map((n) => {
          const source = sources.find((candidate) => candidate.n === n)
          // The word joiner keeps the marker on the line of the sentence it marks.
          return source ? `⁠[[${n}]](${source.url})` : null
        })
        .filter(Boolean)
      return links.length === numbers.length ? links.join("") : run
    }
  )
}

// Replaced in place, so the question around a secret survives into analytics.
const REDACTIONS: [RegExp, string][] = [
  [/0x[a-fA-F0-9]{20,}/g, "[redacted address]"],
  [/\b[a-fA-F0-9]{40,}\b/g, "[redacted hash]"],
  [/\S+@\S+\.\S+/g, "[redacted email]"],
]

/** The question as safe to send to analytics: no addresses, hashes, emails or phrases. */
export const scrubQuery = (query: string): string | null => {
  const trimmed = query.trim()
  if (!trimmed) return null
  const safe = REDACTIONS.reduce(
    (text, [shape, label]) => text.replace(shape, label),
    redactSeedPhrase(trimmed)
  )
  return safe.slice(0, 120)
}

const ASK_WINDOW_MS = 60_000
const ASK_LIMIT = 5
const ASK_RATE_KEY = "ethereum-org.ask-rate"

// Fallback when localStorage throws (some private modes), so the limit still holds.
let askMemory: number[] = []

// Merged with memory: storage that reads but refuses writes (full quota) would
// otherwise return the same stale list forever and never hold an ask.
const readAsks = (): number[] => {
  try {
    const stored = localStorage.getItem(ASK_RATE_KEY)
    const parsed: unknown = stored ? JSON.parse(stored) : []
    return [
      ...new Set([...(Array.isArray(parsed) ? parsed : []), ...askMemory]),
    ]
  } catch {
    return askMemory
  }
}

const writeAsks = (asks: number[]) => {
  askMemory = asks
  try {
    localStorage.setItem(ASK_RATE_KEY, JSON.stringify(asks))
  } catch {
    // Already held in memory.
  }
}

export interface AskAllowance {
  allowed: boolean
  /** Seconds until the oldest ask in the window falls out of it. */
  retryAfter: number
}

/**
 * A per-browser courtesy limit against accidental repeats. Not a defence: clearing
 * storage resets it. Records the ask when allowed, so do not call it speculatively.
 */
export const takeAskAllowance = (now = Date.now()): AskAllowance => {
  const recent = readAsks().filter(
    (at) => typeof at === "number" && now - at < ASK_WINDOW_MS
  )
  if (recent.length >= ASK_LIMIT) {
    const oldest = Math.min(...recent)
    return {
      allowed: false,
      retryAfter: Math.max(
        1,
        Math.ceil((ASK_WINDOW_MS - (now - oldest)) / 1000)
      ),
    }
  }
  writeAsks([...recent, now])
  return { allowed: true, retryAfter: 0 }
}

/** Lowercase, with Turkish dotless ı read as i: "PQAI" typed on a Turkish keyboard. */
export const fold = (text: string) => text.toLowerCase().replace(/ı/g, "i")

/** Lowercased words separated by single spaces, so triggers match whole words only. */
export const normaliseQuery = (query: string) =>
  fold(query)
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()

/** Specific handoffs first, then a see-also topic, then a handoff named only broadly. */
const tier = (referral: Referral) =>
  referral.mode === "see-also" ? 1 : referral.broad ? 0 : 2

/** Whether `a` becomes `b` with one letter added, dropped, changed or swapped with the next. */
const oneEditApart = (a: string, b: string): boolean => {
  if (a === b || Math.abs(a.length - b.length) > 1) return a === b
  let i = 0
  while (a[i] === b[i]) i++
  if (a.length === b.length)
    return (
      a.slice(i + 1) === b.slice(i + 1) ||
      (a[i] === b[i + 1] &&
        a[i + 1] === b[i] &&
        a.slice(i + 2) === b.slice(i + 2))
    )
  return a.length > b.length
    ? a.slice(i + 1) === b.slice(i)
    : a.slice(i) === b.slice(i + 1)
}

/**
 * Typos match see-also triggers only, and only single words of six letters or more:
 * "quatum" adds pq.ethereum.org's pages, while a handoff refuses to answer, so a near
 * miss there ("finding" for "funding") would cost the reader the answer.
 */
const tolerates = (referral: Referral, trigger: string) =>
  referral.mode === "see-also" && /^\p{L}{6,}$/u.test(trigger)

/**
 * The sibling site that owns the question, by word-bounded trigger: highest tier, then
 * longest trigger. "The ethereum foundation's quantum plan" is about the plan, but "an
 * ESP grant for quantum research" is still the grant program's.
 */
export const matchReferral = (
  query: string,
  referrals: Referral[] = SEARCH_REFERRALS
): (Referral & { trigger: string }) | undefined => {
  const words = normaliseQuery(query)
  const haystack = ` ${words} `
  const split = words.split(" ")
  let best: (Referral & { trigger: string }) | undefined
  for (const referral of referrals) {
    for (const trigger of referral.triggers) {
      const found =
        haystack.includes(` ${trigger} `) ||
        (tolerates(referral, trigger) &&
          split.some((word) => oneEditApart(word, trigger)))
      if (!found) continue
      if (
        !best ||
        tier(referral) > tier(best) ||
        (tier(referral) === tier(best) && trigger.length > best.trigger.length)
      ) {
        best = { ...referral, trigger }
      }
    }
  }
  return best
}

/** The referral link's text: "Ethereum Post-Quantum and AI (PQAI27)". */
export const referralLabel = ({ name, short }: Referral) =>
  short ? `${name} (${short})` : name

/** The sibling site an answer to this query reads besides ethereum.org, if any. */
export const siblingSite = (query: string): string | undefined => {
  const source = matchReferral(query)?.source
  return source && new URL(source).host
}
