import { getTranslations } from "next-intl/server"

import type { EventItem, MeetupGroup } from "@/lib/types"

import { mapEventTranslations } from "@/lib/utils/events"
import {
  isOnlineLocation,
  parseLocationToContinent,
} from "@/lib/utils/geography"
import { slugify } from "@/lib/utils/url"

import communityMeetups from "@/data/community-meetups.json"

import "server-only"

import { getMeetupImages } from "@/lib/data"

// Unsynced images fall back to the original URL
const resolveMeetupImage = (
  url: string | undefined,
  imageMap: Record<string, string>
) => (url ? imageMap[url] || url : "")

function transformMeetupGroup(
  group: MeetupGroup,
  imageMap: Record<string, string>
): EventItem {
  return {
    title: group.title,
    logoImage: resolveMeetupImage(group.logoImage, imageMap),
    bannerImage: resolveMeetupImage(group.bannerImage, imageMap),
    startTime: "",
    endTime: null,
    location: group.location,
    link: group.link,
    tags: ["meetup"],
    id: slugify(`${group.title}-${group.location}`),
    eventTypes: ["group"],
    isOnline: isOnlineLocation(group.location),
    continent: parseLocationToContinent(group.location),
  }
}

export async function getMeetupGroups(locale: string): Promise<EventItem[]> {
  const imageMap = (await getMeetupImages()) ?? {}
  const t = await getTranslations("page-community-events")
  const groups = (communityMeetups as MeetupGroup[])
    .map((group) => transformMeetupGroup(group, imageMap))
    .sort((a, b) => a.title.localeCompare(b.title))
  return mapEventTranslations(groups, t, locale)
}
