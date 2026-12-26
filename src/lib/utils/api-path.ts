/**
 * Adds the trailing slash the site's `trailingSlash: true` would redirect to,
 * before any query: `/api/x?y=1` -> `/api/x/?y=1`. Saves a 308 per request.
 */
export const withTrailingSlash = (path: string) => {
  const [base, ...rest] = path.split("?")
  const query = rest.length ? `?${rest.join("?")}` : ""
  return `${base.endsWith("/") ? base : `${base}/`}${query}`
}

/** Longest wait for an answer, or for more of one, before a request fails */
const WAIT_MS = 30_000
/** What a large body adds: a slow connection still moves 5 bytes a ms */
const UPLOAD_BYTES_PER_MS = 5
/** A timer later than this means the page was asleep or frozen */
const ASLEEP_MS = 2_000

/** The whole response, or null when nothing arrives for `wait` ms */
const fetchWithin = async (
  input: RequestInfo | URL,
  init: RequestInit | undefined,
  wait: number
) => {
  // Not AbortSignal.timeout or .any: Safari has them from 16 and 17.4
  const controller = new AbortController()
  const cancel = () => controller.abort()
  if (init?.signal?.aborted) cancel()
  init?.signal?.addEventListener("abort", cancel)

  let timer: ReturnType<typeof setTimeout> | undefined
  let timedOut = false
  const startTimer = (woken = false) => {
    clearTimeout(timer)
    const due = Date.now() + wait
    timer = setTimeout(() => {
      // Just awake, the answer may be right behind this timer
      if (!woken && Date.now() - due > ASLEEP_MS) return startTimer(true)
      timedOut = true
      cancel()
    }, wait)
  }

  try {
    startTimer()
    const response = await fetch(input, { ...init, signal: controller.signal })
    // Read here, so a slow body that keeps coming never runs out of time
    const reader = response.body?.getReader()
    const chunks: BlobPart[] = []
    for (;;) {
      startTimer()
      const chunk = await reader?.read()
      if (!chunk || chunk.done) break
      chunks.push(chunk.value)
    }
    return new Response(chunks.length ? new Blob(chunks) : null, response)
  } catch (error) {
    if (timedOut) return null
    throw error
  } finally {
    clearTimeout(timer)
    init?.signal?.removeEventListener("abort", cancel)
  }
}

/**
 * `fetch` that rejects instead of waiting forever on a stalled connection.
 * `repeatable`, only for requests the server can take twice, first tries for
 * half as long, then sends a stalled one again.
 */
export const fetchInTime = async (
  input: RequestInfo | URL,
  init?: RequestInit,
  repeatable = false,
  wait = WAIT_MS
) => {
  const size = typeof init?.body === "string" ? init.body.length : 0
  const response =
    (repeatable && (await fetchWithin(input, init, wait / 2))) ||
    (await fetchWithin(input, init, wait + size / UPLOAD_BYTES_PER_MS))
  if (!response) throw new Error("Request timed out")
  return response
}
