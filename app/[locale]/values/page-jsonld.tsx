import { getTranslations } from "next-intl/server"

import { FileContributor, Lang } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { SITE_URL } from "@/lib/constants"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { REFERENCE } from "@/lib/jsonld/references"
import { getContributorNodes, getWebPageJsonLd } from "@/lib/jsonld/utils"

export default async function ValuesPageJsonLD({
  locale,
  contributors,
}: {
  locale: Lang | undefined
  contributors: FileContributor[]
}) {
  const t = await getTranslations("page-values")

  const url = normalizeUrlForJsonLd(locale, `/values/`)

  const contributorList = getContributorNodes(contributors)

  const webPageId = { "@id": url }
  const articleId = { "@id": `${url}#values` }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      getWebPageJsonLd({
        name: t("page-values-meta-title"),
        description: t("page-values-meta-description"),
        url,
        inLanguage: locale,
        contributor: contributorList,
        breadcrumb: await getBreadcrumbListJsonLd(locale, "values"),
        mainEntity: articleId,
      }),
      {
        "@type": "Article",
        ...articleId,
        isPartOf: webPageId,
        headline: t("page-values-hero-header"),
        description: t("page-values-meta-description"),
        image: `${SITE_URL}/images/heroes/layer-2-hub-hero.png`,
        author: [REFERENCE.ETHEREUM_COMMUNITY],
        publisher: REFERENCE.ETHEREUM_FOUNDATION,
        contributor: contributorList,
        about: {
          "@type": "Thing",
          name: t("page-values-meta-title"),
          description: t("page-values-meta-description"),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#values-faq`,
        mainEntity: [1, 2, 3, 4].map((n) => ({
          "@type": "Question",
          name: t(`page-values-faq-${n}-title`),
          acceptedAnswer: {
            "@type": "Answer",
            text: t(`page-values-faq-${n}-p1`),
          },
        })),
      },
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
