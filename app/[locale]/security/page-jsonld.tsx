import { getTranslations } from "next-intl/server"

import { FileContributor, Lang } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { SITE_URL } from "@/lib/constants"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { REFERENCE } from "@/lib/jsonld/references"
import { getContributorNodes, getWebPageJsonLd } from "@/lib/jsonld/utils"

export default async function SecurityPageJsonLD({
  locale,
  lastEditDate,
  contributors,
}: {
  locale: Lang | undefined
  lastEditDate: string
  contributors: FileContributor[]
}) {
  const t = await getTranslations("page-security")

  const url = normalizeUrlForJsonLd(locale, `/security/`)

  const contributorList = getContributorNodes(contributors)

  const webPageId = { "@id": url }
  const articleId = { "@id": `${url}#security` }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      getWebPageJsonLd({
        name: t("page-security-meta-title"),
        description: t("page-security-meta-description"),
        url,
        inLanguage: locale,
        contributor: contributorList,
        breadcrumb: await getBreadcrumbListJsonLd(locale, "security"),
        mainEntity: articleId,
      }),
      {
        "@type": "Article",
        ...articleId,
        isPartOf: webPageId,
        headline: t("page-security-title"),
        description: t("page-security-meta-description"),
        image: `${SITE_URL}/images/roadmap/roadmap-security.png`,
        author: [REFERENCE.ETHEREUM_COMMUNITY],
        publisher: REFERENCE.ETHEREUM_FOUNDATION,
        contributor: contributorList,
        about: [
          {
            "@type": "Thing",
            name: t("page-security-title"),
            description: t("page-security-meta-description"),
          },
        ],
        dateModified: lastEditDate,
      },
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
