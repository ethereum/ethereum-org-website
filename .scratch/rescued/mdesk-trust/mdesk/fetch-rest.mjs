// REST-only snapshot for the Maintenance Desk (Claude routines' GitHub proxy blocks GraphQL and org reads).
// Usage: node fetch-rest.mjs <prev-meta.json> <prev-authors.json> <out-dir>
// Team list and known author profiles carry over from the previous snapshot; only new authors are looked up.
import { execFile } from "node:child_process"
import { promisify } from "node:util"
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"

const REPO = "ethereum/ethereum-org-website"
const [prevMetaPath, prevAuthorsPath, outDir = "out"] = process.argv.slice(2)
const readJson = (p, d) => { try { return p && existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : d } catch { return d } }
const unwrap = (v) => v?.data ?? v
const prevMeta = unwrap(readJson(prevMetaPath, {}))
const prevAuthors = unwrap(readJson(prevAuthorsPath, {}))?.items || {}
const team = new Set(prevMeta.team || [])
if (!team.size) throw new Error("no team list in previous snapshot meta")

const run = promisify(execFile)
const api = async (path) => JSON.parse((await run("gh", ["api", path], { maxBuffer: 1 << 28 })).stdout)
const tryApi = async (path) => { try { return await api(path) } catch { return null } }
async function pages(path, max = 10) {
  const out = []
  const sep = path.includes("?") ? "&" : "?"
  for (let p = 1; p <= max; p++) {
    const batch = await api(`${path}${sep}per_page=100&page=${p}`)
    out.push(...batch)
    if (batch.length < 100) break
  }
  return out
}

const login = (u) => (u?.login || "ghost").replace(/\[bot\]$/, "")
const isBot = (u) => !u || u.type === "Bot" || /\[bot\]$|^(dependabot|github-actions|renovate|crowdin)/i.test(u.login)
const lastTeamTouch = (events) => events.filter((e) => team.has(e.by)).map((e) => e.at).filter(Boolean).sort().pop() || null

const MARKER = /<!-- ethorg-review: (\{[\s\S]*?\}) -->/
const VERDICTS = { "Looks mergeable": "mergeable", "Needs work": "needs-work", "Likely close": "likely-close" }
function aiReview(comments) {
  for (const c of [...comments].reverse()) {
    if (!["ethorg-agent", "github-actions"].includes(login(c.user)) || !c.body?.includes("First-pass review")) continue
    const m = c.body.match(MARKER)
    if (m) {
      try { return { ...JSON.parse(m[1]), at: c.created_at } } catch { return null }
    }
    const head = c.body.split("\n")[0]
    const lane = c.body.match(/\*\*Lanes?:\*\*\s*([a-z, ]+)/i)?.[1]
    return {
      legacy: true, at: c.created_at,
      verdict: Object.entries(VERDICTS).find(([k]) => head.includes(k))?.[1] || null,
      lanes: lane ? lane.split(/[ ,]+/).filter(Boolean) : [],
      summary: c.body.split("\n\n")[1]?.slice(0, 600) || "",
    }
  }
  return null
}

async function pool(items, fn, n = 8) {
  const out = new Array(items.length)
  let i = 0
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k]) } }))
  return out
}

async function ciState(sha) {
  const runs = (await tryApi(`repos/${REPO}/commits/${sha}/check-runs?per_page=100`))?.check_runs || []
  const status = await tryApi(`repos/${REPO}/commits/${sha}/status`)
  const states = [
    ...runs.map((r) => r.status !== "completed" ? "PENDING" : ["failure", "timed_out", "startup_failure"].includes(r.conclusion) ? "FAILURE" : "SUCCESS"),
    ...(status?.statuses?.length ? [{ failure: "FAILURE", error: "ERROR", pending: "PENDING", success: "SUCCESS" }[status.state]] : []),
  ]
  if (!states.length) return null
  return ["FAILURE", "ERROR", "PENDING"].find((s) => states.includes(s)) || "SUCCESS"
}

function reviewDecision(reviews) {
  const latest = new Map()
  for (const r of reviews) if (["APPROVED", "CHANGES_REQUESTED", "DISMISSED"].includes(r.state)) latest.set(r.by, r.state)
  const s = [...latest.values()]
  return s.includes("CHANGES_REQUESTED") ? "CHANGES_REQUESTED" : s.includes("APPROVED") ? "APPROVED" : null
}

const prs = await pool(await pages(`repos/${REPO}/pulls?state=open`), async (p) => {
  const [full, files, rawReviews, comments, commit, ci] = await Promise.all([
    api(`repos/${REPO}/pulls/${p.number}`),
    api(`repos/${REPO}/pulls/${p.number}/files?per_page=100`).then((fs) => fs.map((f) => f.filename)),
    pages(`repos/${REPO}/pulls/${p.number}/reviews`),
    pages(`repos/${REPO}/issues/${p.number}/comments`),
    tryApi(`repos/${REPO}/commits/${p.head.sha}`),
    ciState(p.head.sha),
  ])
  const reviews = rawReviews.filter((r) => r.user)
    .map((r) => ({ by: login(r.user), state: r.state, at: r.submitted_at, assoc: r.author_association }))
  return {
    kind: "pr", number: p.number, title: p.title, url: p.html_url, draft: p.draft,
    createdAt: p.created_at, updatedAt: p.updated_at, base: p.base.ref, sha: p.head.sha,
    author: login(p.user), bot: isBot(p.user),
    labels: p.labels.map((l) => l.name), assignees: p.assignees.map((a) => a.login),
    files, changedFiles: full.changed_files, additions: full.additions, deletions: full.deletions,
    mergeable: full.mergeable === true ? "MERGEABLE" : full.mergeable === false ? "CONFLICTING" : "UNKNOWN",
    mergeState: String(full.mergeable_state || "unknown").toUpperCase(),
    reviewDecision: reviewDecision(reviews.filter((r) => ["OWNER", "MEMBER", "COLLABORATOR"].includes(r.assoc))),
    ci, lastCommitAt: commit?.commit?.committer?.date || null,
    reviews: reviews.slice(-20).map(({ assoc, ...r }) => r), comments: full.comments,
    lastTeamTouch: lastTeamTouch([...comments.map((c) => ({ by: login(c.user), at: c.created_at })), ...reviews]),
    ai: aiReview(comments),
  }
})

const issues = await pool((await pages(`repos/${REPO}/issues?state=open`)).filter((i) => !i.pull_request), async (i) => {
  const [comments, timeline] = await Promise.all([
    i.comments ? pages(`repos/${REPO}/issues/${i.number}/comments`) : [],
    pages(`repos/${REPO}/issues/${i.number}/timeline`),
  ])
  const linked = new Map()
  for (const e of timeline) {
    const s = e.event === "cross-referenced" && e.source?.issue
    if (!s?.pull_request || s.repository?.full_name !== REPO) continue
    const mergedAt = s.pull_request.merged_at || null
    linked.set(s.number, { number: s.number, state: mergedAt ? "MERGED" : s.state === "open" ? "OPEN" : "CLOSED", title: s.title, url: s.html_url, mergedAt, closes: false })
  }
  return {
    kind: "issue", number: i.number, title: i.title, url: i.html_url,
    createdAt: i.created_at, updatedAt: i.updated_at,
    author: login(i.user), bot: isBot(i.user),
    labels: i.labels.map((l) => l.name), assignees: i.assignees.map((a) => a.login),
    comments: i.comments,
    lastTeamTouch: lastTeamTouch(comments.map((c) => ({ by: login(c.user), at: c.created_at }))),
    linkedPrs: [...linked.values()],
  }
})

const searchCount = async (q) => (await tryApi(`search/issues?q=${encodeURIComponent(q)}&per_page=1`))?.total_count ?? null
const outsiders = [...new Set([...prs, ...issues].filter((x) => !x.bot && !team.has(x.author)).map((x) => x.author))]
const authors = {}
for (const l of outsiders) {
  if (prevAuthors[l] && !prevAuthors[l].partial) { authors[l] = prevAuthors[l]; continue }
  const u = (await tryApi(`users/${l}`)) || {}
  const repo = (st) => searchCount(`repo:${REPO} type:pr author:${l} ${st}`)
  const [merged, closedUnmerged, open] = [await repo("is:merged"), await repo("is:unmerged is:closed"), await repo("is:open")]
  authors[l] = {
    createdAt: u.created_at, bio: u.bio, company: u.company, website: u.blog || null,
    followers: u.followers, repos: u.public_repos,
    yearPrs: null, yearCommits: null, ghMerged: null, ghClosed: null,
    repoMerged: merged, repoClosedUnmerged: closedUnmerged, repoOpen: open,
    ef: await run("gh", ["api", `orgs/ethereum/public_members/${l}`]).then(() => true, () => false),
    trustedContributor: false,
    partial: !u.login || merged === null || undefined,
  }
}

const generatedAt = new Date().toISOString()
mkdirSync(outDir, { recursive: true })
const w = (f, v) => writeFileSync(`${outDir}/${f}`, JSON.stringify(v))
w("meta.json", { generatedAt, repo: REPO, team: [...team].sort() })
w("prs.json", { items: prs })
w("issues.json", { items: issues })
w("authors.json", { items: authors })
w("trend.json", { date: generatedAt.slice(0, 10), prs: prs.length, issues: issues.length })
console.log(`ok ${prs.length} PRs, ${issues.length} issues, ${Object.keys(authors).length} authors (${outsiders.filter((l) => !prevAuthors[l]).length} new)`)
