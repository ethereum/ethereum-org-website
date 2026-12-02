import { getTranslations } from "next-intl/server"

import { Tag } from "@/components/ui/tag"

import { EIP_STATUS_LABELS, upgrades } from "@/data/upgrades"

export type EipTagProps = {
  /** Key into `src/data/upgrades`, e.g. "glamsterdam". */
  upgrade: string
  /** EIP number, e.g. 7732. */
  id: number
}

/**
 * Inclusion-status chip for one EIP on an upgrade page.
 *
 * Driving the chip from `eips[].status` keeps its framing aligned with
 * Forkcast rather than hand-written prose.
 *
 * Declined EIPs render nothing — a declined EIP should be removed from the
 * page, not labelled.
 */
const EipTag = async ({ upgrade, id }: EipTagProps) => {
  const eip = upgrades[upgrade]?.eips.find((e) => e.id === id)
  if (!eip) return null

  const label = EIP_STATUS_LABELS[eip.status]
  if (!label) return null

  const t = await getTranslations("page-roadmap")

  return (
    <Tag status={label.status} size="small">
      {t(label.key)}
    </Tag>
  )
}

export default EipTag
