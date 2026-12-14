// Paths the proxy skips render without next-intl, so a junk first segment
// reaches [locale] as the locale. Only real files and non-[locale] routes may skip.

import { pathToRegexp } from "next/dist/compiled/path-to-regexp"
import { readdirSync, readFileSync } from "node:fs"
import path from "node:path"
import { expect, test } from "@playwright/test"

const REPO_ROOT = path.resolve(__dirname, "../../..")

// Importing proxy.ts pulls next-intl's middleware, which Playwright can't load
const matcher = pathToRegexp(
  JSON.parse(
    readFileSync(path.join(REPO_ROOT, "proxy.ts"), "utf8").match(
      /matcher: \[\s*("(?:[^"\\]|\\.)*")/
    )![1]
  )
)

const runs = (pathname: string) => matcher.test(pathname)

// Real files and routes outside [locale], as URLs
const nonLocaleUrls = () => {
  const urls = readdirSync(path.join(REPO_ROOT, "public")).map((f) => `/${f}`)
  const walk = (dir: string) => {
    for (const entry of readdirSync(path.join(REPO_ROOT, dir), {
      withFileTypes: true,
    })) {
      const rel = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        if (!/^[[(]/.test(entry.name) || dir !== "app") walk(rel)
      } else if (
        /^(route|sitemap)\.ts$/.test(entry.name) ||
        !/\.tsx?$/.test(rel)
      ) {
        const url = (/\.ts$/.test(entry.name) ? dir : rel)
          .replace(/^app/, "")
          .replace(/\[[^\]]+\]/g, "x")
        urls.push(url || "/")
      }
    }
  }
  walk("app")
  return urls
}

test("real files and non-[locale] routes skip the proxy", () => {
  const urls = nonLocaleUrls()
  expect(urls).toContain("/robots.txt")
  expect(urls).toContain("/developers/docs/llms.txt")
  for (const url of urls) expect(runs(url), url).toBe(false)
})

test("markdown copies skip the proxy (md-redirects handle them)", () => {
  for (const url of ["/smart-contracts.md", "/es/smart-contracts.md"])
    expect(runs(url), url).toBe(false)
})

test("pages and junk paths run the proxy", () => {
  for (const url of [
    "/",
    "/staking/",
    "/es/staking/",
    "/developers/docs/gas/",
    "/apps/uniswap/",
    "/xx/stories/",
    "/x.php",
    "/.env",
    "/wp-login.php",
    "/wp-admin/setup-config.php",
    "/xx/wallets.php",
    "/es/x.php",
    "/a.b%0ac/stories/",
    "/robots.txt.bak",
    "/images.php",
  ])
    expect(runs(url), url).toBe(true)
})
