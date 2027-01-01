import { getTranslations } from "next-intl/server"

import { FileContributor } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { getContributorNodes, getWebPageJsonLd } from "@/lib/jsonld/utils"

export default async function OnchainFinancePageJsonLD({
  locale,
  contributors,
}: {
  locale: string
  contributors: FileContributor[]
}) {
  const t = await getTranslations(
    "page-organizations-enterprise-onchain-finance"
  )

  const url = normalizeUrlForJsonLd(
    locale,
    "/organizations/enterprise/onchain-finance/"
  )

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      getWebPageJsonLd({
        name: t("page-organizations-enterprise-onchain-finance-meta-title"),
        description: t(
          "page-organizations-enterprise-onchain-finance-meta-description"
        ),
        url,
        inLanguage: locale,
        contributor: getContributorNodes(contributors),
        breadcrumb: await getBreadcrumbListJsonLd(
          locale,
          "organizations/enterprise/onchain-finance"
        ),
      }),
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
