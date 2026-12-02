import { expect, test } from "@playwright/test"

import {
  generateDisplayName,
  isGeneratedName,
  NAME_ADJECTIVES,
  NAME_NOUNS,
} from "../../../src/lib/auth/display-name"
import { checkDisplayName } from "../../../src/lib/auth/name-filter"

test.describe("generated display names", () => {
  test("word lists have no repeats", () => {
    expect(new Set(NAME_ADJECTIVES).size).toBe(NAME_ADJECTIVES.length)
    expect(new Set(NAME_NOUNS).size).toBe(NAME_NOUNS.length)
  })

  // The server refuses names on these rules, so a generated one must pass
  test("every adjective and noun pair passes the server's name check", () => {
    for (const adjective of NAME_ADJECTIVES)
      for (const noun of NAME_NOUNS) {
        const name = `${adjective} ${noun}`
        expect(checkDisplayName(name), name).toBeNull()
      }
  })

  test("generates an adjective and a noun", () => {
    for (let i = 0; i < 200; i++) {
      const [adjective, noun, ...rest] = generateDisplayName().split(" ")
      expect(NAME_ADJECTIVES).toContain(adjective)
      expect(NAME_NOUNS).toContain(noun)
      expect(rest).toEqual([])
    }
  })

  test("tells a generated name from a chosen one", () => {
    expect(isGeneratedName(generateDisplayName())).toBe(true)
    expect(isGeneratedName("Curious Validator 42")).toBe(false)
    expect(isGeneratedName("Ada")).toBe(false)
    expect(isGeneratedName("Curious Ada")).toBe(false)
  })
})
