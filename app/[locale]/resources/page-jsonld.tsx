import { getTranslations } from "next-intl/server"

import { FileContributor, Lang } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { getContributorNodes, getWebPageJsonLd } from "@/lib/jsonld/utils"

export default async function ResourcesPageJsonLD({
  locale,
  contributors,
}: {
  locale: Lang | undefined
  contributors: FileContributor[]
}) {
  const t = await getTranslations("page-resources")

  const url = normalizeUrlForJsonLd(locale, `/resources/`)

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      getWebPageJsonLd({
        name: t("page-resources-meta-title"),
        description: t("page-resources-meta-description"),
        url,
        inLanguage: locale,
        contributor: getContributorNodes(contributors),
        breadcrumb: await getBreadcrumbListJsonLd(locale, "resources"),
      }),
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
