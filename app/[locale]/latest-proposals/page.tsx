import { pick } from "lodash"
import { getMessages, setRequestLocale } from "next-intl/server"
import type { ReactNode } from "react"

import type { LatestArticle, PageParams } from "@/lib/types"

import LatestUpdates from "@/components/Homepage/LatestUpdates"
import I18nProvider from "@/components/I18nProvider"
import MainArticle from "@/components/MainArticle"
import { Section } from "@/components/ui/section"

import { getLatestArticles } from "@/lib/utils/latest"

import {
  CenteredHeader,
  FrontPage,
  FrontPageHeader,
  NewestTier,
  PinnedShelf,
  ViewMore,
} from "./_components/proposals"

const newestOnePerSource = (articles: LatestArticle[], n: number) => {
  const seen = new Set<string>()
  return articles
    .filter((a) => !seen.has(a.source) && seen.add(a.source))
    .slice(0, n)
}

const Frame = ({ label, children }: { label: string; children: ReactNode }) => (
  <figure className="space-y-3">
    <figcaption className="text-sm font-bold text-body-medium uppercase">
      {label}
    </figcaption>
    <div className="rounded-2xl border border-border p-4 md:p-8">
      {children}
    </div>
  </figure>
)

const Proposal = ({
  id,
  title,
  pitch,
  tradeoff,
  children,
}: {
  id: string
  title: string
  pitch: string
  tradeoff: string
  children: ReactNode
}) => (
  <Section id={id} className="space-y-8">
    <div className="max-w-3xl space-y-3">
      <h2>{title}</h2>
      <p className="text-lg">{pitch}</p>
      <p className="text-body-medium">{tradeoff}</p>
    </div>
    {children}
  </Section>
)

const Page = async (props: { params: Promise<PageParams> }) => {
  const { locale } = await props.params
  setRequestLocale(locale)

  const allMessages = await getMessages({ locale })
  const { highlights, pins, articles } = await getLatestArticles(locale)

  const [topPin = highlights[0]] = pins
  const latestThree = newestOnePerSource(articles, 3)
  const railNews = newestOnePerSource(articles, 6)

  return (
    <I18nProvider locale={locale} messages={pick(allMessages, ["common"])}>
      <MainArticle className="mx-auto w-full max-w-screen-2xl space-y-32 px-4 py-16 md:px-8">
        <div className="max-w-3xl space-y-4">
          <h1>Latest section: proposals</h1>
          <p className="text-lg text-body-medium">
            Homepage only: /latest keeps its Highlights row of three, and a
            highlight with an `until` date is a pin. Proposal 1 is the base,
            rendered by the real homepage component; the others are earlier
            alternatives on the same data. Local prototype only.
          </p>
        </div>

        <Proposal
          id="pinned-bars"
          title="1. Pinned bars (base)"
          pitch="Each active pin becomes a slim tinted bar, led by the pushpin disc, above the unchanged three latest cards. Pins expire on their own `until` date."
          tradeoff="Smallest change to the existing layout and reads as must-see. Several active pins stack, so keep pins few and short-lived."
        >
          <Frame label="Homepage">
            <LatestUpdates eventCategory="latest-proposals" />
          </Frame>
        </Proposal>

        <Proposal
          id="front-page"
          title="2. Front page"
          pitch="The top pin becomes a lead story with a compact 'Newest' rail beside it. The editorial pick carries the weight, and the rail fills its height with six newest articles (one per source) on desktop, three on mobile."
          tradeoff="Strongest hierarchy and the shortest section. The newest articles become compact rows instead of full cards, and only one pin fits."
        >
          <Frame label="Homepage">
            <FrontPage
              header={<FrontPageHeader title="Latest Ethereum updates" />}
              lead={topPin}
              rail={railNews}
              railLabel="Newest"
              locale={locale}
            />
          </Frame>
        </Proposal>

        <Proposal
          id="pinned-shelf"
          title="3. Pinned shelf"
          pitch="Two tiers: a tinted board held by a pushpin with the active pins as large cards, then 'Newest' with the three latest cards."
          tradeoff="The pins get full cards with images and descriptions, but the homepage section roughly doubles in height, and a single pin needs a wide one-up layout to avoid a half-empty row."
        >
          <Frame label="Homepage">
            <CenteredHeader>Latest Ethereum updates</CenteredHeader>
            <div className="space-y-12">
              <PinnedShelf pins={pins} locale={locale} />
              <NewestTier
                label="Newest"
                articles={latestThree}
                locale={locale}
              />
            </div>
            <ViewMore />
          </Frame>
        </Proposal>
      </MainArticle>
    </I18nProvider>
  )
}

export default Page
