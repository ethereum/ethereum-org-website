import { getTranslations } from "next-intl/server"

import { FileContributor } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { appsCategories } from "@/data/apps/categories"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { getContributorNodes, getWebPageJsonLd } from "@/lib/jsonld/utils"

export default async function AppsJsonLD({
  locale,
  contributors,
}: {
  locale: string
  contributors: FileContributor[]
}) {
  const t = await getTranslations("page-apps")

  const url = normalizeUrlForJsonLd(locale, "/apps/")

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      getWebPageJsonLd({
        name: t("page-apps-meta-title"),
        description: t("page-apps-meta-description"),
        url,
        inLanguage: locale,
        contributor: getContributorNodes(contributors),
        breadcrumb: await getBreadcrumbListJsonLd(locale, "apps"),
        mainEntity: { "@id": `${url}#apps` },
      }),
      {
        "@type": "ItemList",
        "@id": `${url}#apps`,
        name: t("page-apps-categories-title"),
        description: t("page-apps-meta-description"),
        url,
        numberOfItems: Object.keys(appsCategories).length,
        itemListElement: Object.values(appsCategories).map(
          (category, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: t(category.name),
            description: t(category.description),
            url: normalizeUrlForJsonLd(
              locale,
              `/apps/categories/${category.slug}`
            ),
          })
        ),
      },
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
