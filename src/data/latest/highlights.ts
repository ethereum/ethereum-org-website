import type { LatestHighlight } from "@/lib/types"

/**
 * Editorial highlights shown above the article grid.
 *
 * Each entry is just an `href` — the card's metadata (title, description,
 * image, date, source) is resolved at build time from the matching article in
 * the merged /latest stream, so there's nothing to keep in sync by hand. The
 * matched article is de-duplicated out of the grid below.
 *
 * Add optional fields only to override the resolved copy/imagery for the
 * feature slot, or as a standalone fallback for an external href that may age
 * out of the RSS window (a `title` is the minimum needed to render then).
 *
 * An entry with `until` is a pin: list it first; it also leads the homepage
 * "Latest updates" section until that date. Pin copy stays calm and attributed,
 * and the fallback fields keep it rendering while the RSS cache lags.
 *
 * Changes ship via deploy (rebuild picks them up). Keep to 3 entries: one row
 * on /latest.
 */
export const LATEST_HIGHLIGHTS: LatestHighlight[] = [
  {
    href: "https://blog.ethereum.org/en/2026/11/23/pqai-0",
    title: "PQAI #0: Preparing Ethereum for a post-quantum, post-AI world",
    description:
      "The Ethereum Foundation says quantum and AI hardening is now its top priority. ETH holders don't need to act now.",
    image:
      "https://s3-dcl1.ethquokkaops.io/digital-studio-img/latest/thumbnails/2e643e1ba20e50ff.png",
    source: "Ethereum Foundation",
    date: "2026-11-23",
    until: "2027-01-31",
  },
  {
    href: "https://blog.ethereum.org/en/2026/12/06/bn254-security-warning",
    title: "A security warning about the BN254 curve",
    description:
      "The Ethereum Foundation says BN254, a curve used by Tornado Cash and other SNARK-based systems, should now be treated as insecure.",
    image:
      "https://s3-dcl1.ethquokkaops.io/digital-studio-img/latest/thumbnails/2e643e1ba20e50ff.png",
    source: "Ethereum Foundation",
    date: "2026-12-06",
    until: "2026-12-20",
  },
  { href: "/latest/next-great-wallet-private" },
]
