"use client"

import { useMemo, useState } from "react"
import { Layers } from "lucide-react"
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

import type { BlockStateDiagramProps } from "."
import {
  BLOCK_STATE_LAST_STEP,
  BLOCK_STATE_PARTS,
  BLOCK_STATE_PRESET_IDS,
  BLOCK_STATE_STEPS,
  BLOCK_STATE_TXS,
  blockStateEth,
  type BlockStatePart,
  type BlockStatePresetId,
  getBlockStateValues,
  getBlockStateView,
  txFeeGwei,
} from "./model"
import BlockStateRig from "./rig"

export function BlockStatePlayer({
  initialPreset = BLOCK_STATE_PRESET_IDS[0],
  initialStep = 0,
  fig,
  className,
}: BlockStateDiagramProps) {
  const t = useTranslations("component-diagrams")
  const format = useDiagramFormat()
  const text = useDiagramText()
  const inView = useDiagramInView<HTMLDivElement>()
  const [presetId, setPresetId] = useState<BlockStatePresetId>(initialPreset)
  const { step, isRunning, run, reset, transport } = useStepPlayer({
    last: BLOCK_STATE_LAST_STEP,
    initial: initialStep,
    paused: !inView.visible,
  })
  const view = useMemo(
    () => getBlockStateView(presetId, step),
    [presetId, step]
  )

  const { eth, signed } = useMemo(
    () => ({
      eth: (gwei: number) => blockStateEth(text, gwei),
      signed: (value: number) =>
        text.number(value, { signDisplay: "exceptZero" }),
    }),
    [text]
  )

  const amounts = useMemo(
    () => getBlockStateValues(text, presetId),
    [text, presetId]
  )

  const { labels, definitions, parts } = useMemo(() => {
    const labels = {} as Record<BlockStatePart, string>
    const definitions = {} as Record<BlockStatePart, string>
    for (const part of BLOCK_STATE_PARTS) {
      labels[part] =
        part === "deck"
          ? t(
              view.stateAfter
                ? "block-state-label-deck-after"
                : "block-state-label-deck"
            )
          : t(`block-state-label-${part}`)
      definitions[part] = t(`block-state-definition-${part}`)
    }
    const parts = Object.fromEntries(
      BLOCK_STATE_PARTS.map((part) => [
        part,
        { label: labels[part], definition: definitions[part] },
      ])
    )
    return { labels, definitions, parts }
  }, [t, view.stateAfter])

  const captionFor = (index: number) => {
    const { motion } = getBlockStateView(presetId, index)
    return t(`block-state-step-${motion}`, {
      ...amounts,
      // A reverted call's caption quotes the fee it actually paid.
      t2Fee: motion === "tx2-revert" ? amounts.t2RevertFee : amounts.t2Fee,
      step: format(index),
    })
  }

  const activeTx = view.active !== null ? BLOCK_STATE_TXS[view.active] : null

  return (
    <InteractiveDiagram
      className={className}
      caption={t("block-state-caption")}
      description={t("block-state-description", amounts)}
      fig={fig}
      title={t("block-state-title")}
      status={t(`block-state-status-${view.motion}`, {
        tx: view.active !== null ? format(view.active + 1) : "",
        value: activeTx ? eth(activeTx.valueGwei) : "",
        fee: view.active !== null ? eth(txFeeGwei(presetId, view.active)) : "",
        nonce: signed(view.bobNonceDelta),
      })}
      parts={parts}
      legend={[
        { hue: "entity", label: t("diagram-legend-accounts") },
        { hue: "gas", label: t("diagram-legend-value") },
        { hue: "neutral", label: t("diagram-legend-structure") },
      ]}
      inViewRef={inView.ref}
      paused={!inView.visible}
      illustration={
        <BlockStateRig
          view={view}
          runKey={`${presetId}-${view.step}`}
          labels={labels}
          definitions={definitions}
        />
      }
      presets={
        <DiagramPresets
          options={BLOCK_STATE_PRESET_IDS.map((id) => ({
            id,
            label: t(`block-state-preset-${id}`),
          }))}
          value={presetId}
          onChange={(id) => {
            setPresetId(id)
            reset()
          }}
          eventAction="block-state preset"
        />
      }
      transport={
        <DiagramTransport
          primary={{
            label: t("block-state-run"),
            icon: <Layers />,
            onClick: run,
            disabled: isRunning,
          }}
          {...transport}
          eventAction="block-state transport"
        />
      }
      stepCaption={
        <DiagramCaption
          current={captionFor(view.step)}
          all={BLOCK_STATE_STEPS.map((_, i) => captionFor(i))}
        />
      }
      readout={
        <DiagramReadout
          label={t("block-state-readout-label")}
          rows={[
            {
              label: t("block-state-readout-alice"),
              value: (
                <DiagramCountUp value={view.balances.alice} format={eth} />
              ),
            },
            {
              label: t("block-state-readout-bob"),
              value: <DiagramCountUp value={view.balances.bob} format={eth} />,
            },
            {
              label: t("block-state-readout-contract"),
              value: (
                <DiagramCountUp value={view.balances.contract} format={eth} />
              ),
            },
            {
              label: t("block-state-readout-fees"),
              value: <DiagramCountUp value={view.feesGwei} format={eth} />,
            },
            {
              label: t("block-state-readout-nonce"),
              value: signed(view.bobNonceDelta),
            },
          ]}
        />
      }
    />
  )
}
