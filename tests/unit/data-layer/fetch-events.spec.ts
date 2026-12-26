import { expect, test } from "@playwright/test"

import { fetchEvents } from "@/data-layer/fetchers/fetchEvents"
import mockEvents from "@/data-layer/mocks/fetch-events.json"

const stored = mockEvents.find((event) => event.logoImage && event.bannerImage)!
// uploadToS3 refuses http URLs, so these stand in for any failed upload
const FAILING_IMAGE = "http://example.com/image.png"

test.describe("fetchEvents when image uploads fail", () => {
  const originalFetch = globalThis.fetch
  const originalKey = process.env.SUPABASE_EVENTS_KEY

  test.afterEach(() => {
    globalThis.fetch = originalFetch
    if (originalKey === undefined) delete process.env.SUPABASE_EVENTS_KEY
    else process.env.SUPABASE_EVENTS_KEY = originalKey
  })

  test("keeps stored images and does not reuse them for another event with the same title", async () => {
    process.env.SUPABASE_EVENTS_KEY = "test"
    const event = {
      ...stored,
      logoImage: FAILING_IMAGE,
      bannerImage: FAILING_IMAGE,
    }
    globalThis.fetch = (async () =>
      Response.json([
        event,
        {
          ...event,
          startTime: "2999-01-01T00:00:00Z",
          endTime: "2999-01-02T00:00:00Z",
        },
      ])) as typeof fetch

    const [known, sameTitle] = await fetchEvents()

    expect(known.logoImage).toBe(stored.logoImage)
    expect(known.bannerImage).toBe(stored.bannerImage)
    expect(sameTitle.logoImage).toBe("")
    expect(sameTitle.bannerImage).toBe("")
  })
})
