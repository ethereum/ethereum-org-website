import type { GrowThePieMasterData } from "@/lib/types"

import { fetchRetry } from "./fetchRetry"

interface Chain {
  url_key: string
  launch_date: string
}

type GrowThePieMasterResponse = {
  chains: Record<string, Chain>
}

/**
 * Fetch GrowThePie master data containing chain launch dates.
 * Returns launch dates for all chains indexed by their URL key.
 */
export async function fetchGrowThePieMaster(): Promise<GrowThePieMasterData> {
  const url = "https://api.growthepie.com/v1/master.json"

  console.log("Starting GrowThePie master data fetch")

  const response = await fetchRetry(url)

  if (!response.ok) {
    const status = response.status
    console.warn("GrowThePie master fetch non-OK", { status, url })
    throw new Error(
      `GrowThePie Master API responded with ${status}: ${response.statusText}`
    )
  }

  const data = (await response.json()) as GrowThePieMasterResponse

  const launchDates = Object.fromEntries(
    Object.values(data.chains).map((chain) => [
      chain.url_key,
      chain.launch_date,
    ])
  )

  console.log("Successfully fetched GrowThePie master data", {
    chainsCount: Object.keys(launchDates).length,
  })

  return { launchDates }
}
