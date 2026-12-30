import { getTranslations } from "next-intl/server"

import type { EventItem, FileContributor } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { getLocaleYear } from "@/lib/utils/date"
import { isSchemaEvent, toSchemaDate } from "@/lib/utils/events"
import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { REFERENCE } from "@/lib/jsonld/references"

function toEventNode(event: EventItem) {
  return {
    "@type": "Event",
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

export default async function MeetupsJsonLD({
  locale,
  contributors,
  meetups,
}: {
  locale: string
  contributors: FileContributor[]
  meetups: EventItem[]
}) {
  const t = await getTranslations("page-community-events")

  const year = getLocaleYear(locale)
  const url = normalizeUrlForJsonLd(locale, `/community/events/meetups/`)

  const contributorList = contributors.map((contributor) => ({
    "@type": "Person",
    name: contributor.login,
    url: contributor.html_url,
  }))

  // Only dated events belong in the Event ItemList; ongoing meetup groups
  // (no startTime) are rendered on the page but aren't schema.org Events.
  // Events the feed sends with no location and no online flag are left out
  // too: a Place without a name is flagged by Search Console, and dropping
  // `location` altogether is a critical error rather than a warning.
  const datedMeetups = meetups.filter(isSchemaEvent)

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      {
        "@type": "CollectionPage",
        "@id": url,
        name: t("page-events-meetups-hero-title", { year }),
        description: t("page-events-meta-description", { year }),
        url,
        inLanguage: locale,
        contributor: contributorList,
        author: [REFERENCE.ETHEREUM_COMMUNITY],
        isPartOf: REFERENCE.ETHEREUM_ORG_WEBSITE,
        breadcrumb: await getBreadcrumbListJsonLd(
          locale,
          "community/events/meetups"
        ),
        publisher: REFERENCE.ETHEREUM_FOUNDATION,
        reviewedBy: REFERENCE.ETHEREUM_FOUNDATION,
        mainEntity: { "@id": `${url}#meetups` },
      },
      {
        "@type": "ItemList",
        "@id": `${url}#meetups`,
        name: t("page-events-section-local-meetups"),
        numberOfItems: datedMeetups.length,
        itemListElement: datedMeetups.map((event, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: toEventNode(event),
        })),
      },
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
