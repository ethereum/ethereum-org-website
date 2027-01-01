"use client"

import { useMemo, useState } from "react"
import { Play } from "lucide-react"
import { useTranslations } from "next-intl"

import { useDiagramInView } from "@/components/Diagrams/diagram-hover"
import {
  DiagramCaption,
  DiagramCountUp,
  DiagramPresets,
  DiagramReadout,
  DiagramTransport,
  InteractiveDiagram,
  useDiagramFormat,
  useDiagramText,
} from "@/components/Diagrams/interactive-diagram"
import { useStepPlayer } from "@/components/Diagrams/use-step-player"

import { normalizeIntlSpaces } from "@/lib/utils/intl"

import type { GasperFinalityDiagramProps } from "."
import {
  EPOCH_NAMES,
  GASPER_FINALITY_LAST_STEP,
  GASPER_FINALITY_PARTS,
  GASPER_FINALITY_PRESET_IDS,
  type GasperFinalityPart,
  type GasperFinalityPresetId,
  type GasperFinalityView,
  getGasperFinalityValues,
  getGasperFinalityView,
} from "./model"
import GasperFinalityRig from "./rig"

/**
 * Casper FFG, epoch by epoch: the attesting stake per epoch against the
 * two-thirds line, and the checkpoints it justifies and finalizes.
 */
export function GasperFinalityPlayer({
  initialPreset = "healthy",
  initialStep = 0,
  fig,
  className,
}: GasperFinalityDiagramProps) {
  const t = useTranslations("component-diagrams")
  const format = useDiagramFormat()
  const text = useDiagramText()
  // Spaces normalized, so server and client render the same.
  const percent = (value: number) =>
    normalizeIntlSpaces(
      text.number(value / 100, { style: "percent", maximumFractionDigits: 0 })
    )
  const inView = useDiagramInView<HTMLDivElement>()

  const [presetId, setPresetId] =
    useState<GasperFinalityPresetId>(initialPreset)
  const { step, isRunning, run, reset, transport } = useStepPlayer({
    last: GASPER_FINALITY_LAST_STEP,
    initial: initialStep,
    // Long enough for the epoch to fill and its end boundary to resolve.
    dwellMs: 3200,
    dwellReducedMs: 3200,
    paused: !inView.visible,
  })
  const view = useMemo(
    () => getGasperFinalityView(presetId, step),
    [presetId, step]
  )

  const shared = useMemo(() => getGasperFinalityValues(text), [text])
  const valuesFor = (v: GasperFinalityView) => ({
    ...shared,
    step: format(v.step),
    epoch: EPOCH_NAMES[v.step],
    source: v.linkFormed ? EPOCH_NAMES[v.step - 1] : v.lastJustified,
    share: v.share === null ? "" : percent(v.share),
    justified: v.lastJustified,
    finalized: v.lastFinalized,
  })
  const captionFor = (v: GasperFinalityView) =>
    t(`gasper-finality-step-${v.key}`, valuesFor(v))
  const statusKey = view.key.split("-")[0]

  const { labels, definitions, parts } = useMemo(() => {
    const labels = {} as Record<GasperFinalityPart, string>
    const definitions = {} as Record<GasperFinalityPart, string>
    for (const part of GASPER_FINALITY_PARTS) {
      labels[part] = t(`gasper-finality-label-${part}`)
      definitions[part] = t(`gasper-finality-definition-${part}`, shared)
    }
    const parts = Object.fromEntries(
      GASPER_FINALITY_PARTS.map((part) => [
        part,
        { label: labels[part], definition: definitions[part] },
      ])
    )
    return { labels, definitions, parts }
  }, [t, shared])

  const allCaptions = Array.from(
    { length: GASPER_FINALITY_LAST_STEP + 1 },
    (_, i) => captionFor(getGasperFinalityView(presetId, i))
  )
  const none = t("gasper-finality-readout-none")

  return (
    <InteractiveDiagram
      className={className}
      caption={t("gasper-finality-caption")}
      description={t("gasper-finality-description", shared)}
      fig={fig}
      title={t("gasper-finality-title")}
      status={t(`gasper-finality-status-${statusKey}`, valuesFor(view))}
      parts={parts}
      legend={[
        { hue: "entity", label: t("gasper-finality-legend-entity") },
        { hue: "neutral", label: t("gasper-finality-legend-neutral") },
      ]}
      inViewRef={inView.ref}
      paused={!inView.visible}
      illustration={
        <GasperFinalityRig
          view={view}
          runKey={`${presetId}-${view.step}`}
          labels={labels}
          definitions={definitions}
        />
      }
      presets={
        <DiagramPresets
          options={GASPER_FINALITY_PRESET_IDS.map((id) => ({
            id,
            label: t(`gasper-finality-preset-${id}`),
          }))}
          value={presetId}
          onChange={(id) => {
            setPresetId(id)
            reset()
          }}
          eventAction="gasper-finality preset"
        />
      }
      transport={
        <DiagramTransport
          primary={{
            label: t("gasper-finality-run"),
            icon: <Play />,
            onClick: run,
            disabled: isRunning,
          }}
          {...transport}
          eventAction="gasper-finality transport"
        />
      }
      stepCaption={
        <DiagramCaption current={captionFor(view)} all={allCaptions} />
      }
      readout={
        <DiagramReadout
          label={t("gasper-finality-readout-label")}
          rows={[
            {
              label: t("gasper-finality-readout-epoch"),
              value: EPOCH_NAMES[view.step],
            },
            {
              label: t("gasper-finality-readout-share"),
              value:
                view.share === null ? (
                  none
                ) : (
                  <DiagramCountUp
                    value={view.share}
                    delay={200}
                    format={percent}
                  />
                ),
            },
            {
              label: t("gasper-finality-readout-justified"),
              value: view.lastJustified,
            },
            {
              label: t("gasper-finality-readout-finalized"),
              value: view.lastFinalized,
            },
          ]}
        />
      }
    />
  )
}
