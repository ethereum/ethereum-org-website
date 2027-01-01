"use client"

import { useMemo, useState } from "react"
import { Network } from "lucide-react"
import { useTranslations } from "next-intl"

import { useDiagramInView } from "@/components/Diagrams/diagram-hover"
import {
  DiagramCaption,
  DiagramPresets,
  DiagramReadout,
  DiagramTransport,
  InteractiveDiagram,
  useDiagramFormat,
  useDiagramText,
} from "@/components/Diagrams/interactive-diagram"
import { useStepPlayer } from "@/components/Diagrams/use-step-player"

import type { NodeNetworksDiagramProps } from "."
import {
  getNodeNetworksValues,
  getNodeNetworksView,
  NODE_NETWORKS_PRESETS,
  NODE_NETWORKS_STEPS,
  nodeNetworksLastStep,
  type NodeNetworksPreset,
} from "./model"
import NodeClientsRig from "./rig"
import { useNodeParts } from "./use-node-parts"

/**
 * The networking-layer schematics' replacement, on the shared node drawing:
 * receiving a block and proposing one, step by step, with the network each
 * step uses.
 */
export function NodeNetworksPlayer({
  initialPreset = "receive",
  initialStep = 0,
  fig,
  className,
}: NodeNetworksDiagramProps) {
  const t = useTranslations("component-diagrams")
  const format = useDiagramFormat()
  const text = useDiagramText()
  const inView = useDiagramInView<HTMLDivElement>()
  const [preset, setPreset] = useState<NodeNetworksPreset>(initialPreset)
  const last = nodeNetworksLastStep(preset)
  const { step, isRunning, run, reset, transport } = useStepPlayer({
    last,
    initial: initialStep,
    paused: !inView.visible,
  })
  const view = useMemo(() => getNodeNetworksView(preset, step), [preset, step])
  const { labels, definitions, parts } = useNodeParts()

  const steps = NODE_NETWORKS_STEPS[preset]
  const captionFor = (index: number) =>
    t(`node-clients-networks-step-${steps[index]}`, { step: format(index) })
  const none = t("node-clients-readout-none")

  return (
    <InteractiveDiagram
      className={className}
      caption={t("node-clients-networks-caption")}
      description={t(
        "node-clients-networks-description",
        getNodeNetworksValues(text)
      )}
      fig={fig}
      title={t("node-clients-networks-title")}
      status={t(`node-clients-networks-status-${view.motion}`)}
      parts={parts}
      legend={[
        { hue: "entity", label: t("node-clients-legend-clients") },
        { hue: "neutral", label: t("diagram-legend-structure") },
      ]}
      inViewRef={inView.ref}
      paused={!inView.visible}
      illustration={
        <NodeClientsRig
          view={view}
          runKey={`${preset}-${view.step}`}
          labels={labels}
          definitions={definitions}
        />
      }
      presets={
        <DiagramPresets
          options={NODE_NETWORKS_PRESETS.map((id) => ({
            id,
            label: t(`node-clients-networks-preset-${id}`),
          }))}
          value={preset}
          onChange={(id) => {
            setPreset(id)
            reset()
          }}
          eventAction="node-networks preset"
        />
      }
      transport={
        <DiagramTransport
          primary={{
            label: t(`node-clients-networks-run-${preset}`),
            icon: <Network />,
            onClick: run,
            disabled: isRunning,
          }}
          {...transport}
          eventAction="node-networks transport"
        />
      }
      stepCaption={
        <DiagramCaption
          current={captionFor(view.step)}
          all={steps.map((_, i) => captionFor(i))}
        />
      }
      readout={
        <DiagramReadout
          label={t("node-clients-readout-network-label")}
          rows={[
            {
              label: t("node-clients-readout-network"),
              value: view.network
                ? t(`node-clients-network-${view.network}`)
                : none,
            },
            {
              label: t("node-clients-readout-message"),
              // Code, never translated.
              value: view.message ?? none,
              code: true,
            },
          ]}
        />
      }
    />
  )
}
