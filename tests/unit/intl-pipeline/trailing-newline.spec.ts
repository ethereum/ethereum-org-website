/**
 * File endings on pipeline output, set by `finishOutput` inside sanitize.
 *
 * A full translation mirrors its English source (`matchTrailingNewline`): the
 * model drops the trailing newline often enough to matter, and the six English
 * files that end without one keep translations that match them. An incremental
 * output keeps the ending of the locale file it replaces (`keepCommittedText`)
 * until English changes its own ending.
 */

import { expect, test } from "@playwright/test"

import {
  finishOutput,
  matchTrailingNewline,
} from "@/scripts/intl-pipeline/pipeline"

test("adds the newline the model dropped", () => {
  expect(matchTrailingNewline("<QuizWidget />", "<QuizWidget />\n")).toBe(
    "<QuizWidget />\n"
  )
})

test("leaves output that already matches", () => {
  expect(matchTrailingNewline("text\n", "english\n")).toBe("text\n")
})

test("is idempotent", () => {
  const once = matchTrailingNewline("a", "b\n")
  expect(matchTrailingNewline(once, "b\n")).toBe(once)
})

test("does not add one when English has none", () => {
  expect(matchTrailingNewline("text\n", "english")).toBe("text")
})

test("mirrors a multi-newline ending exactly", () => {
  expect(matchTrailingNewline("text\n", "english\n\n")).toBe("text\n\n")
  expect(matchTrailingNewline("text\n\n\n", "english\n")).toBe("text\n")
})

test("leaves interior newlines alone", () => {
  expect(matchTrailingNewline("a\n\nb", "en\n")).toBe("a\n\nb\n")
})

test("empty output stays empty", () => {
  expect(matchTrailingNewline("", "english\n")).toBe("")
})

// main.ts and the identity sweep finish every output through finishOutput
test.describe("finishOutput", () => {
  const OUT = "# T {#t}\n\nEins.\n\nTwo.\n"

  test("an incremental output keeps the locale's missing final newline", () => {
    const base = "# T {#t}\n\nEins."
    expect(
      finishOutput(
        "markdown",
        OUT,
        OUT,
        "# T {#t}\n\nOne.\n\nTwo.\n",
        base,
        "# T {#t}\n\nOne.\n"
      )
    ).toBe("# T {#t}\n\nEins.\n\nTwo.")
  })

  test("a full output mirrors English's ending", () => {
    expect(finishOutput("markdown", OUT, OUT, "# T {#t}\n\nOne.\n\nTwo.")).toBe(
      "# T {#t}\n\nEins.\n\nTwo."
    )
    expect(finishOutput("markdown", "Eins.", "Eins.", "One.\n")).toBe("Eins.\n")
  })
})
