/**
 * Content coverage tests.
 *
 * The cases pinned here are the ones that decide whether a maintainer gets a
 * useful list or weekly noise: which upgrades are in scope at all, and what
 * counts as a mention. Nothing here asserts against real page content — that
 * would fail every time someone writes a section.
 */

import { expect, test } from "@playwright/test"

import type {
  UpgradeData,
  UpgradeEip,
  UpgradeStore,
} from "../../../src/data/upgrades/types"
import {
  type CoverageGap,
  coverageGapFlag,
  findGaps,
  mentionedEips,
  renderReport,
} from "../../../src/scripts/sync-upgrades/coverage"

const eip = (id: number, networking = false): UpgradeEip => ({
  id,
  status: "scheduled",
  networking,
  decidedAt: null,
})

const upgrade = (over: Partial<UpgradeData>): UpgradeData => ({
  slug: "example",
  name: "Example",
  status: "upcoming",
  mainnetTarget: { when: null, confirmed: false },
  milestones: [],
  eips: [eip(9001)],
  sourceUrl: "https://forkcast.org/upgrade/example",
  ...over,
})

const gap = (uncovered: UpgradeEip[], pageMissing = false): CoverageGap => ({
  upgrade: upgrade({}),
  path: "public/content/roadmap/example/index.md",
  pageMissing,
  uncovered,
})

const store = (...list: UpgradeData[]): UpgradeStore =>
  Object.fromEntries(list.map((u) => [u.slug, u]))

test("a mention is matched however the prose punctuates it", () => {
  const found = mentionedEips(
    "eth/71 (or EIP-8159) pairs with EIP 7928 and EIP–2780."
  )
  expect([...found].sort()).toEqual([2780, 7928, 8159])
})

test("a three-digit number is not an EIP reference", () => {
  expect(mentionedEips("EIP-158 was withdrawn").size).toBe(0)
})

test("the plural, a bare link and a non-breaking hyphen all count", () => {
  const found = mentionedEips(
    "EIPs 7702 and 2537 ship, see https://eips.ethereum.org/EIPS/eip-7928, " +
      "plus EIP\u20112780."
  )
  expect([...found].sort()).toEqual([2780, 7702, 7928])
})

test("live upgrades are out of scope — their EIP set is frozen", () => {
  const gaps = findGaps(
    store(upgrade({ slug: "no-such-page-live", status: "live" }))
  )
  expect(gaps).toEqual([])
})

test("an upgrade with no English page is one gap, not one per EIP", () => {
  const [gap] = findGaps(
    store(
      upgrade({
        slug: "no-such-page",
        eips: [eip(9001), eip(9002)],
      })
    )
  )
  expect(gap.pageMissing).toBe(true)
  expect(gap.path).toBe("public/content/roadmap/no-such-page/index.md")
  expect(renderReport([gap])).toContain("2 EIPs")
})

test("an unscheduled upgrade is not chased for a page it does not owe", () => {
  const gaps = findGaps(
    store(upgrade({ slug: "no-such-page-planned", status: "planning" }))
  )
  expect(gaps).toEqual([])
})

test("the report says so when there is nothing to write", () => {
  expect(renderReport([])).toContain("Every scheduled EIP")
  expect(coverageGapFlag([])).toBe("false")
})

test("a non-empty gap list is the signal to comment on a data-only week", () => {
  expect(coverageGapFlag([gap([eip(8246)])])).toBe("true")
})

test("networking EIPs alone are printed but never trigger a comment", () => {
  expect(coverageGapFlag([gap([eip(8070, true), eip(8136, true)])])).toBe(
    "false"
  )
})

test("a page that does not exist yet is a gap whatever its EIPs are", () => {
  expect(coverageGapFlag([gap([eip(8070, true)], true)])).toBe("true")
})

test("a networking EIP carries the wire-protocol caveat", () => {
  const report = renderReport([gap([eip(8070, true), eip(8246)])])
  expect(report).toMatch(/EIP-8070.*networking/)
  expect(report).not.toMatch(/EIP-8246.*networking/)
  // The explanation is a single footnote, not repeated per row.
  expect(report.match(/wire name/g)).toHaveLength(1)
})

test("the wire-name footnote is omitted when no gap is a networking EIP", () => {
  expect(renderReport([gap([eip(8246)])])).not.toContain("wire name")
})
