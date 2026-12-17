"use client"

import type { ReactNode } from "react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

import { cn } from "@/lib/utils/cn"

// AccordionTrigger's heading goes through Radix Slot 1.2.3, which renders
// nothing when handed a not-yet-resolved RSC element. On a page this large
// the payload streams in chunks, so triggers must be created on the client.
export type DisclosureItem = {
  value: string
  title: string
  content: ReactNode
}

const Disclosure = ({
  items,
  className,
  triggerClassName,
  contentClassName,
  headingLevel = "h4",
}: {
  items: DisclosureItem[]
  headingLevel?: "h3" | "h4"
  className?: string
  triggerClassName?: string
  contentClassName?: string
}) => (
  <Accordion type="multiple" className={className}>
    {items.map((item, i) => (
      <AccordionItem
        key={item.value}
        value={item.value}
        className={i < items.length - 1 ? "border-b" : undefined}
      >
        <AccordionTrigger
          headingLevel={headingLevel}
          className={triggerClassName}
        >
          {item.title}
        </AccordionTrigger>
        <AccordionContent className={cn("text-base", contentClassName)}>
          {item.content}
        </AccordionContent>
      </AccordionItem>
    ))}
  </Accordion>
)

export default Disclosure
