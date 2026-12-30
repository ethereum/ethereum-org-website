import { Play } from "lucide-react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getTranslations } from "next-intl/server"

import type { VideoData } from "@/lib/types"

import Breadcrumbs from "@/components/Breadcrumbs"
import ContentFeedback from "@/components/ContentFeedback"
import { Image } from "@/components/Image"
import MainArticle from "@/components/MainArticle"
import { htmlElements } from "@/components/MdComponents"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { BaseLink } from "@/components/ui/Link"
import YouTube from "@/components/YouTube"

import { formatDate } from "@/lib/utils/date"
import { getMetadata } from "@/lib/utils/metadata"
import { slugify } from "@/lib/utils/url"
import { getVideoData, getVideoSlugs } from "@/lib/utils/videos"

import VideoPageJsonLD from "./page-jsonld"

import { renderSimpleMarkdown } from "@/lib/md/renderSimple"

const VideoLandingPage = async (props: {
  params: Promise<{ locale: string; slug: string }>
}) => {
  const { locale, slug } = await props.params

  const t = await getTranslations("page-videos")

  let data: VideoData | undefined
  try {
    data = await getVideoData(slug, locale)
  } catch {
    notFound()
  }

  const { frontmatter } = data
  const transcriptMdx = data.content.trim() || null

  return (
    <>
      <VideoPageJsonLD locale={locale} slug={slug} frontmatter={frontmatter} />

      <main className="max-w-4xl p-page pt-hero lg:pt-hero-2x">
        <MainArticle className="flow">
          <Breadcrumbs
            slug={`/videos/${slug}`}
            label={frontmatter.breadcrumb || slug.replaceAll("-", " ")}
          />

          {frontmatter.youtubeId ? (
            <div className="sticky top-24 z-10 md:static">
              <YouTube
                id={frontmatter.youtubeId}
                title={frontmatter.title}
                className="max-w-full"
              />
            </div>
          ) : (
            frontmatter.tweetId && (
              // A link, not an embed: X must not be contacted before a click
              <BaseLink
                href={`https://x.com/i/status/${frontmatter.tweetId}`}
                hideArrow
                className="group flex aspect-video items-end justify-center overflow-hidden rounded-xl bg-background-highlight pb-4 no-underline md:pb-8"
              >
                {frontmatter.customThumbnailUrl && (
                  <Image
                    src={frontmatter.customThumbnailUrl}
                    alt=""
                    fill
                    priority
                    sizes="(max-width: 896px) 100vw, 896px"
                    className="object-cover"
                  />
                )}
                <span className="relative flex items-center gap-2 rounded-full bg-primary-action px-6 py-3 font-bold text-white transition-colors group-hover:bg-primary-action-hover">
                  <Play className="size-5 fill-current" aria-hidden />
                  {t("page-videos-watch-on-x")}
                </span>
              </BaseLink>
            )
          )}

          <h1 className="mt-space text-h4">{frontmatter.title}</h1>

          <p className="text-lg text-body-medium">{frontmatter.description}</p>

          <p className="text-body-medium">
            {t("page-videos-date-published")}:{" "}
            {formatDate(frontmatter.uploadDate, locale, { timeZone: "UTC" })}
          </p>

          {transcriptMdx && (
            <Accordion type="single" collapsible>
              <AccordionItem value="transcript">
                <AccordionTrigger
                  className="py-4 text-h5 font-black"
                  headingLevel="h2"
                  headingId={slugify(t("page-videos-view-transcript"), {
                    unicode: true,
                  })}
                >
                  {t("page-videos-view-transcript")}
                </AccordionTrigger>
                <AccordionContent className="flow text-base in-data-[state=closed]:invisible in-data-[state=closed]:h-0">
                  {await renderSimpleMarkdown(transcriptMdx, {
                    h1: htmlElements.h2,
                  })}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          )}
        </MainArticle>

        {/* End-of-page actions */}
        <ContentFeedback />
      </main>
    </>
  )
}

export async function generateStaticParams() {
  const slugs = await getVideoSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata(props: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await props.params

  let data
  try {
    data = await getVideoData(slug, locale)
  } catch {
    const t = await getTranslations("common")
    return {
      title: t("page-not-found"),
      description: t("page-not-found-description"),
    }
  }

  return await getMetadata({
    locale,
    slug: ["videos", slug],
    title: `${data.frontmatter.title} | ethereum.org`,
    description: data.frontmatter.description,
  })
}

export default VideoLandingPage
