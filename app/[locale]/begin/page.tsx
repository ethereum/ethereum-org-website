import {
  CircleHelp,
  Coins,
  Compass,
  Cpu,
  Factory,
  Fuel,
  Gauge,
  History,
  Info,
  Landmark,
  Laptop,
  Layers,
  Leaf,
  Lightbulb,
  Network,
  Receipt,
  Scale,
  Send,
  Server,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react"
import type { Metadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server"

import type { PageParams, SectionNavDetails } from "@/lib/types"

import PathwayCard from "@/components/cards/pathway-card"
import ContentFeedback from "@/components/ContentFeedback"
import ExpandableCard from "@/components/ExpandableCard"
import { PageHero } from "@/components/Hero"
import ExtraSecurityIcon from "@/components/icons/extra-security.svg"
import PrivacyIcon from "@/components/icons/privacy.svg"
import BetterUserExperienceIcon from "@/components/icons/roadmap/better-user-experience.svg"
import OpenSourceStakingIcon from "@/components/icons/staking/open-source-staking.svg"
import { Image } from "@/components/Image"
import { Strong } from "@/components/IntlStringElements"
import MainArticle from "@/components/MainArticle"
import { AccordionContainer } from "@/components/ui/accordion"
import { ButtonLink } from "@/components/ui/buttons/Button"
import {
  Card,
  CardBanner,
  CardContent,
  CardFooter,
  CardHeader,
  CardIconContainer,
  CardParagraph,
  CardTitle,
} from "@/components/ui/card"
import { Grid } from "@/components/ui/grid"
import { LinkWithArrow } from "@/components/ui/Link"
import { ListItem, UnorderedList } from "@/components/ui/list"
import { Section } from "@/components/ui/section"
import TabNav, { StickyContainer } from "@/components/ui/TabNav"
import { Tag } from "@/components/ui/tag"

import { cn } from "@/lib/utils/cn"
import { getMetadata } from "@/lib/utils/metadata"
import { formatSmallUSD } from "@/lib/utils/numbers"
import { createPageTracking } from "@/lib/utils/pageTracking"

import SectionIntro from "../organizations/_components/section-intro"

import { getGrowThePieData } from "@/lib/data"
import heroImg from "@/public/images/community-campfire-people-robot-cut-out.png"
import codeImg from "@/public/images/developers-eth-blocks.png"
import whatImg from "@/public/images/eth.png"
import identityImg from "@/public/images/eth-gif-cat.png"
import aidImg from "@/public/images/finance_transparent.png"
import researchImg from "@/public/images/future_transparent.png"
import nftImg from "@/public/images/infrastructure_transparent.png"
import enterpriseImg from "@/public/images/organizations/financial-district-plaza-with-settlement.png"
import founderImg from "@/public/images/organizations/startup-warehouse-founders-workspace.png"
import publicSectorImg from "@/public/images/organizations/town-hall-plaza-public-services.png"
import contributeImg from "@/public/images/robot-help-bar.png"
import paymentsImg from "@/public/images/stablecoins/gold-rollup-spaceship-with-coins.png"
import curiousImg from "@/public/images/what-is-ethereum.png"

const Page = async (props: { params: Promise<PageParams> }) => {
  const { locale } = await props.params

  setRequestLocale(locale)

  const t = await getTranslations("page-begin")

  const { track, linkTo } = createPageTracking("begin")

  // Median Ethereum mainnet transaction cost, same source and formatting as
  // /layer-2/. Formatted by significant digits: the value is often a few cents
  // or less. Missing data drops the live sentence instead of failing the page.
  const growThePieData = await getGrowThePieData()
  const ethereumTxCost = growThePieData?.dailyTxCosts["ethereum"]
  // One formatted value for both the table and the fees answer, so they match
  const txCost = ethereumTxCost ? formatSmallUSD(ethereumTxCost, locale) : null

  const ethUses = [
    { key: "gas", icon: <Fuel /> },
    { key: "staking", icon: <ShieldCheck /> },
    { key: "money", icon: <Send /> },
    { key: "collateral", icon: <Landmark /> },
  ] as const

  // Short labels: seven section titles at full length overflow the bar
  const navSections: SectionNavDetails[] = [
    { key: "what", label: t("page-begin-what-nav"), icon: <Info /> },
    { key: "uses", label: t("page-begin-uses-nav"), icon: <Lightbulb /> },
    { key: "matters", label: t("page-begin-matters-title"), icon: <Scale /> },
    { key: "changed", label: t("page-begin-changed-title"), icon: <History /> },
    {
      key: "misconceptions",
      label: t("page-begin-misconceptions-nav"),
      icon: <CircleHelp />,
    },
    { key: "eth", label: t("page-begin-eth-nav"), icon: <Coins /> },
    { key: "path", label: t("page-begin-path-title"), icon: <Compass /> },
  ]

  const changedIcons = {
    fees: [Receipt, Zap],
    energy: [Factory, Leaf],
    ux: [Laptop, Layers],
    uses: [Coins, Users],
    clients: [Server, Network],
    scaling: [Cpu, Gauge],
  } as const

  const changedRows = (
    ["fees", "energy", "ux", "uses", "clients", "scaling"] as const
  ).map((key) => ({
    key,
    ThenIcon: changedIcons[key][0],
    NowIcon: changedIcons[key][1],
    then: t.rich(`page-begin-changed-${key}-then`, { strong: Strong }),
    now: t.rich(
      key === "fees" && !txCost
        ? "page-begin-changed-fees-now-fallback"
        : `page-begin-changed-${key}-now`,
      { strong: Strong, cost: txCost ?? "" }
    ),
    note: key === "clients" ? t("page-begin-changed-clients-note") : null,
  }))

  const useCases = [
    {
      key: "payments",
      href: "/stablecoins/",
      image: paymentsImg,
      bannerClass: "bg-amber-100 dark:bg-amber-950/40",
    },
    {
      key: "aid",
      href: "/organizations/public-sector/",
      image: aidImg,
      bannerClass: "bg-blue-100 dark:bg-blue-950/40",
    },
    {
      key: "identity",
      href: "/decentralized-identity/",
      image: identityImg,
      bannerClass: "bg-green-100 dark:bg-green-950/40",
    },
    {
      key: "nft",
      href: "/nft/",
      image: nftImg,
      bannerClass: "bg-cyan-100 dark:bg-cyan-950/40",
    },
  ] as const

  // Same icons and descriptions /values/ pairs with each principle, plus how
  // Ethereum does it in practice
  const principles = [
    {
      key: "open-source",
      icon: <OpenSourceStakingIcon />,
      tint: "bg-tint-primary text-primary",
    },
    {
      key: "privacy",
      icon: <PrivacyIcon />,
      tint: "bg-tint-accent-b text-accent-b",
    },
    {
      key: "censorship-resistance",
      icon: <BetterUserExperienceIcon />,
      tint: "bg-tint-success text-success",
    },
    {
      key: "security",
      icon: <ExtraSecurityIcon />,
      tint: "bg-tint-accent-a text-accent-a",
    },
  ] as const

  const pathways = [
    { key: "code", href: "/developers/", image: codeImg },
    { key: "research", href: "/community/research/", image: researchImg },
    {
      key: "public-sector",
      href: "/organizations/public-sector/",
      image: publicSectorImg,
    },
    {
      key: "enterprise",
      href: "/organizations/enterprise/",
      image: enterpriseImg,
    },
    { key: "founder", href: "/organizations/founders/", image: founderImg },
    { key: "curious", href: "/what-is-ethereum/", image: curiousImg },
  ] as const

  return (
    <>
      <PageHero
        breadcrumbs={{ slug: "begin" }}
        heroImg={heroImg}
        title={t("page-begin-hero-title")}
        description={
          <>
            <p>{t("page-begin-hero-intro")}</p>
            <p>{t("page-begin-hero-description")}</p>
          </>
        }
      />

      <main className="pb-page">
        <MainArticle className="flow *:[section]:px-page *:[section]:py-space-3x">
          <StickyContainer className="top-6 space-y-4 p-4 md:top-2 md:p-8">
            <p>{t("page-begin-whats-on-page")}</p>
            <TabNav
              sections={navSections}
              className="justify-start [&>nav]:mx-0 [&>nav]:w-fit"
              customEventOptions={{
                eventCategory: "begin",
                eventAction: "whats_on_this_page",
              }}
              useMotion
            />
          </StickyContainer>

          <Section id="what" scrollMargin="tabNav" data-flow="skip">
            <div className="grid items-center gap-space-2x lg:grid-cols-12">
              <div className="flow lg:col-span-7">
                <h2>{t("page-begin-what-title")}</h2>
                <p className="text-lg text-pretty text-body-medium">
                  {t.rich("page-begin-what-description-1", { strong: Strong })}
                </p>
                <p className="text-lg text-pretty text-body-medium">
                  {t.rich("page-begin-what-description-2", { strong: Strong })}
                </p>
                <ButtonLink
                  href="/what-is-ethereum/"
                  customEventOptions={track("what", "What is Ethereum")}
                >
                  {t("page-begin-what-link")}
                </ButtonLink>
              </div>
              <div className="relative mx-auto aspect-4/3 w-full max-w-sm lg:col-span-5">
                <Image
                  src={whatImg}
                  alt=""
                  fill
                  className="object-contain"
                  sizes="(max-width: 992px) 100vw, 400px"
                />
              </div>
            </div>
          </Section>

          <Section
            id="uses"
            scrollMargin="tabNav"
            className="bg-radial-primary transition-[border-radius] 2xl:rounded-4xl"
          >
            <SectionIntro
              title={t("page-begin-uses-title")}
              description={t.rich("page-begin-uses-description", {
                strong: Strong,
              })}
            />
            <Grid balanced={4} data-flow="cta">
              {useCases.map(({ key, href, image, bannerClass }) => (
                <Card
                  key={key}
                  variant="nested"
                  border
                  hoverLift
                  className="h-full"
                >
                  <CardHeader>
                    <CardBanner
                      background="none"
                      fit="contain"
                      size="full"
                      className={cn(
                        "flex h-40 items-center justify-center p-4",
                        bannerClass
                      )}
                    >
                      <Image
                        src={image}
                        alt=""
                        sizes="(max-width: 768px) 100vw, 320px"
                      />
                    </CardBanner>
                  </CardHeader>
                  <CardContent spacing="sm">
                    <CardTitle asChild>
                      <h3>{t(`page-begin-uses-${key}-title`)}</h3>
                    </CardTitle>
                    <CardParagraph size="sm">
                      {t(`page-begin-uses-${key}-description`)}
                    </CardParagraph>
                  </CardContent>
                  <CardFooter buttons="full">
                    <ButtonLink
                      href={href}
                      variant="outline"
                      customEventOptions={track("uses", key)}
                    >
                      {t(`page-begin-uses-${key}-cta`)}
                    </ButtonLink>
                  </CardFooter>
                </Card>
              ))}
            </Grid>
            <div
              data-flow="cta"
              className="flex justify-center gap-4 max-sm:flex-col sm:flex-wrap"
            >
              <ButtonLink href="/organizations/">
                {t("page-begin-uses-link-organizations")}
              </ButtonLink>
              <ButtonLink href="/use-cases/" variant="outline">
                {t("page-begin-uses-link-all")}
              </ButtonLink>
            </div>
          </Section>

          <Section id="matters" scrollMargin="tabNav" data-flow="skip">
            <div className="grid items-start gap-space-2x lg:grid-cols-12">
              <div className="flow lg:sticky lg:top-40 lg:col-span-5">
                <h2>{t("page-begin-matters-title")}</h2>
                <p className="text-lg text-pretty text-body-medium">
                  {t("page-begin-matters-description")}
                </p>
                <LinkWithArrow href="/values/">
                  {t("page-begin-matters-link")}
                </LinkWithArrow>
              </div>
              <UnorderedList className="ms-0 list-none divide-y p-0 lg:col-span-7">
                {principles.map(({ key, icon, tint }) => (
                  <ListItem
                    key={key}
                    className="m-0 flex gap-5 py-space-2x first:pt-0 last:pb-0"
                  >
                    <div
                      className={cn(
                        "grid size-12 shrink-0 place-items-center rounded-2xl bg-background *:size-7",
                        tint
                      )}
                    >
                      {icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-h5">
                        {t(`page-begin-matters-${key}`)}
                      </h3>
                      <p className="mt-2 text-body-medium">
                        {t(`page-begin-matters-${key}-description`)}
                      </p>
                      <p className="mt-4 rounded-2xl bg-background-highlight p-4 text-sm">
                        {t.rich(`page-begin-matters-${key}-proof`, {
                          strong: Strong,
                        })}
                      </p>
                    </div>
                  </ListItem>
                ))}
              </UnorderedList>
            </div>
          </Section>

          <Section
            id="changed"
            scrollMargin="tabNav"
            className="bg-background-highlight transition-[border-radius] 2xl:rounded-4xl"
          >
            <SectionIntro
              title={t("page-begin-changed-title")}
              description={t("page-begin-changed-description")}
            />
            <div className="mx-auto flex w-full max-w-4xl flex-col gap-2.5">
              <div
                className="hidden gap-2.5 md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
                aria-hidden
              >
                <Tag
                  status="primary"
                  size="small"
                  className="justify-self-start hover:shadow-none"
                >
                  {t("page-begin-changed-col-then")}
                </Tag>
                <Tag
                  status="tag-green"
                  size="small"
                  className="justify-self-start hover:shadow-none"
                >
                  {t("page-begin-changed-col-now")}
                </Tag>
              </div>
              <UnorderedList className="m-0 flex list-none flex-col gap-2.5 p-0">
                {changedRows.map(
                  ({ key, ThenIcon, NowIcon, then, now, note }) => (
                    <ListItem
                      key={key}
                      className="m-0 grid gap-2.5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
                    >
                      <div className="flex items-center gap-4 rounded-2xl bg-background p-4">
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-background-highlight text-body-medium">
                          <ThenIcon className="size-6" aria-hidden />
                        </div>
                        <div className="flex flex-col items-start gap-1">
                          <Tag
                            status="primary"
                            size="small"
                            className="hover:shadow-none md:hidden"
                          >
                            {t("page-begin-changed-col-then")}
                          </Tag>
                          <p className="font-bold">{then}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 rounded-2xl bg-success/10 p-4 dark:bg-success-light/10">
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-success/15 text-success dark:bg-success-light/15">
                          <NowIcon className="size-6" aria-hidden />
                        </div>
                        <div className="flex flex-col items-start gap-1">
                          <Tag
                            status="tag-green"
                            size="small"
                            className="hover:shadow-none md:hidden"
                          >
                            {t("page-begin-changed-col-now")}
                          </Tag>
                          <p>{now}</p>
                          {note && (
                            <p className="text-sm text-body-medium">{note}</p>
                          )}
                        </div>
                      </div>
                    </ListItem>
                  )
                )}
              </UnorderedList>
            </div>
            <LinkWithArrow
              href="/apps/"
              className="mx-auto"
              customEventOptions={track("changed", "Explore apps")}
            >
              {t("page-begin-changed-link")}
            </LinkWithArrow>
          </Section>

          <Section id="misconceptions" scrollMargin="tabNav" data-flow="skip">
            <div className="grid items-start gap-space-2x lg:grid-cols-12">
              <div className="flow lg:sticky lg:top-40 lg:col-span-5">
                <h2>{t("page-begin-misconceptions-title")}</h2>
                <p className="text-lg text-pretty text-body-medium">
                  {t("page-begin-misconceptions-description")}
                </p>
              </div>
              <AccordionContainer className="lg:col-span-7">
                <ExpandableCard
                  title={t("page-begin-misconceptions-fees-question")}
                  eventCategory="begin"
                  eventAction="misconceptions"
                  eventName="fees"
                >
                  <p>
                    {t.rich("page-begin-misconceptions-fees-answer", {
                      strong: Strong,
                    })}
                  </p>
                  {txCost && (
                    <p>
                      {t.rich("page-begin-misconceptions-fees-live", {
                        cost: txCost,
                        strong: Strong,
                        link: linkTo(
                          "https://www.growthepie.com/",
                          "misconceptions",
                          "growthepie"
                        ),
                      })}
                    </p>
                  )}
                  <p>
                    {t.rich("page-begin-misconceptions-fees-scale", {
                      strong: Strong,
                    })}
                  </p>
                  <LinkWithArrow href="/organizations/enterprise/enterprise-l2s/">
                    {t("page-begin-misconceptions-fees-link")}
                  </LinkWithArrow>
                </ExpandableCard>
                <ExpandableCard
                  title={t("page-begin-misconceptions-energy-question")}
                  eventCategory="begin"
                  eventAction="misconceptions"
                  eventName="energy"
                >
                  <p>
                    {t.rich("page-begin-misconceptions-energy-answer", {
                      strong: Strong,
                    })}
                  </p>
                  <LinkWithArrow href="/energy-consumption/">
                    {t("page-begin-misconceptions-energy-link")}
                  </LinkWithArrow>
                </ExpandableCard>
                <ExpandableCard
                  title={t("page-begin-misconceptions-crypto-question")}
                  eventCategory="begin"
                  eventAction="misconceptions"
                  eventName="just-a-cryptocurrency"
                >
                  <p>
                    {t.rich("page-begin-misconceptions-crypto-answer", {
                      strong: Strong,
                    })}
                  </p>
                  <LinkWithArrow href="/what-is-ethereum/">
                    {t("page-begin-misconceptions-crypto-link")}
                  </LinkWithArrow>
                </ExpandableCard>
                <ExpandableCard
                  title={t("page-begin-misconceptions-accept-question")}
                  eventCategory="begin"
                  eventAction="misconceptions"
                  eventName="who-accepts-it"
                >
                  <p>
                    {t.rich("page-begin-misconceptions-accept-answer", {
                      shopify: linkTo(
                        "https://www.shopify.com/news/stablecoins-on-shopify",
                        "misconceptions",
                        "Shopify stablecoins"
                      ),
                      paypal: linkTo(
                        "https://newsroom.paypal-corp.com/2023-08-07-PayPal-Launches-U-S-Dollar-Stablecoin",
                        "misconceptions",
                        "PayPal PYUSD"
                      ),
                      nca: linkTo(
                        "https://nca.org/2026%20Annual%20State%20of%20Crypto%20Holders%20Report.pdf",
                        "misconceptions",
                        "NCA report"
                      ),
                    })}
                  </p>
                  <LinkWithArrow href="/organizations/small-business/">
                    {t("page-begin-misconceptions-accept-link")}
                  </LinkWithArrow>
                </ExpandableCard>
                <ExpandableCard
                  title={t("page-begin-misconceptions-scams-question")}
                  eventCategory="begin"
                  eventAction="misconceptions"
                  eventName="speculation-and-scams"
                >
                  <p>
                    {t.rich("page-begin-misconceptions-scams-answer", {
                      strong: Strong,
                    })}
                  </p>
                </ExpandableCard>
              </AccordionContainer>
            </div>
          </Section>

          <Section id="eth" scrollMargin="tabNav">
            <SectionIntro
              title={t("page-begin-eth-title")}
              description={t("page-begin-eth-description")}
            />
            <Grid balanced={4} data-flow="cta">
              {ethUses.map(({ key, icon }) => (
                <Card key={key}>
                  <CardHeader>
                    <CardIconContainer>{icon}</CardIconContainer>
                  </CardHeader>
                  <CardContent>
                    <CardTitle asChild>
                      <h3>{t(`page-begin-eth-${key}-title`)}</h3>
                    </CardTitle>
                    <CardParagraph>
                      {t.rich(`page-begin-eth-${key}-description`, {
                        strong: Strong,
                      })}
                    </CardParagraph>
                  </CardContent>
                </Card>
              ))}
            </Grid>
            <p className="mx-auto max-w-3xl text-center text-body-medium">
              {t.rich("page-begin-eth-burn", {
                link: linkTo(
                  "https://ultrasound.money/?timeFrame=since_burn",
                  "eth",
                  "Ultrasound money"
                ),
              })}
            </p>
            <LinkWithArrow href="/what-is-ether/" className="mx-auto">
              {t("page-begin-eth-link")}
            </LinkWithArrow>
          </Section>

          <Section id="path" scrollMargin="tabNav">
            <SectionIntro
              title={t("page-begin-path-title")}
              description={t("page-begin-path-description")}
            />
            <div
              className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-3"
              data-flow="cta"
            >
              {pathways.map(({ key, href, image }) => (
                <PathwayCard
                  key={key}
                  href={href}
                  title={t(`page-begin-path-${key}-title`)}
                  description={t(`page-begin-path-${key}-description`)}
                  banner={<Image src={image} alt="" sizes="320px" />}
                  className="h-full"
                />
              ))}
            </div>
            <Card
              variant="nested"
              data-flow="cta"
              className="mx-auto w-full max-w-6xl flex-row items-center gap-6 border p-6 text-start"
            >
              <div className="relative h-32 w-40 shrink-0 max-md:hidden">
                <Image
                  src={contributeImg}
                  alt=""
                  fill
                  className="object-contain"
                  sizes="160px"
                />
              </div>
              <div className="flow">
                <CardTitle asChild>
                  <h3>{t("page-begin-contribute-title")}</h3>
                </CardTitle>
                <CardParagraph size="sm">
                  {t.rich("page-begin-contribute-description", {
                    strong: Strong,
                  })}
                </CardParagraph>
                <div className="flex gap-4 max-sm:flex-col sm:flex-wrap">
                  <ButtonLink href="/community/get-involved/">
                    {t("page-begin-contribute-get-involved")}
                  </ButtonLink>
                  <ButtonLink href="/contributing/" variant="outline">
                    {t("page-begin-contribute-website")}
                  </ButtonLink>
                  <ButtonLink
                    href="/contributing/translation-program/"
                    variant="outline"
                  >
                    {t("page-begin-contribute-translate")}
                  </ButtonLink>
                </div>
              </div>
            </Card>
          </Section>
        </MainArticle>

        <div className="px-page">
          <ContentFeedback />
        </div>
      </main>
    </>
  )
}

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await props.params

  setRequestLocale(locale)

  const t = await getTranslations("page-begin")

  return await getMetadata({
    locale,
    slug: ["begin"],
    title: t("page-begin-meta-title"),
    description: t("page-begin-meta-description"),
  })
}

export default Page
