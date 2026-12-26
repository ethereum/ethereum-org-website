import { Suspense } from "react"
import { pick } from "lodash"
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server"

import type { PageParams } from "@/lib/types"

import {
  CourseCard,
  courseGrid,
  UpcomingCourseCard,
} from "@/components/Courses/course-card"
import { HubNextUp } from "@/components/Courses/hub-hero-actions"
import InstallAppNotice from "@/components/Courses/install-app-notice"
import NoProfileAlert from "@/components/Courses/no-profile-alert"
import ProfileLink from "@/components/Courses/profile-link"
import ProgressOutdated from "@/components/Courses/progress-outdated"
import {
  ProgressChips,
  ProgressNote,
} from "@/components/Courses/progress-stats"
import StickyBar from "@/components/Courses/sticky-bar"
import { courseThemeStyle } from "@/components/Courses/theme"
import TrackNav from "@/components/Courses/track-nav"
import PageHero from "@/components/Hero/PageHero"
import I18nProvider from "@/components/I18nProvider"
import MainArticle from "@/components/MainArticle"
import { Section } from "@/components/ui/section"

import { getMetadata } from "@/lib/utils/metadata"
import { getRequiredNamespacesForPage } from "@/lib/utils/translations"

import { COURSES_INDEXABLE, COURSES_OG_IMAGE, TRACKS } from "@/data/courses"

import CoursesPageJsonLD from "./page-jsonld"

import { toCatalog } from "@/lib/courses/catalog"
import { pickCourseMessages } from "@/lib/courses/messages"

const Page = async (props: { params: Promise<PageParams> }) => {
  const { locale } = await props.params
  setRequestLocale(locale)

  const t = await getTranslations("page-courses")
  const tCommon = await getTranslations("common")

  const allMessages = await getMessages({ locale })
  const messages = pickCourseMessages(
    pick(allMessages, getRequiredNamespacesForPage("/courses")),
    { page: "hub" }
  )
  const shown = TRACKS.filter(
    ({ courses, upcoming = [] }) => courses.length + upcoming.length
  )
  // Client components get ids and looks only, not lesson content
  const catalog = toCatalog(shown)

  return (
    <>
      <CoursesPageJsonLD locale={locale} />

      {/* One provider: the banner, hero buttons and main all render client strings */}
      <I18nProvider locale={locale} messages={messages}>
        {/* Top-of-page banner, above the hero */}
        <InstallAppNotice />

        <PageHero
          heroComponent={<HubNextUp tracks={catalog} />}
          breadcrumbs={{ slug: "courses" }}
          title={
            <>
              {t("page-courses-hero-title")}{" "}
              <sup className="static align-super text-base font-bold text-primary uppercase lg:text-xl">
                {tCommon("docsearch-ask-beta")}
              </sup>
            </>
          }
          description={t("page-courses-hero-description")}
        />

        <main className="px-page pt-8 pb-page">
          <MainArticle className="flow">
            {/* Full bleed so cards pass out of sight beneath it; below md
                one end-aligned row */}
            <StickyBar className="-mx-page justify-end gap-2 px-page md:justify-between md:gap-8">
              <TrackNav className="md:flex-1" shown={catalog} />
              <div className="flex shrink-0 items-center gap-2">
                <ProgressChips className="max-sm:*:data-[slot=xp]:hidden" />
                <ProfileLink compact />
              </div>
            </StickyBar>

            <p className="max-w-3xl text-lg">{t("page-courses-hub-intro")}</p>

            <Suspense fallback={null}>
              <NoProfileAlert />
            </Suspense>

            {shown.map((track) => (
              <Section
                key={track.id}
                id={track.id}
                // Takes focus when TrackNav jumps to it
                tabIndex={-1}
                scrollMargin="tabNav"
                className="outline-none"
              >
                <h2>{t(`page-courses-track-${track.id}-title`)}</h2>
                <p>{t(`page-courses-track-${track.id}-description`)}</p>
                {/* Suggested order, not a lock */}
                <ol role="list" className={courseGrid}>
                  {track.courses.map((course) => (
                    <li
                      key={course.id}
                      id={course.id}
                      className="m-0"
                      style={courseThemeStyle(course.theme)}
                    >
                      <CourseCard course={course} track={track.courses} />
                    </li>
                  ))}
                  {track.upcoming?.map((course) => (
                    <li key={course.id} className="m-0">
                      <UpcomingCourseCard course={course} />
                    </li>
                  ))}
                </ol>
              </Section>
            ))}

            <ProgressNote />
          </MainArticle>
        </main>
        <ProgressOutdated />
      </I18nProvider>
    </>
  )
}

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await props.params
  setRequestLocale(locale)

  const t = await getTranslations("page-courses")

  return await getMetadata({
    locale,
    slug: ["courses"],
    title: t("page-courses-meta-title"),
    description: t("page-courses-meta-description"),
    image: COURSES_OG_IMAGE,
    noIndex: !COURSES_INDEXABLE,
  })
}

export default Page
