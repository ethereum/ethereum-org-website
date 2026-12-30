"use client"

import { type ReactNode, useId, useState } from "react"
import { Check, CircleX, Search } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import * as RadioGroup from "@radix-ui/react-radio-group"

import { cn } from "@/lib/utils/cn"
import { numberFormat } from "@/lib/utils/numbers"

import { chunkyTile, courseText, pickedTile, type PickResult } from "../theme"

import type { WidgetProps } from "./types"
import WidgetShell from "./widget-shell"

const FIELDS = [
  "hash",
  "status",
  "block",
  "from",
  "to",
  "value",
  "fee",
] as const
type Field = (typeof FIELDS)[number]
const ANSWER: Field = "status"

// Deterministic mock values. A beginner course, so value and fee are words
const TX = {
  hash: "0x3f9c2a7e5d1b48c06e2f9a3b7c4d1e8f5a6b2c9d0e7f3a1b4c8d5e2f6a9b0c3d",
  block: 21_543_210,
  from: "0x8e1d4a7c2b9f05e3a6d1c8b4f7e2a9d3c5b0e6f1",
  to: "0x2c7a9e4b1d8f36a05c3e7b9d1f4a6c8e0b2d5f73",
}

const Hex = ({ id, children }: { id: string; children: string }) => (
  <span id={id} dir="ltr" className="font-mono break-all">
    {children}
  </span>
)

const Tag = ({ id, children }: { id: string; children: ReactNode }) => (
  <span
    id={id}
    className="rounded-md bg-background-highlight px-2 text-sm font-bold whitespace-nowrap"
  >
    {children}
  </span>
)

const rowClasses = cn(
  chunkyTile,
  "flex w-full cursor-pointer flex-col gap-1 p-3 text-start sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4",
  "focus-visible:outline-4 focus-visible:outline-(--course-soft)",
  pickedTile,
  "disabled:cursor-default disabled:active:translate-y-0 disabled:active:border-b-4"
)

const ExplorerLabelsWidget = ({
  onAnswer,
  locked,
  wrong,
  reveal,
}: WidgetProps) => {
  const t = useTranslations("page-courses")
  const locale = useLocale()
  const uid = useId()
  const titleId = `${uid}-title`
  const partId = (field: Field, part: string) => `${uid}-${field}-${part}`
  const [own, setPicked] = useState<Field | "">("")
  const picked = reveal ? ANSWER : own

  const resultFor = (id: Field): PickResult | undefined => {
    if (id !== picked) return undefined
    if (locked) return "correct"
    return wrong ? "incorrect" : undefined
  }

  const int = numberFormat(locale)

  const handleChange = (id: Field) => {
    setPicked(id)
    onAnswer({
      correct: id === ANSWER,
      hint:
        id === ANSWER
          ? undefined
          : t(`page-courses-widget-explorer-hint-${id}`),
    })
  }

  const values: Record<Field, { node: ReactNode; parts: string[] }> = {
    hash: {
      node: <Hex id={partId("hash", "value")}>{TX.hash}</Hex>,
      parts: ["value"],
    },
    status: {
      node: (
        <span className="flex flex-wrap items-center gap-2">
          <span
            id={partId("status", "value")}
            className="flex items-center gap-1 rounded-md bg-error-light px-2 font-bold text-error dark:bg-error-dark dark:text-red-400"
          >
            <CircleX className="size-4 shrink-0" aria-hidden />
            {t("page-courses-widget-explorer-failed")}
          </span>
          <span id={partId("status", "reason")} className="text-body-medium">
            {t("page-courses-widget-explorer-reason")}
          </span>
        </span>
      ),
      parts: ["value", "reason"],
    },
    block: {
      node: (
        <span id={partId("block", "value")} className="tabular-nums">
          {int.format(TX.block)}
        </span>
      ),
      parts: ["value"],
    },
    from: {
      node: (
        <span className="flex flex-wrap items-center gap-x-2">
          <Hex id={partId("from", "value")}>{TX.from}</Hex>
          <Tag id={partId("from", "tag")}>
            {t("page-courses-widget-explorer-you")}
          </Tag>
        </span>
      ),
      parts: ["value", "tag"],
    },
    to: {
      node: (
        <span className="flex flex-wrap items-center gap-x-2">
          <Hex id={partId("to", "value")}>{TX.to}</Hex>
          <Tag id={partId("to", "tag")}>
            {t("page-courses-widget-explorer-app")}
          </Tag>
        </span>
      ),
      parts: ["value", "tag"],
    },
    value: {
      node: (
        <span id={partId("value", "value")}>
          {t("page-courses-widget-explorer-value")}
        </span>
      ),
      parts: ["value"],
    },
    fee: {
      node: (
        <span id={partId("fee", "value")}>
          {t("page-courses-widget-explorer-fee")}
        </span>
      ),
      parts: ["value"],
    },
  }

  return (
    <WidgetShell>
      <div className="flex flex-col gap-1">
        <p id={titleId} className="m-0 text-xl font-bold">
          {t("page-courses-widget-explorer-title")}
        </p>
        <p className="m-0 flex items-center gap-2 text-sm text-body-medium">
          <Search className={cn("size-4 shrink-0", courseText)} aria-hidden />
          {t("page-courses-widget-explorer-mock")}
        </p>
      </div>

      <RadioGroup.Root
        aria-labelledby={titleId}
        className="flex flex-col gap-2"
        value={picked}
        disabled={locked}
        onValueChange={(id) => handleChange(id as Field)}
      >
        {FIELDS.map((id) => (
          <RadioGroup.Item
            key={id}
            value={id}
            className={rowClasses}
            data-result={resultFor(id)}
            aria-labelledby={[
              partId(id, "label"),
              ...values[id].parts.map((part) => partId(id, part)),
            ].join(" ")}
          >
            <span
              id={partId(id, "label")}
              className="flex items-center gap-2 text-sm font-bold text-body-medium"
            >
              {t(`page-courses-widget-explorer-field-${id}`)}
              {locked && picked === id && (
                <Check
                  className="size-4 text-green-700 dark:text-green-400"
                  aria-hidden
                />
              )}
            </span>
            <span className="min-w-0 text-md text-body">{values[id].node}</span>
          </RadioGroup.Item>
        ))}
      </RadioGroup.Root>

      {locked && (
        <p className="m-0 text-green-700 dark:text-green-400">
          {t("page-courses-widget-explorer-hit")}
        </p>
      )}
    </WidgetShell>
  )
}

export default ExplorerLabelsWidget
