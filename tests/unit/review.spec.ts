import { execFileSync } from "child_process"
import { chmodSync, mkdtempSync, readFileSync, writeFileSync } from "fs"
import { tmpdir } from "os"
import path from "path"
import { pathToFileURL } from "url"

import { expect, test } from "@playwright/test"

type Mod = typeof import("../../.github/scripts/review.mjs")
let parseReview: Mod["parseReview"],
  recordLine: Mod["recordLine"],
  riskFloor: Mod["riskFloor"],
  buildReview: Mod["buildReview"],
  reviewerFor: Mod["reviewerFor"],
  dueForReview: Mod["dueForReview"],
  renderComment: Mod["renderComment"]

test.beforeAll(async () => {
  ;({
    parseReview,
    recordLine,
    riskFloor,
    buildReview,
    renderComment,
    reviewerFor,
    dueForReview,
  } = await import(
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

test("reviewerFor sends each PR to one reviewer or none", () => {
  const pr = (head: string, fork = false, draft = false) => ({
    draft,
    base: { repo: { full_name: "o/r" } },
    head: {
      ref: head,
      repo: fork ? { full_name: "x/r" } : { full_name: "o/r" },
    },
  })
  expect(reviewerFor(pr("fix/typo"), false)).toBe("team")
  expect(reviewerFor(pr("add-wallet", true), true)).toBe("listing")
  expect(reviewerFor(pr("add-wallet", true, true), false)).toBe("skip")
  expect(reviewerFor(pr("add-wallet", true, true), true)).toBe("skip")
  expect(reviewerFor(pr("Intl/pending-dev"), false)).toBe("skip")
  for (const head of [
    "dev",
    "staging",
    "intl/pending-dev",
    "automated-update-1",
  ])
    expect(reviewerFor(pr(head), false)).toBe("skip")
  expect(reviewerFor(pr("dev", true), false)).toBe("team")
  expect(reviewerFor(pr("develop"), false)).toBe("team")
  expect(
    reviewerFor(
      {
        ...pr("i18n/external-descriptions-1"),
        user: { login: "github-actions[bot]" },
      },
      false
    )
  ).toBe("skip")
  expect(
    reviewerFor({ ...pr("dev"), head: { ref: "dev", repo: null } }, false)
  ).toBe("team")
})

test("dueForReview picks never-reviewed human PRs, oldest first", () => {
  const pr = (number: number, over: object = {}) => ({
    number,
    createdAt: `2026-12-0${number % 10}T00:00:00Z`,
    isDraft: false,
    author: { login: "dev", __typename: "User" },
    files: { totalCount: 1, nodes: [{ path: "src/a.ts" }] },
    headRefOid: "head",
    commits: { nodes: [{ commit: { committedDate: "2026-12-08T10:00:00Z" } }] },
    early: { nodes: [] as { body: string; author: { login: string } }[] },
    late: { nodes: [] as { body: string; author: { login: string } }[] },
    ...over,
  })
  const reviewed = {
    nodes: [
      {
        body: "## 🔎 First-pass review — no findings",
        author: { login: "ethorg-agent" },
      },
    ],
  }
  const bounty = {
    totalCount: 1,
    nodes: [{ path: "src/data/consensus-bounty-hunters.json" }],
  }
  const prs = [
    pr(13),
    pr(11),
    pr(12, { isDraft: true }),
    pr(14, { author: { login: "renovate", __typename: "Bot" } }),
    pr(15, { late: reviewed }),
    pr(16, { early: reviewed }),
    pr(17, { files: bounty }),
    pr(18, { files: { ...bounty, totalCount: 3 } }),
    pr(19),
    pr(10, {
      late: {
        nodes: [{ body: "First-pass review", author: { login: "someone" } }],
      },
    }),
  ]
  const none = new Map<number, string[]>()
  expect(dueForReview(prs, none)).toEqual([10, 11, 13, 18, 19])
  expect(
    dueForReview(
      prs,
      new Map([
        [11, ["x"]],
        [19, ["x"]],
      ])
    )
  ).toEqual([10, 13, 18])
})

test("dueForReview re-reviews PRs with commits or listing replies since the review", () => {
  const at = (min: number) =>
    new Date(Date.parse("2026-12-08T10:00:00Z") + min * 60e3).toISOString()
  const pr = (
    sha: string | null,
    committedMin = 0,
    reviewedMin = -30,
    listing: object | null = null,
    replyMin: number | null = null
  ) => ({
    number: 1,
    createdAt: "2026-12-01T00:00:00Z",
    isDraft: false,
    author: { login: "dev", __typename: "User" },
    files: { totalCount: 1, nodes: [{ path: "src/a.ts" }] },
    headRefOid: "new",
    commits: { nodes: [{ commit: { committedDate: at(committedMin) } }] },
    early: { nodes: [] },
    late: {
      nodes: [
        {
          body: `## 🔎 First-pass review — no findings\n<!-- ethorg-review: ${JSON.stringify({ sha, listing })} -->`,
          createdAt: at(-120),
          updatedAt: at(reviewedMin),
          author: { login: "ethorg-agent" },
        },
        ...(replyMin === null
          ? []
          : [
              {
                body: "here is the audit",
                createdAt: at(replyMin),
                updatedAt: at(replyMin),
                author: { login: "dev" },
              },
            ]),
      ],
    },
  })
  const run = (min: number, dispatched = true) => ({ at: at(min), dispatched })
  const now = Date.parse(at(20))
  const due = (p: object, runs: object[] = []) =>
    dueForReview([p] as never, new Map([[1, runs]]), now).length === 1
  expect(due(pr("old"))).toBe(true)
  expect(due(pr("new"))).toBe(false)
  expect(due(pr(null))).toBe(false)
  // Still settling.
  expect(due(pr("old", 10))).toBe(false)
  // A commit made before the last review but pushed after it.
  expect(due(pr("old", -60), [run(-40)])).toBe(true)
  // A run since the review is still going, or failed: retried tomorrow.
  expect(due(pr("old"), [run(-40), run(5)])).toBe(false)
  // Daily cap counts queue-started runs only.
  const four = [-90, -80, -70, -60].map((m) => run(m))
  expect(due(pr("old"), four)).toBe(false)
  expect(
    due(
      pr("old"),
      four.map((r) => ({ ...r, dispatched: false }))
    )
  ).toBe(true)
  // An author reply re-runs only a listing review, once quiet.
  expect(due(pr("new", -60, -30, { criteria: [] }, -20))).toBe(true)
  expect(due(pr("new", -60, -30, { criteria: [] }, 10))).toBe(false)
  expect(due(pr("new", -60, -30, { criteria: [] }, -40))).toBe(false)
  expect(due(pr("new", -60, -30, null, -20))).toBe(false)
  const legacy = pr("old")
  legacy.late.nodes[0].body = "## 🔎 First-pass review — no findings"
  expect(due(legacy)).toBe(false)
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

// Runs the real CLI against a fake `gh` that logs each call and answers the reads.
function submit(items: object[], existingComment: string, eventPr = "12") {
  const dir = mkdtempSync(path.join(tmpdir(), "review-"))
  const calls = path.join(dir, "calls")
  writeFileSync(calls, "")
  writeFileSync(
    path.join(dir, "gh"),
    `#!/usr/bin/env bash
for a in "$@"; do [[ "$a" == body=* ]] || printf '%s ' "$a"; done >> "${calls}"
echo >> "${calls}"
case "$*" in
  *" -X "*) ;;
  *"| .id"*) echo "${existingComment}" ;;
  *"/commits"*) echo abc ;;
  *".state =="*) echo true ;;
  *"--jq .state"*) echo open ;;
esac
`
  )
  chmodSync(path.join(dir, "gh"), 0o755)
  const output = path.join(dir, "output.json")
  writeFileSync(output, JSON.stringify({ items }))
  let status = 0
  try {
    execFileSync(
      "node",
      [path.resolve(__dirname, "../../.github/scripts/review.mjs"), "submit"],
      {
        stdio: "pipe",
        env: {
          ...process.env,
          PATH: `${dir}:${process.env.PATH}`,
          GH_AW_AGENT_OUTPUT: output,
          REPO: "o/r",
          EVENT_PR: eventPr,
          EVENT_SHA: "abc",
          RUN_URL: "run-url",
        },
      }
    )
  } catch (e) {
    status = (e as { status: number }).status
  }
  const writes = readFileSync(calls, "utf8")
    .split("\n")
    .filter((l) => l.startsWith("api -X"))
    .map((l) => l.trim())
  return { status, writes }
}
const call = (over: object = {}) => ({ type: "submit_review", ...item(over) })

test("submit posts a first review and edits the existing comment after that", () => {
  expect(submit([call()], "")).toEqual({
    status: 0,
    writes: ["api -X POST repos/o/r/issues/12/comments -f"],
  })
  expect(submit([call()], "777")).toEqual({
    status: 0,
    writes: ["api -X PATCH repos/o/r/issues/comments/777 -f"],
  })
})

test("submit refuses other PRs and bad payloads without stopping the rest", () => {
  expect(submit([call({ pr: "13" })], "")).toEqual({ status: 1, writes: [] })
  expect(submit([{ type: "noop" }], "").status).toBe(1)
  expect(submit([call({ base: "maybe" }), call()], "")).toEqual({
    status: 1,
    writes: ["api -X POST repos/o/r/issues/12/comments -f"],
  })
})
