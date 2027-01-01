import { createServer, type Server } from "node:http"
import type { AddressInfo } from "node:net"
import { expect, test } from "@playwright/test"
import { wait } from "@trigger.dev/sdk/v3"

import { fetchRetry } from "@/data-layer/fetchers/fetchRetry"

test.describe("fetchRetry with a stalled source", () => {
  let server: Server
  let base: string
  let requests = 0
  const originalUntil = wait.until

  test.beforeAll(async () => {
    // The SDK's backoff wait throws outside a task run
    wait.until = async () => {}
    server = createServer((req, res) => {
      requests++
      if (req.url === "/no-headers") return
      if (req.url === "/recovers" && requests === 1) return
      res.write("start ")
      if (req.url !== "/half-body") res.end("end")
    })
    await new Promise<void>((resolve) =>
      server.listen(0, "127.0.0.1", () => resolve())
    )
    base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
  })

  test.beforeEach(() => {
    requests = 0
  })

  test.afterAll(() => {
    wait.until = originalUntil
    server.closeAllConnections()
    server.close()
  })

  test("rejects after two attempts without headers", async () => {
    await expect(
      fetchRetry(`${base}/no-headers`, { timeoutInMs: 200 })
    ).rejects.toThrow()
    expect(requests).toBe(2)
  })

  test("recovers when the second attempt answers", async () => {
    const response = await fetchRetry(`${base}/recovers`, { timeoutInMs: 200 })
    expect(await response.text()).toBe("start end")
  })

  test("rejects when the body stops half way", async () => {
    const response = await fetchRetry(`${base}/half-body`, { timeoutInMs: 200 })
    expect(response.ok).toBe(true)
    await expect(response.text()).rejects.toThrow()
  })
})
