import { chromium, devices } from "@playwright/test"
const url = process.argv[2]
const browser = await chromium.launch()
const ctx = await browser.newContext({ ...devices["Pixel 5"] })
const page = await ctx.newPage()
const cdp = await ctx.newCDPSession(page)
await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 })
const t0 = Date.now(); const rsc = []
page.on("requestfinished", async (r) => {
  if (!r.url().includes("_rsc=")) return
  const s = await r.sizes().catch(() => ({})); const p = new URL(r.url()).pathname
  rsc.push({ t: Date.now() - t0, p, kb: Math.round((s.responseBodySize || 0) / 1024), pf: !!r.headers()["next-router-prefetch"] })
})
await page.addInitScript(() => {
  window.__lt = []
  new PerformanceObserver((l) => l.getEntries().forEach((e) => window.__lt.push({ s: Math.round(e.startTime), d: Math.round(e.duration), src: (e.scripts || []).map((x) => (x.sourceURL || "").split("/").pop() + ":" + (x.invoker || "").slice(0, 40) + ":" + Math.round(x.duration)).slice(0, 3) })))
    .observe({ type: "long-animation-frame", buffered: true })
})
await page.goto(url, { waitUntil: "load" })
await page.waitForTimeout(4000)
const mark = Date.now() - t0
for (let i = 0; i < 12; i++) { await page.mouse.wheel(0, 1500); await page.waitForTimeout(400) }
await page.waitForTimeout(4000)
const lt = await page.evaluate(() => window.__lt)
console.log("scroll started at", mark, "ms")
console.log("RSC fetches:"); rsc.forEach((r) => console.log(`  ${r.t}ms ${r.pf ? "prefetch" : "fetch"} ${r.p} ${r.kb}KB`))
console.log("Long animation frames >100ms:"); lt.filter((e) => e.d > 100).forEach((e) => console.log(`  @${e.s} ${e.d}ms ${e.src.join(" | ")}`))
console.log("LoAF total >50ms:", lt.reduce((a, e) => a + e.d, 0), "ms over", lt.length, "frames")
await browser.close()
