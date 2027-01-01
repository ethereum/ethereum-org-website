import { Meta, StoryObj } from "@storybook/nextjs"

import TranslationBanner from "."

const meta = {
  title: "Components / Site Chrome / TranslationBanner",
  component: TranslationBanner,
  tags: ["autodocs"],
  globals: { locale: "uk" },
  parameters: {
    nextjs: {
      appDirectory: true,
      navigation: { pathname: "/privacy-policy/" },
    },
    chromatic: { disableSnapshot: true },
    layout: "fullscreen",
    docs: {
      description: {
        component:
          'Pre-unification visual reference for the existing `TranslationBanner`. Client component with three gates: it renders only when the active locale is **not** the default (English), the current pathname matches one of `DO_NOT_TRANSLATE_PATHS` (legal pages, etc.), and the user has not previously dismissed it (`localStorage[dont-show-translation-banner-<path>]` !== `"true"`). Slated to be absorbed into the unified `Callout` per #18133 as a dismissible composition.\n\nThese stories set a non-English locale and a `/privacy-policy/` pathname so the banner shows. If it was dismissed with its button, clear the `localStorage` key to see it again.',
      },
    },
  },
} satisfies Meta<typeof TranslationBanner>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Rtl: Story = {
  globals: { locale: "ar" },
}
