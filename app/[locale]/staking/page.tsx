import { Fragment } from "react"
import { pick } from "lodash"
import {
  CircleAlert,
  CircleDotDashed,
  Cloud,
  Cpu,
  Droplets,
  ThumbsDown,
  ThumbsUp,
  Workflow,
} from "lucide-react"
import { getMessages, getTranslations } from "next-intl/server"

import type { Lang, PageParams, StakingStatsData } from "@/lib/types"

import ExpandableCard from "@/components/ExpandableCard"
import PageHero from "@/components/Hero/PageHero"
import I18nProvider from "@/components/I18nProvider"
import {
  BenefitBetterSecurityIcon,
  BenefitEarnRewardsIcon,
  BenefitMoreSustainableIcon,
} from "@/components/icons/staking"
import { Image, type ImageProps } from "@/components/Image"
import { Emphasis, Strong } from "@/components/IntlStringElements"
import StakingCommunityCallout from "@/components/Staking/StakingCommunityCallout"
import StakingStatsBox from "@/components/Staking/StakingStatsBox"
import TooltipLink from "@/components/TooltipLink"
import { AccordionContainer } from "@/components/ui/accordion"
import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { ButtonLink } from "@/components/ui/buttons/Button"
import {
  Card,
  CardContent,
  CardIconContainer,
  CardLinkFake,
  CardParagraph,
  CardTitle,
} from "@/components/ui/card"
import { Grid } from "@/components/ui/grid"
import HR from "@/components/ui/hr"
import InlineLink from "@/components/ui/Link"
import { ListItem, UnorderedList } from "@/components/ui/list"
import { Section } from "@/components/ui/section"
import { Tag } from "@/components/ui/tag"

import { cn } from "@/lib/utils/cn"
import { getAppPageContributorInfo } from "@/lib/utils/contributors"
import { formatDateTime } from "@/lib/utils/date"
import { getMetadata } from "@/lib/utils/metadata"
import { computeStakingApr } from "@/lib/utils/staking"
import { buildTopicDropdown } from "@/lib/utils/topicDropdown"

import { staking } from "@/data/topics/staking"

import StakingPageJsonLD from "./page-jsonld"

import { ContentLayout } from "@/layouts/ContentLayout"
import { getStakedPercentageData, getTotalEthStakedData } from "@/lib/data"
import { getMessageLocale } from "@/lib/i18n/loadMessages"
import poolsImg from "@/public/images/staking/leslie-pool.png"
import saasImg from "@/public/images/staking/leslie-saas.png"
import soloImg from "@/public/images/staking/leslie-solo.png"
import cexImg from "@/public/images/staking/leslie-withdrawal.png"
import heroImg from "@/public/images/upgrades/upgrade_rhino.png"

const SLASHING_PAUSE_AT = new Date("2027-01-07T06:27:35Z")
const GLAMSTERDAM_MAINNET_AT = new Date("2027-01-26T14:40:23Z")

type IndicatorLevel = "good" | "meh" | "poor"

const Indicator = ({ level }: { level: IndicatorLevel }) => {
  if (level === "good")
    return <ThumbsUp className="size-5 shrink-0 text-success" />
  if (level === "meh")
    return <CircleAlert className="size-5 shrink-0 text-warning" />
  return <ThumbsDown className="size-5 shrink-0 text-error" />
}

const Page = async (props: { params: Promise<PageParams> }) => {
  const params = await props.params
  const { locale } = params

  const [totalEthStaked, stakedPercentage] = await Promise.all([
    getTotalEthStakedData(),
    getStakedPercentageData(),
  ])

  if (
    !totalEthStaked ||
    !stakedPercentage ||
    "error" in totalEthStaked ||
    "error" in stakedPercentage
  ) {
    throw new Error("Failed to fetch staking stats data")
  }

  const data: StakingStatsData = {
    totalEthStaked: totalEthStaked.value,
    stakedPercentage: stakedPercentage.value,
    apr: computeStakingApr(totalEthStaked.value),
  }

  const { contributors, lastEditDate, lastEditLocaleTimestamp } =
    await getAppPageContributorInfo("staking", locale as Lang)

  const t = await getTranslations("page-staking")

  const noticeLocale = await getMessageLocale(
    locale,
    "page-staking",
    "page-staking-validator-notice-title"
  )
  const formatDeadline = (date: Date) =>
    formatDateTime(noticeLocale, date, {
      dateStyle: "long",
      timeStyle: "long",
      hourCycle: "h23",
    })
  const formatDay = (date: Date) =>
    formatDateTime(noticeLocale, date, { month: "long", day: "numeric" })

  // Glossary tooltips mount client-side, so their namespace has to reach the
  // client; the root layout only provides `common`. A nested provider replaces
  // the outer messages rather than merging, so `common` has to be re-listed.
  const clientMessages = pick(await getMessages({ locale }), [
    "common",
    "glossary-tooltip",
  ])

  const benefits = [
    {
      title: t("page-staking-benefits-1-title"),
      Icon: BenefitEarnRewardsIcon,
      description: t.rich("page-staking-benefits-1-description", {
        a: (chunks) => (
          <TooltipLink href="/glossary/#consensus">{chunks}</TooltipLink>
        ),
      }),
    },
    {
      title: t("page-staking-benefits-2-title"),
      Icon: BenefitBetterSecurityIcon,
      description: t("page-staking-benefits-2-description"),
    },
    {
      title: t("page-staking-benefits-3-title"),
      Icon: BenefitMoreSustainableIcon,
      description: t("page-staking-benefits-3-description"),
      ctaLabel: t("page-staking-benefits-3-link"),
      href: "/energy-consumption/",
    },
  ]

  // Custom staking-option palette; these box washes and tag colors are unique
  // to the staking pages (tokens in src/styles/semantic-tokens.css).
  const stakingOptions: {
    title: string
    titleColor: string
    boxClasses: string
    tagClasses: string
    pills: string[]
    paragraphs: React.ReactNode[]
    image: ImageProps["src"]
    imageAlt: string
    href: string
    buttonLabel: string
  }[] = [
    {
      title: t("page-staking-hierarchy-solo-h2"),
      titleColor: "text-staking-gold",
      boxClasses: "border-staking-gold/20 bg-tint-staking-gold",
      tagClasses: "bg-staking-gold/20 !text-staking-gold",
      pills: [
        t("page-staking-hierarchy-solo-pill-1"),
        t("page-staking-hierarchy-solo-pill-2"),
        t("page-staking-hierarchy-solo-pill-3"),
        t("page-staking-hierarchy-solo-pill-4"),
      ],
      paragraphs: [
        t("page-staking-hierarchy-solo-p1"),
        t("page-staking-hierarchy-solo-p2"),
        t.rich("page-staking-hierarchy-solo-p3", {
          a: (chunks) => <InlineLink href="/staking/dvt/">{chunks}</InlineLink>,
        }),
      ],
      image: soloImg,
      imageAlt: "",
      href: "/staking/solo/",
      buttonLabel: t("page-staking-more-on-solo"),
    },
    {
      title: t("page-staking-hierarchy-saas-h2"),
      titleColor: "text-staking-green",
      boxClasses: "border-staking-green/20 bg-tint-staking-green",
      tagClasses: "bg-staking-green/20 !text-staking-green",
      pills: [
        t("page-staking-hierarchy-saas-pill-1"),
        t("page-staking-hierarchy-saas-pill-2"),
        t("page-staking-hierarchy-saas-pill-3"),
      ],
      paragraphs: [
        t("page-staking-hierarchy-saas-p1"),
        t("page-staking-hierarchy-saas-p2"),
        t("page-staking-hierarchy-saas-p3"),
      ],
      image: saasImg,
      imageAlt: "",
      href: "/staking/saas/",
      buttonLabel: t("page-staking-more-on-saas"),
    },
    {
      title: t("page-staking-hierarchy-pools-h2"),
      titleColor: "text-staking-blue",
      boxClasses: "border-staking-blue/20 bg-tint-staking-blue",
      tagClasses: "bg-staking-blue/20 !text-staking-blue",
      pills: [
        t("page-staking-hierarchy-pools-pill-1"),
        t("page-staking-hierarchy-pools-pill-2"),
        t("page-staking-hierarchy-pools-pill-3"),
        t("page-staking-hierarchy-pools-pill-4"),
      ],
      paragraphs: [
        t("page-staking-hierarchy-pools-p1"),
        t.rich("page-staking-hierarchy-pools-p2", {
          a: (chunks) => (
            <TooltipLink href="/glossary/#erc-20">{chunks}</TooltipLink>
          ),
        }),
        t.rich("page-staking-hierarchy-pools-p3", {
          a: (chunks) => (
            <TooltipLink href="/glossary/#wallet">{chunks}</TooltipLink>
          ),
        }),
        t("page-staking-hierarchy-pools-p4"),
      ],
      image: poolsImg,
      imageAlt: "",
      href: "/staking/pools/",
      buttonLabel: t("page-staking-more-on-pools"),
    },
    {
      title: t("page-staking-hierarchy-cex-h2"),
      titleColor: "text-staking-red",
      boxClasses: "border-staking-red/20 bg-tint-staking-red",
      tagClasses: "bg-staking-red/20 !text-staking-red",
      pills: [
        t("page-staking-hierarchy-cex-pill-1"),
        t("page-staking-hierarchy-cex-pill-2"),
      ],
      paragraphs: [
        t("page-staking-hierarchy-cex-p1"),
        t("page-staking-hierarchy-cex-p2"),
        t.rich("page-staking-hierarchy-cex-p3", {
          link1: (chunks) => (
            <TooltipLink href="/glossary/#key">{chunks}</TooltipLink>
          ),
          link2: (chunks) => <InlineLink href="/wallets/">{chunks}</InlineLink>,
        }),
      ],
      image: cexImg,
      imageAlt: "",
      // There is no CEX page; the pools page covers custodial products in this section
      href: "/staking/pools/#opaque-pooled-products",
      buttonLabel: t("page-staking-more-on-cex"),
    },
  ]

  const comparisonColumns: {
    area: string
    title: string
    Glyph: React.ElementType
    glyphClasses: string
    rewards: React.ReactNode[]
    risks: React.ReactNode[]
    requirements: React.ReactNode[]
    href: string
    buttonLabel: string
  }[] = [
    {
      area: "solo",
      title: t("page-staking-dropdown-solo"),
      Glyph: Cpu,
      glyphClasses: "bg-staking-gold/20 text-staking-gold",
      rewards: [
        t("page-staking-section-comparison-solo-rewards-li1"),
        t("page-staking-section-comparison-solo-rewards-li2"),
        t("page-staking-section-comparison-solo-rewards-li3"),
      ],
      risks: [
        t("page-staking-section-comparison-solo-risks-li1"),
        t("page-staking-section-comparison-solo-risks-li2"),
        t("page-staking-section-comparison-solo-risks-li3"),
        t("page-staking-section-comparison-solo-risks-li4"),
      ],
      requirements: [
        t.rich("page-staking-section-comparison-solo-requirements-li2", {
          link1: (chunks) => (
            <TooltipLink href="/glossary/#execution-client">
              {chunks}
            </TooltipLink>
          ),
          link2: (chunks) => (
            <TooltipLink href="/glossary/#consensus-client">
              {chunks}
            </TooltipLink>
          ),
        }),
        t.rich("page-staking-section-comparison-solo-requirements-li3", {
          a: (chunks) => (
            <InlineLink href="https://hoodi.launchpad.ethereum.org">
              {chunks}
            </InlineLink>
          ),
        }),
      ],
      href: "/staking/solo/",
      buttonLabel: t("page-staking-more-on-solo"),
    },
    {
      area: "saas",
      title: t("page-staking-hierarchy-saas-h2"),
      Glyph: Cloud,
      glyphClasses: "bg-staking-green/20 text-staking-green",
      rewards: [
        t("page-staking-section-comparison-saas-rewards-li1"),
        t("page-staking-section-comparison-saas-rewards-li2"),
      ],
      risks: [
        t("page-staking-section-comparison-saas-risks-li1"),
        t("page-staking-section-comparison-saas-risks-li2"),
      ],
      requirements: [
        t("page-staking-section-comparison-saas-requirements-li1"),
        t("page-staking-section-comparison-saas-requirements-li2"),
        t("page-staking-section-comparison-saas-requirements-li3"),
      ],
      href: "/staking/saas/",
      buttonLabel: t("page-staking-more-on-saas"),
    },
    {
      area: "pool",
      title: t("page-staking-hierarchy-pools-h2"),
      Glyph: Droplets,
      glyphClasses: "bg-staking-blue/20 text-staking-blue",
      rewards: [
        t("page-staking-section-comparison-pools-rewards-li1"),
        t.rich("page-staking-section-comparison-pools-rewards-li2", {
          a: (chunks) => (
            <TooltipLink href="/glossary/#liquidity-tokens">
              {chunks}
            </TooltipLink>
          ),
        }),
        t.rich("page-staking-section-comparison-pools-rewards-li3", {
          a: (chunks) => (
            <TooltipLink href="/glossary/#defi">{chunks}</TooltipLink>
          ),
        }),
      ],
      risks: [
        t.rich("page-staking-section-comparison-pools-risks-li2", {
          a: (chunks) => (
            <TooltipLink href="/glossary/#smart-contract">{chunks}</TooltipLink>
          ),
        }),
      ],
      requirements: [
        t("page-staking-section-comparison-pools-requirements-li1"),
        t("page-staking-section-comparison-pools-requirements-li2"),
      ],
      href: "/staking/pools/",
      buttonLabel: t("page-staking-more-on-pools"),
    },
  ]

  const glanceColumns = [
    t("page-staking-glance-col-approach"),
    t("page-staking-glance-col-your-keys"),
    t("page-staking-glance-col-your-hardware"),
    t("page-staking-glance-col-middleware"),
    t("page-staking-glance-col-who-pays"),
    t("page-staking-glance-col-minimum-eth"),
  ]

  const glanceRows: {
    title: string
    Glyph: React.ElementType
    cells: { level: IndicatorLevel; text: string }[]
  }[] = [
    {
      title: t("page-staking-dropdown-solo"),
      Glyph: Cpu,
      cells: [
        { level: "good", text: t("page-staking-glance-home-keys") },
        { level: "good", text: t("page-staking-glance-home-hardware") },
        { level: "good", text: t("page-staking-glance-home-middleware") },
        { level: "good", text: t("page-staking-glance-home-who-pays") },
        { level: "poor", text: t("page-staking-glance-home-minimum-eth") },
      ],
    },
    {
      title: t("page-staking-glance-bonded-title"),
      Glyph: Workflow,
      cells: [
        { level: "meh", text: t("page-staking-glance-bonded-keys") },
        { level: "good", text: t("page-staking-glance-bonded-hardware") },
        { level: "meh", text: t("page-staking-glance-bonded-middleware") },
        { level: "meh", text: t("page-staking-glance-bonded-who-pays") },
        { level: "meh", text: t("page-staking-glance-bonded-minimum-eth") },
      ],
    },
    {
      title: t("page-staking-hierarchy-saas-h2"),
      Glyph: Cloud,
      cells: [
        { level: "meh", text: t("page-staking-glance-delegated-keys") },
        { level: "meh", text: t("page-staking-glance-delegated-hardware") },
        { level: "meh", text: t("page-staking-glance-delegated-middleware") },
        { level: "meh", text: t("page-staking-glance-delegated-who-pays") },
        { level: "poor", text: t("page-staking-glance-delegated-minimum-eth") },
      ],
    },
    {
      title: t("page-staking-hierarchy-pools-h2"),
      Glyph: Droplets,
      cells: [
        { level: "meh", text: t("page-staking-glance-pools-keys") },
        { level: "meh", text: t("page-staking-glance-pools-hardware") },
        { level: "meh", text: t("page-staking-glance-pools-middleware") },
        { level: "meh", text: t("page-staking-glance-pools-who-pays") },
        { level: "good", text: t("page-staking-glance-pools-minimum-eth") },
      ],
    },
    {
      title: t("page-staking-hierarchy-cex-h2"),
      Glyph: CircleDotDashed,
      cells: [
        { level: "poor", text: t("page-staking-glance-cex-keys") },
        { level: "poor", text: t("page-staking-glance-cex-hardware") },
        { level: "poor", text: t("page-staking-glance-cex-middleware") },
        { level: "poor", text: t("page-staking-glance-cex-who-pays") },
        { level: "good", text: t("page-staking-glance-cex-minimum-eth") },
      ],
    },
  ]

  const dropdownLinks = buildTopicDropdown(staking.dropdown, t, "Clicked")

  const tocItems = {
    whatIsStaking: {
      id: "what-is-staking",
      title: t("page-staking-section-what-title"),
    },
    whyStakeYourEth: {
      id: "why-stake-your-eth",
      title: t("page-staking-section-why-title"),
    },
    howToStakeYourEth: {
      id: "how-to-stake-your-eth",
      title: t("page-staking-toc-how-to-stake-your-eth"),
    },
    comparisonOfOptions: {
      id: "comparison-of-options",
      title: t("page-staking-toc-comparison-of-options"),
    },
    joinTheCommunity: {
      id: "join-the-community",
      title: t("page-staking-join-community"),
    },
    faq: {
      id: "faq",
      title: t("page-staking-faq-title"),
    },
    further: {
      id: "further",
      title: t("page-staking-toc-further"),
    },
  } as const

  const tocArray = Object.keys(tocItems).map((key) => {
    const { id, title } = tocItems[key as keyof typeof tocItems]
    return { title, url: "#" + id }
  })

  return (
    <>
      <StakingPageJsonLD
        locale={locale}
        lastEditDate={lastEditDate}
        contributors={contributors}
      />

      <ContentLayout
        tocItems={tocArray}
        contributors={contributors}
        lastEditLocaleTimestamp={lastEditLocaleTimestamp}
        dropdownLinks={dropdownLinks}
        heroSection={
          <PageHero
            breadcrumbs={{ slug: "staking" }}
            heroImg={heroImg}
            title={t("page-staking-hero-header")}
            description={
              <>
                {t("page-staking-hero-subtitle")}
                <div className="mt-space-3x">
                  <StakingStatsBox data={data} />
                </div>
              </>
            }
          />
        }
      >
        <I18nProvider locale={locale} messages={clientMessages}>
          {/* TODO: review this alert and its copy in public/content/staking/solo/index.md after January 26, 2027 (client deadlines passed), after Izar activation, and when the stakers' guide ships */}
          <Alert variant="warning" id="validator-notice">
            <AlertContent>
              <AlertTitle size="lg">
                {t("page-staking-validator-notice-title", {
                  month: formatDateTime(noticeLocale, SLASHING_PAUSE_AT, {
                    month: "long",
                    year: "numeric",
                  }),
                })}
              </AlertTitle>
              <AlertDescription>
                <UnorderedList>
                  <ListItem>
                    {t.rich("page-staking-validator-notice-slashing-pause", {
                      deadline: formatDeadline(SLASHING_PAUSE_AT),
                      day: formatDay(SLASHING_PAUSE_AT),
                      strong: Strong,
                      a: (chunks) => (
                        <InlineLink href="https://blog.ethereum.org/2026/12/29/cl-upgrade-jan727">
                          {chunks}
                        </InlineLink>
                      ),
                      guide: (chunks) => (
                        <InlineLink href="https://pq.ethereum.org/for-you/#operators-7-jan">
                          {chunks}
                        </InlineLink>
                      ),
                    })}
                  </ListItem>
                  <ListItem>
                    {t.rich("page-staking-validator-notice-glamsterdam", {
                      deadline: formatDeadline(GLAMSTERDAM_MAINNET_AT),
                      day: formatDay(GLAMSTERDAM_MAINNET_AT),
                      strong: Strong,
                      a: (chunks) => (
                        <InlineLink href="/roadmap/glamsterdam/">
                          {chunks}
                        </InlineLink>
                      ),
                      guide: (chunks) => (
                        <InlineLink href="https://pq.ethereum.org/for-you/#operators-26-jan">
                          {chunks}
                        </InlineLink>
                      ),
                    })}
                  </ListItem>
                  <ListItem>
                    {t.rich("page-staking-validator-notice-not-live", {
                      strong: Strong,
                      guide: (chunks) => (
                        <InlineLink href="https://pq.ethereum.org/for-you/#stakers">
                          {chunks}
                        </InlineLink>
                      ),
                    })}
                  </ListItem>
                  <ListItem>
                    {t.rich("page-staking-validator-notice-credentials", {
                      strong: Strong,
                      a: (chunks) => (
                        <InlineLink href="/developers/docs/consensus-mechanisms/pos/withdrawal-credentials/">
                          {chunks}
                        </InlineLink>
                      ),
                    })}
                  </ListItem>
                  <ListItem>
                    {t.rich("page-staking-validator-notice-one-machine", {
                      strong: Strong,
                    })}
                  </ListItem>
                  <ListItem>
                    {t.rich("page-staking-validator-notice-scams", {
                      strong: Strong,
                    })}
                  </ListItem>
                  <ListItem>
                    {t.rich("page-staking-validator-notice-holders", {
                      day: formatDay(SLASHING_PAUSE_AT),
                      strong: Strong,
                    })}
                  </ListItem>
                </UnorderedList>
                <p>
                  <InlineLink href="https://pq.ethereum.org/for-you/#run">
                    {t("page-staking-validator-notice-link")}
                  </InlineLink>
                </p>
              </AlertDescription>
            </AlertContent>
          </Alert>

          <Section id={tocItems.whatIsStaking.id}>
            <h2>{tocItems.whatIsStaking.title}</h2>
            <p>{t("page-staking-section-what-p1")}</p>
            <p>
              {t.rich("page-staking-section-what-p2", {
                a: (chunks) => <InlineLink href="/">{chunks}</InlineLink>,
              })}
            </p>
            <p>{t("page-staking-section-what-p3")}</p>
          </Section>

          <Section id={tocItems.whyStakeYourEth.id}>
            <h2>{tocItems.whyStakeYourEth.title}</h2>
            <Grid columns={3}>
              {benefits.map(({ title, description, Icon, ctaLabel, href }) => (
                <Card key={title} href={href}>
                  <CardContent>
                    <CardIconContainer>
                      <Icon className="text-primary" />
                    </CardIconContainer>
                    <CardTitle>{title}</CardTitle>
                    <CardParagraph>{description}</CardParagraph>
                    {href && ctaLabel && (
                      <CardLinkFake>{ctaLabel}</CardLinkFake>
                    )}
                  </CardContent>
                </Card>
              ))}
            </Grid>
          </Section>

          <Section id={tocItems.howToStakeYourEth.id}>
            <h2>{tocItems.howToStakeYourEth.title}</h2>
            <p>{t("page-staking-section-how-to-p1")}</p>
            <p>{t("page-staking-section-how-to-p2")}</p>
            <div className="flex flex-col gap-8 py-space" data-flow="skip">
              {stakingOptions.map(
                ({
                  title,
                  titleColor,
                  boxClasses,
                  tagClasses,
                  pills,
                  paragraphs,
                  image,
                  imageAlt,
                  href,
                  buttonLabel,
                }) => (
                  <div
                    key={title}
                    className={cn(
                      "flex flex-col gap-6 rounded-4xl border p-6 md:p-12",
                      boxClasses
                    )}
                  >
                    <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex flex-col gap-4">
                        <h3 className={cn("text-h2", titleColor)}>{title}</h3>
                        <div className="flex flex-wrap gap-2">
                          {pills.map((pill) => (
                            <Tag
                              key={pill}
                              status="normal"
                              variant="subtle"
                              size="small"
                              className={tagClasses}
                            >
                              {pill}
                            </Tag>
                          ))}
                        </div>
                      </div>
                      <Image
                        src={image}
                        alt={imageAlt}
                        className="h-40 w-auto max-w-full self-center object-contain"
                      />
                    </div>
                    <div className="flex flex-col gap-4">
                      {paragraphs.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>
                    <ButtonLink href={href} className="w-fit">
                      {buttonLabel}
                    </ButtonLink>
                  </div>
                )
              )}
            </div>
            <p>{t.rich("page-staking-hierarchy-subtext", { em: Emphasis })}</p>
          </Section>

          <HR variant="narrow" />

          <Section id={tocItems.comparisonOfOptions.id}>
            <h2>{tocItems.comparisonOfOptions.title}</h2>
            <p>{t("page-staking-section-comparison-subtitle")}</p>

            <div
              className={cn(
                "grid auto-cols-fr auto-rows-[minmax(0,auto)] gap-x-1",
                // Sub-header label rows
                "**:[h4]:mb-space **:[h4]:border-b **:[h4]:border-body **:[h4]:bg-background-highlight **:[h4]:p-4 **:[h4]:text-base",
                // Full-width text-centered button links
                "**:data-[label=button-link]:w-full **:data-[label=button-link]:text-center",
                // Mobile: stack the three columns with space between them
                "[grid-template-areas:'solo-title''solo-rewards''solo-risks''solo-reqs''solo-cta''saas-title''saas-rewards''saas-risks''saas-reqs''saas-cta''pool-title''pool-rewards''pool-risks''pool-reqs''pool-cta']",
                // Desktop: aligned three-column comparison
                "xl:gap-y-0 xl:[grid-template-areas:'solo-title_saas-title_pool-title''solo-rewards_saas-rewards_pool-rewards''solo-risks_saas-risks_pool-risks''solo-reqs_saas-reqs_pool-reqs''solo-cta_saas-cta_pool-cta']",
                "**:has-data-[label=button-link]:mt-space **:has-data-[label=button-link]:max-xl:pb-space-3x!"
              )}
            >
              {comparisonColumns.map(
                ({
                  area,
                  title,
                  Glyph,
                  glyphClasses,
                  rewards,
                  risks,
                  requirements,
                  href,
                  buttonLabel,
                }) => (
                  <Fragment key={area}>
                    <div
                      className="flex items-center gap-4 border-b border-body bg-background-highlight p-4"
                      style={{ gridArea: `${area}-title` }}
                    >
                      <div
                        className={cn(
                          "flex size-12 shrink-0 items-center justify-center rounded-full",
                          glyphClasses
                        )}
                      >
                        <Glyph className="size-7" />
                      </div>
                      <h3 className="text-2xl">{title}</h3>
                    </div>
                    <div style={{ gridArea: `${area}-rewards` }}>
                      <h4>
                        {t("page-staking-section-comparison-rewards-title")}
                      </h4>
                      <UnorderedList className="pe-4 text-sm">
                        {rewards.map((item, idx) => (
                          <ListItem key={idx}>{item}</ListItem>
                        ))}
                      </UnorderedList>
                    </div>
                    <div style={{ gridArea: `${area}-risks` }}>
                      <h4>
                        {t("page-staking-section-comparison-risks-title")}
                      </h4>
                      <UnorderedList className="pe-4 text-sm">
                        {risks.map((item, idx) => (
                          <ListItem key={idx}>{item}</ListItem>
                        ))}
                      </UnorderedList>
                    </div>
                    <div style={{ gridArea: `${area}-reqs` }}>
                      <h4>
                        {t(
                          "page-staking-section-comparison-requirements-title"
                        )}
                      </h4>
                      <UnorderedList className="pe-4 text-sm">
                        {requirements.map((item, idx) => (
                          <ListItem key={idx}>{item}</ListItem>
                        ))}
                      </UnorderedList>
                    </div>
                    <div style={{ gridArea: `${area}-cta` }} className="px-2">
                      <ButtonLink href={href}>{buttonLabel}</ButtonLink>
                    </div>
                  </Fragment>
                )
              )}
            </div>

            <h3 className="mt-space-2x">{t("page-staking-glance-title")}</h3>
            <p>{t("page-staking-glance-description")}</p>
            {/* `contain-inline-size` stops the table's min-width leaking out as an
                intrinsic minimum, which would stop the article shrinking and push
                the ToC aside off-screen just above the lg breakpoint */}
            <div className="w-full overflow-x-auto contain-inline-size">
              <table className="w-full min-w-200 border-collapse overflow-hidden rounded-base">
                <thead>
                  <tr className="border-b border-body bg-background-highlight">
                    {glanceColumns.map((column) => (
                      <th
                        key={column}
                        className="p-4 text-start align-bottom text-sm font-black"
                      >
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {glanceRows.map(({ title, Glyph, cells }) => (
                    <tr
                      key={title}
                      className="border-body bg-background-highlight not-last:border-b"
                    >
                      <td className="p-4 align-top">
                        <div className="flex flex-col gap-2">
                          <Glyph className="size-8 text-primary" />
                          <span className="font-black">{title}</span>
                        </div>
                      </td>
                      {cells.map(({ level, text }, idx) => (
                        <td key={idx} className="p-4 align-top text-sm">
                          <div className="flex flex-col gap-2">
                            <Indicator level={level} />
                            <span>{text}</span>
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              {t.rich("page-staking-glance-restaking", {
                a: (chunks) => (
                  <InlineLink href="/restaking/">{chunks}</InlineLink>
                ),
                strong: Strong,
              })}
            </p>
          </Section>

          <HR variant="narrow" />

          <StakingCommunityCallout id={tocItems.joinTheCommunity.id} />

          <Section id={tocItems.faq.id}>
            <h2>{tocItems.faq.title}</h2>
            <AccordionContainer>
              <ExpandableCard title={t("page-staking-faq-4-question")}>
                <p>{t("page-staking-faq-4-answer-p1")}</p>
                <p>{t("page-staking-faq-4-answer-p2")}</p>
                <p>{t("page-staking-faq-4-answer-p3")}</p>
                <ButtonLink className="self-start" href="/roadmap/merge/">
                  {t("page-upgrades-merge-btn")}
                </ButtonLink>
              </ExpandableCard>
              <ExpandableCard title={t("page-staking-faq-5-question")}>
                <p>{t("page-staking-faq-5-answer-p1")}</p>
                <p>{t("page-staking-faq-5-answer-p2")}</p>
                <ButtonLink className="self-start" href="/staking/withdrawals/">
                  {t("page-staking-faq-5-answer-link")}
                </ButtonLink>
              </ExpandableCard>
              <ExpandableCard title={t("page-staking-faq-6-question")}>
                <p>{t("page-staking-faq-6-answer-p1")}</p>
                <p>{t("page-staking-faq-6-answer-p2")}</p>
              </ExpandableCard>
              <ExpandableCard title={t("page-staking-faq-7-question")}>
                <p>{t("page-staking-faq-7-answer-p1")}</p>
                <p>{t("page-staking-faq-7-answer-p2")}</p>
              </ExpandableCard>
              <ExpandableCard title={t("page-staking-faq-1-question")}>
                {t.rich("page-staking-faq-1-answer", { em: Emphasis })}
              </ExpandableCard>
              <ExpandableCard title={t("page-staking-faq-2-question")}>
                {t("page-staking-faq-2-answer")}
              </ExpandableCard>
              <ExpandableCard title={t("page-staking-faq-3-question")}>
                <p>{t("page-staking-faq-3-answer-p1")}</p>
                <p>
                  {t.rich("page-staking-faq-3-answer-p2", {
                    a: (chunks) => (
                      <InlineLink href="/staking/pools/">{chunks}</InlineLink>
                    ),
                  })}
                </p>
              </ExpandableCard>
              <ExpandableCard title={t("page-staking-faq-8-question")}>
                <p>{t("page-staking-faq-8-answer-p1")}</p>
                <ButtonLink className="self-start" href="/restaking/">
                  {t("page-staking-faq-8-answer-link")}
                </ButtonLink>
              </ExpandableCard>
            </AccordionContainer>
          </Section>

          <Section id={tocItems.further.id}>
            <h2>{tocItems.further.title}</h2>
            <UnorderedList>
              <ListItem>
                <InlineLink href="/roadmap/pectra/">
                  {t("page-staking-further-reading-1-link")}
                </InlineLink>
              </ListItem>
              <ListItem>
                <InlineLink href="https://notes.ethereum.org/9l707paQQEeI-GPzVK02lA?view#">
                  {t("page-staking-further-reading-2-link")}
                </InlineLink>{" "}
                -{" "}
                <i>
                  {t("page-staking-further-reading-author-vitalik-buterin")}
                </i>
              </ListItem>
              <ListItem>
                <InlineLink href="https://eth2book.info/latest/">
                  {t("page-staking-further-reading-4-link")}
                </InlineLink>{" "}
                - <i>{t("page-staking-further-reading-4-author")}</i>
              </ListItem>
              <ListItem>
                <InlineLink href="https://www.attestant.io/posts/">
                  {t("page-staking-further-reading-6-link")}
                </InlineLink>
              </ListItem>
              <ListItem>
                <InlineLink href="https://beaconcha.in/education">
                  {t("page-staking-further-reading-8-link")}
                </InlineLink>
              </ListItem>
              <ListItem>
                <InlineLink href="https://launchpad.ethereum.org/en/faq">
                  {t("page-staking-further-reading-9-link")}
                </InlineLink>
              </ListItem>
              <ListItem>
                <InlineLink href="https://ethstaker.gitbook.io/ethstaker-knowledge-base/">
                  {t("page-staking-further-reading-10-link")}
                </InlineLink>
              </ListItem>
            </UnorderedList>
          </Section>
        </I18nProvider>
      </ContentLayout>
    </>
  )
}

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>
}) {
  const params = await props.params
  const { locale } = params

  const t = await getTranslations("page-staking")

  return await getMetadata({
    locale,
    slug: ["staking"],
    title: t("page-staking-meta-title"),
    description: t("page-staking-meta-description"),
    image: "/images/upgrades/upgrade_rhino.png",
  })
}

export default Page
