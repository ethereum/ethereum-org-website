import type { EventType } from "@/lib/types"

import { TagProps } from "@/components/ui/tag"

// Map EventType to Tag component status colors
export const TAG_STATUS_MAPPING: Record<EventType, TagProps["status"]> = {
  conference: "accent-a",
  hackathon: "accent-b",
  meetup: "accent-c",
  popup: "tag-yellow",
  group: "primary",
  other: "normal",
}

export const sanitize = (s: string) =>
  s.toLowerCase().replace(/\W+/g, " ").replace(/\s+/g, " ")
