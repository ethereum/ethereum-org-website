"use client"

import dynamic from "next/dynamic"

import { Spinner } from "@/components/ui/spinner"

const loading = () => (
  <div className="grid h-32 place-items-center">
    <Spinner />
  </div>
)

export const SlotCountdownChart = dynamic(() => import("./SlotCountdown"), {
  ssr: false,
  loading,
})

export const UpgradeCountdownFigure = dynamic(
  () => import("./UpgradeCountdown"),
  { ssr: false, loading }
)
