"use client"

import {
  type ComponentType,
  type SVGProps,
  useEffect,
  useId,
  useRef,
  useState,
} from "react"
import { Check, CornerDownLeft } from "lucide-react"
import { useTranslations } from "next-intl"

import { cn } from "@/lib/utils/cn"

import { courseText } from "../theme"

import DraggableTile, { draggableTileClasses } from "./draggable-tile"
import type { WidgetProps } from "./types"
import WidgetShell, { StepHint } from "./widget-shell"

/**
 * One skin of the sort puzzle. Strings: `page-courses-widget-{name}-pool`,
 * `-bucket-{id}`, `-item-{id}`, `-hint` (with `{count}` wrong) and `-hit`;
 * the controls' own strings are shared (`page-courses-widget-sort-*`).
 */
export interface SortConfig {
  name: string
  buckets: readonly {
    id: string
    Icon: ComponentType<SVGProps<SVGSVGElement>>
  }[]
  /** Fixed, mixed order, so server and client render the same pool */
  items: readonly { id: string; bucket: string }[]
}

const POOL = "pool"
type Placement = Partial<Record<string, string>>

/**
 * Drag a card onto a group, or tap it and then tap the group. Every control
 * is a native button, so drag is never required.
 */
const SortWidget = ({
  config: { name, buckets, items },
  onAnswer,
  locked,
  reveal,
}: WidgetProps & { config: SortConfig }) => {
  const t = useTranslations("page-courses")
  const baseId = useId()
  const hintId = `${baseId}-hint`
  const poolRef = useRef<HTMLUListElement>(null)
  const sortedRef = useRef<HTMLParagraphElement>(null)
  const [own, setPlacement] = useState<Placement>({})
  const placement: Placement = reveal
    ? Object.fromEntries(items.map(({ id, bucket }) => [id, bucket]))
    : own
  const [selected, setSelected] = useState<string | null>(null)
  const [announcement, setAnnouncement] = useState("")
  const [hover, setHover] = useState<string | null>(null)
  // Placing or returning a card unmounts the focused button; move focus to
  // the returned card or the next one in the pool so it isn't lost. Once
  // the pool is empty, the "all sorted" note takes it, so Enter still
  // reaches the footer's Check
  const refocus = useRef<string | null>(null)

  const itemLabel = (id: string) => t(`page-courses-widget-${name}-item-${id}`)
  const bucketLabel = (id: string) =>
    t(`page-courses-widget-${name}-bucket-${id}`)
  const pool = items.filter(({ id }) => !placement[id])

  useEffect(() => {
    const target = refocus.current
    if (!target) return
    refocus.current = null
    const next = poolRef.current
      ? poolRef.current.querySelector<HTMLButtonElement>(
          target === POOL ? "button" : `[data-item="${target}"]`
        )
      : sortedRef.current
    next?.focus()
  }, [placement])

  const commit = (next: Placement) => {
    setPlacement(next)
    const placed = items.filter(({ id }) => next[id])
    if (placed.length < items.length) return onAnswer(null)
    const wrong = items.filter(({ id, bucket }) => next[id] !== bucket).length
    onAnswer({
      correct: wrong === 0,
      hint: t(`page-courses-widget-${name}-hint`, { count: wrong }),
    })
  }

  const select = (id: string) => {
    const next = selected === id ? null : id
    setSelected(next)
    setAnnouncement(
      next
        ? t("page-courses-widget-sort-selected", { item: itemLabel(next) })
        : ""
    )
  }

  const place = (id: string, bucket: string) => {
    refocus.current = POOL
    commit({ ...placement, [id]: bucket })
    setAnnouncement(
      t("page-courses-widget-sort-placed", {
        item: itemLabel(id),
        group: bucketLabel(bucket),
      })
    )
    setSelected(null)
  }

  const unplace = (id: string) => {
    const next = { ...placement }
    delete next[id]
    refocus.current = id
    commit(next)
    setAnnouncement(
      t("page-courses-widget-sort-returned", { item: itemLabel(id) })
    )
  }

  // Dropping on the pool returns a card; on a group, places or moves it
  const drop = (id: string, target: string) => {
    if (target === POOL) return placement[id] && unplace(id)
    if (placement[id] !== target) place(id, target)
  }

  return (
    <WidgetShell>
      <StepHint id={hintId}>
        {t("page-courses-widget-sort-instructions")}
      </StepHint>

      <div
        data-drop-target={POOL}
        className={cn(
          "flex flex-col gap-2 rounded-2xl transition-[box-shadow]",
          hover === POOL && "ring-4 ring-(--course-soft)"
        )}
      >
        <p className="m-0 text-sm font-bold tracking-wide text-body-medium uppercase">
          {t(`page-courses-widget-${name}-pool`)}
        </p>
        {pool.length ? (
          <ul ref={poolRef} className="m-0 flex list-none flex-col gap-2">
            {pool.map(({ id }) => (
              <li key={id} className="m-0">
                <DraggableTile
                  disabled={locked}
                  data-item={id}
                  aria-pressed={selected === id}
                  aria-describedby={hintId}
                  onClick={() => select(id)}
                  onPlace={(target) => drop(id, target)}
                  onHover={setHover}
                  className={cn(
                    draggableTileClasses,
                    selected === id &&
                      "border-(--course) bg-(--course-soft) hover:bg-(--course-soft)"
                  )}
                >
                  {itemLabel(id)}
                </DraggableTile>
              </li>
            ))}
          </ul>
        ) : (
          <p
            ref={sortedRef}
            tabIndex={-1}
            className="m-0 rounded-2xl border-2 border-dashed border-border p-3 text-body-medium outline-none"
          >
            {t("page-courses-widget-sort-pool-empty")}
          </p>
        )}
      </div>

      {/* Stacked rows, not columns: the long cards need the width */}
      <div className="flex flex-col gap-3">
        {buckets.map(({ id: bucket, Icon }) => {
          const placed = items.filter(({ id }) => placement[id] === bucket)
          const target = !locked && (selected || hover === bucket)
          return (
            <section
              key={bucket}
              data-drop-target={bucket}
              aria-labelledby={`${baseId}-${bucket}`}
              className={cn(
                "relative flex min-h-24 flex-col gap-2 rounded-2xl border-2 border-dashed border-border bg-background p-3 transition-[border-color,box-shadow]",
                target && "border-(--course)",
                hover === bucket && "ring-4 ring-(--course-soft)"
              )}
            >
              {/* The whole group is the tap target once a card is picked */}
              {selected && !locked && (
                <button
                  type="button"
                  aria-label={t("page-courses-widget-sort-place", {
                    group: bucketLabel(bucket),
                  })}
                  onClick={() => place(selected, bucket)}
                  className="absolute inset-0 cursor-pointer rounded-2xl hover:bg-(--course-softer) focus-visible:outline-4 focus-visible:outline-(--course-soft)"
                />
              )}
              <h3
                id={`${baseId}-${bucket}`}
                className="pointer-events-none relative m-0 flex items-start gap-2 text-md font-bold"
              >
                <Icon
                  className={cn("mt-0.5 size-5 shrink-0", courseText)}
                  aria-hidden
                />
                {bucketLabel(bucket)}
              </h3>
              <ul className="pointer-events-none relative m-0 flex list-none flex-col gap-2">
                {placed.map(({ id }) => (
                  <li key={id} className="pointer-events-auto m-0">
                    <DraggableTile
                      disabled={locked}
                      aria-describedby={hintId}
                      // With a card picked, a tap anywhere in the group drops it here
                      onClick={() =>
                        selected ? place(selected, bucket) : unplace(id)
                      }
                      onPlace={(target) => drop(id, target)}
                      onHover={setHover}
                      className={cn(
                        draggableTileClasses,
                        "text-sm",
                        locked &&
                          "border-success bg-success-light dark:bg-success-dark"
                      )}
                    >
                      <span className="flex-1">{itemLabel(id)}</span>
                      {locked ? (
                        <Check
                          className="size-4 shrink-0 text-green-700 dark:text-green-400"
                          aria-hidden
                        />
                      ) : (
                        <CornerDownLeft
                          className="size-4 shrink-0 text-body-medium rtl:-scale-x-100"
                          aria-hidden
                        />
                      )}
                    </DraggableTile>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>

      <p role="status" className="sr-only">
        {announcement}
      </p>

      {locked && (
        <p className="m-0 text-green-700 dark:text-green-400">
          {t(`page-courses-widget-${name}-hit`)}
        </p>
      )}
    </WidgetShell>
  )
}

export default SortWidget
