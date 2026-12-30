import type { EventItem, EventType } from "@/lib/types"

// Dependency-free: the Trigger.dev fetcher imports this file

const DAY_MS = 86_400_000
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

export const startMs = (e: Pick<EventItem, "startTime">) =>
  new Date(e.startTime).getTime()

export const isDateOnly = (timestamp: string) => MIDNIGHT_UTC_RE.test(timestamp)

// A date-only end (UTC midnight) runs through that whole day
export const endMs = (e: Pick<EventItem, "startTime" | "endTime">) => {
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
