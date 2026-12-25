import { getTranslations } from "next-intl/server"

import PageJsonLD from "@/components/PageJsonLD"

import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { SITE_URL } from "@/lib/constants"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { REFERENCE } from "@/lib/jsonld/references"
import { getContributorNodes, getWebPageJsonLd } from "@/lib/jsonld/utils"

export default async function StablecoinsPageJsonLD({ locale, contributors }) {
  const t = await getTranslations("page-stablecoins")

  const url = normalizeUrlForJsonLd(locale, `/stablecoins/`)

  const contributorList = getContributorNodes(contributors)

  const webPageId = { "@id": url }
  const articleId = { "@id": `${url}#stablecoins` }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      getWebPageJsonLd({
        name: t("page-stablecoins-meta-title"),
        description: t("page-stablecoins-meta-description"),
        url,
        inLanguage: locale,
        contributor: contributorList,
        breadcrumb: await getBreadcrumbListJsonLd(locale, "stablecoins"),
        mainEntity: articleId,
      }),
      {
        "@type": "Article",
        ...articleId,
        isPartOf: webPageId,
        headline: t("page-stablecoins-title"),
        description: t("page-stablecoins-meta-description"),
        image: `${SITE_URL}/images/stablecoins/hero.png`,
        author: [REFERENCE.ETHEREUM_COMMUNITY],
        contributor: contributorList,
        publisher: REFERENCE.ETHEREUM_FOUNDATION,
        about: {
          "@type": "Thing",
          name: "Stablecoins",
          description:
            "Digital currencies pegged to stable assets like the US dollar",
        },
      },
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
