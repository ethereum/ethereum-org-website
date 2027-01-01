import { breakpointSet } from "./preview"

export const viewportModes = Object.fromEntries(
  breakpointSet.map(([token]) => [token, { viewport: token }])
)

type LangViewModeObj = {
  [key: string]: { viewport: string; locale: string }
}

// RTL locales only get a representative subset of widths. Direction bugs
// surface at mobile + desktop, so snapshotting Arabic at all 6 breakpoints
// doubled the per-story count for little added signal.
const rtlViewports = new Set(["base", "lg"])

export const langViewportModes: LangViewModeObj = Object.fromEntries(
  breakpointSet.flatMap(([viewport]) =>
    ["en", "ar"]
      .filter((locale) => locale === "en" || rtlViewports.has(viewport))
      .map((locale) => [`${locale}-${viewport}`, { viewport, locale }])
  )
)

// Key must stay "en-lg": Chromatic stacks modes rather than replacing them,
// de-duping by key, so this unions with langViewportModes down to its own 8.
export const variantMode: LangViewModeObj = {
  "en-lg": { viewport: "lg", locale: "en" },
}

export const staticModes: LangViewModeObj = {
  "en-lg": { viewport: "lg", locale: "en" },
  "ar-lg": { viewport: "lg", locale: "ar" },
}
