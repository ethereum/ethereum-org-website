import { expect, test } from "@playwright/test"

import plugin from "../../../netlify/plugins/search-reindex/index.js"

const realFetch = globalThis.fetch
const realEnv = { ...process.env }

test.afterEach(() => {
  globalThis.fetch = realFetch
  process.env = { ...realEnv }
})

const run = async (env: Record<string, string | undefined>, status = 204) => {
  Object.assign(process.env, {
    CONTEXT: "production",
    URL: "https://ethereum.org",
    SEARCH_REINDEX_TOKEN: "token",
    ...env,
  })
  for (const [key, value] of Object.entries(env)) {
    if (value === undefined) delete process.env[key]
  }
  const requests: { url: string; init?: RequestInit }[] = []
  globalThis.fetch = (async (input: string | URL, init?: RequestInit) => {
    requests.push({ url: String(input), init })
    return new Response(status === 204 ? null : "Bad credentials", { status })
  }) as typeof fetch

  const failures: string[] = []
  const utils = {
    build: { failPlugin: (message: string) => failures.push(message) },
    status: { show: () => {} },
  }
  const log = console.log
  console.log = () => {}
  try {
    await plugin.onSuccess({ utils })
  } finally {
    console.log = log
  }
  return { failures, requests }
}

test("dispatches an English crawl after a production deploy of ethereum.org", async () => {
  const { failures, requests } = await run({})
  expect(failures).toEqual([])
  expect(requests).toHaveLength(1)
  expect(requests[0].url).toBe(
    "https://api.github.com/repos/ethereum/ethereum-org-website/actions/workflows/typesense-index.yml/dispatches"
  )
  expect(JSON.parse(String(requests[0].init?.body))).toEqual({
    ref: "dev",
    inputs: { locales: "en" },
  })
})

test("skips previews and other sites", async () => {
  for (const env of [
    { CONTEXT: "deploy-preview" },
    { URL: "https://fork.netlify.app" },
  ]) {
    const { failures, requests } = await run(env)
    expect(failures).toEqual([])
    expect(requests).toEqual([])
  }
})

test("flags the plugin when the token is missing or rejected", async () => {
  const missing = await run({ SEARCH_REINDEX_TOKEN: undefined })
  expect(missing.requests).toEqual([])
  expect(missing.failures[0]).toContain("SEARCH_REINDEX_TOKEN is not set")

  const rejected = await run({}, 401)
  expect(rejected.failures[0]).toContain("HTTP 401")
})
