import { pick } from "lodash"
import { notFound } from "next/navigation"
import { getMessages, getTranslations } from "next-intl/server"

import type { SlugPageParams } from "@/lib/types"

import I18nProvider from "@/components/I18nProvider"
import mdComponents from "@/components/MdComponents"
import VideoWatch from "@/components/Videos/VideoWatch"

import { dateToString } from "@/lib/utils/date"
import { getLayoutFromSlug } from "@/lib/utils/layout"
import { checkPathValidity, getPostSlugs } from "@/lib/utils/md"
import { getRequiredNamespacesForPage } from "@/lib/utils/translations"

import { topics } from "@/data/topics"

import SlugJsonLD from "./page-jsonld"

import { componentsMapping, layoutMapping, TopicLayout } from "@/layouts"
import { getPageData } from "@/lib/md/data"
import { getMdMetadata } from "@/lib/md/metadata"

let cachedValidPaths: SlugPageParams[] | undefined

// In production the files can't change, so walk the content tree once per
// process. An empty list may be a failed read, so it is not kept.
const getValidPaths = async () => {
  if (cachedValidPaths) return cachedValidPaths
  const validPaths = (await generateStaticParams()) as SlugPageParams[]
  if (process.env.NODE_ENV === "production" && validPaths.length) {
    cachedValidPaths = validPaths
  }
  return validPaths
}

export default async function Page(props: { params: Promise<SlugPageParams> }) {
  const params = await props.params
  const { locale, slug: slugArray } = params

  // Check if this specific path is in our valid paths
  const validPaths = await getValidPaths()
  const isValidPath = checkPathValidity(validPaths, params)

  if (!isValidPath) notFound()

  const slug = slugArray.join("/")

  const {
    content,
    frontmatter,
    tocItems,
    lastEditLocaleTimestamp,
    isTranslated,
    contributors,
    timeToRead,
  } = await getPageData({
    locale,
    slug,
    baseComponents: { ...mdComponents, VideoWatch },
    componentsMapping,
  })

  // Determine the actual layout after we have the frontmatter
  const layout = frontmatter.template || getLayoutFromSlug(slug)
  const topicConfig = topics[layout]

  // If the page has a published date, format it
  if ("published" in frontmatter) {
    frontmatter.published = dateToString(frontmatter.published)
  }

  // Get i18n messages
  const allMessages = await getMessages({ locale })
  const requiredNamespaces = getRequiredNamespacesForPage(slug, layout)
  const messages = pick(allMessages, requiredNamespaces)

  if (topicConfig) {
    return (
      <>
        <SlugJsonLD
          locale={locale}
          slug={slug}
          frontmatter={frontmatter}
          contributors={contributors}
          layout={layout}
        />
        <I18nProvider locale={locale} messages={messages}>
          <TopicLayout
            slug={slug}
            frontmatter={frontmatter}
            tocItems={tocItems}
            lastEditLocaleTimestamp={lastEditLocaleTimestamp}
            contentNotTranslated={!isTranslated}
            contributors={contributors}
            config={topicConfig}
          >
            {content}
          </TopicLayout>
        </I18nProvider>
      </>
    )
  }

  const Layout = layoutMapping[layout]

  return (
    <>
      <SlugJsonLD
        locale={locale}
        slug={slug}
        frontmatter={frontmatter}
        contributors={contributors}
        layout={layout}
      />
      <I18nProvider locale={locale} messages={messages}>
        <Layout
          slug={slug}
          frontmatter={frontmatter}
          tocItems={tocItems}
          lastEditLocaleTimestamp={lastEditLocaleTimestamp}
          contentNotTranslated={!isTranslated}
          contributors={contributors}
          timeToRead={Math.round(timeToRead.minutes)}
        >
          {content}
        </Layout>
      </I18nProvider>
    </>
  )
}

export async function generateStaticParams() {
  try {
    const slugs = await getPostSlugs("/")

    return slugs.map((slug) => ({
      slug: slug.split("/").slice(1),
    }))
  } catch (error) {
    // public/content isn't in the Netlify function bundle.
    console.warn(
      `generateStaticParams: no markdown slugs (${error instanceof Error ? error.message : error})`
    )
    return []
  }
}

export async function generateMetadata(props: {
  params: Promise<SlugPageParams>
}) {
  const params = await props.params
  const { locale, slug } = params

  try {
    return await getMdMetadata({
      locale,
      slug,
    })
  } catch (error) {
    const t = await getTranslations("common")

    // Return basic metadata for invalid paths
    return {
      title: t("page-not-found"),
      description: t("page-not-found-description"),
    }
  }
}
