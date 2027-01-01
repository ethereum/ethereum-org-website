import { getTranslations } from "next-intl/server"

import { FileContributor } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { REFERENCE } from "@/lib/jsonld/references"
import { getContributorNodes, getWebPageJsonLd } from "@/lib/jsonld/utils"

export default async function TenYearJsonLD({
  locale,
  contributors,
}: {
  locale: string
  contributors: FileContributor[]
}) {
  const t = await getTranslations("page-10-year-anniversary")

  const url = normalizeUrlForJsonLd(locale, "/10years/")

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      getWebPageJsonLd({
        name: t("page-10-year-anniversary-meta-title"),
        description: t("page-10-year-anniversary-meta-description"),
        url,
        inLanguage: locale,
        contributor: getContributorNodes(contributors),
        breadcrumb: await getBreadcrumbListJsonLd(locale, "10years"),
        mainEntity: { "@id": `${url}#video` },
      }),
      {
        "@type": "VideoObject",
        name: "Ethereum: 10 Years Anniversary",
        description: t("page-10-year-anniversary-meta-description"),
        thumbnailUrl: "https://i.ytimg.com/vi/gjwr-7PgpTC/maxresdefault.jpg",
        uploadDate: "2024-07-30T00:00:00Z",
        duration: "PT5M30S",
        embedUrl: "https://www.youtube.com/embed/gjwr-7PgpTC",
        publisher: REFERENCE.ETHEREUM_FOUNDATION,
      },
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
