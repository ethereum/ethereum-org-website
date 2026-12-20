import countries from "i18n-iso-countries"
import { z } from "zod"

import type { CuratedEvent, EventItem, EventSeries } from "@/lib/types"

import { EVENT_TYPES } from "@/lib/utils/event-types"
import {
  curatedToEventItem,
  isExactMatch,
  MONTH_RE,
  normalizeTitle,
  parseUrl,
} from "@/lib/utils/events"
import { getContinentByCountryCode } from "@/lib/utils/geography"

const DAY_RE = /^\d{4}-\d{2}-\d{2}$/
const KEBAB_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/

const isValidDay = (date: string) => {
  if (!DAY_RE.test(date)) return false
  const parsed = new Date(`${date}T00:00:00Z`)
  return (
    !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(date)
  )
}

const isValidMonth = (month: string) =>
  MONTH_RE.test(month) && isValidDay(`${month}-01`)

const isHttpsUrl = (value: string) =>
  /^https:\/\//.test(value) && parseUrl(value) !== null

const https = z.string().refine(isHttpsUrl, "must be an https URL")
const text = z.string().trim().min(1)
const countryCode = z
  .string()
  .refine(
    (code) => code === code.toUpperCase() && countries.isValid(code),
    "must be an ISO 3166-1 alpha-2 code"
  )
  .refine(
    (code) => !!getContinentByCountryCode(code),
    "has no continent; add the country to CONTINENT_COUNTRIES in src/lib/utils/geography.ts"
  )
const eventDate = z
  .string()
  .refine(
    (date) => isValidDay(date) || isValidMonth(date),
    "must be YYYY-MM-DD or YYYY-MM"
  )
const socials = {
  twitter: https.optional(),
  farcaster: https.optional(),
  discord: https.optional(),
  telegram: https.optional(),
}

const seriesSchema = z.strictObject({
  id: z.string().regex(KEBAB_RE, "must be kebab-case"),
  name: text,
  link: https,
  type: z.enum(EVENT_TYPES),
  country: countryCode.optional(),
  aliases: z
    .array(
      z
        .string()
        .refine(
          (alias) => normalizeTitle(alias).length >= 4,
          "is too short to match safely"
        )
    )
    .optional(),
  logoImage: https.optional(),
  ...socials,
})

const editionSchema = z.strictObject({
  series: z.string().optional(),
  title: text,
  link: https,
  startDate: eventDate,
  endDate: eventDate,
  city: text.optional(),
  country: countryCode.optional(),
  online: z.boolean().optional(),
  type: z.enum(EVENT_TYPES).optional(),
  tags: z.array(text).optional(),
  highlight: z.boolean().optional(),
  status: z.enum(["scheduled", "cancelled", "hidden"]).optional(),
  logoImage: https.optional(),
  bannerImage: https.optional(),
  ...socials,
  evidence: z.array(
    z.strictObject({
      url: https,
      quote: text,
      checked: z.string().refine(isValidDay, "must be YYYY-MM-DD"),
    })
  ),
})

const schemaErrors = (label: string, error: z.ZodError) =>
  error.issues.map(
    (issue) => `${label}: ${issue.path.join(".") || "entry"} ${issue.message}`
  )

/** Schema and consistency errors in the curated events data; empty when valid. */
export function validateCuratedEvents(
  seriesList: unknown,
  editions: unknown,
  today: string = new Date().toISOString().slice(0, 10)
): string[] {
  if (!Array.isArray(seriesList) || !Array.isArray(editions))
    return ["series.json and editions.json must each contain an array"]
  const errors: string[] = []
  const seriesById = new Map<string, EventSeries>()

  seriesList.forEach((entry, i) => {
    const parsed = seriesSchema.safeParse(entry)
    const label = `series[${i}]`
    if (!parsed.success)
      return errors.push(...schemaErrors(label, parsed.error))
    const series: EventSeries = parsed.data
    if (seriesById.has(series.id))
      errors.push(`${label}: duplicate id "${series.id}"`)
    seriesById.set(series.id, series)
  })

  const valid: { index: number; edition: CuratedEvent; item: EventItem }[] = []
  editions.forEach((entry, i) => {
    const parsed = editionSchema.safeParse(entry)
    const label = `editions[${i}]`
    if (!parsed.success)
      return errors.push(...schemaErrors(label, parsed.error))
    const edition: CuratedEvent = parsed.data
    const labelled = `${label} (${edition.title})`
    const series = edition.series ? seriesById.get(edition.series) : undefined
    const status = edition.status ?? "scheduled"
    const before = errors.length

    if (edition.series && !series)
      errors.push(`${labelled}: unknown series "${edition.series}"`)
    if (edition.startDate.length !== edition.endDate.length)
      errors.push(`${labelled}: startDate and endDate need the same precision`)
    else if (edition.endDate < edition.startDate)
      errors.push(`${labelled}: endDate is before startDate`)
    if (!edition.type && !series)
      errors.push(`${labelled}: type is required without a series`)
    if (edition.online && (edition.city || edition.country))
      errors.push(`${labelled}: online editions take no city or country`)
    if (
      status === "scheduled" &&
      !edition.online &&
      !edition.country &&
      !series?.country
    )
      errors.push(`${labelled}: country is required unless online`)
    if (status !== "hidden" && !edition.evidence.length)
      errors.push(`${labelled}: at least one evidence entry is required`)
    edition.evidence.forEach((evidence, j) => {
      if (evidence.checked > today)
        errors.push(`${labelled}: evidence[${j}].checked is in the future`)
    })

    if (errors.length === before)
      valid.push({
        index: i,
        edition,
        item: curatedToEventItem(edition, series),
      })
  })

  const seriesOf = (edition: CuratedEvent) =>
    edition.series ? seriesById.get(edition.series) : undefined
  valid.forEach((a, i) =>
    valid.slice(i + 1).forEach((b) => {
      if (
        isExactMatch(b.item, a.item, seriesOf(a.edition)) ||
        isExactMatch(a.item, b.item, seriesOf(b.edition))
      )
        errors.push(
          `editions[${a.index}] and editions[${b.index}] describe the same event ("${a.item.title}")`
        )
    })
  )

  return errors
}
