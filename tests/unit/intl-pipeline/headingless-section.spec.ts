/**
 * A section English added that the locale already carries without its heading
 * (known-patterns #139). Fixtures are the real files from run 47276120774 /
 * PR #20083: English at the manifest commit and at the run's base, and the
 * fr/zh locale files as they were on dev before the run.
 */

import { readFileSync } from "node:fs"
import { join } from "node:path"
import { expect, test } from "@playwright/test"

import {
  findStructuralRegressions,
  pipeline,
} from "../../../src/scripts/intl-pipeline"

const DIR = join(
  __dirname,
  "../../fixtures/incremental/regression/data-and-analytics"
)
const read = (name: string) => readFileSync(join(DIR, name), "utf-8")
const englishA = read("english-a.md")
const englishB = read("english-b.md")

// A new section's reply carries its translated heading, as buildSectionList asks
const llm = (_: string, english: string) =>
  english.replace(/^(#+ )(.*?)( \{#)/m, "$1T-$2$3")

const count = (text: string, s: string) => text.split(s).length - 1

const MOBULA = "](https://mobula.io/)"
const ENVIO = "](https://envio.dev/)"

for (const [locale, mobula, envio] of [
  [
    "fr",
    "[Mobula](https://mobula.io/) est une API",
    "[Envio](https://envio.dev/) est un framework",
  ],
  ["zh", "[Mobula](https://mobula.io/) 是", "[Envio](https://envio.dev/) 是"],
] as const) {
  test(`${locale}: headingless Mobula and Envio get their headings, not a second copy`, () => {
    const localeA = read(`locale-a.${locale}.md`)
    const out = pipeline(englishA, englishB, localeA, "markdown", llm)

    expect(count(out, MOBULA)).toBe(count(englishB, MOBULA))
    expect(count(out, ENVIO)).toBe(count(englishB, ENVIO))
    expect(out).toContain(`## T-Mobula {#mobula}\n\n${mobula}`)
    expect(out).toContain(`## T-Envio {#envio}\n\n${envio}`)
    expect(out).not.toContain("is a high-performance crypto data API")
    expect(out).toMatch(/\n\n## [^\n]*\{#evm-query-language\}/)
    expect(findStructuralRegressions(englishA, localeA, englishB, out)).toEqual(
      []
    )
  })
}

test("a genuinely new section beside a headingless one is still inserted whole", () => {
  const localeA = read("locale-a.fr.md").replace(
    /\n+\[Envio\][^\n]*\n\nPour commencer, suivez[^\n]*/,
    ""
  )
  expect(localeA).not.toContain(ENVIO)
  const out = pipeline(englishA, englishB, localeA, "markdown", llm)

  expect(count(out, MOBULA)).toBe(count(englishB, MOBULA))
  expect(out).toContain(
    "## T-Mobula {#mobula}\n\n[Mobula](https://mobula.io/) est une API"
  )
  expect(count(out, ENVIO)).toBe(1)
  expect(out).toContain(
    "## T-Envio {#envio}\n\n[Envio](https://envio.dev/) is an indexing framework"
  )
  expect(findStructuralRegressions(englishA, localeA, englishB, out)).toEqual(
    []
  )
})

test("a merge that duplicates links the old locale already had is a regression", () => {
  const localeA = read("locale-a.fr.md")
  const section = (id: string) => {
    const start = englishB.indexOf(`## `, englishB.indexOf(`{#${id}}`) - 40)
    return englishB.slice(start, englishB.indexOf("\n## ", start) + 1)
  }
  const duplicated = localeA
    .replace(
      "## EVM Query Language",
      `\n${section("mobula")}\n## EVM Query Language`
    )
    .replace("## Lectures", `\n${section("envio")}\n## Lectures`)
  expect(count(duplicated, MOBULA)).toBe(2 * count(englishB, MOBULA))

  const details = findStructuralRegressions(
    englishA,
    localeA,
    englishB,
    duplicated
  ).map((r) => r.detail)
  expect(details).toContain("https://mobula.io/ duplicated in locale")
  expect(details).toContain("https://envio.dev/ duplicated in locale")
})

test("new sections that cannot be matched are inserted whole; a weak one warns", () => {
  const enA =
    "## A {#a}\n\nAlpha text.\n\n## C {#c}\n\nGamma text.\n\nSee [docs](/docs/).\n"
  const enB =
    "## A {#a}\n\nAlpha text.\n\n## B {#b}\n\nBeta text with nothing to match.\n\n## C {#c}\n\nGamma text.\n\nSee [docs](/docs/).\n\n## D {#d}\n\nDelta, read [docs](/docs/).\n"
  const locA =
    "## A-fr {#a}\n\nAlpha fr.\n\nBeta fr.\n\n## C-fr {#c}\n\nGamma fr.\n\nVoir [docs](/docs/).\n"
  const warnings: string[] = []
  const realWarn = console.warn
  console.warn = (...args: unknown[]) => warnings.push(args.join(" "))
  try {
    const out = pipeline(enA, enB, locA, "markdown", llm)
    expect(out).toContain("## T-B {#b}\n\nBeta text with nothing to match.")
    expect(out).toContain("Beta fr.")
    // D reuses C's only link, but C has no surplus block for D to claim
    expect(out).toMatch(
      /Voir \[docs\]\(\/docs\/\)\.\n+## T-D \{#d\}\n\nDelta, read \[docs\]/
    )
  } finally {
    console.warn = realWarn
  }
  expect(warnings.some((w) => w.includes(`"b"`))).toBe(true)
  expect(warnings.some((w) => w.includes(`"d"`))).toBe(false)
})

test("a new section whose predecessor's own blocks share its links is inserted whole", () => {
  // No predecessor in the locale: the preamble is not the section before
  const firstA =
    "Intro one.\n\nIntro two [d](/d/).\n\n## A {#a}\n\nAlpha [a](/a/).\n"
  const firstB =
    "Intro one.\n\nIntro two [d](/d/).\n\n## N {#n}\n\nNew text [d](/d/).\n\n## A {#a}\n\nAlpha [a](/a/).\n"
  const firstLoc =
    "Intro un.\n\nIntro deux [d](/d/).\n\n## A-fr {#a}\n\nAlpha fr [a](/a/).\n"
  expect(pipeline(firstA, firstB, firstLoc, "markdown", llm)).toContain(
    "Intro deux [d](/d/).\n\n## T-N {#n}\n\nNew text [d](/d/)."
  )

  // The predecessor's paragraph split in two: its link is its own, not an orphan
  const splitA =
    "## A {#a}\n\nAlpha one. Alpha two [x](/x/).\n\n## Z {#z}\n\nZed.\n"
  const splitB =
    "## A {#a}\n\nAlpha one. Alpha two [x](/x/).\n\n## B {#b}\n\nSee the [x](/x/) guide.\n\n## Z {#z}\n\nZed.\n"
  const splitLoc =
    "## A-fr {#a}\n\nAlpha un.\n\nAlpha deux [x](/x/).\n\n## Z-fr {#z}\n\nZed fr.\n"
  expect(pipeline(splitA, splitB, splitLoc, "markdown", llm)).toContain(
    "Alpha deux [x](/x/).\n\n## T-B {#b}\n\nSee the [x](/x/) guide."
  )
})

test("consecutive headingless sections each get their heading", () => {
  const enA = "## A {#a}\n\nAlpha [a](/a/).\n\n## Z {#z}\n\nZed [z](/z/).\n"
  const enB =
    "## A {#a}\n\nAlpha [a](/a/).\n\n## B {#b}\n\nBeta [b](/b/).\n\n## C {#c}\n\nGamma [c](/c/).\n\n## Z {#z}\n\nZed [z](/z/).\n"
  const both =
    "## A-fr {#a}\n\nAlpha fr [a](/a/).\n\nBeta fr [b](/b/).\n\nGamma fr [c](/c/).\n\n## Z-fr {#z}\n\nZed fr [z](/z/).\n"
  const out = pipeline(enA, enB, both, "markdown", llm)
  expect(out).toContain(
    "Alpha fr [a](/a/).\n\n## T-B {#b}\n\nBeta fr [b](/b/).\n\n## T-C {#c}\n\nGamma fr [c](/c/).\n\n## Z-fr"
  )
  expect(findStructuralRegressions(enA, both, enB, out)).toEqual([])

  // Only C is headingless: B is new and goes in ahead of C's paragraph
  const onlyC =
    "## A-fr {#a}\n\nAlpha fr [a](/a/).\n\nGamma fr [c](/c/).\n\n## Z-fr {#z}\n\nZed fr [z](/z/).\n"
  const out2 = pipeline(enA, enB, onlyC, "markdown", llm)
  expect(out2).toContain(
    "Alpha fr [a](/a/).\n\n## T-B {#b}\n\nBeta [b](/b/).\n\n## T-C {#c}\n\nGamma fr [c](/c/).\n\n## Z-fr"
  )
  expect(findStructuralRegressions(enA, onlyC, enB, out2)).toEqual([])
})

test("a link English adds where the locale already had an extra copy is not a duplicate", () => {
  const enA = "## A {#a}\n\nAlpha [x](/x/).\n\n## B {#b}\n\nBeta.\n"
  const enB =
    "## A {#a}\n\nAlpha [x](/x/).\n\n## B {#b}\n\nBeta, see [x](/x/).\n"
  const locA =
    "## A-fr {#a}\n\nAlpha fr [x](/x/), encore [x](/x/).\n\n## B-fr {#b}\n\nBeta fr.\n"
  const locB =
    "## A-fr {#a}\n\nAlpha fr [x](/x/), encore [x](/x/).\n\n## B-fr {#b}\n\nBeta fr, voir [x](/x/).\n"
  expect(findStructuralRegressions(enA, locA, enB, locB)).toEqual([])
})

test("a new section after a retranslated predecessor that gained its code is inserted whole", () => {
  const enA = "## C {#c}\n\nOne.\n\nTwo.\n\nThree.\n\n## Z {#z}\n\nZed.\n"
  const enB =
    "## C {#c}\n\nOne.\n\nTwo.\n\nThree, run `foo`.\n\n## D {#d}\n\nThe `foo` command does things.\n\n## Z {#z}\n\nZed.\n"
  const locA =
    "## C-fr {#c}\n\nUn.\n\nDeux.\n\nTrois.\n\n## Z-fr {#z}\n\nZed fr.\n"
  const out = pipeline(enA, enB, locA, "markdown", llm)
  expect(out).toContain(
    "Three, run `foo`.\n\n## T-D {#d}\n\nThe `foo` command does things."
  )
})

test("a token-free paragraph of the predecessor is not taken for a headingless section", () => {
  const enA =
    "## A {#a}\n\nAlpha [a](/a/).\n\nAlpha closing remark.\n\n## Z {#z}\n\nZed.\n"
  const enB =
    "## A {#a}\n\nAlpha [a](/a/).\n\nAlpha closing remark.\n\n## B {#b}\n\nBeta plain words.\n\n## C {#c}\n\nGamma [c](/c/).\n\n## Z {#z}\n\nZed.\n"
  const locA =
    "## A-fr {#a}\n\nAlpha fr [a](/a/).\n\nRemarque finale fr.\n\nGamma fr [c](/c/).\n\n## Z-fr {#z}\n\nZed fr.\n"
  expect(pipeline(enA, enB, locA, "markdown", llm)).toContain(
    "Remarque finale fr.\n\n## T-B {#b}\n\nBeta plain words.\n\n## T-C {#c}\n\nGamma fr [c](/c/).\n\n## Z-fr"
  )
})

test("a leftover locale paragraph with the same link but other numbers or length is not matched", () => {
  const enA = "## A {#a}\n\nAlpha [x](/x/).\n\n## Z {#z}\n\nZed.\n"
  const numbersB =
    "## A {#a}\n\nAlpha [x](/x/).\n\n## B {#b}\n\nVersion 3 adds [x](/x/).\n\n## Z {#z}\n\nZed.\n"
  const numbersLoc =
    "## A-fr {#a}\n\nAlpha fr [x](/x/).\n\nLa version 2 ajoutait [x](/x/).\n\n## Z-fr {#z}\n\nZed fr.\n"
  expect(pipeline(enA, numbersB, numbersLoc, "markdown", llm)).toContain(
    "La version 2 ajoutait [x](/x/).\n\n## T-B {#b}\n\nVersion 3 adds [x](/x/)."
  )

  const prevA =
    "## A {#a}\n\nAlpha explains the whole topic at some length, see [x](/x/) for details.\n\n## Z {#z}\n\nZed.\n"
  const lengthB = prevA.replace(
    "## Z",
    "## B {#b}\n\nBeta is a new section that walks through the [x](/x/) setup step by step, at length.\n\n## Z"
  )
  const lengthLoc =
    "## A-fr {#a}\n\nAlpha explique tout le sujet assez longuement, voir [x](/x/) pour les details.\n\nVieux [x](/x/).\n\n## Z-fr {#z}\n\nZed fr.\n"
  expect(pipeline(prevA, lengthB, lengthLoc, "markdown", llm)).toContain(
    "Vieux [x](/x/).\n\n## T-B {#b}\n\nBeta is a new section"
  )
})

test("a link-free new section beside a headingless one never takes a predecessor paragraph", () => {
  const enA =
    "## A {#a}\n\nAlpha one. Alpha two, see [a](/a/).\n\n## Z {#z}\n\nZed.\n"
  const enB =
    "## A {#a}\n\nAlpha one. Alpha two, see [a](/a/).\n\n## B {#b}\n\nBeta plain words.\n\n## C {#c}\n\nGamma [c](/c/).\n\n## Z {#z}\n\nZed.\n"
  const locA =
    "## A-fr {#a}\n\nAlpha un, voir [a](/a/).\n\nAlpha deux.\n\nGamma fr [c](/c/).\n\n## Z-fr {#z}\n\nZed fr.\n"
  // The split predecessor no longer pairs with English, so nothing is matched:
  // both go in whole and the duplicate sends the file to full translation
  const out = pipeline(enA, enB, locA, "markdown", llm)
  expect(out).toContain(
    "Alpha un, voir [a](/a/).\n\nAlpha deux.\n\nGamma fr [c](/c/).\n\n## T-B {#b}\n\nBeta plain words.\n\n## T-C {#c}"
  )
  expect(
    findStructuralRegressions(enA, locA, enB, out).map((r) => r.detail)
  ).toContain("/c/ duplicated in locale")
})

test("a short leftover with the same link does not stand in for a long new section", () => {
  const long =
    "Beta explains in depth how the tool is configured, deployed and upgraded. ".repeat(
      8
    )
  const enA =
    "## A {#a}\n\nAlpha explains the topic at reasonable length. See [a](/a/) for more.\n\n## Z {#z}\n\nZed.\n"
  const enB = enA.replace(
    "## Z",
    `## B {#b}\n\n${long.trim()} Read [x](/x/).\n\n## Z`
  )
  const locA =
    "## A-fr {#a}\n\nAlpha explique le sujet.\n\nVoir [a](/a/) pour plus.\n\nVoir aussi [x](/x/).\n\n## Z-fr {#z}\n\nZed fr.\n"
  expect(pipeline(enA, enB, locA, "markdown", llm)).toContain(
    "Voir aussi [x](/x/).\n\n## T-B {#b}\n\nBeta explains in depth"
  )
})

test("a match never opens on a block without links or code", () => {
  // The locale split A's last paragraph and lacks B's opening one: block counts
  // agree, but taking the split half for B's opening would drop B's text
  const enA =
    "## A {#a}\n\nAlpha explains the subject, see [a](/a/) for the background reading.\n\nAlpha closes with a remark about the tooling and why it matters to developers today.\n\n## Z {#z}\n\nZed.\n"
  const enB = enA.replace(
    "## Z",
    "## B {#b}\n\nBeta opens with a short introduction to the service and its scope.\n\nBeta is documented at [b](/b/) with examples and a quickstart guide.\n\n## Z"
  )
  const locA =
    "## A-fr {#a}\n\nAlpha explique le sujet, voir [a](/a/) pour le contexte.\n\nAlpha conclut par une remarque sur les outils.\n\nEt pourquoi ils comptent pour les developpeurs aujourd'hui.\n\nBeta est documente sur [b](/b/) avec des exemples et un guide de demarrage.\n\n## Z-fr {#z}\n\nZed fr.\n"
  const out = pipeline(enA, enB, locA, "markdown", llm)
  expect(out).toContain(
    "## T-B {#b}\n\nBeta opens with a short introduction to the service and its scope."
  )
  // Inserted whole, the duplicate sends the file to full translation
  expect(
    findStructuralRegressions(enA, locA, enB, out).map((r) => r.detail)
  ).toContain("/b/ duplicated in locale")

  // An extra locale paragraph in the predecessor is no orphan either
  const extraA = "## A {#a}\n\nAlpha [a](/a/).\n\n## Z {#z}\n\nZed.\n"
  const extraB = extraA.replace("## Z", "## B {#b}\n\nBeta [b](/b/).\n\n## Z")
  const extraLoc =
    "## A-fr {#a}\n\nAlpha fr [a](/a/).\n\nNote du traducteur.\n\nAutre note.\n\nBeta fr [b](/b/).\n\n## Z-fr {#z}\n\nZed fr.\n"
  expect(pipeline(extraA, extraB, extraLoc, "markdown", llm)).toContain(
    "## T-B {#b}\n\nBeta [b](/b/)."
  )
})

test("a code span duplicated by a headingless section is a regression", () => {
  const enA = "## A {#a}\n\nAlpha `foo`.\n\n## Z {#z}\n\nZed.\n"
  const enB =
    "## A {#a}\n\nAlpha `foo`.\n\n## B {#b}\n\nBeta uses `bar`.\n\n## Z {#z}\n\nZed.\n"
  const locA =
    "## A-fr {#a}\n\nAlpha fr `foo`.\n\nBeta utilise `bar`.\n\n## Z-fr {#z}\n\nZed fr.\n"
  const locB = locA.replace(
    "## Z-fr",
    "## B {#b}\n\nBeta uses `bar`.\n\n## Z-fr"
  )
  expect(
    findStructuralRegressions(enA, locA, enB, locB).map((r) => r.detail)
  ).toContain("`bar` duplicated in locale")
})
