/**
 * The `/roadmap` release carousel renders no dates or statuses of its own: each
 * entry in `releases.tsx` carries only prose, an image and an `upgradeSlug`,
 * and every fact is looked up in the Forkcast-backed store.
 *
 * That makes a typo in a slug silent. `upgrades["glamsterdm"]` is `undefined`,
 * the component falls back to rendering no facts, and the panel looks like an
 * upgrade nobody has scheduled yet rather than a bug. Same for a stage with no
 * label: the carousel always shows a tag, so a missing key would print a raw
 * `page-roadmap-...` string over the timeline.
 *
 * `releases.tsx` is read as text rather than imported because it imports PNGs,
 * which only resolve through the bundler. The slug list and its order are all
 * these assertions need, and the same approach is used for the upgrade pages in
 * `eip-tags.spec.ts`.
 */

import fs from "fs"
import path from "path"

import { expect, test } from "@playwright/test"

import { REPLANNED_UPGRADES, upgrades } from "../../../src/data/upgrades"
import type {
  Milestone,
  UpgradeData,
  UpgradeEip,
} from "../../../src/data/upgrades/types"
import {
  getUpgradeEipCount,
  getUpgradeStage,
  UPGRADE_STAGE_LABEL_KEYS,
  UPGRADE_STAGE_TONES,
} from "../../../src/lib/utils/upgrades"

const read = (file: string) =>
  fs.readFileSync(path.join(process.cwd(), file), "utf-8")

const releasesSource = read("src/data/roadmap/releases.tsx")

const messages = JSON.parse(read("src/intl/en/page-roadmap.json")) as Record<
  string,
  string
>

/** Store slugs in the order the carousel lays them out. */
const slugs = [
  ...releasesSource.matchAll(/^\s+upgradeSlug: "([^"]+)",$/gm),
].map(([, slug]) => slug)

test.describe("release carousel data", () => {
  test("the slug list parses", () => {
    // Guards against a formatting change making every check below vacuous.
    expect(slugs.length).toBeGreaterThan(0)
  })

  test("every release resolves to an upgrade in the store", () => {
    expect(slugs.filter((slug) => !upgrades[slug])).toEqual([])
  })

  test("no upgrade is shown twice", () => {
    expect(slugs).toEqual([...new Set(slugs)])
  })

  test("shipped releases come before unshipped ones", () => {
    // `startIndex` and the timeline's shipped/upcoming gradient both count
    // shipped entries rather than locating them, so an out-of-order entry would
    // land the carousel on the wrong slide and fade the wrong connector.
    const shipped = slugs
      .filter((slug) => upgrades[slug])
      .map((slug) => getUpgradeStage(upgrades[slug]) === "live")
    expect(shipped).toEqual([...shipped].sort((a, b) => Number(b) - Number(a)))
  })

  test("no hand-maintained dates are left in the release data", () => {
    // The whole point of the store is that these cannot drift. A reintroduced
    // `displayDate` would render nowhere and quietly become a second, wrong
    // source of truth.
    for (const field of [
      "releaseDate",
      "plannedReleaseYear",
      "displayDate",
      "forkcast_href",
    ]) {
      expect(releasesSource, field).not.toContain(`${field}:`)
    }
  })
})

test.describe("upgrade stage labels", () => {
  test("every stage in the store has a label and a tone", () => {
    for (const upgrade of Object.values(upgrades)) {
      const stage = getUpgradeStage(upgrade)
      expect(
        UPGRADE_STAGE_LABEL_KEYS[stage],
        `${upgrade.slug} is at stage "${stage}"`
      ).toBeTruthy()
      expect(
        UPGRADE_STAGE_TONES[stage],
        `${upgrade.slug} is at stage "${stage}"`
      ).toBeTruthy()
    }
  })

  test("every stage label key exists in English", () => {
    const missing = Object.values(UPGRADE_STAGE_LABEL_KEYS).filter(
      (key) => !(key in messages)
    )
    expect(missing).toEqual([])
  })

  test("every re-planned upgrade is in the store and has its English note", () => {
    for (const [slug, replanned] of Object.entries(REPLANNED_UPGRADES)) {
      expect(upgrades, slug).toHaveProperty(slug)
      expect(messages, slug).toHaveProperty(replanned!.noteKey)
    }
  })

  test("the EIP-count keys exist in English", () => {
    for (const key of [
      "page-roadmap-upgrade-eips-scheduled",
      "page-roadmap-upgrade-eips-included",
    ]) {
      expect(messages, key).toHaveProperty(key)
    }
  })
})

const fixture = (overrides: Partial<UpgradeData>): UpgradeData => ({
  slug: "fixture",
  name: "Fixture",
  status: "upcoming",
  mainnetTarget: { when: { year: 2027 }, confirmed: false },
  milestones: [],
  eips: [],
  sourceUrl: "https://forkcast.org/upgrade/fixture",
  ...overrides,
})

const when = { year: 2026, month: 8, day: 1 }

const eip = (id: number, overrides: Partial<UpgradeEip> = {}): UpgradeEip => ({
  id,
  status: "scheduled",
  networking: false,
  decidedAt: null,
  ...overrides,
})

test.describe("upgrade stage", () => {
  const devnet = (version: number, status: Milestone["status"]): Milestone => ({
    kind: "devnet",
    version,
    when,
    status,
  })

  test("a forked public testnet outranks a still-running devnet", () => {
    // Glamsterdam in Sep 2026: Platåberget forked (`complete`) while devnet-8
    // stayed `live`. Testnets are never `live`, so keying on the running
    // milestone left the label on "devnets" until mainnet.
    const upgrade = fixture({
      milestones: [
        devnet(8, "live"),
        { kind: "testnet", network: "Platåberget", when, status: "complete" },
        { kind: "testnet", network: "Sepolia", when, status: "anticipated" },
      ],
    })
    expect(getUpgradeStage(upgrade)).toBe("testnet")
  })

  test("devnets alone read as devnet, whether running or finished", () => {
    expect(getUpgradeStage(fixture({ milestones: [devnet(0, "live")] }))).toBe(
      "devnet"
    )
    expect(
      getUpgradeStage(fixture({ milestones: [devnet(0, "complete")] }))
    ).toBe("devnet")
  })

  test("an anticipated testnet is not a stage reached", () => {
    const upgrade = fixture({
      milestones: [
        { kind: "testnet", network: "Sepolia", when, status: "anticipated" },
      ],
    })
    expect(getUpgradeStage(upgrade)).toBe("development")
  })
})

test.describe("upgrade EIP count", () => {
  test("is zero for forks Forkcast does not track", () => {
    // Dencun's store entry is a one-EIP stub for a nine-EIP fork.
    const upgrade = fixture({
      sourceUrl: null,
      eips: [eip(4844, { status: "included" })],
    })
    expect(getUpgradeEipCount(upgrade)).toBe(0)
  })

  test("counts commitments only, leaving out considered and networking EIPs", () => {
    const upgrade = fixture({
      eips: [
        eip(1, { status: "included" }),
        eip(2, { status: "scheduled" }),
        eip(3, { status: "considered" }),
        eip(4, { status: "scheduled", networking: true }),
      ],
    })
    expect(getUpgradeEipCount(upgrade)).toBe(2)
  })
})
