"use client"

import type { ReactNode } from "react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import DoneToggle from "./DoneToggle"
import { NodeTag } from "./PartCard"

export type PartRowItem = {
  id: string
  number: number
  title: string
  does: ReactNode
  needsNode: boolean
  summary: ReactNode
  sections: { value: string; title: string; content: ReactNode }[]
}

// Triggers are built here, on the client: see Disclosure for why.
const PartList = ({ items }: { items: PartRowItem[] }) => (
  <Accordion
    type="multiple"
    className="divide-y overflow-hidden rounded-2xl border bg-background"
  >
    {items.map((item) => (
      <AccordionItem
        key={item.id}
        value={item.id}
        id={item.id}
        className="scroll-mt-36 transition-colors data-[state=closed]:hover:bg-background-highlight"
      >
        <AccordionTrigger
          headingLevel="h3"
          className="group items-start gap-4 px-4 pt-5 pb-3 hover:bg-transparent hover:text-body md:px-6 [&_[data-label=icon-container]>svg]:transition-colors hover:[&_[data-label=icon-container]>svg]:text-primary [&[data-state=open]]:bg-transparent [&[data-state=open]]:text-body"
        >
          <span
            aria-hidden
            className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-primary text-base font-bold text-primary transition-colors group-hover:bg-primary group-hover:text-background"
          >
            {item.number}
          </span>
          <span className="flex flex-1 flex-col items-start gap-2 pt-1">
            {item.needsNode && <NodeTag needsNode />}
            <span className="text-lg leading-snug font-black group-hover:text-primary lg:text-xl">
              {item.title}
            </span>
            <span className="text-base font-normal text-body-medium">
              {item.does}
            </span>
          </span>
        </AccordionTrigger>
        <div className="ps-17 pb-5 md:ps-19">
          <DoneToggle id={item.id} name={item.title} />
        </div>
        <AccordionContent className="flex flex-col gap-6 px-4 pt-1 pb-8 text-base md:ps-19 md:pe-8 md:pt-1 md:pb-8">
          {item.summary}
          <Tabs defaultValue={item.sections[0]?.value}>
            <TabsList className="max-w-none flex-wrap gap-x-5 gap-y-1 overflow-visible rounded-none border-b bg-transparent !p-0 shadow-none md:gap-x-6 md:border-x-0 md:border-t-0 md:shadow-none">
              {item.sections.map((section) => (
                <TabsTrigger
                  key={section.value}
                  value={section.value}
                  className="rounded-none px-0 pt-1 pb-3 text-base text-body-medium before:hidden after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full data-[state=active]:after:bg-primary"
                >
                  {section.title}
                </TabsTrigger>
              ))}
            </TabsList>
            {item.sections.map((section) => (
              <TabsContent
                key={section.value}
                value={section.value}
                className="mt-0 rounded-none border-0 p-0 pt-6"
              >
                {section.content}
              </TabsContent>
            ))}
          </Tabs>
        </AccordionContent>
      </AccordionItem>
    ))}
  </Accordion>
)

export default PartList
