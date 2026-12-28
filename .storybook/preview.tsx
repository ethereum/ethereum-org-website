import isChromatic from "chromatic/isChromatic"
import { MotionGlobalConfig } from "motion/react"
import { IBM_Plex_Mono, Inter } from "next/font/google"
import type { Preview } from "@storybook/nextjs"

import ThemeProvider from "@/components/ThemeProvider"
import { TooltipProvider } from "@/components/ui/tooltip"

import { getDirection } from "@/lib/utils/direction"

import nextIntl, { baseLocales } from "./next-intl"
import { setStorybookLocale } from "./next-intl-server"
import { withNextThemes } from "./withNextThemes"

import "../src/styles/global.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  preload: true,
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-mono",
})

MotionGlobalConfig.skipAnimations = isChromatic()

export const breakpointSet: [token: string, value: string][] = [
  ["base", "375px"],
  ["sm", "640px"],
  ["md", "768px"],
  ["lg", "1024px"],
  ["xl", "1280px"],
  ["2xl", "1536px"],
]

const preview: Preview = {
  decorators: [
    // Republishes the toolbar locale for the `next-intl/server` shim, which is
    // outside React and so can't read the provider's context. Must stay ahead
    // of the story in this list so it lands before an async component runs.
    (Story, context) => {
      const locale = context.globals.locale ?? nextIntl.defaultLocale
      setStorybookLocale(locale)
      // Stories don't render the root layout, which sets this in the app.
      document.documentElement.dir = getDirection(locale).direction
      return <Story />
    },
    withNextThemes({
      themes: {
        light: "light",
        dark: "dark",
      },
      defaultTheme: "light",
    }),
    (Story) => (
      <div className={`${inter.variable} ${ibmPlexMono.variable}`}>
        <ThemeProvider>
          <TooltipProvider>
            <Story />
          </TooltipProvider>
        </ThemeProvider>
      </div>
    ),
  ],
  parameters: {
    nextIntl,
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    chromatic: {
      prefersReducedMotion: "reduce",
    },
    options: {
      storySort: {
        order: [
          "Overview",
          "Design System",
          "UI",
          "Components",
          "Layouts",
          "Pages",
        ],
      },
    },
    layout: "centered",
    // Modify viewport selection to match Chakra breakpoints (or custom breakpoints)
    viewport: {
      options: breakpointSet.reduce<{
        [token: string]: {
          name: string
          styles: Record<"width" | "height", string>
        }
      }>((arr, [token, value]) => {
        return {
          ...arr,
          [token]: {
            name: token,
            styles: {
              width: value,
              height: "800px",
            },
          },
        }
      }, {}),
    },
  },
  initialGlobals: {
    locale: "en",
    locales: baseLocales,
  },
}

export default preview
