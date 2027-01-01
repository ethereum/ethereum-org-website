"use client"

import { useMemo, useState } from "react"
import { PenLine } from "lucide-react"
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

import type { AttestationsDiagramProps } from "."
import {
  ATTESTATION_SUBNET_COUNT,
  ATTESTATIONS_LAST_STEP,
  ATTESTATIONS_PARTS,
  ATTESTATIONS_PRESET_IDS,
  type AttestationsPart,
  type AttestationsPresetId,
  type AttestationsView,
  COMMITTEE_BITS,
  getAttestationsValues,
  getAttestationsView,
} from "./model"
import AttestationsRig from "./rig"

/**
 * The attestation_schematic.png replacement: two committees' attestations
 * from signing to inclusion. Validators sign, the attestations travel on
 * their committee's subnet to its aggregator, the aggregates spread through
 * the beacon nodes, and a proposer includes them, one or two slots later.
 */
export function AttestationsPlayer({
  initialPreset = "on-time",
  initialStep = 0,
  fig,
  className,
}: AttestationsDiagramProps) {
  const t = useTranslations("component-diagrams")
  const format = useDiagramFormat()
  const text = useDiagramText()
  const inView = useDiagramInView<HTMLDivElement>()

  const [presetId, setPresetId] = useState<AttestationsPresetId>(initialPreset)
  const { step, isRunning, run, reset, transport } = useStepPlayer({
    last: ATTESTATIONS_LAST_STEP,
    initial: initialStep,
    paused: !inView.visible,
  })
  const view = useMemo(
    () => getAttestationsView(presetId, step),
    [presetId, step]
  )

  const delayText = (delay: number) =>
    t("attestations-delay", { count: delay, delay: format(delay) })
  const bitsText = (bits: readonly number[]) => bits.map(format).join("")
  const none = t("attestations-readout-none")

  const valuesFor = (v: AttestationsView) => ({
    step: format(v.step),
    delay: v.inclusionDelay === null ? none : delayText(v.inclusionDelay),
    zero: format(0),
  })

  const { labels, definitions, parts } = useMemo(() => {
    const labels = {} as Record<AttestationsPart, string>
    const definitions = {} as Record<AttestationsPart, string>
    for (const part of ATTESTATIONS_PARTS) {
      labels[part] = t(`attestations-label-${part}`)
      definitions[part] = t(`attestations-definition-${part}`, {
        count: format(ATTESTATION_SUBNET_COUNT),
      })
    }
    const parts = Object.fromEntries(
      ATTESTATIONS_PARTS.map((part) => [
        part,
        { label: labels[part], definition: definitions[part] },
      ])
    )
    return { labels, definitions, parts }
  }, [t, format])

  const allCaptions = Array.from(
    { length: ATTESTATIONS_LAST_STEP + 1 },
    (_, i) => {
      const v = getAttestationsView(presetId, i)
      return t(`attestations-step-${v.key}`, valuesFor(v))
    }
  )

  return (
    <InteractiveDiagram
      className={className}
      caption={t("attestations-caption")}
      description={t("attestations-description", getAttestationsValues(text))}
      fig={fig}
      title={t("attestations-title")}
      status={t(`attestations-status-${view.key}`)}
      parts={parts}
      legend={[
        { hue: "entity", label: t("attestations-legend-validators") },
        { hue: "neutral", label: t("diagram-legend-structure") },
      ]}
      inViewRef={inView.ref}
      paused={!inView.visible}
      illustration={
        <AttestationsRig
          view={view}
          runKey={`${presetId}-${view.step}`}
          labels={labels}
          definitions={definitions}
        />
      }
      presets={
        <DiagramPresets
          options={ATTESTATIONS_PRESET_IDS.map((id) => ({
            id,
            label: t(`attestations-preset-${id}`),
          }))}
          value={presetId}
          onChange={(id) => {
            setPresetId(id)
            reset()
          }}
          eventAction="attestations preset"
        />
      }
      transport={
        <DiagramTransport
          primary={{
            label: t("attestations-run"),
            icon: <PenLine />,
            onClick: run,
            disabled: isRunning,
          }}
          {...transport}
          eventAction="attestations transport"
        />
      }
      stepCaption={
        <DiagramCaption
          current={t(`attestations-step-${view.key}`, valuesFor(view))}
          all={allCaptions}
        />
      }
      readout={
        <DiagramReadout
          label={t("attestations-readout-label")}
          rows={[
            {
              label: t("attestations-readout-signed"),
              value: <DiagramCountUp value={view.signed} />,
            },
            {
              label: t("attestations-readout-aggregates"),
              value: <DiagramCountUp value={view.aggregates} />,
            },
            {
              label: t("attestations-readout-block"),
              value: <DiagramCountUp value={view.blockAttestations} />,
            },
            {
              label: t("attestations-readout-bits-a"),
              value: view.bitsShown ? bitsText(COMMITTEE_BITS.a) : none,
            },
            {
              label: t("attestations-readout-bits-b"),
              value: view.bitsShown ? bitsText(COMMITTEE_BITS.b) : none,
            },
            {
              label: t("attestations-readout-delay"),
              value: valuesFor(view).delay,
            },
          ]}
        />
      }
    />
  )
}
