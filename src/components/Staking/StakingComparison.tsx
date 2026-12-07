"use client"
import { Cloud, Cpu, Droplets } from "lucide-react"
import { useTranslations } from "next-intl"
import type { JSX } from "react"

import type { MatomoEventOptions, StakingPage } from "@/lib/types"

import { cn } from "@/lib/utils/cn"

import { stakingComparisons, stakingComparisonTargets } from "@/data/staking"

import { ButtonLink } from "../ui/buttons/Button"

const GLYPHS: Record<
  StakingPage,
  { glyphBgClassName: string; glyph: JSX.Element }
> = {
  solo: {
    glyphBgClassName: "bg-staking-gold/20",
    glyph: <Cpu className="size-12 shrink-0 text-staking-gold" />,
  },
  saas: {
    glyphBgClassName: "bg-staking-green/20",
    glyph: <Cloud className="size-12 shrink-0 text-staking-green" />,
  },
  pools: {
    glyphBgClassName: "bg-staking-blue/20",
    glyph: <Droplets className="size-12 shrink-0 text-staking-blue" />,
  },
}

export type StakingComparisonProps = {
  page: StakingPage
  className?: string
}

const StakingComparison = ({ page, className }: StakingComparisonProps) => {
  const t = useTranslations("page-staking")

  const selectedData = stakingComparisons[page].map(({ page, content }) => {
    const { eventName, ...target } = stakingComparisonTargets[page]
    return {
      ...target,
      ...GLYPHS[page],
      content,
      matomo: {
        eventCategory: "StakingComparison",
        eventAction: "Clicked",
        eventName,
      } satisfies MatomoEventOptions,
    }
  })

  return (
    <div
      className={cn(
        "mt-16 flex flex-col gap-10 rounded-base bg-background-highlight p-6 md:p-8",
        className
      )}
    >
      {/* The section heading lives in the markdown page, not here */}
      {selectedData.map(
        (
          { title, linkText, href, glyphBgClassName, content, glyph, matomo },
          idx
        ) => (
          <div className="flex flex-col gap-4" key={idx}>
            <div className="flex items-center gap-4">
              <div
                className={cn(
                  "flex size-20 shrink-0 items-center justify-center rounded-full",
                  glyphBgClassName
                )}
              >
                {glyph}
              </div>
              <h3>{t(title)}</h3>
            </div>
            <p>{t(content)}</p>
            <ButtonLink
              href={href}
              className="w-fit"
              customEventOptions={matomo}
            >
              {t(linkText)}
            </ButtonLink>
          </div>
        )
      )}
    </div>
  )
}

export default StakingComparison
