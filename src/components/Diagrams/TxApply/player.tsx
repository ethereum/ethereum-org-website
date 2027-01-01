"use client"

import { useMemo } from "react"
import { Send } from "lucide-react"
import { useTranslations } from "next-intl"

import { useDiagramInView } from "@/components/Diagrams/diagram-hover"
import {
  DiagramCaption,
  DiagramCountUp,
  DiagramReadout,
  DiagramTransport,
  InteractiveDiagram,
  useDiagramFormat,
  useDiagramText,
} from "@/components/Diagrams/interactive-diagram"
import { useStepPlayer } from "@/components/Diagrams/use-step-player"

import type { TxApplyDiagramProps } from "."
import {
  getTxApplyValues,
  getTxApplyView,
  TX_APPLY_LAST_STEP,
  TX_APPLY_PARTS,
  TX_APPLY_STEPS,
  txApplyEth,
  type TxApplyPart,
} from "./model"
import TxApplyRig from "./rig"

/**
 * The tx.png replacement: a signed transaction moves the world state from t
 * to t+1. Value flows to the recipient, the fee splits into a burn and a tip,
 * and the sender's nonce goes up by one.
 */
export function TxApplyPlayer({
  initialStep = 0,
  fig,
  className,
}: TxApplyDiagramProps) {
  const t = useTranslations("component-diagrams")
  const format = useDiagramFormat()
  const text = useDiagramText()
  const inView = useDiagramInView<HTMLDivElement>()
  const { step, isRunning, run, transport } = useStepPlayer({
    last: TX_APPLY_LAST_STEP,
    initial: initialStep,
    paused: !inView.visible,
  })
  const view = useMemo(() => getTxApplyView(step), [step])

  const { eth, signedEth, signed } = useMemo(
    () => ({
      eth: (gwei: number) => txApplyEth(text, gwei),
      signedEth: (gwei: number) => txApplyEth(text, gwei, true),
      signed: (value: number) =>
        text.number(value, { signDisplay: "exceptZero" }),
    }),
    [text]
  )

  const amounts = { ...getTxApplyValues(text), step: format(view.step) }

  const { labels, definitions, parts } = useMemo(() => {
    const labels = {} as Record<TxApplyPart, string>
    const definitions = {} as Record<TxApplyPart, string>
    for (const part of TX_APPLY_PARTS) {
      labels[part] =
        part === "deck"
          ? t(
              view.stateAfter
                ? "tx-apply-label-deck-after"
                : "tx-apply-label-deck"
            )
          : t(`tx-apply-label-${part}`)
      definitions[part] = t(`tx-apply-definition-${part}`)
    }
    const parts = Object.fromEntries(
      TX_APPLY_PARTS.map((part) => [
        part,
        { label: labels[part], definition: definitions[part] },
      ])
    )
    return { labels, definitions, parts }
  }, [t, view.stateAfter])

  const captionFor = (index: number) =>
    t(`tx-apply-step-${TX_APPLY_STEPS[index]}`, {
      ...amounts,
      step: format(index),
    })

  return (
    <InteractiveDiagram
      className={className}
      caption={t("tx-apply-caption", amounts)}
      description={t("tx-apply-description", amounts)}
      fig={fig}
      title={t("tx-apply-title")}
      status={t(`tx-apply-status-${view.motion}`, amounts)}
      parts={parts}
      legend={[
        { hue: "entity", label: t("diagram-legend-accounts") },
        { hue: "gas", label: t("diagram-legend-value") },
        { hue: "neutral", label: t("diagram-legend-structure") },
      ]}
      inViewRef={inView.ref}
      paused={!inView.visible}
      illustration={
        <TxApplyRig
          view={view}
          runKey={`step-${view.step}`}
          labels={labels}
          definitions={definitions}
        />
      }
      transport={
        <DiagramTransport
          primary={{
            label: t("tx-apply-run"),
            icon: <Send />,
            onClick: run,
            disabled: isRunning,
          }}
          {...transport}
          eventAction="tx-apply transport"
        />
      }
      stepCaption={
        <DiagramCaption
          current={captionFor(view.step)}
          all={TX_APPLY_STEPS.map((_, i) => captionFor(i))}
        />
      }
      readout={
        <DiagramReadout
          label={t("tx-apply-readout-label")}
          rows={[
            {
              label: t("tx-apply-readout-sender"),
              value: (
                <DiagramCountUp
                  value={view.senderDeltaGwei}
                  format={signedEth}
                />
              ),
            },
            {
              label: t("tx-apply-readout-recipient"),
              value: (
                <DiagramCountUp
                  value={view.recipientDeltaGwei}
                  format={signedEth}
                />
              ),
            },
            {
              label: t("tx-apply-readout-burned"),
              value: (
                <DiagramCountUp
                  value={view.burnedGwei}
                  delay={600}
                  format={eth}
                />
              ),
            },
            {
              label: t("tx-apply-readout-tip"),
              value: (
                <DiagramCountUp value={view.tipGwei} delay={600} format={eth} />
              ),
            },
            {
              label: t("tx-apply-readout-nonce"),
              value: signed(view.nonceDelta),
            },
          ]}
        />
      }
    />
  )
}
