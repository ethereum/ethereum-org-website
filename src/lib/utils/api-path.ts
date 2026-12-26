/**
 * Adds the trailing slash the site's `trailingSlash: true` would redirect to,
 * before any query: `/api/x?y=1` -> `/api/x/?y=1`. Saves a 308 per request.
 */
export const withTrailingSlash = (path: string) => {
  const [base, ...rest] = path.split("?")
  const query = rest.length ? `?${rest.join("?")}` : ""
  return `${base.endsWith("/") ? base : `${base}/`}${query}`
}

/** How long a first try waits for an answer to start; the second, twice that */
const WAIT_MS = 15_000
/** What a large body adds: a slow connection still moves 5 bytes a ms */
const UPLOAD_BYTES_PER_MS = 5

/**
 * `fetch` that sends a stalled request once more, then rejects. Only for
 * requests the server can take twice. Once an answer starts, nothing here
 * cuts it off, however slowly it arrives.
 */
export const fetchRepeatable = async (
  input: RequestInfo | URL,
  init?: RequestInit,
  waitMs = WAIT_MS
) => {
  const size = typeof init?.body === "string" ? init.body.length : 0
  const wait = waitMs + size / UPLOAD_BYTES_PER_MS
  for (const limit of [wait, wait * 2]) {
    // Not AbortSignal.timeout or .any: Safari has them from 16 and 17.4
    const controller = new AbortController()
    const abort = () => controller.abort()
    if (init?.signal?.aborted) abort()
    init?.signal?.addEventListener("abort", abort)
    let timedOut = false
    const timer = setTimeout(() => {
      timedOut = true
      abort()
    }, limit)
    try {
      return await fetch(input, { ...init, signal: controller.signal })
    } catch (error) {
      if (!timedOut) throw error
    } finally {
      clearTimeout(timer)
    }
  }
  throw new Error("Request timed out")
}
