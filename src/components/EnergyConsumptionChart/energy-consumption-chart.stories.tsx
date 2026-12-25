import { Meta, StoryObj } from "@storybook/nextjs"

import ChartComponent from "."

const meta = {
  title: "Components / Data Viz / EnergyConsumptionChart",
  component: ChartComponent,
  tags: ["autodocs"],
} satisfies Meta<typeof ChartComponent>

export default meta

export const Basic: StoryObj<typeof meta> = {}
