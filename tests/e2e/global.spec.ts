import { expect, test } from "@playwright/test"

import { testData } from "./fixtures/testData"
import { HomePage } from "./pages/HomePage"

test.describe("Global", () => {
  test.describe("Error Handling", () => {
    test("handles invalid search gracefully", async ({ page }) => {
      const homePage = new HomePage(page)
      await homePage.goto()

      await homePage.search(testData.search.invalidQuery)
      await homePage.verifyNoResults()
    })

    test("handles invalid URL with 404", async ({ page }) => {
      await page.goto(testData.urls.invalid)
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: new RegExp(testData.content.headings.notFoundEn, "i"),
        })
      ).toBeVisible()
    })

    test("handles invalid URL with 404 internationalized", async ({ page }) => {
      await page.goto(testData.urls.invalidInternationalized)
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: new RegExp(testData.content.headings.notFoundEs, "i"),
        })
      ).toBeVisible()
    })
  })

  test.describe("Internationalization", () => {
    let homePage: HomePage

    test.beforeEach(async ({ page }) => {
      homePage = new HomePage(page)
      await homePage.goto()
    })

    test("switches to Chinese", async ({ page }) => {
      await expect(page).toHaveURL("/")
      await homePage.openLanguagePicker()
      await homePage.switchToLanguage("zh", /^简体中文 Chinese/i)
      await expect(page).toHaveURL(/\/zh(\/|$)/)
      await expect(page.locator("html")).toHaveAttribute("lang", "zh")
    })
  })

  test.describe("RTL Support", () => {
    let homePage: HomePage

    test.beforeEach(async ({ page }) => {
      homePage = new HomePage(page)
    })

    test("nav flips logo and search button when switching to RTL via language picker", async ({
      page,
    }) => {
      await homePage.goto()

      await homePage.assertUrlMatches("/")

      await homePage.openLanguagePicker()
      await homePage.switchToLanguage("ar", /^العربية Arabic/i)
      await homePage.assertUrlMatches(/\/ar(\/|$)/)
      await expect(page.locator("html")).toHaveAttribute("lang", "ar")

      const logo = page.getByTestId("nav-logo")
      const searchBtn = await homePage.getSearchButton()
      await expect
        .poll(async () => {
          const [logoBox, searchBox] = await Promise.all([
            logo.boundingBox(),
            searchBtn.boundingBox(),
          ])
          return logoBox && searchBox ? logoBox.x - searchBox.x : null
        })
        .toBeGreaterThan(0)
    })
  })
})
