// Utilities: resilient fetch with retry logic

import { delay } from "../workflows/utils"

const RETRIES = 5
const TIMEOUT_MS = 30000
const BACKOFF_MS = 1000
// 403: GitHub secondary rate limits
const RETRY_STATUSES = [403, 408, 429, 500, 502, 503, 504]

export const fetchWithRetry = async (url: string, init?: RequestInit) => {
  for (let attempt = 0; attempt <= RETRIES; attempt++) {
    const controller = new AbortController()
    const id = setTimeout(() => controller.abort(), TIMEOUT_MS)
    try {
      const res = await fetch(url, {
        ...(init || {}),
        signal: controller.signal,
      })
      clearTimeout(id)
      if (!res.ok && RETRY_STATUSES.includes(res.status) && attempt < RETRIES) {
        // Check if this is a rate limit error and use longer backoff
        let wait = BACKOFF_MS * Math.pow(2, attempt)
        let isRateLimit = false

        if (res.status === 403 || res.status === 429) {
          try {
            const bodyText = await res.clone().text()
            if (
              bodyText.includes("rate limit") ||
              bodyText.includes("Rate limit")
            ) {
              isRateLimit = true
              // Use much longer backoff for rate limits (60s, 120s, 240s)
              wait = 60000 * Math.pow(2, attempt)
            }
          } catch {
            // If we can't read the body, treat 403/429 as rate limits
            isRateLimit = true
            wait = 60000 * Math.pow(2, attempt)
          }
        }

        console.warn(
          `[${isRateLimit ? "RATE LIMIT" : "RETRY"}] ${url} -> ${res.status}. Attempt ${attempt + 1}/${RETRIES}. Waiting ${wait}ms.`
        )
        await delay(wait)
        continue
      }
      return res
    } catch (err: unknown) {
      clearTimeout(id)
      const errObj = err as {
        name?: string
        code?: string
        message?: string
        cause?: { code?: string }
      }
      const isAbort = errObj?.name === "AbortError"
      // Transient network failures. undici throws `TypeError: fetch failed`
      // with the real error on err.cause.code (EPIPE/ECONNRESET/...). These
      // killed large runs at the final commit/merge burst -- the previous
      // logic only retried AbortError/connect-timeout and rethrew the rest.
      const code = errObj?.code ?? errObj?.cause?.code
      const NETWORK_CODES = new Set([
        "UND_ERR_CONNECT_TIMEOUT",
        "UND_ERR_SOCKET",
        "ECONNRESET",
        "ECONNREFUSED",
        "EPIPE",
        "ETIMEDOUT",
        "ENOTFOUND",
        "EAI_AGAIN",
        "ENETUNREACH",
      ])
      const isFetchFailed =
        errObj?.name === "TypeError" &&
        /fetch failed|terminated|network/i.test(errObj?.message ?? "")
      const isTransient =
        isAbort ||
        (code !== undefined && NETWORK_CODES.has(code)) ||
        isFetchFailed
      if (isTransient && attempt < RETRIES) {
        const wait = BACKOFF_MS * Math.pow(2, attempt)
        console.warn(
          `[RETRY] ${url} -> ${errObj?.name ?? code ?? "network error"}. Attempt ${
            attempt + 1
          }/${RETRIES}. Waiting ${wait}ms.`
        )
        await delay(wait)
        continue
      }
      throw err
    }
  }
  // Unreachable, but TS wants a return
  throw new Error("fetchWithRetry: exhausted retries")
}
