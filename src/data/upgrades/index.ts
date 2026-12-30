import { generated } from "./generated"
import { RETIRED_UPGRADES, staticUpgrades } from "./static"
import type { EipStatus, PartialDate, UpgradeData, UpgradeStore } from "./types"

export * from "./types"

/**
 * Mainnet dates core developers have announced but Forkcast still lists as
 * projected. Applied only while the synced date matches, so an upstream move
 * wins. Remove an entry once Forkcast records the activation details.
 */
const ANNOUNCED_MAINNET_DATES: Partial<Record<string, PartialDate>> = {
  // https://blog.ethereum.org/2026/12/29/cl-upgrade-jan727
  glamsterdam: { year: 2027, month: 1, day: 26 },
}

const isSameDate = (a: PartialDate, b: PartialDate) =>
  a.year === b.year &&
  a.quarter === b.quarter &&
  a.month === b.month &&
  a.day === b.day

const withAnnouncedDate = (upgrade: UpgradeData): UpgradeData => {
  const announced = ANNOUNCED_MAINNET_DATES[upgrade.slug]
  const { when } = upgrade.mainnetTarget
  if (!announced || !when || !isSameDate(when, announced)) return upgrade

  return {
    ...upgrade,
    mainnetTarget: { when, confirmed: true },
    milestones: upgrade.milestones.map((milestone) =>
      milestone.kind === "mainnet" && milestone.status === "projected"
        ? { ...milestone, status: "confirmed" }
        : milestone
    ),
  }
}

/**
 * Derived from Forkcast, plus the pre-Forkcast forks in `static.ts` (only the
 * Beacon Chain), which exist so the release carousel can place them.
 */
export const upgrades: UpgradeStore = {
  ...staticUpgrades,
  ...Object.fromEntries(
    Object.entries(generated).map(([slug, upgrade]) => [
      slug,
      withAnnouncedDate(upgrade),
    ])
  ),
}

/**
 * One EIP's entry on an upgrade, searching a retired upgrade's successors.
 * `null` means the upgrade key itself is unknown.
 */
export const findUpgradeEip = (upgrade: string, id: number) => {
  const slugs = upgrades[upgrade] ? [upgrade] : RETIRED_UPGRADES[upgrade]
  if (!slugs) return null
  return slugs
    .flatMap((slug) => upgrades[slug]?.eips ?? [])
    .find((eip) => eip.id === id)
}

/** True only for upgrades Forkcast tracks, not the static pre-Forkcast ones. */
export const isForkcastUpgrade = (slug: string) => slug in generated

/**
 * How firm an EIP's inclusion is, in reader-facing wording rather than the All
 * Core Devs acronyms.
 *
 * `considered` is the weaker claim and reads as neutral rather than a success:
 * an upgrade whose scope has not frozen may still drop it. Only statuses the
 * data layer stores appear here — proposed, declined and withdrawn entries are
 * filtered out upstream, so an EIP that is not in the running has no entry at
 * all rather than a chip saying so. A missing entry renders nothing, which is
 * also the right answer for a descoped EIP: it should be removed from the page,
 * not labelled.
 */
export const EIP_STATUS_LABELS: Partial<
  Record<EipStatus, { key: string; status: "success" | "normal" }>
> = {
  scheduled: { key: "page-roadmap-eip-status-scheduled", status: "success" },
  included: { key: "page-roadmap-eip-status-included", status: "success" },
  considered: { key: "page-roadmap-eip-status-considered", status: "normal" },
}
