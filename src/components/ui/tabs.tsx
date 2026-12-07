"use client"

import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"

import { cn } from "@/lib/utils/cn"

const hashTarget = () => {
  try {
    const id = decodeURIComponent(window.location.hash.slice(1))
    return id ? document.getElementById(id) : null
  } catch {
    return null
  }
}

/** Keeps the tab list in view when the target fits below it, else scrolls to the target */
const scrollToTarget = (root: HTMLElement, target: HTMLElement) => {
  const margin = parseFloat(getComputedStyle(root).scrollMarginTop) || 0
  const fits =
    target.getBoundingClientRect().bottom - root.getBoundingClientRect().top <=
    window.innerHeight - margin
  ;(fits ? root : target).scrollIntoView({ block: "start" })
}

// Inactive panels are display:none, so the browser can't scroll to a hash
// target inside one; open its tab first.
const Tabs = ({
  value: valueProp,
  defaultValue,
  onValueChange,
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root>) => {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const pending = React.useRef<HTMLElement | null>(null)
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue)
  const value = valueProp ?? uncontrolled

  const setValue = React.useCallback(
    (next: string) => {
      if (valueProp === undefined) setUncontrolled(next)
      onValueChange?.(next)
    },
    [valueProp, onValueChange]
  )

  React.useEffect(() => {
    const root = rootRef.current
    if (root && pending.current) scrollToTarget(root, pending.current)
    pending.current = null
  }, [value])

  // Latest setter via ref so the hash listener mounts once; re-running it on
  // value changes would snap a controlled Tabs back to the hashed tab.
  const setValueRef = React.useRef(setValue)
  React.useEffect(() => {
    setValueRef.current = setValue
  }, [setValue])

  React.useEffect(() => {
    const reveal = () => {
      const root = rootRef.current
      const target = hashTarget()
      if (!root || !target) return
      const panel = target.closest<HTMLElement>('[role="tabpanel"]')
      if (!panel || panel.closest('[data-slot="tabs"]') !== root) return
      const panelValue = panel.dataset.value
      if (panel.dataset.state === "inactive" && panelValue) {
        pending.current = target
        setValueRef.current(panelValue)
      } else scrollToTarget(root, target)
    }
    reveal()
    window.addEventListener("hashchange", reveal)
    return () => window.removeEventListener("hashchange", reveal)
  }, [])

  return (
    <TabsPrimitive.Root
      ref={rootRef}
      data-slot="tabs"
      value={value}
      onValueChange={setValue}
      className={cn("scroll-mt-32", className)}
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
