import * as fs from "fs"
import * as os from "os"
import * as path from "path"

import { expect, test } from "@playwright/test"

import { fetchGitHubContributors } from "@/data-layer/fetchers/fetchGitHubContributors"

const GAS_PAGE = "app/[locale]/gas/page.tsx"
const OLD_GAS_PAGE = "src/pages/gas.tsx"
const DAO_CONTENT = "public/content/dao/index.md"

const commit = (login: string, date: string) => ({
  author: { login, html_url: `https://github.com/${login}` },
  commit: { author: { name: login, date }, message: "Edit" },
})

test.describe("fetchGitHubContributors", () => {
  // Without a store to reach, storage reads and writes files under the cwd
  test.skip(process.env.USE_MOCK_DATA !== "true", "needs USE_MOCK_DATA=true")

  const originalFetch = globalThis.fetch
  const originalToken = process.env.GITHUB_TOKEN_READ_ONLY
  const originalCwd = process.cwd()

  let dir: string
  let cacheFile: string
  let commits: Record<string, ReturnType<typeof commit>[]>
  let blobShas: Record<string, string>
  let truncated: boolean
  let commitRequests: string[]

  test.beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), "contributors-"))
    fs.mkdirSync(path.join(dir, "src/data-layer/mocks"), { recursive: true })
    process.chdir(dir)
    cacheFile = path.join(
      dir,
      "src/data-layer/mocks/fetch-github-contributors-cache.json"
    )

    process.env.GITHUB_TOKEN_READ_ONLY = "test-token"
    truncated = false
    commitRequests = []
    blobShas = { [GAS_PAGE]: "gas-1", [DAO_CONTENT]: "dao-1" }
    commits = {
      [OLD_GAS_PAGE]: [commit("alice", "2026-08-20T00:00:00Z")],
      [GAS_PAGE]: [
        commit("alice", "2026-11-17T00:00:00Z"),
        commit("bob", "2026-10-01T00:00:00Z"),
      ],
      [DAO_CONTENT]: [commit("carol", "2026-09-01T00:00:00Z")],
    }

    const dirTree = (name: string) => ({ path: name, type: "tree", sha: name })
    const blobTree = (prefix: string) =>
      Object.entries(blobShas)
        .filter(([file]) => file.startsWith(prefix))
        .map(([file, sha]) => ({
          path: file.slice(prefix.length),
          type: "blob",
          sha,
        }))

    globalThis.fetch = (async (input: string | URL) => {
      const url = new URL(String(input))
      const file = url.searchParams.get("path")
      if (file) {
        commitRequests.push(file)
        return Response.json(commits[file] ?? [])
      }
      if (url.pathname.endsWith("/.all-contributorsrc")) {
        return Response.json({ contributors: [] })
      }
      if (url.pathname.endsWith("/branches/master")) {
        return Response.json({
          commit: { sha: "head", commit: { tree: { sha: "root" } } },
        })
      }
      const trees: Record<string, object[]> = {
        root: [dirTree("app"), dirTree("public")],
        public: [dirTree("content")],
        content: [dirTree("dao"), dirTree("translations")],
        app: blobTree("app/"),
        dao: blobTree("public/content/dao/"),
      }
      const sha = url.pathname.split("/").at(-1)!
      return Response.json({
        truncated: truncated && sha === "dao",
        tree: trees[sha],
      })
    }) as typeof fetch
  })

  test.afterEach(() => {
    globalThis.fetch = originalFetch
    if (originalToken === undefined) delete process.env.GITHUB_TOKEN_READ_ONLY
    else process.env.GITHUB_TOKEN_READ_ONLY = originalToken
    process.chdir(originalCwd)
    fs.rmSync(dir, { recursive: true, force: true })
  })

  test("a legacy path never hides a newer date", async () => {
    const { appPages } = await fetchGitHubContributors()

    expect(appPages.gas.map(({ login, date }) => [login, date])).toEqual([
      ["alice", "2026-11-17T00:00:00Z"],
      ["bob", "2026-10-01T00:00:00Z"],
    ])
  })

  test("only paths whose blob changed are fetched again", async () => {
    const full = await fetchGitHubContributors()
    commitRequests = []

    const unchanged = await fetchGitHubContributors()
    expect(commitRequests).toEqual([])
    expect(unchanged.content).toEqual(full.content)
    expect(unchanged.appPages).toEqual(full.appPages)

    blobShas[DAO_CONTENT] = "dao-2"
    commits[DAO_CONTENT].unshift(commit("dave", "2026-12-01T00:00:00Z"))
    const changed = await fetchGitHubContributors()
    expect(commitRequests).toEqual([DAO_CONTENT])
    expect(changed.content.dao[0].login).toBe("dave")
  })

  test("a moved page is refetched at both its old and new path", async () => {
    await fetchGitHubContributors()
    commitRequests = []

    delete blobShas[GAS_PAGE]
    blobShas["app/[locale]/_gas/page.tsx"] = "gas-1"
    const move = commit("erin", "2026-12-01T00:00:00Z")
    commits[GAS_PAGE].unshift(move)
    commits["app/[locale]/_gas/page.tsx"] = [move]

    const { appPages } = await fetchGitHubContributors()
    expect(commitRequests.toSorted()).toEqual([
      "app/[locale]/_gas/page.tsx",
      GAS_PAGE,
    ])
    expect(appPages.gas.map(({ login }) => login)).toEqual([
      "alice",
      "erin",
      "bob",
    ])
  })

  test("an unusable cache means a full fetch", async () => {
    const full = await fetchGitHubContributors()
    const fullRequests = commitRequests.length
    const cache = JSON.parse(fs.readFileSync(cacheFile, "utf-8"))

    for (const text of [
      "{ not json",
      JSON.stringify({ ...cache, version: 0 }),
      JSON.stringify({ ...cache, fullFetchAt: "2020-01-01T00:00:00Z" }),
      JSON.stringify({
        ...cache,
        paths: { ...cache.paths, [DAO_CONTENT]: { sha: "dao-1" } },
      }),
    ]) {
      fs.writeFileSync(cacheFile, text)
      commitRequests = []
      const { content, appPages } = await fetchGitHubContributors()
      expect(commitRequests).toHaveLength(fullRequests)
      expect({ content, appPages }).toEqual({
        content: full.content,
        appPages: full.appPages,
      })
    }
  })

  test("a truncated tree or a missing history throws and keeps the cache", async () => {
    await fetchGitHubContributors()
    const cache = fs.readFileSync(cacheFile, "utf-8")

    truncated = true
    await expect(fetchGitHubContributors()).rejects.toThrow("truncated")

    truncated = false
    blobShas[DAO_CONTENT] = "dao-2"
    commits[DAO_CONTENT] = []
    await expect(fetchGitHubContributors()).rejects.toThrow("no commit history")

    expect(fs.readFileSync(cacheFile, "utf-8")).toBe(cache)
  })
})
