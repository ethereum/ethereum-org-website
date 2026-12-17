"use client"

import { type ReactNode, useEffect, useId, useRef, useState } from "react"
import { ChevronDown } from "lucide-react"

import { Button } from "@/components/ui/buttons/Button"

import { cn } from "@/lib/utils/cn"

type CollapsibleListProps = {
  header?: ReactNode
  children: ReactNode
  total: number
  visible?: number
  className?: string
}

const CollapsibleList = ({
  header,
  children,
  total,
  visible = 5,
  className,
}: CollapsibleListProps) => {
  const id = useId()
  const cardRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const [open, setOpen] = useState(false)
  const [heights, setHeights] = useState<{
    peek: number
    fade: number
    full: number
  }>()

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const measure = () => {
      const rows = Array.from(list.children) as HTMLElement[]
      const next = rows[visible]
      if (!next) return
      // The next row shows in full but fades out entirely, so the cut-off
      // reads as "more below".
      setHeights({
        peek: next.offsetTop + next.offsetHeight,
        fade: next.offsetHeight + 16,
        full: list.scrollHeight,
      })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(list)
    return () => observer.disconnect()
  }, [visible])

  useEffect(() => {
    const rows = Array.from(listRef.current?.children ?? [])
    rows.forEach((row, i) =>
      row.toggleAttribute("inert", !open && i >= visible)
    )
  }, [open, visible])

  const toggle = () => {
    if (open) {
      const top = cardRef.current?.getBoundingClientRect().top ?? 0
      if (top < 0) cardRef.current?.scrollIntoView({ block: "start" })
    }
    setOpen(!open)
  }

  return (
    <div className={className}>
      <div
        ref={cardRef}
        style={
          open
            ? undefined
            : {
                maskImage: `linear-gradient(to bottom, black calc(100% - ${heights?.fade ?? 96}px), transparent)`,
              }
        }
        className="scroll-mt-24 overflow-hidden rounded-2xl border"
      >
        {header}
        <ul
          ref={listRef}
          id={id}
          style={{
            maxHeight: open ? heights?.full : (heights?.peek ?? "22rem"),
          }}
          className="relative ms-0 mb-0 list-none divide-y overflow-hidden p-0 transition-[max-height] duration-300 ease-out motion-reduce:transition-none"
        >
          {children}
        </ul>
      </div>
      <div className="mt-6 flex justify-center">
        <Button
          variant="outline"
          aria-expanded={open}
          aria-controls={id}
          onClick={toggle}
        >
          {open ? "Show fewer" : `Show all ${total}`}
          <ChevronDown
            className={cn("transition-transform", open && "rotate-180")}
            aria-hidden
          />
        </Button>
      </div>
    </div>
  )
}

export default CollapsibleList
