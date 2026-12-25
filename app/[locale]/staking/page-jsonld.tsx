import { getTranslations } from "next-intl/server"

import { FileContributor, Lang } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { SITE_URL } from "@/lib/constants"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { REFERENCE } from "@/lib/jsonld/references"
import { getContributorNodes, getWebPageJsonLd } from "@/lib/jsonld/utils"

export default async function StakingPageJsonLD({
  locale,
  lastEditDate,
  contributors,
}: {
  locale: Lang | undefined
  lastEditDate: string
  contributors: FileContributor[]
}) {
  const t = await getTranslations("page-staking")

  const url = normalizeUrlForJsonLd(locale, `/staking/`)

  const contributorList = getContributorNodes(contributors)

  const webPageId = { "@id": url }
  const articleId = { "@id": `${url}#staking` }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      getWebPageJsonLd({
        name: t("page-staking-meta-title"),
        description: t("page-staking-meta-description"),
        url,
        inLanguage: locale,
        contributor: contributorList,
        breadcrumb: await getBreadcrumbListJsonLd(locale, "staking"),
        mainEntity: articleId,
      }),
      {
        "@type": "Article",
        ...articleId,
        isPartOf: webPageId,
        headline: t("page-staking-hero-title"),
        description: t("page-staking-meta-description"),
        image: `${SITE_URL}/images/upgrades/upgrade_rhino.png`,
        author: [REFERENCE.ETHEREUM_COMMUNITY],
        contributor: contributorList,
        publisher: REFERENCE.ETHEREUM_FOUNDATION,
        about: {
          "@type": "Thing",
          name: "Ethereum Staking",
          description:
            "Guide to staking ETH, earning rewards, and securing the Ethereum network",
        },
        dateModified: lastEditDate,
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#staking-faq`,
        mainEntity: [
          {
            question: t("page-staking-faq-4-question"),
            answer: [
              t("page-staking-faq-4-answer-p1"),
              t("page-staking-faq-4-answer-p2"),
              t("page-staking-faq-4-answer-p3"),
            ],
          },
          {
            question: t("page-staking-faq-5-question"),
            answer: [
              t("page-staking-faq-5-answer-p1"),
              t("page-staking-faq-5-answer-p2"),
            ],
          },
          {
            question: t("page-staking-faq-6-question"),
            answer: [
              t("page-staking-faq-6-answer-p1"),
              t("page-staking-faq-6-answer-p2"),
            ],
          },
          {
            question: t("page-staking-faq-7-question"),
            answer: [
              t("page-staking-faq-7-answer-p1"),
              t("page-staking-faq-7-answer-p2"),
            ],
          },
          {
            question: t("page-staking-faq-1-question"),
            answer: [t("page-staking-faq-1-answer")],
          },
          {
            question: t("page-staking-faq-2-question"),
            answer: [t("page-staking-faq-2-answer")],
          },
          {
            question: t("page-staking-faq-3-question"),
            answer: [
              t("page-staking-faq-3-answer-p1"),
              t("page-staking-faq-3-answer-p2"),
            ],
          },
          {
            question: t("page-staking-faq-8-question"),
            answer: [t("page-staking-faq-8-answer-p1")],
          },
        ].map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: {
            "@type": "Answer",
            text: answer.join(" ").replace(/<[^>]*>/g, ""),
          },
        })),
      },
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
