import { useLocale, useTranslations } from "next-intl"
import type { ReactNode } from "react"

import type { LatestArticle } from "@/lib/types"

import { Image } from "@/components/Image"
import { ImageWithFallback } from "@/components/Image/ImageWithFallback"
import {
  Card,
  CardBanner,
  CardContent,
  CardHeader,
  CardParagraph,
  type CardProps,
  CardTitle,
} from "@/components/ui/card"
import { Tag, TagsInlineText } from "@/components/ui/tag"

import { formatDate } from "@/lib/utils/date"
import { getArticleByline } from "@/lib/utils/latestByline"

import fallbackThumbnail from "@/public/images/eth-glyph-thumbnail.png"

type LatestCardProps = {
  href: string
  title: string
  /** Banner image; falls back to a generic thumbnail when missing or broken. */
  image?: string
  /** Italic byline — author for builder posts, source name for RSS/highlights. */
  byline?: string
  description?: string
  /** Display-only category/topic pills. */
  tags?: string[]
  /** Rendered footer line (e.g. date · read time), typically a TagsInlineText. */
  meta?: ReactNode
  customEventOptions?: CardProps["customEventOptions"]
}

/**
 * The shared card for /latest and the homepage "Latest updates" widget — used
 * for editorial highlights, the article grid, and the homepage preview. The
 * whole card is the link (internal or external, via `BaseLink`), so on-card
 * tags are display-only; filtering lives in the chip row.
 */
const LatestCard = ({
  href,
  title,
  image,
  byline,
  description,
  tags,
  meta,
  customEventOptions,
}: LatestCardProps) => (
  <Card
    href={href}
    variant="ghost"
    size="md"
    customEventOptions={customEventOptions}
  >
    <CardHeader>
      <CardBanner className="aspect-video h-auto" zoom>
        <ImageWithFallback
          unoptimized
          src={image}
          fallback={<Image src={fallbackThumbnail} alt="" />}
        />
      </CardBanner>
    </CardHeader>
    <CardContent>
      <CardTitle>{title}</CardTitle>

      {byline && (
        <CardParagraph variant="subtitle" size="sm">
          {byline}
        </CardParagraph>
      )}

      {description && (
        <CardParagraph size="sm" className="line-clamp-3">
          {description}
        </CardParagraph>
      )}

      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Tag key={tag} variant="subtle" status="tag">
              {tag}
            </Tag>
          ))}
        </div>
      )}

      {meta}
    </CardContent>
  </Card>
)

/** `LatestCard` filled from a merged-stream article. */
export const ArticleCard = ({
  article,
  eventCategory,
}: {
  article: LatestArticle
  eventCategory: string
}) => {
  const t = useTranslations("page-latest")
  const locale = useLocale()

  return (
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
            article.timeToRead
              ? t("page-latest-minute-read", { minutes: article.timeToRead })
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
  )
}

export default LatestCard
