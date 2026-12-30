import type { LucideIcon } from "lucide-react"
import {
  AppWindow,
  CircleCheck,
  Coins,
  Layers,
  Network,
  Server,
  ShieldCheck,
  TriangleAlert,
  User,
  Wallet,
} from "lucide-react"
import { getTranslations } from "next-intl/server"
import type { ReactNode } from "react"

import type { Lang, MetricReturnData, ToCItem } from "@/lib/types"

import BigNumber from "@/components/BigNumber"
import PathwayCard from "@/components/cards/pathway-card"
import PageHero from "@/components/Hero/PageHero"
import { Image } from "@/components/Image"
import { Strong } from "@/components/IntlStringElements"
import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from "@/components/ui/alert"
import Blockquote from "@/components/ui/blockquote"
import { ButtonLink } from "@/components/ui/buttons/Button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardIconContainer,
  CardLinkFake,
  CardParagraph,
  CardTitle,
} from "@/components/ui/card"
import { Grid } from "@/components/ui/grid"
import Link from "@/components/ui/Link"
import { ListItem, UnorderedList } from "@/components/ui/list"
import { Section } from "@/components/ui/section"

import { cn } from "@/lib/utils/cn"
import { getAppPageContributorInfo } from "@/lib/utils/contributors"
import { getMetadata } from "@/lib/utils/metadata"
import {
  formatLargeUSD,
  numberFormat,
  numberToPercent,
} from "@/lib/utils/numbers"
import { createPageTracking } from "@/lib/utils/pageTracking"

import LegacyAnchorRedirect from "./_components/legacy-anchor-redirect"
import PageJsonLD from "./page-jsonld"

import { ContentLayout } from "@/layouts/ContentLayout"
import {
  getStakedPercentageData,
  getTotalEthStakedData,
  getTotalValueSecuredData,
} from "@/lib/data"
import baitedHookImg from "@/public/images/security/friends-inspecting-coin-baited-hook.png"
import engravingBackupImg from "@/public/images/security/person-engraving-steel-seed-backup-with-cat.png"
import securityKeyLaptopImg from "@/public/images/security/person-plugging-security-key-into-laptop-with-dog.png"
import heroImg from "@/public/images/security/team-guarding-eth-diamond-with-key-and-magnifier.png"

const SUMMARY_ID = "summary"

const DUNE = { sourceName: "Dune Analytics", sourceUrl: "https://dune.com/" }
const ULTRASOUND = {
  sourceName: "ultrasound.money",
  sourceUrl: "https://ultrasound.money/",
}

const hasValue = (
  metric: MetricReturnData | null | undefined
): metric is { value: number; timestamp?: number } =>
  !!metric && "value" in metric

const Page = async (props: { params: Promise<{ locale: Lang }> }) => {
  const { locale } = await props.params
  const t = await getTranslations("page-security")

  const [
    { contributors, lastEditDate, lastEditLocaleTimestamp },
    totalEthStaked,
    stakedPercentage,
    valueSecured,
  ] = await Promise.all([
    getAppPageContributorInfo("security", locale),
    getTotalEthStakedData(),
    getStakedPercentageData(),
    getTotalValueSecuredData(),
  ])

  const sections = {
    keys: {
      id: "when-someone-else-holds-the-keys",
      title: t("page-security-keys-title"),
    },
    verify: {
      id: "security-you-can-check",
      title: t("page-security-verify-title"),
    },
    how: {
      id: "how-ethereum-is-secured",
      title: t("page-security-how-title"),
    },
    walkaway: {
      id: "the-walkaway-test",
      title: t("page-security-walkaway-title"),
    },
    layers: {
      id: "who-keeps-you-safe",
      title: t("page-security-layers-title"),
    },
    future: {
      id: "preparing-for-quantum-computers-and-ai",
      title: t("page-security-future-title"),
    },
    shared: {
      id: "security-is-a-team-effort",
      title: t("page-security-shared-title"),
    },
    gettingStarted: {
      id: "getting-started",
      title: t("page-security-getting-started-title"),
    },
  }

  const tocItems: ToCItem[] = Object.values(sections).map(({ id, title }) => ({
    title,
    url: `#${id}`,
  }))

  const { track, linkTo } = createPageTracking("security")

  const howCards: {
    id: string
    icon: ReactNode
    title: string
    description: string
  }[] = [
    {
      id: "nodes",
      icon: <Server />,
      title: t("page-security-how-card-1-title"),
      description: t("page-security-how-card-1-description"),
    },
    {
      id: "staking",
      icon: <Coins />,
      title: t("page-security-how-card-2-title"),
      description: t("page-security-how-card-2-description"),
    },
    {
      id: "clients",
      icon: <Layers />,
      title: t("page-security-how-card-3-title"),
      description: t("page-security-how-card-3-description"),
    },
  ]

  const metrics = [
    hasValue(totalEthStaked) && {
      id: "staked",
      value: t("page-security-metric-value-eth", {
        value: numberFormat(locale, {
          notation: "compact",
          maximumSignificantDigits: 3,
        }).format(totalEthStaked.value),
      }),
      lastUpdated: totalEthStaked.timestamp,
      label: t("page-security-metric-staked-description"),
      ...DUNE,
    },
    hasValue(stakedPercentage) && {
      id: "staked-percentage",
      value: numberToPercent(stakedPercentage.value, locale),
      lastUpdated: stakedPercentage.timestamp,
      label: t("page-security-metric-staked-percentage-description"),
      ...DUNE,
    },
    hasValue(valueSecured) && {
      id: "value-secured",
      value: formatLargeUSD(valueSecured.value, locale),
      lastUpdated: valueSecured.timestamp,
      label: t("page-security-metric-value-secured-description"),
      ...ULTRASOUND,
    },
  ].filter((metric) => !!metric)

  // Ordered from the reader down to the protocol: losses concentrate at the top
  const layers: {
    id: string
    icon: LucideIcon
    /** Tinted icon tile, color-coded per layer */
    tile: string
    title: string
    description: string
    href: string
    cta: string
  }[] = [
    {
      id: "you",
      icon: User,
      tile: "text-accent-c bg-accent-c/10",
      title: t("page-security-layer-you-title"),
      description: t("page-security-layer-you-description"),
      href: "/security/online/",
      cta: t("page-security-layer-you-cta"),
    },
    {
      id: "wallet",
      icon: Wallet,
      tile: "text-accent-b bg-accent-b/10",
      title: t("page-security-layer-wallet-title"),
      description: t("page-security-layer-wallet-description"),
      href: "/security/ethereum/",
      cta: t("page-security-layer-wallet-cta"),
    },
    {
      id: "apps",
      icon: AppWindow,
      tile: "text-accent-a bg-accent-a/10",
      title: t("page-security-layer-apps-title"),
      description: t("page-security-layer-apps-description"),
      href: "/security/scams/",
      cta: t("page-security-layer-apps-cta"),
    },
    {
      id: "network",
      icon: Network,
      tile: "text-primary bg-primary/10",
      title: t("page-security-layer-network-title"),
      description: t("page-security-layer-network-description"),
      href: "/run-a-node/",
      cta: t("page-security-layer-network-cta"),
    },
    {
      id: "protocol",
      icon: ShieldCheck,
      tile: "text-success bg-success/10",
      title: t("page-security-layer-protocol-title"),
      description: t("page-security-layer-protocol-description"),
      href: "/roadmap/security/",
      cta: t("page-security-layer-protocol-cta"),
    },
  ]

  const sharedEfforts = [
    { id: "1ts", href: "/reports/trillion-dollar-security/", name: "1TS" },
    { id: "wallets", href: "https://walletbeat.eth.limo", name: "Walletbeat" },
    {
      id: "apps",
      href: "/developers/docs/smart-contracts/security/",
      name: "Smart contract security",
    },
    { id: "seal", href: "https://securityalliance.org", name: "SEAL" },
    { id: "bug-bounty", href: "/bug-bounty/", name: "Bug bounty" },
    { id: "nodes", href: "/run-a-node/", name: "Run a node" },
  ]

  return (
    <>
      <PageJsonLD
        locale={locale}
        lastEditDate={lastEditDate}
        contributors={contributors}
      />
      <LegacyAnchorRedirect />

      <ContentLayout
        heroSection={
          <PageHero
            breadcrumbs={{ slug: "security" }}
            heroImg={heroImg}
            title={t("page-security-title")}
            description={t("page-security-hero-description")}
            buttons={[
              {
                content: t("page-security-hero-cta"),
                href: `#${SUMMARY_ID}`,
              },
            ]}
          />
        }
        tocItems={tocItems}
        contributors={contributors}
        lastEditLocaleTimestamp={lastEditLocaleTimestamp}
        variant="narrow"
      >
        <Section id={SUMMARY_ID}>
          <Card size="lg">
            <CardContent>
              <CardTitle size="lg" asChild>
                <h2>{t("page-security-summary-title")}</h2>
              </CardTitle>
              <UnorderedList className="mb-0">
                {[1, 2, 3, 4, 5].map((n) => (
                  <ListItem key={n}>
                    {t.rich(`page-security-summary-item-${n}`, {
                      strong: Strong,
                    })}
                  </ListItem>
                ))}
              </UnorderedList>
            </CardContent>
          </Card>
        </Section>

        <Section id={sections.keys.id}>
          <h2>{sections.keys.title}</h2>
          <p>{t("page-security-keys-description-1")}</p>
          <p>{t("page-security-keys-description-2")}</p>
          <UnorderedList>
            {[1, 2, 3].map((n) => (
              <ListItem key={n}>
                {t.rich(`page-security-keys-list-${n}`, { strong: Strong })}
              </ListItem>
            ))}
          </UnorderedList>
          <p>
            {t.rich("page-security-keys-description-3", { strong: Strong })}
          </p>
          <Blockquote cite="https://ethereum.org/foundation/mandate/#iv-technical-pillar">
            <p className="text-pretty">{t("page-security-mandate-quote-1")}</p>
            <p className="text-pretty">{t("page-security-mandate-quote-2")}</p>
            <p className="italic">
              &mdash;{" "}
              <Link
                href="/foundation/mandate/#iv-technical-pillar"
                customEventOptions={track(sections.keys.id, "Mandate")}
              >
                {t("page-security-mandate-source")}
              </Link>
            </p>
          </Blockquote>
        </Section>

        <Section id={sections.verify.id}>
          <h2>{sections.verify.title}</h2>
          <p>
            {t.rich("page-security-verify-description-1", {
              a: linkTo("/open-source/", sections.verify.id, "Open source"),
            })}
          </p>
          <p>
            {t.rich("page-security-verify-description-2", {
              a: linkTo("/bug-bounty/", sections.verify.id, "Bug bounty"),
            })}
          </p>
          <p>
            {t.rich("page-security-verify-description-3", { strong: Strong })}
          </p>
        </Section>

        <Section id={sections.how.id}>
          <h2>{sections.how.title}</h2>
          <p>{t("page-security-how-description")}</p>
          <Grid
            balanced={2}
            className="*:last:odd:col-span-full"
            data-flow="cta"
          >
            {howCards.map(({ id, icon, title, description }) => (
              <Card key={id}>
                <CardHeader>
                  <CardIconContainer>{icon}</CardIconContainer>
                </CardHeader>
                <CardContent>
                  <CardTitle asChild>
                    <h3>{title}</h3>
                  </CardTitle>
                  <CardParagraph>{description}</CardParagraph>
                </CardContent>
              </Card>
            ))}
          </Grid>
          {metrics.length > 0 && (
            <Card className="my-space-2x">
              <CardContent>
                <Grid
                  columns={3}
                  size="narrow"
                  className="*:max-w-64 *:py-0 **:data-[label=value]:text-primary"
                >
                  {metrics.map(({ id, label, ...metric }) => (
                    <BigNumber key={id} {...metric}>
                      {label}
                    </BigNumber>
                  ))}
                </Grid>
              </CardContent>
            </Card>
          )}
          <p>{t.rich("page-security-track-record", { strong: Strong })}</p>
        </Section>

        <Section id={sections.walkaway.id}>
          <h2>{sections.walkaway.title}</h2>
          <p>
            {t.rich("page-security-walkaway-description-1", {
              strong: Strong,
            })}
          </p>
          <h3>{t("page-security-walkaway-rules-title")}</h3>
          <p>
            {t.rich("page-security-walkaway-rules-description-1", {
              a: linkTo(
                "/developers/docs/consensus-mechanisms/pos/attack-and-defense/",
                sections.walkaway.id,
                "Attack and defense"
              ),
            })}
          </p>
          <p>
            {t.rich("page-security-walkaway-rules-description-2", {
              strong: Strong,
            })}
          </p>
          <h3>{t("page-security-walkaway-users-title")}</h3>
          <p>{t("page-security-walkaway-users-description")}</p>
        </Section>

        <Section id={sections.layers.id}>
          <h2>{sections.layers.title}</h2>
          <p>{t("page-security-layers-description")}</p>
          <Grid
            balanced={2}
            className="*:last:odd:col-span-full"
            data-flow="cta"
          >
            {layers.map(
              ({ id, icon: Icon, tile, title, description, href, cta }, i) => (
                <Card
                  key={id}
                  href={href}
                  variant="ghost"
                  border
                  customEventOptions={track(sections.layers.id, id)}
                >
                  <CardHeader className="flex flex-row items-center gap-3">
                    <div
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-lg",
                        tile
                      )}
                    >
                      <Icon className="size-6" />
                    </div>
                    <CardTitle asChild>
                      <h3>
                        <span className="text-body">
                          {numberFormat(locale).format(i + 1)}.
                        </span>{" "}
                        {title}
                      </h3>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardParagraph>{description}</CardParagraph>
                  </CardContent>
                  <CardFooter>
                    <CardLinkFake withForwardArrow>{cta}</CardLinkFake>
                  </CardFooter>
                </Card>
              )
            )}
          </Grid>
          <p>
            {t.rich("page-security-layers-remember-description", {
              strong: Strong,
            })}
          </p>
        </Section>

        <Section id={sections.future.id}>
          <h2>{sections.future.title}</h2>
          <p>
            {t.rich("page-security-future-description-1", { strong: Strong })}
          </p>
          <Alert variant="success">
            <AlertIcon size="lg">
              <CircleCheck />
            </AlertIcon>
            <AlertContent>
              <AlertTitle size="lg">
                {t("page-security-future-nothing-title")}
              </AlertTitle>
              <AlertDescription>
                {t.rich("page-security-future-nothing-description", {
                  a: linkTo(
                    "/staking/#validator-notice",
                    sections.future.id,
                    "Validator notice"
                  ),
                })}
              </AlertDescription>
            </AlertContent>
          </Alert>
          <p>
            {t.rich("page-security-future-description-2", {
              a: linkTo(
                "https://pq.ethereum.org/plan/",
                sections.future.id,
                "PQAI plan"
              ),
            })}
          </p>
          <p>{t("page-security-future-description-3")}</p>
          <Alert variant="warning">
            <AlertIcon>
              <TriangleAlert />
            </AlertIcon>
            <AlertContent>
              <AlertTitle>{t("page-security-future-scam-title")}</AlertTitle>
              <AlertDescription>
                {t.rich("page-security-future-scam-description", {
                  strong: Strong,
                })}
              </AlertDescription>
            </AlertContent>
          </Alert>
          <div className="flex flex-wrap gap-4" data-flow="cta">
            <ButtonLink
              href="/roadmap/security/"
              customEventOptions={track(sections.future.id, "Roadmap")}
            >
              {t("page-security-future-cta")}
            </ButtonLink>
            <ButtonLink
              href="/roadmap/security/quantum-resistance/"
              variant="outline"
              customEventOptions={track(sections.future.id, "Quantum")}
            >
              {t("page-security-future-cta-quantum")}
            </ButtonLink>
            <ButtonLink
              href="/roadmap/security/ai-resilience/"
              variant="outline"
              customEventOptions={track(sections.future.id, "AI")}
            >
              {t("page-security-future-cta-ai")}
            </ButtonLink>
          </div>
        </Section>

        <Section id={sections.shared.id}>
          <h2>{sections.shared.title}</h2>
          <p>{t("page-security-shared-description")}</p>
          <UnorderedList>
            {sharedEfforts.map(({ id, href, name }) => (
              <ListItem key={id}>
                {t.rich(`page-security-shared-list-${id}`, {
                  strong: Strong,
                  a: linkTo(href, sections.shared.id, name),
                })}
              </ListItem>
            ))}
          </UnorderedList>
        </Section>

        <Section id={sections.gettingStarted.id}>
          <h2>{sections.gettingStarted.title}</h2>
          <p>{t("page-security-getting-started-description")}</p>
          <PathwayCard
            href="/security/ethereum/"
            title={t("page-security-pathway-ethereum-title")}
            description={t("page-security-pathway-ethereum-description")}
            badge={{ label: t("page-security-pathway-ethereum-badge") }}
            banner={<Image src={engravingBackupImg} alt="" sizes="160px" />}
          />
          <PathwayCard
            href="/security/scams/"
            title={t("page-security-pathway-scams-title")}
            description={t("page-security-pathway-scams-description")}
            banner={<Image src={baitedHookImg} alt="" sizes="160px" />}
          />
          <PathwayCard
            href="/security/online/"
            title={t("page-security-pathway-online-title")}
            description={t("page-security-pathway-online-description")}
            banner={<Image src={securityKeyLaptopImg} alt="" sizes="160px" />}
          />
        </Section>
      </ContentLayout>
    </>
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  const t = await getTranslations("page-security")

  return await getMetadata({
    locale,
    slug: ["security"],
    title: t("page-security-meta-title"),
    description: t("page-security-meta-description"),
    image: "/images/roadmap/roadmap-security.png",
  })
}

export default Page
