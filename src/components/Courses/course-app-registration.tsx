"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

import { IS_PROD } from "@/lib/utils/env"

import { useReleaseEndedSession } from "./account-sync"
import { listenForInstallPrompt } from "./install-prompt"

/**
 * Service worker for offline lessons (skipped in dev so it can't cache HMR),
 * the install-prompt capture for `InstallAppNotice`, and clearing an ended
 * session's progress on every course page
 */
const CourseAppRegistration = ({ scope }: { scope: string }) => {
  const pathname = usePathname()

  useEffect(() => {
    if (!IS_PROD || !("serviceWorker" in navigator)) return
    const { serviceWorker } = navigator
    // A page loaded through the worker is already kept for offline; one
    // reached by a link, or loaded before the worker existed, is not. The
    // worker looks pages up by full URL, query string included.
    const url = window.location.href.split("#")[0]
    const [loaded] = performance.getEntriesByType("navigation")
    const kept =
      loaded?.name.split("#")[0] === url && !!serviceWorker.controller
    serviceWorker
      .register("/courses-sw.js", { scope })
      .then(({ active, waiting, installing }) => {
        if (!kept)
          (active ?? waiting ?? installing)?.postMessage({ cachePage: url })
      })
      .catch(() => {
        // Offline support is a bonus; the lessons work without it
      })
  }, [scope, pathname])

  // Lives in the layout so a prompt fired on any course page reaches the hub notice
  useEffect(() => listenForInstallPrompt(), [])

  useReleaseEndedSession()

  return null
}

export default CourseAppRegistration
