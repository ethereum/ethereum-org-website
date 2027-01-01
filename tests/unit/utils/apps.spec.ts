import { expect, test } from "@playwright/test"

import {
  getAppSecurityNotice,
  isAppDiscoverable,
  translateSubcategory,
} from "@/lib/utils/apps"
import { slugify } from "@/lib/utils/url"

test("Tornado Cash is hidden from discovery but still has an advisory", () => {
  expect(isAppDiscoverable({ name: "Tornado Cash" })).toBe(false)
  expect(getAppSecurityNotice("tornado-cash")?.links[0].href).toBe(
    "https://blog.ethereum.org/2026/12/06/bn254-security-warning"
  )
})

test("Unrelated apps stay discoverable without a notice", () => {
  expect(isAppDiscoverable({ name: "Fluidkey" })).toBe(true)
  expect(getAppSecurityNotice("fluidkey")).toBeUndefined()
})

for (const name of ["RAILGUN"]) {
  test(`${name} stays discoverable with a scoped security notice`, () => {
    expect(isAppDiscoverable({ name })).toBe(true)
    expect(getAppSecurityNotice(slugify(name))?.links[0].href).toBe(
      "https://x.com/RAILGUN_Project/status/2129601273343402406"
    )
  })
}

for (const name of ["Privacy Pools", "0xbow"]) {
  test(`${name} stays discoverable with a scoped security notice`, () => {
    expect(isAppDiscoverable({ name })).toBe(true)
    expect(getAppSecurityNotice(slugify(name))?.links[0].href).toBe(
      "https://x.com/0xprivacypools/status/2129629164882006054"
    )
  })
}

test("Kohaku stays discoverable and links both affected projects", () => {
  expect(isAppDiscoverable({ name: "Kohaku" })).toBe(true)
  expect(getAppSecurityNotice("kohaku")?.links.map(({ href }) => href)).toEqual(
    [
      "https://x.com/RAILGUN_Project/status/2129601273343402406",
      "https://x.com/0xprivacypools/status/2129629164882006054",
    ]
  )
})

for (const name of [
  "Semaphore",
  "Self",
  "Rarimo",
  "Freedom Tool",
  "ZKPassport",
  "The Interfold",
  "zkPDF",
  "Zupass",
]) {
  test(`${name} stays discoverable with the BN254 proof notice`, () => {
    expect(isAppDiscoverable({ name })).toBe(true)
    const notice = getAppSecurityNotice(slugify(name))
    expect(notice?.textKey).toBe("page-apps-security-zk-proofs")
    expect(notice?.links[0].href).toBe(
      "https://blog.ethereum.org/2026/12/06/bn254-security-warning"
    )
  })
}

test("Subcategory tags are translated, unknown ones keep the raw tag", () => {
  const messages: Record<string, string> = {
    "subcategory-lending-and-borrowing": "Préstamos",
  }
  const t = Object.assign((key: string) => messages[key], {
    has: (key: string) => key in messages,
  })
  expect(translateSubcategory(t, "Lending and borrowing")).toBe("Préstamos")
  expect(translateSubcategory(t, "Brand new tag")).toBe("Brand new tag")
})
