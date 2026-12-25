import { getTranslations } from "next-intl/server"

import { FileContributor } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { KNOWN_PERSONS } from "@/lib/jsonld/persons"
import { REFERENCE } from "@/lib/jsonld/references"
import {
  getContributorNodes,
  getWebPageJsonLd,
  personReference,
} from "@/lib/jsonld/utils"

export default async function BugBountyJsonLD({
  locale,
  contributors,
}: {
  locale: string
  contributors: FileContributor[]
}) {
  const t = await getTranslations("page-bug-bounty")

  const url = normalizeUrlForJsonLd(locale, `/bug-bounty/`)

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      KNOWN_PERSONS["fredrik-svantes"],
      ...BASE_GRAPH_NODES,
      getWebPageJsonLd({
        name: t("page-upgrades-bug-bounty-meta-title"),
        description: t("page-upgrades-bug-bounty-meta-description"),
        url,
        inLanguage: locale,
        contributor: getContributorNodes(contributors),
        author: [
          personReference("fredrik-svantes"),
          REFERENCE.ETHEREUM_COMMUNITY,
        ],
        breadcrumb: await getBreadcrumbListJsonLd(locale, "bug-bounty"),
      }),
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
