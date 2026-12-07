"use client"

import {
  type ReactNode,
  type Ref,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react"
import { ChevronUp } from "lucide-react"
import { useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils/cn"

type HistoryScrollBodyProps = {
  children: ReactNode
  /** Classes for the outer box; the scroll region fills it. */
  className?: string
  ref?: Ref<HTMLDivElement>
  /** Chevron bars at the clipped edges; without them only the fades show. */
  bars?: boolean
} & Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "className">

/**
 * Vertical scroll region that fades whichever edge has more content, with the
 * chevron bars of `DropdownMenuScrollArea` (follow-up: one shared `ui/`
 * component). The bars page the region on click; keyboard and screen-reader
 * users scroll the region itself, so the bars stay out of tab order and the
 * a11y tree.
 */
const HistoryScrollBody = ({
  children,
  className,
  ref,
  bars = true,
  ...props
}: HistoryScrollBodyProps) => {
  const reduceMotion = useReducedMotion()
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const [canScrollUp, setCanScrollUp] = useState(false)
  const [canScrollDown, setCanScrollDown] = useState(false)

  const update = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const { scrollTop, scrollHeight, clientHeight } = el
    setCanScrollUp(scrollTop > 1)
    setCanScrollDown(Math.ceil(scrollTop + clientHeight) < scrollHeight - 1)
  }, [])

  useEffect(() => {
    if (!scrollRef.current || !innerRef.current) return
    update()
    // The inner box tracks content changes, the region tracks its own size.
    const observer = new ResizeObserver(update)
    observer.observe(scrollRef.current)
    observer.observe(innerRef.current)
    return () => observer.disconnect()
  }, [update])

  const setRefs = (node: HTMLDivElement | null) => {
    scrollRef.current = node
    if (typeof ref === "function") ref(node)
    else if (ref) ref.current = node
  }

  const page = (direction: 1 | -1) =>
    scrollRef.current?.scrollBy({
      top: direction * scrollRef.current.clientHeight * 0.8,
      behavior: reduceMotion ? "auto" : "smooth",
    })

  const bar = (edge: "top" | "bottom", visible: boolean) => (
    <button
      type="button"
      tabIndex={-1}
      aria-hidden
      onClick={() => page(edge === "top" ? -1 : 1)}
      className={cn(
        "absolute inset-x-0 z-10 flex h-6 items-center justify-center bg-background text-body-medium transition-opacity hover:text-primary",
        edge === "top" ? "top-0" : "bottom-0",
        !visible && "pointer-events-none opacity-0"
      )}
    >
      <ChevronUp
        className={cn("size-4", edge === "bottom" && "-scale-y-100")}
      />
    </button>
  )

  return (
    <div className={cn("relative flex min-h-0 flex-col", className)}>
      {bars && bar("top", canScrollUp)}
      <div
        ref={setRefs}
        onScroll={update}
        className={cn(
          // Keeps focused citations clear of the fades.
          "min-h-0 flex-1 scroll-py-12 overflow-y-auto",
          canScrollUp &&
            (bars
              ? "mask-t-from-[calc(100%-4rem)] mask-t-to-[calc(100%-1.5rem)]"
              : "mask-t-from-[calc(100%-1rem)]"),
          canScrollDown &&
            (bars
              ? "mask-b-from-[calc(100%-4rem)] mask-b-to-[calc(100%-1.5rem)]"
              : "mask-b-from-[calc(100%-1rem)]")
        )}
        {...props}
      >
        <div ref={innerRef}>{children}</div>
      </div>
      {bars && bar("bottom", canScrollDown)}
    </div>
  )
}

export default HistoryScrollBody
