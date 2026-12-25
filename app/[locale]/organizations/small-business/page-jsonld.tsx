import { getTranslations } from "next-intl/server"

import { FileContributor } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { getContributorNodes, getWebPageJsonLd } from "@/lib/jsonld/utils"

export default async function SmallBusinessPageJsonLD({
  locale,
  contributors,
}: {
  locale: string
  contributors: FileContributor[]
}) {
  const t = await getTranslations("page-organizations-small-business")

  const url = normalizeUrlForJsonLd(locale, "/organizations/small-business/")

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      getWebPageJsonLd({
        name: t("page-organizations-small-business-meta-title"),
        description: t("page-organizations-small-business-meta-description"),
        url,
        inLanguage: locale,
        contributor: getContributorNodes(contributors),
        breadcrumb: await getBreadcrumbListJsonLd(
          locale,
          "organizations/small-business"
        ),
      }),
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
