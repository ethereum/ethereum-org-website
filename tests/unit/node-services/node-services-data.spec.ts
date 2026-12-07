import { readFileSync } from "fs"

import { expect, test } from "@playwright/test"

import nodeServices, {
  cropsTotal,
  NODE_SERVICES_CRITERIA,
  NODE_SERVICES_MIN_CROPS,
  nodeServiceTagKeys,
  sortedNodeServices,
} from "@/data/node-services"

const messages: Record<string, string> = JSON.parse(
  readFileSync("src/intl/en/component-node-services.json", "utf8")
)

test("every listed service meets the CROPS line", () => {
  for (const service of nodeServices) {
    expect(cropsTotal(service), service.name).toBeGreaterThanOrEqual(
      NODE_SERVICES_MIN_CROPS
    )
  }
})

test("a source link is shown only for open source scored 2 or more", () => {
  for (const service of nodeServices) {
    expect(!!service.sourceHref, service.name).toBe(
      service.crops.openSource >= 2
    )
  }
})

test("ids are unique and every message a service needs exists", () => {
  const ids = nodeServices.map(({ id }) => id)
  expect(new Set(ids).size).toBe(ids.length)
  for (const service of nodeServices) {
    const keys = [
      `${service.id}-description`,
      `trust-${service.trustModel}`,
      ...nodeServiceTagKeys(service),
      ...service.features
        .filter((feature) => feature !== "verified-responses")
        .map((feature) => `feature-${feature}`),
    ]
    for (const key of keys) expect(messages[key], key).toBeTruthy()
  }
  for (const key of NODE_SERVICES_CRITERIA)
    expect(messages[`methodology-criterion-${key}`], key).toBeTruthy()
})

test("last verified dates are real dates no later than today", () => {
  for (const service of nodeServices) {
    expect(service.lastVerified).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    const date = new Date(`${service.lastVerified}T00:00:00Z`)
    expect(date.toISOString().slice(0, 10)).toBe(service.lastVerified)
    expect(date.getTime()).toBeLessThanOrEqual(Date.now())
  }
})

test("the list reads alphabetically", () => {
  const names = sortedNodeServices.map(({ name }) => name)
  expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)))
})
