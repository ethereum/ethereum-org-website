import type { EventItem, EventType, GeodeApiEventItem } from "@/lib/types"

import {
  isOnlineLocation,
  parseLocationToContinent,
} from "@/lib/utils/geography"
import { slugify } from "@/lib/utils/url"

// Priority order for eventTypes
export const EVENT_TYPE_PRIORITY: EventType[] = [
  "conference",
  "hackathon",
  "meetup",
  "popup",
  "group",
]

// Map API tags to EventType values
export const TAG_TO_TYPE: Record<string, EventType> = {
  conference: "conference",
  hackathon: "hackathon",
  meetup: "meetup",
  "popup village/city": "popup",
  group: "group",
}

export function getEventTypes(tags: string[]): EventType[] {
  const lowerTags = tags.map((t) => t.toLowerCase())
  const types: EventType[] = []

  for (const type of EVENT_TYPE_PRIORITY) {
    const hasType = lowerTags.some((tag) => TAG_TO_TYPE[tag] === type)
    if (hasType) {
      types.push(type)
    }
  }

  return types.length > 0 ? types : ["other"]
}

export function transformEvent(event: GeodeApiEventItem): EventItem {
  return {
    ...event,
    // The feed sends null for a missing image; "" is the sentinel the UI and
    // the S3 upload path already expect.
    logoImage: event.logoImage ?? "",
    bannerImage: event.bannerImage ?? "",
    id: slugify(event.title),
    eventTypes: getEventTypes(event.tags),
    isOnline: isOnlineLocation(event.location),
    continent: parseLocationToContinent(event.location),
  }
}

const eventEnd = (event: Pick<EventItem, "startTime" | "endTime">) =>
  new Date(event.endTime || event.startTime)

export const isUpcomingEvent = (
  event: Pick<EventItem, "startTime" | "endTime">,
  now = new Date()
) => eventEnd(event) >= now

export const sortEventsByStart = <T extends Pick<EventItem, "startTime">>(
  events: T[]
) =>
  [...events].sort(
    (a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime()
  )

// ---------------------------------------------------------------------------
// Duplicate detection
// ---------------------------------------------------------------------------

type DedupeFields = Pick<
  GeodeApiEventItem,
  "title" | "link" | "startTime" | "endTime"
>

const DAY_MS = 24 * 60 * 60 * 1000

const ROMAN_NUMERAL = /^x{0,2}(ix|iv|v?i{0,3})$/
const IGNORED_TITLE_TOKENS = new Set(["the", "and", "of", "by", "edition"])

function normalizeLink(link: string): string {
  try {
    const url = new URL(link)
    const host = url.hostname.toLowerCase().replace(/^www\./, "")
    const path = url.pathname.replace(/\/+$/, "").toLowerCase()
    return `${host}${path}`
  } catch {
    return link.trim().toLowerCase()
  }
}

// Edition markers ("2027", "IX", "9", "10th") differ between sources for the
// same event, so they are dropped before comparing titles.
export function titleTokens(title: string): Set<string> {
  return new Set(
    title
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .split(/[^a-z0-9]+/)
      .filter(
        (token) =>
          token &&
          !IGNORED_TITLE_TOKENS.has(token) &&
          !/^\d+(st|nd|rd|th)?$/.test(token) &&
          !ROMAN_NUMERAL.test(token)
      )
  )
}

function titlesMatch(a: string, b: string): boolean {
  const ta = titleTokens(a)
  const tb = titleTokens(b)
  if (!ta.size || !tb.size) return false

  const shared = [...ta].filter((token) => tb.has(token)).length
  // A one-word title must match exactly, else "Devcon" would match "Devcon Hackathon".
  if (ta.size === 1 || tb.size === 1)
    return shared === ta.size && shared === tb.size
  // At least half the distinct words shared, but not a side event such as "ZK Day at Devcon".
  return shared / (ta.size + tb.size - shared) >= 0.5
}

// One day of slack absorbs timezone offsets between sources.
function datesOverlap(a: DedupeFields, b: DedupeFields): boolean {
  const aStart = new Date(a.startTime).getTime()
  const bStart = new Date(b.startTime).getTime()
  const aEnd = eventEnd(a).getTime()
  const bEnd = eventEnd(b).getTime()
  return aStart <= bEnd + DAY_MS && bStart <= aEnd + DAY_MS
}

/**
 * Two entries describe the same event when their dates overlap and either
 * they point at the same page or their titles match. Dates are required
 * because recurring meetups reuse one link and one name.
 */
export function isDuplicateEvent(a: DedupeFields, b: DedupeFields): boolean {
  if (!datesOverlap(a, b)) return false
  return (
    normalizeLink(a.link) === normalizeLink(b.link) ||
    titlesMatch(a.title, b.title)
  )
}

export type EventDuplicate = {
  event: DedupeFields
  duplicateOf: DedupeFields
  source: "feed" | "manual"
}

/**
 * Lists every manual event that duplicates a feed event or an earlier manual
 * event. Used by the CI duplicate check; an empty list means no duplicates.
 */
export function findDuplicateEvents(
  manual: DedupeFields[],
  feed: DedupeFields[]
): EventDuplicate[] {
  const duplicates: EventDuplicate[] = []

  manual.forEach((event, index) => {
    const feedMatch = feed.find((other) => isDuplicateEvent(event, other))
    if (feedMatch) {
      duplicates.push({ event, duplicateOf: feedMatch, source: "feed" })
      return
    }
    const manualMatch = manual
      .slice(0, index)
      .find((other) => isDuplicateEvent(event, other))
    if (manualMatch) {
      duplicates.push({ event, duplicateOf: manualMatch, source: "manual" })
    }
  })

  return duplicates
}

/**
 * Combines the fetched feed with the hand-maintained events in
 * `src/data/community-events.json`. A manual entry wins over a feed entry for
 * the same event, so a curated listing is never shown twice once the feed
 * catches up.
 */
export function mergeManualEvents(
  feed: EventItem[] | null,
  manual: GeodeApiEventItem[],
  now = new Date()
): EventItem[] {
  const manualEvents = manual
    .map(transformEvent)
    .filter((event) => isUpcomingEvent(event, now))

  const feedEvents = (feed ?? []).filter(
    (event) => !manualEvents.some((m) => isDuplicateEvent(event, m))
  )

  return sortEventsByStart([...feedEvents, ...manualEvents])
}

// ---------------------------------------------------------------------------
// Manual entry validation
// ---------------------------------------------------------------------------

const isString = (value: unknown): value is string => typeof value === "string"
const isValidDate = (value: unknown) =>
  isString(value) && !Number.isNaN(Date.parse(value))
const isHttpsUrl = (value: unknown) => {
  if (!isString(value)) return false
  try {
    return new URL(value).protocol === "https:"
  } catch {
    return false
  }
}
// Remote images would need a next.config remotePatterns entry, so only local files are allowed.
const isImage = (value: unknown) =>
  value === null ||
  value === "" ||
  (isString(value) && value.startsWith("/images/events/"))

/** Returns one message per problem; an empty list means the entry is valid. */
export function validateManualEvent(entry: unknown, index: number): string[] {
  const label = `Entry ${index}`
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
    return [`${label}: must be an object`]
  }
  const event = entry as Record<string, unknown>
  const name = isString(event.title) ? `"${event.title}"` : label
  const errors: string[] = []

  if (!isString(event.title) || !event.title.trim())
    errors.push(`${label}: "title" is required`)
  if (!isValidDate(event.startTime))
    errors.push(`${name}: "startTime" must be an ISO date`)
  if (event.endTime != null && !isValidDate(event.endTime))
    errors.push(`${name}: "endTime" must be an ISO date or null`)
  if (
    isValidDate(event.startTime) &&
    isValidDate(event.endTime) &&
    Date.parse(event.endTime as string) < Date.parse(event.startTime as string)
  )
    errors.push(`${name}: "endTime" is before "startTime"`)
  if (!isString(event.location) || !event.location.trim())
    errors.push(`${name}: "location" is required`)
  if (!isHttpsUrl(event.link))
    errors.push(`${name}: "link" must be an https URL`)
  if (
    !Array.isArray(event.tags) ||
    !event.tags.length ||
    !event.tags.every(isString)
  )
    errors.push(`${name}: "tags" must be a non-empty list of strings`)
  if (!isImage(event.logoImage))
    errors.push(`${name}: "logoImage" must be a /images/events/ path or null`)
  if (!isImage(event.bannerImage))
    errors.push(`${name}: "bannerImage" must be a /images/events/ path or null`)

  return errors
}

export function validateManualEvents(data: unknown): string[] {
  if (!Array.isArray(data)) return ["The file must contain a JSON array"]
  return data.flatMap((entry, index) => validateManualEvent(entry, index))
}
