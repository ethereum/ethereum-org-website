import fs from "fs"

import { parse } from "yaml"

import type { AgentTagWriter, AgentText, StakingPage } from "@/lib/types"

import { formatDateTime, getValidDate } from "@/lib/utils/date"
import { getVideoData } from "@/lib/utils/videos"

import networkUpgradeSummaryData, {
  UPGRADE_CHAIN_LINKS,
  UPGRADE_DATE_FORMAT,
} from "@/data/networkUpgradeSummaryData"
import { type ProductListEntry, productLists } from "@/data/product-lists"
import {
  stakingComparisons,
  stakingComparisonTargets,
  stakingConsiderations,
} from "@/data/staking"
import stakingProducts from "@/data/staking-products.json"
import { EIP_STATUS_LABELS, upgrades } from "@/data/upgrades"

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
  AiAgentProductLists: productList("component-ai-agent-products", "list"),
  PredictionMarketLists: productList("component-prediction-market-products"),
  RestakingList: productList("component-restaking-products"),
}
