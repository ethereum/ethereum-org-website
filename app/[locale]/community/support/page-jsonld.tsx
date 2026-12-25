import { getTranslations } from "next-intl/server"

import { FileContributor } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { isExternal, normalizeUrlForJsonLd } from "@/lib/utils/url"

import { DISCORD_URL } from "@/lib/constants"

import { sections } from "./data"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { getContributorNodes, getWebPageJsonLd } from "@/lib/jsonld/utils"

export default async function SupportJsonLD({
  locale,
  contributors,
}: {
  locale: string
  contributors: FileContributor[]
}) {
  const t = await getTranslations("page-community-support")

  const url = normalizeUrlForJsonLd(locale, `/community/support/`)

  // Flatten all card items in page render order, then append the Discord CTA.
  const links = [
    ...[...sections.getHelp, ...sections.learn].flatMap(({ items }) => items),
    // Page-terminating external CTA ("Still need help?" Discord button).
    // Not part of the sections data struct, so appended manually.
    {
      labelKey: "page-community-support-discord",
      href: DISCORD_URL,
    },
  ]

  const supportItems = links.map(({ labelKey, href }, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: t(labelKey as Parameters<typeof t>[0]),
    url: isExternal(href) ? href : normalizeUrlForJsonLd(locale, href),
  }))

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      getWebPageJsonLd({
        name: t("page-community-support-hero-title"),
        description: t("page-community-support-meta-description"),
        url,
        inLanguage: locale,
        contributor: getContributorNodes(contributors),
        breadcrumb: await getBreadcrumbListJsonLd(locale, "community/support"),
        mainEntity: { "@id": `${url}#support-links` },
      }),
      {
        "@type": "ItemList",
        "@id": `${url}#support-links`,
        name: t("page-community-support-hero-title"),
        numberOfItems: supportItems.length,
        itemListElement: supportItems,
      },
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
