import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"

import {
  DEFAULT_OG_IMAGE,
  IS_PRODUCTION_DEPLOY,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/constants"

import { getTranslatedLocales } from "../i18n/translationRegistry"

import { categoryForSlug, pageRankForSlug } from "./searchRanking"
import { getFullUrl, toLanguageTag } from "./url"

import { routing } from "@/i18n/routing"

/**
 * List of default og images for different sections
 */
const imageForSlug = [
  { section: "developers", image: "/images/heroes/developers-hub-hero.png" },
  { section: "roadmap", image: "/images/heroes/roadmap-hub-hero.jpg" },
  { section: "guides", image: "/images/heroes/guides-hub-hero.jpg" },
  { section: "community", image: "/images/heroes/community-hero.png" },
  { section: "staking", image: "/images/upgrades/upgrade_rhino.png" },
  { section: "10years", image: "/images/10-year-anniversary/10-year-og.png" },
] as const

/**
 * Get the default OG image for a page based on the slug
 * @param slug - the slug of the page
 * @returns relative path of image
 */
export const getOgImage = (slug: string[]): string => {
  let result = DEFAULT_OG_IMAGE
  for (const item of imageForSlug) {
    if (slug.includes(item.section)) {
      result = item.image
    }
  }
  return result
}

const MAX_DESCRIPTION_CHARS = 160

export const truncateDescription = (text: string) => {
  const trimmed = text.trim()
  if (trimmed.length <= MAX_DESCRIPTION_CHARS) return trimmed
  const cut = trimmed.slice(0, MAX_DESCRIPTION_CHARS)
  // Drop a partial last word, unless it's the only one (CJK).
  const lastSpace = /\s/.test(trimmed[MAX_DESCRIPTION_CHARS])
    ? -1
    : cut.lastIndexOf(" ")
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trimEnd()}...`
}

export const getMetadata = async ({
  locale,
  slug,
  title,
  description: descriptionProp,
  twitterDescription,
  image,
  author,
  noIndex = false,
  translatedLocales,
}: {
  locale: string
  slug: string[]
  title: string
  description?: string
  twitterDescription?: string
  image?: string
  author?: string
  noIndex?: boolean
  translatedLocales?: string[]
}): Promise<Metadata> => {
  const slugString = slug.join("/")
  const t = await getTranslations({ locale, namespace: "common" })

  const description = descriptionProp || t("site-description")

  const titleAlreadyHasBrand = title
    .toLowerCase()
    .includes(SITE_TITLE.toLowerCase())

  // Directional isolates appear as stray characters in browser tabs and share cards.
  const finalTitle = titleAlreadyHasBrand
    ? title
    : `${title} | ${SITE_TITLE}`

  // Auto-detect translated locales if not provided
  const finalTranslatedLocales =
    translatedLocales ?? (await getTranslatedLocales(slugString))

  const isCurrentPageTranslated = finalTranslatedLocales.includes(locale)

  // Set canonical URL
  // If current locale is NOT translated, set canonical to English version
  const canonicalLocale = isCurrentPageTranslated
    ? locale
    : routing.defaultLocale
  const url = getFullUrl(canonicalLocale, slugString)

  // Set x-default URL for hreflang (always use default locale)
  const xDefault = getFullUrl(routing.defaultLocale, slugString)

  /* Set fallback ogImage based on path */
  const ogImage = image || getOgImage(slug)

  // Only include hreflang alternates if the current page is translated
  // Untranslated pages should not have hreflang tags
  const localesForHreflang = isCurrentPageTranslated
    ? routing.locales.filter((loc) => finalTranslatedLocales.includes(loc))
    : []

  const base: Metadata = {
    title: finalTitle,
    description,
    formatDetection: { telephone: false },
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: url,
      ...(localesForHreflang.length > 0 && {
        languages: {
          "x-default": xDefault,
          ...Object.fromEntries(
            localesForHreflang.map((loc) => [
              toLanguageTag(loc),
              getFullUrl(loc, slugString),
            ])
          ),
        },
      }),
    },
    openGraph: {
      title: finalTitle,
      description,
      locale,
      type: "website",
      url,
      siteName: SITE_TITLE,
      images: [
        {
          url: ogImage,
        },
      ],
    },
    twitter: {
      title: finalTitle,
      description: twitterDescription || description,
      card: "summary_large_image",
      creator: author || "@ethdotorg",
      site: "@ethdotorg",
      images: [
        {
          url: ogImage,
        },
      ],
    },
    other: {
      "docsearch:description": description,
      // The self-hosted scraper does not read `<html lang>`; the filter the app
      // sends (`language:=<locale>`) is only populated from this tag.
      "docsearch:language": locale,
      "docsearch:pagerank": pageRankForSlug(slug),
      "docsearch:category": categoryForSlug(slug),
    },
  }

  if (!IS_PRODUCTION_DEPLOY) {
    return { ...base, robots: { index: false, follow: false } }
  }

  if (noIndex) {
    return { ...base, robots: { index: false } }
  }

  if (!isCurrentPageTranslated) {
    return { ...base, robots: { index: false, follow: true } }
  }

  return base
}

/** Advertises a page's agent-facing markdown copy (`/<page>.md`); only pages that have one. */
export const withMarkdownAlternate = (metadata: Metadata): Metadata => {
  const canonical = metadata.alternates?.canonical
  if (!canonical) return metadata
  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      types: {
        "text/markdown": `${String(canonical).replace(/\/$/, "")}.md`,
      },
    },
  }
}
