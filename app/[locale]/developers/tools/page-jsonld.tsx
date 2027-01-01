import { getTranslations } from "next-intl/server"

import { FileContributor } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { getContributorNodes, getWebPageJsonLd } from "@/lib/jsonld/utils"

export default async function DevelopersToolsJsonLD({
  locale,
  contributors,
  categories,
  categoryLabels,
}: {
  locale: string
  contributors: FileContributor[]
  categories: { id: string; name: string; description: string }[]
  categoryLabels: Record<string, string>
}) {
  const t = await getTranslations({
    locale,
    namespace: "page-developers-tools",
  })

  const url = normalizeUrlForJsonLd(locale, "/developers/tools/")

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      getWebPageJsonLd({
        "@type": "CollectionPage",
        name: t("page-developers-tools-meta-title"),
        description: t("page-developers-tools-meta-description"),
        url,
        inLanguage: locale,
        contributor: getContributorNodes(contributors),
        breadcrumb: await getBreadcrumbListJsonLd(locale, "developers/tools"),
        mainEntity: { "@id": `${url}#developer-tools` },
      }),
      {
        "@type": "ItemList",
        "@id": `${url}#developer-tools`,
        name: t("page-developers-tools-categories-title"),
        description: t("page-developers-tools-meta-description"),
        url: url,
        numberOfItems: categories.length,
        itemListElement: categories.map((category, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: categoryLabels[category.id] || category.name,
          description: category.description,
          url: normalizeUrlForJsonLd(
            locale,
            `/developers/tools/categories/${category.id}/`
          ),
        })),
      },
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
