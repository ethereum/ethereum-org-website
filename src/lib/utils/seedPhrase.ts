import { WORDLISTS } from "./generateSeed"

// Matched against the English BIP-39 wordlist rather than by shape: a false positive
// would redact a real question.
const SHORTEST_PHRASE = 12

let wordlist: Set<string> | null = null
const isWordlistWord = (word: string) => {
  wordlist ??= new Set(WORDLISTS.en)
  return wordlist.has(word)
}

const REDACTED_SEED_PHRASE = "[redacted seed phrase]"

/**
 * Replace any run of twelve or more consecutive wordlist words, whatever numbering or
 * punctuation sits between them. The whole run goes, not a standard-length window: "seed"
 * and "phrase" are wordlist words themselves.
 */
export const redactSeedPhrase = (text: string): string => {
  const runs: { start: number; end: number; count: number }[] = []
  let open = false
  for (const { 0: word, index } of text.matchAll(/[\p{L}\p{M}]+/gu)) {
    if (!isWordlistWord(word.toLowerCase())) {
      open = false
      continue
    }
    if (!open) runs.push({ start: index, end: index, count: 0 })
    open = true
    const run = runs[runs.length - 1]
    run.end = index + word.length
    run.count += 1
  }
  // Last run first, so the earlier offsets stay valid.
  return runs
    .filter(({ count }) => count >= SHORTEST_PHRASE)
    .reduceRight(
      (out, { start, end }) =>
        out.slice(0, start) + REDACTED_SEED_PHRASE + out.slice(end),
      text
    )
}
