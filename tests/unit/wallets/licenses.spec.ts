import { expect, test } from "@playwright/test"

import { getLicenseGrade } from "@/data/wallets/licenses"

// Rabby's shape: MIT everywhere except an unlicensed mobile repo.
const license = { default: "MIT", mobile: "_UNLICENSED_VISIBLE" } as const
const devices = { desktop: true, mobile: true, browser: true, hardware: false }

test("grade follows the selected devices", () => {
  expect(getLicenseGrade(license, devices, ["browser"])).toBe("open-source")
  expect(getLicenseGrade(license, devices, ["mobile"])).toBe("source-available")
  expect(getLicenseGrade(license, devices, ["browser", "mobile"])).toBe(
    "source-available"
  )
})

test("no shipped device selected falls back to the least open platform", () => {
  expect(getLicenseGrade(license, devices)).toBe("source-available")
  expect(getLicenseGrade(license, devices, ["hardware"])).toBe(
    "source-available"
  )
  expect(
    getLicenseGrade(license, { ...devices, mobile: false }, ["hardware"])
  ).toBe("open-source")
})

test("a device override beats a less open default", () => {
  const trezor = {
    default: "_PROPRIETARY_SOURCE_AVAILABLE",
    hardware: "GPL-3.0",
  } as const
  const shipped = {
    desktop: true,
    mobile: true,
    browser: false,
    hardware: true,
  }
  expect(getLicenseGrade(trezor, shipped, ["hardware"])).toBe("open-source")
  expect(getLicenseGrade(trezor, shipped)).toBe("source-available")
})

test("a single license ignores devices", () => {
  expect(getLicenseGrade("MIT-C", devices, ["browser"])).toBe(
    "source-available"
  )
  expect(getLicenseGrade("_PROPRIETARY", devices)).toBe("closed-source")
})
