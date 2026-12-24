import type { L2beatData } from "@/lib/types"

import { fetchRetry } from "./fetchRetry"

export const FETCH_L2BEAT_TASK_ID = "fetch-l2beat"

type EthbeatProject = {
  id: string
  layer?: "layer2" | "layer3" | null
  stage: string
  risks: { name: string; sentiment: string }[]
  tvs: { breakdown: { total: number; stablecoin: number } } | null
}

/**
 * Fetch active layer 2 and layer 3 projects from ETHBEAT, keyed by project id.
 *
 * @see https://api.ethbeat.org/docs
 */
export async function fetchL2beat(): Promise<L2beatData> {
  const url = "https://api.ethbeat.org/v1/projects?isArchived=false"

  console.log("Starting ETHBEAT data fetch")

  const response = await fetchRetry(url)

  if (!response.ok) {
    const status = response.status
    console.warn("ETHBEAT fetch non-OK", { status, url })
    throw new Error(
      `ETHBEAT API responded with ${status}: ${response.statusText}`
    )
  }

  const data: EthbeatProject[] = await response.json()

  const projects: L2beatData["projects"] = {}
  for (const { id, layer, stage, risks, tvs } of data) {
    // The endpoint also lists bridges and other projects, which have no layer
    if (!layer) continue
    projects[id] = {
      stage,
      type: layer,
      // null means ETHBEAT has no value for the project
      tvs: {
        breakdown: {
          total: tvs?.breakdown.total ?? 0,
          stablecoin: tvs?.breakdown.stablecoin ?? 0,
        },
      },
      risks: risks.map(({ name, sentiment }) => ({ name, sentiment })),
    }
  }

  const projectsCount = Object.keys(projects).length
  if (!projectsCount) {
    throw new Error("ETHBEAT API returned no layer 2 projects")
  }

  console.log("Successfully fetched ETHBEAT data", { projectsCount })

  return { projects }
}
