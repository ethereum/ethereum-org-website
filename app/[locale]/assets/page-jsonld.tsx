import { getTranslations } from "next-intl/server"

import { FileContributor } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { REFERENCE } from "@/lib/jsonld/references"
import { getContributorNodes, getWebPageJsonLd } from "@/lib/jsonld/utils"

export default async function AssetsJsonLD({
  locale,
  contributors,
}: {
  locale: string
  contributors: FileContributor[]
}) {
  const t = await getTranslations("page-assets")

  const url = normalizeUrlForJsonLd(locale, `/assets/`)

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      getWebPageJsonLd({
        name: t("page-assets-meta-title"),
        description: t("page-assets-meta-desc"),
        url,
        inLanguage: locale,
        contributor: getContributorNodes(contributors),
        breadcrumb: await getBreadcrumbListJsonLd(locale, "assets"),
        mainEntity: { "@id": `${url}#assets` },
      }),
      {
        "@type": "ItemList",
        "@id": `${url}#assets`,
        name: t("page-assets-h1"),
        description: t("page-assets-meta-desc"),
        url,
        numberOfItems: 3,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: t("page-assets-illustrations"),
            description:
              "Artistic works by Liam Cobb, Viktor Hachmang, Patrick Atkins, and others",
            url: normalizeUrlForJsonLd(locale, "/assets/#illustrations"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: t("page-assets-historical-artwork"),
            description: "Historical Ethereum artwork and graphics",
            url: normalizeUrlForJsonLd(locale, "/assets/#historical"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: t("page-assets-ethereum-brand-assets"),
            description: "Official Ethereum brand assets, logos, and graphics",
            url: normalizeUrlForJsonLd(locale, "/assets/#brand"),
          },
        ],
        publisher: REFERENCE.ETHEREUM_FOUNDATION,
      },
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
