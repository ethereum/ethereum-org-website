import { cache } from "react"

import type { CuratedEvent, EventSeries } from "@/lib/types"

import { mergeEvents } from "@/lib/utils/events"

import curatedEditions from "@/data/events/editions.json"
import curatedSeries from "@/data/events/series.json"

import { getEventsData, getMeetupImages } from "@/lib/data"

/** The ETHStars feed merged with the curated events in src/data/events/. */
// Merged outside the day-long feed cache so curated edits go live on deploy
export const getEvents = cache(async () =>
  mergeEvents(
    (await getEventsData()) ?? [],
    curatedEditions as CuratedEvent[],
    curatedSeries as EventSeries[],
    (await getMeetupImages()) ?? {}
  )
)
