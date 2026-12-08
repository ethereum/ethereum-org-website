#!/usr/bin/env node
// The first-pass review record: the hidden `ethorg-review` line on a PR's review comment, read by pr-gate.mjs and the Maintenance Desk.
//   select <pr>   print which reviewer takes the PR: team (pr-reviewer.md), listing (pr-reviewer-listing.md) or skip
//   queue         start the right reviewer for open PRs with no first-pass review, or commits since it
//   submit        validate the agent's submit_review calls in $GH_AW_AGENT_OUTPUT and post or update each PR's review comment
// Env: REPO, GH_TOKEN; submit also EVENT_PR (the PR the run reviews), EVENT_SHA and RUN_URL.
import { execFileSync } from "node:child_process"
import { appendFileSync, readFileSync } from "node:fs"
import { pathToFileURL } from "node:url"

export const BOT = "ethorg-agent[bot]"
export const REVIEW_TITLE = "First-pass review"
export const BOUNTY_FILES = [
  "src/data/consensus-bounty-hunters.json",
  "src/data/execution-bounty-hunters.json",
]
const PRODUCT_REVIEW = "needs product review 🕵️"
const SEVERITIES = ["blocking", "should fix", "nit"]
const CLAIM_STATUS = ["verified", "contradicted", "unverifiable"]
const BASES = ["needed", "partly-done", "already-done"]
const LANES = [
  "code",
  "tooling",
  "data",
  "content",
  "listing",
  "translation",
  "deps",
  "docs",
]

export const RECORD = /<!-- ethorg-(listing|review): (.*?) -->/

export const recordLine = (kind, data) =>
  `<!-- ethorg-${kind}: ${JSON.stringify(data).replace(/</g, "\\u003c").replace(/>/g, "\\u003e")} -->`

// The newest review record among comment bodies given oldest first.
export function parseReview(bodies) {
  for (const body of [...bodies].reverse()) {
    const m = body?.match(RECORD)
    if (m?.[1] !== "review") continue
    try {
      return JSON.parse(m[2])
    } catch {
      return null
    }
  }
  return null
}

// Same-repo branches no reviewer takes: releases, translation imports and automated syncs.
const UNREVIEWED_HEADS = /^(staging|dev)$|^intl\/|^automated/i

export function reviewerFor(p, isListing) {
  if (p.draft || p.user?.login === "github-actions[bot]") return "skip"
  if (isListing) return "listing"
  const sameRepo =
    p.head.repo?.full_name.toLowerCase() === p.base.repo.full_name.toLowerCase()
  return sameRepo && UNREVIEWED_HEADS.test(p.head.ref) ? "skip" : "team"
}

export const REVIEWERS = {
  team: "pr-reviewer.lock.yml",
  listing: "pr-reviewer-listing.lock.yml",
}

// Re-review once commits and author replies have been quiet this long, with at most this many queue-started runs per PR a day.
const SETTLE_MS = 15 * 60e3
const MAX_RUNS_A_DAY = 4

// Open PRs (from the GraphQL query in `queue`) with no first-pass review, or with commits since it, or with an author reply since a listing review; oldest first.
// `runs` maps a PR number to its reviewer runs in the last day ({ at, dispatched }), so a review that keeps failing is retried daily, not every run.
export function dueForReview(prs, runs, now = Date.now()) {
  return prs
    .toSorted((a, b) => a.createdAt.localeCompare(b.createdAt))
    .flatMap((p) => {
      if (
        p.isDraft ||
        p.author?.__typename === "Bot" ||
        (p.files.totalCount > 0 &&
          p.files.totalCount <= BOUNTY_FILES.length &&
          p.files.nodes.every((f) => BOUNTY_FILES.includes(f.path)))
      )
        return []
      const tries = runs.get(p.number) ?? []
      const comments = [...p.early.nodes, ...p.late.nodes]
      const reviews = comments.filter(
        (c) =>
          c.author?.login === BOT.replace("[bot]", "") &&
          c.body.includes(REVIEW_TITLE)
      )
      if (!reviews.length) return tries.length ? [] : [p.number]
      const record = parseReview(reviews.map((c) => c.body))
      const reviewedAt = Math.max(
        ...reviews.map((c) => Date.parse(c.updatedAt))
      )
      // committedDate is when the commit was made, so a late push of an old commit skips the wait.
      const committed = Date.parse(p.commits.nodes[0]?.commit.committedDate)
      const replies = comments
        .filter(
          (c) =>
            record?.listing &&
            c.author?.login === p.author?.login &&
            Date.parse(c.createdAt) > reviewedAt
        )
        .map((c) => Date.parse(c.createdAt))
      if (
        !((record?.sha && record.sha !== p.headRefOid) || replies.length) ||
        now - Math.max(committed, ...replies) < SETTLE_MS ||
        tries.filter((t) => t.dispatched).length >= MAX_RUNS_A_DAY ||
        tries.some((t) => Date.parse(t.at) >= reviewedAt)
      )
        return []
      return [p.number]
    })
}

// A PR's minimum risk from its changed paths, so PR text can't talk the reviewer below it.
export function riskFloor(paths) {
  const level = (f) =>
    /^(netlify\.toml|next\.config\.[cm]?[jt]s|redirects\.config\.[cm]?js|proxy\.ts)$|^\.github\/workflows\//.test(
      f
    )
      ? 3
      : /^\.github\/|^(package\.json|pnpm-lock\.yaml)$/.test(f)
        ? 2
        : 0
  let top = { f: "", r: 0 }
  for (const f of paths) if (level(f) >= top.r) top = { f, r: level(f) }
  return { floor: `R${top.r}`, floorReason: top.r > 0 ? top.f : "" }
}

const or = (v, d = "") => (v === null || v === undefined || v === false ? d : v)
const text = (v) => (typeof v === "string" ? v : JSON.stringify(v ?? null))
// Untrusted strings: cap length and defuse HTML comments so nothing can fake the data line.
const clean = (v) =>
  Array.from(text(v))
    .slice(0, 500)
    .join("")
    .replaceAll("<!--", "&lt;!--")
    .replaceAll("-->", "--&gt;")
const trimmed = (s) =>
  s
    .split(",")
    .map((x) => x.replace(/^\s+|\s+$/g, ""))
    .filter(Boolean)
const digits = (v) => text(v).replace(/[^0-9]/g, "")

// item: one submit_review call. ctx: { commits: [sha], eventSha, run, floor: riskFloor() }. Throws on an invalid payload.
export function buildReview(item, { commits, eventSha, run, floor }) {
  const rawFindings = or(item.findings)
  const parsed = rawFindings === "" ? [] : JSON.parse(rawFindings)
  if (!Array.isArray(parsed)) throw new Error("findings is not an array")
  const all = parsed
    .map((f) => {
      if (!SEVERITIES.includes(f?.severity))
        throw new Error(`bad severity: ${f?.severity}`)
      const line = text(f.line).match(/[0-9]+/)
      return {
        severity: f.severity,
        file: clean(or(f.file)),
        line: line ? Number(line[0]) : null,
        title: clean(or(f.title)),
        detail: clean(or(f.detail)),
        fix: clean(or(f.fix)),
      }
    })
    .sort(
      (a, b) => SEVERITIES.indexOf(a.severity) - SEVERITIES.indexOf(b.severity)
    )

  // A malformed claim is dropped or downgraded rather than costing the whole review.
  let claims = []
  try {
    claims = or(JSON.parse(item.claims), [])
  } catch {
    // keeps []
  }
  claims = (Array.isArray(claims) ? claims : [])
    .filter((c) => c && typeof c === "object" && !Array.isArray(c))
    .map((c) => ({
      claim: clean(or(c.claim)),
      status: CLAIM_STATUS.includes(c.status) ? c.status : "unverifiable",
      evidence: clean(or(c.evidence)),
    }))
    .slice(0, 10)

  if (!BASES.includes(item.base)) throw new Error(`bad base: ${item.base}`)
  const lanes =
    typeof item.lanes === "string" ? [...new Set(trimmed(item.lanes))] : []
  if (!lanes.length || lanes.some((l) => !LANES.includes(l)))
    throw new Error("bad lanes")
  const raised = typeof item.risk !== "string" || floor.floor > item.risk
  const count = (s) => all.filter((f) => f.severity === s).length
  return {
    v: 2,
    pr: Number(digits(item.pr)),
    sha:
      typeof item.sha === "string" && commits.includes(item.sha)
        ? item.sha
        : eventSha || (commits.at(-1) ?? null),
    lanes: lanes.sort(),
    risk: raised ? floor.floor : item.risk,
    reason: raised
      ? `${floor.floor} floor for \`${floor.floorReason}\`; reviewer said ${text(item.risk)}: ${clean(item.reason)}`
      : clean(item.reason),
    goal: clean(or(item.goal)),
    base: item.base,
    claims,
    summary: clean(item.summary),
    findings: all.slice(0, 25),
    counts: {
      blocking: count("blocking"),
      should_fix: count("should fix"),
      nit: count("nit"),
    },
    unreviewed: trimmed(clean(or(item.unreviewed))),
    run,
  }
}

// The review comment for a record; `section` is the listing check, when there is one.
export function renderComment(r, section = "") {
  // Visible text gets @-mentions defused so injected text can't ping people or teams.
  const say = (s) => s.replaceAll("@", "@\u200b")
  const n = r.counts.blocking + r.counts.should_fix + r.counts.nit
  const parts = [
    `## 🔎 ${REVIEW_TITLE} — ${n === 0 ? "no findings" : n === 1 ? "1 finding" : `${n} findings`}`,
    `**Goal:** ${say(r.goal)}`,
    say(r.summary) +
      ({
        "already-done": " **The base branch already does this.**",
        "partly-done": " **The base branch already does part of this.**",
      }[r.base] ?? ""),
  ]
  if (r.findings.length)
    parts.push(
      r.findings
        .map(
          (x, i) =>
            `${i + 1}. **${x.severity}** \`${x.file}${x.line === null ? "" : `:${x.line}`}\` — ${say(x.title)}` +
            (x.detail ? `. ${say(x.detail)}` : "") +
            (x.fix ? ` **Fix:** ${say(x.fix)}` : "")
        )
        .join("\n")
    )
  if (n > r.findings.length)
    parts.push(`_${n - r.findings.length} more findings not shown._`)
  if (section) parts.push(section)
  if (r.claims.length) {
    const tally = CLAIM_STATUS.map((s) => [
      r.claims.filter((c) => c.status === s).length,
      s,
    ])
      .filter(([k]) => k > 0)
      .map(([k, s]) => `${k} ${s}`)
      .join(", ")
    const icon = { verified: "✅", contradicted: "❌", unverifiable: "❔" }
    const list = r.claims
      .map(
        (c) =>
          `- ${icon[c.status]} ${say(c.claim)}` +
          (c.evidence ? ` — ${say(c.evidence)}` : "")
      )
      .join("\n")
    parts.push(
      `<details><summary>PR claims checked: ${tally}</summary>\n\n${list}\n\n</details>`
    )
  }
  if (r.unreviewed.length)
    parts.push(
      `_Not reviewed: ${r.unreviewed.map((p) => `\`${p}\``).join(", ")}_`
    )
  parts.push(recordLine("review", r))
  return parts.join("\n\n")
}

// ---------- GitHub I/O ----------
// gh's own stderr goes to the log; the thrown message leaves the comment body out.
const gh = (...args) => {
  try {
    return execFileSync("gh", ["api", ...args], {
      encoding: "utf8",
      maxBuffer: 64 << 20,
      stdio: ["ignore", "pipe", "inherit"],
    })
  } catch {
    const shown = args.filter((a) => !a.startsWith("body=")).join(" ")
    throw new Error(`gh api ${shown} failed`)
  }
}
const quiet = (...args) => {
  try {
    return gh(...args)
  } catch {
    return ""
  }
}
const lines = (...args) =>
  gh("--paginate", ...args)
    .split("\n")
    .filter(Boolean)

async function classify(repo, n) {
  const api = `repos/${repo}/pulls/${n}`
  const p = JSON.parse(gh(api))
  const research = await import("./listing-research.mjs")
  const files = () =>
    gh(`${api}/files?per_page=100`, "--jq", ".[].filename").split("\n")
  return [p, research.isListingPr(p, research.codeowners(), files)]
}

async function select(n) {
  console.log(reviewerFor(...(await classify(process.env.REPO, n))))
}

const OPEN_PRS = `query($owner: String!, $name: String!, $endCursor: String) {
  repository(owner: $owner, name: $name) {
    pullRequests(states: OPEN, first: 50, after: $endCursor) {
      pageInfo { hasNextPage endCursor }
      nodes {
        number createdAt isDraft headRefOid
        commits(last: 1) { nodes { commit { committedDate } } }
        author { login __typename }
        files(first: ${BOUNTY_FILES.length}) { totalCount nodes { path } }
        early: comments(first: 100) { nodes { body createdAt updatedAt author { login } } }
        late: comments(last: 100) { nodes { body createdAt updatedAt author { login } } }
      }
    }
  }
}`

// A few per run, so the first runs after a pause don't start the whole backlog at once.
const QUEUE_PER_RUN = 2

async function queue() {
  const repo = process.env.REPO
  const [owner, name] = repo.split("/")
  const prs = lines(
    "graphql",
    "-F",
    `owner=${owner}`,
    "-F",
    `name=${name}`,
    "-f",
    `query=${OPEN_PRS}`,
    "--jq",
    ".data.repository.pullRequests.nodes[]"
  ).map((l) => JSON.parse(l))
  const since = new Date(Date.now() - 864e5).toISOString()
  const runs = new Map()
  for (const file of Object.values(REVIEWERS))
    for (const l of lines(
      `repos/${repo}/actions/workflows/${file}/runs?per_page=100&created=>=${since}`,
      "--jq",
      '.workflow_runs[] | select(.conclusion != "skipped" and (.display_title | test("#[0-9]+$"))) | [(.display_title | capture("#(?<n>[0-9]+)$").n), .created_at, .event] | @tsv'
    )) {
      const [n, at, event] = l.split("\t")
      const run = { at, dispatched: event === "workflow_dispatch" }
      runs.set(Number(n), [...(runs.get(Number(n)) ?? []), run])
    }
  const due = dueForReview(prs, runs)
  const log = (line) => {
    console.log(line)
    if (process.env.GITHUB_STEP_SUMMARY)
      appendFileSync(process.env.GITHUB_STEP_SUMMARY, `- ${line}\n`)
  }
  log(`${prs.length} open PRs, ${due.length} due for a review`)
  let started = 0
  for (const n of due) {
    if (started >= QUEUE_PER_RUN) break
    try {
      const kind = reviewerFor(...(await classify(repo, n)))
      if (kind === "skip") {
        log(`#${n}: no reviewer takes it`)
        continue
      }
      started++
      gh(
        "-X",
        "POST",
        `repos/${repo}/actions/workflows/${REVIEWERS[kind]}/dispatches`,
        "-f",
        `ref=${process.env.GITHUB_REF_NAME || "dev"}`,
        "-f",
        `inputs[pr]=${n}`
      )
      log(`#${n}: started the ${kind} reviewer`)
    } catch (e) {
      // One bad PR must not block the PRs behind it on every run.
      log(`#${n}: ${e.message}`)
      process.exitCode = 1
    }
  }
}

// Listing research is re-checked against its sources; without it, or if the check fails, the previous comment's is kept.
async function listingFor(item, pr) {
  const research = await import("./listing-research.mjs")
  let listing = null
  if (
    [item.product, item.criteria, item.facts].some(
      (v) => text(or(v)).length > 2
    )
  )
    try {
      listing = await research.reviewListing(item)
    } catch (e) {
      console.error(e)
      console.log(`::warning::PR #${pr}: listing research could not be checked`)
    }
  // The newest check on the PR, which may be a listing-research follow-up rather than this review.
  let prev = null
  try {
    prev = research.latestRecord(pr)
  } catch {
    // keeps null
  }
  if (!listing) return { research, listing: prev }
  // Blocker signals follow fresh research only, so a re-review without it can't undo a maintainer's dismissal.
  try {
    listing = research.signal(pr, true, structuredClone(listing), prev)
  } catch (e) {
    console.error(e)
    console.log(`::warning::PR #${pr}: listing blocker signals failed`)
  }
  return { research, listing }
}

async function submitOne(item) {
  const repo = process.env.REPO
  const pr = digits(item.pr)
  if (!pr || pr !== process.env.EVENT_PR)
    throw new Error(`PR #${pr} is not the PR this run reviews`)
  const api = `repos/${repo}/pulls/${pr}`
  if (quiet(api, "--jq", ".state").trim() !== "open")
    return console.log(`PR #${pr} closed before the review finished`)

  let review
  try {
    review = buildReview(item, {
      commits: lines(`${api}/commits?per_page=100`, "--jq", ".[].sha"),
      eventSha: process.env.EVENT_SHA || "",
      run: process.env.RUN_URL || "",
      floor: riskFloor(
        lines(`${api}/files?per_page=100`, "--jq", ".[].filename")
      ),
    })
  } catch (e) {
    throw new Error(`PR #${pr}: invalid review payload (${e.message})`)
  }

  const comments = `repos/${repo}/issues/${pr}/comments`
  const existing = lines(
    `${comments}?per_page=100`,
    "--jq",
    `.[] | select(.user.login == "${BOT}" and (.body | contains("${REVIEW_TITLE}"))) | .id`
  ).at(-1)

  const { research, listing } = await listingFor(item, pr)
  let section = ""
  if (listing) {
    section = research.section(listing)
    review.listing = listing
    gh(
      "-X",
      "POST",
      `repos/${repo}/issues/${pr}/labels`,
      "-f",
      `labels[]=${PRODUCT_REVIEW}`
    )
  }

  let body = renderComment(review, section)
  // GitHub rejects comments over 65,536 characters; the listing section is the part that can go.
  if (Array.from(body).length > 65000 && section)
    body = body.replace(
      section,
      () =>
        "### 🧾 Listing check\n\n_Too long to show with this review's findings; the data is kept below._"
    )
  if (existing) {
    gh(
      "-X",
      "PATCH",
      `repos/${repo}/issues/comments/${existing}`,
      "-f",
      `body=${body}`
    )
    console.log(`Updated review comment on #${pr}`)
  } else {
    gh("-X", "POST", comments, "-f", `body=${body}`)
    console.log(`Posted review comment on #${pr}`)
  }
}

async function submit() {
  const items = JSON.parse(
    readFileSync(process.env.GH_AW_AGENT_OUTPUT, "utf8")
  ).items.filter((i) => i?.type === "submit_review")
  if (!items.length) {
    console.log("No submit_review calls")
    process.exit(1)
  }
  // One bad item can't stop the rest.
  for (const item of items)
    try {
      await submitOne(item)
    } catch (e) {
      console.log(`::error::${e.message.replace(/\s+/g, " ")}`)
      process.exitCode = 1
    }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const [cmd, n] = process.argv.slice(2)
  const run =
    cmd === "select" && /^\d+$/.test(n ?? "")
      ? () => select(n)
      : { submit, queue }[cmd]
  if (!run) {
    console.error("usage: review.mjs select <pr> | submit | queue")
    process.exit(2)
  }
  run().catch((e) => {
    console.error(e)
    process.exit(2)
  })
}
