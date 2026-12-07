import { chromium } from "@playwright/test"
const P = "https://deploy-preview-19778.ethereum.it"
const b = await chromium.launch({ args: ["--no-sandbox"] })
const p = await b.newPage({ viewport: { width: 1400, height: 1000 } })
const errs = []
p.on("pageerror", (e) => errs.push("pageerror " + e.message))
p.on("response", (r) => { if (r.status() >= 500) errs.push(`${r.status()} ${r.url()}`) })
for (const u of ["/courses/", "/courses/wallets/", "/courses/wallets/keys/", "/courses/wallets/exam/"]) {
  await p.goto(P + u, { waitUntil: "networkidle", timeout: 60000 })
  console.log(u, "|", (await p.title()).slice(0, 60), "|", (await p.locator("body").innerText()).replace(/\s+/g, " ").slice(0, 140))
}
await p.goto(P + "/learn/", { waitUntil: "domcontentloaded" })
const learn = p.locator("nav").getByRole("button", { name: /learn/i }).first()
await learn.click().catch(() => {}); await p.waitForTimeout(800)
console.log("nav courses link:", await p.locator('a[href$="/courses/"]').count())
await p.screenshot({ path: "/root/.claude/jobs/11defc29/tmp/nav.png" })
console.log("errors:", errs)
await b.close()
