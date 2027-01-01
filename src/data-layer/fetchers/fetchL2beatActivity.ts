import type { MetricReturnData } from "@/lib/types"

import { fetchRetry } from "./fetchRetry"

const DAYS = 30

type ActivityPoint = { timestamp: number; txCount: number; uopsCount: number }

/**
 * Average daily user operations across L2s over the last 30 days.
 * ETHBEAT's chart points are daily counts, not per-second rates.
 *
 * @see https://api.ethbeat.org/docs
 */
export async function fetchL2beatActivity(): Promise<MetricReturnData> {
  const url = "https://api.ethbeat.org/v1/activity?range=30d"

  const response = await fetchRetry(url)

  if (!response.ok) {
    console.warn("ETHBEAT activity fetch non-OK", { status: response.status })
    throw new Error(`ETHBEAT activity API responded with ${response.status}`)
  }

  const points: ActivityPoint[] = await response.json()
  // The last day can be partial while some projects are still syncing
  const days = points.slice(-DAYS - 1, -1)

  if (
    days.length < DAYS ||
    !days.every(({ uopsCount }) => Number.isFinite(uopsCount))
  ) {
    throw new Error(
      `ETHBEAT activity response lacks ${DAYS} full days of uopsCount data`
    )
  }

  const value = days.reduce((sum, { uopsCount }) => sum + uopsCount, 0) / DAYS

  if (!value) {
    throw new Error("ETHBEAT activity response has only zero uopsCount values")
  }

  return { value, timestamp: Date.now() }
}
