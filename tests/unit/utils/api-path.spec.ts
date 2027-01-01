import { createServer, type RequestListener, type Server } from "node:http"
import type { AddressInfo } from "node:net"
import { expect, test } from "@playwright/test"

import { fetchRepeatable } from "@/lib/utils/api-path"

const WAIT_MS = 150

test.describe("fetchRepeatable", () => {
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
  const send = (url: string, init?: RequestInit) =>
    fetchRepeatable(url, init, WAIT_MS)

  test.afterEach(() => {
    server?.closeAllConnections()
    server?.close()
  })

  test("sends a stalled request once more", async () => {
    const url = await serve((_, response) => {
      if (calls > 1) response.end("ok")
    })
    expect(await (await send(url)).text()).toBe("ok")
    expect(calls).toBe(2)
  })

  test("rejects when the second try stalls too", async () => {
    const url = await serve(() => {})
    await expect(send(url)).rejects.toThrow("timed out")
    expect(calls).toBe(2)
  })

  test("doesn't repeat a request that was answered or failed", async () => {
    const refused = await serve((_, response) => {
      response.writeHead(500)
      response.end()
    })
    expect((await send(refused)).status).toBe(500)
    expect(calls).toBe(1)
    server?.close()

    const dropped = await serve((request) => request.socket.destroy())
    await expect(send(dropped)).rejects.toThrow()
    expect(calls).toBe(1)
  })

  test("never cuts off an answer that has started", async () => {
    const url = await serve((_, response) => {
      response.write("slow ")
      setTimeout(() => response.end("answer"), WAIT_MS * 4)
    })
    expect(await (await send(url)).text()).toBe("slow answer")
    expect(calls).toBe(1)
  })

  test("gives a large upload longer", async () => {
    const url = await serve((request, response) => {
      request.resume()
      setTimeout(() => response.end("ok"), WAIT_MS * 2)
    })
    await send(url, { method: "POST", body: "x".repeat(2_000) })
    expect(calls).toBe(1)
  })

  test("stops when the caller aborts, before and after the answer starts", async () => {
    const stalled = await serve(() => {})
    const early = new AbortController()
    setTimeout(() => early.abort(), 50)
    await expect(send(stalled, { signal: early.signal })).rejects.toThrow(
      /abort/i
    )
    expect(calls).toBe(1)
    server?.closeAllConnections()
    server?.close()

    const started = await serve((_, response) => void response.write("half"))
    const late = new AbortController()
    const response = await send(started, { signal: late.signal })
    late.abort()
    await expect(response.text()).rejects.toThrow(/abort/i)
  })
})
