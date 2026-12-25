"use client"

import { useEffect, useId, useState } from "react"
import { Link2, Unlink, Wrench } from "lucide-react"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/buttons/Button"
import Input from "@/components/ui/input"

import { cn } from "@/lib/utils/cn"

import { chunkyButton } from "../theme"

import type { WidgetProps } from "./types"
import WidgetShell, { WidgetLoadError } from "./widget-shell"

const GENESIS = `0x${"0".repeat(64)}`
const COUNT = 3

const hashBlock = async (n: number, data: string, prev: string) => {
  const { keccak256, stringToHex } = await import("viem")
  return keccak256(stringToHex(`${n}|${data}|${prev}`))
}

const short = (hex: string) => `${hex.slice(0, 6)}…${hex.slice(-4)}`

const ChainTamperWidget = ({ onComplete }: WidgetProps) => {
  const t = useTranslations("page-courses")
  const baseId = useId()
  const originals = Array.from({ length: COUNT }, (_, i) =>
    t(`page-courses-widget-chain-data-${i + 1}`)
  )

  const [data, setData] = useState(originals)
  const [prev, setPrev] = useState<string[] | null>(null)
  const [computed, setComputed] = useState<{
    key: string
    values: string[]
  } | null>(null)
  const [relinks, setRelinks] = useState(0)
  const [done, setDone] = useState(false)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  // Build the initial, correctly linked chain
  useEffect(() => {
    let active = true
    ;(async () => {
      const links = [GENESIS]
      for (let i = 0; i < COUNT - 1; i++) {
        links.push(await hashBlock(i + 1, originals[i], links[i]))
      }
      if (active) setPrev(links)
    })().catch(() => active && setFailed(true))
    return () => {
      active = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt])

  const retry = () => {
    setFailed(false)
    setAttempt((n) => n + 1)
  }

  useEffect(() => {
    if (!prev) return
    let active = true
    const key = JSON.stringify([data, prev])
    Promise.all(data.map((d, i) => hashBlock(i + 1, d, prev[i]))).then(
      (values) => active && setComputed({ key, values })
    )
    return () => {
      active = false
    }
  }, [data, prev])

  // Ignore hashes still being computed for an older chain state
  const hashes =
    computed && computed.key === JSON.stringify([data, prev])
      ? computed.values
      : null
  const shownHashes = computed?.values ?? null

  // Until the hashing code arrives a link is neither whole nor broken
  const loaded = !!prev && !!shownHashes
  const linked = (i: number) =>
    !!prev && !!shownHashes && (i === 0 || prev[i] === shownHashes[i - 1])
  const tampered = data.some((d, i) => d !== originals[i])
  const allLinked =
    !!hashes &&
    Array.from({ length: COUNT }, (_, i) => linked(i)).every(Boolean)
  const brokenSomewhere =
    !!shownHashes &&
    Array.from({ length: COUNT }, (_, i) => linked(i)).some((ok) => !ok)

  useEffect(() => {
    if (!done && tampered && relinks > 0 && allLinked) {
      setDone(true)
      onComplete()
    }
  }, [done, tampered, relinks, allLinked, onComplete])

  const relink = (i: number) => {
    if (!prev || !shownHashes) return
    setPrev(prev.map((p, idx) => (idx === i ? shownHashes[i - 1] : p)))
    setRelinks((n) => n + 1)
  }

  const repaired = done && allLinked

  return (
    <WidgetShell>
      <WidgetLoadError failed={failed} onRetry={retry} />
      {/* Stacked top to bottom so each block gets the full width */}
      <ol className="m-0 flex list-none flex-col items-stretch">
        {data.map((value, i) => {
          const ok = linked(i)
          const broken = loaded && !ok
          return (
            <li key={i} className="m-0 flex flex-col items-center">
              {i > 0 && (
                <div
                  aria-hidden
                  className={cn(
                    "flex flex-col items-center transition-colors",
                    ok
                      ? "text-green-700 dark:text-green-400"
                      : broken
                        ? "text-error dark:text-red-400"
                        : "text-body-medium"
                  )}
                >
                  <span className="h-3 w-0.5 bg-current" />
                  <span
                    className={cn(
                      "grid place-items-center rounded-full p-1.5 text-white",
                      ok
                        ? "bg-green-700"
                        : broken
                          ? "bg-error"
                          : "bg-(--course)"
                    )}
                  >
                    {broken ? (
                      <Unlink className="size-5" />
                    ) : (
                      <Link2 className="size-5" />
                    )}
                  </span>
                  <span className="h-3 w-0.5 bg-current" />
                </div>
              )}
              <div
                className={cn(
                  "flex w-full flex-col gap-3 rounded-2xl border-2 border-b-[6px] bg-background p-4 transition-colors",
                  broken ? "border-error" : "border-(--course-soft)",
                  broken &&
                    "motion-safe:animate-[course-shake_0.35s_ease-in-out]"
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-(--course) px-3 py-0.5 text-sm font-black whitespace-nowrap text-white">
                    {t("page-courses-widget-chain-block", { number: i + 1 })}
                  </span>
                  <span
                    className={cn(
                      "text-sm font-bold uppercase",
                      ok
                        ? "text-green-700 dark:text-green-400"
                        : "text-error dark:text-red-400"
                    )}
                  >
                    {ok
                      ? t("page-courses-widget-chain-ok")
                      : broken
                        ? t("page-courses-widget-chain-broken")
                        : null}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor={`${baseId}-${i}`}
                    className="text-sm font-bold text-body-medium"
                  >
                    {t("page-courses-widget-chain-data")}
                  </label>
                  <Input
                    id={`${baseId}-${i}`}
                    value={value}
                    onChange={(e) =>
                      setData(
                        data.map((d, idx) => (idx === i ? e.target.value : d))
                      )
                    }
                  />
                </div>
                <dl className="m-0 grid grid-cols-2 gap-3 text-sm">
                  <div
                    className={cn(
                      "flex flex-col gap-0.5 rounded-lg bg-background-highlight px-3 py-2",
                      broken && "bg-error/10"
                    )}
                  >
                    <dt className="font-bold text-body-medium">
                      {t("page-courses-widget-chain-prev")}
                    </dt>
                    <dd
                      dir="ltr"
                      className={cn(
                        "m-0 text-start font-mono whitespace-nowrap",
                        broken && "text-error line-through dark:text-red-400"
                      )}
                    >
                      {prev ? short(prev[i]) : "…"}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5 rounded-lg bg-background-highlight px-3 py-2">
                    <dt className="font-bold text-body-medium">
                      {t("page-courses-widget-chain-hash")}
                    </dt>
                    <dd
                      dir="ltr"
                      className="m-0 text-start font-mono whitespace-nowrap"
                    >
                      {shownHashes ? short(shownHashes[i]) : "…"}
                    </dd>
                  </div>
                </dl>

                {broken && (
                  <Button
                    variant="ghost"
                    onClick={() => relink(i)}
                    className={cn(chunkyButton, "max-sm:w-full sm:self-start")}
                  >
                    <Wrench />
                    {t("page-courses-widget-chain-relink")}
                  </Button>
                )}
              </div>
            </li>
          )
        })}
      </ol>
      <p
        role="status"
        className={cn(
          "m-0 min-h-6",
          repaired
            ? "text-green-700 dark:text-green-400"
            : "text-error dark:text-red-400"
        )}
      >
        {repaired
          ? t("page-courses-widget-chain-repaired")
          : brokenSomewhere
            ? t("page-courses-widget-chain-tampered")
            : ""}
      </p>
    </WidgetShell>
  )
}

export default ChainTamperWidget
