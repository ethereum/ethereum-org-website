import fs from "fs"
import path from "path"

import { expect, test } from "@playwright/test"

import { fetchEvents } from "@/data-layer/fetchers/fetchEvents"
import mockEvents from "@/data-layer/mocks/fetch-events.json"

const stored = mockEvents.find((event) => event.logoImage && event.bannerImage)!
// uploadToS3 refuses http URLs, so these stand in for any failed upload
const FAILING_IMAGE = "http://example.com/image.png"

test.describe("fetchEvents when image uploads fail", () => {
  const originalFetch = globalThis.fetch
  const originalKey = process.env.SUPABASE_EVENTS_KEY
  const originalCwd = process.cwd()

  test.afterEach(() => {
    process.chdir(originalCwd)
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

  test("tells apart events at the same time with non-Latin titles", async () => {
    const testInfo = test.info()
    process.env.SUPABASE_EVENTS_KEY = "test"
    const events = ["東京", "大阪"].map((title) => ({
      ...stored,
      id: "",
      title,
      startTime: "2999-01-01T00:00:00Z",
      endTime: "2999-01-02T00:00:00Z",
      logoImage: `https://example.com/${title}/logo.png`,
      bannerImage: `https://example.com/${title}/banner.png`,
    }))
    // Mock data is read relative to the working directory
    const mocks = testInfo.outputPath("src/data-layer/mocks")
    fs.mkdirSync(mocks, { recursive: true })
    fs.writeFileSync(
      path.join(mocks, "fetch-events.json"),
      JSON.stringify(events)
    )
    process.chdir(testInfo.outputDir)
    globalThis.fetch = (async () =>
      Response.json(
        events.map((event) => ({
          ...event,
          logoImage: FAILING_IMAGE,
          bannerImage: FAILING_IMAGE,
        }))
      )) as typeof fetch

    const fetched = await fetchEvents()

    expect(fetched.map((event) => event.logoImage)).toEqual(
      events.map((event) => event.logoImage)
    )
    expect(fetched.map((event) => event.bannerImage)).toEqual(
      events.map((event) => event.bannerImage)
    )
  })
})
