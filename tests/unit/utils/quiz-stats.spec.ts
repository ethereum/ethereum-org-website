import { expect, test } from "@playwright/test"

import { INITIAL_USER_STATS, normalizeUserStats } from "@/components/Quiz/utils"

const stats = {
  score: 5,
  average: [100],
  completed: { "what-is-ethereum": [true, 5] },
}

test("normalizeUserStats keeps valid stats", () => {
  expect(normalizeUserStats(stats)).toEqual(stats)
})

test("normalizeUserStats reads the old string format", () => {
  expect(
    normalizeUserStats({ ...stats, completed: JSON.stringify(stats.completed) })
  ).toEqual(stats)
})

test("normalizeUserStats falls back to empty stats", () => {
  for (const stored of [
    null,
    undefined,
    {},
    [],
    5,
    "text",
    { score: "5", average: null, completed: null },
    { completed: "{broken" },
    { completed: "null" },
  ])
    expect(normalizeUserStats(stored)).toEqual(INITIAL_USER_STATS)
})

test("normalizeUserStats drops only the damaged parts", () => {
  expect(
    normalizeUserStats({
      ...stats,
      average: [100, null],
      completed: { ...stats.completed, web3: null, daos: [true] },
    })
  ).toEqual(stats)
})
