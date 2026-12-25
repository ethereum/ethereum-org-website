"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { init, push } from "@socialgouv/matomo-next"

import {
  AUTOMATION_DIMENSION_ID,
  detectAutomation,
  isOptedOut,
} from "@/lib/utils/matomo"

// Module-level flag to prevent double initialization in React Strict Mode
let matomoInitialized = false

export default function Matomo() {
  const pathname = usePathname()

  const previousPath = useRef("")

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

  /**
   * The @socialgouv/matomo-next does not work with next 13
   * Code from https://github.com/SocialGouv/matomo-next/issues/99
   */
  useEffect(() => {
    if (!pathname) {
      return
    }

    const referrer = previousPath.current
    previousPath.current = pathname
    // Equal when Strict Mode runs the effect twice
    if (!referrer || referrer === pathname || isOptedOut()) return

    push(["setReferrerUrl", referrer])
    push(["setCustomUrl", pathname])
    push(["deleteCustomVariables", "page"])
    // In order to ensure that the page title had been updated,
    // we delayed pushing the tracking to the next tick.
    setTimeout(() => {
      push(["setDocumentTitle", document.title])
      push(["trackPageView"])
    })
  }, [pathname])

  return <></>
}
