import fs from "fs"

import { parse } from "yaml"

import type { AgentTagWriter, AgentText, StakingPage } from "@/lib/types"

import { formatDateTime, getValidDate } from "@/lib/utils/date"
import { storyText } from "@/lib/utils/stories"
import { getVideoData } from "@/lib/utils/videos"

import networkUpgradeSummaryData, {
  UPGRADE_CHAIN_LINKS,
  UPGRADE_DATE_FORMAT,
} from "@/data/networkUpgradeSummaryData"
import { nodeServiceTagKeys, sortedNodeServices } from "@/data/node-services"
import { type ProductListEntry, productLists } from "@/data/product-lists"
import {
  STAKING_COMMUNITY_LINKS,
  stakingComparisons,
  stakingComparisonTargets,
  stakingConsiderations,
  stakingGuides,
  stakingHowSoloWorks,
} from "@/data/staking"
import stakingProducts from "@/data/staking-products.json"
import tenYearStories, { whatAreAppsStories } from "@/data/tenYearStories"
import { EIP_STATUS_LABELS, upgrades } from "@/data/upgrades"

import {
  CANONICAL_STAKING_TESTNET,
  DEFAULT_LOCALE,
  WHITEPAPER_EVOLUTION_KEYS,
} from "@/lib/constants"

const list = (items: (string | 0 | false | null | undefined)[]) =>
  items
    .filter(Boolean)
    .map((item) => `- ${item}`)
    .join("\n")

const networkUpgradeSummary: AgentTagWriter = ({ name }, text) => {
  const summary = networkUpgradeSummaryData[name]
  if (!summary) throw new Error(`no upgrade data for "${name}"`)
  const t = (key: string) => text.t("page-history", key)
  const date = getValidDate(summary.dateTimeAsString)
  return list([
    date && formatDateTime(text.locale, date, UPGRADE_DATE_FORMAT),
    ...UPGRADE_CHAIN_LINKS.map(({ field, key, explorer }) => {
      const number = summary[field]
      return (
        number && `${t(key)}: [${text.number(number)}](${explorer}${number})`
      )
    }),
    summary.ethPriceInUSD &&
      `${t("page-history-eth-price")}: ${text.number(summary.ethPriceInUSD, { style: "currency", currency: "USD" })}`,
    summary.waybackLink &&
      `[${t("page-history-ethereum-org-wayback")}](${summary.waybackLink})`,
  ])
}

const blocks = (items: (string | false | null | undefined)[]) =>
  items.filter(Boolean).join("\n\n")

const link = (href: string) => (chunks: string) => `[${chunks}](${href})`

const stakingPage = (page: string) => {
  if (!(page in stakingComparisons))
    throw new Error(`unknown staking page "${page}"`)
  return page as StakingPage
}

const staking = (text: AgentText) => (key: string) =>
  text.t("page-staking", key)

const stakingComparison: AgentTagWriter = ({ page }, text) => {
  const t = staking(text)
  return blocks(
    stakingComparisons[stakingPage(page)].flatMap(({ page, content }) => {
      const { title, linkText, href } = stakingComparisonTargets[page]
      return [`**${t(title)}**`, t(content), `[${t(linkText)}](${href})`]
    })
  )
}

// The indicators render as a check, a caution sign and a cross.
const stakingConsiderationsText: AgentTagWriter = ({ page }, text) => {
  const t = staking(text)
  return blocks(
    stakingConsiderations[stakingPage(page)].flatMap(
      ({ title, description, valid, caution, warning }) => [
        `**${t(title)}**`,
        t(description),
        list([
          valid && `✅ ${t(valid)}`,
          caution && `⚠️ ${t(caution)}`,
          warning && `❌ ${t(warning)}`,
        ]),
      ]
    )
  )
}

const withdrawalsTabComparison: AgentTagWriter = (_, text) => {
  const t = staking(text)
  const markup = (key: string, values: Parameters<AgentText["markup"]>[2]) =>
    text.markup("page-staking", key, values)
  return blocks([
    `**${t("comp-withdrawal-comparison-current-title")}**`,
    list([
      t("comp-withdrawal-comparison-current-li-1"),
      markup("comp-withdrawal-comparison-current-li-2", {
        a: link("https://launchpad.ethereum.org/withdrawals"),
      }),
    ]),
    markup("comp-withdrawal-comparison-current-p", {
      strong: (chunks) => `**${chunks}**`,
      depositsTab: '"Deposits"',
      withdrawalAddressLabel: '"Withdrawal Address"',
      beaconchain: link("https://beaconcha.in"),
      prefix: (chunks) => `\`${chunks}\``,
    }),
    `**${t("comp-withdrawal-comparison-new-title")}**`,
    list([
      t("comp-withdrawal-comparison-new-li-1"),
      t("comp-withdrawal-comparison-new-li-2"),
    ]),
    `**${t("comp-withdrawal-comparison-new-p")}**`,
    `[${t("comp-withdrawal-comparison-new-link")}](https://launchpad.ethereum.org/)`,
  ])
}

// The card shows the first sentence of the description, like the component.
const videoWatch: AgentTagWriter = async ({ slug, startTime }, text) => {
  const { frontmatter, content } = await getVideoData(slug, text.locale)
  const start = Number(startTime) > 0 ? `&t=${Number(startTime)}` : ""
  return blocks([
    `▶ [${frontmatter.title}](https://www.youtube.com/watch?v=${frontmatter.youtubeId}${start})`,
    frontmatter.description.split(/(?<=\.)\s/)[0],
    !!content.trim() &&
      `[${text.t("page-videos", "page-videos-watch-with-transcript")}](/videos/${slug}/)`,
  ])
}

// Like the chip: no status (descoped or declined) writes nothing.
const eipTag: AgentTagWriter = ({ upgrade, id }, text) => {
  if (!upgrades[upgrade]) throw new Error(`unknown upgrade "${upgrade}"`)
  const eip = upgrades[upgrade].eips.find((e) => e.id === Number(id))
  const label = eip && EIP_STATUS_LABELS[eip.status]
  return label ? `_${text.t("page-roadmap", label.key)}_` : ""
}

// Alphabetical rather than the grid's ranked shuffle, so the copy is stable.
const stakingProductsCardGrid: AgentTagWriter = ({ category }) => {
  const products = stakingProducts[category as keyof typeof stakingProducts]
  if (!products) throw new Error(`unknown staking category "${category}"`)
  return list(
    products
      .map(({ name, url }) => `[${name}](${url})`)
      .sort((a, b) => a.localeCompare(b))
  )
}

const productList =
  (namespace: keyof typeof productLists, prop?: string): AgentTagWriter =>
  (props, text) => {
    const lists: Record<string, ProductListEntry[]> = productLists[namespace]
    const entries = lists[prop ? props[prop] : "all"]
    if (!entries) throw new Error(`unknown list "${props[prop ?? ""]}"`)
    return list(
      entries.map(({ id, description, href }) => {
        const body = description
          .map((key) =>
            text.markup(namespace, key, { strong: (chunks) => `**${chunks}**` })
          )
          .join(" ")
        return `[${text.t(namespace, `${id}-title`)}](${href}): ${body}`
      })
    )
  }

type DocLink = {
  id: string
  href?: string
  path?: string
  description?: string
  items?: DocLink[]
}

let docLinks: DocLink[] | undefined
const developerDocsLinks: AgentTagWriter = ({ headerId }, text) => {
  // A YAML import only resolves through the Next build, so read the file.
  docLinks ??= parse(
    fs.readFileSync("src/data/developer-docs-links.yaml", "utf8")
  ) as DocLink[]
  const t = (key: string) => text.t("page-developers-docs", key)
  const label = ({ id, href, path }: DocLink) =>
    href || path ? `[${t(id)}](${href || path})` : t(id)
  return docLinks
    .filter(({ id }) => id.includes(headerId))
    .flatMap(({ items = [] }) =>
      items.map((item) =>
        [
          `- ${label(item)}${item.description ? ` – _${t(item.description)}_` : ""}`,
          ...(item.items ?? []).map((sub) => `  - ${label(sub)}`),
        ].join("\n")
      )
    )
    .join("\n")
}

const strong = (chunks: string) => `**${chunks}**`

const stakingCommunityCallout: AgentTagWriter = (_, text) => {
  const t = staking(text)
  return blocks([
    `**${t("page-staking-join-community")}**`,
    t("page-staking-join-community-desc"),
    list([
      `[${text.t("common", "rollup-component-website")}](${STAKING_COMMUNITY_LINKS.website})`,
      `[Discord](${STAKING_COMMUNITY_LINKS.discord})`,
      `[Reddit](${STAKING_COMMUNITY_LINKS.reddit})`,
    ]),
  ])
}

const stakingGuidesText: AgentTagWriter = (_, text) => {
  const t = staking(text)
  return list(
    stakingGuides.map(
      ({ title, link, description }) =>
        `[${t(title)}](${link}): ${t(description)}`
    )
  )
}

const stakingHowSoloWorksText: AgentTagWriter = (_, text) =>
  stakingHowSoloWorks
    .map(
      (key, i) =>
        `${i + 1}. ${text.markup("page-staking", key, { a: link("/run-a-node/") })}`
    )
    .join("\n")

const stakingLaunchpadWidget: AgentTagWriter = (_, text) => {
  const t = (key: string, values?: Record<string, string>) =>
    text.t("page-staking", key, values)
  const start = (network: string, href: string) =>
    `[${t("page-staking-launchpad-widget-start", { network })}](${href})`
  return blocks([
    text.markup("page-staking", "page-staking-launchpad-widget-p1", {
      network: CANONICAL_STAKING_TESTNET,
      strong,
      link: link("/developers/docs/nodes-and-clients/client-diversity/"),
    }),
    t("page-staking-launchpad-widget-p2"),
    `${t("page-staking-launchpad-widget-span")}:`,
    list([
      start(
        t("page-staking-network-testnet", {
          network: CANONICAL_STAKING_TESTNET,
        }),
        `https://${CANONICAL_STAKING_TESTNET.toLowerCase()}.launchpad.ethereum.org`
      ),
      start(
        t("page-staking-launchpad-widget-mainnet-label"),
        "https://launchpad.ethereum.org"
      ),
    ]),
    t("page-staking-launchpad-widget-p3"),
    `[${t("page-staking-launchpad-widget-link")}](#node-and-client-tools)`,
  ])
}

const productDisclaimer: AgentTagWriter = (_, text) =>
  `> ⚠️ ${text.markup("common", "product-disclaimer", { strong })}`

const tweetEmbed: AgentTagWriter = ({ id }) => {
  if (!/^\d+$/.test(id ?? "")) throw new Error(`invalid tweet id "${id}"`)
  return `[Twitter](https://x.com/i/status/${id})`
}

const whitepaperBridge: AgentTagWriter = (_, text) => {
  const t = (key: string) => text.t("component-whitepaper", key)
  return blocks([
    `_${t("before-you-read")}_`,
    `**${t("heading")}**`,
    text.markup("component-whitepaper", "description", { strong }),
    list([
      `[${t("cta-learn")}](/learn/)`,
      `[${t("cta-download-pdf")}](/content/whitepaper/whitepaper-pdf/Ethereum_Whitepaper_-_Buterin_2014.pdf)`,
    ]),
    `**${t("whats-changed")}**`,
    list(WHITEPAPER_EVOLUTION_KEYS.map(t)),
  ])
}

// Each card's text and byline: the handle when it has a profile, else country.
const whatAreAppsStoriesText: AgentTagWriter = (_, text) => {
  const file = `src/intl/${text.locale}/community-stories.json`
  const own: Record<string, string> =
    text.locale !== DEFAULT_LOCALE && fs.existsSync(file)
      ? JSON.parse(fs.readFileSync(file, "utf8"))
      : {}
  return blocks(
    whatAreAppsStories.map(({ storyKey, twitter }) => {
      const story = tenYearStories.find((s) => s.storyKey === storyKey)
      if (!story) throw new Error(`no story "${storyKey}"`)
      const body = storyText(story, text.locale, {
        t: (key) => text.t("community-stories", key),
        hasTranslation: (key) => key in own,
      })
      const byline = twitter
        ? `[@${twitter.split("/").pop()}](${twitter})`
        : story.country
      return [...body.split("\n"), "", `-- **${story.name}**, ${byline}`]
        .map((line) => (line ? `> ${line}` : ">"))
        .join("\n")
    })
  )
}

const nodeServicesList: AgentTagWriter = (_, text) => {
  const t = (key: string) => text.t("component-node-services", key)
  const services = list(
    sortedNodeServices.map((service) => {
      const tags = [
        t(`trust-${service.trustModel}`),
        ...nodeServiceTagKeys(service).map(t),
      ].join(", ")
      return `[${service.name}](${service.href}): ${t(`${service.id}-description`)} (${tags})`
    })
  )
  return blocks([
    services,
    `[${t("methodology-title")}](/contributing/adding-developer-tools/#node-services)`,
  ])
}

// Quizzes test the page's own content and the rest are widgets: no text.
const nothing: AgentTagWriter = () => ""

/**
 * Markdown component tags as text, for the agent-facing markdown
 * (`src/scripts/agent-markdown.ts`); diagrams are in `Diagrams/figure-text.ts`.
 * Each writer reads the same data and messages its component renders.
 */
export const AGENT_TAG_TEXT: Record<string, AgentTagWriter> = {
  NetworkUpgradeSummary: networkUpgradeSummary,
  StakingComparison: stakingComparison,
  StakingConsiderations: stakingConsiderationsText,
  WithdrawalsTabComparison: withdrawalsTabComparison,
  VideoWatch: videoWatch,
  EipTag: eipTag,
  StakingProductsCardGrid: stakingProductsCardGrid,
  DeveloperDocsLinks: developerDocsLinks,
  NodeServicesList: nodeServicesList,
  AiAgentProductLists: productList("component-ai-agent-products", "list"),
  PredictionMarketLists: productList("component-prediction-market-products"),
  RestakingList: productList("component-restaking-products"),
  StakingCommunityCallout: stakingCommunityCallout,
  StakingGuides: stakingGuidesText,
  StakingHowSoloWorks: stakingHowSoloWorksText,
  StakingLaunchpadWidget: stakingLaunchpadWidget,
  ProductDisclaimer: productDisclaimer,
  TweetEmbed: tweetEmbed,
  WhitepaperBridge: whitepaperBridge,
  WhatAreAppsStories: whatAreAppsStoriesText,
  QuizWidget: nothing,
  TranslationChartImage: nothing,
  MatomoOptOut: nothing,
}
