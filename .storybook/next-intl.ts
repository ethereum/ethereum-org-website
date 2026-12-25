export const baseLocales = {
  en: { title: "English", left: "En" },
  zh: { title: "中国人", left: "Zh" },
  ru: { title: "Русский", left: "Ru" },
  uk: { title: "українська", left: "Uk" },
  ar: { title: "العربية", left: "Ar" },
}

// Only i18n files named in this array are being exposed to Storybook. Add filenames as necessary.
export const ns = [
  "common",
  "component-catalog-item",
  "component-diagrams",
  "component-story-card",
  "component-swiper",
  "component-wallet-simulator",
  "glossary",
  "glossary-tooltip",
  "learn-quizzes",
  "page-about",
  "page-assets",
  "page-community",
  "page-courses",
  "component-account",
  "page-gas",
  "page-index",
  "page-learn",
  "page-open-source",
  "page-upgrades",
  "page-developers-index",
  "page-stablecoins",
  "page-staking",
  "page-what-is-ethereum",
  "page-upgrades-index",
  "page-wallets-find-wallet",
  "page-developers-docs",
  "page-developers-tutorials",
  "table",
] as const

/**
 * Taking the ns array and generating those files for each language available.
 * Uses require() because this file is bundled by webpack for the browser —
 * webpack resolves require() at build time. Node-only APIs like fs or
 * import.meta.dirname do not work here.
 */
const load = (lng: string, n: string): Record<string, string> => {
  try {
    return require(`../src/intl/${lng}/${n}.json`)
  } catch {
    return require(`../src/intl/en/${n}.json`)
  }
}

const messagesByLocale = Object.fromEntries(
  Object.keys(baseLocales).map((lng) => [
    lng,
    Object.fromEntries(ns.map((n) => [n, load(lng, n)])),
  ])
)

const nextIntl = {
  defaultLocale: "en",
  messagesByLocale,
  getMessageFallback: ({ key }: { key: string }) => {
    const keyOnly = key.split(".").pop()
    return keyOnly || key
  },
}

export default nextIntl
