"use client"

import { useLocale, useTranslations } from "next-intl"

import { Flex, Stack } from "@/components/ui/flex"

import { formatDateTime, getValidDate } from "@/lib/utils/date"
import { numberFormat } from "@/lib/utils/numbers"

import networkUpgradeSummaryData, {
  UPGRADE_CHAIN_LINKS,
  UPGRADE_DATE_FORMAT,
} from "@/data/networkUpgradeSummaryData"

import Emoji from "../Emoji"
import InlineLink from "../ui/Link"

type NetworkUpgradeSummaryProps = {
  name: string
}

const NetworkUpgradeSummary = ({ name }: NetworkUpgradeSummaryProps) => {
  const locale = useLocale()
  const t = useTranslations("page-history")

  const summary = networkUpgradeSummaryData[name]
  const { dateTimeAsString, ethPriceInUSD, waybackLink } = summary

  const upgradeDate = getValidDate(dateTimeAsString)
  const formattedUTC = upgradeDate
    ? formatDateTime(locale, upgradeDate, UPGRADE_DATE_FORMAT)
    : null

  return (
    <Stack>
      {formattedUTC && (
        <Flex>
          <Emoji className="me-2 text-sm" text=":calendar:" />
          <p className="font-monospace">{formattedUTC}</p>
        </Flex>
      )}
      {UPGRADE_CHAIN_LINKS.map(({ field, key, explorer }) => {
        const number = summary[field]
        if (!number) return null
        return (
          <Flex key={field} className="whitespace-pre-wrap">
            <Emoji className="me-2 text-sm" text=":bricks:" />
            {t(key)}:{" "}
            <InlineLink href={`${explorer}${number}`}>
              {numberFormat(locale).format(number)}
            </InlineLink>
          </Flex>
        )
      })}
      {!!ethPriceInUSD && (
        <Flex>
          <Emoji className="me-2 text-sm" text=":money_bag:" />
          {t("page-history-eth-price")}:{" "}
          {numberFormat(locale, {
            style: "currency",
            currency: "USD",
          }).format(ethPriceInUSD)}
        </Flex>
      )}
      {!!waybackLink && (
        <Flex>
          <Emoji className="me-2 text-sm" text=":desktop_computer:" />
          <InlineLink href={waybackLink}>
            {t("page-history-ethereum-org-wayback")}
          </InlineLink>
        </Flex>
      )}
    </Stack>
  )
}

export default NetworkUpgradeSummary
