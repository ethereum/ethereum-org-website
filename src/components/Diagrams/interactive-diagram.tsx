"use client"

import { type ReactNode, type Ref, useId, useMemo } from "react"
import { RotateCcw } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"

import { ChevronNext, ChevronPrev } from "@/components/Chevron"
import { Button } from "@/components/ui/buttons/Button"
import { RadioGroup, RadioGroupSegment } from "@/components/ui/radio-group"

import { cn } from "@/lib/utils/cn"
import { trackCustomEvent } from "@/lib/utils/matomo"
import { numberFormat } from "@/lib/utils/numbers"

import { DiagramStage } from "./anatomy/stage"
import { anatomyFill, type AnatomyHue } from "./anatomy/tokens"
import { useCountUp } from "./anatomy/use-count-up"
import { DiagramFigure } from "./diagram-figure"
import {
  DiagramHoverProvider,
  useDiagramHover,
  useHoverTargets,
} from "./diagram-hover"

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion"
import { createDiagramText } from "@/lib/md/diagram-text"

/*
 * The shell every interactive diagram uses, so controls and framing sit in
 * the same places everywhere. One card holds the illustration and a panel;
 * from a 640px card width the panel (15rem) sits on the inline-end side,
 * narrower it stacks under the illustration.
 *
 * Illustration column, top to bottom: the figure header ("Fig. N", title, in
 * small caps), the drawing, a status line (the step, or the hovered
 * part's definition) and a legend of the role colours. The step text and
 * the legend are optional, for simple figures the caption already explains.
 * Panel, top to bottom: presets ("Choose scenario"), transport (primary
 * action, then previous / "Step x of n" / next / reset), caption, readout.
 *
 * Hover and focus are built in (see diagram-hover.tsx). Pass `inViewRef`
 * and `paused` from `useDiagramInView` so animations hold while the diagram
 * is off screen.
 */

export interface DiagramPartText {
  label: ReactNode
  definition: ReactNode
}

export interface DiagramLegendItem {
  hue: AnatomyHue
  label: ReactNode
}

export interface InteractiveDiagramProps {
  /** What the diagram shows, centred under the card as the figcaption. */
  caption: ReactNode
  /** Screen-reader description of the whole figure. */
  description: ReactNode
  /**
   * Figure number on the page: shown as "Fig. N" and the figure's `#fig-N`
   * anchor. Docs pages get it automatically (`remarkFigureNumbers`).
   */
  fig?: number
  /** Overrides the "Fig. N" text, e.g. for a story with literal strings. */
  figLabel?: ReactNode
  /** Short title, shown in the figure header. */
  title: ReactNode
  illustration: ReactNode
  /** The status line at rest: what the current step does, in a few words. */
  status?: ReactNode
  /** Label and definition per part id, for the status line on hover. */
  parts: Record<string, DiagramPartText>
  legend?: DiagramLegendItem[]
  /** A `DiagramPresets`, for diagrams with example values. */
  presets?: ReactNode
  transport: ReactNode
  /** A `DiagramCaption`. */
  stepCaption: ReactNode
  /** A `DiagramReadout`. */
  readout: ReactNode
  inViewRef?: Ref<HTMLDivElement>
  /** Off screen: hold animations still. */
  paused?: boolean
  /**
   * `stacked`: the panel stays under a smaller drawing at every width, with
   * presets and transport on one row (pass them `inline`) above the caption
   * and readout. The hover definition line and "Fig. N" are left out.
   */
  layout?: "side" | "stacked"
  /** On the drawing's wrapper, e.g. a different `max-w-*`. */
  illustrationClassName?: string
  className?: string
}

export function InteractiveDiagram({
  caption,
  description,
  fig,
  figLabel,
  title,
  illustration,
  status,
  parts,
  legend,
  presets,
  transport,
  stepCaption,
  readout,
  inViewRef,
  paused,
  layout = "side",
  illustrationClassName,
  className,
}: InteractiveDiagramProps) {
  const t = useTranslations("component-diagrams")
  const format = useDiagramFormat()
  return (
    <DiagramHoverProvider>
      <DiagramFigure
        id={fig ? `fig-${fig}` : undefined}
        caption={caption}
        description={description}
        className={className}
      >
        <div ref={inViewRef} data-paused={paused ? "" : undefined}>
          <DiagramStage
            layout={layout}
            illustration={
              <DiagramIllustration
                figLabel={
                  layout === "stacked"
                    ? undefined
                    : (figLabel ??
                      (fig
                        ? t("diagram-fig", { number: format(fig) })
                        : undefined))
                }
                title={title}
                status={status}
                parts={parts}
                legend={legend}
                compact={layout === "stacked"}
                className={illustrationClassName}
              >
                {illustration}
              </DiagramIllustration>
            }
            panel={
              layout === "stacked" ? (
                <>
                  <div className="flex min-w-0 flex-col gap-4 @[640px]:flex-row @[640px]:flex-wrap @[640px]:items-end @[640px]:gap-x-6 @[640px]:gap-y-3">
                    {presets}
                    {transport}
                  </div>
                  {stepCaption}
                  {readout}
                </>
              ) : (
                <>
                  {presets}
                  {transport}
                  {stepCaption}
                  {readout}
                </>
              )
            }
          />
        </div>
      </DiagramFigure>
    </DiagramHoverProvider>
  )
}

const LEGEND_BORDER: Record<AnatomyHue, string> = {
  entity: "border-diagram-entity",
  gas: "border-diagram-gas",
  neutral: "border-diagram-line",
}

function DiagramIllustration({
  figLabel,
  title,
  status,
  parts,
  legend,
  compact,
  className,
  children,
}: Pick<
  InteractiveDiagramProps,
  "figLabel" | "title" | "status" | "parts" | "legend"
> & { compact: boolean; className?: string; children: ReactNode }) {
  const { hovered } = useDiagramHover()
  const hoverTargets = useHoverTargets()
  const part = hovered ? parts[hovered] : undefined

  return (
    <div className="flex w-full min-w-0 flex-col gap-2">
      <p className="m-0 text-sm tracking-wider text-body-medium uppercase">
        {figLabel && (
          <>
            <span className="text-body">{figLabel}</span>
            <span aria-hidden> · </span>
          </>
        )}
        {title}
      </p>
      <div
        className={cn(
          "mx-auto w-full py-1",
          compact ? "max-w-lg" : "max-w-2xl",
          className
        )}
        {...hoverTargets}
      >
        {children}
      </div>
      {/* Visual only: the step is announced by the caption, and a focused
          label carries its definition itself. Two lines are reserved, so
          nothing below moves when the text changes. */}
      {!compact && (
        <p
          aria-hidden
          className="m-0 line-clamp-2 min-h-[2lh] text-sm leading-snug text-body-medium"
        >
          {part ? (
            <>
              <span className="text-body">{part.label}</span>
              {": "}
              {part.definition}
            </>
          ) : (
            status
          )}
        </p>
      )}
      {legend && (
        <ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 text-sm text-body-medium">
          {legend.map((item) => (
            <li key={item.hue} className="m-0 flex items-center gap-1.5">
              <span
                aria-hidden
                className={cn(
                  "size-2.5 rounded-[2px] border",
                  LEGEND_BORDER[item.hue]
                )}
                style={{ background: anatomyFill(item.hue, "end", "lit") }}
              />
              {item.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/* ---------- Presets ---------- */

export interface DiagramPresetOption<T extends string> {
  id: T
  label: ReactNode
}

/**
 * "Choose scenario": a segmented radio group (one tab stop, arrow keys
 * select), a column in the side panel and a row when the panel is stacked.
 */
export function DiagramPresets<T extends string>({
  label: labelProp,
  options,
  value,
  onChange,
  inline,
  eventCategory = "Diagram",
  eventAction,
}: {
  /** Keep the segments in a row at every width, for the `stacked` layout. */
  inline?: boolean
  /** Defaults to "Choose scenario". */
  label?: ReactNode
  options: DiagramPresetOption<T>[]
  value: T
  onChange: (id: T) => void
  eventCategory?: string
  eventAction: string
}) {
  const t = useTranslations("component-diagrams")
  const label = labelProp ?? t("diagram-presets-label")
  const labelId = useId()
  return (
    <div
      className={cn(
        "flex flex-col gap-2",
        inline && "@[640px]:shrink-0 @[640px]:grow"
      )}
    >
      <span id={labelId} className="text-sm text-body-medium">
        {label}
      </span>
      <RadioGroup
        variant="segmented"
        aria-labelledby={labelId}
        value={value}
        onValueChange={(id) => {
          onChange(id as T)
          trackCustomEvent({ eventCategory, eventAction, eventName: id })
        }}
        className={cn(
          !inline && "@[640px]:flex-col @[640px]:divide-x-0 @[640px]:divide-y"
        )}
      >
        {options.map((option) => (
          <RadioGroupSegment
            key={option.id}
            value={option.id}
            className={cn(
              inline &&
                "leading-[1.2] @[640px]:flex-auto @[640px]:whitespace-nowrap"
            )}
          >
            {option.label}
          </RadioGroupSegment>
        ))}
      </RadioGroup>
    </div>
  )
}

/* ---------- Transport ---------- */

const ICON_BUTTON = "size-8 min-h-8 shrink-0 p-0"

/**
 * The primary action (full width), then one row: previous,
 * "Step x of n", next, reset. Same icons and order on every diagram.
 */
export function DiagramTransport({
  primary,
  current,
  total,
  onPrevious,
  onNext,
  onReset,
  canGoPrevious,
  canGoNext,
  canReset,
  inline,
  eventCategory = "Diagram",
  eventAction,
}: {
  /**
   * From 640px, the primary action and the step row share one row; the
   * action stretches, so the row stays edge to edge when it wraps.
   */
  inline?: boolean
  primary: {
    label: ReactNode
    icon: ReactNode
    onClick: () => void
    disabled?: boolean
  }
  /** 1 to `total` for a step, shown as "Step 2 of 4"; 0 at idle, shown as
   * "4 steps". */
  current: number
  total: number
  onPrevious: () => void
  onNext: () => void
  onReset: () => void
  canGoPrevious: boolean
  canGoNext: boolean
  canReset: boolean
  eventCategory?: string
  eventAction: string
}) {
  const t = useTranslations("component-diagrams")
  const format = useDiagramFormat()
  return (
    <div
      className={cn(
        "flex flex-col gap-2",
        inline &&
          "@[640px]:shrink-0 @[640px]:grow @[640px]:flex-row @[640px]:items-center @[640px]:gap-2"
      )}
    >
      <Button
        size="sm"
        onClick={primary.onClick}
        disabled={primary.disabled}
        className={cn(inline && "@[640px]:flex-1")}
        customEventOptions={{
          eventCategory,
          eventAction,
          eventName: "primary",
        }}
      >
        {primary.icon}
        {primary.label}
      </Button>
      <div className="flex items-center gap-1">
        <Button
          size="sm"
          variant="outline"
          aria-label={t("diagram-previous-step")}
          disabled={!canGoPrevious}
          onClick={onPrevious}
          className={ICON_BUTTON}
        >
          <ChevronPrev />
        </Button>
        <span
          className={cn(
            "min-w-0 flex-1 text-center text-sm text-body-medium tabular-nums",
            inline && "@[640px]:flex-none @[640px]:px-2"
          )}
        >
          {current > 0
            ? t("diagram-step-counter", {
                current: format(current),
                total: format(total),
              })
            : t("diagram-step-total", { count: total, total: format(total) })}
        </span>
        <Button
          size="sm"
          variant="outline"
          aria-label={t("diagram-next-step")}
          disabled={!canGoNext}
          onClick={onNext}
          className={ICON_BUTTON}
        >
          <ChevronNext />
        </Button>
        <Button
          size="sm"
          variant="outline"
          aria-label={t("diagram-reset")}
          disabled={!canReset}
          onClick={onReset}
          className={ICON_BUTTON}
        >
          <RotateCcw />
        </Button>
      </div>
    </div>
  )
}

/* ---------- Caption ---------- */

/**
 * The step caption, in a polite live region. Every caption this diagram can
 * show is laid out in the same cell as an empty sizer whose text comes from
 * CSS (`content: attr()`), so the area is as tall as its longest step and
 * nothing below it jumps, without repeating the text in the page.
 */
export function DiagramCaption({
  current,
  all,
}: {
  current: ReactNode
  /** Every caption this diagram can show (current preset), for sizing. */
  all: string[]
}) {
  return (
    <div className="grid text-sm text-body">
      <p role="status" className="col-start-1 row-start-1 m-0">
        {current}
      </p>
      {[...new Set(all)].map((text) => (
        <span
          key={text}
          aria-hidden
          data-sizer={text}
          className="invisible col-start-1 row-start-1 before:content-[attr(data-sizer)]"
        />
      ))}
    </div>
  )
}

/* ---------- Readout ---------- */

/** Compact two-column list: labels, then right-aligned tabular numbers. */
export function DiagramReadout({
  label,
  rows,
}: {
  /** Accessible name for the list; defaults to the gas readout name. */
  label?: string
  /** `code`: a long unbroken value (API path, method name) that may wrap anywhere. */
  rows: { label: ReactNode; value: ReactNode; code?: boolean }[]
}) {
  const t = useTranslations("component-diagrams")
  return (
    <dl
      aria-label={label ?? t("diagram-readout-label")}
      className="m-0 grid grid-cols-[fit-content(60%)_minmax(0,1fr)] gap-x-3 gap-y-1 border-t border-border pt-3 text-sm"
    >
      {rows.map((row, i) => (
        <div key={i} className="contents">
          <dt className="text-body-medium">{row.label}</dt>
          <dd
            className={cn(
              "m-0 text-end font-mono text-body tabular-nums",
              row.code && "[overflow-wrap:anywhere]"
            )}
          >
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

/* ---------- Numbers ---------- */

/** A memoised `numberFormat` for the current locale (arabext for Urdu). */
export function useDiagramFormat() {
  const locale = useLocale()
  return useMemo(() => {
    const formatter = numberFormat(locale)
    return (value: number) => formatter.format(value)
  }, [locale])
}

/** What a model's `get<Name>Values` formats with, in the page's locale. */
export function useDiagramText() {
  const locale = useLocale()
  const t = useTranslations("component-diagrams")
  return useMemo(() => createDiagramText(locale, t), [locale, t])
}

/**
 * A readout number that counts up with the drawing. Its own leaf, so the
 * per-frame tween re-renders only this text, not the diagram.
 */
export function DiagramCountUp({
  value,
  delay,
  format,
}: {
  value: number
  /** ms before counting starts, to follow the drawing's motion. */
  delay?: number
  /** Display format; a plain locale number by default. */
  format?: (value: number) => ReactNode
}) {
  const formatNumber = useDiagramFormat()
  const { prefersReducedMotion } = usePrefersReducedMotion()
  const shown = useCountUp(value, { delay, instant: prefersReducedMotion })
  return <>{(format ?? formatNumber)(shown)}</>
}
