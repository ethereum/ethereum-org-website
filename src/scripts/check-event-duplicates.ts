/**
 * Fails when src/data/community-events.json is malformed or lists an event
 * that the Geode Labs feed (last good copy in Netlify Blobs) or an earlier
 * manual entry already covers.
 *
 * Usage: pnpm exec tsx src/scripts/check-event-duplicates.ts [path-to-json]
 * The path defaults to the repo file. The check-event-duplicates workflow
 * passes the pull request's copy, read as data and never executed.
 */

import * as fs from "fs"
import * as path from "path"

import type { EventItem, GeodeApiEventItem } from "@/lib/types"

import {
  type EventDuplicate,
  findDuplicateEvents,
  validateManualEvents,
} from "@/lib/utils/events"

import { get, KEYS } from "@/data-layer/storage"

const DEFAULT_FILE = "src/data/community-events.json"

const describe = (event: EventDuplicate["event"]) =>
  `"${event.title}" (${event.startTime.slice(0, 10)}, ${event.link})`

async function main() {
  const file = path.resolve(process.argv[2] ?? DEFAULT_FILE)
  const manual: unknown = JSON.parse(fs.readFileSync(file, "utf-8"))

  const errors = validateManualEvents(manual)
  if (errors.length) {
    errors.forEach((error) =>
      console.log(`::error title=Invalid event::${error}`)
    )
    throw new Error(`${errors.length} invalid event entr(y/ies) in ${file}`)
  }

  const feed = await get<EventItem[]>(KEYS.EVENTS)
  if (!feed?.length) {
    throw new Error(
      "No events feed found in storage; cannot check for duplicates"
    )
  }

  const duplicates = findDuplicateEvents(manual as GeodeApiEventItem[], feed)
  if (duplicates.length) {
    duplicates.forEach(({ event, duplicateOf, source }) => {
      const where =
        source === "feed" ? "the Geode Labs feed" : "an earlier manual entry"
      console.log(
        `::error title=Duplicate event::${describe(event)} duplicates ${describe(duplicateOf)} from ${where}. Remove the manual entry.`
      )
    })
    throw new Error(`${duplicates.length} duplicate event(s) found`)
  }

  console.log(
    `No duplicates: ${(manual as unknown[]).length} manual event(s) checked against ${feed.length} feed event(s).`
  )
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
})
