import { cache } from "react"
import { unstable_cache } from "next/cache"

import type { CuratedEvent, EventSeries } from "@/lib/types"

import { mergeEvents } from "@/lib/utils/events"

import curatedEditions from "@/data/events/editions.json"
import curatedSeries from "@/data/events/series.json"
import * as dataLayer from "@/data-layer"

import { BASE_TIME_UNIT } from "@/lib/constants"

const CACHE_REVALIDATE_HOUR = BASE_TIME_UNIT
const CACHE_REVALIDATE_DAY = BASE_TIME_UNIT * 24

function createCachedGetter<T>(
  fetcher: () => Promise<T>,
  cacheKey: string[],
  revalidate: number | false
) {
  const persistentCache = unstable_cache(fetcher, cacheKey, { revalidate })
  return cache(persistentCache)
}

export const getEthPrice = createCachedGetter(
  dataLayer.getEthPrice,
  ["eth-price"],
  CACHE_REVALIDATE_DAY
)

export const getHourlyEthPrice = createCachedGetter(
  dataLayer.getEthPrice,
  ["eth-price-hourly"],
  CACHE_REVALIDATE_HOUR
)

export const getGasPriceData = createCachedGetter(
  dataLayer.getGasPriceData,
  ["gas-price"],
  CACHE_REVALIDATE_DAY
)

export const getHourlyGasPriceData = createCachedGetter(
  dataLayer.getGasPriceData,
  ["gas-price-hourly"],
  CACHE_REVALIDATE_HOUR
)

export const getL2beatData = createCachedGetter(
  dataLayer.getL2beatData,
  ["l2beat-data"],
  CACHE_REVALIDATE_DAY
)

export const getL2beatActivityData = createCachedGetter(
  dataLayer.getL2beatActivityData,
  ["l2beat-activity-data"],
  CACHE_REVALIDATE_DAY
)

export const getDefiTvlShareData = createCachedGetter(
  dataLayer.getDefiTvlShareData,
  ["defi-tvl-share-data"],
  CACHE_REVALIDATE_DAY
)

export const getDexVolumeData = createCachedGetter(
  dataLayer.getDexVolumeData,
  ["dex-volume-data"],
  CACHE_REVALIDATE_DAY
)

export const getEthereumStablecoinsMcapData = createCachedGetter(
  dataLayer.getEthereumStablecoinsMcapData,
  ["ethereum-stablecoins-mcap-data"],
  CACHE_REVALIDATE_DAY
)

export const getTotalValueLockedData = createCachedGetter(
  dataLayer.getTotalValueLockedData,
  ["total-value-locked-data"],
  CACHE_REVALIDATE_DAY
)

export const getTotalValueSecuredData = createCachedGetter(
  dataLayer.getTotalValueSecuredData,
  ["total-value-secured-data"],
  CACHE_REVALIDATE_DAY
)

export const getAppsData = createCachedGetter(
  dataLayer.getAppsData,
  ["apps-data"],
  CACHE_REVALIDATE_DAY
)

/**
 * Static-cached version of getAppsData -- no revalidation.
 * Use this in components embedded in MDX pages rendered by the catch-all
 * [...slug] route. A finite revalidate value opts the page into ISR, which
 * fails on Netlify because public/content/ files are not available in the
 * serverless runtime. Data refreshes only on deploy.
 * See: docs/solutions/integration-issues/netlify-isr-404-async-server-components.md
 */
export const getStaticAppsData = createCachedGetter(
  dataLayer.getAppsData,
  ["apps-data-static"],
  false
)

export const getGrowThePieData = createCachedGetter(
  dataLayer.getGrowThePieData,
  ["grow-the-pie-data"],
  CACHE_REVALIDATE_DAY
)

export const getGrowThePieBlockspaceData = createCachedGetter(
  dataLayer.getGrowThePieBlockspaceData,
  ["grow-the-pie-blockspace-data"],
  CACHE_REVALIDATE_DAY
)

export const getGrowThePieMasterData = createCachedGetter(
  dataLayer.getGrowThePieMasterData,
  ["grow-the-pie-master-data"],
  CACHE_REVALIDATE_DAY
)

export const getCommunityPicks = createCachedGetter(
  dataLayer.getCommunityPicks,
  ["community-picks"],
  CACHE_REVALIDATE_DAY
)

export const getRSSData = createCachedGetter(
  dataLayer.getRSSData,
  ["rss-data"],
  CACHE_REVALIDATE_DAY
)

export const getStakedPercentageData = createCachedGetter(
  dataLayer.getStakedPercentageData,
  ["staked-percentage-data"],
  CACHE_REVALIDATE_DAY
)

export const getBlobStats = createCachedGetter(
  dataLayer.getBlobStats,
  ["blob-stats"],
  CACHE_REVALIDATE_DAY
)

export const getEthereumMarketcapData = createCachedGetter(
  dataLayer.getEthereumMarketcapData,
  ["ethereum-marketcap-data"],
  CACHE_REVALIDATE_DAY
)

// Static: rendered inside MDX (contributing page), where ISR breaks on Netlify
export const getStaticGFIs = createCachedGetter(
  dataLayer.getGFIs,
  ["gfis-static"],
  false
)

export const getCollectiblesData = createCachedGetter(
  dataLayer.getCollectiblesData,
  ["collectibles-data"],
  CACHE_REVALIDATE_DAY
)

export const getQuizStats = createCachedGetter(
  dataLayer.getQuizStats,
  ["quiz-stats"],
  CACHE_REVALIDATE_DAY
)

export const getStablecoinsData = createCachedGetter(
  dataLayer.getStablecoinsData,
  ["stablecoins-data"],
  CACHE_REVALIDATE_DAY
)

export const getTotalEthStakedData = createCachedGetter(
  dataLayer.getTotalEthStakedData,
  ["total-eth-staked-data"],
  CACHE_REVALIDATE_DAY
)

const getFeedEventsData = createCachedGetter(
  dataLayer.getEventsData,
  ["events-data"],
  CACHE_REVALIDATE_DAY
)

// Curated events ship in the bundle: merging outside the cache shows them on deploy
export const getEventsData = cache(async () =>
  mergeEvents(
    (await getFeedEventsData()) ?? [],
    curatedEditions as CuratedEvent[],
    curatedSeries as EventSeries[],
    (await getMeetupImages()) ?? {}
  )
)

export const getMeetupImages = createCachedGetter(
  dataLayer.getMeetupImages,
  ["meetup-images"],
  CACHE_REVALIDATE_DAY
)

export const getDeveloperToolsData = createCachedGetter(
  dataLayer.getDeveloperToolsData,
  ["developer-tools-data"],
  CACHE_REVALIDATE_DAY
)

/**
 * Static-cached version of getDeveloperToolsData -- no revalidation.
 * Used by the force-static sitemap: a finite revalidate opts the route into
 * ISR, whose serverless re-render can't read public/content (excluded from the
 * function bundle), yielding a truncated/empty sitemap. Refreshes on deploy.
 * See: docs/solutions/integration-issues/netlify-isr-404-async-server-components.md
 */
export const getStaticDeveloperToolsData = createCachedGetter(
  dataLayer.getDeveloperToolsData,
  ["developer-tools-data-static"],
  false
)

export const getAccountHolders = createCachedGetter(
  dataLayer.getAccountHolders,
  ["account-holders"],
  CACHE_REVALIDATE_DAY
)

/**
 * No revalidation: both consumers (/videos and /stories) are statically
 * generated and read public/content markdown at build time. A finite
 * revalidate would opt those routes into ISR, whose serverless re-render
 * can't read public/content (excluded from the function bundle), leaving
 * their content empty. Thumbnails refresh on deploy.
 * See: docs/solutions/integration-issues/netlify-isr-404-async-server-components.md
 */
export const getVideoThumbnails = createCachedGetter(
  dataLayer.getVideoThumbnails,
  ["video-thumbnails"],
  false
)

/**
 * Static-cached version of getGitHubContributors — no revalidation.
 * Use this in static pages (e.g., md content pages via [...slug]) to avoid
 * opting them into ISR, which would cause 404s in the serverless environment
 * where public/content is not available.
 */
export const getStaticGitHubContributors = createCachedGetter(
  dataLayer.getGitHubContributors,
  ["github-contributors-static"],
  false
)
