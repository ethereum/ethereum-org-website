/**
 * Seeding manifests for locale files translated outside the pipeline (copy
 * migrated from markdown into a new JSON namespace), so the next run treats
 * them as current instead of retranslating them.
 */

import { expect, test } from "@playwright/test"

// Side-effect import: config.ts throws on a missing GITHUB_API_TOKEN at import time.
import "./env-shim"

import { routePair } from "@/scripts/intl-pipeline/config"
import { seedErrors } from "@/scripts/intl-pipeline/lib/gates"
import {
  hasEnglishChanged,
  seedManifests,
} from "@/scripts/intl-pipeline/lib/llm/manifest-adapter"

const SHA = "a".repeat(40)

test.describe("seedManifests", () => {
  const english = JSON.stringify(
    {
      "page-glossary-title": "Glossary",
      "page-glossary-count": "{count, plural, one {# term} other {# terms}}",
    },
    null,
    2
  )

  test("a JSON file gets a source manifest the next run reads as current", () => {
    const { source } = seedManifests(
      english,
      "src/intl/en/page-glossary.json",
      "json",
      "de",
      SHA
    )
    expect(JSON.parse(source).sourceCommitSha).toBe(SHA)
    expect(hasEnglishChanged(english, source, "json")).toBe(false)
    const changed = english.replace("Glossary", "Ethereum glossary")
    expect(hasEnglishChanged(changed, source, "json")).toBe(true)
  })

  test("and a translation manifest tied to that source", () => {
    const { source, translation } = seedManifests(
      english,
      "src/intl/en/page-glossary.json",
      "json",
      "de",
      SHA
    )
    const parsed = JSON.parse(translation ?? "{}")
    expect(parsed.locale).toBe("de")
    expect(parsed.englishManifestHash).toBe(JSON.parse(source).rootHash)
  })

  test("a markdown file gets a source manifest only", () => {
    const md =
      "---\ntitle: Glossary\nlang: en\n---\n\n## Terms {#terms}\n\nText.\n"
    const { source, translation } = seedManifests(
      md,
      "public/content/x/index.md",
      "markdown",
      "de",
      SHA
    )
    expect(hasEnglishChanged(md, source, "markdown")).toBe(false)
    expect(translation).toBeNull()
  })
})

test.describe("routePair", () => {
  const route = (
    stampOnly: boolean,
    hasLocale: boolean,
    hasManifest: boolean,
    mode = "auto"
  ) => routePair({ mode, stampOnly, hasLocale, hasManifest })

  test("a stamp run seeds a translated file with no manifest", () => {
    expect(route(true, true, false)).toBe("seed")
  })

  test("a stamp run never translates a missing locale file", () => {
    expect(route(true, false, false)).toBe("skip")
  })

  test("a stamp run with a manifest goes on to the English diff", () => {
    expect(route(true, true, true)).toBe("incremental")
  })

  test("without a stamp, a missing manifest or locale file is translated in full", () => {
    expect(route(false, true, false)).toBe("full")
    expect(route(false, false, false)).toBe("full")
    expect(route(false, true, true, "full")).toBe("full")
    expect(route(false, true, true)).toBe("incremental")
  })
})

test.describe("seedErrors", () => {
  const english = JSON.stringify({
    a: "Glossary",
    b: "{count, plural, one {# term} other {# terms}}",
  })

  test("a complete locale file may be seeded", () => {
    const de = JSON.stringify({
      a: "Glossar",
      b: "{count, plural, one {# Begriff} other {# Begriffe}}",
    })
    expect(seedErrors("json", english, de, "src/intl/de/x.json")).toEqual([])
  })

  test("a locale file still mostly in English is refused, a name or two is not", () => {
    const en = JSON.stringify({
      a: "What is a glossary entry",
      b: "Search the glossary terms",
      c: "Ethereum Foundation",
    })
    const copied = en
    expect(seedErrors("json", en, copied, "src/intl/de/x.json").join()).toMatch(
      /untranslated/
    )
    const translated = JSON.stringify({
      a: "Was ist ein Glossareintrag",
      b: "Durchsuche die Glossarbegriffe",
      c: "Ethereum Foundation",
    })
    expect(seedErrors("json", en, translated, "src/intl/de/x.json")).toEqual([])
  })

  test("a locale file missing a key is refused", () => {
    const de = JSON.stringify({ a: "Glossar" })
    expect(
      seedErrors("json", english, de, "src/intl/de/x.json").length
    ).toBeGreaterThan(0)
  })
})
