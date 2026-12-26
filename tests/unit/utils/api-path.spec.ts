import { createServer, type RequestListener, type Server } from "node:http"
import type { AddressInfo } from "node:net"
import { expect, test } from "@playwright/test"

import { fetchInTime } from "@/lib/utils/api-path"

const WAIT_MS = 300

test.describe("fetchInTime", () => {
  const realNow = Date.now
  let server: Server | undefined
  let calls = 0

  const serve = async (listener: RequestListener) => {
    calls = 0
    server = createServer((request, response) => {
      calls++
      listener(request, response)
    })
    await new Promise<void>((done) => server?.listen(0, "127.0.0.1", done))
    return `http://127.0.0.1:${(server.address() as AddressInfo).port}/`
  }
  const send = (url: string, init?: RequestInit, repeatable?: boolean) =>
    fetchInTime(url, init, repeatable, WAIT_MS)

  test.afterEach(() => {
    Date.now = realNow
    server?.closeAllConnections()
    server?.close()
  })

  test("passes the answer through", async () => {
    const url = await serve((_, response) => {
      response.writeHead(429, { "x-kept": "yes" })
      response.end('{"a":1}')
    })
    const response = await send(url, { method: "POST", body: "{}" })
    expect(response.status).toBe(429)
    expect(response.headers.get("x-kept")).toBe("yes")
    expect(await response.json()).toEqual({ a: 1 })
  })

  test("passes an empty answer through", async () => {
    const url = await serve((_, response) => {
      response.writeHead(204)
      response.end()
    })
    expect((await send(url)).status).toBe(204)
  })

  test("rejects a stalled request without sending it again", async () => {
    const url = await serve(() => {})
    await expect(send(url, { method: "POST" })).rejects.toThrow("timed out")
    expect(calls).toBe(1)
  })

  test("sends a stalled repeatable request once more", async () => {
    const url = await serve((_, response) => {
      if (calls > 1) response.end("ok")
    })
    expect(await (await send(url, undefined, true)).text()).toBe("ok")
    expect(calls).toBe(2)
  })

  test("gives up after the second try", async () => {
    const url = await serve(() => {})
    await expect(send(url, undefined, true)).rejects.toThrow("timed out")
    expect(calls).toBe(2)
  })

  test("doesn't repeat a request that failed rather than stalled", async () => {
    const url = await serve((request) => request.socket.destroy())
    await expect(send(url, undefined, true)).rejects.toThrow()
    expect(calls).toBe(1)
  })

  test("waits as long as the answer keeps coming", async () => {
    const url = await serve((_, response) => {
      let sent = 0
      const more = () => {
        if (++sent > 12) return response.end()
        response.write("x")
        setTimeout(more, 50)
      }
      more()
    })
    const start = realNow()
    expect(await (await send(url)).text()).toBe("x".repeat(12))
    expect(realNow() - start).toBeGreaterThan(WAIT_MS)
  })

  test("rejects an answer that stops halfway", async () => {
    const url = await serve((_, response) => void response.write("half"))
    await expect(send(url)).rejects.toThrow("timed out")
  })

  test("gives a large upload longer", async () => {
    const url = await serve((request, response) => {
      request.resume()
      setTimeout(() => response.end("ok"), 450)
    })
    const body = "x".repeat(2_000)
    expect((await send(url, { method: "POST", body })).ok).toBe(true)
    await expect(send(url, { method: "POST" })).rejects.toThrow("timed out")
  })

  test("waits once more after the page was asleep", async () => {
    const url = await serve((_, response) => {
      setTimeout(() => response.end("ok"), 450)
    })
    // The clock jumps an hour while the request is out
    const start = realNow()
    Date.now = () => realNow() + (realNow() - start > 200 ? 3_600_000 : 0)
    expect((await send(url)).ok).toBe(true)
  })

  test("stops when the caller aborts, without another try", async () => {
    const url = await serve(() => {})
    const controller = new AbortController()
    setTimeout(() => controller.abort(), 50)
    await expect(
      send(url, { signal: controller.signal }, true)
    ).rejects.toThrow(/abort/i)
    expect(calls).toBe(1)
  })
})
