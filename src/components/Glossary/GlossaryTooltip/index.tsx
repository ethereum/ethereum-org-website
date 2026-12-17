"use client"

import React, { ReactNode } from "react"
import { useTranslations } from "next-intl"

import Tooltip, { type TooltipProps } from "@/components/Tooltip"
import Translation from "@/components/Translation"
import InlineLink from "@/components/ui/Link"

import { trackCustomEvent } from "@/lib/utils/matomo"
import { cleanPath } from "@/lib/utils/url"

import { usePathname } from "@/i18n/navigation"

type GlossaryTooltipProps = Omit<TooltipProps, "content"> & {
  children: ReactNode
  termKey: string
}

const GlossaryTooltip = ({
  children,
  termKey,
  ...props
}: GlossaryTooltipProps) => {
  const pathname = usePathname()
  const t = useTranslations("glossary-tooltip")

  // A term without tooltip copy links to its glossary entry instead of showing raw keys
  if (!t.has(`${termKey}-term`) || !t.has(`${termKey}-definition`))
    return <InlineLink href={`/glossary/#${termKey}`}>{children}</InlineLink>

  return (
    <span className="inline-block">
      <Tooltip
        {...props}
        content={
          <div className="flex flex-col items-stretch gap-2 text-start">
            <h6>
              <Translation
                id={termKey + "-term"}
                ns="glossary-tooltip"
                // Override the default `a` tag transformation to avoid circular
                // dependency issues
                transform={{ a: InlineLink }}
              />
            </h6>
            {/**
             * `as="span"` prevents hydration warnings for strings that contain
             * elements that cannot be nested inside `p` tags, like `ul` tags
             * (found in some Glossary definition).
             * TODO: Develop a better solution to handle this case.
             */}
            <span>
              <Translation
                id={termKey + "-definition"}
                ns="glossary-tooltip"
                // Override the default `a` tag transformation to avoid circular
                // dependency issues
                transform={{ a: InlineLink }}
              />
            </span>
          </div>
        }
        onBeforeOpen={() => {
          trackCustomEvent({
            eventCategory: "Glossary Tooltip",
            eventAction: cleanPath(pathname),
            eventName: termKey,
          })
        }}
      >
        <u className="cursor-help decoration-dotted underline-offset-3 hover:text-primary-hover hover:decoration-primary-hover">
          {children}
        </u>
      </Tooltip>
    </span>
  )
}

export default GlossaryTooltip
