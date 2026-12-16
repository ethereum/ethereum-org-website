import {
  getLoadedSentry,
  onSentryLoad,
  preloadSentry,
} from "@/lib/sentry/client"

// Page translators (Google Translate) swap React's text nodes, so React's own DOM
// moves throw NotFoundError and crash the tree (facebook/react#11538, ETHORG-1B8)
const { removeChild, insertBefore } = Node.prototype
Node.prototype.removeChild = function <T extends Node>(this: Node, child: T) {
  if (child.parentNode !== this) return child
  return removeChild.call(this, child) as T
}
Node.prototype.insertBefore = function <T extends Node>(
  this: Node,
  node: T,
  child: Node | null
) {
  return insertBefore.call(
    this,
    node,
    child && child.parentNode !== this ? null : child
  ) as T
}

// Sentry is loaded after the page is idle instead of before hydration: the SDK
// is the largest script on every page. Pageload traces still start at the
// navigation's time origin and Web Vitals are read from buffered performance
// entries, so late initialisation keeps them. Uncaught errors from before it
// loads are buffered here and replayed.
const MAX_EARLY_ERRORS = 20
const earlyErrors: unknown[] = []

const onEarlyError = (event: ErrorEvent) => {
  if (earlyErrors.length < MAX_EARLY_ERRORS) {
    earlyErrors.push(event.error ?? event.message)
  }
}
const onEarlyRejection = (event: PromiseRejectionEvent) => {
  if (earlyErrors.length < MAX_EARLY_ERRORS) earlyErrors.push(event.reason)
}

window.addEventListener("error", onEarlyError)
window.addEventListener("unhandledrejection", onEarlyRejection)

// Drain on whichever load comes first: the scheduled one below, or an earlier
// load triggered by a component reporting an error. Draining only from the
// scheduled start would leave these listeners attached alongside Sentry's own
// handlers, buffering (and later replaying) errors Sentry already captured.
onSentryLoad((sentry) => {
  // Sentry's own global handlers take over from here
  window.removeEventListener("error", onEarlyError)
  window.removeEventListener("unhandledrejection", onEarlyRejection)
  earlyErrors.splice(0).forEach((error) => sentry.captureException(error))
})

const start = () => preloadSentry()

const scheduleStart = () => {
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(start, { timeout: 5000 })
  } else {
    setTimeout(start, 2000)
  }
}

if (document.readyState === "complete") {
  scheduleStart()
} else {
  window.addEventListener("load", scheduleStart, { once: true })
}

// Client-side navigations before Sentry has loaded are not traced
export const onRouterTransitionStart = (href: string, navigationType: string) =>
  getLoadedSentry()?.captureRouterTransitionStart(href, navigationType)
