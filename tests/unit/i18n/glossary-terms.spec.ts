/**
 * Pages send the browser only the glossary terms they can show (`pickPageMessages`),
 * and a tooltip whose term is left out turns into a plain link. So every glossary link
 * in the repo's content, messages and code is checked against what would be sent.
 */

import { existsSync, readdirSync, readFileSync } from "node:fs"
import path from "node:path"
import { expect, test } from "@playwright/test"

import {
  GLOSSARY_TERMS_IN_CODE,
  pickPageMessages,
} from "@/lib/utils/translations"

const CONTENT = "public/content"
const INTL = "src/intl"
const LOCALES = readdirSync(INTL, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map(({ name }) => name)

const filesUnder = (dir: string, pattern: RegExp) =>
  existsSync(dir)
    ? readdirSync(dir, { recursive: true, encoding: "utf8" })
        .filter((file) => pattern.test(file))
        .map((file) => path.join(dir, file))
    : []

const readJson = (file: string): Record<string, string> =>
  existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {}

const glossaryFor = (locale: string) => ({
  ...readJson(`${INTL}/en/glossary-tooltip.json`),
  ...readJson(`${INTL}/${locale}/glossary-tooltip.json`),
})

/** Looks for each known term on its own, so it doesn't share the picker's pattern */
const linkedTerms = (text: string, glossary: Record<string, string>) =>
  Object.keys(glossary)
    .filter((key) => key.endsWith("-term"))
    .map((key) => key.slice(0, -"-term".length))
    .filter((term) =>
      text
        .split(`/glossary/#${term}`)
        .slice(1)
        .some((rest) => !/^[\w%-]/.test(rest))
    )

const unsent = (terms: string[], sent: unknown) =>
  terms.filter(
    (term) =>
      !(sent as Record<string, string>)[`${term}-term`] ||
      !(sent as Record<string, string>)[`${term}-definition`]
  )

for (const locale of LOCALES) {
  test(`${locale}: sends every term its markdown and messages link to`, () => {
    const glossary = glossaryFor(locale)
    const root =
      locale === "en" ? CONTENT : path.join(CONTENT, "translations", locale)
    const missing: string[] = []
    let checked = 0

    for (const file of filesUnder(root, /\.md$/)) {
      if (locale === "en" && file.includes("/translations/")) continue
      const markdown = readFileSync(file, "utf8")
      if (!markdown.includes("/glossary/#")) continue
      const terms = linkedTerms(markdown, glossary)
      const sent = pickPageMessages(
        { "glossary-tooltip": glossary },
        ["glossary-tooltip"],
        markdown
      )
      checked += terms.length
      missing.push(
        ...unsent(terms, sent["glossary-tooltip"]).map((t) => `${file}: ${t}`)
      )
    }

    for (const file of filesUnder(path.join(INTL, locale), /\.json$/)) {
      const ns = path.basename(file, ".json")
      if (ns.startsWith("glossary")) continue
      const text = readFileSync(file, "utf8")
      if (!text.includes("/glossary/#")) continue
      const terms = linkedTerms(text, glossary)
      const sent = pickPageMessages(
        { [ns]: JSON.parse(text), "glossary-tooltip": glossary },
        [ns, "glossary-tooltip"]
      )
      checked += terms.length
      missing.push(
        ...unsent(terms, sent["glossary-tooltip"]).map((t) => `${file}: ${t}`)
      )
    }

    expect(missing).toEqual([])
    expect(checked).toBeGreaterThan(0)
  })
}

test("tooltips written in code are listed in GLOSSARY_TERMS_IN_CODE", () => {
  const namespaceOf: Record<string, string> = {
    "app/[locale]/staking/page.tsx": "page-staking",
    "src/data/WalletSimulatorData.tsx": "component-wallet-simulator",
  }
  const found: Record<string, string[]> = {}
  for (const file of [
    ...filesUnder("app", /\.tsx?$/),
    ...filesUnder("src", /\.tsx?$/),
  ]) {
    if (file.endsWith(".stories.tsx")) continue
    const terms = Array.from(
      readFileSync(file, "utf8").matchAll(
        /(?:termKey=|href=)\{?["'`](?:[^"'`\s]*\/glossary\/#)?([\w%-]+)["'`]/g
      ),
      ([match, term]) =>
        match.startsWith("termKey") || match.includes("/glossary/#") ? term : ""
    ).filter(Boolean)
    if (terms.length) found[file] = [...new Set(terms)].sort()
  }

  expect(found).toEqual(
    Object.fromEntries(
      Object.entries(namespaceOf).map(([file, ns]) => [
        file,
        [...GLOSSARY_TERMS_IN_CODE[ns]].sort(),
      ])
    )
  )
})

test("sends only the terms in use, and none without the namespace", () => {
  const glossary = glossaryFor("en")
  const all = { common: { a: "a" }, "glossary-tooltip": glossary }
  const markdown = 'A [proof](/glossary/#pos) and <X termKey="web3" />'

  expect(
    Object.keys(
      pickPageMessages(all, ["glossary-tooltip"], markdown)["glossary-tooltip"]
    ).sort()
  ).toEqual(["pos-definition", "pos-term", "web3-definition", "web3-term"])
  expect(pickPageMessages(all, [], markdown)).toEqual({})
})
