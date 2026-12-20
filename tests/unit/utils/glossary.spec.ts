import fs from "fs"
import path from "path"

import { expect, test } from "@playwright/test"

import {
  getGlossaryEntries,
  glossaryHtmlToMarkdown,
  glossaryToMarkdown,
  groupGlossary,
} from "@/lib/utils/glossary"

import { LOCALES_CODES } from "@/lib/constants"

const messages = (locale: string): Record<string, string> =>
  JSON.parse(
    fs.readFileSync(path.join("src/intl", locale, "glossary.json"), "utf8")
  )
const en = messages("en")
const groupsFor = (locale: string) =>
  groupGlossary(getGlossaryEntries({ ...en, ...messages(locale) }), locale)

const labels = (locale: string) => groupsFor(locale).map(({ label }) => label)
const sectionOf = (locale: string, id: string) =>
  groupsFor(locale).find(({ entries }) => entries.some((e) => e.id === id))
    ?.label

test("section anchors never collide with term ids", () => {
  for (const id of getGlossaryEntries(en).map((entry) => entry.id))
    expect(id).not.toMatch(/^section-/)
})

for (const locale of LOCALES_CODES) {
  test(`${locale}: every term lands in exactly one section`, () => {
    const groups = groupsFor(locale)
    const ids = groups.flatMap(({ entries }) => entries.map((e) => e.id))
    expect(ids.sort()).toEqual(
      getGlossaryEntries(en)
        .map((e) => e.id)
        .sort()
    )
    expect(new Set(groups.map(({ id }) => id)).size).toBe(groups.length)
  })

  test(`${locale}: definitions convert to markdown without HTML`, () => {
    for (const { definition } of getGlossaryEntries(messages(locale)))
      expect(glossaryHtmlToMarkdown(definition)).not.toMatch(/<\/?[a-z]/i)
  })
}

test("English keeps the old #section-* anchors", () => {
  const ids = groupsFor("en").map(({ id }) => id)
  expect(ids.slice(0, 3)).toEqual(["section-numbers", "section-a", "section-b"])
  expect(sectionOf("en", "doge-d")).toBe("D")
})

test("sections follow each locale's dictionary letters", () => {
  expect(labels("cs")).toEqual(expect.arrayContaining(["CH", "Č"]))
  expect(labels("cs").indexOf("CH")).toBe(labels("cs").indexOf("H") + 1)
  expect(labels("ru")[0]).toBe("А")
  expect(labels("ja")).toEqual(expect.arrayContaining(["あ", "か", "漢字"]))
  expect(labels("ko")).toEqual(expect.arrayContaining(["ㄱ", "ㅎ"]))
  expect(labels("zh-tw")).toEqual(expect.arrayContaining(["ㄅ", "ㄓ"]))
  // Pinyin and Latin terms share A-Z sections, in alphabetical order
  const zh = labels("zh").filter((label) => label !== "#")
  expect(zh).toEqual([...zh].sort())
  expect(sectionOf("zh", "consensus")).toBe("G")
  // 重入 is read chong, not ICU's default zhong
  expect(sectionOf("zh", "re-entrancy-attack")).toBe("C")
  expect(sectionOf("zh-tw", "re-entrancy-attack")).toBe("ㄔ")
  // A Tamil dead consonant (ஸ்) stays under its letter
  expect(sectionOf("ta", "slasher")).toBe("ஸ")
})

test("definition HTML becomes markdown", () => {
  expect(
    glossaryHtmlToMarkdown(
      'A <a href="/glossary/#ether">ether</a> unit. 10<sup>18</sup> <strong>wei</strong>.<br /><br />Next<ul><li>one</li><li>two</li></ul>'
    )
  ).toBe(
    "A [ether](/glossary/#ether) unit. 10^18 **wei**.\n\nNext\n\n- one\n- two"
  )
  expect(glossaryHtmlToMarkdown('<a href="#erc-20">ERC-20</a>')).toBe(
    "[ERC-20](/glossary/#erc-20)"
  )
})

for (const [locale, base] of [
  ["en", "/glossary/"],
  ["es", "/es/glossary/"],
]) {
  test(`markdown links to stable HTML term IDs in ${locale}`, () => {
    const term = locale === "es" ? "Frase de recuperación" : "Recovery phrase"
    const markdown = glossaryToMarkdown({
      locale,
      title: "Glossary",
      description: "Terms",
      groups: [
        {
          id: "section-f",
          label: "F",
          entries: [
            {
              id: "recovery-phrase",
              term,
              definition:
                '<a href="#wallet">Wallet</a> <a href="/glossary/#block">Block</a> <a href="/security/">Security</a>',
            },
          ],
        },
      ],
      footer: JSON.parse(
        fs.readFileSync("src/intl/en/page-glossary.json", "utf8")
      ),
    })
    expect(markdown).toContain(`[${term}](${base}#recovery-phrase)`)
    expect(markdown).toContain(
      `[Wallet](${base}#wallet) [Block](${base}#block) [Security](/security/)`
    )
  })
}
