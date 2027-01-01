import en from "@/intl/en/common.json"
import enIndex from "@/intl/en/page-index.json"
import enStart from "@/intl/en/page-start.json"
import enFindWallet from "@/intl/en/page-wallets-find-wallet.json"
import es from "@/intl/es/common.json"

/**
 * Test data and fixtures for e2e tests
 */

export const testData = {
  urls: {
    invalid: "/invalid-url",
    invalidInternationalized: "/es/invalid-url",
  },

  search: {
    validQuery: "smart contract",
    invalidQuery: "xyz123nonexistent",
  },

  navigation: {
    menu: [
      {
        name: en["learn"],
        subsections: [en["nav-learn-basics-label"]],
      },
      {
        name: en["use"],
        subsections: [en["nav-use-find-wallets-label"]],
      },
      {
        name: en["build"],
        subsections: [en["developers"]],
      },
    ],
  },

  content: {
    headings: {
      homepage: enIndex["page-index-meta-title"],
      startPage: enStart["page-start-meta-title"],
      findWallet: enFindWallet["page-find-wallet-title"],
      findWalletRelated: enFindWallet["page-find-wallet-related-title"],
      notFoundEn: en["we-couldnt-find-that-page"],
      notFoundEs: es["we-couldnt-find-that-page"],
    },
  },
}
