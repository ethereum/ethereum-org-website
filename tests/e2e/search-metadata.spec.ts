import { type DOMNode, Element, htmlToDOM, Text } from "html-react-parser"
import { expect, test } from "@playwright/test"

import gas from "@/intl/en/page-gas.json"

const pages = [
  "/nft/",
  "/wallets/",
  "/gas/",
  "/security/ethereum/",
  "/roadmap/security/quantum-resistance/",
  "/developers/docs/apis/json-rpc/",
]

// Plain HTTP checks: identical in every browser project, so run them once
test.skip(
  ({ browserName, isMobile }) => browserName !== "chromium" || isMobile,
  "Request-only checks run in desktop Chrome"
)

for (const [source, destination] of [
  ["/developers/apis/json-rpc", "/developers/docs/apis/json-rpc/"],
  ["/roadmap/quantum-resistance", "/roadmap/security/quantum-resistance/"],
]) {
  test(`${source} permanently redirects to ${destination}`, async ({
    request,
  }) => {
    const response = await request.get(source, { maxRedirects: 0 })
    expect([301, 308]).toContain(response.status())
    const location = new URL(response.headers().location, response.url())
    expect(location.pathname).toBe(destination)
  })
}

for (const path of pages) {
  test(`${path} serves search metadata without JavaScript`, async ({
    request,
  }) => {
    const response = await request.get(path, { maxRedirects: 0 })
    expect(response.status()).toBe(200)
    const elements: Element[] = []
    const faqAnswers: string[] = []
    const read = (node: DOMNode): string => {
      if (node instanceof Text) return node.data
      if (
        !(node instanceof Element) ||
        ["script", "template", "style"].includes(node.name)
      )
        return ""
      elements.push(node)
      const text = node.children.map((child) => read(child as DOMNode)).join("")
      if (node.attribs.id === "faq") faqAnswers.push(text)
      return text
    }
    htmlToDOM(await response.text()).forEach(read)
    const links = elements.filter((el) => el.name === "link")
    const meta = elements.filter((el) => el.name === "meta")
    const title = elements.find((el) => el.name === "title")
    expect(
      title?.children.some(
        (child) => child instanceof Text && child.data.trim()
      )
    ).toBe(true)
    expect(
      meta.find((el) => el.attribs.name === "description")?.attribs.content
    ).toMatch(/\S/)
    const canonical = links.filter((el) => el.attribs.rel === "canonical")
    expect(canonical).toHaveLength(1)
    const url = new URL(canonical[0].attribs.href)
    expect(url.pathname + url.search + url.hash).toBe(path)
    expect(
      links.find((el) => el.attribs.hreflang === "x-default")?.attribs.href
    ).toBe(url.href)
    if (new URL(response.url()).hostname === "ethereum.org") {
      expect(url.origin).toBe("https://ethereum.org")
      expect(
        meta.some(
          (el) =>
            el.attribs.name === "robots" && /noindex/i.test(el.attribs.content)
        )
      ).toBe(false)
    }
    if (path === "/gas/") {
      expect(faqAnswers).toHaveLength(1)
      expect(faqAnswers[0]).toContain(gas["page-gas-faq-question-3-a-2"])
    }
    if (path === "/security/ethereum/") {
      expect(
        elements.filter(
          (el) => el.attribs.id === "protect-your-recovery-phrase"
        )
      ).toHaveLength(1)
    }
  })
}
