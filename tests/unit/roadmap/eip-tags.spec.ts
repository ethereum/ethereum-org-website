/**
 * Every EIP documented on an upgrade page must have exactly one entry in that
 * upgrade's `eips[]`, and exactly one `<EipTag />` rendering it.
 *
 * The failure this catches is mechanical: `<EipTag id={7955} />` with a typo, or
 * a section added without a chip, renders nothing at all. The component has no
 * way to complain, and a missing chip looks identical to a page that never had
 * one.
 *
 * "Documented" means linked from a `**Resources**` block. That is the marker
 * the page already uses to say "this section specifies this EIP", so a new
 * section written to the existing pattern is caught automatically. EIPs merely
 * name-checked in prose (the devnet list, the FAQ, the meta EIP under Further
 * reading) are deliberately out of scope — they have no section and no chip.
 *
 * Deliberately **not** asserted: that every scheduled EIP has a section. The
 * page covers 11 of the 23 Forkcast schedules for Glamsterdam, and that gap is
 * an editorial call, not a defect. Gating CI on it would only teach people to
 * add exemptions — leaving a suite that reports green while coverage quietly
 * falls further behind. Compare `eips[]` against the page's `**Resources**`
 * links when someone wants the current number.
 */

import fs from "fs"
import path from "path"

import { expect, test } from "@playwright/test"

import { findUpgradeEip, upgrades } from "../../../src/data/upgrades"
import { RETIRED_UPGRADES } from "../../../src/data/upgrades/static"

const PAGES = [
  { slug: "glamsterdam", file: "public/content/roadmap/glamsterdam/index.md" },
]

/** EIP ids linked from a `**Resources**` block, i.e. the page's EIP sections. */
const documentedEips = (markdown: string): number[] => {
  const ids = new Set<number>()
  const lines = markdown.split("\n")

  lines.forEach((line, i) => {
    if (!line.includes("**Resources**")) return
    // A Resources block runs until the next heading.
    for (let j = i; j < lines.length && !lines[j].startsWith("#"); j++) {
      for (const m of lines[j].matchAll(
        /eips\.ethereum\.org\/EIPS\/eip-(\d+)/g
      ))
        ids.add(Number(m[1]))
    }
  })

  return [...ids].sort((a, b) => a - b)
}

/** EIP ids passed to `<EipTag upgrade="..." id={N} />` on the page. */
const taggedEips = (markdown: string, slug: string): number[] =>
  [...markdown.matchAll(/<EipTag\s+upgrade="([^"]+)"\s+id=\{(\d+)\}\s*\/>/g)]
    .filter(([, upgrade]) => upgrade === slug)
    .map(([, , id]) => Number(id))
    .sort((a, b) => a - b)

/**
 * Every `<EipTag />` anywhere in English roadmap content, not just on the pages
 * listed in `PAGES`. The per-page checks above need a `**Resources**` block to
 * know what a page claims to document, which the shorter pages do not use — but
 * a chip with a typo'd id or a wrong `upgrade` renders nothing on any page, so
 * that failure is worth catching everywhere.
 */
test("a retired upgrade's successors are in the store", () => {
  for (const [retired, successors] of Object.entries(RETIRED_UPGRADES)) {
    expect(upgrades, retired).not.toHaveProperty(retired)
    for (const slug of successors!)
      expect(upgrades, retired).toHaveProperty(slug)
  }
})

test("an EIP under a retired upgrade key resolves through its successors", () => {
  expect(findUpgradeEip("hegota", 8141)).toBeTruthy()
  expect(findUpgradeEip("not-an-upgrade", 8141)).toBeNull()
})

test("every EipTag in roadmap content resolves to a data entry", () => {
  const dir = path.join(process.cwd(), "public/content/roadmap")
  const files = fs
    .readdirSync(dir, { recursive: true, encoding: "utf-8" })
    .filter((f) => f.endsWith("index.md"))

  const unresolved: string[] = []
  let found = 0

  for (const file of files) {
    const markdown = fs.readFileSync(path.join(dir, file), "utf-8")
    for (const [, upgrade, id] of markdown.matchAll(
      /<EipTag\s+upgrade="([^"]+)"\s+id=\{(\d+)\}\s*\/>/g
    )) {
      found++
      const eip = upgrades[upgrade]?.eips.find((e) => e.id === Number(id))
      if (!eip) unresolved.push(`${file}: upgrade="${upgrade}" id={${id}}`)
    }
  }

  // Guards against the parser matching nothing and the check passing vacuously.
  expect(found).toBeGreaterThan(0)
  expect(unresolved).toEqual([])
})

for (const { slug, file } of PAGES) {
  test.describe(`${slug} EIP chip coverage`, () => {
    const markdown = fs.readFileSync(path.join(process.cwd(), file), "utf-8")
    const documented = documentedEips(markdown)
    const tagged = taggedEips(markdown, slug)
    const inData = upgrades[slug].eips.map((e) => e.id).sort((a, b) => a - b)

    test("the page documents at least one EIP", () => {
      // Guards against the parser silently matching nothing and every
      // comparison below trivially passing.
      expect(documented.length).toBeGreaterThan(0)
    })

    test("every documented EIP has a data entry", () => {
      expect(documented.filter((id) => !inData.includes(id))).toEqual([])
    })

    test("every documented EIP has a chip", () => {
      expect(documented.filter((id) => !tagged.includes(id))).toEqual([])
    })

    test("no EIP is tagged twice", () => {
      expect(tagged).toEqual([...new Set(tagged)])
    })

    test("every chip refers to a real data entry", () => {
      expect(tagged.filter((id) => !inData.includes(id))).toEqual([])
    })
  })
}
