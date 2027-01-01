"use client"

import { Cell, Pie, PieChart, type TooltipProps } from "recharts"

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
} from "@/components/ui/chart"

type PieSlicesProps = {
  slices: { name: string; value: number; fill: string }[]
  total: number
  showPercentage: boolean
}

const defaultChartConfig = {
  value: {
    label: "Value",
    color: "hsl(var(--accent-a))",
  },
} satisfies ChartConfig

const PieSlices = ({ slices, total, showPercentage }: PieSlicesProps) => {
  // Custom tooltip content
  const customTooltipContent = ({
    active,
    payload,
  }: TooltipProps<number, string>) => {
    if (!active || !payload || !payload.length) return null

    const [data] = payload

    if (typeof data.value !== "number") return null

    const percentage = ((data.value / total) * 100).toFixed(1)

    return (
      <div className="rounded-lg border bg-background p-2 shadow-lg">
        <p className="font-medium">{data.name}</p>
        <p className="text-muted-foreground text-sm">
          {showPercentage ? `${percentage}%` : data.value}
        </p>
      </div>
    )
  }

  return (
    <ChartContainer config={defaultChartConfig} className="aspect-square">
      <PieChart>
        <ChartTooltip cursor={false} content={customTooltipContent} />
        <Pie
          data={slices}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius="90%"
          label={false}
          stroke="hsla(var(--background-highlight))"
          strokeWidth={2}
        >
          {slices.map(({ fill }, i) => (
            <Cell key={`cell-${i}`} fill={fill} />
          ))}
        </Pie>
      </PieChart>
    </ChartContainer>
  )
}

export default PieSlices
