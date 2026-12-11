import { pick } from "lodash"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getMessages, getTranslations } from "next-intl/server"

import type { PageParams } from "@/lib/types"

import HomeHero from "@/components/Hero/HomeHero"
import FeatureCards from "@/components/Homepage/FeatureCards"
import FutureproofSection, {
  FutureproofBanner,
} from "@/components/Homepage/FutureproofSection"
import GetStartedGrid from "@/components/Homepage/GetStartedGrid"
import LatestUpdates from "@/components/Homepage/LatestUpdates"
import SavingsCarousel from "@/components/Homepage/SavingsCarousel"
import TrustLogos from "@/components/Homepage/TrustLogos"
import I18nProvider from "@/components/I18nProvider"
import MainArticle from "@/components/MainArticle"
import { LinkWithArrow } from "@/components/ui/Link"
import { SectionHeader, SectionTag } from "@/components/ui/section"

import { getDirection } from "@/lib/utils/direction"
import { getMetadata } from "@/lib/utils/metadata"

import { DEFAULT_LOCALE, LOCALES_CODES } from "@/lib/constants"

import { KPISection, SimulatorSection } from "./_components/HomepageLazy"
import IndexPageJsonLD from "./page-jsonld"

import { getAccountHolders, getGrowThePieData } from "@/lib/data"
import { loadEthereumNames } from "@/lib/i18n/loadMessages"

const Page = async (props: { params: Promise<PageParams> }) => {
  const params = await props.params
  const { locale } = params

  if (!LOCALES_CODES.includes(locale)) return notFound()

  const [accountHoldersData, growThePieData, ethereumNames] = await Promise.all(
    [getAccountHolders(), getGrowThePieData(), loadEthereumNames()]
  )

  if (!accountHoldersData) {
    throw new Error("Failed to fetch account holders data")
  }
  if (!growThePieData) {
    throw new Error("Failed to fetch GrowThePie data")
  }

  const accountHolders =
    "value" in accountHoldersData ? accountHoldersData.value : null

  const transactionsToday =
    "value" in growThePieData.txCount ? growThePieData.txCount.value : null

  const { direction: dir } = getDirection(locale)
  const t = await getTranslations("page-index")
  const allMessages = await getMessages()
  const glossary = allMessages["glossary-tooltip"] as Record<string, string>
  const messages = {
    ...pick(
      allMessages,
      "page-index",
      "component-swiper",
      "component-wallet-simulator"
    ),
    "glossary-tooltip": pick(glossary, [
      "nft-term",
      "nft-definition",
      "web3-term",
      "web3-definition",
    ]),
  }

  const eventCategory = `Homepage - ${locale}`

  return (
    <>
      <IndexPageJsonLD locale={locale} />
      <I18nProvider locale={locale} messages={messages}>
        <MainArticle className="flex w-full flex-col items-center" dir={dir}>
          <HomeHero
            eventCategory={eventCategory}
            ethereumNames={ethereumNames}
          />

          <div className="mt-24 w-full px-4 md:mx-6 lg:mt-32">
            <KPISection
              accountHolders={accountHolders}
              transactionsToday={transactionsToday}
              className="py-12"
            />
          </div>

          {/* Outside the padded column; the border-image outset paints the banner colour out to the
              viewport edges past the layout's max width, without widening the page */}
          <div className="w-full py-12 lg:py-16 [&>aside]:[border-image:linear-gradient(var(--color-primary-action),var(--color-primary-action))_fill_0//0_100vw]">
            <FutureproofBanner eventCategory={eventCategory} />
          </div>

          <div className="mb-24 w-full space-y-24 px-4 md:mx-6 lg:mb-32 lg:space-y-32">
            <SavingsCarousel className="py-12" eventCategory={eventCategory} />

            <TrustLogos className="py-12" eventCategory={eventCategory} />

            <FutureproofSection
              className="py-12"
              eventCategory={eventCategory}
            />

            <SimulatorSection
              className="py-12"
              header={
                <div className="flex flex-col items-center gap-4 text-center">
                  <SectionTag variant="plain">
                    {t("page-index-simulator-tag")}
                  </SectionTag>
                  <SectionHeader className="mt-0 mb-0 leading-tight lg:text-6xl">
                    {t("page-index-simulator-title")}
                  </SectionHeader>
                  <p className="text-lg text-body-medium md:text-xl">
                    {t("page-index-simulator-subtitle")}
                  </p>
                </div>
              }
              footer={
                <LinkWithArrow
                  href="/guides/"
                  customEventOptions={{
                    eventCategory,
                    eventAction: "section_click",
                    eventName: "simulator/explore_guides",
                  }}
                >
                  {t("page-index-simulator-cta")}
                </LinkWithArrow>
              }
            />

            <FeatureCards eventCategory={eventCategory} />

            <LatestUpdates eventCategory={eventCategory} />

            <GetStartedGrid eventCategory={eventCategory} />
          </div>
        </MainArticle>
      </I18nProvider>
    </>
  )
}

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const params = await props.params
  const { locale } = params

  try {
    const t = await getTranslations("page-index")
    return await getMetadata({
      locale,
      slug: [""],
      title: t("page-index-meta-title"),
      description: t("page-index-meta-description"),
    })
  } catch (error) {
    const t = await getTranslations({
      locale: DEFAULT_LOCALE,
      namespace: "common",
    })

    // Return basic metadata for invalid paths
    return {
      title: t("page-not-found"),
      description: t("page-not-found-description"),
    }
  }
}

export default Page
