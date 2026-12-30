import { generated } from "./generated"
import { staticUpgrades } from "./static"
import type { EipStatus, UpgradeStore } from "./types"

export * from "./types"

/**
 * Derived from Forkcast, plus the pre-Forkcast forks in `static.ts` (only the
 * Beacon Chain), which exist so the release carousel can place them.
 */
export const upgrades: UpgradeStore = { ...staticUpgrades, ...generated }

/**
 * Upgrades that core developers have re-planned but Forkcast still models as
 * before, so their generated date, status and scope need a label saying so.
 * Remove an entry once the sync brings in the new forks.
 */
export const REPLANNED_UPGRADES: Partial<
  Record<string, { noteKey: string; href: string }>
> = {
  hegota: {
    noteKey: "page-roadmap-hegota-original-plan-note",
    href: "/roadmap/hegota/#stages",
  },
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
