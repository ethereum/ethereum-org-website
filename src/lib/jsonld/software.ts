import type { WalletFee } from "@/lib/types"

/**
 * Google only accepts an enumerated app type for `applicationCategory`, so the
 * descriptive label has to ride along in `applicationSubCategory`.
 * https://developers.google.com/search/docs/appearance/structured-data/software-app
 */
export const WALLET_APPLICATION_CATEGORY = {
  applicationCategory: "FinanceApplication",
  applicationSubCategory: "Cryptocurrency Wallet",
} as const

/** Hardware wallets cost what the device costs; every other wallet is free to get. */
export const walletOffer = (fees: WalletFee[] = []) => {
  const usd = fees.find(({ type }) => type === "device")?.usd ?? 0
  return Array.isArray(usd)
    ? {
        "@type": "AggregateOffer" as const,
        lowPrice: String(usd[0]),
        highPrice: String(usd[1]),
        priceCurrency: "USD",
      }
    : {
        "@type": "Offer" as const,
        price: String(usd),
        priceCurrency: "USD",
      }
}
