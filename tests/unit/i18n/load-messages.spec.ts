import { merge } from "lodash"
import { expect, test } from "@playwright/test"

import { loadMessages, loadMessagesWithFallback } from "@/lib/i18n/loadMessages"

test.describe("loadMessagesWithFallback", () => {
  test("fills a locale's missing keys with English", async () => {
    const [en, es] = await Promise.all([loadMessages("en"), loadMessages("es")])

    expect(await loadMessagesWithFallback("es")).toEqual(merge({}, en, es))
  })

  test("returns one shared result per locale, also for concurrent first calls", async () => {
    const [first, second] = await Promise.all([
      loadMessagesWithFallback("ja"),
      loadMessagesWithFallback("ja"),
    ])

    expect(first).toBe(second)
    expect(await loadMessagesWithFallback("ja")).toBe(first)
  })

  test("gives unknown locales the English messages without a copy", async () => {
    expect(await loadMessagesWithFallback("api")).toBe(await loadMessages("en"))
  })
})
