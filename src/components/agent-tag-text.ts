import type { AgentTagWriter, AgentText, StakingPage } from "@/lib/types"

import { formatDateTime, getValidDate } from "@/lib/utils/date"

import networkUpgradeSummaryData, {
  UPGRADE_CHAIN_LINKS,
  UPGRADE_DATE_FORMAT,
} from "@/data/networkUpgradeSummaryData"
import {
  stakingComparisons,
  stakingComparisonTargets,
  stakingConsiderations,
} from "@/data/staking"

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
}
