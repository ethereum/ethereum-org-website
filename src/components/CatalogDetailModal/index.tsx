"use client"

import {
  type ComponentProps,
  type ReactNode,
  startTransition,
  useCallback,
  useEffect,
  useState,
} from "react"
import { X } from "lucide-react"
import type { StaticImageData } from "next/image"
import { useRouter } from "next/navigation"

import { Image } from "@/components/Image"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog-modal"

/**
 * Shell for a product catalog's detail modal (find-wallet, developer tools).
 * Composes the dialog primitives directly, rather than the `Modal` wrapper, to
 * keep the close button in the same row as the title.
 */
const CatalogDetailModal = ({
  title,
  image,
  fallbackIcon,
  description,
  closeLabel,
  onClose,
  onCloseAutoFocus,
  children,
}: {
  title: string
  image?: string | StaticImageData | null
  /** Fills the logo slot for a listing that ships no image. */
  fallbackIcon?: ReactNode
  /** When absent, Radix's describedby warning is opted out. */
  description?: string
  closeLabel: string
  /** Defaults to popping an intercepted detail route off history. */
  onClose?: () => void
  onCloseAutoFocus?: ComponentProps<typeof DialogContent>["onCloseAutoFocus"]
  children: ReactNode
}) => {
  const router = useRouter()

  return (
    <Dialog
      open
      size="lg"
      onOpenChange={(open) => {
        if (open) return
        if (onClose) onClose()
        else router.back()
      }}
    >
      <DialogContent
        // Rows rather than the default auto-flow so the header stays put and
        // only the body scrolls once the content outgrows the viewport.
        className="max-h-[calc(100dvh-2rem)] grid-rows-[auto_minmax(0,1fr)] gap-5 p-5 sm:gap-4 sm:p-8"
        onCloseAutoFocus={onCloseAutoFocus}
        {...(description ? {} : { "aria-describedby": undefined })}
      >
        {description && (
          <DialogDescription className="sr-only">
            {description}
          </DialogDescription>
        )}
        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            {image ? (
              <Image
                src={image}
                alt=""
                width={56}
                height={56}
                sizes="56px"
                className="size-14 shrink-0 rounded-lg object-contain"
              />
            ) : (
              fallbackIcon
            )}
            <DialogTitle className="mt-0 text-h3">{title}</DialogTitle>
          </div>
          <DialogClose
            aria-label={closeLabel}
            className="flex size-8 shrink-0 items-center justify-center rounded transition-colors hover:text-primary-hover"
          >
            <X size="20" />
          </DialogClose>
        </div>
        {/* Scrollbar sits in the side padding, not against the content */}
        <div className="-me-5 min-h-0 overflow-y-auto pe-5 sm:-me-8 sm:pe-8">
          {children}
        </div>
      </DialogContent>
    </Dialog>
  )
}

/** Which item a client-side detail modal shows; Back closes it like a page. */
export function useCatalogModal() {
  const [openId, setOpenId] = useState<string | null>(null)

  // The click paints immediately; the Dialog and its tooltips mount in a
  // transition, like the intercepted route used to.
  const open = useCallback(
    (id: string) => startTransition(() => setOpenId(id)),
    []
  )

  const close = useCallback(() => {
    setOpenId(null)
    // Drop the entry we pushed, or Back would have to be pressed twice.
    if (window.history.state?.catalogModal) window.history.back()
  }, [])

  // Extra entry so Back closes the modal. Pushed a frame late (pushState inside
  // the click costs +500ms INP) via the native method (Next patches the other).
  useEffect(() => {
    if (!openId) return
    const frame = requestAnimationFrame(() => {
      History.prototype.pushState.call(
        window.history,
        { ...window.history.state, catalogModal: openId },
        "",
        window.location.href
      )
    })
    const onPopState = () => setOpenId(null)
    window.addEventListener("popstate", onPopState)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("popstate", onPopState)
    }
  }, [openId])

  return { openId, open, close }
}

export default CatalogDetailModal
