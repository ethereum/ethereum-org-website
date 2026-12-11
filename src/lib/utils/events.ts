import countries from "i18n-iso-countries"
import type { useTranslations } from "next-intl"
import { z } from "zod"

import type {
  CuratedEvent,
  EventItem,
  EventSeries,
  EventType,
} from "@/lib/types"

import {
  getContinentByCountryCode,
  getCountryCode,
  getCountryNameByCode,
  localizeLocation,
} from "./geography"
import { slugify } from "./url"

const DAY_MS = 86_400_000
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/
const MONTH_RE = /^\d{4}-\d{2}$/
const KEBAB_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/
const MIDNIGHT_UTC = "T00:00:00+00:00"
const MIDNIGHT_UTC_RE = /T00:00:00(\.000)?(Z|\+00:00)$/

export const EVENT_TYPES = [
  "conference",
  "hackathon",
  "meetup",
  "popup",
  "group",
  "other",
] as const satisfies readonly EventType[]

// Priority order for eventTypes
export const EVENT_TYPE_PRIORITY: EventType[] = [
  "conference",
  "hackathon",
  "meetup",
  "popup",
  "group",
]

// Map feed tags to EventType values
export const TAG_TO_TYPE: Record<string, EventType> = {
  conference: "conference",
  hackathon: "hackathon",
  meetup: "meetup",
  "popup village/city": "popup",
  group: "group",
}

export function getEventTypes(tags: string[]): EventType[] {
  const lowerTags = tags.map((t) => t.toLowerCase())
  const types = EVENT_TYPE_PRIORITY.filter((type) =>
    lowerTags.some((tag) => TAG_TO_TYPE[tag] === type)
  )
  return types.length > 0 ? types : ["other"]
}

const SUPPRESSED_STATUSES = new Set<CuratedEvent["status"]>([
  "cancelled",
  "hidden",
])

const toTimestamp = (date: string) => `${date}${MIDNIGHT_UTC}`

const lastDayOfMonth = (month: string) => {
  const [year, m] = month.split("-").map(Number)
  return new Date(Date.UTC(year, m, 0)).toISOString().slice(0, 10)
}

const isValidDay = (date: string) => {
  if (!DAY_RE.test(date)) return false
  const parsed = new Date(`${date}T00:00:00Z`)
  return (
    !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(date)
  )
}

const isValidMonth = (month: string) =>
  MONTH_RE.test(month) && isValidDay(`${month}-01`)

const startMs = (e: Pick<EventItem, "startTime">) =>
  new Date(e.startTime).getTime()

const isDateOnly = (timestamp: string) => MIDNIGHT_UTC_RE.test(timestamp)

// A date-only end (UTC midnight) runs through that whole day
const endMs = (e: Pick<EventItem, "startTime" | "endTime">) => {
  const end = e.endTime || e.startTime
  return new Date(end).getTime() + (isDateOnly(end) ? DAY_MS : 0)
}

/** Whether an event is over, or has dates that can't be rendered; the one expiry rule for every events list. */
export const isEventOver = (
  event: Pick<EventItem, "startTime" | "endTime">,
  now: Date = new Date()
) => {
  const end = endMs(event)
  if (Number.isNaN(startMs(event)) || Number.isNaN(end)) return true
  return end <= now.getTime()
}

const normalizeTitle = (title: string) =>
  title.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")

const isSameTitle = (a: string, b: string) => {
  const title = normalizeTitle(a)
  return !!title && title === normalizeTitle(b)
}

function parseUrl(link: string) {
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

// Same type too, so a series' side events (e.g. a happy hour) stay separate
function matchesSeries(
  feed: EventItem,
  curated: EventItem,
  series?: EventSeries
) {
  if (!series || !sameType(feed, curated)) return false
  return [series.name, ...(series.aliases ?? [])].some((name) =>
    startsWithName(feed.title, name)
  )
}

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
 * only) a shared site root or series name.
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
      matchesSeries(feed, curated, series))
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

/** Whether an event has the exact date and place a schema.org Event needs. */
export const isSchemaEvent = (event: EventItem) =>
  !!event.startTime &&
  !event.datePrecision &&
  (event.isOnline || !!event.location)

/** A schema.org date: midnight-UTC timestamps are date-only values, so they aren't shifted a day. */
export const toSchemaDate = (timestamp: string) =>
  isDateOnly(timestamp) ? timestamp.slice(0, 10) : timestamp

/** Adds type labels and the localized location to events for rendering. */
export const mapEventTranslations = (
  events: EventItem[],
  t: ReturnType<typeof useTranslations>,
  locale: string
): EventItem[] =>
  events.map((event) => {
    const eventTypes: EventType[] = event.eventTypes?.length
      ? event.eventTypes
      : getEventTypes(event.tags ?? [])
    return {
      ...event,
      eventTypes,
      eventTypesLabels: eventTypes.map((type) => t(`page-events-tag-${type}`)),
      location: event.isOnline
        ? t("page-events-tag-online")
        : getEventLocation(event, locale),
    }
  })

const isHttpsUrl = (value: string) =>
  /^https:\/\//.test(value) && parseUrl(value) !== null

const https = z.string().refine(isHttpsUrl, "must be an https URL")
const text = z.string().trim().min(1)
const countryCode = z
  .string()
  .refine(
    (code) => code === code.toUpperCase() && countries.isValid(code),
    "must be an ISO 3166-1 alpha-2 code"
  )
  .refine(
    (code) => !!getContinentByCountryCode(code),
    "has no continent; add the country to CONTINENT_COUNTRIES in src/lib/utils/geography.ts"
  )
const eventDate = z
  .string()
  .refine(
    (date) => isValidDay(date) || isValidMonth(date),
    "must be YYYY-MM-DD or YYYY-MM"
  )
const socials = {
  twitter: https.optional(),
  farcaster: https.optional(),
  discord: https.optional(),
  telegram: https.optional(),
}

const seriesSchema = z.strictObject({
  id: z.string().regex(KEBAB_RE, "must be kebab-case"),
  name: text,
  link: https,
  type: z.enum(EVENT_TYPES),
  country: countryCode.optional(),
  aliases: z
    .array(
      z
        .string()
        .refine(
          (alias) => normalizeTitle(alias).length >= 4,
          "is too short to match safely"
        )
    )
    .optional(),
  logoImage: https.optional(),
  ...socials,
})

const editionSchema = z.strictObject({
  series: z.string().optional(),
  title: text,
  link: https,
  startDate: eventDate,
  endDate: eventDate,
  city: text.optional(),
  country: countryCode.optional(),
  online: z.boolean().optional(),
  type: z.enum(EVENT_TYPES).optional(),
  tags: z.array(text).optional(),
  highlight: z.boolean().optional(),
  status: z.enum(["scheduled", "cancelled", "hidden"]).optional(),
  logoImage: https.optional(),
  bannerImage: https.optional(),
  ...socials,
  evidence: z.array(
    z.strictObject({
      url: https,
      quote: text,
      checked: z.string().refine(isValidDay, "must be YYYY-MM-DD"),
    })
  ),
})

const schemaErrors = (label: string, error: z.ZodError) =>
  error.issues.map(
    (issue) => `${label}: ${issue.path.join(".") || "entry"} ${issue.message}`
  )

/** Schema and consistency errors in the curated events data; empty when valid. */
export function validateCuratedEvents(
  seriesList: unknown,
  editions: unknown,
  today: string = new Date().toISOString().slice(0, 10)
): string[] {
  if (!Array.isArray(seriesList) || !Array.isArray(editions))
    return ["series.json and editions.json must each contain an array"]
  const errors: string[] = []
  const seriesById = new Map<string, EventSeries>()

  seriesList.forEach((entry, i) => {
    const parsed = seriesSchema.safeParse(entry)
    const label = `series[${i}]`
    if (!parsed.success)
      return errors.push(...schemaErrors(label, parsed.error))
    const series: EventSeries = parsed.data
    if (seriesById.has(series.id))
      errors.push(`${label}: duplicate id "${series.id}"`)
    seriesById.set(series.id, series)
  })

  const valid: { index: number; edition: CuratedEvent; item: EventItem }[] = []
  editions.forEach((entry, i) => {
    const parsed = editionSchema.safeParse(entry)
    const label = `editions[${i}]`
    if (!parsed.success)
      return errors.push(...schemaErrors(label, parsed.error))
    const edition: CuratedEvent = parsed.data
    const labelled = `${label} (${edition.title})`
    const series = edition.series ? seriesById.get(edition.series) : undefined
    const status = edition.status ?? "scheduled"
    const before = errors.length

    if (edition.series && !series)
      errors.push(`${labelled}: unknown series "${edition.series}"`)
    if (edition.startDate.length !== edition.endDate.length)
      errors.push(`${labelled}: startDate and endDate need the same precision`)
    else if (edition.endDate < edition.startDate)
      errors.push(`${labelled}: endDate is before startDate`)
    if (!edition.type && !series)
      errors.push(`${labelled}: type is required without a series`)
    if (edition.online && (edition.city || edition.country))
      errors.push(`${labelled}: online editions take no city or country`)
    if (
      status === "scheduled" &&
      !edition.online &&
      !edition.country &&
      !series?.country
    )
      errors.push(`${labelled}: country is required unless online`)
    if (status !== "hidden" && !edition.evidence.length)
      errors.push(`${labelled}: at least one evidence entry is required`)
    edition.evidence.forEach((evidence, j) => {
      if (evidence.checked > today)
        errors.push(`${labelled}: evidence[${j}].checked is in the future`)
    })

    if (errors.length === before)
      valid.push({
        index: i,
        edition,
        item: curatedToEventItem(edition, series),
      })
  })

  const seriesOf = (edition: CuratedEvent) =>
    edition.series ? seriesById.get(edition.series) : undefined
  valid.forEach((a, i) =>
    valid.slice(i + 1).forEach((b) => {
      if (
        isExactMatch(b.item, a.item, seriesOf(a.edition)) ||
        isExactMatch(a.item, b.item, seriesOf(b.edition))
      )
        errors.push(
          `editions[${a.index}] and editions[${b.index}] describe the same event ("${a.item.title}")`
        )
    })
  )

  return errors
}
