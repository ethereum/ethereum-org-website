import { expect } from "@playwright/test"

import { testData } from "../fixtures/testData"

import { BasePage } from "./BasePage"

export class StartPage extends BasePage {
  private readonly url = "/en/start"

  async goto() {
    await this.navigateTo(this.url)
  }

  async verifyPageLoaded() {
    await this.assertTitleContains(testData.content.headings.startPage)
  }

  async openWalletConnectionModal() {
    // RainbowKit hands out a noop openConnectModal until wagmi finishes reconnecting
    const dialog = this.page.getByRole("dialog")
    await expect(async () => {
      if (!(await dialog.isVisible()))
        await this.page
          .getByRole("button", { name: "Sign in with Ethereum" })
          .click()
      await expect(dialog).toBeVisible({ timeout: 2000 })
    }).toPass()
  }
}
