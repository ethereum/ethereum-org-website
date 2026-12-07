import { Pin } from "lucide-react"
import { getLocale, getTranslations } from "next-intl/server"

import type { LatestArticle } from "@/lib/types"

import { ChevronNext } from "@/components/Chevron"
import LatestCard from "@/components/Latest/LatestCard"
import { ButtonLink } from "@/components/ui/buttons/Button"
import { Card, CardContent } from "@/components/ui/card"
import { Grid } from "@/components/ui/grid"
import { Section, SectionHeader } from "@/components/ui/section"
import { TagsInlineText } from "@/components/ui/tag"

import { formatDate } from "@/lib/utils/date"
import { getLatestArticles } from "@/lib/utils/latest"
import { getArticleByline } from "@/lib/utils/latestByline"

type LatestUpdatesProps = {
  className?: string
  eventCategory?: string
}

type PinnedBarProps = {
  article: LatestArticle
  label: string
  locale: string
  eventCategory: string
}

const PinnedBar = ({
  article,
  label,
  locale,
  eventCategory,
}: PinnedBarProps) => (
  <Card
    href={article.href}
    variant="pin"
    size="md"
    customEventOptions={{
      eventCategory,
      eventAction: "click",
      eventName: `pinned / ${article.title}`,
    }}
  >
    <CardContent spacing="none" className="flex items-center gap-4">
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-background">
        <Pin className="size-4 rotate-45 fill-current" aria-hidden />
        <span className="sr-only">{label}</span>
      </span>
      <div className="min-w-0 flex-1 space-y-1">
        <TagsInlineText
          variant="light"
          className="uppercase"
          list={[
            article.source,
            article.date
              ? formatDate(article.date, locale, { month: "short" })
              : undefined,
          ]}
        />
        <p className="text-lg leading-snug font-bold text-body">
          {article.title}
        </p>
      </div>
      <ChevronNext className="size-6 shrink-0 text-body-medium transition-transform duration-100 group-hover/link:translate-x-1 group-hover/link:text-primary" />
    </CardContent>
  </Card>
)

// Homepage preview of the /latest stream: the three most recent merged
// articles — capped to one per source so a single high-frequency feed (e.g. ETH
// Daily) can't fill every slot — rendered with the same card as the /latest
// grid, plus a CTA to the full page. Active pins (highlights with `until`) sit
// above the grid.
const HOMEPAGE_LATEST_COUNT = 3

const LatestUpdates = async ({
  className,
  eventCategory = "Homepage",
}: LatestUpdatesProps) => {
  const locale = await getLocale()
  const t = await getTranslations("page-index")
  const tLatest = await getTranslations("page-latest")

  const { articles, pins } = await getLatestArticles(locale)

  // Collapse the newest-first stream to one article per source, then take the
  // top N. `getLatestArticles` caps each source at LATEST_MAX_PER_SOURCE for the
  // full /latest grid, but the homepage preview only wants a single most-recent
  // item per source.
  const seenSources = new Set<string>()
  const items = articles
    .filter((article) => {
      if (seenSources.has(article.source)) return false
      seenSources.add(article.source)
      return true
    })
    .slice(0, HOMEPAGE_LATEST_COUNT)

  // Nothing to show (e.g. no builder posts and RSS cache empty) — drop the
  // section rather than render an empty heading.
  if (items.length === 0 && pins.length === 0) return null

  return (
    <Section className={className}>
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-12 flex flex-col items-center gap-4 text-center">
          <SectionHeader className="mt-0 mb-0">
            {t("page-index-latest-updates-title")}
          </SectionHeader>
        </div>

        {pins.length > 0 && (
          <div role="status" className="mb-8 flex flex-col gap-3">
            {pins.map((article) => (
              <PinnedBar
                key={article.href}
                article={article}
                label={t("page-index-latest-updates-pinned")}
                locale={locale}
                eventCategory={eventCategory}
              />
            ))}
          </div>
        )}

        <Grid columns={3}>
          {items.map((article) => (
            <LatestCard
              key={article.href}
              href={article.href}
              title={article.title}
              image={article.image}
              byline={getArticleByline(article)}
              description={article.description}
              tags={article.tags}
              meta={
                <TagsInlineText
                  variant="light"
                  className="uppercase"
                  list={[
                    article.date
                      ? formatDate(article.date, locale, { month: "short" })
                      : undefined,
                    article.timeToRead
                      ? tLatest("page-latest-minute-read", {
                          minutes: article.timeToRead,
                        })
                      : undefined,
                  ]}
                />
              }
              customEventOptions={{
                eventCategory,
                eventAction: "click",
                eventName: article.title,
              }}
            />
          ))}
        </Grid>

        <div className="mt-12 flex justify-center">
          <ButtonLink
            href="/latest/"
            customEventOptions={{
              eventCategory,
              eventAction: "click",
              eventName: "latest updates / view more",
            }}
          >
            {t("page-index-latest-updates-cta")}
          </ButtonLink>
        </div>
      </div>
    </Section>
  )
}

export default LatestUpdates
