import { expect, test } from "@playwright/test"

const PAGE_URL = "/developers/docs/smart-contracts/"

test.skip(
  ({ browserName }) => browserName !== "chromium",
  "clipboard permissions are Chromium-only"
)

test.use({ permissions: ["clipboard-read", "clipboard-write"] })

test("copied label lasts the full timeout after the latest copy", async ({
  page,
}) => {
  await page.clock.install()
  await page.goto(PAGE_URL)

  const copyButton = page
    .getByRole("button", { name: /^(Copy|Copied)$/ })
    .first()

  await expect(async () => {
    await copyButton.click()
    await expect(copyButton).toHaveText("Copied", { timeout: 1000 })
  }).toPass({ timeout: 30000 })

  await page.clock.runFor(1000)
  await page.evaluate(() => navigator.clipboard.writeText("sentinel"))
  await copyButton.click()
  // the reset timer is scheduled only after the async clipboard write resolves
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .not.toBe("sentinel")

  await page.clock.runFor(1000)
  await expect(copyButton).toHaveText("Copied")

  await page.clock.runFor(600)
  await expect(copyButton).toHaveText("Copy")
})
