import { readFileSync } from "fs"

import { expect, test } from "@playwright/test"

import { sumL2Breakdown } from "@/lib/utils/l2beat"
import { compileNetworks, type NetworkSources } from "@/lib/utils/networkData"
import { networkMaturity } from "@/lib/utils/networkMaturity"

import {
  LAYER2_GROWTHEPIE_IDS,
  LAYER2_L2BEAT_IDS,
} from "@/data/networks/growthepieIds"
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

const LISTED = LAYER2_L2BEAT_IDS.map((id) => project(id, "layer2", 10))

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
      ...LISTED,
      project("degen", "layer3", 10),
      project("some-bridge", undefined, 1000),
    ])
    const { projects } = await fetchL2beat()
    expect(Object.keys(projects)).toEqual([...LAYER2_L2BEAT_IDS, "degen"])
    expect(projects.degen.type).toBe("layer3")
  })

  test("L2 totals leave out layer 3 projects", async () => {
    respondWith([
      ...LISTED,
      project("other", "layer2", 50),
      project("degen", "layer3", 1000),
    ])
    const data = await fetchL2beat()
    const total = LISTED.length * 10 + 50
    expect(sumL2Breakdown(data, "total")).toBe(total)
    expect(sumL2Breakdown(data, "stablecoin")).toBe(total / 2)
  })

  test("maturity uses the value secured of a Stage 2 project", async () => {
    respondWith([
      ...LISTED,
      project("large", "layer2", 2e9),
      project("small", "layer2", 5e8),
      project("unknown", "layer2"),
    ])
    const { projects } = await fetchL2beat()
    expect(networkMaturity(projects.large)).toBe("robust")
    expect(networkMaturity(projects.small)).toBe("maturing")
    expect(networkMaturity(projects.unknown)).toBe("maturing")
  })

  test("a network missing from the stored data still compiles", async () => {
    respondWith(LISTED)
    const sources = {
      l2beat: await fetchL2beat(),
      growThePie: { dailyTxCosts: {}, activeAddresses: {} },
      blockspace: null,
      master: null,
      ethereumMarketcap: 0,
    } as unknown as NetworkSources
    const rollups = ["optimism", "delisted"].map((l2beatID) => ({
      l2beatID,
      growthepieID: l2beatID,
    })) as Rollup[]
    const tvls = compileNetworks(rollups, sources, []).map(({ tvl }) => tvl)
    expect(tvls).toEqual([10, 0])
  })

  test("throws on an error status", async () => {
    respondWith({ error: "gone" }, 410)
    await expect(fetchL2beat()).rejects.toThrow("410")
  })

  test("throws when a listed network is missing or has no value", async () => {
    const rest = LISTED.filter(({ id }) => id !== "starknet")
    respondWith(rest)
    await expect(fetchL2beat()).rejects.toThrow("no data for: starknet")
    respondWith([...rest, project("starknet", "layer2")])
    await expect(fetchL2beat()).rejects.toThrow("no data for: starknet")
  })

  test("throws when a listed network has an incomplete breakdown", async () => {
    const rest = LISTED.filter(({ id }) => id !== "starknet")
    const starknet = project("starknet", "layer2", 10)
    for (const breakdown of [
      undefined,
      {},
      { stablecoin: 5 },
      { total: "10", stablecoin: 5 },
      { total: 10 },
    ]) {
      respondWith([...rest, { ...starknet, tvs: { breakdown } }])
      await expect(fetchL2beat()).rejects.toThrow("no data for: starknet")
    }
  })

  // Read as text: networks.ts imports logo images, which don't resolve in Node
  test("the fetcher id lists match networks.ts", () => {
    const source = readFileSync("src/data/networks/networks.ts", "utf-8")
    const idsOf = (field: string) =>
      [...source.matchAll(new RegExp(`^ {4}${field}: "([^"]+)",$`, "gm"))]
        .map(([, id]) => id)
        .sort()
    expect(idsOf("l2beatID")).toEqual([...LAYER2_L2BEAT_IDS].sort())
    expect(idsOf("growthepieID")).toEqual([...LAYER2_GROWTHEPIE_IDS].sort())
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

  test("throws on an error status", async () => {
    respondWith({ error: "gone" }, 410)
    await expect(fetchL2beatActivity()).rejects.toThrow("410")
  })

  test("throws on a truncated response", async () => {
    for (const length of [0, 2, 30]) {
      respondWith(points(Array(length).fill(200)))
      await expect(fetchL2beatActivity()).rejects.toThrow("lacks 30 full days")
    }
  })

  test("throws when a daily count is missing or not a number", async () => {
    for (const uopsCount of [undefined, null, "200"]) {
      const response: unknown[] = points(Array(31).fill(200))
      response[10] = { timestamp: 10, txCount: 1, uopsCount }
      respondWith(response)
      await expect(fetchL2beatActivity()).rejects.toThrow("lacks 30 full days")
    }
  })

  test("throws when every daily count is zero", async () => {
    respondWith(points(Array(31).fill(0)))
    await expect(fetchL2beatActivity()).rejects.toThrow("only zero")
  })
})
