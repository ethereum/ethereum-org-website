"use client"

import { useTranslations } from "next-intl"

import { Center } from "@/components/ui/flex"

import EnergyConsumptionBars from "./lazy"

const EnergyConsumptionChart = () => {
  const t = useTranslations("page-energy-consumption")

  return (
    <div className="my-16">
      <Center className="mb-4 w-full md:mb-6">
        <div className="relative m-auto mb-4 h-[300px] w-[80vw] max-w-[500px] md:mb-0 md:h-[400px]">
          <EnergyConsumptionBars />
        </div>
      </Center>

      <p className="text-center font-semibold">
        {t("energy-consumption-chart-legend")}
      </p>
    </div>
  )
}

export default EnergyConsumptionChart
