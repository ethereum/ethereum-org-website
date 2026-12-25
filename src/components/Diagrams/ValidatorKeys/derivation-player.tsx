"use client"

import { Fragment, type ReactNode, useMemo } from "react"
import { KeyRound } from "lucide-react"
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

import type { KeyDerivationDiagramProps } from "."
import {
  getKeyDerivationValues,
  getKeyDerivationView,
  KEY_DERIVATION_LAST_STEP,
  KEY_DERIVATION_STEPS,
} from "./model"
import ValidatorKeysRig from "./rig"
import { useKeyParts } from "./use-key-parts"

/** A path that may break after any slash, never inside a number. */
const breakable = (path: string): ReactNode =>
  path.split("/").map((part, i, all) => (
    <Fragment key={i}>
      {part}
      {i < all.length - 1 && (
        <>
          /<wbr />
        </>
      )}
    </Fragment>
  ))

const PARTS = [
  "mnemonic",
  "master",
  "paths",
  "validators",
  "signing",
  "withdrawal",
] as const

/**
 * The multiple-keys.png replacement, on the validator keys drawing: the
 * mnemonic becomes the master key, which derives one withdrawal key per
 * validator and, below each, that validator's signing key.
 */
export function KeyDerivationPlayer({
  initialStep = 0,
  fig,
  className,
}: KeyDerivationDiagramProps) {
  const t = useTranslations("component-diagrams")
  const format = useDiagramFormat()
  const text = useDiagramText()
  const inView = useDiagramInView<HTMLDivElement>()
  const { step, isRunning, run, transport } = useStepPlayer({
    last: KEY_DERIVATION_LAST_STEP,
    initial: initialStep,
    paused: !inView.visible,
  })
  const view = useMemo(() => getKeyDerivationView(step), [step])
  const { labels, definitions, parts } = useKeyParts(PARTS)

  const values = getKeyDerivationValues(text)
  const captionFor = (index: number) =>
    t(`validator-keys-derive-step-${KEY_DERIVATION_STEPS[index]}`, {
      ...values,
      step: format(index),
    })
  const none = t("validator-keys-readout-none")

  return (
    <InteractiveDiagram
      className={className}
      caption={t("validator-keys-derive-caption")}
      description={t("validator-keys-derive-description", values)}
      fig={fig}
      title={t("validator-keys-derive-title")}
      status={t(`validator-keys-derive-status-${view.key}`)}
      parts={parts}
      legend={[
        { hue: "entity", label: t("validator-keys-derive-legend") },
        { hue: "neutral", label: t("diagram-legend-structure") },
      ]}
      inViewRef={inView.ref}
      paused={!inView.visible}
      illustration={
        <ValidatorKeysRig
          view={view}
          runKey={`derive-${view.step}`}
          labels={labels}
          definitions={definitions}
        />
      }
      transport={
        <DiagramTransport
          primary={{
            label: t("validator-keys-derive-run"),
            icon: <KeyRound />,
            onClick: run,
            disabled: isRunning,
          }}
          {...transport}
          eventAction="validator-keys-derive transport"
        />
      }
      stepCaption={
        <DiagramCaption
          current={captionFor(view.step)}
          all={KEY_DERIVATION_STEPS.map((_, i) => captionFor(i))}
        />
      }
      readout={
        <DiagramReadout
          label={t("validator-keys-derive-readout-label")}
          rows={[
            {
              label: t("validator-keys-derive-readout-withdrawal-keys"),
              value: <DiagramCountUp value={view.withdrawalKeys} />,
            },
            {
              label: t("validator-keys-derive-readout-signing-keys"),
              value: <DiagramCountUp value={view.signingKeys} />,
            },
            {
              label: t("validator-keys-derive-readout-withdrawal-path"),
              // Code, never translated; breaks after a slash.
              value: view.withdrawalPath
                ? breakable(view.withdrawalPath)
                : none,
              code: true,
            },
            {
              label: t("validator-keys-derive-readout-signing-path"),
              value: view.signingPath ? breakable(view.signingPath) : none,
              code: true,
            },
          ]}
        />
      }
    />
  )
}
