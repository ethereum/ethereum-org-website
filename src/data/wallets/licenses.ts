import type { WalletData } from "@/lib/types"

import { WALLET_DEVICE_IDS, type WalletDeviceId } from "./devices"

/**
 * License values copied from Walletbeat's taxonomy (MIT,
 * https://github.com/walletbeat/walletbeat/blob/master/src/schema/features/transparency/license.ts),
 * plus AGPL-3.0, which it doesn't list.
 */
export const WALLET_LICENSES = {
  "Apache-2.0": "open-source",
  "GPL-3.0": "open-source",
  "AGPL-3.0": "open-source",
  "BSD-3-Clause": "open-source",
  MIT: "open-source",
  // MIT plus a restriction (e.g. Commons Clause): not OSI-approved.
  "MIT-C": "source-available",
  "BUSL-1.1": "source-available",
  _PROPRIETARY_SOURCE_AVAILABLE: "source-available",
  _UNLICENSED_VISIBLE: "source-available",
  _PROPRIETARY: "closed-source",
} as const

export type WalletLicense = keyof typeof WALLET_LICENSES

export type LicenseGrade = (typeof WALLET_LICENSES)[WalletLicense]

const GRADE_ORDER: LicenseGrade[] = [
  "open-source",
  "source-available",
  "closed-source",
]

/**
 * The least open license among the selected `devices` the wallet ships on, or
 * among all of its devices when none of them is selected.
 */
export function getLicenseGrade(
  license: WalletData["license"],
  walletDevices: Record<WalletDeviceId, boolean>,
  selected: readonly string[] = []
): LicenseGrade {
  if (typeof license === "string") return WALLET_LICENSES[license]
  const shipped = WALLET_DEVICE_IDS.filter((device) => walletDevices[device])
  const picked = shipped.filter((device) => selected.includes(device))
  const devices = picked.length ? picked : shipped
  const licenses = devices.length
    ? devices.map((device) => license[device] ?? license.default)
    : [license.default]
  return GRADE_ORDER[
    Math.max(...licenses.map((l) => GRADE_ORDER.indexOf(WALLET_LICENSES[l])))
  ]
}
