import { ElementType, useState } from "react"
import { useTranslations } from "next-intl"

import type { MatomoEventOptions } from "@/lib/types"

import { List as ButtonDropdownList } from "@/components/ButtonDropdown"
import {
  AuditedIcon,
  BattleTestedIcon,
  BugBountyIcon,
  EconomicalIcon,
  LiquidityTokenIcon,
  MultiClientIcon,
  OpenSourceStakingIcon,
  PermissionlessIcon,
  SelfCustodyIcon,
  TrustlessIcon,
} from "@/components/icons/staking"
import { StakingConsiderationsProps } from "@/components/Staking/StakingConsiderations"

import {
  type StakingConsiderationIcon,
  stakingConsiderations,
} from "@/data/staking"

const ICONS: Record<StakingConsiderationIcon, ElementType> = {
  Audited: AuditedIcon,
  BattleTested: BattleTestedIcon,
  BugBounty: BugBountyIcon,
  Economical: EconomicalIcon,
  LiquidityToken: LiquidityTokenIcon,
  MultiClient: MultiClientIcon,
  OpenSourceStaking: OpenSourceStakingIcon,
  Permissionless: PermissionlessIcon,
  SelfCustody: SelfCustodyIcon,
  Trustless: TrustlessIcon,
}

export const useStakingConsiderations = ({
  page,
}: StakingConsiderationsProps) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const t = useTranslations("page-staking")

  const data = stakingConsiderations[page].map(
    ({ title, description, valid, caution, warning, icon, eventName }) => ({
      title: t(title),
      description: t(description),
      valid: valid && t(valid),
      caution: caution && t(caution),
      warning: warning && t(warning),
      Svg: ICONS[icon],
      matomo: {
        eventCategory: "StakingConsiderations",
        eventAction: "Clicked",
        eventName,
      } satisfies MatomoEventOptions,
    })
  )

  const pageData = data
  // Per-item `Svg` is read off `pageData` (it renders in the tab labels, not the panel)
  const { title, description, valid, caution, warning } = pageData[activeIndex]

  const dropdownLinks: ButtonDropdownList = {
    text: t("page-staking-considerations-dropdown-text"),
    ariaLabel: t("page-staking-considerations-dropdown-aria-label"),
    items: pageData.map(({ title, matomo }) => ({
      text: title,
      callback: setActiveIndex,
      matomo: matomo,
    })),
  }

  const handleSelection = (idx: number): void => {
    setActiveIndex(idx)
  }

  const indicatorSvgStyle = { width: 20, height: "auto" }

  return {
    title,
    description,
    valid,
    caution,
    warning,
    dropdownLinks,
    handleSelection,
    indicatorSvgStyle,
    pageData,
    activeIndex,
  }
}
