import { expect, test } from "@playwright/test"

import type { BuilderResourcesCatalogResource } from "@/lib/types"

import { rankDeveloperToolsResources } from "@/data-layer/fetchers/developer-tools/ranking"

const SEED = "https://github.com/seed/repo"

const tool = (
  name: string,
  repos: BuilderResourcesCatalogResource["repos"]
): BuilderResourcesCatalogResource => ({
  name,
  description: "",
  repos,
  tags: [],
  subcategory_id: "test",
})

test.describe("rankDeveloperToolsResources", () => {
  const originalFetch = globalThis.fetch
  const respondWith = (body: unknown, status = 200) => {
    globalThis.fetch = (async () =>
      new Response(JSON.stringify(body), { status })) as typeof fetch
  }

  test.afterEach(() => {
    globalThis.fetch = originalFetch
  })

  test("throws when the dependency graph fails or is empty", async () => {
    respondWith({}, 404)
    await expect(rankDeveloperToolsResources([])).rejects.toThrow("404")

    respondWith({})
    await expect(rankDeveloperToolsResources([])).rejects.toThrow("no repos")
  })

  test("only tools without scorable repos get the median", async () => {
    respondWith({ [SEED]: { "https://github.com/dep/repo": 1 } })

    const { resources, ranking } = await rankDeveloperToolsResources([
      tool("archived", [
        {
          href: "https://github.com/old/repo",
          stargazers: 1,
          isArchived: true,
          daysSincePush: 3000,
        },
      ]),
      tool("no-repos", []),
      tool("small", [
        {
          href: "https://github.com/dep/repo",
          stargazers: 5,
          daysSincePush: 1,
        },
      ]),
      tool("popular", [{ href: SEED, stargazers: 5000, daysSincePush: 1 }]),
    ])

    expect(resources.map(({ name }) => name)).toEqual([
      "popular",
      "no-repos",
      "small",
      "archived",
    ])
    expect(ranking.coverage.usedMedianFallbackCount).toBe(1)
  })
})
