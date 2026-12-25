"use client"

import { useMemo } from "react"
import { History } from "lucide-react"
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

import type { PortalHistoryDiagramProps } from "."
import {
  getPortalHistoryValues,
  getPortalHistoryView,
  PORTAL_HISTORY_LAST_STEP,
  PORTAL_HISTORY_PARTS,
  PORTAL_HISTORY_STEPS,
  type PortalHistoryPart,
  RECEIPTS_ROOT,
} from "./model"
import PortalHistoryRig from "./rig"

/**
 * The portal-network-devp2p-libp2p.png replacement: a History network lookup
 * for an old block's receipts, checked against the header the client kept.
 */
export function PortalHistoryPlayer({
  initialStep = 0,
  fig,
  className,
}: PortalHistoryDiagramProps) {
  const t = useTranslations("component-diagrams")
  const format = useDiagramFormat()
  const text = useDiagramText()
  const inView = useDiagramInView<HTMLDivElement>()
  const { step, isRunning, run, transport } = useStepPlayer({
    last: PORTAL_HISTORY_LAST_STEP,
    initial: initialStep,
    paused: !inView.visible,
  })
  const view = useMemo(() => getPortalHistoryView(step), [step])

  const { labels, definitions, parts } = useMemo(() => {
    const labels = {} as Record<PortalHistoryPart, string>
    const definitions = {} as Record<PortalHistoryPart, string>
    for (const part of PORTAL_HISTORY_PARTS) {
      labels[part] = t(`portal-history-label-${part}`)
      definitions[part] = t(`portal-history-definition-${part}`)
    }
    const parts = Object.fromEntries(
      PORTAL_HISTORY_PARTS.map((part) => [
        part,
        { label: labels[part], definition: definitions[part] },
      ])
    )
    return { labels, definitions, parts }
  }, [t])

  const values = getPortalHistoryValues(text)
  const captionFor = (index: number) =>
    t(`portal-history-step-${PORTAL_HISTORY_STEPS[index]}`, {
      ...values,
      step: format(index),
    })
  const none = t("portal-history-readout-none")

  return (
    <InteractiveDiagram
      className={className}
      caption={t("portal-history-caption")}
      description={t("portal-history-description", values)}
      fig={fig}
      title={t("portal-history-title")}
      status={t(`portal-history-status-${view.motion}`, values)}
      parts={parts}
      legend={[
        { hue: "entity", label: t("portal-history-legend-entity") },
        { hue: "neutral", label: t("diagram-legend-structure") },
      ]}
      inViewRef={inView.ref}
      paused={!inView.visible}
      illustration={
        <PortalHistoryRig
          view={view}
          runKey={`step-${view.step}`}
          labels={labels}
          definitions={definitions}
        />
      }
      transport={
        <DiagramTransport
          primary={{
            label: t("portal-history-run"),
            icon: <History />,
            onClick: run,
            disabled: isRunning,
          }}
          {...transport}
          eventAction="portal-history transport"
        />
      }
      stepCaption={
        <DiagramCaption
          current={captionFor(view.step)}
          all={PORTAL_HISTORY_STEPS.map((_, i) => captionFor(i))}
        />
      }
      readout={
        <DiagramReadout
          label={t("portal-history-readout-label")}
          rows={[
            {
              label: t("portal-history-readout-block"),
              value: view.located ? values.block : none,
            },
            {
              label: t("portal-history-readout-message"),
              // Code, never translated.
              value: view.message ?? none,
              code: !!view.message,
            },
            {
              label: t("portal-history-readout-checked"),
              value: view.verified ? RECEIPTS_ROOT : none,
              code: view.verified,
            },
          ]}
        />
      }
    />
  )
}
