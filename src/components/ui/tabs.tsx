"use client"

import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"

import { cn } from "@/lib/utils/cn"

// Inactive panels are display:none, so a URL hash inside one can't scroll;
// open its tab, then scroll once it renders.
const Tabs = ({
  defaultValue,
  onValueChange,
  ...props
}: React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root>) => {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const pending = React.useRef<HTMLElement | null>(null)
  const [value, setValue] = React.useState(defaultValue)

  React.useEffect(() => {
    pending.current?.scrollIntoView()
    pending.current = null
  }, [value])

  React.useEffect(() => {
    const reveal = () => {
      let target: HTMLElement | null = null
      try {
        target = document.getElementById(
          decodeURIComponent(window.location.hash.slice(1))
        )
      } catch {
        return
      }
      const panel = target?.closest<HTMLElement>(
        '[role="tabpanel"][data-state="inactive"]'
      )
      if (!target || !panel?.dataset.value) return
      if (!rootRef.current?.contains(panel)) return
      pending.current = target
      setValue(panel.dataset.value)
    }
    reveal()
    window.addEventListener("hashchange", reveal)
    return () => window.removeEventListener("hashchange", reveal)
  }, [])

  return (
    <TabsPrimitive.Root
      ref={rootRef}
      value={value}
      onValueChange={(next) => {
        setValue(next)
        onValueChange?.(next)
      }}
      {...props}
    />
  )
}

const TabsList = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "flex w-full max-w-fit gap-1 overflow-x-auto rounded-base bg-background !p-0.5 shadow md:border md:shadow-lg lg:w-auto",
      className
    )}
    {...props}
  />
))
TabsList.displayName = TabsPrimitive.List.displayName

const TabsTrigger = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "relative isolate inline-flex shrink-0 items-center justify-center gap-2.5",
      "rounded-[14px] px-4 py-2 text-sm text-nowrap transition-colors [&_svg]:shrink-0 [&_svg]:text-sm",
      "before:absolute before:inset-0 before:-z-10 before:rounded-[14px]",
      "hover:text-primary data-[state=active]:!text-primary data-[state=active]:before:bg-primary-low-contrast",
      "ring-offset-background focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-2 focus-visible:outline-primary-hover disabled:pointer-events-none disabled:opacity-50",
      className
    )}
    {...props}
  />
))
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName

const TabsContent = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, forceMount = true, ...props }, ref) => (
  // forceMount ships every panel in server HTML; Radix then skips `hidden`, so
  // inactive panels need display:none to leave layout, tab order and a11y tree.
  <TabsPrimitive.Content
    ref={ref}
    forceMount={forceMount}
    data-value={props.value}
    className={cn(
      "mt-4 rounded-lg border p-6 ring-offset-background focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-1 focus-visible:outline-primary-hover",
      "data-[state=inactive]:hidden",
      className
    )}
    {...props}
  />
))
TabsContent.displayName = TabsPrimitive.Content.displayName

export { Tabs, TabsContent, TabsList, TabsTrigger }
