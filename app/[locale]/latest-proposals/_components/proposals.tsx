import { Pin } from "lucide-react"
import type { ReactNode } from "react"

import type { LatestArticle } from "@/lib/types"

import { ChevronNext } from "@/components/Chevron"
import { Image } from "@/components/Image"
import { ImageWithFallback } from "@/components/Image/ImageWithFallback"
import LatestCard from "@/components/Latest/LatestCard"
import { ButtonLink } from "@/components/ui/buttons/Button"
import {
  Card,
  CardBanner,
  CardContent,
  CardHeader,
  CardParagraph,
  CardTitle,
} from "@/components/ui/card"
import { Grid } from "@/components/ui/grid"
import { BaseLink, LinkWithArrow } from "@/components/ui/Link"
import { SectionHeader } from "@/components/ui/section"
import { TagsInlineText } from "@/components/ui/tag"

import { cn } from "@/lib/utils/cn"
import { formatDate } from "@/lib/utils/date"
import { getArticleByline } from "@/lib/utils/latestByline"

import fallbackThumbnail from "@/public/images/eth-glyph-thumbnail.png"

type Props = { locale: string }

const Thumb = ({ src }: { src?: string }) => (
  <ImageWithFallback
    unoptimized
    src={src}
    alt=""
    fallback={<Image src={fallbackThumbnail} alt="" />}
  />
)

const Meta = ({
  article,
  locale,
  lead,
}: Props & { article: LatestArticle; lead?: string }) => (
  <TagsInlineText
    variant="light"
    className="uppercase"
    list={[
      lead,
      article.source,
      article.date
        ? formatDate(article.date, locale, { month: "short" })
        : undefined,
    ]}
  />
)

// The pin's only visual signal: a pushpin disc. The word survives for screen readers.
const PinMark = ({ className }: { className?: string }) => (
  <span
    className={cn(
      "grid size-9 shrink-0 place-items-center rounded-full bg-primary text-background",
      className
    )}
  >
    <Pin className="size-4 rotate-45 fill-current" aria-hidden />
    <span className="sr-only">Pinned</span>
  </span>
)

const RuleLabel = ({
  icon,
  children,
}: {
  icon?: ReactNode
  children?: ReactNode
}) => (
  <div className="flex items-center gap-3 text-sm font-bold text-body-medium uppercase">
    {icon}
    <span className="shrink-0">{children}</span>
    <span className="h-px flex-1 bg-border" />
  </div>
)

// Today's homepage card, unchanged.
export const ArticleCard = ({
  article,
  locale,
}: Props & { article: LatestArticle }) => (
  <LatestCard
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
        ]}
      />
    }
  />
)

export const CenteredHeader = ({ children }: { children: ReactNode }) => (
  <div className="mb-12 flex justify-center text-center">
    <SectionHeader className="mt-0 mb-0">{children}</SectionHeader>
  </div>
)

export const ViewMore = () => (
  <div className="mt-12 flex justify-center">
    <ButtonLink href="/latest/">View more</ButtonLink>
  </div>
)

/* ---------- 1. Front page: lead story + newest rail ---------- */

const LeadStory = ({ article, locale }: Props & { article: LatestArticle }) => (
  <Card
    href={article.href}
    variant="ghost"
    size="md"
    className="bg-primary-low-contrast"
  >
    <CardHeader className="relative">
      <CardBanner className="aspect-video h-auto" zoom>
        <Thumb src={article.image} />
      </CardBanner>
      <PinMark className="absolute start-2 -top-1" />
    </CardHeader>
    <CardContent>
      <CardTitle size="lg">{article.title}</CardTitle>
      {article.description && (
        <CardParagraph className="text-lg">{article.description}</CardParagraph>
      )}
      <Meta article={article} locale={locale} />
    </CardContent>
  </Card>
)

const RailList = ({
  articles,
  locale,
}: Props & { articles: LatestArticle[] }) => (
  <ol className="ms-0 list-none divide-y divide-border max-lg:[&>li:nth-child(n+4)]:hidden">
    {articles.map((article) => (
      <li key={article.href} className="mb-0">
        <BaseLink
          href={article.href}
          hideArrow
          className="flex gap-4 rounded-lg p-3 text-body no-underline duration-100 hover:bg-background-highlight hover:text-body"
        >
          <div className="aspect-4/3 w-24 shrink-0 overflow-hidden rounded-md bg-background-highlight *:size-full *:object-cover">
            <Thumb src={article.image} />
          </div>
          <div className="min-w-0 space-y-1">
            <Meta article={article} locale={locale} />
            <p className="line-clamp-3 leading-snug font-bold">
              {article.title}
            </p>
          </div>
        </BaseLink>
      </li>
    ))}
  </ol>
)

export const FrontPage = ({
  lead,
  rail,
  railLabel,
  locale,
  header,
}: Props & {
  lead: LatestArticle
  rail: LatestArticle[]
  railLabel?: string
  header?: ReactNode
}) => (
  <div className="space-y-8">
    {header}
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">
        <LeadStory article={lead} locale={locale} />
      </div>
      <div className="space-y-2 lg:col-span-5 lg:pt-4">
        {railLabel && <RuleLabel>{railLabel}</RuleLabel>}
        <RailList articles={rail} locale={locale} />
      </div>
    </div>
  </div>
)

export const FrontPageHeader = ({ title }: { title: string }) => (
  <div className="flex flex-wrap items-end justify-between gap-4">
    <SectionHeader className="mt-0 mb-0">{title}</SectionHeader>
    <LinkWithArrow href="/latest/">All updates</LinkWithArrow>
  </div>
)

/* ---------- 2. Pinned shelf: two tiers, same component on both pages ---------- */

export const PinnedShelf = ({
  pins,
  locale,
}: Props & { pins: LatestArticle[] }) => (
  <div className="relative rounded-3xl bg-primary-low-contrast p-2 md:p-4">
    <PinMark className="absolute start-8 -top-4 z-10" />
    <Grid balanced={2}>
      {pins.map((article) => (
        <ArticleCard key={article.href} article={article} locale={locale} />
      ))}
    </Grid>
  </div>
)

export const NewestTier = ({
  label,
  articles,
  locale,
}: Props & { label: string; articles: LatestArticle[] }) => (
  <div className="space-y-6">
    <RuleLabel>{label}</RuleLabel>
    <Grid columns={3}>
      {articles.map((article) => (
        <ArticleCard key={article.href} article={article} locale={locale} />
      ))}
    </Grid>
  </div>
)

/* ---------- 3. Notice bar: pin as a time-boxed announcement ---------- */

export const NoticeBar = ({
  article,
  locale,
}: Props & { article: LatestArticle }) => (
  <Card
    href={article.href}
    variant="base"
    size="md"
    className="bg-primary-low-contrast"
  >
    <CardContent spacing="none" className="flex items-center gap-4">
      <PinMark />
      <div className="min-w-0 flex-1 space-y-1">
        <Meta article={article} locale={locale} />
        <p className="text-lg leading-snug font-bold text-body">
          {article.title}
        </p>
      </div>
      <ChevronNext className="size-6 shrink-0 text-body-medium transition-transform duration-100 group-hover/link:translate-x-1 group-hover/link:text-primary" />
    </CardContent>
  </Card>
)
