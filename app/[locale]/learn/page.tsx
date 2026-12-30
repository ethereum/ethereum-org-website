import { Fragment } from "react"
import type { StaticImageData } from "next/image"
import { getTranslations } from "next-intl/server"

import type { PageParams, ToCItem } from "@/lib/types"
import type { Lang } from "@/lib/types"

import DocLink, { type DocLinkProps } from "@/components/DocLink"
import { HubHero } from "@/components/Hero"
import type { HubHeroProps } from "@/components/Hero/HubHero"
import { Image } from "@/components/Image"
import { ButtonLink } from "@/components/ui/buttons/Button"
import Callout from "@/components/ui/callout"
import {
  Card,
  CardBanner,
  CardButtonFake,
  CardContent,
  CardFooter,
  CardHeader,
  CardParagraph,
  CardTitle,
} from "@/components/ui/card"
import { Grid } from "@/components/ui/grid"
import InlineLink, { LinkWithArrow } from "@/components/ui/Link"
import { ListItem, UnorderedList } from "@/components/ui/list"
import { Section } from "@/components/ui/section"

import { getAppPageContributorInfo } from "@/lib/utils/contributors"
import { getMetadata } from "@/lib/utils/metadata"
import { getContainedWidth } from "@/lib/utils/screen"

import PageJsonLD from "./page-jsonld"

import { ContentLayout } from "@/layouts/ContentLayout"
import developersEthBlocks from "@/public/images/developers-eth-blocks.png"
import dogeComputer from "@/public/images/doge-computer.png"
import eth from "@/public/images/eth.png"
import financeTransparent from "@/public/images/finance_transparent.png"
import futureTransparent from "@/public/images/future_transparent.png"
import hackathon from "@/public/images/hackathon_transparent.png"
import guidesHubHero from "@/public/images/heroes/guides-hub-hero.jpg"
import heroImage from "@/public/images/heroes/learn-hub-hero.png"
import storiesHero from "@/public/images/heroes/stories-hero.png"
import impact from "@/public/images/impact_transparent.png"
import networkColumn from "@/public/images/network-column-rooftop-piping-construction.png"
import peopleLearning from "@/public/images/people-learning.png"
import merge from "@/public/images/upgrades/merge.png"
import upgradeRhino from "@/public/images/upgrades/upgrade_rhino.png"
import wallet from "@/public/images/wallet.png"
import whatIsEth from "@/public/images/what-is-ethereum.png"

const AdditionalDocReading = ({
  heading,
  docLinks,
}: {
  heading: string
  docLinks: DocLinkProps[]
}) => (
  <div className="flow mt-space-3x">
    <h3 className="text-center text-h5">{heading}</h3>
    <div className="flow xl:mx-36">
      {docLinks.map(({ children, ...rest }) => (
        <DocLink key={rest.href} {...rest}>
          {children}
        </DocLink>
      ))}
    </div>
  </div>
)

const getCardImageSizes = (image: StaticImageData) => {
  // The banner is 192px high and zooms in by 10% on hover
  const width = getContainedWidth(image, 192 * 1.1)
  return `(min-width: 1280px) ${Math.min(width, 340)}px, (min-width: ${width + 64}px) ${width}px, calc(100vw - 4rem)`
}

const LearnCard = ({
  href,
  image,
  title,
  description,
  ctaLabel,
}: {
  href: string
  image: StaticImageData
  title: string
  description: string
  ctaLabel: string
}) => (
  <Card href={href}>
    <CardHeader>
      <CardBanner background="none" fit="contain" zoom>
        <Image src={image} alt="" sizes={getCardImageSizes(image)} />
      </CardBanner>
    </CardHeader>
    <CardContent>
      <CardTitle>{title}</CardTitle>
      <CardParagraph>{description}</CardParagraph>
    </CardContent>
    <CardFooter>
      <CardButtonFake>{ctaLabel}</CardButtonFake>
    </CardFooter>
  </Card>
)

export default async function Page(props: { params: Promise<PageParams> }) {
  const params = await props.params
  const { locale } = params

  const t = await getTranslations("page-learn")
  const tCommon = await getTranslations("common")

  const { contributors, lastEditLocaleTimestamp } =
    await getAppPageContributorInfo("learn", locale as Lang)

  const tocItems = [
    {
      id: "understand-ethereum",
      title: t("toc-what-is-crypto-ethereum"),
    },
    {
      id: "how-do-i-use-ethereum",
      title: t("toc-how-do-i-use-ethereum"),
    },
    {
      id: "what-is-ethereum-used-for",
      title: t("toc-what-is-ethereum-used-for"),
    },
    {
      id: "go-deeper",
      title: t("toc-go-deeper"),
    },
    {
      id: "reference-and-resources",
      title: t("toc-reference-and-resources"),
    },
    {
      id: "books-and-podcasts",
      title: t("toc-books-and-podcasts"),
    },
  ]

  const tocData: ToCItem[] = tocItems.map(({ id, title }) => ({
    title,
    url: "#" + id,
  }))

  const heroContent: HubHeroProps = {
    breadcrumbs: { slug: "learn" },
    header: t("hero-header"),
    description: t("hero-subtitle"),
    heroImg: heroImage,
    buttons: [
      {
        content: t("hero-button-lets-get-started"),
        toId: tocItems[0].id,
        matomo: {
          eventCategory: "learn hub hero buttons",
          eventAction: "click",
          eventName: "lets get started",
        },
      },
    ],
  }

  const furtherReading: {
    heading: string
    items: {
      label: string
      href: string
      description: string
    }[]
  }[] = [
    {
      heading: t("books-about-ethereum"),
      items: [
        {
          label: t("cryptopians-title"),
          href: "https://www.goodreads.com/book/show/57356067-the-cryptopians",
          description: t("cryptopians-description"),
        },
        {
          label: t("out-of-the-ether-title"),
          href: "https://www.goodreads.com/book/show/55360267-out-of-the-ether",
          description: t("out-of-the-ether-description"),
        },
        {
          label: t("the-infinite-machine-title"),
          href: "https://www.goodreads.com/en/book/show/50175330-the-infinite-machine",
          description: t("the-infinite-machine-description"),
        },
        {
          label: t("mastering-ethereum-title"),
          href: "https://github.com/ethereumbook/ethereumbook",
          description: t("mastering-ethereum-description"),
        },
        {
          label: t("proof-of-stake-title"),
          href: "https://www.goodreads.com/en/book/show/59892281-proof-of-stake",
          description: t("proof-of-stake-description"),
        },
      ],
    },
    {
      heading: t("podcasts-about-ethereum"),
      items: [
        {
          label: t("green-pill-title"),
          href: "https://www.youtube.com/@Green_Pill_Podcast",
          description: t("green-pill-description"),
        },
        {
          label: t("zeroknowledge-title"),
          href: "https://www.zeroknowledge.fm/",
          description: t("zeroknowledge-description"),
        },
        {
          label: t("unchained-title"),
          href: "https://unchainedpodcast.com/",
          description: t("unchained-description"),
        },
        {
          label: t("the-daily-gwei-title"),
          href: "https://www.youtube.com/@TheDailyGwei/",
          description: t("the-daily-gwei-description"),
        },
        {
          label: t("bankless-title"),
          href: "https://podcast.banklesshq.com/",
          description: t("bankless-description"),
        },
      ],
    },
    {
      heading: t("about-ethereum-video-series"),
      items: [
        {
          label: t("ethereum-basics-title"),
          href: "https://www.youtube.com/playlist?list=PLqgutSGloqiJyyoL0zvLVFPS-GMD2wKa5",
          description: t("ethereum-basics-description"),
        },
      ],
    },
  ]

  return (
    <>
      <PageJsonLD locale={locale} contributors={contributors} />

      <ContentLayout
        tocItems={tocData}
        contributors={contributors}
        lastEditLocaleTimestamp={lastEditLocaleTimestamp}
        heroSection={<HubHero {...heroContent} />}
        showDropdown={false}
      >
        {/* Section 1: Understand Ethereum */}
        <Section id={tocItems[0].id}>
          <h2>{tocItems[0].title}</h2>
          <p>
            {t("what-is-crypto-2-before-link")}{" "}
            <InlineLink href="/">{tCommon("ethereum")}</InlineLink>{" "}
            {t("what-is-crypto-2-after-link")}
          </p>

          <Grid>
            <LearnCard
              href="/what-is-ethereum/"
              image={whatIsEth}
              title={t("what-is-ethereum-card-title")}
              description={t("understand-ethereum-card-description")}
              ctaLabel={t("understand-ethereum-cta")}
            />
            <LearnCard
              href="/what-is-ether/"
              image={eth}
              title={t("what-is-eth-card-title")}
              description={t("what-is-eth-description")}
              ctaLabel={t("what-is-eth-cta")}
            />
            <LearnCard
              href="/ethereum-vs-bitcoin/"
              image={financeTransparent}
              title={t("ethereum-vs-bitcoin-card-title")}
              description={t("ethereum-vs-bitcoin-card-description")}
              ctaLabel={t("ethereum-vs-bitcoin-cta")}
            />
          </Grid>

          <h3>{t("keep-learning-title")}</h3>
          <Grid>
            <LearnCard
              href="/what-is-the-ethereum-network/"
              image={developersEthBlocks}
              title={t("ethereum-network-card-title")}
              description={t("ethereum-network-card-description")}
              ctaLabel={t("ethereum-network-cta")}
            />
            <LearnCard
              href="/web3/"
              image={impact}
              title={t("what-is-web3-card-title")}
              description={t("what-is-web3-card-description")}
              ctaLabel={t("what-is-web3-cta")}
            />
            <LearnCard
              href="/smart-contracts/"
              image={hackathon}
              title={t("smart-contracts-card-title")}
              description={t("smart-contracts-card-description")}
              ctaLabel={t("smart-contracts-cta")}
            />
          </Grid>

          <AdditionalDocReading
            heading={t("additional-reading-more-on-ethereum-basics")}
            docLinks={[
              { href: "/values/", children: t("values-hub-desc") },
              { href: "/guides/", children: t("guides-hub-desc") },
              { href: "/quizzes/", children: t("quiz-hub-desc") },
              {
                href: "/ethereum-history-founder-and-ownership/",
                children: t("more-on-ethereum-history"),
              },
              {
                href: "https://www.youtube.com/watch?v=UihMqcj-cqc",
                children: t("additional-reading-ethereum-in-thirty-minutes"),
                isExternal: true,
              },
            ]}
          />
        </Section>

        {/* Section 2: How to use Ethereum */}
        <Section id={tocItems[1].id}>
          <h2>{tocItems[1].title}</h2>
          <p>{t("how-do-i-use-ethereum-1")}</p>

          <Grid>
            <LearnCard
              href="/wallets/"
              image={wallet}
              title={t("what-is-a-wallet-card-title")}
              description={t("wallets-card-description")}
              ctaLabel={t("wallets-cta")}
            />
            <LearnCard
              href="/wallets/find-wallet/"
              image={futureTransparent}
              title={t("find-a-wallet-card-title")}
              description={t("find-a-wallet-card-description")}
              ctaLabel={t("find-a-wallet-button")}
            />
            <LearnCard
              href="/get-eth/"
              image={eth}
              title={t("get-eth-card-title")}
              description={t("get-eth-card-description")}
              ctaLabel={t("get-eth-cta")}
            />
          </Grid>
          <LinkWithArrow href="/start/">{t("get-started-link")}</LinkWithArrow>

          <h3>{t("keep-learning-title")}</h3>
          <Grid>
            <LearnCard
              href="/staking/"
              image={upgradeRhino}
              title={t("staking-card-title")}
              description={t("staking-card-description")}
              ctaLabel={t("staking-cta")}
            />
            <LearnCard
              href="/layer-2/"
              image={networkColumn}
              title={t("layer-2-learn-card-title")}
              description={t("layer-2-learn-card-description")}
              ctaLabel={t("layer-2-learn-cta")}
            />
            <LearnCard
              href="/stories/"
              image={storiesHero}
              title={t("stories-card-title")}
              description={t("stories-card-description")}
              ctaLabel={t("stories-cta")}
            />
          </Grid>

          <AdditionalDocReading
            heading={t("additional-reading-more-on-using-ethereum")}
            docLinks={[
              {
                href: "/guides/how-to-create-an-ethereum-account/",
                children: t(
                  "additional-reading-how-to-create-an-ethereum-account"
                ),
              },
              {
                href: "/guides/how-to-use-a-wallet/",
                children: t("additional-reading-how-to-use-a-wallet"),
              },
              {
                href: "/security/",
                children: t("additional-reading-security"),
              },
              { href: "/gas/", children: t("additional-reading-gas") },
              { href: "/bridges/", children: t("additional-reading-bridges") },
              {
                href: "/community/support/",
                children: t("additional-reading-support"),
              },
            ]}
          />
        </Section>

        {/* Section 3: What is Ethereum used for - banner only */}
        <Section id={tocItems[2].id}>
          <h2>{tocItems[2].title}</h2>
          <p>{t("what-is-ethereum-used-for-1")}</p>

          <Callout
            id="explore-use-cases"
            title={t("explore-use-cases-card-title")}
            image={developersEthBlocks}
            description={t("explore-use-cases-card-description")}
            variant="sm"
            as="h3"
          >
            <ButtonLink href="/use-cases/">
              {t("explore-use-cases-cta")}
            </ButtonLink>
          </Callout>
        </Section>

        {/* Section 4: Go deeper */}
        <Section id={tocItems[3].id}>
          <h2>{tocItems[3].title}</h2>
          <p>{t("go-deeper-description")}</p>

          <Grid>
            <LearnCard
              href="/roadmap/"
              image={merge}
              title={t("ethereum-upgrades-card-title")}
              description={t("ethereum-upgrades-card-description")}
              ctaLabel={t("ethereum-upgrades-card-button")}
            />
            <LearnCard
              href="/whitepaper/"
              image={financeTransparent}
              title={t("ethereum-whitepaper-card-title")}
              description={t("ethereum-whitepaper-card-description")}
              ctaLabel={t("ethereum-whitepaper-card-button")}
            />
            <LearnCard
              href="/privacy/ethereum/"
              image={hackathon}
              title={t("privacy-card-title")}
              description={t("privacy-card-description")}
              ctaLabel={t("privacy-card-button")}
            />
          </Grid>

          <AdditionalDocReading
            heading={t("more-on-ethereum-protocol-title")}
            docLinks={[
              {
                href: "/energy-consumption/",
                children: t("energy-consumption-card-title"),
              },
              {
                href: "/developers/",
                children: t(
                  "more-on-ethereum-protocol-ethereum-for-developers"
                ),
              },
              {
                href: "/developers/docs/consensus-mechanisms/",
                children: t("more-on-ethereum-protocol-consensus"),
              },
              {
                href: "/developers/docs/evm/",
                children: t("more-on-ethereum-protocol-evm"),
              },
              {
                href: "/zero-knowledge-proofs/",
                children: t("more-on-ethereum-protocol-zero-knowledge-proofs"),
              },
              {
                href: "/run-a-node/",
                children: t("more-on-ethereum-protocol-run-a-node"),
              },
            ]}
          />
        </Section>

        {/* Section 5: Reference and resources */}
        <Section id={tocItems[4].id}>
          <h2>{tocItems[4].title}</h2>
          <p>{t("reference-and-resources-description")}</p>

          <Grid>
            <LearnCard
              href="/what-are-apps/"
              image={dogeComputer}
              title={t("what-are-apps-card-title")}
              description={t("what-are-apps-card-description")}
              ctaLabel={t("what-are-apps-cta")}
            />
            <LearnCard
              href="/glossary/"
              image={peopleLearning}
              title={t("glossary-card-title")}
              description={t("glossary-card-description")}
              ctaLabel={t("glossary-cta")}
            />
            <LearnCard
              href="/resources/"
              image={guidesHubHero}
              title={t("resources-card-title")}
              description={t("resources-card-description")}
              ctaLabel={t("resources-cta")}
            />
          </Grid>
        </Section>

        {/* Section 6: Books and podcasts */}
        <Section id={tocItems[5].id}>
          <h2>{tocItems[5].title}</h2>

          {furtherReading.map(({ heading, items }) => (
            <Fragment key={heading}>
              <h3>{heading}</h3>
              <UnorderedList>
                {items.map(({ label, href, description }) => (
                  <ListItem key={label}>
                    <InlineLink href={href}>{label}</InlineLink> -{" "}
                    <em>{description}</em>
                  </ListItem>
                ))}
              </UnorderedList>
            </Fragment>
          ))}
        </Section>
      </ContentLayout>
    </>
  )
}

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>
}) {
  const params = await props.params
  const { locale } = params

  const t = await getTranslations("page-learn")

  return await getMetadata({
    locale,
    slug: ["learn"],
    title: t("page-learn-meta-title"),
    description: t("hero-subtitle"),
    image: "/images/heroes/learn-hub-hero.png",
  })
}
