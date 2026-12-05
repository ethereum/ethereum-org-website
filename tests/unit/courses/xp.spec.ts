/**
 * One set of XP rules for the browser and the server, so an account's
 * verified XP adds up the same way as the total the learner sees.
 */

import { expect, test } from "@playwright/test"

import {
  examXp,
  lessonXp,
  XP_EXAM_PASS,
  XP_LESSON,
  XP_PERFECT_BONUS,
  XP_REPLAY,
} from "../../../src/lib/courses/rules"

test.describe("lessonXp", () => {
  test("a first finish earns the lesson, plus the bonus when perfect", () => {
    expect(lessonXp(true, 0.8)).toBe(XP_LESSON)
    expect(lessonXp(true, 1)).toBe(XP_LESSON + XP_PERFECT_BONUS)
  })

  test("every finish after that is a replay, perfect or not", () => {
    expect(lessonXp(false, 0.5)).toBe(XP_REPLAY)
    expect(lessonXp(false, 1)).toBe(XP_REPLAY)
  })
})

test.describe("examXp", () => {
  test("nothing finished earns nothing", () => {
    expect(examXp(0, false)).toBe(0)
  })

  test("each finished attempt that isn't the pass is a replay", () => {
    expect(examXp(2, false)).toBe(2 * XP_REPLAY)
    expect(examXp(1, true)).toBe(XP_EXAM_PASS)
    // Failed twice, passed, then took it again
    expect(examXp(4, true)).toBe(XP_EXAM_PASS + 3 * XP_REPLAY)
  })
})
