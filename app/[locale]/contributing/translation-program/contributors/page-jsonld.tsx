import { getTranslations } from "next-intl/server"

import { FileContributor } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { getContributorNodes, getWebPageJsonLd } from "@/lib/jsonld/utils"

export default async function ContributorsJsonLD({
  locale,
  contributors,
}: {
  contributors: FileContributor[]
  locale: string
}) {
  const t = await getTranslations(
    "page-contributing-translation-program-contributors"
  )

  const url = normalizeUrlForJsonLd(
    locale,
    `/contributing/translation-program/contributors/`
  )

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      getWebPageJsonLd({
        name: t(
          "page-contributing-translation-program-contributors-meta-title"
        ),
        description: t(
          "page-contributing-translation-program-contributors-meta-description"
        ),
        url,
        inLanguage: locale,
        contributor: getContributorNodes(contributors),
        breadcrumb: await getBreadcrumbListJsonLd(
          locale,
          "contributing/translation-program/contributors"
        ),
      }),
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
