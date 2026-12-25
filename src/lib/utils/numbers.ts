import { normalizeIntlSpaces, safeLocale } from "./intl"

/**
 * A wrapper for Intl.NumberFormat that enforces Web3 numeral standards.
 * - Arabic ('ar') defaults to Western Arabic numerals (1, 2, 3).
 * - Urdu ('ur') defaults to Extended Arabic numerals (۱, ۲, ۳).
 * - All other locales default to 'latn' to prevent browser-specific quirks.
 */
export function numberFormat(
  locale: string,
  options?: Intl.NumberFormatOptions
): Intl.NumberFormat {
  return new Intl.NumberFormat(safeLocale(locale), {
    ...options,
    numberingSystem:
      options?.numberingSystem || (locale === "ur" ? "arabext" : "latn"),
  })
}

export const formatLargeUSD = (value: number, locale: string): string => {
  return numberFormat(locale, {
    style: "currency",
    currency: "USD",
    notation: "compact",
    minimumSignificantDigits: 3,
    maximumSignificantDigits: 4,
  }).format(value)
}

export const formatSmallUSD = (value: number, locale: string): string => {
  return numberFormat(locale, {
    style: "currency",
    currency: "USD",
    notation: "compact",
    minimumSignificantDigits: 2,
    maximumSignificantDigits: 2,
  }).format(value)
}

export const formatCompactNumber = (
  value: number,
  locale: string,
  options?: Intl.NumberFormatOptions
): string =>
  normalizeIntlSpaces(
    numberFormat(locale, {
      notation: "compact",
      maximumSignificantDigits: 3,
      ...options,
    }).format(value)
  )

export const formatPriceUSD = (
  value: number,
  locale: string,
  options?: Intl.NumberFormatOptions
): string => {
  return numberFormat(locale, {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    ...options,
  }).format(value)
}

export const numberToPercent = (
  num: number,
  locale: string,
  options?: Intl.NumberFormatOptions
): string =>
  numberFormat(locale, {
    style: "percent",
    maximumFractionDigits: 0,
    ...options,
  }).format(num)
