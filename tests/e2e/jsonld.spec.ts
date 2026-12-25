import { expect, Page, test } from "@playwright/test"

type JsonLdNode = {
  "@type"?: string
  name?: string
  headline?: string
  description?: string
}

const I18N_KEY = /^[a-z0-9]+(?:-[a-z0-9]+)+$/

function expectLocalized(value: string | undefined, english?: string) {
  expect(value).toEqual(expect.any(String))
  expect(value).not.toMatch(I18N_KEY)
  if (english) expect(value).not.toBe(english)
}

async function expectNoRawKeysOnPage(page: Page) {
  const strings = await page.evaluate(() => {
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT
    )
    const out: string[] = []
    while (walker.nextNode()) {
      const node = walker.currentNode
      if (!node.parentElement?.closest("script, style, code, pre"))
        out.push(node.textContent?.trim() ?? "")
    }
    document
      .querySelectorAll("[aria-label]")
      .forEach((el) => out.push(el.getAttribute("aria-label")!.trim()))
    return out
  })
  expect(strings.filter((s) => I18N_KEY.test(s))).toEqual([])
}

async function getJsonLdNode(page: Page, path: string, type: string) {
  await page.goto(path)

  const scripts = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents()
  const nodes = scripts.flatMap((script) => {
    const data = JSON.parse(script)
    return Array.isArray(data["@graph"]) ? data["@graph"] : []
  }) as JsonLdNode[]

  const node = nodes.find(({ "@type": nodeType }) => nodeType === type)
  expect(node, `${type} JSON-LD node on ${path}`).toBeDefined()
  await expectNoRawKeysOnPage(page)

  return node!
}

test.describe("Localized JSON-LD", () => {
  test("uses Spanish wallet translations", async ({ page }) => {
    const enWebPage = await getJsonLdNode(page, "/wallets/", "WebPage")
    const enArticle = await getJsonLdNode(page, "/wallets/", "Article")
    expectLocalized(enWebPage.name)
    expectLocalized(enWebPage.description)
    expectLocalized(enArticle.headline)
    expectLocalized(enArticle.description)

    const webPage = await getJsonLdNode(page, "/es/wallets/", "WebPage")
    const article = await getJsonLdNode(page, "/es/wallets/", "Article")
    expectLocalized(webPage.name, enWebPage.name)
    expectLocalized(webPage.description, enWebPage.description)
    expectLocalized(article.headline, enArticle.headline)
    expectLocalized(article.description, enArticle.description)
  })

  test("uses Japanese quiz translations", async ({ page }) => {
    const enWebPage = await getJsonLdNode(page, "/quizzes/", "WebPage")
    expectLocalized(enWebPage.description)

    const webPage = await getJsonLdNode(page, "/ja/quizzes/", "WebPage")
    expectLocalized(webPage.description, enWebPage.description)
  })

  test("uses Spanish video translations and omits the transcript", async ({
    page,
  }) => {
    const path = "/videos/ethereum-privacy-stack-andy-guzman/"
    const enVideo = await getJsonLdNode(page, path, "VideoObject")
    expectLocalized(enVideo.name)
    expect(enVideo).not.toHaveProperty("transcript")
    await expect(page.locator("main")).toContainText("Andy Guzman")

    const video = await getJsonLdNode(page, `/es${path}`, "VideoObject")
    expectLocalized(video.name, enVideo.name)
    expect(video).not.toHaveProperty("transcript")
    await expect(page.locator("main")).toContainText("Andy Guzman")
  })
})
