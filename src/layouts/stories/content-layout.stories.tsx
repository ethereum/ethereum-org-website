import type { Meta, StoryObj } from "@storybook/nextjs"

import { Center } from "@/components/ui/flex"

import { langViewportModes } from "@/storybook/modes"

import { ContentLayout as ContentLayoutComponent } from "../ContentLayout"

import {
  CONTRIBUTORS,
  LAST_EDIT,
  PageWidthDecorator,
  TOC_ITEMS,
} from "./fixtures"

const meta = {
  title: "Layouts / ContentLayout",
  component: ContentLayoutComponent,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    chromatic: { modes: langViewportModes },
  },
  decorators: [PageWidthDecorator],
} satisfies Meta<typeof ContentLayoutComponent>

export default meta

export const ContentLayout: StoryObj<typeof meta> = {
  args: {
    children: (
      <Center className="h-[497px] border-2 border-dashed border-primary">
        Content Here
      </Center>
    ),
    tocItems: TOC_ITEMS,
    dropdownLinks: {
      text: "More content",
      ariaLabel: "More content",
      items: [
        {
          text: "Another page",
          href: "/",
        },
        {
          text: "Another page 2",
          href: "/",
        },
      ],
    },
    contributors: CONTRIBUTORS,
    lastEditLocaleTimestamp: LAST_EDIT,
    heroSection: (
      <Center className="h-[400px] border-2 border-dashed border-primary">
        Hero section
      </Center>
    ),
  },
}
