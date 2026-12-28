import { expect, fireEvent, waitFor, within } from "storybook/test"
import type { Meta, StoryObj } from "@storybook/nextjs"

import Component from "."

const meta = {
  title: "Components / Content / ListenToPlayer",
  component: Component,
  tags: ["autodocs"],
  args: {
    slug: "/what-is-ether/",
  },
} satisfies Meta<typeof Component>

export default meta

type Story = StoryObj<typeof meta>

export const PlayerButton: Story = {}

export const PlayerWidget: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const canvasParent = within(canvasElement.parentElement!)

    const playerButton = canvas.getByRole("button")
    fireEvent.click(playerButton)

    await waitFor(async () => {
      await expect(
        canvasParent.getByTestId("player-widget-modal")
      ).toBeVisible()
    })
  },
}
