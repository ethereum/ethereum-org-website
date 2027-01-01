// A malformed scheme renders as a dead relative link on the product cards
import { expect, test } from "@playwright/test"

import stakingProducts from "@/data/staking-products.json"

test("every staking product link is an absolute https URL", () => {
  const invalid = Object.values(stakingProducts)
    .flat()
    .flatMap(({ name, url, socials }) =>
      [url, ...Object.values(socials)]
        .filter((link) => link !== null)
        .filter((link) => URL.parse(link)?.protocol !== "https:")
        .map((link) => `${name}: ${link}`)
    )

  expect(invalid).toEqual([])
})
