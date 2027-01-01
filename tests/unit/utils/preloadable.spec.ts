import { expect, test } from "@playwright/test"

import { preloadable } from "@/lib/utils/preloadable"

test("preload loads a chunk once, and again after a failure", async () => {
  let calls = 0
  const { preload, isLoaded } = preloadable(
    () =>
      ++calls === 1
        ? Promise.reject(new Error("offline"))
        : Promise.resolve(() => null),
    () => null
  )
  await expect(preload()).rejects.toThrow("offline")
  expect(isLoaded()).toBe(false)

  await Promise.all([preload(), preload()])
  expect(isLoaded()).toBe(true)
  expect(calls).toBe(2)
})
