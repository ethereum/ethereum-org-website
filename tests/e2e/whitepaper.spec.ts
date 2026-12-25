import { expect, test } from "@playwright/test"

const PAGE_URL = "/whitepaper"
const PDF_FILENAME = "Ethereum_Whitepaper_-_Buterin_2014.pdf"
const PDF_PATH = `/content/whitepaper/whitepaper-pdf/${PDF_FILENAME}`

test.describe("Whitepaper Page", () => {
  test("whitepaper PDF link is visible and has correct href", async ({
    page,
  }) => {
    await page.goto(PAGE_URL)

    // Select by href - more robust than link text which may change
    const pdfLink = page.locator(`a[href*="${PDF_FILENAME}"]`)
    await expect(pdfLink).toBeVisible()
    await expect(pdfLink).toHaveAttribute(
      "href",
      expect.stringContaining(PDF_PATH)
    )
  })

  test("whitepaper PDF is accessible and served as PDF", async ({
    request,
  }) => {
    const response = await request.get(PDF_PATH)
    expect(response.status()).toBe(200)
    expect(response.headers()["content-type"]).toContain("application/pdf")
  })
})
