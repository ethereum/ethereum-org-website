import { getLocale } from "next-intl/server"

import { getCommunityStories } from "@/lib/utils/stories"

import { whatAreAppsStories } from "@/data/tenYearStories"

import WhatAreAppsStoriesList from "./WhatAreAppsStoriesList"

const WhatAreAppsStories = async () => {
  const locale = await getLocale()
  const allStories = await getCommunityStories(locale)
  const stories = whatAreAppsStories.flatMap(({ storyKey, twitter }) => {
    const story = allStories.find((s) => s.storyKey === storyKey)
    if (!story) {
      // Likely a renamed storyKey in tenYearStories -- warn rather than
      // silently render fewer featured cards
      console.warn(`WhatAreAppsStories: no story found for "${storyKey}"`)
      return []
    }
    return [{ ...story, twitter }]
  })

  return <WhatAreAppsStoriesList stories={stories} />
}

export default WhatAreAppsStories
