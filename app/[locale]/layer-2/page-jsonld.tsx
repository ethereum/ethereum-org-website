import { getTranslations } from "next-intl/server"

import { FileContributor, Lang } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { SITE_URL } from "@/lib/constants"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { REFERENCE } from "@/lib/jsonld/references"

export default async function Layer2PageJsonLD({
  locale,
  contributors,
}: {
  locale: Lang | undefined
  contributors: FileContributor[]
}) {
  const t = await getTranslations("page-layer-2")
  const tCommon = await getTranslations("common")

  const url = normalizeUrlForJsonLd(locale, `/layer-2/`)

  const contributorList = contributors.map((contributor) => ({
    "@type": "Person",
    name: contributor.login,
    url: contributor.html_url,
  }))

  const webPageId = { "@id": url }
  const articleId = { "@id": `${url}#layer-2` }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      {
        "@type": "WebPage",
        ...webPageId,
        name: t("page-layer-2-meta-title"),
        description: t("page-layer-2-meta-description"),
        url,
        inLanguage: locale,
        contributor: contributorList,
        author: [REFERENCE.ETHEREUM_COMMUNITY],
        isPartOf: REFERENCE.ETHEREUM_ORG_WEBSITE,
        breadcrumb: await getBreadcrumbListJsonLd(locale, "layer-2"),
        publisher: REFERENCE.ETHEREUM_FOUNDATION,
        reviewedBy: REFERENCE.ETHEREUM_FOUNDATION,
        mainEntity: articleId,
      },
      {
        "@type": "Article",
        ...articleId,
        isPartOf: webPageId,
        headline: t("page-layer-2-hero-title"),
        description: t("page-layer-2-meta-description"),
        image: `${SITE_URL}/images/network-column-rooftop-piping-construction.png`, // TODO: adjust value when the old theme breakpoints are removed (src/theme.ts)
        author: [REFERENCE.ETHEREUM_COMMUNITY],
        contributor: contributorList,
        publisher: REFERENCE.ETHEREUM_FOUNDATION,
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#layer-2-faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: t("page-layer-2-faq-ExpandableCard-1-title"),
            acceptedAnswer: {
              "@type": "Answer",
              text: `${t("page-layer-2-faq-ExpandableCard-1-description-1")} ${tCommon("nav-ethereum-networks")}${t("page-layer-2-period")} ${t("page-layer-2-faq-ExpandableCard-1-description-2")}`,
            },
          },
          {
            "@type": "Question",
            name: t("page-layer-2-faq-ExpandableCard-2-title"),
            acceptedAnswer: {
              "@type": "Answer",
              text: `${t("page-layer-2-faq-ExpandableCard-2-description-1")} ${t("page-layer-2-faq-ExpandableCard-2-link")}${t("page-layer-2-period")} ${t("page-layer-2-faq-ExpandableCard-2-description-2")}`,
            },
          },
          {
            "@type": "Question",
            name: t("page-layer-2-faq-ExpandableCard-3-title"),
            acceptedAnswer: {
              "@type": "Answer",
              text: t("page-layer-2-faq-ExpandableCard-3-description"),
            },
          },
          {
            "@type": "Question",
            name: t("page-layer-2-faq-ExpandableCard-4-title"),
            acceptedAnswer: {
              "@type": "Answer",
              text: t("page-layer-2-faq-ExpandableCard-4-description"),
            },
          },
        ],
      },
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
