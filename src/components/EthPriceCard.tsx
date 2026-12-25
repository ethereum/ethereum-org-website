"use client"

import { type ChangeEvent, useId, useState } from "react"
import { ArrowUpRight, Info } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"

import Tooltip from "@/components/Tooltip"
import Input from "@/components/ui/input"
import InlineLink from "@/components/ui/Link"
import { Skeleton } from "@/components/ui/skeleton"

import { cn } from "@/lib/utils/cn"
import { formatPriceUSD, numberToPercent } from "@/lib/utils/numbers"

import { Flex } from "./ui/flex"

import { useGasEthPrice } from "@/hooks/useGasEthPrice"

const EthPriceCard = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  const locale = useLocale()
  const t = useTranslations("common")
  const { ethPrice, ethPercentChange24h } = useGasEthPrice()

  const inputId = useId()
  const [ethAmount, setEthAmount] = useState("1")

  const isLoading = ethPrice === 0
  const hasChange = typeof ethPercentChange24h === "number"
  const isNegativeChange = hasChange && ethPercentChange24h < 0

  const handleEthAmountChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
      .replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (d) =>
        String(d.charCodeAt(0) % 16)
      )
      .replace("\u066B", ".")
    if (/^\d*[.,]?\d{0,4}$/.test(value)) setEthAmount(value)
  }

  const convertedValue = (Number(ethAmount.replace(",", ".")) || 0) * ethPrice

  const tooltipContent = (
    <div>
      {t("data-provided-by")}{" "}
      <InlineLink href="https://www.coingecko.com/en/coins/ethereum">
        coingecko.com
      </InlineLink>
    </div>
  )

  return (
    <Flex
      className={cn(
        "w-full max-w-[320px] flex-col items-center gap-2 rounded-base border bg-background px-8 py-5",
        className
      )}
      {...props}
    >
      <h4 className="m-0 flex items-center text-sm leading-xs font-medium tracking-wider uppercase">
        {t("eth-current-price")}&nbsp;
        <Tooltip content={tooltipContent}>
          <Info
            className="size-[0.875em] text-sm"
            aria-label={`${t("data-provided-by")} coingecko.com`}
          />
        </Tooltip>
      </h4>

      <div className="flex w-full items-center justify-center text-4xl leading-xs">
        {isLoading ? (
          <Skeleton className="h-[1lh] w-48" />
        ) : (
          formatPriceUSD(ethPrice, locale)
        )}
      </div>

      {/* min-h-[33px] prevents jump when price loads */}
      <Flex className="min-h-[33px] w-full flex-wrap items-center justify-center gap-x-2 gap-y-1">
        <div className="flex h-7 items-center">
          {isLoading ? (
            <Skeleton className="h-full w-20" />
          ) : (
            hasChange && (
              <span
                className={cn(
                  "flex items-center text-2xl leading-xs",
                  isNegativeChange ? "text-error" : "text-success"
                )}
              >
                {numberToPercent(ethPercentChange24h, locale, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
                <ArrowUpRight
                  className={cn(
                    "rtl:-scale-x-100",
                    isNegativeChange && "-scale-y-100 rtl:-scale-100"
                  )}
                />
              </span>
            )
          )}
        </div>
        <div className="text-center text-sm leading-xs tracking-wider text-body-medium uppercase">
          ({t("last-24-hrs")})
        </div>
      </Flex>

      <div className="mt-2 w-full border-t pt-4">
        <label
          htmlFor={inputId}
          className="mb-2 block text-center text-sm text-body-medium"
        >
          {t("eth-convert-to-usd")}
        </label>
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2">
          <div className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute start-2 top-1/2 -translate-y-1/2 text-xs text-body-medium"
            >
              ETH
            </span>
            <Input
              id={inputId}
              type="text"
              inputMode="decimal"
              value={ethAmount}
              onChange={handleEthAmountChange}
              placeholder="0.0000"
              disabled={isLoading}
              className="w-full ps-9 text-end"
            />
          </div>
          <span aria-hidden="true" className="text-body-medium">
            =
          </span>
          <output
            htmlFor={inputId}
            className="rounded border bg-background p-2 text-end text-sm font-medium break-all"
          >
            {isLoading ? (
              <Skeleton className="h-5 w-full" />
            ) : (
              formatPriceUSD(convertedValue, locale)
            )}
          </output>
        </div>
      </div>
    </Flex>
  )
}

export default EthPriceCard
