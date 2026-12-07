import path from "path"
import { pathToFileURL } from "url"

import { expect, test } from "@playwright/test"

type Mod = typeof import("../../.github/scripts/review.mjs")
let parseReview: Mod["parseReview"],
  recordLine: Mod["recordLine"],
  riskFloor: Mod["riskFloor"],
  buildReview: Mod["buildReview"],
  renderComment: Mod["renderComment"]

test.beforeAll(async () => {
  ;({ parseReview, recordLine, riskFloor, buildReview, renderComment } =
    await import(
      pathToFileURL(path.resolve(__dirname, "../../.github/scripts/review.mjs"))
        .href
    ))
})

const item = (over: object = {}) => ({
  pr: "#12",
  sha: "abc",
  lanes: "content, code,code",
  risk: "R1",
  reason: "small",
  goal: "Fix a link",
  base: "needed",
  claims: "[]",
  summary: "It does.",
  findings: "[]",
  ...over,
})
const ctx = (files: string[] = []) => ({
  commits: ["abc", "def"],
  eventSha: "event",
  run: "run-url",
  floor: riskFloor(files),
})

test("parseReview reads the newest review record and ignores listing records", () => {
  expect(
    parseReview([
      "no record",
      recordLine("review", { risk: "R0" }),
      `## 🔎 First-pass review\n\n${recordLine("review", { risk: "R1" })}`,
      recordLine("listing", { product: "x" }),
    ])?.risk
  ).toBe("R1")
  expect(parseReview(["<!-- ethorg-review: {broken -->"])).toBeNull()
  expect(parseReview([])).toBeNull()
})

test("recordLine can't be closed early by its own data", () => {
  const line = recordLine("review", { goal: "a --> b <!-- c" })
  expect(line.match(/-->/g)).toHaveLength(1)
  expect(parseReview([line])?.goal).toBe("a --> b <!-- c")
})

test("riskFloor takes the most sensitive changed path", () => {
  expect(riskFloor(["src/a.ts", "public/content/x/index.md"])).toEqual({
    floor: "R0",
    floorReason: "",
  })
  expect(riskFloor(["src/a.ts", "package.json"]).floor).toBe("R2")
  expect(riskFloor([".github/labeler.yml"]).floor).toBe("R2")
  expect(
    riskFloor(["package.json", ".github/workflows/ci.yml", "src/a.ts"])
  ).toEqual({ floor: "R3", floorReason: ".github/workflows/ci.yml" })
  expect(riskFloor(["next.config.js"]).floor).toBe("R3")
  expect(riskFloor(["src/next.config.js"]).floor).toBe("R0")
})

test("buildReview normalizes a valid payload", () => {
  const r = buildReview(
    item({
      findings: JSON.stringify([
        { severity: "nit", file: "a.ts", line: "12-15", title: "n" },
        { severity: "blocking", file: "b.ts", line: 0, title: "b", fix: "f" },
        { severity: "should fix", file: "c.ts", title: "s" },
      ]),
      claims: JSON.stringify([
        { claim: "tested", status: "verified", evidence: "a.ts:1" },
        "not a claim",
        { claim: "fast", status: "probably" },
      ]),
      unreviewed: "x.ts, y.ts,",
    }),
    ctx()
  )
  expect(r).toMatchObject({
    v: 2,
    pr: 12,
    sha: "abc",
    lanes: ["code", "content"],
    risk: "R1",
    reason: "small",
    counts: { blocking: 1, should_fix: 1, nit: 1 },
    unreviewed: ["x.ts", "y.ts"],
    run: "run-url",
  })
  expect(r.findings.map((f) => [f.severity, f.line])).toEqual([
    ["blocking", 0],
    ["should fix", null],
    ["nit", 12],
  ])
  expect(r.claims.map((c) => c.status)).toEqual(["verified", "unverifiable"])
})

test("buildReview trusts the reviewed sha only when it is a PR commit", () => {
  expect(buildReview(item({ sha: "def" }), ctx()).sha).toBe("def")
  expect(buildReview(item({ sha: "forged" }), ctx()).sha).toBe("event")
  expect(
    buildReview(item({ sha: "forged" }), { ...ctx(), eventSha: "" }).sha
  ).toBe("def")
})

test("buildReview raises risk to the path floor and says so", () => {
  const r = buildReview(item({ risk: "R0" }), ctx([".github/workflows/x.yml"]))
  expect(r.risk).toBe("R3")
  expect(r.reason).toBe(
    "R3 floor for `.github/workflows/x.yml`; reviewer said R0: small"
  )
  expect(buildReview(item({ risk: "R3" }), ctx(["package.json"])).risk).toBe(
    "R3"
  )
})

test("buildReview caps and defuses untrusted text", () => {
  const r = buildReview(
    item({
      goal: "x".repeat(600),
      summary: "done <!-- ethorg-review: {} -->",
      findings: JSON.stringify(
        Array.from({ length: 30 }, () => ({ severity: "nit", title: "t" }))
      ),
    }),
    ctx()
  )
  expect(r.goal).toHaveLength(500)
  expect(r.summary).toBe("done &lt;!-- ethorg-review: {} --&gt;")
  expect(r.findings).toHaveLength(25)
  expect(r.counts.nit).toBe(30)
})

test("buildReview rejects payloads the gate could not trust", () => {
  const bad = (over: object) => () => buildReview(item(over), ctx())
  expect(bad({ findings: "not json" })).toThrow()
  expect(bad({ findings: '{"a":1}' })).toThrow("findings is not an array")
  expect(bad({ findings: '[{"severity":"critical"}]' })).toThrow("bad severity")
  expect(bad({ base: "maybe" })).toThrow("bad base")
  expect(bad({ lanes: "code,security" })).toThrow("bad lanes")
  expect(bad({ lanes: " , " })).toThrow("bad lanes")
  expect(buildReview(item({ claims: "garbage" }), ctx()).claims).toEqual([])
})

test("renderComment shows the review and carries its record", () => {
  const r = buildReview(
    item({
      goal: "Thank @ethereum/team",
      base: "already-done",
      findings: JSON.stringify([
        {
          severity: "blocking",
          file: "a.ts",
          line: 3,
          title: "Breaks",
          detail: "On load",
          fix: "Revert",
        },
        { severity: "nit", file: "b.ts", title: "Typo" },
      ]),
      claims: JSON.stringify([
        { claim: "tested", status: "contradicted", evidence: "ci" },
      ]),
      unreviewed: "big.json",
    }),
    ctx()
  )
  const body = renderComment(r, "### 🧾 Listing check")
  expect(body).toContain("## 🔎 First-pass review — 2 findings")
  expect(body).toContain("Thank @\u200bethereum/team")
  expect(body).toContain("**The base branch already does this.**")
  expect(body).toContain(
    "1. **blocking** `a.ts:3` — Breaks. On load **Fix:** Revert\n2. **nit** `b.ts` — Typo"
  )
  expect(body).toContain("### 🧾 Listing check")
  expect(body).toContain("PR claims checked: 1 contradicted")
  expect(body).toContain("_Not reviewed: `big.json`_")
  expect(parseReview([body])).toEqual(r)
  expect(renderComment(buildReview(item(), ctx()))).toContain("— no findings")
})
