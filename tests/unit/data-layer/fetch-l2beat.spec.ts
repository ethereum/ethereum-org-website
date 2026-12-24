import { expect, test } from "@playwright/test"

import { sumL2Breakdown } from "@/lib/utils/l2beat"
import { compileNetworks, type NetworkSources } from "@/lib/utils/networkData"
import { networkMaturity } from "@/lib/utils/networkMaturity"

import type { Rollup } from "@/data/networks/networks"
import { fetchL2beat } from "@/data-layer/fetchers/fetchL2beat"
import { fetchL2beatActivity } from "@/data-layer/fetchers/fetchL2beatActivity"

const RISKS = [
  "Sequencer Failure",
  "State Validation",
  "Data Availability",
  "Exit Window",
  "Proposer Failure",
].map((name) => ({ name, value: "", sentiment: "good", description: "" }))

const project = (id: string, layer: string | undefined, total?: number) => ({
  id,
  slug: `${id}-slug`,
  layer,
  type: "Optimistic Rollup",
  stage: "Stage 2",
  risks: RISKS,
  tvs:
    total === undefined
      ? null
      : { timestamp: 1, breakdown: { total, stablecoin: total / 2 } },
})

const originalFetch = globalThis.fetch

const respondWith = (body: unknown, status = 200) => {
  globalThis.fetch = (async () =>
    new Response(JSON.stringify(body), { status })) as typeof fetch
}

test.afterEach(() => {
  globalThis.fetch = originalFetch
})

test.describe("fetchL2beat", () => {
  test("keys layer 2 and layer 3 projects by id and drops the rest", async () => {
    respondWith([
      project("optimism", "layer2", 100),
      project("degen", "layer3", 10),
      project("some-bridge", undefined, 1000),
    ])
    const { projects } = await fetchL2beat()
    expect(Object.keys(projects)).toEqual(["optimism", "degen"])
    expect(projects.degen.type).toBe("layer3")
  })

  test("L2 totals leave out layer 3 projects", async () => {
    respondWith([
      project("optimism", "layer2", 100),
      project("base", "layer2", 50),
      project("degen", "layer3", 10),
    ])
    const data = await fetchL2beat()
    expect(sumL2Breakdown(data, "total")).toBe(150)
    expect(sumL2Breakdown(data, "stablecoin")).toBe(75)
  })

  test("maturity uses the value secured of a Stage 2 project", async () => {
    respondWith([
      project("large", "layer2", 2e9),
      project("small", "layer2", 5e8),
      project("unknown", "layer2"),
    ])
    const { projects } = await fetchL2beat()
    expect(networkMaturity(projects.large)).toBe("robust")
    expect(networkMaturity(projects.small)).toBe("maturing")
    expect(networkMaturity(projects.unknown)).toBe("maturing")
  })

  test("a listed network without a value or a project still compiles", async () => {
    respondWith([
      project("optimism", "layer2", 100),
      project("no-value", "layer2"),
    ])
    const sources = {
      l2beat: await fetchL2beat(),
      growThePie: { dailyTxCosts: {}, activeAddresses: {} },
      blockspace: null,
      master: null,
      ethereumMarketcap: 0,
    } as unknown as NetworkSources
    const rollups = ["optimism", "no-value", "delisted"].map((l2beatID) => ({
      l2beatID,
      growthepieID: l2beatID,
    })) as Rollup[]
    expect(compileNetworks(rollups, sources, []).map(({ tvl }) => tvl)).toEqual(
      [100, 0, 0]
    )
  })

  test("throws on an error status or an empty list", async () => {
    respondWith({ error: "gone" }, 410)
    await expect(fetchL2beat()).rejects.toThrow("410")
    respondWith([])
    await expect(fetchL2beat()).rejects.toThrow("no layer 2 projects")
  })
})

test.describe("fetchL2beatActivity", () => {
  const points = (counts: number[]) =>
    counts.map((uopsCount, i) => ({ timestamp: i, txCount: 1, uopsCount }))

  test("averages the 30 days before the last one", async () => {
    respondWith(points([9999, ...Array(30).fill(200), 5]))
    const result = await fetchL2beatActivity()
    expect(result).toMatchObject({ value: 200 })
  })

  test("throws on an error status, no data or a renamed field", async () => {
    respondWith({ error: "gone" }, 410)
    await expect(fetchL2beatActivity()).rejects.toThrow("410")
    respondWith([])
    await expect(fetchL2beatActivity()).rejects.toThrow("no uopsCount")
    respondWith([{ timestamp: 1 }, { timestamp: 2 }, { timestamp: 3 }])
    await expect(fetchL2beatActivity()).rejects.toThrow("no uopsCount")
  })
})
