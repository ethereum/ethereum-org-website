import type { useTranslations } from "next-intl"

import type { CuratedEvent, EventItem, EventSeries } from "@/lib/types"

import { formatDateRange } from "./date"
import { endMs, isDateOnly, isEventOver, startMs } from "./event-types"
import {
  getContinentByCountryCode,
  getCountryCode,
  getCountryNameByCode,
  localizeLocation,
} from "./geography"
import { slugify } from "./url"

export const MONTH_RE = /^\d{4}-\d{2}$/
const MIDNIGHT_UTC = "T00:00:00+00:00"

const SUPPRESSED_STATUSES = new Set<CuratedEvent["status"]>([
  "cancelled",
  "hidden",
])

const toTimestamp = (date: string) => `${date}${MIDNIGHT_UTC}`

const lastDayOfMonth = (month: string) => {
  const [year, m] = month.split("-").map(Number)
  return new Date(Date.UTC(year, m, 0)).toISOString().slice(0, 10)
}

export const normalizeTitle = (title: string) =>
  title.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")

const isSameTitle = (a: string, b: string) => {
  const title = normalizeTitle(a)
  return !!title && title === normalizeTitle(b)
}

export function parseUrl(link: string) {
  try {
    const url = new URL(link)
    const path = url.pathname.replace(/\/+$/, "") || "/"
    return {
      host: url.hostname.replace(/^www\./, ""),
      // Query strings can identify an edition (e.g. /register?id=tokyo)
      page: `${path}${url.search}`,
      isRoot: path === "/" && !url.search,
    }
  } catch {
    return null
  }
}

function isSameUrl(a: string, b: string) {
  const urlA = parseUrl(a)
  const urlB = parseUrl(b)
  return !!urlA && urlA.host === urlB?.host && urlA.page === urlB.page
}

// A site root shared with a subpage (an organizer's homepage) is weaker evidence
function isSameSiteRoot(a: string, b: string) {
  const urlA = parseUrl(a)
  const urlB = parseUrl(b)
  return !!urlA && urlA.host === urlB?.host && (urlA.isRoot || urlB.isRoot)
}

function rangesOverlap(a: EventItem, b: EventItem) {
  const [aStart, bStart] = [startMs(a), startMs(b)]
  if (Number.isNaN(aStart) || Number.isNaN(bStart)) return false
  return aStart < endMs(b) && bStart < endMs(a)
}

const sameYear = (a: EventItem, b: EventItem) =>
  !!a.startTime &&
  !!b.startTime &&
  new Date(a.startTime).getUTCFullYear() ===
    new Date(b.startTime).getUTCFullYear()

const sameType = (a: EventItem, b: EventItem) =>
  a.eventTypes[0] === b.eventTypes[0]

const hasSeriesName = (title: string, series?: EventSeries) =>
  !!series &&
  [series.name, ...(series.aliases ?? [])].some((name) =>
    startsWithName(title, name)
  )

// Same type too, so a series' side events (e.g. a happy hour) stay separate
const matchesSeries = (
  feed: EventItem,
  curated: EventItem,
  series?: EventSeries
) => sameType(feed, curated) && hasSeriesName(feed.title, series)

// The feed types events it has no tag for as "other"; the series name plus its own site root
// stand in (a root, so side events on shared hosts like Luma stay separate)
const matchesUntypedSeries = (
  feed: EventItem,
  curated: EventItem,
  series?: EventSeries
) =>
  feed.eventTypes[0] === "other" &&
  hasSeriesName(feed.title, series) &&
  [curated.link, series?.link].some(
    (link) => !!link && isSameSiteRoot(feed.link, link)
  )

// The name must end at a word boundary: "Devcon" matches "Devcon IX", not "Devconnect"
function startsWithName(title: string, name: string) {
  const target = [...normalizeTitle(name)]
  if (!target.length) return false
  const chars = [...title.toLowerCase()]
  let matched = 0
  for (let i = 0; i < chars.length; i++) {
    if (!/[\p{L}\p{N}]/u.test(chars[i])) continue
    if (chars[i] !== target[matched]) return false
    matched++
    if (matched === target.length) return !/\p{L}/u.test(chars[i + 1] ?? "")
  }
  return false
}

/**
 * Overlapping dates, plus the same URL or normalized title, or (same type
 * only) a shared site root or series name. A feed event typed "other" also
 * matches on series name plus the series' site.
 */
export function isExactMatch(
  feed: EventItem,
  curated: EventItem,
  series?: EventSeries
) {
  return (
    rangesOverlap(feed, curated) &&
    (isSameUrl(feed.link, curated.link) ||
      isSameTitle(feed.title, curated.title) ||
      (sameType(feed, curated) && isSameSiteRoot(feed.link, curated.link)) ||
      matchesSeries(feed, curated, series) ||
      matchesUntypedSeries(feed, curated, series))
  )
}

// For feed events with stale dates; only used when the pairing is unambiguous
function isLooseMatch(
  feed: EventItem,
  curated: EventItem,
  series?: EventSeries
) {
  return (
    sameYear(feed, curated) &&
    sameType(feed, curated) &&
    (matchesSeries(feed, curated, series) || isSameUrl(feed.link, curated.link))
  )
}

/** Converts a curated edition into the shape the events pages render. */
export function curatedToEventItem(
  event: CuratedEvent,
  series?: EventSeries,
  imageMap: Record<string, string> = {}
): EventItem {
  const isMonth = MONTH_RE.test(event.startDate)
  const country = event.online
    ? undefined
    : (event.country ?? series?.country)?.toUpperCase()
  const type = event.type ?? series?.type ?? "other"
  // Unmirrored images aren't in the next/image allowlist; the feed or a placeholder fills in
  const resolveImage = (url?: string) => (url && imageMap[url]) || ""
  const location = event.online
    ? "Online"
    : [event.city, country && getCountryNameByCode(country, "en")]
        .filter(Boolean)
        .join(", ")

  return {
    title: event.title,
    link: event.link,
    startTime: toTimestamp(isMonth ? `${event.startDate}-01` : event.startDate),
    endTime: toTimestamp(
      isMonth ? lastDayOfMonth(event.endDate) : event.endDate
    ),
    ...(isMonth && { datePrecision: "month" as const }),
    location,
    ...(event.city && { city: event.city }),
    ...(country && { country }),
    isOnline: !!event.online,
    continent: getContinentByCountryCode(country),
    logoImage: resolveImage(event.logoImage || series?.logoImage),
    bannerImage: resolveImage(event.bannerImage),
    tags: event.tags ?? [],
    eventTypes: [type],
    id: slugify(`${event.title}-${event.startDate}`),
    ...(event.highlight !== undefined && { highlight: event.highlight }),
    twitter: event.twitter ?? series?.twitter ?? null,
    farcaster: event.farcaster ?? series?.farcaster ?? null,
    discord: event.discord ?? series?.discord ?? null,
    telegram: event.telegram ?? series?.telegram ?? null,
  }
}

// Feed conferences dated the 1st to the last day of one month are month placeholders
function withPlaceholderMonth(event: EventItem): EventItem {
  if (
    event.datePrecision ||
    !event.endTime ||
    !event.eventTypes.some((t) => t === "conference" || t === "hackathon")
  )
    return event
  const start = event.startTime.slice(0, 10)
  const end = event.endTime.slice(0, 10)
  const isWholeMonth =
    start.endsWith("-01") &&
    start.slice(0, 7) === end.slice(0, 7) &&
    end === lastDayOfMonth(start.slice(0, 7))
  return isWholeMonth ? { ...event, datePrecision: "month" } : event
}

// Curated values win field by field; the feed fills what curated data leaves empty
function overlay(
  feed: EventItem | undefined,
  curated: EventItem,
  edition: CuratedEvent
): EventItem {
  if (!feed) return curated
  const defined = Object.fromEntries(
    Object.entries(curated).filter(
      ([, value]) =>
        value !== undefined &&
        value !== null &&
        value !== "" &&
        !(Array.isArray(value) && value.length === 0)
    )
  )
  const merged = { ...feed, ...defined } as EventItem
  // A country alone is less specific than the feed's "City, Country" when the countries agree
  const feedParts = feed.location.split(/,\s*/)
  if (
    !edition.online &&
    !edition.city &&
    feedParts.length > 1 &&
    getCountryCode(feedParts[feedParts.length - 1]) === curated.country
  ) {
    merged.location = feed.location
    merged.city = feedParts.slice(0, -1).join(", ")
  }
  if (edition.online) merged.continent = null
  // A curated edition with exact dates replaces a feed month placeholder
  if (!curated.datePrecision) delete merged.datePrecision
  return merged
}

/**
 * Combines the Geode feed with the curated editions in src/data/events/.
 * Exact matches (overlapping dates) are paired first; a feed event with stale
 * dates is then paired only when it and the edition match nothing else.
 * Matched feed events are overlaid, or dropped for cancelled and hidden
 * editions; ended events are removed and the result is sorted by start.
 */
export function mergeEvents(
  feed: EventItem[],
  editions: CuratedEvent[],
  seriesList: EventSeries[],
  imageMap: Record<string, string> = {},
  now: Date = new Date()
): EventItem[] {
  const seriesById = new Map(seriesList.map((s) => [s.id, s]))
  // Blobs cached before the fetcher normalized null locations still hold them
  const feedEvents = feed.map((event) =>
    withPlaceholderMonth({ ...event, location: event.location ?? "" })
  )
  // Ended editions stay in the data as history but never claim feed events
  const curated = editions
    .map((edition) => {
      const series = edition.series ? seriesById.get(edition.series) : undefined
      return {
        edition,
        series,
        item: curatedToEventItem(edition, series, imageMap),
      }
    })
    .filter(({ item }) => !isEventOver(item, now))
  const claims = new Map<number, number>()

  curated.forEach(({ item, series }, c) =>
    feedEvents.forEach((event, i) => {
      if (!claims.has(i) && isExactMatch(event, item, series)) claims.set(i, c)
    })
  )

  const claimedEditions = new Set(claims.values())
  const looseCandidates = (i: number) =>
    curated.flatMap(({ item, series }, c) =>
      !claimedEditions.has(c) && isLooseMatch(feedEvents[i], item, series)
        ? [c]
        : []
    )
  curated.forEach(({ item, series }, c) => {
    if (claimedEditions.has(c)) return
    const candidates = feedEvents.flatMap((event, i) =>
      !claims.has(i) && isLooseMatch(event, item, series) ? [i] : []
    )
    if (candidates.length === 1 && looseCandidates(candidates[0]).length === 1)
      claims.set(candidates[0], c)
  })

  const firstClaim = new Map<number, number>()
  claims.forEach((c, i) => {
    if (!firstClaim.has(c)) firstClaim.set(c, i)
  })

  const events: EventItem[] = curated.flatMap(({ edition, item }, c) => {
    if (SUPPRESSED_STATUSES.has(edition.status)) return []
    const match = firstClaim.get(c)
    return [
      overlay(
        match === undefined ? undefined : feedEvents[match],
        item,
        edition
      ),
    ]
  })
  feedEvents.forEach((event, i) => {
    if (!claims.has(i)) events.push(event)
  })

  return events
    .filter((event) => !isEventOver(event, now))
    .sort((a, b) => startMs(a) - startMs(b))
}

/** The event's location in the locale, built from city and country code when both are known. */
export const getEventLocation = (
  event: Pick<EventItem, "location" | "city" | "country">,
  locale: string
) =>
  event.city && event.country
    ? `${event.city}, ${getCountryNameByCode(event.country, locale) ?? event.country}`
    : localizeLocation(event.location, locale)

/** Renders an event's dates, as "March 2027" when only the month is known. */
export const formatEventDate = (
  event: Pick<EventItem, "startTime" | "endTime" | "datePrecision">,
  locale?: string,
  options?: Intl.DateTimeFormatOptions
) =>
  formatDateRange(
    event.startTime,
    event.endTime,
    locale,
    event.datePrecision === "month"
      ? { month: "long", year: "numeric", day: undefined }
      : options
  )

/** Whether an event has the exact date and place a schema.org Event needs. */
export const isSchemaEvent = (event: EventItem) =>
  !!event.startTime &&
  !event.datePrecision &&
  (event.isOnline || !!event.location)

/** A schema.org date: midnight-UTC timestamps are date-only values, so they aren't shifted a day. */
export const toSchemaDate = (timestamp: string) =>
  isDateOnly(timestamp) ? timestamp.slice(0, 10) : timestamp

function eventTypeFor(
  event: EventItem
): "ConferenceEvent" | "Hackathon" | "Event" {
  if (event.eventTypes?.includes("conference")) return "ConferenceEvent"
  if (event.eventTypes?.includes("hackathon")) return "Hackathon"
  return "Event"
}

/** The schema.org node for an event that passes `isSchemaEvent`. */
export function toEventNode(event: EventItem) {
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

/** Adds type labels and the localized location to events for rendering. */
export const mapEventTranslations = (
  events: EventItem[],
  t: ReturnType<typeof useTranslations>,
  locale: string
): EventItem[] =>
  events.map((event) => {
    return {
      ...event,
      eventTypesLabels: event.eventTypes.map((type) =>
        t(`page-events-tag-${type}`)
      ),
      location: event.isOnline
        ? t("page-events-tag-online")
        : getEventLocation(event, locale),
    }
  })
