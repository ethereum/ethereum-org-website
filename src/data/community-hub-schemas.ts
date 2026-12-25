import type { CommunityHubId } from "./community-hubs"

const WEEKDAYS = [
  "https://schema.org/Monday",
  "https://schema.org/Tuesday",
  "https://schema.org/Wednesday",
  "https://schema.org/Thursday",
  "https://schema.org/Friday",
] as const

export type CommunityHubSchemaData = {
  /** Translation key overriding the default Place name */
  hubNameKey?: string
  /** Translation key overriding the default EventSeries name */
  eventSeriesNameKey?: string
  address?: {
    streetAddress?: string
    addressLocality: string
    postalCode?: string
    addressCountry: string
  }
  containedInPlace?: {
    name: string
    url?: string
  }
  schedule: {
    startDate?: string
    startTime?: string
    endTime?: string
    repeatFrequency: string
    byDay: string | readonly string[]
    scheduleTimezone: string
  }
}

/**
 * Structured data metadata for community hubs.
 * Used to generate JSON-LD Service + Place + EventSeries schemas
 * for regional search discovery.
 *
 * hub.location is used as areaServed city name (no need to duplicate here).
 * Names are keys in the page-community-events namespace.
 */
export const communityHubSchemas: Record<
  CommunityHubId,
  CommunityHubSchemaData
> = {
  "buenos-aires": {
    address: {
      streetAddress: "Vedia 3892",
      addressLocality: "Buenos Aires",
      addressCountry: "AR",
    },
    containedInPlace: {
      name: "Aleph Hub",
    },
    schedule: {
      repeatFrequency: "P1D",
      byDay: WEEKDAYS,
      scheduleTimezone: "America/Argentina/Buenos_Aires",
    },
  },

  london: {
    address: {
      streetAddress: "41 Pitfield St",
      addressLocality: "London",
      postalCode: "N1 6DA",
      addressCountry: "GB",
    },
    containedInPlace: {
      name: "Encode Hub",
      url: "https://hub.encode.club/",
    },
    schedule: {
      repeatFrequency: "P1D",
      byDay: WEEKDAYS,
      scheduleTimezone: "Europe/London",
    },
  },

  berlin: {
    hubNameKey: "page-events-meta-hub-name-berlin",
    eventSeriesNameKey: "page-events-meta-coworking-name-berlin",
    address: {
      addressLocality: "Berlin",
      addressCountry: "DE",
    },
    schedule: {
      startTime: "10:00",
      endTime: "20:00",
      repeatFrequency: "P1W",
      byDay: "https://schema.org/Wednesday",
      scheduleTimezone: "Europe/Berlin",
    },
  },

  "hong-kong": {
    address: {
      streetAddress: "83 King Lam St",
      addressLocality: "Cheung Sha Wan",
      addressCountry: "HK",
    },
    containedInPlace: {
      name: "DoBe Hub",
    },
    schedule: {
      repeatFrequency: "P1D",
      byDay: WEEKDAYS,
      scheduleTimezone: "Asia/Hong_Kong",
    },
  },

  rome: {
    address: {
      streetAddress: "Largo Dino Frisullo",
      addressLocality: "Rome",
      addressCountry: "IT",
    },
    schedule: {
      repeatFrequency: "P1D",
      byDay: WEEKDAYS,
      scheduleTimezone: "Europe/Rome",
    },
  },

  lagos: {
    address: {
      streetAddress: "25 Talabi Ademola Street, Abadek Avenue, Ogunlewe St",
      addressLocality: "Igbogbo Ikorodu",
      postalCode: "104102",
      addressCountry: "NG",
    },
    containedInPlace: {
      name: "Web3Bridge",
      url: "https://www.web3bridge.com/",
    },
    schedule: {
      repeatFrequency: "P1D",
      byDay: WEEKDAYS,
      scheduleTimezone: "Africa/Lagos",
    },
  },
}
