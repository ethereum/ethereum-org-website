import type { BreakpointKey } from "../types"

export const screens = {
  sm: "480px",
  md: "768px",
  lg: "992px",
  xl: "1280px",
  "2xl": "1536px",
} as const satisfies Record<string, string>

export const breakpointAsNumber = Object.entries(screens).reduce(
  (acc, curr) => {
    const [breakpoint, value] = curr
    acc[breakpoint] = +value.split("px")[0]
    return acc
  },
  {}
) as Record<BreakpointKey, number>

/**
 * Width in px of an `object-contain` image in a box of the given height. Use it
 * in `sizes` where the height limits the image, not the width of the box.
 */
export const getContainedWidth = (
  { width, height }: { width: number; height: number },
  boxHeight: number
) => Math.ceil((boxHeight * width) / height)
