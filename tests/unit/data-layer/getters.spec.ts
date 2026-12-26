import { expect, test } from "@playwright/test"

import * as dataLayer from "@/data-layer"
import { get, KEYS } from "@/data-layer/storage"

test.describe("Data-Layer Getters", () => {
  for (const key of Object.values(KEYS)) {
    test(`${key} has mock data`, async () => {
      expect(await get(key)).not.toBeNull()
    })
  }

  for (const getter of [
    "getEthPrice",
    "getEthereumMarketcapData",
    "getEthereumStablecoinsMcapData",
    "getTotalValueLockedData",
    "getStakedPercentageData",
    "getTotalEthStakedData",
  ] as const) {
    test(`${getter} returns a positive value with its timestamp`, async () => {
      const result = await dataLayer[getter]()
      expect(result).toMatchObject({
        value: expect.any(Number),
        timestamp: expect.any(Number),
      })
      expect((result as { value: number }).value).toBeGreaterThan(0)
    })
  }

  test("getL2beatData returns projects with tvs and risks", async () => {
    const result = await dataLayer.getL2beatData()
    const [firstProject] = Object.values(result!.projects)
    expect(firstProject).toHaveProperty("stage")
    expect(firstProject.tvs.breakdown.total).toEqual(expect.any(Number))
    expect(Array.isArray(firstProject.risks)).toBe(true)
  })

  test("getGrowThePieData returns metrics and per-chain records", async () => {
    const result = await dataLayer.getGrowThePieData()
    expect(result).toMatchObject({
      txCount: { value: expect.any(Number) },
      txCostsMedianUsd: { value: expect.any(Number) },
      dailyTxCosts: { ethereum: expect.any(Number) },
      activeAddresses: { ethereum: expect.any(Number) },
    })
  })

  test("getStablecoinsData returns coins with a market cap", async () => {
    const result = await dataLayer.getStablecoinsData()
    expect(result![0]).toMatchObject({
      id: expect.any(String),
      name: expect.any(String),
      image: expect.any(String),
      market_cap: expect.any(Number),
    })
  })

  test("getGrowThePieBlockspaceData returns a breakdown per chain", async () => {
    const result = await dataLayer.getGrowThePieBlockspaceData()
    expect(Object.values(result!)[0]).toMatchObject({
      nft: expect.any(Number),
      defi: expect.any(Number),
      social: expect.any(Number),
      token_transfers: expect.any(Number),
      unlabeled: expect.any(Number),
    })
  })

  test("getGrowThePieMasterData returns launch dates", async () => {
    const result = await dataLayer.getGrowThePieMasterData()
    expect(Object.values(result!.launchDates)[0]).toEqual(expect.any(String))
  })

  test("getAppsData returns apps by category", async () => {
    const result = await dataLayer.getAppsData()
    expect(Object.values(result!)[0][0]).toMatchObject({
      name: expect.any(String),
      url: expect.any(String),
    })
  })

  test("getCommunityPicks returns picks", async () => {
    const result = await dataLayer.getCommunityPicks()
    expect(result![0]).toMatchObject({
      name: expect.any(String),
      twitterURL: expect.any(String),
      twitterHandle: expect.any(String),
    })
  })

  test("getCollectiblesData returns badges and stats", async () => {
    const result = await dataLayer.getCollectiblesData()
    expect(Array.isArray(result!.badges)).toBe(true)
    expect(result!.stats.collectiblesCount).toEqual(expect.any(Number))
  })

  test("getRSSData returns items grouped by source", async () => {
    const result = await dataLayer.getRSSData()
    expect(result![0][0]).toMatchObject({
      title: expect.any(String),
      link: expect.any(String),
      pubDate: expect.any(String),
    })
  })

  test("getBlobStats returns blob stats", async () => {
    const result = await dataLayer.getBlobStats()
    expect(result).toMatchObject({
      totalBlobs: expect.any(Number),
      avgBlobFee: expect.any(Number),
      updatedAt: expect.any(String),
    })
  })

  test("getGFIs returns GitHub issues", async () => {
    const result = await dataLayer.getGFIs()
    expect(result![0]).toMatchObject({
      title: expect.any(String),
      html_url: expect.any(String),
      created_at: expect.any(String),
    })
  })
})
