import { fn } from "storybook/test"
import type { Meta, StoryObj } from "@storybook/nextjs"

import { PhoneDecorator } from "@/components/Simulator/__stories__/PhoneDecorator"

import { ConnectWeb3 as Component } from "../"

const meta = {
  title: "Components / Features / Simulator / Screens / ConnectWeb3",
  component: Component,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  decorators: [PhoneDecorator],
  args: {
    nav: {
      progressStepper: fn(),
      step: 0,
      openPath: fn(),
      regressStepper: fn(),
      totalSteps: 3,
    },
    ctaLabel: "Visit NFT market",
  },
} satisfies Meta<typeof Component>

export default meta

type Story = StoryObj<typeof meta>

export const Initial: Story = {}

export const SliderNotConnected: Story = {
  args: {
    nav: {
      ...meta.args.nav,
      step: 2,
    },
    ctaLabel: "Connect to app",
  },
}

export const SliderConnected: Story = {
  args: {
    nav: {
      ...meta.args.nav,
      step: 3,
    },
    ctaLabel: "Go to account",
  },
}
export const Account: Story = {
  args: {
    nav: {
      ...meta.args.nav,
      step: 4,
    },
    ctaLabel: "Finished",
  },
}
