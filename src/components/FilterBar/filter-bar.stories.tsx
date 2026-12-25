import { useState } from "react"
import type { Meta } from "@storybook/nextjs"

import FilterBar from "./"

const meta = {
  title: "Components / Navigation / FilterBar",
  component: FilterBar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-screen-2xl p-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FilterBar>

export default meta

const sampleItems = [
  { value: "defi", label: "DeFi" },
  { value: "nft", label: "NFTs" },
  { value: "gaming", label: "Gaming" },
  { value: "social", label: "Social" },
  { value: "identity", label: "Identity" },
]

const manyItems = [
  { value: "analytics", label: "Analytics" },
  { value: "bridges", label: "Bridges" },
  { value: "dao", label: "DAOs" },
  { value: "defi", label: "DeFi" },
  { value: "developer-tools", label: "Developer Tools" },
  { value: "gaming", label: "Gaming" },
  { value: "identity", label: "Identity" },
  { value: "infrastructure", label: "Infrastructure" },
  { value: "marketplaces", label: "Marketplaces" },
  { value: "nft", label: "NFTs" },
  { value: "payments", label: "Payments" },
  { value: "security", label: "Security" },
  { value: "social", label: "Social" },
  { value: "storage", label: "Storage" },
  { value: "wallets", label: "Wallets" },
]

const Controlled = ({
  items,
  initialValue,
  filteredCount,
  totalCount,
}: {
  items: typeof sampleItems
  initialValue?: string
  filteredCount: number
  totalCount: number
}) => {
  const [value, setValue] = useState(initialValue)

  return (
    <FilterBar
      items={items}
      value={value}
      onValueChange={setValue}
      count={value ? filteredCount : totalCount}
      totalCount={totalCount}
    />
  )
}

export const Default = {
  render: () => (
    <Controlled items={sampleItems} filteredCount={12} totalCount={48} />
  ),
}

export const WithActiveFilter = {
  render: () => (
    <Controlled
      items={sampleItems}
      initialValue="defi"
      filteredCount={12}
      totalCount={48}
    />
  ),
}

export const ManyItems = {
  render: () => (
    <Controlled items={manyItems} filteredCount={8} totalCount={120} />
  ),
}
