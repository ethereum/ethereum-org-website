import type { CuratedEvent, EventSeries } from "@/lib/types"

import curatedEditions from "../data/events/editions.json"
import { validateCuratedEvents } from "../data/events/schema"
import curatedSeries from "../data/events/series.json"

/**
 * Validates src/data/events/. With --check-links, also requests every link
 * and evidence URL of upcoming editions and reports the ones that fail.
 *
 * Usage: pnpm events:validate [--check-links]
 */

const series = curatedSeries as EventSeries[]
const editions = curatedEditions as CuratedEvent[]

async function checkLink(url: string): Promise<string | null> {
  try {
    const response = await fetch(url, {
      redirect: "follow",
      signal: AbortSignal.timeout(15_000),
      headers: { "User-Agent": "Mozilla/5.0 (compatible; events-validator)" },
    })
    return response.ok ? null : `${response.status} ${url}`
  } catch (error) {
    return `${error instanceof Error ? error.message : "failed"} ${url}`
  }
}

async function main() {
  const errors = validateCuratedEvents(curatedSeries, curatedEditions)
  errors.forEach((error) => console.error(`error: ${error}`))

  if (process.argv.includes("--check-links") && !errors.length) {
    const today = new Date().toISOString().slice(0, 10)
    const upcoming = editions.filter(
      (e) => (e.endDate ?? e.startDate) >= today.slice(0, e.startDate.length)
    )
    const urls = [
      ...new Set([
        ...series.map((s) => s.link),
        ...upcoming.flatMap((e) => [e.link, ...e.evidence.map((ev) => ev.url)]),
      ]),
    ]
    const failures = (await Promise.all(urls.map(checkLink))).filter(Boolean)
    // Many event sites block automated requests, so dead links warn rather than fail
    failures.forEach((failure) => console.warn(`unreachable: ${failure}`))
    console.log(`Checked ${urls.length} links, ${failures.length} unreachable`)
  }

  console.log(
    `${series.length} series, ${editions.length} editions, ${errors.length} errors`
  )
  if (errors.length) process.exit(1)
}

main()
