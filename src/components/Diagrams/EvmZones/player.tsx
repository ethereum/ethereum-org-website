"use client"

import { useMemo } from "react"
import { Play } from "lucide-react"
import { useTranslations } from "next-intl"

import { useDiagramInView } from "@/components/Diagrams/diagram-hover"
import {
  DiagramCaption,
  DiagramReadout,
  DiagramTransport,
  InteractiveDiagram,
  useDiagramFormat,
  useDiagramText,
} from "@/components/Diagrams/interactive-diagram"
import { useStepPlayer } from "@/components/Diagrams/use-step-player"

import type { EvmZonesDiagramProps } from "."
import {
  EVM_ZONE_OF,
  EVM_ZONES_LAST_STEP,
  EVM_ZONES_PARTS,
  EVM_ZONES_STEPS,
  type EvmZonesPart,
  getEvmZonesValues,
  getEvmZonesView,
  STACK_DEPTH,
} from "./model"
import EvmZonesRig from "./rig"

export function EvmZonesPlayer({
  initialStep = 0,
  fig,
  className,
}: EvmZonesDiagramProps) {
  const t = useTranslations("component-diagrams")
  const format = useDiagramFormat()
  const text = useDiagramText()
  const inView = useDiagramInView<HTMLDivElement>()
  const { step, isRunning, run, transport } = useStepPlayer({
    last: EVM_ZONES_LAST_STEP,
    initial: initialStep,
    paused: !inView.visible,
  })
  const view = useMemo(() => getEvmZonesView(step), [step])

  const { labels, definitions, parts } = useMemo(() => {
    const labels = {} as Record<EvmZonesPart, string>
    const definitions = {} as Record<EvmZonesPart, string>
    for (const part of EVM_ZONES_PARTS) {
      labels[part] = t(`evm-zones-label-${part}`)
      // Each part's one-line definition, then the zone it belongs to.
      definitions[part] = t("evm-zones-definition-with-zone", {
        definition: t(`evm-zones-definition-${part}`, {
          depth: format(STACK_DEPTH),
        }),
        zone: t(`evm-zones-zone-${EVM_ZONE_OF[part]}`),
      })
    }
    const parts = Object.fromEntries(
      EVM_ZONES_PARTS.map((part) => [
        part,
        { label: labels[part], definition: definitions[part] },
      ])
    )
    return { labels, definitions, parts }
  }, [t, format])

  const captionFor = (index: number) =>
    t(`evm-zones-step-${EVM_ZONES_STEPS[index]}`, { step: format(index) })

  return (
    <InteractiveDiagram
      className={className}
      caption={t("evm-zones-caption")}
      description={t("evm-zones-description", getEvmZonesValues(text))}
      fig={fig}
      title={t("evm-zones-title")}
      status={t(`evm-zones-status-${view.motion}`)}
      parts={parts}
      legend={[
        { hue: "entity", label: t("diagram-legend-evm") },
        { hue: "gas", label: t("diagram-legend-gas") },
        { hue: "neutral", label: t("diagram-legend-structure") },
      ]}
      inViewRef={inView.ref}
      paused={!inView.visible}
      illustration={
        <EvmZonesRig
          view={view}
          runKey={`step-${view.step}`}
          labels={labels}
          definitions={definitions}
        />
      }
      transport={
        <DiagramTransport
          primary={{
            label: t("evm-zones-run"),
            icon: <Play />,
            onClick: run,
            disabled: isRunning,
          }}
          {...transport}
          eventAction="evm-zones transport"
        />
      }
      stepCaption={
        <DiagramCaption
          current={captionFor(view.step)}
          all={EVM_ZONES_STEPS.map((_, i) => captionFor(i))}
        />
      }
      readout={
        <DiagramReadout
          label={t("evm-zones-readout-label")}
          rows={[
            {
              label: t("evm-zones-readout-machine"),
              value: t(`evm-zones-machine-${view.machine}`),
            },
            {
              label: t("evm-zones-readout-code"),
              value: t(`evm-zones-code-${view.code}`),
            },
            {
              label: t("evm-zones-readout-storage"),
              value: view.storageWritten
                ? t("evm-zones-storage-written", {
                    count: 1,
                    slots: format(1),
                  })
                : t("evm-zones-storage-no-writes"),
            },
          ]}
        />
      }
    />
  )
}
