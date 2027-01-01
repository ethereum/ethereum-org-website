import { expect, test } from "@playwright/test"

import type { CuratedEvent, EventItem, EventSeries } from "@/lib/types"

import { getEventTypes, isEventOver } from "@/lib/utils/event-types"
import {
  curatedToEventItem,
  formatEventDate,
  getEventLocation,
  isSchemaEvent,
  matchesEventSearch,
  mergeEvents,
  toSchemaDate,
} from "@/lib/utils/events"
import {
  CONTINENT_COUNTRIES,
  getCountryCode,
  localizeLocation,
  parseLocationToContinent,
} from "@/lib/utils/geography"

import curatedEditions from "@/data/events/editions.json"
import { validateCuratedEvents } from "@/data/events/schema"
import curatedSeries from "@/data/events/series.json"

const NOW = new Date("2027-01-15T12:00:00Z")

const evidence = [
  {
    url: "https://ethcc.io/",
    quote: "EthCC[10] April 12-15",
    checked: "2027-01-10",
  },
]

const series: EventSeries[] = [
  {
    id: "ethcc",
    name: "EthCC",
    link: "https://ethcc.io/",
    type: "conference",
    country: "FR",
  },
]

const feedEvent = (overrides: Partial<EventItem>): EventItem => ({
  title: "Feed Event",
  logoImage: "https://s3.example/logo.png",
  bannerImage: "",
  startTime: "2027-04-12T00:00:00+00:00",
  endTime: "2027-04-15T00:00:00+00:00",
  location: "",
  link: "https://example.org/",
  tags: ["Conference"],
  id: "feed-event",
  eventTypes: ["conference"],
  isOnline: false,
  continent: null,
  twitter: "https://x.com/feed",
  ...overrides,
})

const edition = (overrides: Partial<CuratedEvent>): CuratedEvent => ({
  series: "ethcc",
  title: "EthCC[10]",
  link: "https://ethcc.io/",
  startDate: "2027-04-12",
  endDate: "2027-04-15",
  city: "Cannes",
  evidence,
  ...overrides,
})

test.describe("curatedToEventItem", () => {
  test("derives location and continent from the ISO country", () => {
    const item = curatedToEventItem(edition({}), series[0])
    expect(item.location).toBe("Cannes, France")
    expect(item.country).toBe("FR")
    expect(item.continent).toBe("europe")
    expect(item.startTime).toBe("2027-04-12T00:00:00+00:00")
    expect(item.endTime).toBe("2027-04-15T00:00:00+00:00")
    expect(item.eventTypes).toEqual(["conference"])
    expect(item.datePrecision).toBeUndefined()
  })

  test("spans the whole month for a month-only date", () => {
    const item = curatedToEventItem(
      edition({ startDate: "2027-02", endDate: "2027-02" }),
      series[0]
    )
    expect(item.datePrecision).toBe("month")
    expect(item.startTime).toBe("2027-02-01T00:00:00+00:00")
    expect(item.endTime).toBe("2027-02-28T00:00:00+00:00")
  })

  test("marks online editions", () => {
    const item = curatedToEventItem(
      edition({ online: true, city: undefined }),
      series[0]
    )
    expect(item.isOnline).toBe(true)
    expect(item.location).toBe("Online")
    expect(item.continent).toBeNull()
  })

  test("resolves images through the mirror map", () => {
    const item = curatedToEventItem(
      edition({ logoImage: "https://ethcc.io/logo.png" }),
      series[0],
      { "https://ethcc.io/logo.png": "https://s3.example/mirrored.png" }
    )
    expect(item.logoImage).toBe("https://s3.example/mirrored.png")
  })

  test("leaves unmirrored images empty", () => {
    const item = curatedToEventItem(
      edition({ logoImage: "https://ethcc.io/logo.png" }),
      series[0]
    )
    expect(item.logoImage).toBe("")
  })
})

const ethglobal: EventSeries[] = [
  {
    id: "ethglobal-new-york",
    name: "ETHGlobal New York",
    link: "https://ethglobal.com/",
    type: "hackathon",
    country: "US",
  },
  {
    id: "ethglobal-tokyo",
    name: "ETHGlobal Tokyo",
    link: "https://ethglobal.com/",
    type: "hackathon",
    country: "JP",
  },
]

test.describe("mergeEvents", () => {
  test("ignores the feed's city when its country disagrees", () => {
    const feed = [
      feedEvent({
        title: "EthCC[10]",
        link: "https://ethcc.io/",
        location: "Tokyo, Japan",
      }),
    ]
    const [merged] = mergeEvents(
      feed,
      [edition({ city: undefined })],
      series,
      {},
      NOW
    )
    expect(merged.location).toBe("France")
    expect(merged.city).toBeUndefined()
  })

  test("a cancelled conference on an organizer's homepage keeps their meetup", () => {
    const feed = [
      feedEvent({
        title: "Org Meetup",
        link: "https://org.example/meetup",
        eventTypes: ["meetup"],
      }),
    ]
    const cancelled = edition({
      series: undefined,
      type: "conference",
      title: "Org Conf",
      link: "https://org.example/",
      country: "FR",
      status: "cancelled",
    })
    expect(
      mergeEvents(feed, [cancelled], [], {}, NOW).map((e) => e.title)
    ).toEqual(["Org Meetup"])
  })

  test("query strings tell editions apart", () => {
    const feed = [
      feedEvent({
        title: "Tokyo",
        link: "https://reg.example/register?id=tokyo",
        startTime: "2027-09-01T00:00:00+00:00",
        endTime: "2027-09-02T00:00:00+00:00",
      }),
    ]
    const cancelled = edition({
      series: undefined,
      type: "conference",
      title: "New York",
      link: "https://reg.example/register?id=ny",
      country: "US",
      startDate: "2027-06-01",
      endDate: "2027-06-02",
      status: "cancelled",
    })
    expect(mergeEvents(feed, [cancelled], [], {}, NOW)).toHaveLength(1)
  })

  test("an ended edition never claims an upcoming feed event", () => {
    const lisbon: EventSeries[] = [
      {
        id: "ethlisbon",
        name: "ETHLisbon",
        link: "https://ethlisbon.org/",
        type: "conference",
        country: "PT",
      },
    ]
    const feed = [
      feedEvent({
        title: "ETHLisbon September",
        link: "https://lu.ma/ethlisbon-sep",
        startTime: "2027-09-01T00:00:00+00:00",
        endTime: "2027-09-02T00:00:00+00:00",
      }),
    ]
    const march = edition({
      series: "ethlisbon",
      title: "ETHLisbon March",
      link: "https://ethlisbon.org/",
      startDate: "2027-03-01",
      endDate: "2027-03-02",
    })
    const titles = mergeEvents(
      feed,
      [march],
      lisbon,
      {},
      new Date("2027-04-01T00:00:00Z")
    ).map((e) => e.title)
    expect(titles).toEqual(["ETHLisbon September"])
  })

  test("tolerates null locations in feed data cached before the fix", () => {
    const feed = [
      feedEvent({
        title: "EthCC[10]",
        link: "https://ethcc.io/",
        location: null as unknown as string,
      }),
    ]
    const [merged] = mergeEvents(
      feed,
      [edition({ city: undefined })],
      series,
      {},
      NOW
    )
    expect(merged.location).toBe("France")
  })

  test("titles in other scripts only match when they are equal", () => {
    const feed = [
      feedEvent({ title: "ETH北京", link: "https://bj.example/" }),
      feedEvent({ title: "ETH上海", link: "https://sh.example/" }),
    ]
    const curated = edition({
      series: undefined,
      type: "conference",
      title: "ETH上海",
      link: "https://other.example/",
      country: "CN",
      status: "cancelled",
    })
    expect(
      mergeEvents(feed, [curated], [], {}, NOW).map((e) => e.title)
    ).toEqual(["ETH北京"])
  })

  test("series names match whole words only", () => {
    const devcon: EventSeries[] = [
      {
        id: "devcon",
        name: "Devcon",
        link: "https://devcon.org/",
        type: "conference",
      },
    ]
    const devconIX = edition({
      series: "devcon",
      title: "Devcon IX",
      link: "https://devcon.org/lisbon/",
      country: "PT",
      city: "Lisbon",
      startDate: "2027-10-12",
      endDate: "2027-10-14",
    })
    const feed = [
      feedEvent({
        title: "Devconnect 2027",
        link: "https://devconnect.org/",
        startTime: "2027-11-17T00:00:00+00:00",
        endTime: "2027-11-22T00:00:00+00:00",
      }),
      feedEvent({
        title: "Devcon 9",
        link: "https://lu.ma/devcon9",
        startTime: "2027-10-01T00:00:00+00:00",
        endTime: "2027-10-03T00:00:00+00:00",
      }),
    ]
    const titles = mergeEvents(feed, [devconIX], devcon, {}, NOW).map(
      (e) => e.title
    )
    expect(titles).toEqual(["Devcon IX", "Devconnect 2027"])
  })

  test("pairs an untyped feed event by series name and site", () => {
    const ethconf: EventSeries[] = [
      {
        id: "ethconf",
        name: "ETHConf",
        link: "https://ethconf.com/",
        type: "conference",
        country: "US",
      },
    ]
    const ethconf2027 = edition({
      series: "ethconf",
      title: "ETHConf 2027",
      link: "https://ethconf.com/",
      city: "New York",
      startDate: "2027-06-14",
      endDate: "2027-06-16",
    })
    const untyped = { tags: [], eventTypes: ["other" as const] }
    const feed = [
      feedEvent({
        ...untyped,
        title: "ETHConf",
        link: "https://ethconf.com/tickets?ref=ETHSTARS",
        startTime: "2027-06-14T00:00:00+00:00",
        endTime: "2027-06-15T00:00:00+00:00",
      }),
      feedEvent({
        ...untyped,
        title: "ETHConf Afterparty",
        link: "https://luma.com/ethconf-afterparty",
        startTime: "2027-06-15T00:00:00+00:00",
        endTime: "2027-06-15T00:00:00+00:00",
      }),
    ]
    const merged = mergeEvents(feed, [ethconf2027], ethconf, {}, NOW)
    expect(merged.map((e) => [e.title, e.eventTypes[0]])).toEqual([
      ["ETHConf 2027", "conference"],
      ["ETHConf Afterparty", "other"],
    ])
  })

  test("keeps untyped side events on a shared host separate", () => {
    const ethcluj: EventSeries[] = [
      {
        id: "ethcluj",
        name: "ETHCluj",
        link: "https://www.ethcluj.org/",
        type: "conference",
        country: "RO",
      },
    ]
    const ethcluj2027 = edition({
      series: "ethcluj",
      title: "ETHCluj 2027",
      link: "https://luma.com/ETHCluj-2027",
      city: "Cluj-Napoca",
      startDate: "2027-05-12",
      endDate: "2027-05-13",
    })
    const feed = [
      feedEvent({
        tags: [],
        eventTypes: ["other"],
        title: "ETHCluj Afterparty",
        link: "https://luma.com/ethcluj-afterparty",
        startTime: "2027-05-13T00:00:00+00:00",
        endTime: "2027-05-13T00:00:00+00:00",
      }),
    ]
    const titles = mergeEvents(feed, [ethcluj2027], ethcluj, {}, NOW).map(
      (e) => e.title
    )
    expect(titles).toEqual(["ETHCluj 2027", "ETHCluj Afterparty"])
  })

  test("drops feed events with unrenderable dates", () => {
    const feed = [feedEvent({ endTime: "invalid" })]
    expect(mergeEvents(feed, [], [], {}, NOW)).toHaveLength(0)
  })

  test("keeps the feed's city when the edition only names the country", () => {
    const feed = [
      feedEvent({
        title: "EthCC[10]",
        link: "https://ethcc.io/",
        location: "Cannes, France",
      }),
    ]
    const [merged] = mergeEvents(
      feed,
      [edition({ city: undefined })],
      series,
      {},
      NOW
    )
    expect(merged.location).toBe("Cannes, France")
    expect(merged.continent).toBe("europe")
    expect(getEventLocation(merged, "es")).toBe("Cannes, Francia")
  })

  test("a cancelled edition suppresses only its own series' feed event", () => {
    const feed = [
      feedEvent({
        title: "ETHGlobal New York",
        link: "https://ethglobal.com/events/newyork",
        eventTypes: ["hackathon"],
        startTime: "2027-06-01T00:00:00+00:00",
        endTime: "2027-06-03T00:00:00+00:00",
      }),
      feedEvent({
        title: "ETHGlobal Tokyo",
        link: "https://ethglobal.com/events/tokyo",
        eventTypes: ["hackathon"],
        startTime: "2027-09-01T00:00:00+00:00",
        endTime: "2027-09-03T00:00:00+00:00",
      }),
    ]
    const cancelled = edition({
      series: "ethglobal-new-york",
      title: "ETHGlobal New York 2027",
      link: "https://ethglobal.com/events/newyork",
      startDate: "2027-06-01",
      endDate: "2027-06-03",
      status: "cancelled",
    })
    const titles = mergeEvents(feed, [cancelled], ethglobal, {}, NOW).map(
      (e) => e.title
    )
    expect(titles).toEqual(["ETHGlobal Tokyo"])
  })

  test("pairs a rescheduled event by its URL", () => {
    const feed = [
      feedEvent({
        title: "Solo Conf",
        link: "https://solo.example/2027",
        startTime: "2027-05-01T00:00:00+00:00",
        endTime: "2027-05-02T00:00:00+00:00",
      }),
    ]
    const moved = edition({
      series: undefined,
      type: "conference",
      title: "Solo Conf 2027",
      link: "https://solo.example/2027",
      country: "DE",
      startDate: "2027-08-01",
      endDate: "2027-08-02",
    })
    const merged = mergeEvents(feed, [moved], [], {}, NOW)
    expect(merged).toHaveLength(1)
    expect(merged[0].startTime).toBe("2027-08-01T00:00:00+00:00")
  })

  test("skips ambiguous stale-date pairings", () => {
    const feed = [
      feedEvent({
        title: "EthCC side summit",
        link: "https://side.example/",
        startTime: "2027-09-01T00:00:00+00:00",
        endTime: "2027-09-02T00:00:00+00:00",
      }),
    ]
    const editions = [
      edition({}),
      edition({
        title: "EthCC Winter",
        link: "https://ethcc.io/winter",
        startDate: "2027-11-01",
        endDate: "2027-11-02",
      }),
    ]
    expect(mergeEvents(feed, editions, series, {}, NOW)).toHaveLength(3)
  })

  test("fills a feed event's missing location from the curated edition", () => {
    const feed = [
      feedEvent({
        title: "EthCC[10]",
        link: "https://ethcc.io/",
        location: "",
      }),
    ]
    const [merged, ...rest] = mergeEvents(feed, [edition({})], series, {}, NOW)
    expect(rest).toHaveLength(0)
    expect(merged.location).toBe("Cannes, France")
    expect(merged.continent).toBe("europe")
    // Feed-only fields survive the overlay
    expect(merged.logoImage).toBe("https://s3.example/logo.png")
    expect(merged.twitter).toBe("https://x.com/feed")
  })

  test("matches a series by name even when the feed dates are stale", () => {
    const feed = [
      feedEvent({
        title: "EthCC 10",
        link: "https://lu.ma/ethcc",
        startTime: "2027-07-01T00:00:00+00:00",
        endTime: "2027-07-04T00:00:00+00:00",
      }),
    ]
    const merged = mergeEvents(feed, [edition({})], series, {}, NOW)
    expect(merged).toHaveLength(1)
    expect(merged[0].startTime).toBe("2027-04-12T00:00:00+00:00")
  })

  test("keeps side events of a series separate", () => {
    const feed = [
      feedEvent({
        title: "EthCC Happy Hour",
        link: "https://lu.ma/ethcc-hh",
        startTime: "2027-07-01T00:00:00+00:00",
        endTime: "2027-07-01T00:00:00+00:00",
        eventTypes: ["meetup"],
      }),
    ]
    expect(mergeEvents(feed, [edition({})], series, {}, NOW)).toHaveLength(2)
  })

  test("keeps a side event during the conference week separate", () => {
    const feed = [
      feedEvent({
        title: "EthCC Happy Hour",
        link: "https://lu.ma/ethcc-hh",
        startTime: "2027-04-13T00:00:00+00:00",
        endTime: "2027-04-13T00:00:00+00:00",
        eventTypes: ["meetup"],
      }),
    ]
    expect(mergeEvents(feed, [edition({})], series, {}, NOW)).toHaveLength(2)
  })

  test("does not match different pages on a shared host", () => {
    const feed = [feedEvent({ title: "Other", link: "https://lu.ma/other" })]
    const curated = edition({
      series: undefined,
      type: "conference",
      title: "Mine",
      link: "https://lu.ma/mine",
      country: "FR",
    })
    expect(mergeEvents(feed, [curated], series, {}, NOW)).toHaveLength(2)
  })

  test("drops cancelled and hidden editions along with their feed match", () => {
    const feed = [feedEvent({ title: "EthCC[10]", link: "https://ethcc.io/" })]
    for (const status of ["cancelled", "hidden"] as const) {
      expect(
        mergeEvents(feed, [edition({ status })], series, {}, NOW)
      ).toHaveLength(0)
    }
  })

  test("removes ended events and sorts by start", () => {
    const feed = [
      feedEvent({
        title: "Later",
        link: "https://later.example/",
        startTime: "2027-06-01T00:00:00+00:00",
        endTime: null,
      }),
      feedEvent({
        title: "Ended",
        link: "https://ended.example/",
        startTime: "2027-01-01T00:00:00+00:00",
        endTime: "2027-01-03T00:00:00+00:00",
      }),
      feedEvent({
        title: "Last day",
        link: "https://today.example/",
        startTime: "2027-01-13T00:00:00+00:00",
        endTime: "2027-01-15T00:00:00+00:00",
      }),
    ]
    const titles = mergeEvents(feed, [], [], {}, NOW).map((e) => e.title)
    expect(titles).toEqual(["Last day", "Later"])
  })

  test("treats a feed conference spanning a whole month as month-only", () => {
    const feed = [
      feedEvent({
        startTime: "2027-03-01T00:00:00+00:00",
        endTime: "2027-03-31T00:00:00+00:00",
      }),
    ]
    expect(mergeEvents(feed, [], [], {}, NOW)[0].datePrecision).toBe("month")
  })

  test("replaces a feed month placeholder with curated exact dates", () => {
    const feed = [
      feedEvent({
        title: "EthCC[10]",
        link: "https://ethcc.io/",
        startTime: "2027-04-01T00:00:00+00:00",
        endTime: "2027-04-30T00:00:00+00:00",
      }),
    ]
    const [merged] = mergeEvents(feed, [edition({})], series, {}, NOW)
    expect(merged.datePrecision).toBeUndefined()
    expect(merged.startTime).toBe("2027-04-12T00:00:00+00:00")
  })
})

test.describe("event formatting", () => {
  test("formats month-only dates as month and year", () => {
    const event = {
      startTime: "2027-03-01T00:00:00+00:00",
      endTime: "2027-03-31T00:00:00+00:00",
      datePrecision: "month" as const,
    }
    expect(formatEventDate(event, "en")).toBe("March 2027")
  })

  test("localizes the country from its code", () => {
    expect(
      getEventLocation(
        { location: "Cannes, France", city: "Cannes", country: "FR" },
        "es"
      )
    ).toBe("Cannes, Francia")
  })

  test("emits midnight-UTC times as schema.org dates", () => {
    expect(toSchemaDate("2027-04-12T00:00:00+00:00")).toBe("2027-04-12")
    expect(toSchemaDate("2027-04-12T18:00:00+02:00")).toBe(
      "2027-04-12T18:00:00+02:00"
    )
  })

  test("ends a timed event at its end time", () => {
    const event = {
      startTime: "2027-01-15T09:00:00+00:00",
      endTime: "2027-01-15T17:00:00+00:00",
    }
    expect(isEventOver(event, new Date("2027-01-15T18:00:00Z"))).toBe(true)
  })

  test("classifies feed tags by priority", () => {
    expect(getEventTypes(["Meetup", "Conference"])).toEqual([
      "conference",
      "meetup",
    ])
    expect(getEventTypes(["DeFi"])).toEqual(["other"])
  })

  test("keeps an event listed through its last day", () => {
    const event = {
      startTime: "2027-01-13T00:00:00+00:00",
      endTime: "2027-01-15T00:00:00+00:00",
    }
    expect(isEventOver(event, new Date("2027-01-15T23:59:00Z"))).toBe(false)
    expect(isEventOver(event, new Date("2027-01-16T00:00:00Z"))).toBe(true)
  })

  test("excludes month-only events from schema.org output", () => {
    const item = curatedToEventItem(
      edition({ startDate: "2027-04", endDate: "2027-04" }),
      series[0]
    )
    expect(isSchemaEvent(item)).toBe(false)
    expect(isSchemaEvent(curatedToEventItem(edition({}), series[0]))).toBe(true)
  })
})

test.describe("parseLocationToContinent", () => {
  test("resolves country spellings through ISO codes", () => {
    expect(parseLocationToContinent("Prague, Czechia")).toBe("europe")
    expect(parseLocationToContinent("New York, United States")).toBe(
      "north-america"
    )
    expect(parseLocationToContinent("Vilnius, Lithuania")).toBe("europe")
    expect(parseLocationToContinent(null)).toBeNull()
  })
})

test.describe("getCountryCode", () => {
  test("knows every country in the continent mapping", () => {
    const unknown = Object.values(CONTINENT_COUNTRIES)
      .flat()
      .filter((country) => !getCountryCode(country))
    expect(unknown).toEqual([])
    expect(localizeLocation("Chisinau, Moldova", "it")).not.toContain("Moldova")
  })
})

test.describe("matchesEventSearch", () => {
  const fields = ["Devcon Mumbai", "Mumbai, भारत", null, "conference"]

  test("matches queries in any script", () => {
    expect(matchesEventSearch(fields, "भारत")).toBe(true)
    expect(matchesEventSearch(["ETHTokyo", "Tokyo, 日本"], "日本")).toBe(true)
    expect(matchesEventSearch(["Москва"], "москва")).toBe(true)
    for (const query of ["東京", "Москва", "مؤتمر", "भरत"])
      expect(matchesEventSearch(fields, query)).toBe(false)
  })

  test("ignores case, punctuation and surrounding space", () => {
    expect(matchesEventSearch(fields, " DEVCON,  mumbai ")).toBe(true)
  })

  test("a query with nothing to search for matches nothing", () => {
    expect(matchesEventSearch(fields, "?!")).toBe(false)
  })
})

test.describe("validateCuratedEvents", () => {
  test("accepts a valid edition", () => {
    expect(validateCuratedEvents(series, [edition({})], "2027-01-15")).toEqual(
      []
    )
  })

  test("reports schema errors", () => {
    const errors = validateCuratedEvents(
      series,
      [
        edition({ country: "fr" }),
        edition({
          title: "No proof",
          link: "https://noproof.example/",
          startDate: "2027-09-01",
          endDate: "2027-08-01",
          evidence: [],
        }),
        edition({
          title: "Orphan",
          series: "nope",
          link: "https://orphan.example/",
          startDate: "2027-10-01",
          endDate: "2027-10-01",
        }),
      ],
      "2027-01-15"
    )
    expect(
      errors.some((e) => e.includes("must be an ISO 3166-1 alpha-2 code"))
    ).toBe(true)
    expect(errors.some((e) => e.includes("endDate is before startDate"))).toBe(
      true
    )
    expect(errors.some((e) => e.includes("evidence entry is required"))).toBe(
      true
    )
    expect(errors.some((e) => e.includes('unknown series "nope"'))).toBe(true)
  })

  test("rejects malformed fields without throwing", () => {
    const errors = validateCuratedEvents(
      series,
      [
        { ...edition({}), online: "false" },
        {
          ...edition({ title: "Bad tags", link: "https://b.example/" }),
          tags: "Hackathon",
          twitter: "invalid",
        },
        edition({
          title: "Bad date",
          link: "https://c.example/",
          startDate: "2027-13-01",
          endDate: "2027-13-02",
        }),
        {
          ...edition({ title: "Typo", link: "https://d.example/" }),
          cty: "Paris",
        },
      ],
      "2027-01-15"
    )
    expect(errors.some((e) => e.startsWith("editions[0]: online"))).toBe(true)
    expect(errors.some((e) => e.startsWith("editions[1]: tags"))).toBe(true)
    expect(errors.some((e) => e.startsWith("editions[1]: twitter"))).toBe(true)
    expect(errors.some((e) => e.startsWith("editions[2]: startDate"))).toBe(
      true
    )
    expect(errors.some((e) => e.startsWith("editions[3]"))).toBe(true)
  })

  test("allows two editions of one series in a year", () => {
    const editions = [
      edition({
        series: "ethglobal-new-york",
        title: "ETHGlobal New York 2027",
        link: "https://ethglobal.com/events/newyork",
        startDate: "2027-06-01",
        endDate: "2027-06-03",
      }),
      edition({
        series: "ethglobal-tokyo",
        title: "ETHGlobal Tokyo 2027",
        link: "https://ethglobal.com/events/tokyo",
        startDate: "2027-09-01",
        endDate: "2027-09-03",
      }),
    ]
    expect(validateCuratedEvents(ethglobal, editions, "2027-01-15")).toEqual([])
  })

  test("reports a non-array file", () => {
    expect(validateCuratedEvents({}, [])).toHaveLength(1)
  })

  test("reports duplicates in either row order", () => {
    const a = edition({ title: "EthCC[10]" })
    const b = edition({
      series: undefined,
      type: "conference",
      title: "EthCC Main Stage",
      link: "https://stage.example/",
      country: "FR",
    })
    for (const rows of [
      [a, b],
      [b, a],
    ]) {
      const errors = validateCuratedEvents(series, rows, "2027-01-15")
      expect(errors.some((e) => e.includes("describe the same event"))).toBe(
        true
      )
    }
  })

  test("reports duplicate editions", () => {
    const errors = validateCuratedEvents(
      series,
      [edition({}), edition({ title: "EthCC 10" })],
      "2027-01-15"
    )
    expect(errors.some((e) => e.includes("describe the same event"))).toBe(true)
  })

  test("the shipped curated data is valid", () => {
    expect(
      validateCuratedEvents(
        curatedSeries as EventSeries[],
        curatedEditions as CuratedEvent[]
      )
    ).toEqual([])
  })
})
