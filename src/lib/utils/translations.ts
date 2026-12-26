import type { AbstractIntlMessages } from "next-intl"

import { Lang, Languages } from "@/lib/types"

import * as url from "@/lib/utils/url"

import { FAKE_LOCALE } from "@/lib/constants"

import i18nConfig from "../../../i18n.config.json"

// Same data as in the `config.json` but indexed by language code
export const languages: Languages = i18nConfig.reduce((result, config) => {
  return { ...result, [config.code]: config }
}, {} as Languages)

export const EXACT_PATH_NAMESPACE_MAP: Record<string, string> = {
  "/": "page-index",
  "/10years/": "page-10-year-anniversary",
  "/assets/": "page-assets",
  "/collectibles/": "page-collectibles",
  "/contributing/translation-program/acknowledgements/":
    "page-contributing-translation-program-acknowledgements",
  "/contributing/translation-program/contributors/":
    "page-contributing-translation-program-contributors",
  "/ethereum-history-founder-and-ownership/":
    "page-ethereum-history-founder-and-ownership",
  "/ethereum-vs-bitcoin/": "page-ethereum-vs-bitcoin",
  "/get-eth/": "page-get-eth",
  "/glossary/": "glossary",
  "/bug-bounty/": "page-bug-bounty",
  "/open-access/": "page-open-access",
  "/open-source/": "page-open-source",
  "/organizations/": "page-organizations",
  "/organizations/enterprise/": "page-organizations-enterprise",
  "/organizations/enterprise/enterprise-l2s/":
    "page-organizations-enterprise-l2s",
  "/organizations/enterprise/onchain-finance/":
    "page-organizations-enterprise-onchain-finance",
  "/organizations/enterprise/privacy/": "page-organizations-enterprise-privacy",
  "/organizations/enterprise/tokenization/":
    "page-organizations-enterprise-tokenization",
  "/organizations/founders/": "page-founders",
  "/organizations/public-sector/": "page-organizations-public-sector",
  "/organizations/small-business/": "page-organizations-small-business",
  "/privacy/": "page-privacy",
  "/privacy/ethereum/": "page-privacy-ethereum",
  "/privacy/online/": "page-privacy-online",
  "/quizzes/": "learn-quizzes",
  "/reports/": "page-reports",
  "/reports/trillion-dollar-security/": "page-trillion-dollar-security",
  "/security/": "page-security",
  "/security/ethereum/": "page-security-ethereum",
  "/security/online/": "page-security-online",
  "/security/scams/": "page-security-scams",
  "/use-cases/": "page-use-cases",
  "/wallets/find-wallet/": "page-wallets-find-wallet",
  "/wallets/": "page-wallets",
  "/what-is-ether/": "page-what-is-ether",
  "/what-is-the-ethereum-network/": "page-what-is-the-ethereum-network",
}

export const PREFIX_PATH_NAMESPACE_MAP: Array<[string, string]> = [
  ["/courses/", "page-courses"],
  ["/staking/deposit-contract/", "page-staking-deposit-contract"],
  ["/staking/", "page-staking"],
  ["/layer-2/networks/", "page-layer-2-networks"],
  ["/layer-2/learn/", "page-layer-2-learn"],
  ["/layer-2/", "page-layer-2"],
  ["/developers/local-environment/", "page-developers-local-environment"],
  ["/developers/learning-tools/", "page-developers-learning-tools"],
  ["/latest/", "page-latest"],
  ["/developers/tutorials/", "page-developers-tutorials"],
  ["/developers/tools/", "page-developers-tools"],
  ["/developers/", "page-developers-index"],
  ["/wallets/find-wallet/", "page-wallets-find-wallet"],
  ["/community/events/", "page-community-events"],
  ["/community/support/", "page-community-support"],
  ["/community/", "page-community"],
  ["/apps/", "page-apps"],
  ["/energy-consumption/", "page-energy-consumption"],
  ["/ethereum-forks/", "page-history"],
  ["/resources/", "page-resources"],
  ["/stablecoins/", "page-stablecoins"],
  // Ordering matters: /videos/ MUST be before /learn/ to prevent false positive matching
  // (because /videos/ paths are prefixed with /learn/ in some contexts or just to avoid overly greedy matches)
  ["/videos/", "page-videos"],
  ["/stories/", "page-stories"],
  ["/learn/", "page-learn"],
  ["/gas/", "page-gas"],
  ["/what-is-ethereum/", "page-what-is-ethereum"],
  ["/run-a-node/", "page-run-a-node"],
  ["/roadmap/", "page-roadmap"],
  ["/start/", "page-start"],
  ["/values/", "page-values"],
]

const EXACT_PATH_ADDITIONAL_NAMESPACES: Record<string, string[]> = {
  "/": ["page-10-year-anniversary", "page-app-descriptions"],
  // Client-side StablecoinsTable from /stablecoins/
  "/organizations/enterprise/tokenization/": ["page-stablecoins"],
  "/community/": ["component-story-card"],
  "/developers/": ["component-swiper"],
  "/roadmap/": ["component-swiper"],
  "/wallets/": ["component-wallet-simulator"],
  "/what-are-apps/": ["component-story-card"],
}

const PREFIX_PATH_ADDITIONAL_NAMESPACES: Array<[string, string[]]> = [
  ["/courses/", ["component-account"]],
  ["/developers/docs/scaling/", ["page-layer-2"]],
  ["/developers/tools/", ["page-developers-tools-descriptions"]],
  ["/gas/", ["page-gas", "page-community"]],
  ["/energy-consumption/", ["page-about"]],
  [
    "/10years/",
    ["page-10-year-anniversary", "component-swiper", "component-story-card"],
  ],
  ["/stories/", ["component-story-card"]],
  [
    "/apps/",
    ["page-app-descriptions", "component-swiper", "component-catalog-item"],
  ],
]

const SUFFIX_PATH_ADDITIONAL_NAMESPACES: Array<[string, string[]]> = [
  ["/wallets/find-wallet/", ["page-wallets", "table"]],
]

const GLOSSARY_TOOLTIP_PREFIXES: string[] = [
  "/layer-2/learn/",
  "/layer-2/",
  "/get-eth/",
  "/stablecoins/",
  "/staking/",
  "/run-a-node/",
  "/what-is-ethereum/",
  "/wallets/",
  "/gas/",
  "/roadmap/",
]

/** Terms whose tooltips are written in code, by the namespace of the text around them */
export const GLOSSARY_TERMS_IN_CODE: Record<string, string[]> = {
  "component-wallet-simulator": ["nft", "web3"],
  "page-staking": [
    "consensus",
    "consensus-client",
    "defi",
    "erc-20",
    "execution-client",
    "key",
    "liquidity-tokens",
    "smart-contract",
    "wallet",
  ],
}

const LAYOUT_NAMESPACES: Record<string, string[]> = {
  docs: ["page-developers-docs"],
  "use-cases": ["template-usecase"],
  upgrade: ["page-upgrades", "page-upgrades-index"],
  tutorial: ["page-developers-tutorials"],
}

export const isLangRightToLeft = (lang: Lang): boolean => {
  const langConfig = i18nConfig.filter((language) => language.code === lang)

  if (!langConfig.length) {
    return false
  }

  return langConfig[0].langDir === "rtl"
}

export const filterRealLocales = (locales: string[] | undefined) => {
  return locales?.filter((locale) => locale !== FAKE_LOCALE) || []
}

export const isLang = (lang: string) => {
  return i18nConfig.map((language) => language.code).includes(lang)
}

/**
 * Convert language codes to full language names using the i18n config
 * @param languageCodes Array of language codes (e.g., ['en', 'es', 'fr'])
 * @returns Array of full language names (e.g., ['English', 'Spanish', 'French'])
 */
export const formatLanguageNames = (languageCodes: string[]): string[] => {
  return languageCodes
    .map((code) => {
      const langConfig = i18nConfig.find((lang) => lang.code === code)
      return langConfig?.name || code
    })
    .filter(Boolean)
}

export const getPrimaryNamespaceForPath = (
  relativePath: string
): string | undefined => {
  const path = url.addSlashes(relativePath)

  if (EXACT_PATH_NAMESPACE_MAP[path]) {
    return EXACT_PATH_NAMESPACE_MAP[path]
  }

  for (const [prefix, ns] of PREFIX_PATH_NAMESPACE_MAP) {
    if (path.startsWith(prefix)) {
      return ns
    }
  }

  return undefined
}

const getRequiredNamespacesForPath = (relativePath: string) => {
  const path = url.addSlashes(relativePath)

  const primaryNamespace = getPrimaryNamespaceForPath(path)
  const requiredNamespaces: string[] = []

  if (EXACT_PATH_ADDITIONAL_NAMESPACES[path]) {
    requiredNamespaces.push(...EXACT_PATH_ADDITIONAL_NAMESPACES[path])
  }

  for (const [prefix, namespaces] of PREFIX_PATH_ADDITIONAL_NAMESPACES) {
    if (path.startsWith(prefix)) {
      requiredNamespaces.push(...namespaces)
      break
    }
  }

  for (const [suffix, namespaces] of SUFFIX_PATH_ADDITIONAL_NAMESPACES) {
    if (path.endsWith(suffix)) {
      requiredNamespaces.push(...namespaces)
      break
    }
  }

  for (const prefix of GLOSSARY_TOOLTIP_PREFIXES) {
    if (path.startsWith(prefix)) {
      requiredNamespaces.push("glossary-tooltip")
      break
    }
  }

  return primaryNamespace
    ? [primaryNamespace, ...requiredNamespaces]
    : [...requiredNamespaces]
}

const getRequiredNamespacesForLayout = (layout?: string) => {
  const requiredNamespaces: string[] = []

  if (layout) {
    requiredNamespaces.push("glossary-tooltip")
  }

  if (layout && LAYOUT_NAMESPACES[layout]) {
    requiredNamespaces.push(...LAYOUT_NAMESPACES[layout])
  }

  return requiredNamespaces
}

/** What a page's `I18nProvider` adds to `common`, which the root layout already sends */
export const getRequiredNamespacesForPage = (
  path: string,
  layout?: string | undefined
) => {
  const requiredNamespacesForPath = getRequiredNamespacesForPath(path)
  // TODO remove layout case since we can't use it anymore
  const requiredNamespacesForLayout = getRequiredNamespacesForLayout(layout)

  return [...requiredNamespacesForPath, ...requiredNamespacesForLayout]
}

export const pickGlossaryTerms = (
  allMessages: AbstractIntlMessages,
  terms: string[]
): AbstractIntlMessages => {
  const wanted = new Set(terms)
  return Object.fromEntries(
    Object.entries(allMessages["glossary-tooltip"] ?? {}).filter(([key]) =>
      wanted.has(key.replace(/-(term|definition)$/, ""))
    )
  )
}

/**
 * Picks namespaces, cutting `glossary-tooltip` to the terms linked in them, in `markdown` or in code.
 * A tooltip whose term is left out renders as a link to the glossary instead.
 */
export const pickPageMessages = (
  allMessages: AbstractIntlMessages,
  namespaces: string[],
  markdown = ""
): AbstractIntlMessages => {
  const messages: AbstractIntlMessages = Object.fromEntries(
    namespaces
      .filter((ns) => ns !== "glossary-tooltip" && ns in allMessages)
      .map((ns) => [ns, allMessages[ns]])
  )
  if (!namespaces.includes("glossary-tooltip")) return messages

  const linkedTerms = (JSON.stringify(messages) + markdown).matchAll(
    /(?:\/glossary\/#|termKey=\\?["'])([^\s"'<>()\\]+)/g
  )
  return {
    ...messages,
    "glossary-tooltip": pickGlossaryTerms(allMessages, [
      ...Array.from(linkedTerms, ([, term]) => term),
      ...namespaces.flatMap((ns) => GLOSSARY_TERMS_IN_CODE[ns] ?? []),
    ]),
  }
}
