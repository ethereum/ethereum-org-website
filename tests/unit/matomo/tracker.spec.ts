import { expect, test } from "@playwright/test"

import { init, push } from "../../../src/lib/utils/matomo"

type FakeScript = { src?: string; async?: boolean }

const globals = globalThis as unknown as {
  window?: { _paq?: unknown }
  document?: unknown
}

let inserted: FakeScript[]

test.beforeEach(() => {
  inserted = []
  const firstScript = {
    parentNode: { insertBefore: (el: FakeScript) => inserted.push(el) },
  }
  globals.window = {}
  globals.document = {
    createElement: () => ({}),
    getElementsByTagName: () => [firstScript],
  }
})

test.afterEach(() => {
  delete globals.window
  delete globals.document
})

test.describe("Matomo tracker", () => {
  test("queues the first page view after the caller's own setup", () => {
    init({
      url: "https://matomo.example",
      siteId: "4",
      onInitialization: () => push(["setCustomDimension", 2, "human"]),
    })

    expect(globals.window?._paq).toEqual([
      ["setCustomDimension", 2, "human"],
      ["trackPageView"],
      ["enableLinkTracking"],
      ["setTrackerUrl", "https://matomo.example/matomo.php"],
      ["setSiteId", "4"],
    ])
    expect(inserted).toEqual([
      { async: true, src: "https://matomo.example/matomo.js" },
    ])
  })

  test("keeps entries queued before init", () => {
    push(["setCustomDimension", 1, "Original"])
    init({ url: "https://matomo.example", siteId: "4", onInitialization() {} })

    expect((globals.window?._paq as unknown[]).slice(0, 2)).toEqual([
      ["setCustomDimension", 1, "Original"],
      ["trackPageView"],
    ])
  })

  test("hands calls to the tracker once it has replaced the queue", () => {
    const calls: unknown[] = []
    globals.window = { _paq: { push: (args: unknown) => calls.push(args) } }
    push(["trackPageView"])

    expect(calls).toEqual([["trackPageView"]])
  })

  test("queues and loads nothing without a URL", () => {
    init({
      url: "",
      siteId: "4",
      onInitialization: () => push(["setCustomDimension", 2, "human"]),
    })

    expect(globals.window?._paq).toBeUndefined()
    expect(inserted).toEqual([])
  })
})
