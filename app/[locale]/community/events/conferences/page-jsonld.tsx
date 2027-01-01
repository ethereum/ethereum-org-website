import { getTranslations } from "next-intl/server"

import type { EventItem, FileContributor } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { getLocaleYear } from "@/lib/utils/date"
import { isSchemaEvent, toEventNode } from "@/lib/utils/events"
import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { getContributorNodes, getWebPageJsonLd } from "@/lib/jsonld/utils"

export default async function ConferencesJsonLD({
  locale,
  contributors,
  conferences,
}: {
  locale: string
  contributors: FileContributor[]
  conferences: EventItem[]
}) {
  const t = await getTranslations("page-community-events")

  const year = getLocaleYear(locale)
  const url = normalizeUrlForJsonLd(locale, `/community/events/conferences/`)

  // Same rule as meetups: a dated event with a location Google can name.
  const datedConferences = conferences.filter(isSchemaEvent)

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      getWebPageJsonLd({
        "@type": "CollectionPage",
        name: t("page-events-conferences-hero-title", { year }),
        description: t("page-events-meta-description", { year }),
        url,
        inLanguage: locale,
        contributor: getContributorNodes(contributors),
        breadcrumb: await getBreadcrumbListJsonLd(
          locale,
          "community/events/conferences"
        ),
        mainEntity: { "@id": `${url}#conferences` },
      }),
      {
        "@type": "ItemList",
        "@id": `${url}#conferences`,
        name: t("page-events-section-upcoming-conferences"),
        numberOfItems: datedConferences.length,
        itemListElement: datedConferences.map((event, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: toEventNode(event),
        })),
      },
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
