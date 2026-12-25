import type { Meta, StoryObj } from "@storybook/nextjs"

import { Center, Flex } from "../ui/flex"

import * as quizIcons from "./quiz"
import * as runANodeIcons from "./run-a-node"
import * as stakingIcons from "./staking"
import * as walletIcons from "./wallets"
import * as generalIcons from "."

const meta = {
  title: "Components / Icons",
  tags: ["autodocs"],
} satisfies Meta

export default meta

const iconsByName = {
  ...generalIcons,
  ...quizIcons,
  ...runANodeIcons,
  ...stakingIcons,
  ...walletIcons,
}

const items = Object.entries(iconsByName)
  .sort(([a], [b]) => (a > b ? 1 : -1))
  .map(([label, Icon]) => {
    return (
      <Flex
        key={label}
        className="flex-col gap-4 border border-background-highlight p-4"
      >
        <Center>
          <Icon className="size-[50px]" />
        </Center>
        <Center>{label}</Center>
      </Flex>
    )
  })

export const Icons: StoryObj<typeof meta> = {
  render: () => {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {items}
      </div>
    )
  },
}
