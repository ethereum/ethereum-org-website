import { getTranslations } from "next-intl/server"

import { FileContributor, Lang } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { SITE_URL } from "@/lib/constants"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { REFERENCE } from "@/lib/jsonld/references"

export default async function EthereumHistoryFounderAndOwnershipPageJsonLD({
  locale,
  lastEditDate,
  contributors,
}: {
  locale: Lang | undefined
  lastEditDate: string
  contributors: FileContributor[]
}) {
  const t = await getTranslations("page-ethereum-history-founder-and-ownership")
  const tCommon = await getTranslations("common")

  const url = normalizeUrlForJsonLd(
    locale,
    `/ethereum-history-founder-and-ownership/`
  )

  const contributorList = contributors.map((contributor) => ({
    "@type": "Person",
    name: contributor.login,
    url: contributor.html_url,
  }))

  const webPageId = { "@id": url }
  const articleId = { "@id": `${url}#ethereum-history-founder-and-ownership` }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      {
        "@type": "WebPage",
        ...webPageId,
        name: t("page-ethereum-history-founder-and-ownership-meta-title"),
        description: t(
          "page-ethereum-history-founder-and-ownership-meta-description"
        ),
        url,
        inLanguage: locale,
        contributor: contributorList,
        author: [REFERENCE.ETHEREUM_COMMUNITY],
        isPartOf: REFERENCE.ETHEREUM_ORG_WEBSITE,
        breadcrumb: await getBreadcrumbListJsonLd(
          locale,
          "ethereum-history-founder-and-ownership"
        ),
        publisher: REFERENCE.ETHEREUM_FOUNDATION,
        reviewedBy: REFERENCE.ETHEREUM_FOUNDATION,
        mainEntity: articleId,
      },
      {
        "@type": "Article",
        ...articleId,
        isPartOf: webPageId,
        headline: t("page-ethereum-history-founder-and-ownership-title"),
        description: t(
          "page-ethereum-history-founder-and-ownership-meta-description"
        ),
        image: `${SITE_URL}/images/ethereum-history-founder-and-ownership/ethereum-history-founder-and-ownership-hero.png`,
        author: [REFERENCE.ETHEREUM_COMMUNITY],
        publisher: REFERENCE.ETHEREUM_FOUNDATION,
        contributor: contributorList,
        about: [
          {
            "@type": "Thing",
            name: "Ethereum",
            description: tCommon("site-description"),
          },
          {
            "@type": "Person",
            name: "Vitalik Buterin",
            description: t
              .raw(
                "page-ethereum-history-founder-and-ownership-who-founded-ethereum-launch-description-1"
              )
              .replace(/<[^>]*>/g, ""),
          },
          {
            "@type": "Thing",
            name: t("page-ethereum-history-founder-and-ownership-title"),
            description: t(
              "page-ethereum-history-founder-and-ownership-meta-description"
            ),
          },
        ],
        dateModified: lastEditDate,
      },
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
