import { expect, test } from "@playwright/test"

import { isCancelled } from "@/components/Account/api"

test("a closed passkey prompt counts as cancelled, thrown or returned", () => {
  expect(isCancelled(new DOMException("", "NotAllowedError"))).toBe(true)
  // What Better Auth returns for the same error
  expect(
    isCancelled({ code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY", status: 400 })
  ).toBe(true)
})

test("other failures are not cancellations", () => {
  const failures = [
    new DOMException("", "SecurityError"),
    new Error("Failed to fetch"),
    { code: "ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED", status: 400 },
    { status: 500 },
    undefined,
    null,
  ]
  expect(failures.filter(isCancelled)).toEqual([])
})
