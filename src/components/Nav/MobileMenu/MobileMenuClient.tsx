"use client"

import * as React from "react"
import { useLocale, useTranslations } from "next-intl"

import type { Lang } from "@/lib/types"

import { ErrorBoundary } from "@/components/ui/error-boundary"
import { PersistentPanel } from "@/components/ui/persistent-panel"
import { Sheet, SheetTrigger } from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"

import { cn } from "@/lib/utils/cn"
import { trackCustomEvent } from "@/lib/utils/matomo"
import { onIdle, preloadable } from "@/lib/utils/preloadable"
import { isLangRightToLeft } from "@/lib/utils/translations"

import { SECTION_LABELS, SITE_TITLE } from "@/lib/constants"

import HamburgerButton from "./HamburgerButton"

import { useCloseOnNavigate } from "@/hooks/useCloseOnNavigate"

// Lazy-load the menu content to avoid including it in initial RSC payload
// This saves ~82KB by not SSR'ing navigation data that's hidden behind a click
const menuContent = preloadable(
  () => import("./MobileMenuContent"),
  MobileMenuContentSkeleton
)

function MobileMenuContentSkeleton() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Header: site title and Close */}
      <div className="flex h-19 shrink-0 items-center justify-between border-b border-body-light px-6">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-5 w-12" />
      </div>

      {/* Sections: icon, label and description, chevron */}
      <div className="flex-1">
        {Array.from({ length: SECTION_LABELS.length }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-4 border-b border-body-light px-6 py-4"
          >
            <Skeleton className="size-6 shrink-0" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-5 w-28" />
              <Skeleton className="h-3.5 w-full" />
              <Skeleton className="h-3.5 w-2/3" />
            </div>
            <Skeleton className="size-5 shrink-0" />
          </div>
        ))}
      </div>

      {/* Footer (3-column grid) */}
      <div className="grid h-[108px] shrink-0 grid-cols-3 border-t border-body-light px-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col items-center justify-center gap-2"
          >
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-3 w-16" />
          </div>
        ))}
      </div>
    </div>
  )
}

type MobileMenuClientProps = {
  className?: string
}

const MobileMenuClient = ({ className }: MobileMenuClientProps) => {
  const t = useTranslations("common")
  const locale = useLocale()
  const side = isLangRightToLeft(locale as Lang) ? "right" : "left"
  const [open, setOpen] = useCloseOnNavigate()
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  // The content mounts on the first open, then stays. Opening again before its
  // chunk has loaded mounts it afresh, which retries a failed load.
  const [mountKey, setMountKey] = React.useState(0)

  // Prefetch the menu chunk after the page is idle
  React.useEffect(
    () =>
      onIdle(() => {
        // A failed prefetch is fetched again when the menu opens
        menuContent.preload().catch(() => {})
      }),
    []
  )

  const handleOpenChange = (nextOpen: boolean) => {
    // Set synchronously to avoid an empty frame before the content
    if (nextOpen && (mountKey === 0 || !menuContent.isLoaded())) {
      setMountKey(mountKey + 1)
    }
    setOpen(nextOpen)

    trackCustomEvent({
      eventCategory: "Mobile navigation menu",
      eventAction: "Menu toggled",
      eventName: `${nextOpen ? "Open" : "Close"} menu: ${locale}`,
    })
  }

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetTrigger asChild>
        <HamburgerButton
          ref={triggerRef}
          className={cn("-me-2", className)}
          isMenuOpen={open}
        />
      </SheetTrigger>

      <PersistentPanel
        open={open}
        side={side}
        className="flex flex-col"
        onOpenChange={handleOpenChange}
        triggerRef={triggerRef}
        focusPanelFirst
        aria-label={SITE_TITLE}
        data-testid="mobile-menu-dialog"
      >
        {mountKey > 0 && (
          <ErrorBoundary
            key={mountKey}
            fallback={() => (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
                <p className="text-body-medium">{t("loading-error-refresh")}</p>
                <div className="flex gap-3">
                  <button
                    className="rounded-md bg-primary px-4 py-2 text-sm text-white hover:bg-primary-hover"
                    onClick={() => window.location.reload()}
                  >
                    {t("refresh")}
                  </button>
                  <button
                    className="rounded-md border border-body-light px-4 py-2 text-sm text-body hover:bg-background-highlight"
                    onClick={() => handleOpenChange(false)}
                  >
                    {t("close")}
                  </button>
                </div>
              </div>
            )}
          >
            <menuContent.Component />
          </ErrorBoundary>
        )}
      </PersistentPanel>
    </Sheet>
  )
}

export default MobileMenuClient
