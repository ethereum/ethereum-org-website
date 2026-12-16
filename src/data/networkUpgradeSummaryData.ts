import type { NetworkUpgradeData } from "@/lib/types"

/** The upgrade's moment, shown in UTC. */
export const UPGRADE_DATE_FORMAT: Intl.DateTimeFormatOptions = {
  timeZone: "UTC",
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "numeric",
  second: "numeric",
  timeZoneName: "short",
}

/** Block, epoch and slot rows: the `page-history` label key and explorer link. */
export const UPGRADE_CHAIN_LINKS = [
  {
    field: "blockNumber",
    key: "page-history-block-number",
    explorer: "https://eth.blockscout.com/block/",
  },
  {
    field: "epochNumber",
    key: "page-history-epoch-number",
    explorer: "https://beaconcha.in/epoch/",
  },
  {
    field: "slotNumber",
    key: "page-history-slot-number",
    explorer: "https://beaconcha.in/slot/",
  },
] as const

const networkUpgradeSummaryData: NetworkUpgradeData = {
  fusaka: {
    dateTimeAsString: "2025-12-03T21:49:11.000Z",
    ethPriceInUSD: 3149,
    waybackLink:
      "https://web.archive.org/web/20251203214416/https://ethereum.org/",
    blockNumber: 23935694,
    epochNumber: 411392,
    slotNumber: 411392 * 32,
  },
  pectra: {
    dateTimeAsString: "2025-05-07T10:05:11.000Z",
    ethPriceInUSD: 2222,
    waybackLink:
      "https://web.archive.org/web/20250414180015/https://ethereum.org/en/",
    blockNumber: 22431084,
    epochNumber: 364032,
    slotNumber: 364032 * 32,
  },
  dencun: {
    dateTimeAsString: "2024-03-13T13:55:35.000Z",
    ethPriceInUSD: 3984,
    waybackLink:
      "https://web.archive.org/web/20240312070259/https://ethereum.org/en/",
    blockNumber: 19426587,
    epochNumber: 269568,
    slotNumber: 269568 * 32,
  },
  shapella: {
    dateTimeAsString: "2023-04-12T22:27:35.000Z",
    ethPriceInUSD: 1917,
    waybackLink:
      "https://web.archive.org/web/20230411044526/https://ethereum.org/en/",
    blockNumber: 17034870,
    epochNumber: 194048,
    slotNumber: 6209536,
  },
  paris: {
    dateTimeAsString: "2022-09-15T06:42:42.000Z",
    ethPriceInUSD: 1472,
    waybackLink:
      "https://web.archive.org/web/20220915075314/https://ethereum.org/",
    blockNumber: 15537394,
    epochNumber: undefined,
    slotNumber: undefined,
  },
  bellatrix: {
    dateTimeAsString: "2022-09-06T11:34:47.000Z",
    ethPriceInUSD: 1558,
    waybackLink:
      "https://web.archive.org/web/20220906112525/https://ethereum.org/en/",
    blockNumber: undefined,
    epochNumber: 144896,
    slotNumber: undefined,
  },
  grayGlacier: {
    dateTimeAsString: "2022-06-30T10:54:04.000Z",
    ethPriceInUSD: 1069,
    waybackLink:
      "https://web.archive.org/web/20220630094629/https://ethereum.org/en/",
    blockNumber: 15050000,
    epochNumber: undefined,
    slotNumber: undefined,
  },
  arrowGlacier: {
    dateTimeAsString: "2021-12-09T19:55:23.000Z",
    ethPriceInUSD: 4111,
    waybackLink:
      "https://web.archive.org/web/20211207064430/https://ethereum.org/en/",
    blockNumber: 13773000,
    epochNumber: undefined,
    slotNumber: undefined,
  },
  altair: {
    dateTimeAsString: "2021-10-27T10:56:23.000Z",
    ethPriceInUSD: 4024,
    waybackLink:
      "https://web.archive.org/web/20211026174951/https://ethereum.org/en/",
    blockNumber: undefined,
    epochNumber: 74240,
    slotNumber: undefined,
  },
  london: {
    dateTimeAsString: "2021-08-05T12:33:42.000Z",
    ethPriceInUSD: 2621,
    waybackLink:
      "https://web.archive.org/web/20210805124609/https://ethereum.org/en/",
    blockNumber: 12965000,
    epochNumber: undefined,
    slotNumber: undefined,
  },
  berlin: {
    dateTimeAsString: "2021-04-15T10:07:03.000Z",
    ethPriceInUSD: 2454,
    waybackLink:
      "https://web.archive.org/web/20210415093618/https://ethereum.org/",
    blockNumber: 12244000,
    epochNumber: undefined,
    slotNumber: undefined,
  },
  beaconChainGenesis: {
    dateTimeAsString: "2020-12-01T12:00:23.000Z",
    ethPriceInUSD: 586.23,
    waybackLink:
      "https://web.archive.org/web/20201207184633/https://www.ethereum.org/en/",
    blockNumber: undefined,
    epochNumber: undefined,
    slotNumber: 0,
  },
  stakingDepositContractDeployed: {
    dateTimeAsString: "2020-10-14T09:22:52.000Z",
    ethPriceInUSD: 379.04,
    waybackLink:
      "https://web.archive.org/web/20201104235727/https://ethereum.org/en/",
    blockNumber: 11052984,
    epochNumber: undefined,
    slotNumber: undefined,
  },
  muirGlacier: {
    dateTimeAsString: "2020-01-02T08:30:49.000Z",
    ethPriceInUSD: 127.18,
    waybackLink:
      "https://web.archive.org/web/20200103093618/https://ethereum.org/",
    blockNumber: 9200000,
    epochNumber: undefined,
    slotNumber: undefined,
  },
  istanbul: {
    dateTimeAsString: "2019-12-08T00:25:09.000Z",
    ethPriceInUSD: 151.06,
    waybackLink:
      "https://web.archive.org/web/20191216101254if*/https://ethereum.org/",
    blockNumber: 9069000,
    epochNumber: undefined,
    slotNumber: undefined,
  },
  constantinople: {
    dateTimeAsString: "2019-02-28T19:52:04.000Z",
    ethPriceInUSD: 136.29,
    waybackLink:
      "https://web.archive.org/web/20190415163751/https://www.ethereum.org/",
    blockNumber: 7280000,
    epochNumber: undefined,
    slotNumber: undefined,
  },
  byzantium: {
    dateTimeAsString: "2017-10-16T05:22:11.000Z",
    ethPriceInUSD: 334.23,
    waybackLink:
      "https://web.archive.org/web/20171017201143/https://www.ethereum.org/",
    blockNumber: 4370000,
    epochNumber: undefined,
    slotNumber: undefined,
  },
  spuriousDragon: {
    dateTimeAsString: "2016-11-22T16:15:44.000Z",
    ethPriceInUSD: 9.84,
    waybackLink:
      "https://web.archive.org/web/20161127154654/https://www.ethereum.org/",
    blockNumber: 2675000,
    epochNumber: undefined,
    slotNumber: undefined,
  },
  tangerineWhistle: {
    dateTimeAsString: "2016-10-18T13:19:31.000Z",
    ethPriceInUSD: 12.5,
    waybackLink:
      "https://web.archive.org/web/20161030043727/https://www.ethereum.org/",
    blockNumber: 2463000,
    epochNumber: undefined,
    slotNumber: undefined,
  },
  daoFork: {
    dateTimeAsString: "2016-07-20T13:20:40.000Z",
    ethPriceInUSD: 12.54,
    waybackLink:
      "https://web.archive.org/web/20160803215306/https://ethereum.org/",
    blockNumber: 1920000,
    epochNumber: undefined,
    slotNumber: undefined,
  },
  homestead: {
    dateTimeAsString: "2016-03-14T18:49:53.000Z",
    ethPriceInUSD: 12.5,
    waybackLink:
      "https://web.archive.org/web/20160313203843/https://www.ethereum.org/",
    blockNumber: 1150000,
    epochNumber: undefined,
    slotNumber: undefined,
  },
  frontierThawing: {
    dateTimeAsString: "2015-09-07T21:33:09.000Z",
    ethPriceInUSD: 1.24,
    waybackLink:
      "https://web.archive.org/web/20150912193811/https://www.ethereum.org/",
    blockNumber: 200000,
    epochNumber: undefined,
    slotNumber: undefined,
  },
  frontier: {
    dateTimeAsString: "2015-07-30T15:26:13.000Z",
    ethPriceInUSD: 0,
    waybackLink:
      "https://web.archive.org/web/20150802035735/https://www.ethereum.org/",
    blockNumber: 0,
    epochNumber: undefined,
    slotNumber: undefined,
  },
  etherSale: {
    dateTimeAsString: "2014-07-22T00:00:00.000Z",
    ethPriceInUSD: 0,
    waybackLink:
      "https://web.archive.org/web/20140804235628/https://www.ethereum.org/",
    blockNumber: 0,
    epochNumber: undefined,
    slotNumber: undefined,
  },
  yellowpaperRelease: {
    dateTimeAsString: "2014-04-01T00:00:00.000Z",
    ethPriceInUSD: 0,
    waybackLink:
      "https://web.archive.org/web/20140509173418/https://www.ethereum.org/",
    blockNumber: 0,
    epochNumber: undefined,
    slotNumber: undefined,
  },
  whitepaperRelease: {
    dateTimeAsString: "2013-11-27T00:00:00.000Z",
    ethPriceInUSD: 0,
    waybackLink:
      "https://web.archive.org/web/20140208030136/http://www.ethereum.org/",
    blockNumber: 0,
    epochNumber: undefined,
    slotNumber: undefined,
  },
}

export default networkUpgradeSummaryData
