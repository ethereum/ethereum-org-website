import type { MatomoEventOptions } from "@/lib/types"

import { IS_PROD } from "./env"

export const MATOMO_LS_KEY = "ethereum-org.matomo-opt-out"

let cachedOptOut: boolean | null = null

export const isOptedOut = (): boolean => {
  if (cachedOptOut !== null) return cachedOptOut
  try {
    const value = localStorage.getItem(MATOMO_LS_KEY) || "false"
    cachedOptOut = JSON.parse(value)
  } catch {
    cachedOptOut = false
  }
  return cachedOptOut as boolean
}

export const clearMatomoOptOutCache = () => {
  cachedOptOut = null
}

/** False when events would be dropped: dev builds, Do Not Track, or opt-out */
export const isTrackingEnabled = (): boolean =>
  IS_PROD && navigator.doNotTrack !== "1" && !isOptedOut()

export const push = (args: unknown[]): void => {
  window._paq ??= []
  window._paq.push(args)
}

type InitOptions = {
  url: string
  siteId: string
  onInitialization: () => void
}

export const init = ({ url, siteId, onInitialization }: InitOptions): void => {
  if (!url) {
    console.warn("Matomo disabled, please provide matomo url")
    return
  }

  onInitialization()
  push(["trackPageView"])
  push(["enableLinkTracking"])
  push(["setTrackerUrl", `${url}/matomo.php`])
  push(["setSiteId", siteId])

  const script = document.createElement("script")
  script.async = true
  script.src = `${url}/matomo.js`
  const firstScript = document.getElementsByTagName("script")[0]
  firstScript.parentNode?.insertBefore(script, firstScript)
}

const scheduleIdleCallback =
  typeof window !== "undefined" &&
  typeof window.requestIdleCallback === "function"
    ? (cb: () => void) => window.requestIdleCallback(cb)
    : (cb: () => void) => setTimeout(cb, 0)

// Use only for user-initiated actions (clicks, submits, swipes). Passive
// visibility/scroll tracking inflates `nb_actions` and breaks bounce-rate
// comparability with pages that don't auto-fire events.
export const trackCustomEvent = (
  { eventCategory, eventAction, eventName, eventValue }: MatomoEventOptions,
  // Queue synchronously. `alwaysUseSendBeacon` keeps a request alive across a navigation,
  // but only one the tracker has already issued -- an idle callback does not run once the
  // browser starts unloading, so an event on a link that navigates this tab is lost
  // without this.
  { immediate = false }: { immediate?: boolean } = {}
): void => {
  // Respects the Do Not Track header and the site opt-out
  if (!isTrackingEnabled()) return

  // Capture URL synchronously — client-side navigations can change
  // window.location before the idle callback fires
  const currentUrl = window.location.href.split(/[?#]/)[0]

  const send = () => {
    push([`setCustomUrl`, currentUrl])
    push([`trackEvent`, eventCategory, eventAction, eventName, eventValue])
  }

  if (immediate) send()
  else scheduleIdleCallback(send)
}

// Dimension 1 is the A/B variant; 2 must exist in Matomo with visit scope.
export const AUTOMATION_DIMENSION_ID = 2

export type AutomationVerdict = "human" | "webdriver" | "headless-ua"

type AutomationSignals = {
  webdriver: boolean
  userAgent: string
}

// Independent of the resolution/version heuristics the bot census uses -- don't
// add screen-size checks, that independence is what makes agreement meaningful.
export const classifyAutomation = ({
  webdriver,
  userAgent,
}: AutomationSignals): AutomationVerdict => {
  if (webdriver) return "webdriver"
  if (/headless/i.test(userAgent)) return "headless-ua"
  return "human"
}

export const detectAutomation = (): AutomationVerdict =>
  classifyAutomation({
    webdriver: navigator.webdriver,
    userAgent: navigator.userAgent,
  })
