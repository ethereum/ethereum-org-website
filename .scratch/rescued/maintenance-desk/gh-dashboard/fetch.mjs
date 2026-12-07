// Snapshot open PRs/issues of ethereum/ethereum-org-website into data.json for the maintenance dashboard.
// Usage: node fetch.mjs [out=data.json]   (needs `gh` with read:org)
import { execFileSync } from "node:child_process"
import { writeFileSync } from "node:fs"

const OWNER = "ethereum", NAME = "ethereum-org-website"
const out = process.argv[2] || new URL("./data.json", import.meta.url).pathname

const gh = (args) => execFileSync("gh", args, { encoding: "utf8", maxBuffer: 1 << 28 })
const gql = (query, vars = {}, tries = 3) => {
  const args = ["api", "graphql", "-f", `query=${query}`]
  for (const [k, v] of Object.entries(vars)) args.push(typeof v === "number" ? "-F" : "-f", `${k}=${v}`)
  try {
    return JSON.parse(gh(args)).data
  } catch (e) {
    console.error("gql fail", query.slice(0, 60).replace(/\s+/g, " "), tries)
    if (tries <= 1) throw e
    return gql(query, vars, tries - 1)
  }
}
const restAll = (path) => JSON.parse(gh(["api", "--paginate", "--slurp", path])).flat()

const team = new Set()
for (const t of ["ethereum-org-website-admin", "ethereum-org-website-write"])
  for (const m of restAll(`orgs/${OWNER}/teams/${t}/members?per_page=100`)) team.add(m.login)
// Second accounts of team members.
const TEAM_ALIASES = { "myelinated-wackerow": "wackerow" }
for (const [alt, main] of Object.entries(TEAM_ALIASES)) if (team.has(main)) team.add(alt)
const efMembers = new Set(restAll(`orgs/${OWNER}/members?per_page=100`).map((m) => m.login))
const trustedContributors = new Set(
  restAll(`orgs/${OWNER}/teams/ethereum-org-contributors/members?per_page=100`).map((m) => m.login)
)

const PR_FIELDS = `
  number title url isDraft createdAt updatedAt baseRefName headRefOid
  additions deletions changedFiles mergeable mergeStateStatus reviewDecision
  author { login __typename }
  labels(first: 20) { nodes { name } }
  assignees(first: 5) { nodes { login } }
  files(first: 100) { nodes { path } }
  commits(last: 1) { nodes { commit { committedDate statusCheckRollup { state } } } }
  reviews(last: 20) { nodes { state submittedAt author { login } } }
  comments(last: 40) { totalCount nodes { body createdAt author { login } } }`

const ISSUE_FIELDS = `
  number title url createdAt updatedAt
  author { login __typename }
  labels(first: 20) { nodes { name } }
  assignees(first: 5) { nodes { login } }
  comments(last: 30) { totalCount nodes { createdAt author { login } } }
  timelineItems(itemTypes: [CROSS_REFERENCED_EVENT], last: 20) { nodes { ... on CrossReferencedEvent { willCloseTarget source { ... on PullRequest { number state title url mergedAt repository { nameWithOwner } } } } } }
  closedByPullRequestsReferences(first: 5, includeClosedPrs: true) { nodes { number state title url mergedAt repository { nameWithOwner } } }`

function pageAll(kind, fields, size) {
  const items = []
  let after = null
  do {
    const d = gql(
      `query($after: String) { repository(owner: "${OWNER}", name: "${NAME}") {
        ${kind}(states: OPEN, first: ${size}, after: $after, orderBy: {field: CREATED_AT, direction: DESC}) {
          pageInfo { hasNextPage endCursor } nodes { ${fields} } } } }`,
      after ? { after } : {}
    ).repository[kind]
    items.push(...d.nodes)
    after = d.pageInfo.hasNextPage ? d.pageInfo.endCursor : null
  } while (after)
  return items
}

const MARKER = /<!-- ethorg-review: (\{[\s\S]*?\}) -->/
const VERDICTS = { "Looks mergeable": "mergeable", "Needs work": "needs-work", "Likely close": "likely-close" }
function aiReview(comments) {
  for (const c of [...comments].reverse()) {
    if (!["ethorg-agent", "github-actions"].includes(c.author?.login) || !c.body.includes("First-pass review")) continue
    const m = c.body.match(MARKER)
    if (m) {
      try {
        return { ...JSON.parse(m[1]), at: c.createdAt }
      } catch {
        return null
      }
    }
    // Pre-typed reviews (before submit_review): verdict in the header, lane in the Analysis block.
    const head = c.body.split("\n")[0]
    const verdict = Object.entries(VERDICTS).find(([k]) => head.includes(k))?.[1] || null
    const lane = c.body.match(/\*\*Lanes?:\*\*\s*([a-z, ]+)/i)?.[1]
    return {
      legacy: true, verdict, at: c.createdAt,
      lanes: lane ? lane.split(/[ ,]+/).filter(Boolean) : [],
      summary: c.body.split("\n\n")[1]?.slice(0, 600) || "",
    }
  }
  return null
}

const isBot = (a) => !a || a.__typename === "Bot" || /\[bot\]$|^(dependabot|github-actions|renovate|crowdin)/i.test(a.login)
const lastTeamActivity = (nodes) =>
  nodes.filter((n) => team.has(n.author?.login)).map((n) => n.createdAt || n.submittedAt).sort().pop() || null

const prs = pageAll("pullRequests", PR_FIELDS, 8).map((p) => {
  const commit = p.commits.nodes[0]?.commit
  return {
    kind: "pr",
    number: p.number, title: p.title, url: p.url, draft: p.isDraft,
    createdAt: p.createdAt, updatedAt: p.updatedAt, base: p.baseRefName, sha: p.headRefOid,
    author: p.author?.login || "ghost", bot: isBot(p.author),
    labels: p.labels.nodes.map((l) => l.name),
    assignees: p.assignees.nodes.map((a) => a.login),
    files: p.files.nodes.map((f) => f.path), changedFiles: p.changedFiles,
    additions: p.additions, deletions: p.deletions,
    mergeable: p.mergeable, mergeState: p.mergeStateStatus, reviewDecision: p.reviewDecision,
    ci: commit?.statusCheckRollup?.state || null, lastCommitAt: commit?.committedDate || null,
    reviews: p.reviews.nodes.filter((r) => r.author).map((r) => ({ by: r.author.login, state: r.state, at: r.submittedAt })),
    comments: p.comments.totalCount,
    lastTeamTouch: lastTeamActivity([...p.comments.nodes, ...p.reviews.nodes]),
    ai: aiReview(p.comments.nodes),
  }
})

function linkedPrs(i) {
  const m = new Map()
  const add = (pr, closes) => {
    if (!pr?.number || pr.repository?.nameWithOwner !== `${OWNER}/${NAME}`) return
    const { repository, ...rest } = pr
    m.set(pr.number, { ...rest, closes: closes || m.get(pr.number)?.closes || false })
  }
  for (const n of i.timelineItems.nodes) add(n.source, n.willCloseTarget)
  for (const pr of i.closedByPullRequestsReferences.nodes) add(pr, true)
  return [...m.values()]
}

const issues = pageAll("issues", ISSUE_FIELDS, 50).map((i) => ({
  kind: "issue",
  number: i.number, title: i.title, url: i.url,
  createdAt: i.createdAt, updatedAt: i.updatedAt,
  author: i.author?.login || "ghost", bot: isBot(i.author),
  labels: i.labels.nodes.map((l) => l.name),
  assignees: i.assignees.nodes.map((a) => a.login),
  comments: i.comments.totalCount,
  lastTeamTouch: lastTeamActivity(i.comments.nodes),
  linkedPrs: linkedPrs(i),
}))

const outsiders = [...new Set([...prs, ...issues].filter((x) => !x.bot && !team.has(x.author)).map((x) => x.author))]
const authors = {}
for (let i = 0; i < outsiders.length; i += 1) {
  const batch = outsiders.slice(i, i + 1)
  const q = batch
    .map((l, j) => `u${j}: user(login: ${JSON.stringify(l)}) { login createdAt bio company websiteUrl
        followers { totalCount } repositories(ownerAffiliations: OWNER) { totalCount }
        contributionsCollection { totalPullRequestContributions totalCommitContributions }
        merged: pullRequests(states: MERGED) { totalCount }
        closed: pullRequests(states: CLOSED) { totalCount } }
      ${["merged", "unmerged is:closed", "open"].map((st, k) =>
        `s${j}_${k}: search(type: ISSUE, first: 0, query: ${JSON.stringify(`repo:${OWNER}/${NAME} type:pr author:${l} is:${st}`)}) { issueCount }`).join("\n")}`)
    .join("\n")
  let d
  try {
    d = gql(`query { ${q} }`, {}, 2)
  } catch {
    // ponytail: heavy accounts time out on the profile counts; fall back to repo-only history
    d = gql(`query { ${q.replace(/contributionsCollection[^}]*}|merged: pullRequests[^}]*}|closed: pullRequests[^}]*}/g, "")} }`)
  }
  batch.forEach((_, j) => {
    const u = d[`u${j}`]
    if (!u) return
    const repo = (k) => d[`s${j}_${k}`].issueCount
    authors[u.login] = {
      createdAt: u.createdAt, bio: u.bio, company: u.company, website: u.websiteUrl,
      followers: u.followers.totalCount, repos: u.repositories.totalCount,
      yearPrs: u.contributionsCollection?.totalPullRequestContributions ?? null,
      yearCommits: u.contributionsCollection?.totalCommitContributions ?? null,
      ghMerged: u.merged?.totalCount ?? null, ghClosed: u.closed?.totalCount ?? null,
      repoMerged: repo(0), repoClosedUnmerged: repo(1), repoOpen: repo(2),
      ef: efMembers.has(u.login), trustedContributor: trustedContributors.has(u.login),
    }
  })
}

writeFileSync(
  out,
  JSON.stringify({ generatedAt: new Date().toISOString(), repo: `${OWNER}/${NAME}`, team: [...team].sort(), prs, issues, authors })
)
console.log(`wrote ${out}: ${prs.length} PRs, ${issues.length} issues, ${Object.keys(authors).length} outside authors`)
