"use client"

import { useMemo, useState } from "react"
import { Swords } from "lucide-react"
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

import type { ExAnteReorgDiagramProps } from "."
import {
  EX_ANTE_REORG_LAST_STEP,
  EX_ANTE_REORG_PARTS,
  EX_ANTE_REORG_PRESET_IDS,
  type ExAnteReorgPart,
  type ExAnteReorgPresetId,
  type ExAnteReorgView,
  getExAnteReorgValues,
  getExAnteReorgView,
} from "./model"
import ExAnteReorgRig from "./rig"

export function ExAnteReorgPlayer({
  initialPreset = "no-boost",
  initialStep = 0,
  fig,
  className,
}: ExAnteReorgDiagramProps) {
  const t = useTranslations("component-diagrams")
  const format = useDiagramFormat()
  const text = useDiagramText()
  const inView = useDiagramInView<HTMLDivElement>()

  const [presetId, setPresetId] = useState<ExAnteReorgPresetId>(initialPreset)
  const { step, isRunning, run, reset, transport } = useStepPlayer({
    last: EX_ANTE_REORG_LAST_STEP,
    initial: initialStep,
    paused: !inView.visible,
  })
  const view = useMemo(
    () => getExAnteReorgView(presetId, step),
    [presetId, step]
  )

  const shared = useMemo(() => getExAnteReorgValues(text), [text])
  const valuesFor = (v: ExAnteReorgView) => ({
    ...shared,
    step: format(v.step),
    votesB: format(v.votesB),
    votesC: format(v.votesC),
  })
  const captionFor = (v: ExAnteReorgView) =>
    t(`ex-ante-reorg-step-${v.key}`, valuesFor(v))
  const none = t("ex-ante-reorg-readout-none")

  const { labels, definitions, parts } = useMemo(() => {
    const labels = {} as Record<ExAnteReorgPart, string>
    const definitions = {} as Record<ExAnteReorgPart, string>
    // The tanks reuse the readout's names and share one definition.
    const labelKey = (part: ExAnteReorgPart) =>
      part === "votes-b" || part === "votes-c"
        ? `ex-ante-reorg-readout-${part}`
        : `ex-ante-reorg-label-${part}`
    const definitionKey = (part: ExAnteReorgPart) =>
      part === "votes-b" || part === "votes-c"
        ? "ex-ante-reorg-definition-weight"
        : `ex-ante-reorg-definition-${part}`
    for (const part of EX_ANTE_REORG_PARTS) {
      labels[part] = t(labelKey(part))
      definitions[part] = t(definitionKey(part), shared)
    }
    const parts = Object.fromEntries(
      EX_ANTE_REORG_PARTS.map((part) => [
        part,
        { label: labels[part], definition: definitions[part] },
      ])
    )
    return { labels, definitions, parts }
  }, [t, shared])

  const allCaptions = Array.from(
    { length: EX_ANTE_REORG_LAST_STEP + 1 },
    (_, i) => captionFor(getExAnteReorgView(presetId, i))
  )

  return (
    <InteractiveDiagram
      className={className}
      caption={t("ex-ante-reorg-caption")}
      description={t("ex-ante-reorg-description", shared)}
      fig={fig}
      title={t("ex-ante-reorg-title")}
      status={t(`ex-ante-reorg-status-${view.key}`)}
      parts={parts}
      legend={[
        { hue: "entity", label: t("ex-ante-reorg-legend-entity") },
        { hue: "neutral", label: t("diagram-legend-structure") },
      ]}
      inViewRef={inView.ref}
      paused={!inView.visible}
      illustration={
        <ExAnteReorgRig
          view={view}
          runKey={`${presetId}-${view.step}`}
          labels={labels}
          definitions={definitions}
        />
      }
      presets={
        <DiagramPresets
          options={EX_ANTE_REORG_PRESET_IDS.map((id) => ({
            id,
            label: t(`ex-ante-reorg-preset-${id}`),
          }))}
          value={presetId}
          onChange={(id) => {
            setPresetId(id)
            reset()
          }}
          eventAction="ex-ante-reorg preset"
        />
      }
      transport={
        <DiagramTransport
          primary={{
            label: t("ex-ante-reorg-run"),
            icon: <Swords />,
            onClick: run,
            disabled: isRunning,
          }}
          {...transport}
          eventAction="ex-ante-reorg transport"
        />
      }
      stepCaption={
        <DiagramCaption current={captionFor(view)} all={allCaptions} />
      }
      readout={
        <DiagramReadout
          label={t("ex-ante-reorg-readout-label")}
          rows={[
            {
              label: t("ex-ante-reorg-readout-votes-b"),
              value: <DiagramCountUp value={view.votesB} />,
            },
            {
              label: t("ex-ante-reorg-readout-votes-c"),
              value: <DiagramCountUp value={view.votesC} />,
            },
            {
              label: t("ex-ante-reorg-readout-boost"),
              value: view.boost ? format(view.boost) : none,
            },
            {
              label: t("ex-ante-reorg-readout-head"),
              value: t("ex-ante-reorg-block", { name: view.head }),
            },
            {
              label: t("ex-ante-reorg-readout-orphaned"),
              value: view.orphaned
                ? t("ex-ante-reorg-block", {
                    name: view.orphaned === "b" ? "B" : "C",
                  })
                : none,
            },
          ]}
        />
      }
    />
  )
}
