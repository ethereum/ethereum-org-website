import { expect, test } from "@playwright/test"

import { fetchGitHubContributors } from "@/data-layer/fetchers/fetchGitHubContributors"

const CONTENT_FILE = "public/content/web3/index.md"
const OLD_APP_FILE = "src/pages/get-eth.tsx"
const APP_FILE = "app/[locale]/get-eth/page.tsx"

const commit = (login: string, date: string, message = "edit") => ({
  author: {
    login,
    avatar_url: "",
    html_url: `https://github.com/${login}`,
  },
  commit: { author: { name: login, date }, message },
})

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  })

test.describe("fetchGitHubContributors", () => {
  const originalFetch = globalThis.fetch
  const originalToken = process.env.GITHUB_TOKEN_READ_ONLY

  let commits: Record<string, ReturnType<typeof commit>[]>
  let truncated: boolean
  let contributorsRcStatus: number

  test.beforeEach(() => {
    commits = {}
    truncated = false
    contributorsRcStatus = 200
    process.env.GITHUB_TOKEN_READ_ONLY = "test-token"

    globalThis.fetch = (async (input: string | URL | Request) => {
      const url = new URL(input instanceof Request ? input.url : input)
      const pathname = decodeURIComponent(url.pathname)

      if (pathname.endsWith(".all-contributorsrc")) {
        return json({ contributors: [] }, contributorsRcStatus)
      }
      if (pathname.endsWith("/git/trees/master:public/content")) {
        const paths = ["web3/index.md", "translations/es/web3/index.md"]
        const tree = paths.map((path) => ({ path, type: "blob" }))
        return json({ tree, truncated })
      }
      if (pathname.endsWith("/git/trees/master:app/[locale]")) {
        const tree = [{ path: "get-eth/page.tsx", type: "blob" }]
        return json({ tree, truncated: false })
      }
      if (pathname.endsWith("/commits")) {
        // Same defaults as GitHub
        const perPage = Number(url.searchParams.get("per_page") ?? 30)
        const page = Number(url.searchParams.get("page") ?? 1)
        const all = commits[url.searchParams.get("path")!] ?? []
        return json(all.slice((page - 1) * perPage, page * perPage))
      }
      return json({}, 404)
    }) as typeof fetch
  })

  test.afterEach(() => {
    globalThis.fetch = originalFetch
    if (originalToken === undefined) delete process.env.GITHUB_TOKEN_READ_ONLY
    else process.env.GITHUB_TOKEN_READ_ONLY = originalToken
  })

  test("credits authors beyond the first page of commits", async () => {
    commits[CONTENT_FILE] = [
      ...Array.from({ length: 100 }, () =>
        commit("recent", "2026-01-01T00:00:00Z")
      ),
      commit("early", "2020-01-01T00:00:00Z"),
    ]

    const { content } = await fetchGitHubContributors()

    expect(Object.keys(content)).toEqual(["web3"])
    expect(content.web3.map((c) => c.login)).toEqual(["recent", "early"])
  })

  test("keeps the newest date when an author edited old and new paths", async () => {
    commits[OLD_APP_FILE] = [commit("alice", "2025-02-12T00:00:00Z")]
    commits[APP_FILE] = [
      commit("alice", "2026-12-21T00:00:00Z"),
      commit("bob", "2026-01-01T00:00:00Z"),
    ]

    const { appPages } = await fetchGitHubContributors()

    expect(appPages["get-eth"].map((c) => [c.login, c.date])).toEqual([
      ["alice", "2026-12-21T00:00:00Z"],
      ["bob", "2026-01-01T00:00:00Z"],
    ])
  })

  test("throws when GitHub truncates a file list", async () => {
    truncated = true
    await expect(fetchGitHubContributors()).rejects.toThrow(/truncated/)
  })

  test("throws when .all-contributorsrc cannot be read", async () => {
    contributorsRcStatus = 404
    await expect(fetchGitHubContributors()).rejects.toThrow(
      /all-contributorsrc/
    )
  })
})
