import { chromium } from "@playwright/test"
const b = await chromium.launch({ args: ["--no-sandbox"] })
const p = await b.newPage({ viewport: { width: 1600, height: 1200 } })
await p.goto(process.argv[2], { waitUntil: "domcontentloaded", timeout: 90000 })
await p.waitForTimeout(20000)
for (const s of ["Initializing", "Building", "Deploying", "Cleanup", "Post-processing"]) {
  try { await p.getByText(s, { exact: true }).first().click({ timeout: 5000 }); await p.waitForTimeout(4000) } catch (e) { console.error("noclick", s) }
}
await p.waitForTimeout(5000)
console.log(await p.evaluate(() => document.body.innerText))
await b.close()
