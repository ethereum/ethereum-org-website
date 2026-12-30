import { union } from "lodash"

import type {
  CatalogItemLink,
  ChainName,
  NonEVMChainName,
  Wallet,
  WalletData,
} from "@/lib/types"

import { formatDate } from "@/lib/utils/date"
import { getLocalizedDescription } from "@/lib/utils/i18n-descriptions"
import { getLanguageCodeName, safeLocale } from "@/lib/utils/intl"
import { stripMarkdown } from "@/lib/utils/md"
import { numberFormat } from "@/lib/utils/numbers"
import { seededShuffle } from "@/lib/utils/random"
import { capitalize } from "@/lib/utils/string"
import { slugify, toCatalogItemLink } from "@/lib/utils/url"
import {
  formatWalletFees,
  getNonSupportedLocaleWallets,
  getSupportedLanguages,
  getSupportedLocaleWallets,
} from "@/lib/utils/wallets"

import {
  buildDeviceLabels,
  getDeviceLabels,
  getWalletDevices,
  type WalletDeviceId,
} from "@/data/wallets/devices"
import {
  getWalletAdvancedFlags,
  type WalletFeatureKey,
} from "@/data/wallets/features"
import { WALLET_PERSONAS, type WalletPersonaId } from "@/data/wallets/personas"
import walletsData from "@/data/wallets/wallet-data"

export {
  isWalletPersonaId,
  PERSONA_TITLE_KEYS,
  WALLET_PERSONA_IDS,
  WALLET_PERSONAS,
  type WalletPersonaId,
} from "@/data/wallets/personas"

/** For JSON-LD `operatingSystem`. */
export function getWalletPlatforms(wallet: WalletData): string[] {
  const os: string[] = []
  if (wallet.ios) os.push("iOS")
  if (wallet.android) os.push("Android")
  if (wallet.linux) os.push("Linux")
  if (wallet.windows) os.push("Windows")
  if (wallet.macOS) os.push("macOS")
  if (wallet.chromium) os.push("Chromium (Extension)")
  if (wallet.firefox) os.push("Firefox")
  if (wallet.hardware) os.push("Hardware")
  return os
}

export const getWalletSlug = (
  wallet: Pick<WalletData, "name" | "slug">
): string => wallet.slug ?? slugify(wallet.name)

/** Slugs only — skips the shuffle and enrichment `getCatalogWallets` does. */
export const getAllWalletSlugs = (): string[] =>
  walletsData.map((wallet) => getWalletSlug(wallet))

/** A wallet qualifies for a persona when it has all of that persona's features. */
export function getWalletPersonaIds(wallet: WalletData): WalletPersonaId[] {
  return WALLET_PERSONAS.filter((persona) =>
    persona.features.every((feature) => wallet[feature as keyof WalletData])
  ).map((persona) => persona.id)
}

export type WalletNetwork = {
  id: ChainName | NonEVMChainName
  count: number
}

/** Distinct chains across the given wallets, most-supported first. */
export function getWalletNetworks(wallets: WalletData[]): WalletNetwork[] {
  const counts = new Map<ChainName | NonEVMChainName, number>()
  for (const wallet of wallets) {
    for (const chain of wallet.supported_chains) {
      counts.set(chain, (counts.get(chain) ?? 0) + 1)
    }
  }
  return [...counts.entries()]
    .map(([id, count]) => ({ id, count }))
    .sort((a, b) => b.count - a.count || a.id.localeCompare(b.id))
}

export function getWalletLanguageCodes(wallets: WalletData[]): string[] {
  return wallets.reduce(
    (acc, wallet) => union(acc, wallet.languages_supported),
    [] as string[]
  )
}

export type WalletLanguageOption = {
  code: string
  name: string
  count: number
}

/** Counts are relative to `wallets`, so persona pages get subset-accurate ones. */
export function getWalletLanguageOptions(
  wallets: WalletData[],
  locale: string
): WalletLanguageOption[] {
  return getWalletLanguageCodes(wallets)
    .map((code) => ({
      code,
      name: capitalize(getLanguageCodeName(code, locale) ?? code),
      count: wallets.filter((wallet) =>
        (wallet.languages_supported as string[]).includes(code)
      ).length,
    }))
    .sort((a, b) => a.name.localeCompare(b.name, safeLocale(locale)))
}

export type CatalogWallet = Wallet & {
  slug: string
  devices: Record<WalletDeviceId, boolean>
  personas: WalletPersonaId[]
  /** Only the enabled keys, so the client payload stays sparse. */
  advancedFlags: WalletFeatureKey[]
  descriptionStripped?: string
}

/**
 * The only wallet fields that cross to the client. A full `CatalogWallet` is
 * ~2KB serialized, 49 of them; detail views re-resolve the whole record
 * server-side via `getWalletBySlug`, so keep this to what the island reads.
 */
export type CatalogWalletCard = Pick<
  CatalogWallet,
  | "slug"
  | "name"
  | "image"
  | "devices"
  | "license"
  | "personas"
  | "advancedFlags"
  | "supportedLanguages"
  | "descriptionStripped"
  | "supported_chains"
  | "languages_supported"
  | "buy_crypto"
  | "withdraw_crypto"
  | "url"
> & {
  socialLinks: CatalogItemLink[]
  /** Already formatted, e.g. "Swap fee: 0.3%" — see `toCatalogCard`. */
  fees?: string
  /** The viewer's own language, when this wallet speaks it. */
  localeLanguage?: string
  /** `WalletData.notice` with its key already translated. */
  notice?: { text: string; url?: string }
}

export const toCatalogCard = (
  wallet: CatalogWallet,
  // Fees are formatted here so the ~20 fee intl keys never reach the client.
  intl: { t: WalletTranslator; locale: string }
): CatalogWalletCard => ({
  slug: wallet.slug,
  name: wallet.name,
  image: wallet.image,
  devices: wallet.devices,
  license: wallet.license,
  personas: wallet.personas,
  advancedFlags: wallet.advancedFlags,
  supported_chains: wallet.supported_chains,
  supportedLanguages: wallet.supportedLanguages,
  languages_supported: wallet.languages_supported,
  buy_crypto: wallet.buy_crypto,
  withdraw_crypto: wallet.withdraw_crypto,
  url: wallet.url,
  socialLinks: getWalletSocialLinks(wallet),
  // Omit the key rather than serialize a null.
  ...(wallet.descriptionStripped && {
    descriptionStripped: wallet.descriptionStripped,
  }),
  ...(wallet.fees?.length && {
    fees: formatWalletFees(wallet.fees, intl.locale, intl.t),
  }),
  ...(wallet.notice && {
    notice: {
      text: intl.t(wallet.notice.key),
      ...(wallet.notice.url && { url: wallet.notice.url }),
    },
  }),
  // `enrichWallet` hoists the viewer's language to the front of the list.
  ...((wallet.languages_supported as string[]).includes(intl.locale) && {
    localeLanguage: wallet.supportedLanguages[0],
  }),
})

type WalletTranslator = (
  key: string,
  values?: Record<string, string | number>
) => string

/** Translator bound to `page-wallet-descriptions`. */
export type WalletDescriptions = {
  has: (key: string) => boolean
  (key: string): string
}

export const getWalletSocialLinks = (wallet: WalletData): CatalogItemLink[] =>
  [
    toCatalogItemLink("x", wallet.twitter),
    toCatalogItemLink("discord", wallet.discord),
    toCatalogItemLink("telegram", wallet.telegram),
    toCatalogItemLink("reddit", wallet.reddit),
    toCatalogItemLink("github", wallet.repo_url),
  ].filter((link) => link !== undefined)

/**
 * Fallback for a wallet with no entry in `page-wallet-descriptions`, so its meta
 * description and JSON-LD are never just the bare wallet name. Returns undefined
 * when the data cannot fill the sentence; a real description always wins.
 */
export function buildWalletMetaDescription(
  wallet: CatalogWallet,
  t: WalletTranslator,
  locale: string
): string | undefined {
  const devices = getDeviceLabels(wallet.devices, buildDeviceLabels(t))
  const networkCount = wallet.supported_chains.length
  const languageCount = wallet.languages_supported.length
  if (!devices.length || !networkCount || !languageCount) return undefined

  const nf = numberFormat(locale)
  return t("page-find-wallet-meta-description-fallback", {
    wallet: wallet.name,
    devices: new Intl.ListFormat(safeLocale(locale), {
      style: "long",
      type: "conjunction",
    }).format(devices),
    // Counts drive plural selection; the formatted twins carry the locale's
    // numbering system, which ICU's `#` would bypass for ur.
    networkCount,
    networkCountFormatted: nf.format(networkCount),
    languageCount,
    languageCountFormatted: nf.format(languageCount),
  })
}

export function enrichWallet(
  wallet: WalletData,
  locale: string,
  descriptions: WalletDescriptions
): CatalogWallet {
  const description = getLocalizedDescription(
    descriptions,
    "wallet",
    getWalletSlug(wallet),
    ""
  )
  return {
    ...wallet,
    slug: getWalletSlug(wallet),
    // getSupportedLanguages mutates its argument — pass a copy.
    supportedLanguages: getSupportedLanguages(
      [...wallet.languages_supported],
      locale
    ),
    devices: getWalletDevices(wallet),
    personas: getWalletPersonaIds(wallet),
    advancedFlags: getWalletAdvancedFlags(wallet),
    descriptionStripped: description ? stripMarkdown(description) : undefined,
  }
}

/** Wallets supporting `locale` first, then the rest. */
export function getCatalogWallets(
  locale: string,
  descriptions: WalletDescriptions
): CatalogWallet[] {
  const ordered = [
    ...getSupportedLocaleWallets(locale),
    ...getNonSupportedLocaleWallets(locale),
  ]
  return ordered.map((wallet) => enrichWallet(wallet, locale, descriptions))
}

export function getWalletBySlug(
  slug: string,
  locale: string,
  descriptions: WalletDescriptions
): CatalogWallet | undefined {
  const wallet = walletsData.find((entry) => getWalletSlug(entry) === slug)
  return wallet ? enrichWallet(wallet, locale, descriptions) : undefined
}

/** The following wallet in file order, wrapping; fixed across locales. */
export function getNextWallet(wallet: CatalogWallet): WalletData {
  const index = walletsData.findIndex(
    (entry) => getWalletSlug(entry) === wallet.slug
  )
  return walletsData[(index + 1) % walletsData.length]
}

/**
 * Wallets sharing this one's personas, most personas in common first. Most
 * wallets tie on persona overlap, so the tie order is a shuffle seeded from the
 * host wallet's slug: stable across prerender and revalidation, but a different
 * set per detail page instead of the same alphabetical head everywhere.
 */
export function getRelatedWallets(
  wallet: CatalogWallet,
  locale: string,
  descriptions: WalletDescriptions,
  { limit = 3, exclude }: { limit?: number; exclude?: string } = {}
): CatalogWallet[] {
  const personas = new Set(wallet.personas)
  if (personas.size === 0) return []

  const seed = [...wallet.slug].reduce(
    (acc, char) => acc + char.charCodeAt(0),
    0
  )

  const scored = walletsData
    .filter(
      (entry) =>
        getWalletSlug(entry) !== wallet.slug && getWalletSlug(entry) !== exclude
    )
    .map((entry) => ({
      entry,
      shared: getWalletPersonaIds(entry).filter((id) => personas.has(id))
        .length,
    }))
    .filter(({ shared }) => shared > 0)

  return seededShuffle(scored, seed)
    .sort((a, b) => b.shared - a.shared)
    .slice(0, limit)
    .map(({ entry }) => enrichWallet(entry, locale, descriptions))
}

export function getWalletsByPersona(
  wallets: CatalogWallet[],
  personaId: WalletPersonaId
): CatalogWallet[] {
  return wallets.filter((wallet) => wallet.personas.includes(personaId))
}

export function getLastUpdatedDisplay(
  wallets: CatalogWallet[],
  locale: string
): string {
  const mostRecent = wallets
    .map((wallet) => wallet.last_updated)
    .filter((date) => date.length > 0)
    .sort()
    .at(-1)
  return mostRecent ? formatDate(mostRecent, locale) : ""
}
