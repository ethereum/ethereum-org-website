import { getTranslations } from "next-intl/server"

import { FileContributor, Lang } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { SITE_URL } from "@/lib/constants"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { REFERENCE } from "@/lib/jsonld/references"
import { getContributorNodes, getWebPageJsonLd } from "@/lib/jsonld/utils"

export default async function StartPageJsonLD({
  locale,
  contributors,
}: {
  locale: Lang | undefined
  contributors: FileContributor[]
}) {
  const t = await getTranslations("page-start")

  const url = normalizeUrlForJsonLd(locale, `/start/`)

  const contributorList = getContributorNodes(contributors)

  const webPageId = { "@id": url }
  const articleId = { "@id": `${url}#start` }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      getWebPageJsonLd({
        name: t("page-start-meta-title"),
        description: t("page-start-meta-description"),
        url,
        inLanguage: locale,
        contributor: contributorList,
        breadcrumb: await getBreadcrumbListJsonLd(locale, "start"),
        mainEntity: articleId,
      }),
      {
        "@type": "Article",
        ...articleId,
        isPartOf: webPageId,
        headline: t("page-start-title"),
        description: t("page-start-meta-description"),
        image: `${SITE_URL}/images/heroes/developers-hub-hero.jpg`,
        author: [REFERENCE.ETHEREUM_COMMUNITY],
        publisher: REFERENCE.ETHEREUM_FOUNDATION,
        contributor: contributorList,
        about: {
          "@type": "Thing",
          name: "Getting Started with Ethereum",
          description:
            "Beginner's guide to getting started with Ethereum, crypto wallets, and web3",
        },
      },
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
