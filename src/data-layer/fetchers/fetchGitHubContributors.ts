import { z } from "zod"

import type { FileContributor, GitHubContributorsData } from "@/lib/types"

import { CONTENT_DIR, OLD_CONTENT_DIR } from "@/lib/constants"

import { get, KEYS, set } from "../storage"

import { fetchRetry, parallelBatch } from "./fetchRetry"

const GITHUB_API_BASE =
  "https://api.github.com/repos/ethereum/ethereum-org-website"

// GitHub recommends serial requests per token. Keeping a tiny window of
// concurrency (2) preserves throughput while staying well under the 100
// concurrent-request secondary limit and the 900 points/min budget.
const BATCH_SIZE = 2
const BATCH_DELAY_MS = 200

// Bounds for rate-limit recovery. We retry a bounded number of times to
// avoid runaway loops on persistent 403/429s, and cap any single wait at
// 5 minutes so a misreported reset time can't stall the task indefinitely.
const MAX_RATE_LIMIT_RETRIES = 3
const MAX_RATE_LIMIT_WAIT_MS = 5 * 60 * 1000
const DEFAULT_SECONDARY_WAIT_MS = 60 * 1000

const APP_PAGES_PREFIX = "app/[locale]/"

// The blob SHA can't show an edit that was reverted between two runs, so
// every path is refetched once the cache is this old.
const COMMIT_CACHE_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000

// Validates API responses and cached commits, and drops the fields we don't
// use. Bot filters and name lookup run after the cache, so they can change
// freely; bump the cache `version` when these fields change.
const commitSchema = z.object({
  author: z
    .object({ login: z.string(), html_url: z.string() })
    .partial()
    .nullish(),
  commit: z.object({
    author: z.object({ name: z.string(), date: z.string() }),
    message: z.string(),
  }),
})

const commitCacheSchema = z.object({
  version: z.literal(1),
  fullFetchAt: z.string(),
  // `sha` is the file's blob on master, or null when it no longer exists there
  paths: z.record(
    z.string(),
    z.object({ sha: z.string().nullable(), commits: z.array(commitSchema) })
  ),
})

type GitHubCommit = z.infer<typeof commitSchema>
type CommitCache = z.infer<typeof commitCacheSchema>

const githubApiHeaders = (token: string) => ({
  Authorization: `Bearer ${token}`,
  Accept: "application/vnd.github.v3+json",
})

interface AllContributorsEntry {
  login: string
  name: string
  avatar_url: string
}

type NameLookup = Map<string, AllContributorsEntry>

/**
 * Fetch .all-contributorsrc from GitHub and build a case-insensitive
 * name -> entry lookup map for resolving co-authors by display name.
 */
async function fetchNameLookup(): Promise<NameLookup> {
  const url =
    "https://raw.githubusercontent.com/ethereum/ethereum-org-website/master/.all-contributorsrc"
  const response = await fetchRetry(url)

  if (!response.ok) {
    console.warn("Failed to fetch .all-contributorsrc:", response.status)
    return new Map()
  }

  const data = await response.json()
  const entries: AllContributorsEntry[] = data.contributors || []
  const lookup: NameLookup = new Map()

  for (const entry of entries) {
    lookup.set(entry.name.toLowerCase(), entry)
  }

  return lookup
}

/** Email addresses (or substrings) that identify AI agent co-authors */
const EXCLUDED_EMAILS = [
  "noreply@anthropic.com",
  "copilot@github.com",
  "49699333+dependabot[bot]@users.noreply.github.com",
  "actions@github.com",
  "github-actions[bot]@users.noreply.github.com",
  "noreply@github.com",
  "gemini@google.com",
]

/** GitHub logins (exact match) that should be excluded */
const EXCLUDED_LOGINS = [
  "dependabot[bot]",
  "github-actions[bot]",
  "allcontributors[bot]",
  "netlify[bot]",
  "crowdin-bot",
  "eth-bot",
  "ethereumoptimism-bot",
  "coderabbitai[bot]",
  "myelinated-wackerow",
]

/** Name patterns (case-insensitive substring match) for AI agent co-authors */
const EXCLUDED_NAME_PATTERNS = [
  "claude",
  "copilot",
  "gpt",
  "chatgpt",
  "openai",
  "cursor",
  "codeium",
  "tabnine",
  "amazon q",
  "cody",
  "gemini",
  "coderabbit",
]

/**
 * Extract GitHub login from a noreply email address.
 * Handles both formats:
 *   - "username@users.noreply.github.com"
 *   - "12345678+username@users.noreply.github.com"
 * Returns null for non-noreply emails.
 */
const extractLoginFromNoreplyEmail = (email: string): string | null => {
  const match = email.match(/^(?:\d+\+)?([^@]+)@users\.noreply\.github\.com$/)
  return match ? match[1] : null
}

/**
 * Parse co-author trailers from a commit message.
 * Matches lines like: "Co-authored-by: Name <email>"
 *
 * Resolution chain for each co-author:
 * 1. Filter out bots/AI agents by email and name patterns
 * 2. Extract login from GitHub noreply email if applicable
 * 3. Match display name against .all-contributorsrc entries
 * 4. Fall back to trailer name (no avatar/profile link)
 */
const parseCoAuthors = (
  message: string,
  commitDate: string,
  nameLookup: NameLookup
): FileContributor[] => {
  const coAuthorPattern = /^co-authored-by:\s*(.+?)\s*<([^>]+)>/gim
  const coAuthors: FileContributor[] = []
  let match

  while ((match = coAuthorPattern.exec(message)) !== null) {
    const name = match[1].trim()
    const email = match[2].trim()

    // Skip excluded emails
    if (
      EXCLUDED_EMAILS.some((excluded) =>
        email.toLowerCase().includes(excluded.toLowerCase())
      )
    ) {
      continue
    }

    // Skip excluded name patterns (catches AI agents)
    if (
      EXCLUDED_NAME_PATTERNS.some((pattern) =>
        name.toLowerCase().includes(pattern.toLowerCase())
      )
    ) {
      continue
    }

    // 1. Try noreply email -> GitHub login
    const noreplyLogin = extractLoginFromNoreplyEmail(email)
    if (noreplyLogin) {
      if (!isExcludedContributor(noreplyLogin)) {
        coAuthors.push({
          login: noreplyLogin,
          avatar_url: `https://avatars.githubusercontent.com/${noreplyLogin}`,
          html_url: `https://github.com/${noreplyLogin}`,
          date: commitDate,
        })
      }
      continue
    }

    // 2. Try name match in .all-contributorsrc
    const entry = nameLookup.get(name.toLowerCase())
    if (entry) {
      if (!isExcludedContributor(entry.login)) {
        coAuthors.push({
          login: entry.login,
          avatar_url: entry.avatar_url,
          html_url: `https://github.com/${entry.login}`,
          date: commitDate,
        })
      }
      continue
    }

    // 3. Last resort: use trailer name, no avatar or profile link
    coAuthors.push({
      login: name,
      avatar_url: "",
      html_url: "",
      date: commitDate,
    })
  }

  return coAuthors
}

/** Check if a primary commit author should be excluded */
const isExcludedContributor = (login: string): boolean =>
  EXCLUDED_LOGINS.some(
    (excluded) => excluded.toLowerCase() === login.toLowerCase()
  )

/**
 * Generate all historical paths for an app page.
 * Used to aggregate git history across directory structure migrations.
 *
 * For app router paths, also includes underscore-prefixed variants of each
 * segment (e.g., roadmap/vision → roadmap/_vision) since Next.js private
 * folders use the _ prefix but represent the same page.
 */
function getAllHistoricalPaths(pagePath: string): string[] {
  const paths = [
    `src/pages/${pagePath}.tsx`,
    `src/pages/${pagePath}/index.tsx`,
    `src/pages/[locale]/${pagePath}.tsx`,
    `src/pages/[locale]/${pagePath}/index.tsx`,
    `${APP_PAGES_PREFIX}${pagePath}/page.tsx`,
    `${APP_PAGES_PREFIX}${pagePath}/_components/${pagePath}.tsx`,
    // A markdown page later rebuilt in React keeps its contributors
    `public/content/${pagePath}/index.md`,
  ]

  // Add underscore-prefixed variants for each segment
  const segments = pagePath.split("/")
  for (let i = 0; i < segments.length; i++) {
    const variant = [...segments]
    variant[i] = `_${variant[i]}`
    paths.push(`${APP_PAGES_PREFIX}${variant.join("/")}/page.tsx`)
  }

  return paths
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Parse a Retry-After header value (either delta-seconds or HTTP-date)
 * into a millisecond delay, capped to MAX_RATE_LIMIT_WAIT_MS.
 */
function parseRetryAfterMs(header: string | null): number | null {
  if (!header) return null

  const seconds = Number(header)
  if (!Number.isNaN(seconds)) {
    return Math.min(Math.max(0, seconds * 1000), MAX_RATE_LIMIT_WAIT_MS)
  }

  const epoch = Date.parse(header)
  if (!Number.isNaN(epoch)) {
    return Math.min(Math.max(0, epoch - Date.now()), MAX_RATE_LIMIT_WAIT_MS)
  }

  return null
}

/**
 * Inspect a GitHub response and return the ms to wait before retrying,
 * or null if the response isn't rate-limited.
 *
 * Covers both:
 *   - Primary rate limit: identified by `X-RateLimit-Remaining: 0`,
 *     reset time read from `X-RateLimit-Reset` (epoch seconds).
 *   - Secondary rate limit: returned as 403 or 429 with a `Retry-After`
 *     header, or with a body message containing "secondary rate limit"
 *     or "abuse". Triggered by concurrent requests, sustained throughput
 *     above ~900 points/min, or excessive content creation.
 */
async function readRateLimitWait(response: Response): Promise<number | null> {
  if (response.status !== 403 && response.status !== 429) return null

  if (response.headers.get("X-RateLimit-Remaining") === "0") {
    const reset = response.headers.get("X-RateLimit-Reset")
    if (reset) {
      const waitMs = Math.max(0, +reset * 1000 - Date.now())
      return Math.min(waitMs, MAX_RATE_LIMIT_WAIT_MS)
    }
  }

  const retryAfter = parseRetryAfterMs(response.headers.get("Retry-After"))
  if (retryAfter !== null) return retryAfter

  // No headers but a 403/429 from an authenticated request: most likely
  // secondary rate limit with the header omitted. GitHub's guidance is
  // to wait at least one minute before retrying.
  const body = await response
    .clone()
    .text()
    .catch(() => "")
  if (response.status === 429 || /secondary rate limit|abuse/i.test(body)) {
    return DEFAULT_SECONDARY_WAIT_MS
  }

  return null
}

/**
 * GET a repo API path as JSON. Rate-limit responses are retried
 * with backoff up to MAX_RATE_LIMIT_RETRIES. Any other non-OK status
 * throws -- silent fallbacks here produced empty contributor lists in
 * production blob storage and surfaced as the "January 1, 1970" UI bug.
 */
async function fetchGitHubJson(
  path: string,
  token: string,
  attempt = 0
): Promise<unknown> {
  const response = await fetchRetry(
    `${GITHUB_API_BASE}${path}`,
    { headers: githubApiHeaders(token) },
    // Handled below: the default backoff would retry before Retry-After
    { "429": { strategy: "backoff", maxAttempts: 1 } }
  )

  if (response.ok) return response.json()

  const waitMs = await readRateLimitWait(response)
  if (waitMs !== null) {
    if (attempt >= MAX_RATE_LIMIT_RETRIES) {
      throw new Error(
        `GitHub rate limit retries exhausted for ${path} (status ${response.status} after ${attempt} attempts)`
      )
    }
    console.log(
      `Rate limited on ${path} (status ${response.status}); waiting ${Math.round(waitMs / 1000)}s before retry ${attempt + 1}/${MAX_RATE_LIMIT_RETRIES}...`
    )
    await delay(waitMs)
    return fetchGitHubJson(path, token, attempt + 1)
  }

  // Anything else (auth failure, persistent 5xx after fetchRetry, etc.)
  // must fail loudly. Silent empty returns previously masked partial
  // failures and shipped them to production storage.
  const body = await response.text().catch(() => "")
  throw new Error(
    `Failed to fetch ${path}: ${response.status} ${response.statusText} -- ${body.slice(0, 300)}`
  )
}

/**
 * Fetch the latest commits for a file path, as of `commitSha`. GitHub answers
 * `[]` for a path that never existed (expected for the legacy variants from
 * `getAllHistoricalPaths`), but a file on master always has history.
 */
async function fetchCommitsForPath(
  filepath: string,
  commitSha: string,
  existsOnMaster: boolean,
  token: string
): Promise<GitHubCommit[]> {
  const params = new URLSearchParams({ path: filepath, sha: commitSha })
  const commits = z
    .array(commitSchema)
    .parse(await fetchGitHubJson(`/commits?${params}`, token))

  if (existsOnMaster && !commits.length) {
    throw new Error(`GitHub returned no commit history for ${filepath}`)
  }

  return commits
}

/** Any problem with the cache means a full fetch, never a failed run. */
async function loadCommitCache(): Promise<CommitCache> {
  try {
    const cache = commitCacheSchema.parse(
      await get(KEYS.GITHUB_CONTRIBUTORS_CACHE)
    )
    const ageMs = Date.now() - Date.parse(cache.fullFetchAt)
    if (ageMs < COMMIT_CACHE_MAX_AGE_MS) return cache
    console.log("Commit cache expired, fetching everything")
  } catch (error) {
    console.warn(
      "No usable commit cache, fetching everything:",
      String(error).slice(0, 300)
    )
  }
  return { version: 1, fullFetchAt: new Date().toISOString(), paths: {} }
}

/**
 * Transform raw GitHub commits API response into FileContributor entries,
 * filtering out bots and parsing co-author trailers. When a commit author
 * email isn't linked to a GitHub account, the API returns `author: null`;
 * we still include those commits so the date is captured, using the git
 * commit author name as a fallback identity. Deduplicates by login,
 * keeping the first (most recent) occurrence.
 */
function transformCommits(
  commits: GitHubCommit[],
  nameLookup: NameLookup
): FileContributor[] {
  const contributors = commits.flatMap((commit) => {
    const login = commit.author?.login ?? commit.commit.author.name
    const date = commit.commit.author.date

    // Use username-based avatar URL instead of the API's /u/{id}?v=4
    // format which causes redirect loops with Next.js image optimization
    const primary: FileContributor[] = isExcludedContributor(login)
      ? []
      : [
          {
            login,
            avatar_url: commit.author
              ? `https://avatars.githubusercontent.com/${commit.author.login}`
              : "",
            html_url: commit.author?.html_url ?? "",
            date,
          },
        ]

    const coAuthors = parseCoAuthors(commit.commit.message, date, nameLookup)

    return [...primary, ...coAuthors]
  })

  // Remove duplicates by login (keep first = most recent)
  const seen = new Set<string>()
  return contributors.filter((c: FileContributor) => {
    if (seen.has(c.login)) return false
    seen.add(c.login)
    return true
  })
}

/**
 * Merge the contributors of a page's current and legacy paths: one entry per
 * login, at its latest date. A legacy path listed first may only hold older
 * commits by the same person.
 */
function mergeContributors(contributors: FileContributor[]): FileContributor[] {
  const byLogin = new Map<string, FileContributor>()
  for (const c of contributors) {
    const seen = byLogin.get(c.login)
    if (!seen) byLogin.set(c.login, c)
    else if (Date.parse(c.date) > Date.parse(seen.date)) {
      byLogin.set(c.login, { ...seen, date: c.date })
    }
  }
  return [...byLogin.values()]
}

interface GitTreeItem {
  path: string
  type: "blob" | "tree"
  sha: string
}

/** Read one git tree, with item paths made relative to the repo root. */
async function readTree(
  sha: string,
  prefix: string,
  recursive: boolean,
  token: string
): Promise<GitTreeItem[]> {
  const data = (await fetchGitHubJson(
    `/git/trees/${sha}${recursive ? "?recursive=1" : ""}`,
    token
  )) as { truncated: boolean; tree: GitTreeItem[] }

  if (data.truncated !== false) {
    throw new Error(`GitHub truncated the tree of ${prefix || "the repo root"}`)
  }

  return data.tree.map((item) => ({ ...item, path: `${prefix}${item.path}` }))
}

/**
 * Discover content slugs, app page paths and the blob SHA of every file in
 * those directories. The whole repo exceeds GitHub's recursive tree limit
 * (mostly translations), so each directory is read as its own tree.
 */
async function discoverPathsFromTree(
  rootTreeSha: string,
  token: string
): Promise<{
  contentSlugs: string[]
  appPagePaths: string[]
  blobShas: Map<string, string>
}> {
  const findTree = (items: GitTreeItem[], path: string) => {
    const item = items.find((i) => i.type === "tree" && i.path === path)
    if (!item) throw new Error(`Directory ${path} not found on master`)
    return item
  }

  const [publicDir] = CONTENT_DIR.split("/")
  const root = await readTree(rootTreeSha, "", false, token)
  const publicTree = await readTree(
    findTree(root, publicDir).sha,
    `${publicDir}/`,
    false,
    token
  )
  const contentTree = await readTree(
    findTree(publicTree, CONTENT_DIR).sha,
    `${CONTENT_DIR}/`,
    false,
    token
  )

  const directories = [
    findTree(root, "app"),
    ...contentTree.filter(
      ({ type, path }) =>
        type === "tree" && path !== `${CONTENT_DIR}/translations`
    ),
  ]
  const tree = (
    await parallelBatch(
      directories,
      ({ sha, path }) => readTree(sha, `${path}/`, true, token),
      BATCH_SIZE,
      BATCH_DELAY_MS
    )
  ).flat()

  const blobShas = new Map<string, string>()
  const contentSlugs: string[] = []
  const appPagePaths: string[] = []

  const contentPrefix = `${CONTENT_DIR}/`
  const translationsSegment = "/translations/"

  for (const item of tree) {
    if (item.type !== "blob") continue
    blobShas.set(item.path, item.sha)

    // Content files: public/content/{slug}/index.md (excluding translations)
    if (
      item.path.startsWith(contentPrefix) &&
      item.path.endsWith("/index.md") &&
      !item.path.includes(translationsSegment)
    ) {
      const relativePath = item.path.slice(contentPrefix.length)
      const slug = relativePath.replace(/\/index\.md$/, "")
      contentSlugs.push(slug)
    }

    // App pages: app/[locale]/{pagePath}/page.tsx
    // Strip the prefix and /page.tsx suffix to get the pagePath key.
    // Next.js private folders (prefixed with _) are excluded from routing,
    // so strip leading underscores from segments to match the route key
    // that page components pass to getAppPageContributorInfo().
    if (
      item.path.startsWith(APP_PAGES_PREFIX) &&
      item.path.endsWith("/page.tsx")
    ) {
      const pagePath = item.path
        .slice(APP_PAGES_PREFIX.length)
        .replace(/\/page\.tsx$/, "")

      // Normalize private folder prefixes: _vision → vision
      const normalized = pagePath
        .split("/")
        .map((seg) => (seg.startsWith("_") ? seg.slice(1) : seg))
        .join("/")

      appPagePaths.push(normalized)
    }
  }

  return { contentSlugs, appPagePaths, blobShas }
}

/**
 * Fetch GitHub contributors data for all content files and app pages.
 * This runs as a scheduled task (weekly) and stores results in Netlify Blobs.
 *
 * Commit history is cached per path under its own storage key and refetched
 * only when the file's blob SHA changes, including when it appears or goes
 * away. Everything is read at one master commit, and the result is always
 * built from the full set of paths, so any failure throws and leaves both
 * stored blobs as they were.
 */
export async function fetchGitHubContributors(): Promise<GitHubContributorsData> {
  const token = process.env.GITHUB_TOKEN_READ_ONLY

  if (!token) {
    throw new Error("GitHub token not set (GITHUB_TOKEN_READ_ONLY)")
  }

  console.log("Starting GitHub contributors fetch...")
  const startTime = Date.now()

  // Build name lookup from .all-contributorsrc for co-author resolution
  const nameLookup = await fetchNameLookup()
  console.log(`Loaded ${nameLookup.size} entries from .all-contributorsrc`)

  const {
    commit: {
      sha: commitSha,
      commit: { tree },
    },
  } = (await fetchGitHubJson("/branches/master", token)) as {
    commit: { sha: string; commit: { tree: { sha: string } } }
  }

  const { contentSlugs, appPagePaths, blobShas } = await discoverPathsFromTree(
    tree.sha,
    token
  )
  console.log(
    `Found ${contentSlugs.length} content slugs and ${appPagePaths.length} app pages in ${Date.now() - startTime}ms`
  )

  const getContentPaths = (slug: string) => [
    `${CONTENT_DIR}/${slug}/index.md`,
    `${OLD_CONTENT_DIR}/${slug}/index.md`,
  ]
  const allPaths = [
    ...new Set([
      ...contentSlugs.flatMap(getContentPaths),
      ...appPagePaths.flatMap(getAllHistoricalPaths),
    ]),
  ]

  const previous = await loadCommitCache()
  const paths: CommitCache["paths"] = {}
  const changedPaths: string[] = []
  for (const path of allPaths) {
    const cached = previous.paths[path]
    if (cached && cached.sha === (blobShas.get(path) ?? null)) {
      paths[path] = cached
    } else {
      changedPaths.push(path)
    }
  }

  console.log(
    `Fetching commits for ${changedPaths.length} of ${allPaths.length} paths (parallel batches of ${BATCH_SIZE})...`
  )
  await parallelBatch(
    changedPaths,
    async (path) => {
      const sha = blobShas.get(path) ?? null
      const commits = await fetchCommitsForPath(
        path,
        commitSha,
        sha !== null,
        token
      )
      paths[path] = { sha, commits }
    },
    BATCH_SIZE,
    BATCH_DELAY_MS
  )

  const getContributors = (filepaths: string[]) =>
    mergeContributors(
      filepaths.flatMap((path) =>
        transformCommits(paths[path].commits, nameLookup)
      )
    )

  const result: GitHubContributorsData = {
    content: {},
    appPages: {},
    generatedAt: new Date().toISOString(),
  }

  for (const slug of contentSlugs) {
    const contributors = getContributors(getContentPaths(slug))
    if (contributors.length > 0) result.content[slug] = contributors
  }
  for (const pagePath of appPagePaths) {
    const contributors = getContributors(getAllHistoricalPaths(pagePath))
    if (contributors.length > 0) result.appPages[pagePath] = contributors
  }

  // The result is complete without it: the next run just fetches more
  try {
    await set(KEYS.GITHUB_CONTRIBUTORS_CACHE, { ...previous, paths })
  } catch (error) {
    console.warn("Failed to store the commit cache:", error)
  }

  const totalContributors =
    Object.values(result.content).flat().length +
    Object.values(result.appPages).flat().length

  const totalTime = Date.now() - startTime
  console.log("GitHub contributors fetch complete", {
    contentFiles: Object.keys(result.content).length,
    appPages: Object.keys(result.appPages).length,
    totalContributors,
    totalTimeMs: totalTime,
    generatedAt: result.generatedAt,
  })

  return result
}
