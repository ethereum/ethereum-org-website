/**
 * Category configuration for the video gallery shelves.
 *
 * Each category uses a strict 1:1 mapping: the shelf key IS the only tag that
 * places a video in that shelf. To assign a video to a category, add the
 * category key to its `topic` list in frontmatter.
 */
export const VIDEO_CATEGORIES = [
  {
    key: "how-ethereum-works",
    labelKey: "page-videos-category-how-ethereum-works",
  },
  {
    key: "network-upgrades",
    labelKey: "page-videos-category-network-upgrades",
  },
  {
    key: "roadmap-and-priorities",
    labelKey: "page-videos-category-roadmap-and-priorities",
  },
  {
    key: "scaling-and-layer-2",
    labelKey: "page-videos-category-scaling-and-layer-2",
  },
  {
    key: "use-cases",
    labelKey: "page-videos-category-use-cases",
  },
  {
    key: "privacy",
    labelKey: "page-videos-category-privacy",
  },
  {
    key: "security",
    labelKey: "page-videos-category-security",
  },
  {
    key: "community-stories",
    labelKey: "page-videos-category-community-stories",
  },
  {
    key: "events",
    labelKey: "page-videos-category-events",
  },
] as const
