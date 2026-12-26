"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { init, push } from "@socialgouv/matomo-next"

import {
  AUTOMATION_DIMENSION_ID,
  clearMatomoOptOutCache,
  detectAutomation,
  isOptedOut,
  MATOMO_LS_KEY,
} from "@/lib/utils/matomo"

// Module-level flag to prevent double initialization in React Strict Mode
let matomoInitialized = false

export default function Matomo() {
  const pathname = usePathname()

  const [previousPath, setPreviousPath] = useState("")

  useEffect(() => {
    if (!matomoInitialized && !isOptedOut()) {
      init({
        url: process.env.NEXT_PUBLIC_MATOMO_URL!,
        siteId: process.env.NEXT_PUBLIC_MATOMO_SITE_ID!,
        // Must reach _paq before init queues its own trackPageView, or
        // single-action visits -- most automated ones -- arrive unlabelled.
        onInitialization: () => {
          push([
            "setCustomDimension",
            AUTOMATION_DIMENSION_ID,
            detectAutomation(),
          ])
        },
      })

      // Use sendBeacon API for reliable tracking during page navigation
      // Without this, click events on internal links are lost due to race
      // conditions with Next.js client-side routing
      // See: https://matomo.org/faq/how-to/faq_33087/
      push(["alwaysUseSendBeacon"])
      matomoInitialized = true
    }
  }, [])

  // Opting out in one tab must also stop the others, which this event reaches
  useEffect(() => {
    const handleStorage = ({ key }: StorageEvent) => {
      if (key !== MATOMO_LS_KEY) return
      clearMatomoOptOutCache()
      if (isOptedOut()) push(["requireConsent"])
    }
    window.addEventListener("storage", handleStorage)
    return () => window.removeEventListener("storage", handleStorage)
  }, [])

  /**
   * The @socialgouv/matomo-next does not work with next 13
   * Code from https://github.com/SocialGouv/matomo-next/issues/99
   */
  useEffect(() => {
    if (!pathname) {
      return
    }

    if (!previousPath) {
      return setPreviousPath(pathname)
    }

    if (isOptedOut()) return setPreviousPath(pathname)

    push(["setReferrerUrl", previousPath])
    push(["setCustomUrl", pathname])
    push(["deleteCustomVariables", "page"])
    setPreviousPath(pathname)
    // In order to ensure that the page title had been updated,
    // we delayed pushing the tracking to the next tick.
    setTimeout(() => {
      push(["setDocumentTitle", document.title])
      push(["trackPageView"])
    })
    /**
     * This is because we don't want to track previousPath
     * could be a if (previousPath === pathname) return; instead
     * But be sure to not send the tracking twice
     */
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  return <></>
}
