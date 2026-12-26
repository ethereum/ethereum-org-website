import { expect, test } from "@playwright/test"

import { walletOffer } from "@/lib/jsonld/software"

test.describe("walletOffer", () => {
  test("is free without a device fee", () => {
    const free = { "@type": "Offer", price: "0", priceCurrency: "USD" }
    expect(walletOffer()).toEqual(free)
    expect(walletOffer([{ type: "swap", percent: 0.5 }])).toEqual(free)
    expect(walletOffer([{ type: "free-tier-plans", usd: 399.99 }])).toEqual(
      free
    )
  })

  test("uses the device price", () => {
    expect(
      walletOffer([
        { type: "swap", percent: 0.5 },
        { type: "device", usd: 149 },
      ])
    ).toEqual({ "@type": "Offer", price: "149", priceCurrency: "USD" })
  })

  test("gives a range when devices differ in price", () => {
    expect(walletOffer([{ type: "device", usd: [59, 129] }])).toEqual({
      "@type": "AggregateOffer",
      lowPrice: "59",
      highPrice: "129",
      priceCurrency: "USD",
    })
  })
})
