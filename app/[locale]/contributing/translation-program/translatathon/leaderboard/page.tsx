import { getTranslations } from "next-intl/server"

import type { Lang } from "@/lib/types"

import PageHero from "@/components/Hero/PageHero"
import MainArticle from "@/components/MainArticle"

import { getAppPageContributorInfo } from "@/lib/utils/contributors"
import { getMetadata } from "@/lib/utils/metadata"

import { Leaderboard } from "./_components/Leaderboard"
import TranslatathonLeaderboardJsonLD from "./page-jsonld"

import heroImg from "@/public/images/heroes/translatathon-hero.png"

const Page = async (props: { params: Promise<{ locale: string }> }) => {
  const params = await props.params
  const { locale } = params

  const t = await getTranslations(
    "page-contributing-translation-program-acknowledgements"
  )
  const tCommon = await getTranslations("common")

  const { contributors } = await getAppPageContributorInfo(
    "contributing/translation-program/translatathon/leaderboard",
    locale as Lang
  )

  return (
    <>
      <TranslatathonLeaderboardJsonLD
        locale={locale}
        contributors={contributors}
      />
      <PageHero
        breadcrumbs={{
          slug: "/contributing/translation-program/translatathon/leaderboard",
        }}
        heroImg={heroImg}
        title={t(
          "page-contributing-translation-program-acknowledgements-translatathon-leaderboard-title"
        )}
        description={t(
          "page-contributing-translation-program-acknowledgements-translatathon-leaderboard-description"
        )}
      />

      <MainArticle className="mx-auto mb-16 w-full max-w-screen-xl px-8 pb-8 lg:pt-16">
        <div className="flex flex-col gap-4">
          <h2 id="leaderboard">{tCommon("leaderboard")}</h2>
          <p>
            {t(
              "page-contributing-translation-program-acknowledgements-translatathon-leaderboard-intro"
            )}
          </p>
          <Leaderboard />
        </div>
      </MainArticle>
    </>
  )
}

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>
}) {
  const params = await props.params
  const { locale } = params

  const t = await getTranslations(
    "page-contributing-translation-program-acknowledgements"
  )

  return await getMetadata({
    locale,
    slug: [
      "contributing",
      "translation-program",
      "translatathon",
      "leaderboard",
    ],
    title: t(
      "page-contributing-translation-program-acknowledgements-translatathon-leaderboard-title"
    ),
    description: t(
      "page-contributing-translation-program-acknowledgements-translatathon-leaderboard-description"
    ),
  })
}

export default Page
