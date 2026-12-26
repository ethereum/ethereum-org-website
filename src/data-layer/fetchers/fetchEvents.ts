import type { EventItem, GeodeApiEventItem } from "@/lib/types"

import { getEventTypes, isEventOver } from "@/lib/utils/event-types"
import {
  isOnlineLocation,
  parseLocationToContinent,
} from "@/lib/utils/geography"
import { slugify } from "@/lib/utils/url"

import { uploadToS3 } from "../s3"
import { get } from "../storage"

import { fetchRetry } from "./fetchRetry"

export const FETCH_EVENTS_TASK_ID = "fetch-events"

function transformEvent(event: GeodeApiEventItem): EventItem {
  return {
    ...event,
    // The feed sends null for a missing image or location; "" is the sentinel
    // the UI and the S3 upload path below already expect.
    logoImage: event.logoImage ?? "",
    bannerImage: event.bannerImage ?? "",
    location: event.location ?? "",
    id: slugify(event.title),
    eventTypes: getEventTypes(event.tags),
    isOnline: isOnlineLocation(event.location ?? ""),
    continent: parseLocationToContinent(event.location),
  }
}

/**
 * Fetch events data from Geode Labs Supabase API.
 * Returns future events sorted by start time.
 */
export async function fetchEvents(): Promise<EventItem[]> {
  const url =
    "https://pvvrtckedmrkyzfxubkk.supabase.co/rest/v1/v_events_ethereum"
  const key = process.env.SUPABASE_EVENTS_KEY

  if (!key) {
    console.error("SUPABASE_EVENTS_KEY not set")
    throw new Error("SUPABASE_EVENTS_KEY not set")
  }

  console.log("Starting events data fetch from Geode Labs API")

  try {
    const response = await fetchRetry(`${url}?select=*`, {
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
      },
    })

    if (!response.ok) {
      console.error(
        "Failed to fetch events:",
        response.status,
        response.statusText
      )
      throw new Error(
        `Failed to fetch events: ${response.status} ${response.statusText}`
      )
    }

    const data: GeodeApiEventItem[] = await response.json()

    const events = data
      .map(transformEvent)
      .filter((event) => !isEventOver(event))
      .sort(
        (a, b) =>
          new Date(a.startTime).getTime() - new Date(b.startTime).getTime()
      )

    console.log(`Successfully fetched ${events.length} upcoming events`)

    return uploadEventImages(events)
  } catch (error) {
    console.error("Error fetching events:", error)
    throw error
  }
}

// Not the id: it is blank for non-Latin titles, and recurring events share it
const getStoredKey = (event: EventItem) =>
  [event.title, event.startTime, event.link].join("|")

async function uploadEventImages(events: EventItem[]): Promise<EventItem[]> {
  const previous = (await get<EventItem[]>(FETCH_EVENTS_TASK_ID)) ?? []
  const previousByKey = new Map(
    previous.map((event) => [getStoredKey(event), event])
  )

  return Promise.all(
    events.map(async (event) => {
      // Keep the stored image when the upload fails
      const stored = previousByKey.get(getStoredKey(event))
      const logoImage = event.logoImage
        ? ((await uploadToS3(event.logoImage, "events/logos")) ??
          stored?.logoImage ??
          "")
        : event.logoImage
      const bannerImage = event.bannerImage
        ? ((await uploadToS3(event.bannerImage, "events/banners")) ??
          stored?.bannerImage ??
          "")
        : event.bannerImage

      return { ...event, logoImage, bannerImage }
    })
  )
}
