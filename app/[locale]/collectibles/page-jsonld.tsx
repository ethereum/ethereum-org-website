import { getTranslations } from "next-intl/server"

import { FileContributor } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { COLLECTIBLES_BASE_URL } from "./constants"
import type { Badge, Stats } from "./types"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { REFERENCE } from "@/lib/jsonld/references"

export default async function CollectiblesJsonLD({
  locale,
  badges,
  stats,
  contributors,
}: {
  locale: string
  badges: Badge[]
  stats: Stats
  contributors: FileContributor[]
}) {
  const t = await getTranslations("page-collectibles")

  const url = normalizeUrlForJsonLd(locale, `/collectibles/`)

  const contributorList = contributors.map((contributor) => ({
    "@type": "Person",
    name: contributor.login,
    url: contributor.html_url,
  }))

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      {
        "@type": "WebPage",
        "@id": url,
        name: t("page-collectibles-hero-header"),
        description: t("page-collectibles-hero-description"),
        url,
        inLanguage: locale,
        contributor: contributorList,
        author: [REFERENCE.ETHEREUM_COMMUNITY],
        isPartOf: REFERENCE.ETHEREUM_ORG_WEBSITE,
        breadcrumb: await getBreadcrumbListJsonLd(locale, "collectibles"),
        publisher: REFERENCE.ETHEREUM_FOUNDATION,
        reviewedBy: REFERENCE.ETHEREUM_FOUNDATION,
        mainEntity: { "@id": `${url}#collectibles` },
      },
      {
        "@type": "ItemList",
        "@id": `${url}#collectibles`,
        name: t("page-collectibles-hero-header"),
        description: t("page-collectibles-hero-description"),
        url,
        numberOfItems: stats.collectiblesCount || badges.length,
        itemListElement: badges.slice(0, 10).map((badge, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: badge.name || `Badge ${index + 1}`,
          description: badge.description || "Ethereum community badge",
          url: badge.link || `${COLLECTIBLES_BASE_URL}/badge/${badge.id}`,
          image: badge.image,
        })),
        publisher: REFERENCE.ETHEREUM_FOUNDATION,
        additionalProperty: [
          {
            "@type": "PropertyValue",
            name: t("page-collectibles-stats-collectors"),
            value: stats.uniqueAddressesCount || 0,
          },
          {
            "@type": "PropertyValue",
            name: t("page-collectibles-stats-minted"),
            value: stats.collectorsCount || 0,
          },
          {
            "@type": "PropertyValue",
            name: t("page-collectibles-stats-unique-badges"),
            value: stats.collectiblesCount || badges.length,
          },
        ],
      },
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
