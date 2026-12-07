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
 * The first entry is the top pin: it also leads the homepage "Latest updates"
 * section.
 *
 * Changes ship via deploy (rebuild picks them up). Keep to 2 entries.
 */
export const LATEST_HIGHLIGHTS: LatestHighlight[] = [
  {
    // Fallback fields keep the pin rendering when the RSS cache lags the post.
    href: "https://blog.ethereum.org/en/2026/12/06/bn254-security-warning",
    title: "A security warning about the BN254 curve",
    description:
      "BN254, a curve relied upon by Tornado Cash and other SNARK-based systems across Ethereum and other networks, should now be treated as insecure.",
    image:
      "https://s3-dcl1.ethquokkaops.io/digital-studio-img/latest/thumbnails/2e643e1ba20e50ff.png",
    source: "Ethereum Foundation",
    date: "2026-12-06",
  },
  { href: "/latest/next-great-wallet-private" },
]
