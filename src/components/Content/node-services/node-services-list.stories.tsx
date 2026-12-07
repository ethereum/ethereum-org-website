import { Meta, StoryObj } from "@storybook/nextjs"

import NodeServicesList from "./NodeServicesList"

const meta = {
  title: "Components / Content / NodeServicesList",
  component: NodeServicesList,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "The node services list on the nodes-as-a-service docs page (`<NodeServicesList />` in MDX). Renders one entry per service from `src/data/node-services.ts`, alphabetically: name linked to the service, description, a tag for who runs the nodes plus tags for the values it meets (keyless, wallet sign-in, crypto payment, open source, verified responses), supported features, and links to docs, privacy policy, source and status. The listing criteria follow in a collapsed card. Server-rendered and async; it takes no props, so changes to the list go in the data file.",
      },
    },
  },
} satisfies Meta<typeof NodeServicesList>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
