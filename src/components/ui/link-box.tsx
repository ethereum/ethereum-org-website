"use client"

import { type BaseHTMLAttributes, type ComponentRef, forwardRef } from "react"
import { Slot } from "@radix-ui/react-slot"

import { BaseLink } from "@/components/ui/Link"

import { cn } from "@/lib/utils/cn"

type LinkBoxElement = ComponentRef<"div">

type LinkBoxProps = BaseHTMLAttributes<HTMLDivElement> & { asChild?: boolean }

const LinkBox = forwardRef<LinkBoxElement, LinkBoxProps>(
  ({ asChild, className, ...props }, ref) => {
    const Comp = asChild ? Slot : "div"
    return (
      <Comp ref={ref} className={cn("relative z-10", className)} {...props} />
    )
  }
)

LinkBox.displayName = "LinkBox"

type LinkOverlayElement = ComponentRef<typeof BaseLink>

type LinkOverlayProps = React.ComponentProps<typeof BaseLink> & {
  asChild?: boolean
}

const LinkOverlay = forwardRef<LinkOverlayElement, LinkOverlayProps>(
  ({ asChild, className, ...props }, ref) => {
    const Comp = asChild ? Slot : BaseLink

    return (
      <Comp
        ref={ref}
        className={cn(
          // Use !static to override the `relative` that BaseLink adds to external links
          // This ensures the ::before pseudo-element is positioned relative to the LinkBox parent
          "!static before:absolute before:top-0 before:left-0 before:z-0 before:block before:h-full before:w-full before:cursor-pointer before:content-['']",
          className
        )}
        {...props}
      />
    )
  }
)

LinkOverlay.displayName = "LinkOverlay"

export { LinkBox, LinkOverlay }
