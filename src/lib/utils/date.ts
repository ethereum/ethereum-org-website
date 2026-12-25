import type { PartialDate } from "@/data/upgrades/types"

import { DEFAULT_LOCALE } from "../constants"

import { normalizeIntlSpaces, safeLocale } from "./intl"

/**
 * A wrapper for Intl.DateTimeFormat that enforces Web3 date standards.
 * - Forces the Gregorian calendar universally.
 * - Arabic ('ar') and standard locales default to Western numerals (1, 2, 3).
 * - Urdu ('ur') defaults to Extended Arabic numerals (۱, ۲, ۳).
 */
export function dateTimeFormat(
  locale: string,
  options?: Intl.DateTimeFormatOptions
): Intl.DateTimeFormat {
  return new Intl.DateTimeFormat(safeLocale(locale), {
    // ALWAYS force Gregorian for tech/Web3 consistency
    calendar: "gregory",
    ...options,
    numberingSystem:
      options?.numberingSystem || (locale === "ur" ? "arabext" : "latn"),
  })
}

// Use for rendered output: UTC + normalized spaces make SSR and client agree.
export const formatDateTime = (
  locale: string,
  date: Date | number,
  options?: Intl.DateTimeFormatOptions
): string =>
  normalizeIntlSpaces(
    dateTimeFormat(locale, {
      ...options,
      timeZone: options?.timeZone ?? "UTC",
    }).format(date)
  )

export const dateToString = (published: Date | string) =>
  new globalThis.Date(published).toISOString().split("T")[0]

export const isValidDate = (
  dateString?: Date | string | number | null
): boolean => {
  if (!dateString) return false
  const date = new Date(dateString)
  return !isNaN(date.getTime())
}

export const getValidDate = (
  dateValue: Date | string | number | null | undefined
): Date | null =>
  isValidDate(dateValue) ? new Date(dateValue as Date | string) : null

export const formatDate = (
  date: string,
  locale: string = "en-US",
  options?: Intl.DateTimeFormatOptions
) => {
  if (/^\d{4}$/.test(date)) {
    return date
  }
  // Guard malformed input (e.g. RSS pubDate / frontmatter) so callers can
  // render the result directly without their own NaN check.
  if (!isValidDate(date)) {
    return ""
  }
  // Intl rejects dateStyle/timeStyle alongside field options like month
  const styled = options?.dateStyle || options?.timeStyle
  return formatDateTime(
    locale,
    new Date(date),
    styled
      ? options
      : { month: "long", day: "numeric", year: "numeric", ...options }
  )
}

/**
 * Format a {@link PartialDate} at whatever precision it carries: a year, a
 * quarter, a month and year, or a full date. Used by the upgrade data layer,
 * where a date is only ever as precise as its source.
 *
 * Built through `dateTimeFormat` so Arabic and Urdu get the right numbering
 * system, and pinned to UTC so a `{ year, month, day }` never renders as the
 * previous day for viewers behind UTC.
 *
 * Quarters can't go through `Intl` — there is no quarter skeleton, and "Q4
 * 2026" is written very differently across locales — so the caller passes a
 * `formatQuarter` that renders a translated pattern. It is required rather than
 * optional so a quarter date can never silently degrade to just its year.
 */
export const formatPartialDate = (
  { year, quarter, month, day }: PartialDate,
  locale: string = DEFAULT_LOCALE,
  formatQuarter: (quarter: number, year: number) => string
) => {
  if (quarter) return formatQuarter(quarter, year)

  const date = new Date(Date.UTC(year, (month ?? 1) - 1, day ?? 1))
  return formatDateTime(locale, date, {
    year: "numeric",
    ...(month && { month: "long" }),
    ...(day && { day: "numeric" }),
  })
}

export const formatDateRange = (
  start: string,
  end: string | null,
  locale: string = DEFAULT_LOCALE,
  options?: Intl.DateTimeFormatOptions
) =>
  normalizeIntlSpaces(
    dateTimeFormat(locale, {
      timeZone: "UTC",
      month: "short",
      day: "numeric",
      ...options,
    }).formatRange(new Date(start), new Date(end || start))
  )

export const getLocaleYear = (
  locale: string = "en-US",
  date?: ConstructorParameters<DateConstructor>[0]
) =>
  formatDateTime(locale, date ? new Date(date) : new Date(), {
    year: "numeric",
  })

/**
 * Get day of year for a given date (1-365/366)
 * Used as seed for deterministic daily rotation
 */
export const getDayOfYear = (date: Date): number => {
  // Differences are taken in UTC so a DST shift between January and `date`
  // cannot move the result to the neighbouring day.
  const start = Date.UTC(date.getFullYear(), 0, 0)
  const current = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  return Math.round((current - start) / 86400000)
}

/** True for an IANA time zone this runtime knows, e.g. "Europe/Berlin" */
export const isTimeZone = (timeZone: string) => {
  try {
    dateTimeFormat("en", { timeZone })
    return true
  } catch {
    return false
  }
}

/** Calendar day (`YYYY-MM-DD`) at `at` in `timeZone`: a key, not display text */
export const dayInZone = (timeZone: string, at = new Date()) =>
  dateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(at)

/** How far `timeZone`'s wall clock is ahead of UTC at `at`, in ms */
const zoneOffsetMs = (timeZone: string, at: number) => {
  const parts = Object.fromEntries(
    dateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
    })
      .formatToParts(at)
      .map(({ type, value }) => [type, Number(value)])
  )
  const wall = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second
  )
  return wall - Math.floor(at / 1000) * 1000
}

/**
 * Midnight in `timeZone` that starts the day `days` after the one at `at`
 * (0: today's, 1: tomorrow's). Corrected twice for a DST change in between.
 */
export const midnightInZone = (timeZone: string, at = new Date(), days = 0) => {
  const [year, month, day] = dayInZone(timeZone, at).split("-").map(Number)
  const wall = Date.UTC(year, month - 1, day + days)
  let utc = wall - zoneOffsetMs(timeZone, wall)
  utc = wall - zoneOffsetMs(timeZone, utc)
  return new Date(utc)
}
