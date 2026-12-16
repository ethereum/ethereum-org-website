/**
 * Ask a deploy the questions in typesense/ask-eval.json and check each answer.
 *
 *   pnpm typesense:ask-eval [-- --origin https://ethereum.org] [--verbose]
 *
 * Answers are generated, so a single failure can be noise: re-run before acting on one.
 * Exits non-zero when any case fails or cannot be asked.
 */

import { readFileSync } from "fs"
import path from "path"

interface EvalCase {
  q: string
  /** Passes when any cited source starts with one of these paths. */
  cites?: string[]
  /** Expected referral host; null means none. */
  referral?: string | null
  mention?: string[]
  avoid?: string[]
}

interface Outcome {
  answer: string
  sources: string[]
  referral: string | null
  error?: string
}

const argv = process.argv.slice(2)
const origin = (
  (argv.includes("--origin") && argv[argv.indexOf("--origin") + 1]) ||
  "https://ethereum.org"
).replace(/\/+$/, "")
const verbose = argv.includes("--verbose")

const cases: EvalCase[] = JSON.parse(
  readFileSync(path.join(process.cwd(), "typesense/ask-eval.json"), "utf-8")
).cases

const ask = async (q: string, retries = 2): Promise<Outcome> => {
  const response = await fetch(`${origin}/api/ask/`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ q, locale: "en" }),
  })
  const empty = { answer: "", sources: [], referral: null }
  if (response.status === 429 || response.status === 503) {
    // A 503 without `retryAfter` is the route not configured: waiting won't fix it.
    const body = await response.json().catch(() => ({}))
    const wait = body.retryAfter ?? (response.status === 429 ? 20 : undefined)
    if (wait === undefined || retries === 0) {
      return { ...empty, error: `HTTP ${response.status}` }
    }
    await new Promise((r) => setTimeout(r, wait * 1000))
    return ask(q, retries - 1)
  }
  if (!response.ok) return { ...empty, error: `HTTP ${response.status}` }

  const outcome: Outcome = { ...empty }
  for (const line of (await response.text()).split("\n")) {
    let payload
    try {
      payload = JSON.parse(line)
    } catch {
      continue
    }
    if (payload.type === "token") outcome.answer += payload.value
    if (payload.type === "error") outcome.error = payload.code
    if (payload.type === "sources") {
      outcome.sources = payload.sources.map((s: { url: string }) => s.url)
      outcome.referral = payload.referral
        ? new URL(payload.referral.url).host
        : null
    }
  }
  return outcome
}

/** Wording no answer should use: the reader never sees the excerpts. */
const ALWAYS_AVOID = ["excerpt"]

const check = (test: EvalCase, outcome: Outcome): string[] => {
  if (outcome.error) return [`error: ${outcome.error}`]
  const problems: string[] = []
  if (
    test.cites &&
    !outcome.sources.some((url) =>
      test.cites!.some((prefix) => url.startsWith(prefix))
    )
  ) {
    problems.push(`cites none of ${test.cites.join(", ")}`)
  }
  if (test.referral !== undefined && outcome.referral !== test.referral) {
    problems.push(`referral ${outcome.referral} (want ${test.referral})`)
  }
  for (const pattern of test.mention ?? []) {
    if (!new RegExp(pattern, "i").test(outcome.answer)) {
      problems.push(`missing /${pattern}/`)
    }
  }
  for (const pattern of [...ALWAYS_AVOID, ...(test.avoid ?? [])]) {
    if (new RegExp(pattern, "i").test(outcome.answer)) {
      problems.push(`says /${pattern}/`)
    }
  }
  return problems
}

const main = async () => {
  console.log(`asking ${origin} ${cases.length} questions\n`)
  let failed = 0
  for (const test of cases) {
    const outcome = await ask(test.q).catch(
      (error: Error): Outcome => ({
        answer: "",
        sources: [],
        referral: null,
        error: error.message,
      })
    )
    const problems = check(test, outcome)
    if (problems.length) failed++
    console.log(`${problems.length ? "FAIL" : "pass"}  ${test.q}`)
    for (const problem of problems) console.log(`      ${problem}`)
    if (verbose || problems.length) {
      console.log(`      sources: ${outcome.sources.join(" ") || "(none)"}`)
      console.log(
        `      answer: ${outcome.answer.replace(/\s+/g, " ").trim() || "(none)"}\n`
      )
    }
  }
  console.log(`\n${cases.length - failed}/${cases.length} passed`)
  if (failed) process.exit(1)
}

main()
