import { expect, test } from "@playwright/test"

import { clearAccountHint } from "../../../src/components/Courses/progress-storage"

test("clearAccountHint does not throw when storage is blocked", () => {
  const removed: string[] = []
  const g = globalThis as Record<string, unknown>
  Object.defineProperty(g, "window", {
    configurable: true,
    value: {
      get localStorage() {
        throw new Error("SecurityError")
      },
    },
  })
  g.document = {
    documentElement: { removeAttribute: (n: string) => removed.push(n) },
  }
  try {
    expect(() => clearAccountHint()).not.toThrow()
    expect(removed).toHaveLength(1)
  } finally {
    delete g.window
    delete g.document
  }
})
