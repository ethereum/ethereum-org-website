import { fn } from "storybook/test"
import type { Meta, StoryObj } from "@storybook/nextjs"

import { PhoneDecorator } from "../../__stories__/PhoneDecorator"
import { defaultTokenBalances } from "../../constants"
import { WalletHome as Component } from ".."

import NFTImage from "@/public/images/deep-panic.png"

const meta = {
  title: "Components / Features / Simulator / WalletHome",
  component: Component,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  decorators: [PhoneDecorator],
} satisfies Meta<typeof Component>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const ActiveButton: Story = {
  args: {
    isEnabled: [false, true],
    nav: {
      openPath: fn(),
      progressStepper: fn(),
      regressStepper: fn(),
      step: 0,
      totalSteps: 2,
    },
  },
}

export const NFTTab: Story = {
  args: {
    tokenBalances: defaultTokenBalances,
    activeTabIndex: 1,
    setActiveTabIndex: fn(),
    nfts: [
      {
        title: "Cool art",
        image: NFTImage,
      },
    ],
  },
}
export const NFTTabEmpty: Story = {
  args: {
    ...NFTTab.args,
    nfts: [],
  },
}
