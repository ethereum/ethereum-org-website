import { getTranslations } from "next-intl/server"

import { FileContributor } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { getContributorNodes, getWebPageJsonLd } from "@/lib/jsonld/utils"

export default async function AcknowledgementsJsonLD({
  locale,
  contributors,
}: {
  locale: string
  contributors: FileContributor[]
}) {
  const t = await getTranslations(
    "page-contributing-translation-program-acknowledgements"
  )

  const url = normalizeUrlForJsonLd(
    locale,
    `/contributing/translation-program/acknowledgements/`
  )

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      getWebPageJsonLd({
        name: t(
          "page-contributing-translation-program-acknowledgements-meta-title"
        ),
        description: t(
          "page-contributing-translation-program-acknowledgements-meta-description"
        ),
        url,
        inLanguage: locale,
        contributor: getContributorNodes(contributors),
        breadcrumb: await getBreadcrumbListJsonLd(
          locale,
          "contributing/translation-program/acknowledgements"
        ),
      }),
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
