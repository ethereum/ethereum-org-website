/**
 * Shared retry.fetch configuration for all data-layer fetchers.
 *
 * Uses Trigger.dev's built-in retry.fetch which automatically handles
 * retryable HTTP responses with exponential backoff.
 *
 * Retried status codes (up to 3 attempts each):
 * - 408 Request Timeout
 * - 409 Conflict
 * - 429 Too Many Requests (rate-limit)
 * - 500-599 Server errors
 */
import { retry } from "@trigger.dev/sdk/v3"

type RetryFetchInit = NonNullable<Parameters<typeof retry.fetch>[1]>
type RetryByStatus = NonNullable<
  NonNullable<RetryFetchInit["retry"]>["byStatus"]
>

/** Sleep for specified milliseconds. */
export const sleep = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms))

/** Run `fn` over `items` in chunks of `batchSize`, pausing `delayMs` between chunks; results keep input order. */
export async function parallelBatch<T, R>(
  items: T[],
  fn: (item: T) => Promise<R>,
  batchSize: number,
  delayMs = 0
): Promise<R[]> {
  const results: R[] = []
  for (let i = 0; i < items.length; i += batchSize) {
    const batch = items.slice(i, i + batchSize)
    results.push(...(await Promise.all(batch.map((item) => fn(item)))))
    if (delayMs && i + batchSize < items.length) await sleep(delayMs)
  }
  return results
}

const RETRY_STRATEGY = { strategy: "backoff" as const, maxAttempts: 3 }

const RETRY_BY_STATUS: RetryByStatus = {
  "408": RETRY_STRATEGY,
  "409": RETRY_STRATEGY,
  "429": RETRY_STRATEGY,
  "500-599": RETRY_STRATEGY,
}

const DEFAULT_TIMEOUT_MS = 30_000

type FetchRetryInit = Omit<RequestInit, "signal"> & {
  /** Limit for the headers of each attempt, and again for the body. */
  timeoutInMs?: number
}

/**
 * Drop-in replacement for `fetch()` with built-in retry on transient errors.
 * Delegates to Trigger.dev's `retry.fetch` under the hood.
 *
 * A stalled source rejects (after 2 attempts without headers) instead of using
 * up the task's `maxDuration`. Raise `timeoutInMs` for sources that are slow by
 * design.
 *
 * Callers can override retry behavior for specific status codes:
 * ```ts
 * fetchRetry(url, { headers }, { "429": { strategy: "headers", ... } })
 * ```
 */
export async function fetchRetry(
  url: string | URL,
  { timeoutInMs = DEFAULT_TIMEOUT_MS, ...init }: FetchRetryInit = {},
  retryByStatus?: RetryByStatus
): Promise<Response> {
  const controller = new AbortController()
  const response = await retry.fetch(url, {
    ...init,
    signal: controller.signal,
    timeoutInMs,
    retry: {
      byStatus: { ...RETRY_BY_STATUS, ...retryByStatus },
      timeout: { maxAttempts: 2 },
    },
  })
  // retry.fetch only times the headers. Aborting after the body is read is a no-op.
  setTimeout(() => controller.abort(), timeoutInMs).unref()
  return response
}
