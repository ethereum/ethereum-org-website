"use client"

import React from "react"
import { useTranslations } from "next-intl"

import IdAnchor from "@/components/IdAnchor"
import { Image } from "@/components/Image"
import { Grid } from "@/components/ui/grid"
import Link, { ExternalLinkIcon } from "@/components/ui/Link"
import { Skeleton } from "@/components/ui/skeleton"
import { Tag } from "@/components/ui/tag"

import type { Badge } from "../types"

interface CollectiblesPreviousYearsProps {
  badges: Badge[]
  isLoading?: boolean
}

const CollectiblesPreviousYears = ({
  badges,
  isLoading,
}: CollectiblesPreviousYearsProps) => {
  const t = useTranslations("page-collectibles")
  const currentYear = new Date().getFullYear().toString()
  const previousYears = badges.filter((badge) => badge.year !== currentYear)

  // Group badges by year
  const grouped = previousYears.reduce(
    (acc: Record<string, Badge[]>, badge: Badge) => {
      const year = badge.year
      if (!acc[year]) acc[year] = []
      acc[year].push(badge)
      return acc
    },
    {}
  )
  // Sort years descending
  const years = Object.keys(grouped).sort((a, b) => {
    return Number(b) - Number(a)
  })
  return (
    <section className="mx-auto mt-8 space-y-8 p-2">
      <h2 className="text-2xl xl:text-3xl">
        {t("page-collectibles-previous-years")}
      </h2>
      {isLoading ? (
        <Skeleton className="h-40 w-full rounded-base" />
      ) : years.length > 0 ? (
        years.map((year) => {
          const badgeCount = grouped[year].length
          // Sum collectorsCount for all badges in this year
          const collectorsCount = grouped[year].reduce(
            (sum: number, badge: Badge) => sum + (badge.collectors_count || 0),
            0
          )
          return (
            <div key={year} className="space-y-4 py-4 md:space-y-6">
              <div className="flex items-center gap-6 border-b py-4">
                <h3
                  id={year}
                  className="group relative scroll-mt-28 text-2xl md:text-3xl"
                >
                  <IdAnchor id={year} />
                  {year}
                </h3>
                <div className="flex gap-2">
                  <Tag>
                    {t("page-collectibles-previous-years-badge-count", {
                      count: badgeCount,
                    })}
                  </Tag>
                  <Tag>
                    {t("page-collectibles-previous-years-collectors-count", {
                      count: collectorsCount,
                    })}
                  </Tag>
                </div>
              </div>
              <Grid columns={10} size="small">
                {grouped[year].map((badge: Badge) => {
                  const sanitizedName = badge.name
                    .replace(/\s?ethereum.org\s?/i, " ") // Remove "ethereum.org" from label
                    .replace(new RegExp(` ?${year} ?`), " ") // Remove year (shown in section header)
                    .replace(/\s?\(\s?\)\s?/, " ") // Remove any empty parentheses
                    .replace(/\s+/, " ") // Trim sequential whitespace to single space
                    .trim() // Trim edge whitespace
                    .replace(/\s(on|-)$/, "") // Remove edge cases of trailing items after sanitizing
                  const label =
                    sanitizedName[0].toUpperCase() + sanitizedName.slice(1) // Force capitalize first character
                  return (
                    <Link
                      key={badge.id}
                      href={badge.link}
                      className="group flex flex-col items-center gap-3 rounded-xl p-2 text-center no-underline hover:underline"
                      hideArrow
                    >
                      <Image
                        width={80}
                        height={80}
                        sizes="80px"
                        src={badge.image}
                        alt={badge.name}
                        className="size-16 transition-transform group-hover:scale-105 md:size-20"
                      />
                      <div className="text-xs text-primary md:text-sm">
                        {label}
                        <ExternalLinkIcon />
                      </div>
                    </Link>
                  )
                })}
              </Grid>
            </div>
          )
        })
      ) : (
        <div className="text-lg font-bold">
          {t("page-collectibles-previous-years-no-badges")}
        </div>
      )}
    </section>
  )
}

export default CollectiblesPreviousYears
