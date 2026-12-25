import { getTranslations } from "next-intl/server"

import { FileContributor, Lang } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { getContributorNodes, getWebPageJsonLd } from "@/lib/jsonld/utils"

export default async function QuizzesPageJsonLD({
  locale,
  contributors,
}: {
  locale: Lang | undefined
  contributors: FileContributor[]
}) {
  const t = await getTranslations("learn-quizzes")
  const tCommon = await getTranslations("common")

  const url = normalizeUrlForJsonLd(locale, `/quizzes/`)

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      getWebPageJsonLd({
        name: tCommon("quizzes-title"),
        description: t("quizzes-subtitle"),
        url,
        inLanguage: locale,
        contributor: getContributorNodes(contributors),
        breadcrumb: await getBreadcrumbListJsonLd(locale, "quizzes"),
      }),
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
