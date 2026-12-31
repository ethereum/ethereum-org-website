import { expect, test } from "@playwright/test"

// Side-effect import: config.ts (reached through workflows/utils) throws on a
// missing GITHUB_API_TOKEN at import time.
import "./env-shim"

import { SharedCommitter } from "@/scripts/intl-pipeline/lib/github/commits"
import { fetchWithRetry } from "@/scripts/intl-pipeline/lib/utils/fetch"

const res = (status: number, message: string) => () =>
  new Response(JSON.stringify({ message }), { status })

async function callsUntilReturn(replies: Array<() => Response>) {
  const originalFetch = globalThis.fetch
  let calls = 0
  globalThis.fetch = (async () =>
    replies[Math.min(calls++, replies.length - 1)]()) as typeof fetch
  try {
    const out = await fetchWithRetry(
      "https://api.github.com/x",
      { method: "POST" },
      { backoffMs: 1 }
    )
    return { out, calls }
  } finally {
    globalThis.fetch = originalFetch
  }
}

test.describe("fetchWithRetry: GitHub git-object lag", () => {
  // Run 51192947502 lost a fully translated run to these on the final squash.
  for (const message of [
    "Tree SHA does not exist",
    "tree.sha c7e99f57325587530ebe96bdbf7d880205290f2b is not a valid blob",
    "Parent SHA does not exist or is not a commit object",
    "Object does not exist",
  ]) {
    test(`retries 422 "${message.slice(0, 30)}..."`, async () => {
      const { out, calls } = await callsUntilReturn([
        res(422, message),
        res(422, message),
        res(201, "ok"),
      ])
      expect([out.status, calls]).toEqual([201, 3])
    })
  }

  test("returns other 422s at once, body still readable", async () => {
    const { out, calls } = await callsUntilReturn([
      res(422, "Update is not a fast forward"),
      res(201, "ok"),
    ])
    expect([out.status, calls]).toEqual([422, 1])
    expect(await out.json()).toEqual({
      message: "Update is not a fast forward",
    })
  })

  test("gives up after the retry budget, body still readable", async () => {
    const { out, calls } = await callsUntilReturn([
      res(422, "Tree SHA does not exist"),
    ])
    expect([out.status, calls]).toEqual([422, 6])
    expect(await out.text()).toContain("Tree SHA does not exist")
  })
})

test.describe("SharedCommitter: final squash rebuilds after a failure", () => {
  async function squashWithCommitFailures(failures: number) {
    const originalFetch = globalThis.fetch
    let commitPosts = 0
    let patches = 0
    globalThis.fetch = (async (url: string | URL, init?: RequestInit) => {
      const u = String(url)
      const method = init?.method ?? "GET"
      if (u.includes("/git/ref/heads/"))
        return Response.json({ object: { sha: "BASE" } })
      if (u.includes("/git/commits/") && method === "GET")
        return Response.json({ tree: { sha: "BASETREE" } })
      if (u.endsWith("/git/blobs")) return Response.json({ sha: "BLOB" })
      if (u.endsWith("/git/trees")) return Response.json({ sha: "TREE" })
      if (u.endsWith("/git/commits"))
        // 400: not retried per request, so only the squash-level retry helps
        return ++commitPosts <= failures
          ? Response.json({ message: "Bad" }, { status: 400 })
          : Response.json({ sha: "COMMIT" })
      if (u.includes("/git/refs/heads/")) {
        patches++
        return Response.json({})
      }
      throw new Error(`unexpected request: ${method} ${u}`)
    }) as typeof fetch
    try {
      const committer = new SharedCommitter("intl/pending-dev", 1)
      await committer.init()
      await committer.commitFile("src/intl/ko/common.json", "{}", "ko")
      const outcome = await committer.squashByLanguage().then(
        () => "ok",
        (e: Error) => e.message
      )
      return { outcome, commitPosts, patches }
    } finally {
      globalThis.fetch = originalFetch
    }
  }

  test("a failed attempt is rebuilt and lands once", async () => {
    expect(await squashWithCommitFailures(2)).toEqual({
      outcome: "ok",
      commitPosts: 3,
      patches: 1,
    })
  })

  test("still throws after the last attempt", async () => {
    const { outcome, patches } = await squashWithCommitFailures(3)
    expect(outcome).toContain("Failed to create squash commit for ko (400)")
    expect(patches).toBe(0)
  })
})
