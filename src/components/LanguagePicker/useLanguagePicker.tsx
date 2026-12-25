import { useMemo } from "react"
import { useLocale } from "next-intl"

import type { Lang, LocaleDisplayInfo } from "@/lib/types"

import { filterRealLocales } from "@/lib/utils/translations"

import { LOCALES_CODES } from "@/lib/constants"

// Move locales computation outside component to make it stable
const FILTERED_LOCALES = filterRealLocales(LOCALES_CODES)

export const useLanguagePicker = (languages: LocaleDisplayInfo[]) => {
  const locale = useLocale()

  // Find all matching browser language preferences in order
  const intlLocalePreferences = useMemo(() => {
    // Get the preferred languages for the users browser
    const navLangs = typeof navigator !== "undefined" ? navigator.languages : []
    const preferences: Lang[] = []

    for (const navLang of navLangs) {
      const match = FILTERED_LOCALES?.find((locale) => {
        // Exact match first
        if (locale.toLowerCase() === navLang.toLowerCase()) return true
        // Then partial match (e.g., 'en-US' matches 'en')
        if (navLang.toLowerCase().startsWith(locale.toLowerCase())) return true
        return false
      }) as Lang | undefined

      if (match && !preferences.includes(match)) {
        preferences.push(match)
      }
    }

    return preferences
  }, [])

  // Sort languages client-side to prioritize browser preference
  const sortedLanguages = useMemo<LocaleDisplayInfo[]>(() => {
    const rank = ({ localeOption }: LocaleDisplayInfo) => {
      const index = intlLocalePreferences.indexOf(localeOption)
      return index === -1 ? intlLocalePreferences.length : index
    }

    return [...languages].sort(
      (a, b) =>
        rank(a) - rank(b) || a.sourceName.localeCompare(b.sourceName, locale)
    )
  }, [languages, intlLocalePreferences, locale])

  return { languages: sortedLanguages }
}
