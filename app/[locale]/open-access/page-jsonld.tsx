import { getTranslations } from "next-intl/server"

import { FileContributor, Lang } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { SITE_URL } from "@/lib/constants"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { REFERENCE } from "@/lib/jsonld/references"

export default async function OpenAccessPageJsonLD({
  locale,
  lastEditDate,
  contributors,
}: {
  locale: Lang | undefined
  lastEditDate: string
  contributors: FileContributor[]
}) {
  const t = await getTranslations("page-open-access")
  const tCommon = await getTranslations("common")
  const tDevelopers = await getTranslations("page-developers-index")

  const url = normalizeUrlForJsonLd(locale, `/open-access/`)

  const contributorList = contributors.map((contributor) => ({
    "@type": "Person",
    name: contributor.login,
    url: contributor.html_url,
  }))

  const webPageId = { "@id": url }
  const articleId = { "@id": `${url}#open-access` }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      {
        "@type": "WebPage",
        ...webPageId,
        name: t("page-open-access-meta-title"),
        description: t("page-open-access-meta-description"),
        url,
        inLanguage: locale,
        contributor: contributorList,
        author: [REFERENCE.ETHEREUM_COMMUNITY],
        isPartOf: REFERENCE.ETHEREUM_ORG_WEBSITE,
        breadcrumb: await getBreadcrumbListJsonLd(locale, "open-access"),
        publisher: REFERENCE.ETHEREUM_FOUNDATION,
        reviewedBy: REFERENCE.ETHEREUM_FOUNDATION,
        mainEntity: articleId,
      },
      {
        "@type": "Article",
        ...articleId,
        isPartOf: webPageId,
        headline: t("page-open-access-title"),
        description: t("page-open-access-meta-description"),
        image: `${SITE_URL}/images/what-is-ethereum.png`,
        author: [REFERENCE.ETHEREUM_COMMUNITY],
        publisher: REFERENCE.ETHEREUM_FOUNDATION,
        contributor: contributorList,
        about: [
          {
            "@type": "Thing",
            name: tDevelopers("page-developers-why-grid-censorship-heading"),
            description: t(
              "page-open-access-censorship-resistance-description-1"
            ),
          },
          {
            "@type": "Thing",
            name: "Ethereum",
            description: tCommon("site-description"),
          },
        ],
        dateModified: lastEditDate,
      },
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
