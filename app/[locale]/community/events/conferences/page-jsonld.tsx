import { getTranslations } from "next-intl/server"

import type { EventItem, FileContributor } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { getLocaleYear } from "@/lib/utils/date"
import { isSchemaEvent, toSchemaDate } from "@/lib/utils/events"
import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { REFERENCE } from "@/lib/jsonld/references"

function eventTypeFor(
  event: EventItem
): "ConferenceEvent" | "Hackathon" | "Event" {
  if (event.eventTypes?.includes("conference")) return "ConferenceEvent"
  if (event.eventTypes?.includes("hackathon")) return "Hackathon"
  return "Event"
}

function toEventNode(event: EventItem) {
  return {
    "@type": eventTypeFor(event),
    name: event.title,
    startDate: toSchemaDate(event.startTime),
    ...(event.endTime && { endDate: toSchemaDate(event.endTime) }),
    url: event.link,
    ...((event.bannerImage || event.logoImage) && {
      image: event.bannerImage || event.logoImage,
    }),
    location: event.isOnline
      ? { "@type": "VirtualLocation", url: event.link }
      : {
          "@type": "Place",
          name: event.location,
          address: {
            "@type": "PostalAddress",
            ...(event.city
              ? { addressLocality: event.city }
              : !event.country && { addressLocality: event.location }),
            ...(event.country && { addressCountry: event.country }),
          },
        },
    eventAttendanceMode: event.isOnline
      ? "https://schema.org/OnlineEventAttendanceMode"
      : "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
  }
}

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

  const contributorList = contributors.map((contributor) => ({
    "@type": "Person",
    name: contributor.login,
    url: contributor.html_url,
  }))

  // Same rule as meetups: a dated event with a location Google can name.
  const datedConferences = conferences.filter(isSchemaEvent)

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      {
        "@type": "CollectionPage",
        "@id": url,
        name: t("page-events-conferences-hero-title", { year }),
        description: t("page-events-meta-description", { year }),
        url,
        inLanguage: locale,
        contributor: contributorList,
        author: [REFERENCE.ETHEREUM_COMMUNITY],
        isPartOf: REFERENCE.ETHEREUM_ORG_WEBSITE,
        breadcrumb: await getBreadcrumbListJsonLd(
          locale,
          "community/events/conferences"
        ),
        publisher: REFERENCE.ETHEREUM_FOUNDATION,
        reviewedBy: REFERENCE.ETHEREUM_FOUNDATION,
        mainEntity: { "@id": `${url}#conferences` },
      },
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
