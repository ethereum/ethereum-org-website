import { expect, test } from "@playwright/test"

import type { GeodeApiEventItem } from "@/lib/types"

import {
  findDuplicateEvents,
  isDuplicateEvent,
  mergeManualEvents,
  transformEvent,
  validateManualEvents,
} from "@/lib/utils/events"

import communityEvents from "@/data/community-events.json"

const event = (overrides: Partial<GeodeApiEventItem>): GeodeApiEventItem => ({
  title: "Devcon IX",
  logoImage: null,
  bannerImage: null,
  startTime: "2027-10-12T00:00:00+00:00",
  endTime: "2027-10-14T00:00:00+00:00",
  location: "Lisbon, Portugal",
  link: "https://devcon.org/lisbon/",
  tags: ["Conference"],
  ...overrides,
})

test.describe("isDuplicateEvent", () => {
  test("matches the same link with overlapping dates", () => {
    expect(
      isDuplicateEvent(
        event({}),
        event({
          title: "Ethereum dev conference",
          link: "https://www.devcon.org/lisbon",
        })
      )
    ).toBe(true)
  })

  test("matches titles that differ only by edition markers", () => {
    for (const title of ["Devcon 9", "DEVCON 2027", "Devcon"]) {
      expect(
        isDuplicateEvent(
          event({}),
          event({ title, link: "https://example.com" })
        )
      ).toBe(true)
    }
  })

  test("allows a one-day timezone offset", () => {
    expect(
      isDuplicateEvent(
        event({}),
        event({
          startTime: "2027-10-15T00:00:00+00:00",
          endTime: "2027-10-15T00:00:00+00:00",
        })
      )
    ).toBe(true)
  })

  test("does not match side events during the same week", () => {
    expect(
      isDuplicateEvent(
        event({}),
        event({ title: "ZK Day at Devcon", link: "https://zkday.example" })
      )
    ).toBe(false)
  })

  test("does not match a title that only shares one word", () => {
    for (const [a, b] of [
      ["Devcon IX", "Devcon Hackathon"],
      ["DID Summit", "ZK Summit"],
      ["Mix Week", "ETH Week"],
    ]) {
      expect(
        isDuplicateEvent(
          event({ title: a }),
          event({ title: b, link: "https://example.com" })
        )
      ).toBe(false)
    }
  })

  test("does not match a recurring event on other dates", () => {
    expect(
      isDuplicateEvent(
        event({}),
        event({
          startTime: "2028-10-12T00:00:00+00:00",
          endTime: "2028-10-14T00:00:00+00:00",
        })
      )
    ).toBe(false)
  })
})

test.describe("findDuplicateEvents", () => {
  test("flags manual entries already in the feed", () => {
    const [duplicate] = findDuplicateEvents(
      [event({})],
      [event({ title: "Devcon 9" })]
    )
    expect(duplicate.source).toBe("feed")
  })

  test("flags a manual entry repeated in the manual list", () => {
    const [duplicate] = findDuplicateEvents([event({}), event({})], [])
    expect(duplicate.source).toBe("manual")
  })

  test("passes distinct events", () => {
    expect(
      findDuplicateEvents(
        [event({})],
        [event({ title: "EthCC", link: "https://ethcc.io" })]
      )
    ).toEqual([])
  })
})

test.describe("mergeManualEvents", () => {
  const now = new Date("2027-01-01T00:00:00Z")

  test("keeps the manual entry over its feed duplicate and sorts by start", () => {
    const feedDevcon = transformEvent(event({ title: "Devcon 9" }))
    const ethcc = transformEvent(
      event({
        title: "EthCC",
        link: "https://ethcc.io",
        startTime: "2027-04-12T00:00:00+00:00",
        endTime: "2027-04-15T00:00:00+00:00",
      })
    )
    const merged = mergeManualEvents([feedDevcon, ethcc], [event({})], now)
    expect(merged.map((e) => e.title)).toEqual(["EthCC", "Devcon IX"])
    expect(merged[1].eventTypes).toEqual(["conference"])
    expect(merged[1].continent).toBe("europe")
  })

  test("drops past manual events and survives a missing feed", () => {
    const past = event({
      startTime: "2026-01-01T00:00:00+00:00",
      endTime: "2026-01-02T00:00:00+00:00",
    })
    expect(mergeManualEvents(null, [past, event({})], now)).toHaveLength(1)
  })
})

test.describe("community-events.json", () => {
  test("every entry is valid", () => {
    expect(validateManualEvents(communityEvents)).toEqual([])
  })

  test("has no duplicates within the file", () => {
    expect(
      findDuplicateEvents(communityEvents as GeodeApiEventItem[], [])
    ).toEqual([])
  })

  test("rejects malformed entries", () => {
    expect(
      validateManualEvents([
        event({
          link: "http://insecure.example",
          logoImage: "/images/x.png",
          bannerImage: "https://devcon.org/banner.jpg",
        }),
      ])
    ).toHaveLength(3)
  })
})
