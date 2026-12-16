/**
 * Product lists in markdown pages, by message namespace and list. Each entry's
 * `id` prefixes its `-title` (and `-brand`) key and picks its image. `cta` is
 * its button key; with `brand`, the key takes the `-brand` name as `{brand}`.
 * Shared by the list components and their agent text.
 */
export type ProductListEntry = {
  id: string
  description: string[]
  href: string
  cta: string
  brand?: boolean
}

export const productLists = {
  "component-ai-agent-products": {
    "ai-agents": [
      {
        id: "luna",
        description: ["luna-description-1", "luna-description-2"],
        href: "https://app.virtuals.io/virtuals/68",
        cta: "chat-with-brand",
        brand: true,
      },
      {
        id: "aixbt",
        description: ["aixbt-description-1", "aixbt-description-2"],
        href: "https://x.com/aixbt_agent",
        cta: "visit-brand",
        brand: true,
      },
      {
        id: "botto",
        description: ["botto-description"],
        href: "https://botto.com/",
        cta: "visit-brand",
        brand: true,
      },
    ],
    chat: [
      {
        id: "bankr",
        description: ["bankr-description"],
        href: "https://bankr.bot/",
        cta: "bankr-button",
      },
      {
        id: "heyanon",
        description: ["heyanon-description"],
        href: "https://heyanon.ai/",
        cta: "visit-brand",
        brand: true,
      },
    ],
    "dive-deeper": [
      {
        id: "aiagenttoolkit",
        description: ["aiagenttoolkit-description"],
        href: "https://www.aiagenttoolkit.xyz/t/frameworks",
        cta: "visit-brand",
        brand: true,
      },
      {
        id: "cookiefun",
        description: ["cookiefun-description"],
        href: "https://cookie.fun/",
        cta: "visit-brand",
        brand: true,
      },
      {
        id: "clanker",
        description: ["clanker-description"],
        href: "https://farcaster.xyz/clanker",
        cta: "visit-brand",
        brand: true,
      },
    ],
  },
  "component-prediction-market-products": {
    all: [
      {
        id: "limitless",
        description: ["limitless-description"],
        href: "https://limitless.exchange/",
        cta: "limitless-cta",
      },
      {
        id: "polymarket",
        description: ["polymarket-description"],
        href: "https://polymarket.com/",
        cta: "polymarket-cta",
      },
    ],
  },
  "component-restaking-products": {
    all: [
      {
        id: "eigenlayer",
        description: ["eigenlayer-description"],
        href: "https://eigenlayer.xyz/",
        cta: "visit-brand",
        brand: true,
      },
      {
        id: "symbiotic",
        description: ["symbiotic-description"],
        href: "https://symbiotic.fi/",
        cta: "visit-brand",
        brand: true,
      },
    ],
  },
} satisfies Record<string, Record<string, ProductListEntry[]>>
