import { expect, test } from "@playwright/test"

const PAGE_URL = "/developers/docs/smart-contracts/"

test.skip(
  ({ browserName }) => browserName !== "chromium",
  "clipboard permissions are Chromium-only"
)

test.use({ permissions: ["clipboard-write"] })

test("copied label lasts the full timeout after the latest copy", async ({
  page,
}) => {
  await page.goto(PAGE_URL)

  const copyButton = page
    .getByRole("button", { name: /^(Copy|Copied)$/ })
    .first()

  await expect(async () => {
    await copyButton.click()
    await expect(copyButton).toHaveText("Copied", { timeout: 1000 })
  }).toPass({ timeout: 30000 })

  await page.waitForTimeout(1000)
  await copyButton.click()

  await page.waitForTimeout(1000)
  expect((await copyButton.textContent())?.trim()).toBe("Copied")

  await expect(copyButton).toHaveText("Copy", { timeout: 3000 })
})
