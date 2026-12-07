import { expect, test } from "@playwright/test"

import { getAppSecurityNotice, isAppDiscoverable } from "@/lib/utils/apps"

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
