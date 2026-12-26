import { expect, test } from "@playwright/test"

import { LATEST_RSS_WINDOW_DAYS } from "@/data/latest/sources"
import { fetchRSS, toExcerpt } from "@/data-layer/fetchers/fetchRSS"
import mockFeeds from "@/data-layer/mocks/fetch-rss.json"

test.describe("toExcerpt", () => {
  test("decodes numeric and named entities", () => {
    expect(toExcerpt("<p>It&#8217;s&#xa0;here &#x1F682;&hellip;</p>")).toBe(
      "It’s here 🚂…"
    )
    expect(toExcerpt("a &amp;#8217; b &amp; c &quot;d&quot;")).toBe(
      'a ’ b & c "d"'
    )
  })

  test("leaves entities it cannot decode", () => {
    expect(toExcerpt("a &#99999999; &bogus; b")).toBe("a &#99999999; &bogus; b")
  })
})

test.describe("fetchRSS with a failing source", () => {
  const originalFetch = globalThis.fetch
  const originalSetTimeout = globalThis.setTimeout
  const originalNow = Date.now
  const stored = mockFeeds.find((group) => group.length > 1)!
  const failingFeed = stored[0].sourceFeedUrl

  test.beforeEach(() => {
    // One minute after the oldest stored item leaves the window
    const leavesWindow = new Date(stored.at(-1)!.pubDate)
    leavesWindow.setUTCDate(leavesWindow.getUTCDate() + LATEST_RSS_WINDOW_DAYS)
    Date.now = () => leavesWindow.getTime() + 60_000
    // Skip the pause between feeds
    globalThis.setTimeout = ((fn: () => void, ms?: number) =>
      originalSetTimeout(fn, ms === 500 ? 0 : ms)) as typeof setTimeout
  })

  test.afterEach(() => {
    globalThis.fetch = originalFetch
    globalThis.setTimeout = originalSetTimeout
    Date.now = originalNow
  })

  test("keeps its stored items that are still inside the window", async () => {
    const emptyFeed =
      "<rss><channel><link>https://example.com</link><item><title>x</title></item></channel></rss>"
    globalThis.fetch = (async (input: string | URL | Request) =>
      String(input) === failingFeed
        ? new Response(null, { status: 404 })
        : new Response(emptyFeed)) as typeof fetch

    const groups = (await fetchRSS()).filter((group) => group.length > 0)

    expect(groups).toEqual([stored.slice(0, -1)])
  })

  test("still throws when every source fails", async () => {
    globalThis.fetch = (async () =>
      new Response(null, { status: 404 })) as typeof fetch

    await expect(fetchRSS()).rejects.toThrow("Failed to fetch all RSS feeds")
  })
})
