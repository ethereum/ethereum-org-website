import { expect } from "e2e"
import { test } from "@e2e-dev/web"

test("home renders the primary nav", async ({ app, screen }) => {
  await app.open("/")
  await expect(screen.getByRole("navigation", "Primary")).toBeVisible()
})
