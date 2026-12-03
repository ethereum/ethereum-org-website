import type { StakingPage } from "@/lib/types"

export type StakingConsiderationIcon =
  | "Audited"
  | "BattleTested"
  | "BugBounty"
  | "Economical"
  | "LiquidityToken"
  | "MultiClient"
  | "OpenSourceStaking"
  | "Permissionless"
  | "SelfCustody"
  | "Trustless"

/**
 * Each staking page's considerations tabs, as `page-staking` keys. An empty
 * `caution` (or `valid`) shows no indicator. Shared by `StakingConsiderations`
 * and its agent text.
 */
export const stakingConsiderations: Record<
  StakingPage,
  {
    title: string
    description: string
    valid: string
    caution: string
    warning: string
    icon: StakingConsiderationIcon
    eventName: string
  }[]
> = {
  solo: [
    {
      title: "page-staking-considerations-solo-1-title",
      description: "page-staking-considerations-solo-1-description",
      valid: "page-staking-considerations-solo-1-title",
      caution: "",
      warning: "page-staking-considerations-solo-1-warning",
      icon: "OpenSourceStaking",
      eventName: "clicked solo open source",
    },
    {
      title: "page-staking-considerations-solo-2-title",
      description: "page-staking-considerations-solo-2-description",
      valid: "page-staking-considerations-solo-2-title",
      caution: "",
      warning: "page-staking-considerations-solo-2-warning",
      icon: "Audited",
      eventName: "clicked solo audited",
    },
    {
      title: "page-staking-considerations-solo-3-title",
      description: "page-staking-considerations-solo-3-description",
      valid: "page-staking-considerations-solo-3-valid",
      caution: "page-staking-considerations-solo-3-caution",
      warning: "page-staking-considerations-solo-2-warning",
      icon: "BugBounty",
      eventName: "clicked solo bug bounty",
    },
    {
      title: "page-staking-considerations-solo-4-title",
      description: "page-staking-considerations-solo-4-description",
      valid: "page-staking-considerations-solo-4-valid",
      caution: "page-staking-considerations-solo-4-caution",
      warning: "page-staking-considerations-solo-4-warning",
      icon: "BattleTested",
      eventName: "clicked solo battle tested",
    },
    {
      title: "page-staking-considerations-solo-5-title",
      description: "page-staking-considerations-solo-5-description",
      valid: "page-staking-considerations-solo-5-title",
      caution: "",
      warning: "page-staking-considerations-solo-5-warning",
      icon: "Trustless",
      eventName: "clicked solo trustless",
    },
    {
      title: "page-staking-considerations-solo-6-title",
      description: "page-staking-considerations-solo-6-description",
      valid: "page-staking-considerations-solo-6-valid",
      caution: "",
      warning: "page-staking-considerations-solo-6-warning",
      icon: "Permissionless",
      eventName: "clicked solo permissionless",
    },
    {
      title: "page-staking-considerations-solo-7-title",
      description: "page-staking-considerations-solo-7-description",
      valid: "page-staking-considerations-solo-7-valid",
      caution: "",
      warning: "page-staking-considerations-solo-7-warning",
      icon: "MultiClient",
      eventName: "clicked solo multi-client",
    },
    {
      title: "page-staking-considerations-solo-8-title",
      description: "page-staking-considerations-solo-8-description",
      valid: "page-staking-considerations-solo-8-title",
      caution: "",
      warning: "page-staking-considerations-solo-8-warning",
      icon: "SelfCustody",
      eventName: "clicked solo self custody",
    },
    {
      title: "page-staking-considerations-solo-9-title",
      description: "page-staking-considerations-solo-9-description",
      valid: "page-staking-considerations-solo-9-valid",
      caution: "",
      warning: "page-staking-considerations-solo-9-warning",
      icon: "Economical",
      eventName: "clicked solo economical",
    },
  ],
  saas: [
    {
      title: "page-staking-considerations-solo-1-title",
      description: "page-staking-considerations-solo-1-description",
      valid: "page-staking-considerations-solo-1-title",
      caution: "",
      warning: "page-staking-considerations-solo-1-warning",
      icon: "OpenSourceStaking",
      eventName: "clicked saas open source",
    },
    {
      title: "page-staking-considerations-solo-2-title",
      description: "page-staking-considerations-solo-2-description",
      valid: "page-staking-considerations-solo-2-title",
      caution: "",
      warning: "page-staking-considerations-solo-2-warning",
      icon: "Audited",
      eventName: "clicked saas audited",
    },
    {
      title: "page-staking-considerations-solo-3-title",
      description: "page-staking-considerations-solo-3-description",
      valid: "page-staking-considerations-solo-3-valid",
      caution: "page-staking-considerations-solo-3-caution",
      warning: "page-staking-considerations-solo-2-warning",
      icon: "BugBounty",
      eventName: "clicked saas bug-bounty",
    },
    {
      title: "page-staking-considerations-solo-4-title",
      description: "page-staking-considerations-saas-4-description",
      valid: "page-staking-considerations-solo-4-valid",
      caution: "page-staking-considerations-solo-4-caution",
      warning: "page-staking-considerations-solo-4-warning",
      icon: "BattleTested",
      eventName: "clicked saas battle tested",
    },
    {
      title: "page-staking-considerations-solo-6-title",
      description: "page-staking-considerations-saas-6-description",
      valid: "page-staking-considerations-saas-6-valid",
      caution: "",
      warning: "page-staking-considerations-saas-6-warning",
      icon: "Permissionless",
      eventName: "clicked saas permissionless",
    },
    {
      title: "page-staking-considerations-saas-7-title",
      description: "page-staking-considerations-saas-7-description",
      valid: "page-staking-considerations-saas-7-valid",
      caution: "page-staking-considerations-saas-7-caution",
      warning: "page-staking-considerations-saas-7-warning",
      icon: "MultiClient",
      eventName: "clicked saas diverse consensus clients",
    },
    {
      title: "page-staking-considerations-saas-8-title",
      description: "page-staking-considerations-saas-8-description",
      valid: "page-staking-considerations-saas-8-valid",
      caution: "page-staking-considerations-saas-8-caution",
      warning: "page-staking-considerations-saas-8-warning",
      icon: "MultiClient",
      eventName: "clicked saas diverse execution clients",
    },
    {
      title: "page-staking-considerations-solo-8-title",
      description: "page-staking-considerations-solo-8-description",
      valid: "page-staking-considerations-solo-8-title",
      caution: "",
      warning: "page-staking-considerations-solo-8-warning",
      icon: "SelfCustody",
      eventName: "clicked saas self custody",
    },
  ],
  pools: [
    {
      title: "page-staking-considerations-solo-1-title",
      description: "page-staking-considerations-solo-1-description",
      valid: "page-staking-considerations-solo-1-title",
      caution: "",
      warning: "page-staking-considerations-solo-1-warning",
      icon: "OpenSourceStaking",
      eventName: "clicked pooled open source",
    },
    {
      title: "page-staking-considerations-solo-2-title",
      description: "page-staking-considerations-solo-2-description",
      valid: "page-staking-considerations-solo-2-title",
      caution: "",
      warning: "page-staking-considerations-solo-2-warning",
      icon: "Audited",
      eventName: "clicked pooled audited",
    },
    {
      title: "page-staking-considerations-solo-3-title",
      description: "page-staking-considerations-solo-3-description",
      valid: "page-staking-considerations-solo-3-valid",
      caution: "page-staking-considerations-solo-3-caution",
      warning: "page-staking-considerations-solo-2-warning",
      icon: "BugBounty",
      eventName: "clicked pooled bug bounty",
    },
    {
      title: "page-staking-considerations-solo-4-title",
      description: "page-staking-considerations-saas-4-description",
      valid: "page-staking-considerations-solo-4-valid",
      caution: "page-staking-considerations-solo-4-caution",
      warning: "page-staking-considerations-solo-4-warning",
      icon: "BattleTested",
      eventName: "clicked pooled battle tested",
    },
    {
      title: "page-staking-hierarchy-solo-pill-4",
      description: "page-staking-considerations-pools-5-description",
      valid: "page-staking-hierarchy-solo-pill-4",
      caution: "",
      warning: "page-staking-considerations-solo-5-warning",
      icon: "Trustless",
      eventName: "clicked pooled trustless",
    },
    {
      title: "page-staking-considerations-pools-6-title",
      description: "page-staking-considerations-pools-6-description",
      valid: "page-staking-considerations-saas-6-valid",
      caution: "",
      warning: "page-staking-considerations-saas-6-warning",
      icon: "Permissionless",
      eventName: "clicked pooled permissionless nodes",
    },
    {
      title: "page-staking-considerations-saas-7-title",
      description: "page-staking-considerations-pools-7-description",
      valid: "page-staking-considerations-saas-7-valid",
      caution: "page-staking-considerations-saas-7-caution",
      warning: "page-staking-considerations-saas-7-warning",
      icon: "MultiClient",
      eventName: "clicked pooled diverse execution clients",
    },
    {
      title: "page-staking-considerations-saas-8-title",
      description: "page-staking-considerations-pools-9-description",
      valid: "page-staking-considerations-saas-8-valid",
      caution: "page-staking-considerations-saas-8-caution",
      warning: "page-staking-considerations-saas-8-warning",
      icon: "MultiClient",
      eventName: "clicked pooled diverse consensus clients",
    },
    {
      title: "page-staking-considerations-pools-8-title",
      description: "page-staking-considerations-pools-8-description",
      valid: "page-staking-considerations-pools-8-valid",
      caution: "",
      warning: "page-staking-considerations-pools-8-warning",
      icon: "LiquidityToken",
      eventName: "clicked pooled liquidity token",
    },
  ],
}

/** What each staking page links to in its comparison with the other two. */
export const stakingComparisons: Record<
  StakingPage,
  { page: StakingPage; content: string }[]
> = {
  solo: [
    { page: "saas", content: "page-staking-comparison-solo-saas" },
    { page: "pools", content: "page-staking-comparison-solo-pools" },
  ],
  saas: [
    { page: "solo", content: "page-staking-comparison-saas-solo" },
    { page: "pools", content: "page-staking-comparison-saas-pools" },
  ],
  pools: [
    { page: "solo", content: "page-staking-comparison-pools-solo" },
    { page: "saas", content: "page-staking-comparison-pools-saas" },
  ],
}

/** Each staking page as a comparison target: its title and link keys. */
export const stakingComparisonTargets: Record<
  StakingPage,
  { title: string; linkText: string; href: string; eventName: string }
> = {
  solo: {
    title: "page-staking-dropdown-solo",
    linkText: "page-staking-learn-more-solo",
    href: "/staking/solo/",
    eventName: "clicked solo staking",
  },
  saas: {
    title: "page-staking-saas-with-abbrev",
    linkText: "page-staking-learn-more-saas",
    href: "/staking/saas/",
    eventName: "clicked staking as a service",
  },
  pools: {
    title: "page-staking-hierarchy-pools-h2",
    linkText: "page-staking-learn-more-pools",
    href: "/staking/pools/",
    eventName: "clicked pooled staking",
  },
}

/** `StakingGuides` cards, as `page-staking` keys. */
export const stakingGuides = [
  {
    title: "page-staking-guide-title-coincashew-ethereum",
    link: "https://www.coincashew.com/coins/overview-eth/guide-or-how-to-setup-a-validator-on-eth2-mainnet",
    description: "page-staking-guide-description-linux",
  },
  {
    title: "page-staking-guide-title-somer-esat",
    link: "https://github.com/SomerEsat/ethereum-staking-guide",
    description: "page-staking-guide-description-linux",
  },
  {
    title: "page-staking-guide-title-rocket-pool",
    link: "https://docs.rocketpool.net/guides/node/responsibilities",
    description: "page-staking-guide-description-mac-linux",
  },
  {
    title: "page-staking-guide-title-stakewise",
    link: "https://docs.stakewise.io/docs/guides/staking#solo-staking-with-stakewise",
    description: "page-staking-guide-description-mac-linux-windows",
  },
  {
    title: "page-staking-guide-title-lido-csm",
    link: "https://docs.lido.fi/run-on-lido/csm/",
    description: "page-staking-guide-description-linux",
  },
]

/** `StakingHowSoloWorks` steps, as `page-staking` keys. */
export const stakingHowSoloWorks = [1, 2, 3, 4, 5, 6].map(
  (n) => `page-staking-how-solo-works-item-${n}`
)

export const STAKING_COMMUNITY_LINKS = {
  website: "https://ethstaker.cc",
  discord: "https://discord.gg/ethstaker",
  reddit: "https://reddit.com/r/ethstaker",
}
