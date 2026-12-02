import type { AgentTagWriter } from "@/lib/types"

import { formatDateTime, getValidDate } from "@/lib/utils/date"

import networkUpgradeSummaryData, {
  UPGRADE_CHAIN_LINKS,
  UPGRADE_DATE_FORMAT,
} from "@/data/networkUpgradeSummaryData"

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

/**
 * Markdown component tags as text, for the agent-facing markdown
 * (`src/scripts/agent-markdown.ts`); diagrams are in `Diagrams/figure-text.ts`.
 * Each writer reads the same data and messages its component renders.
 */
export const AGENT_TAG_TEXT: Record<string, AgentTagWriter> = {
  NetworkUpgradeSummary: networkUpgradeSummary,
}
