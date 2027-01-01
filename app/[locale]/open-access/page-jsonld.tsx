import { getTranslations } from "next-intl/server"

import { FileContributor, Lang } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { SITE_URL } from "@/lib/constants"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { REFERENCE } from "@/lib/jsonld/references"
import { getContributorNodes, getWebPageJsonLd } from "@/lib/jsonld/utils"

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

  const url = normalizeUrlForJsonLd(locale, `/open-access/`)

  const contributorList = getContributorNodes(contributors)

  const webPageId = { "@id": url }
  const articleId = { "@id": `${url}#open-access` }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      getWebPageJsonLd({
        name: t("page-open-access-meta-title"),
        description: t("page-open-access-meta-description"),
        url,
        inLanguage: locale,
        contributor: contributorList,
        breadcrumb: await getBreadcrumbListJsonLd(locale, "open-access"),
        mainEntity: articleId,
      }),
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
            name: "Censorship resistance",
            description:
              "A system's ability to remain usable even when someone tries to block a user or transaction",
          },
          {
            "@type": "Thing",
            name: "Ethereum",
            description:
              "A decentralized platform for applications and digital economies powered by smart contracts",
          },
        ],
        dateModified: lastEditDate,
      },
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
