"use client"

import { useMemo } from "react"
import { useLocale, useTranslations } from "next-intl"

import type { Lang, LocaleDisplayInfo } from "@/lib/types"

import { LOCALES_CODES } from "@/lib/constants"

import { localeToDisplayInfo } from "@/lib/nav/localeToDisplayInfo"

/**
 * Client-side hook to generate language display information
 * Uses Intl.DisplayNames as fallback when translations aren't available
 */
export const useLanguagesDisplayInfo = (): LocaleDisplayInfo[] => {
  const locale = useLocale()
  // Use common namespace - translations may not exist, but localeToDisplayInfo
  // has fallbacks using Intl.DisplayNames
  const t = useTranslations("common")

  return useMemo(() => {
    return (LOCALES_CODES as Lang[]).map((localeOption) => {
      return localeToDisplayInfo(localeOption, locale as Lang, t)
    })
  }, [locale, t])
}
