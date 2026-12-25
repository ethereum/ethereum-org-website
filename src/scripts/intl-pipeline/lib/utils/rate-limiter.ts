/**
 * Simple semaphore-based concurrency limiter with delay between requests.
 */

export interface RateLimiter {
  acquire(): Promise<void>
  release(): void
}

export function createRateLimiter(maxConcurrent: number): RateLimiter {
  let active = 0
  const queue: Array<() => void> = []

  return {
    acquire(): Promise<void> {
      return new Promise((resolve) => {
        const tryRun = () => {
          if (active < maxConcurrent) {
            active++
            // Stagger requests to prevent a burst
            setTimeout(resolve, 100)
          } else {
            queue.push(tryRun)
          }
        }
        tryRun()
      })
    },
    release() {
      active--
      const next = queue.shift()
      if (next) next()
    },
  }
}
