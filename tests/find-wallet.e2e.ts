import { expect } from "e2e"
import { describe, test } from "@e2e-dev/web"

const counter = /Wallets found:\s*\d+\s*\/\s*\d+/

describe("find wallet", { tags: ["find-wallet"] }, () => {
  test("NFTs persona narrows the list and lands in the URL", async ({
    app,
    screen,
    browser,
  }) => {
    await app.open("/wallets/find-wallet/")
    await expect(
      screen.getByRole("heading", "Find the best crypto wallet for Ethereum")
    ).toBeVisible()
    const results = screen.getByText(counter)
    const before = await results.textContent()

    const cards = screen.getByTestId("persona-cards-container")
    const nfts = cards.getByRole("checkbox", /^NFTs\b/)
    // The card's full-bleed overlay link takes the click; it is aria-hidden
    await browser
      .locator(
        '[data-testid="persona-cards-container"] a[href$="/personas/nfts/"]'
      )
      .tap()

    await expect(nfts).toBeChecked()
    await expect(results).not.toHaveText(before ?? "")
    await expect(browser).toHaveURL(/\/find-wallet\/\?advanced=/)
    const [shown, total] = ((await results.textContent()) ?? "")
      .match(/\d+/g)!
      .map(Number)
    expect(shown).toBeLessThan(total)
    await app.screenshot("nfts-filtered")
  })

  test("wallet card opens the detail modal without leaving the page", async ({
    app,
    screen,
    browser,
  }) => {
    await app.open("/wallets/find-wallet/")
    await browser.locator('a[href*="/find-wallet/metamask/"]').first().tap()

    const dialog = screen.getByRole("dialog")
    await expect(dialog).toBeVisible()
    await expect(dialog).toContainText("MetaMask")
    await expect(browser).toHaveURL(/\/find-wallet\/$/)
    await app.screenshot("metamask-modal")

    await dialog.press("Escape")
    await expect(dialog).toBeHidden()
  })
})
