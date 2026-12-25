import { AppCategory, AppCategoryEnum, AppData } from "@/lib/types"

import { TagProps } from "@/components/ui/tag"

import { getValidDate } from "@/lib/utils/date"
import { safeShuffle } from "@/lib/utils/random"
import { slugify } from "@/lib/utils/url"

type AppSecurityLink = {
  href: string
  labelKey: string
}

type AppSecurityNotice = {
  textKey: string
  links: [AppSecurityLink, ...AppSecurityLink[]]
  unlisted?: boolean
}

/** Subcategory tag in the page language, or the raw tag if it has no key yet. */
export const translateSubcategory = (
  t: { (key: string): string; has: (key: string) => boolean },
  tag: string
) => {
  const key = `subcategory-${slugify(tag)}`
  return t.has(key) ? t(key) : tag
}

const BN254_LINKS = {
  advisory: {
    href: "https://blog.ethereum.org/2026/12/06/bn254-security-warning",
    labelKey: "page-apps-security-read-advisory",
  },
  railgun: {
    href: "https://x.com/RAILGUN_Project/status/2129601273343402406",
    labelKey: "page-apps-security-read-railgun",
  },
  privacyPools: {
    href: "https://x.com/0xprivacypools/status/2129629164882006054",
    labelKey: "page-apps-security-read-privacy-pools",
  },
} satisfies Record<string, AppSecurityLink>

const BN254_PROOFS_NOTICE: AppSecurityNotice = {
  textKey: "page-apps-security-zk-proofs",
  links: [BN254_LINKS.advisory],
}

const appSecurityNotices: Record<string, AppSecurityNotice | undefined> = {
  railgun: {
    textKey: "page-apps-security-railgun",
    links: [BN254_LINKS.railgun],
  },
  "privacy-pools": {
    textKey: "page-apps-security-privacy-pools",
    links: [BN254_LINKS.privacyPools],
  },
  "0xbow": {
    textKey: "page-apps-security-privacy-pools",
    links: [BN254_LINKS.privacyPools],
  },
  kohaku: {
    textKey: "page-apps-security-kohaku",
    links: [BN254_LINKS.railgun, BN254_LINKS.privacyPools],
  },
  // Apps whose zero-knowledge proofs rely on BN254
  semaphore: BN254_PROOFS_NOTICE,
  self: BN254_PROOFS_NOTICE,
  rarimo: BN254_PROOFS_NOTICE,
  "freedom-tool": BN254_PROOFS_NOTICE,
  zkpassport: BN254_PROOFS_NOTICE,
  "the-interfold": BN254_PROOFS_NOTICE,
  zkpdf: BN254_PROOFS_NOTICE,
  zupass: BN254_PROOFS_NOTICE,
  "tornado-cash": {
    textKey: "page-apps-security-tornado-cash",
    links: [BN254_LINKS.advisory],
    unlisted: true,
  },
}

export const getAppSecurityNotice = (slug: string) => appSecurityNotices[slug]

export const isAppDiscoverable = (app: Pick<AppData, "name">) =>
  !getAppSecurityNotice(slugify(app.name))?.unlisted

export const getDiscoverableAppsData = (
  appsData: Record<AppCategory, AppData[]>
) =>
  Object.fromEntries(
    Object.entries(appsData).map(([category, apps]) => [
      category,
      apps.filter(isAppDiscoverable),
    ])
  ) as Record<AppCategory, AppData[]>

// Get highlighted apps (apps with highlight=true)
export const getHighlightedApps = (
  appsData: Record<AppCategory, AppData[]>,
  count?: number,
  category?: AppCategory
) => {
  const appsToFilter = category
    ? appsData[category]
    : Object.values(appsData).flatMap((categoryApps) => categoryApps)

  const highlightedApps = safeShuffle(
    appsToFilter.filter((app) => app.highlight)
  )

  return count ? highlightedApps.slice(0, count) : highlightedApps
}

// Get discover apps (apps with discover=true)
export const getDiscoverApps = (
  appsData: Record<AppCategory, AppData[]>,
  count?: number
) => {
  const discoverApps = safeShuffle(
    Object.values(appsData)
      .flatMap((categoryDapps) => categoryDapps)
      .filter((app) => app.discover)
  )

  return count ? discoverApps.slice(0, count) : discoverApps
}

export const APP_TAG_VARIANTS: Record<AppCategoryEnum, TagProps["status"]> = {
  [AppCategoryEnum.DEFI]: "tag",
  [AppCategoryEnum.COLLECTIBLE]: "success",
  [AppCategoryEnum.SOCIAL]: "error",
  [AppCategoryEnum.GAMING]: "warning",
  [AppCategoryEnum.BRIDGE]: "normal",
  [AppCategoryEnum.PRODUCTIVITY]: "normal",
  [AppCategoryEnum.PRIVACY]: "normal",
  [AppCategoryEnum.GOVERNANCE_DAO]: "normal",
}

export const parseAppsOfTheWeek = (
  appsData: Record<AppCategory, AppData[]>
) => {
  const currentDate = new Date()

  const appsOfTheWeek = safeShuffle(
    Object.values(appsData)
      .flatMap((categoryApps) => categoryApps)
      .filter((app) => {
        // Handle both Date objects and date strings (for mock data)
        const startDate = getValidDate(app.appOfTheWeekStartDate)
        const endDate = getValidDate(app.appOfTheWeekEndDate)

        return (
          startDate &&
          endDate &&
          currentDate >= startDate &&
          currentDate <= endDate
        )
      })
  )
  return appsOfTheWeek
}
