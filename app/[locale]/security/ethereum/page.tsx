import {
  Archive,
  ArrowLeftRight,
  CloudOff,
  Coins,
  Eye,
  Fingerprint,
  Hourglass,
  KeyRound,
  Layers,
  Lightbulb,
  MonitorSmartphone,
  PenLine,
  RotateCcw,
  ScanSearch,
  Send,
  ShieldCheck,
  Users,
  UserX,
} from "lucide-react"
import { getTranslations } from "next-intl/server"
import type { ReactNode } from "react"

import type { Lang, ToCItem } from "@/lib/types"

import PathwayCard from "@/components/cards/pathway-card"
import PageHero from "@/components/Hero/PageHero"
import { Image } from "@/components/Image"
import { Strong } from "@/components/IntlStringElements"
import {
  Alert,
  AlertContent,
  AlertIcon,
  AlertTitle,
} from "@/components/ui/alert"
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
import { Grid, type GridProps } from "@/components/ui/grid"
import { ListItem, UnorderedList } from "@/components/ui/list"
import { Section } from "@/components/ui/section"

import { getAppPageContributorInfo } from "@/lib/utils/contributors"
import { L2BEAT_SOURCE } from "@/lib/utils/l2beat"
import { getMetadata } from "@/lib/utils/metadata"
import { createPageTracking } from "@/lib/utils/pageTracking"

import PageJsonLD from "./page-jsonld"

import { ContentLayout } from "@/layouts/ContentLayout"
import baitedHookImg from "@/public/images/security/friends-inspecting-coin-baited-hook.png"
import heroImg from "@/public/images/security/person-engraving-steel-seed-backup-with-cat.png"
import guardingDiamondImg from "@/public/images/security/team-guarding-eth-diamond-with-key-and-magnifier.png"

const SUMMARY_ID = "summary"

const Page = async (props: { params: Promise<{ locale: Lang }> }) => {
  const { locale } = await props.params
  const t = await getTranslations("page-security-ethereum")

  const { contributors, lastEditDate, lastEditLocaleTimestamp } =
    await getAppPageContributorInfo("security/ethereum", locale)

  const sections = {
    phrase: {
      id: "protect-your-recovery-phrase",
      title: t("page-security-ethereum-phrase-title"),
    },
    hardware: {
      id: "use-a-hardware-wallet",
      title: t("page-security-ethereum-hardware-title"),
    },
    beyond: {
      id: "go-beyond-a-single-key",
      title: t("page-security-ethereum-beyond-title"),
    },
    sign: {
      id: "read-before-you-sign",
      title: t("page-security-ethereum-sign-title"),
    },
    approvals: {
      id: "manage-approvals-permits-and-delegations",
      title: t("page-security-ethereum-approvals-title"),
    },
    website: {
      id: "check-the-website",
      title: t("page-security-ethereum-website-title"),
    },
    networks: {
      id: "layer-2-networks-bridges-and-staking",
      title: t("page-security-ethereum-networks-title"),
    },
    privacy: {
      id: "keep-your-holdings-private",
      title: t("page-security-ethereum-privacy-title"),
    },
    next: {
      id: "whats-coming",
      title: t("page-security-ethereum-next-title"),
    },
    furtherReading: {
      id: "further-reading",
      title: t("page-security-ethereum-further-reading-title"),
    },
  }

  const tocItems: ToCItem[] = Object.values(sections).map(({ id, title }) => ({
    title,
    url: `#${id}`,
  }))

  const { track, linkTo } = createPageTracking(
    "security-ethereum",
    sections.furtherReading.id
  )

  type Tip = {
    id: string
    icon: ReactNode
    title: string
    description: ReactNode
    href?: string
    cta?: string
  }

  const phraseTips: Tip[] = [
    {
      id: "never-share",
      icon: <UserX />,
      title: t("page-security-ethereum-phrase-never-share-title"),
      description: t("page-security-ethereum-phrase-never-share-description"),
    },
    {
      id: "offline",
      icon: <CloudOff />,
      title: t("page-security-ethereum-phrase-offline-title"),
      description: t("page-security-ethereum-phrase-offline-description"),
    },
    {
      id: "store",
      icon: <Archive />,
      title: t("page-security-ethereum-phrase-store-title"),
      description: t("page-security-ethereum-phrase-store-description"),
    },
    {
      id: "restore",
      icon: <KeyRound />,
      title: t("page-security-ethereum-phrase-restore-title"),
      description: t("page-security-ethereum-phrase-restore-description"),
    },
    {
      id: "test",
      icon: <RotateCcw />,
      title: t("page-security-ethereum-phrase-test-title"),
      description: t("page-security-ethereum-phrase-test-description"),
    },
    {
      id: "plan",
      icon: <Users />,
      title: t("page-security-ethereum-phrase-plan-title"),
      description: t("page-security-ethereum-phrase-plan-description"),
    },
  ]

  const beyondTips: Tip[] = [
    {
      id: "multisig",
      icon: <Users />,
      title: t("page-security-ethereum-beyond-multisig-title"),
      description: t("page-security-ethereum-beyond-multisig-description"),
    },
    {
      id: "smart-accounts",
      icon: <ShieldCheck />,
      title: t("page-security-ethereum-beyond-smart-accounts-title"),
      description: t(
        "page-security-ethereum-beyond-smart-accounts-description"
      ),
    },
    {
      id: "passkeys",
      icon: <Fingerprint />,
      title: t("page-security-ethereum-beyond-passkeys-title"),
      description: t("page-security-ethereum-beyond-passkeys-description"),
    },
  ]

  const signTips: Tip[] = [
    {
      id: "address",
      icon: <ScanSearch />,
      title: t("page-security-ethereum-sign-address-title"),
      description: t("page-security-ethereum-sign-address-description"),
    },
    {
      id: "test",
      icon: <Send />,
      title: t("page-security-ethereum-sign-test-title"),
      description: t("page-security-ethereum-sign-test-description"),
    },
    {
      id: "preview",
      icon: <Eye />,
      title: t("page-security-ethereum-sign-preview-title"),
      description: t("page-security-ethereum-sign-preview-description"),
    },
    {
      id: "messages",
      icon: <PenLine />,
      title: t("page-security-ethereum-sign-messages-title"),
      description: t("page-security-ethereum-sign-messages-description"),
    },
    {
      id: "device",
      icon: <MonitorSmartphone />,
      title: t("page-security-ethereum-sign-device-title"),
      description: t("page-security-ethereum-sign-device-description"),
    },
    {
      id: "slow",
      icon: <Hourglass />,
      title: t("page-security-ethereum-sign-slow-title"),
      description: t("page-security-ethereum-sign-slow-description"),
    },
  ]

  const networkTips: Tip[] = [
    {
      id: "layer-2",
      icon: <Layers />,
      title: t("page-security-ethereum-networks-l2-title"),
      description: t("page-security-ethereum-networks-l2-description"),
      href: L2BEAT_SOURCE.sourceUrl,
      cta: t("page-security-ethereum-networks-l2-cta"),
    },
    {
      id: "bridges",
      icon: <ArrowLeftRight />,
      title: t("page-security-ethereum-networks-bridges-title"),
      description: t("page-security-ethereum-networks-bridges-description"),
      href: "/bridges/",
      cta: t("page-security-ethereum-networks-bridges-cta"),
    },
    {
      id: "staking",
      icon: <Coins />,
      title: t("page-security-ethereum-networks-staking-title"),
      description: t("page-security-ethereum-networks-staking-description"),
      href: "/staking/",
      cta: t("page-security-ethereum-networks-staking-cta"),
    },
  ]

  const renderTips = (
    tips: Tip[],
    size: GridProps["size"] = "slim",
    section?: string
  ) => (
    <Grid columns={3} size={size} data-flow="cta">
      {tips.map(({ id, icon, title, description, href, cta }) => (
        <Card
          key={id}
          href={href}
          customEventOptions={href && section ? track(section, id) : undefined}
        >
          <CardHeader>
            <CardIconContainer>{icon}</CardIconContainer>
          </CardHeader>
          <CardContent>
            <CardTitle asChild>
              <h3>{title}</h3>
            </CardTitle>
            <CardParagraph>{description}</CardParagraph>
          </CardContent>
          {cta && (
            <CardFooter>
              <CardLinkFake withForwardArrow>{cta}</CardLinkFake>
            </CardFooter>
          )}
        </Card>
      ))}
    </Grid>
  )

  return (
    <>
      <PageJsonLD
        locale={locale}
        lastEditDate={lastEditDate}
        contributors={contributors}
      />

      <ContentLayout
        heroSection={
          <PageHero
            breadcrumbs={{ slug: "security/ethereum" }}
            heroImg={heroImg}
            title={t("page-security-ethereum-title")}
            description={t("page-security-ethereum-hero-description")}
            buttons={[
              {
                content: t("page-security-ethereum-hero-cta"),
                href: `#${SUMMARY_ID}`,
              },
            ]}
          />
        }
        tocItems={tocItems}
        contributors={contributors}
        lastEditLocaleTimestamp={lastEditLocaleTimestamp}
      >
        <Section id={SUMMARY_ID}>
          <Card size="lg">
            <CardContent>
              <CardTitle size="lg" asChild>
                <h2>{t("page-security-ethereum-summary-title")}</h2>
              </CardTitle>
              <UnorderedList className="mb-0">
                {[1, 2, 3, 4].map((n) => (
                  <ListItem key={n}>
                    {t.rich(`page-security-ethereum-summary-item-${n}`, {
                      strong: Strong,
                    })}
                  </ListItem>
                ))}
              </UnorderedList>
            </CardContent>
          </Card>
        </Section>

        <Section>
          <p>{t("page-security-ethereum-intro-1")}</p>
          <p>{t("page-security-ethereum-intro-2")}</p>
        </Section>

        <Section id={sections.phrase.id}>
          <h2>{sections.phrase.title}</h2>
          <p>
            {t.rich("page-security-ethereum-phrase-description", {
              strong: Strong,
            })}
          </p>
          {renderTips(phraseTips, "narrow")}
        </Section>

        <Section id={sections.hardware.id}>
          <h2>{sections.hardware.title}</h2>
          <p>
            {t.rich("page-security-ethereum-hardware-description-1", {
              strong: Strong,
            })}
          </p>
          <p>{t("page-security-ethereum-hardware-description-2")}</p>
          <UnorderedList>
            {[1, 2, 3, 4].map((n) => (
              <ListItem key={n}>
                {t.rich(`page-security-ethereum-hardware-criteria-${n}`, {
                  strong: Strong,
                })}
              </ListItem>
            ))}
          </UnorderedList>
          <p>
            {t.rich("page-security-ethereum-hardware-picks", {
              trezor: linkTo(
                "https://trezor.io",
                sections.hardware.id,
                "Trezor"
              ),
              keystone: linkTo(
                "https://keyst.one",
                sections.hardware.id,
                "Keystone"
              ),
              bitbox: linkTo(
                "https://bitbox.swiss/bitbox02/",
                sections.hardware.id,
                "BitBox02"
              ),
            })}
          </p>
          <p>
            {t.rich("page-security-ethereum-hardware-compare", {
              walletbeat: linkTo(
                "https://walletbeat.eth.limo",
                sections.hardware.id,
                "Walletbeat"
              ),
              findWallet: linkTo(
                "/wallets/find-wallet/",
                sections.hardware.id,
                "Find wallet"
              ),
            })}
          </p>
        </Section>

        <Section id={sections.beyond.id}>
          <h2>{sections.beyond.title}</h2>
          <p>{t("page-security-ethereum-beyond-description")}</p>
          {renderTips(beyondTips)}
          <ButtonLink
            href="/roadmap/account-abstraction/"
            variant="outline"
            data-flow="cta"
            customEventOptions={track(sections.beyond.id, "Smart accounts")}
          >
            {t("page-security-ethereum-beyond-cta")}
          </ButtonLink>
        </Section>

        <Section id={sections.sign.id}>
          <h2>{sections.sign.title}</h2>
          <p>
            {t.rich("page-security-ethereum-sign-description", {
              strong: Strong,
            })}
          </p>
          {renderTips(signTips, "narrow")}
          <Alert variant="warning">
            <AlertIcon size="lg" className="[&>svg]:text-body!">
              <Lightbulb />
            </AlertIcon>
            <AlertContent>
              <AlertTitle size="lg">
                {t("page-security-ethereum-sign-case-title")}
              </AlertTitle>
              <p className="mt-2">
                {t.rich("page-security-ethereum-sign-case-description", {
                  strong: Strong,
                })}
              </p>
            </AlertContent>
          </Alert>
        </Section>

        <Section id={sections.approvals.id}>
          <h2>{sections.approvals.title}</h2>
          <p>
            {t.rich("page-security-ethereum-approvals-description", {
              strong: Strong,
            })}
          </p>
          <UnorderedList>
            {[1, 2, 3, 4].map((n) => (
              <ListItem key={n}>
                {t.rich(`page-security-ethereum-approvals-list-${n}`, {
                  strong: Strong,
                  a: linkTo(
                    "/guides/how-to-check-and-remove-eip-7702-delegation/",
                    sections.approvals.id,
                    "EIP-7702 delegation guide"
                  ),
                })}
              </ListItem>
            ))}
          </UnorderedList>
          <p>
            {t.rich("page-security-ethereum-approvals-tools", {
              revoke: linkTo(
                "https://revoke.cash",
                sections.approvals.id,
                "Revoke.cash"
              ),
              revokescout: linkTo(
                "https://eth.blockscout.com/essential-dapps/revoke",
                sections.approvals.id,
                "Revokescout"
              ),
            })}
          </p>
          <ButtonLink
            href="/guides/how-to-revoke-token-access/"
            variant="outline"
            data-flow="cta"
            customEventOptions={track(sections.approvals.id, "Revoke guide")}
          >
            {t("page-security-ethereum-approvals-cta")}
          </ButtonLink>
        </Section>

        <Section id={sections.website.id}>
          <h2>{sections.website.title}</h2>
          <p>{t("page-security-ethereum-website-description")}</p>
          <UnorderedList>
            {[1, 2, 3].map((n) => (
              <ListItem key={n}>
                {t.rich(`page-security-ethereum-website-list-${n}`, {
                  strong: Strong,
                })}
              </ListItem>
            ))}
          </UnorderedList>
          <p>
            {t.rich("page-security-ethereum-website-webcat", {
              webcat: linkTo(
                "https://github.com/freedomofpress/webcat",
                sections.website.id,
                "WEBCAT"
              ),
            })}
          </p>
        </Section>

        <Section id={sections.networks.id}>
          <h2>{sections.networks.title}</h2>
          {renderTips(networkTips, "slim", sections.networks.id)}
        </Section>

        <Section id={sections.privacy.id}>
          <h2>{sections.privacy.title}</h2>
          <p>{t("page-security-ethereum-privacy-description-1")}</p>
          <p>{t("page-security-ethereum-privacy-description-2")}</p>
          <ButtonLink
            href="/privacy/ethereum/"
            variant="outline"
            data-flow="cta"
            customEventOptions={track(sections.privacy.id, "Privacy")}
          >
            {t("page-security-ethereum-privacy-cta")}
          </ButtonLink>
        </Section>

        <Section id={sections.next.id}>
          <h2>{sections.next.title}</h2>
          <p>{t("page-security-ethereum-next-description-1")}</p>
          <p>
            {t.rich("page-security-ethereum-next-description-2", {
              strong: Strong,
            })}
          </p>
        </Section>

        <Section id={sections.furtherReading.id}>
          <h2>{sections.furtherReading.title}</h2>
          <UnorderedList>
            <ListItem>
              {t.rich("page-security-ethereum-reference-use-wallet", {
                a: linkTo(
                  "/guides/how-to-use-a-wallet/",
                  sections.furtherReading.id,
                  "Use a wallet guide"
                ),
              })}
            </ListItem>
            <ListItem>
              {t.rich("page-security-ethereum-reference-revoke", {
                a: linkTo(
                  "/guides/how-to-revoke-token-access/",
                  sections.furtherReading.id,
                  "Revoke guide"
                ),
              })}
            </ListItem>
            <ListItem>
              {t.rich("page-security-ethereum-reference-scam-tokens", {
                a: linkTo(
                  "/guides/how-to-id-scam-tokens/",
                  sections.furtherReading.id,
                  "Scam token guide"
                ),
              })}
            </ListItem>
            <ListItem>
              {t.rich("page-security-ethereum-reference-physical-attacks", {
                a: linkTo(
                  "https://github.com/jlopp/physical-bitcoin-attacks",
                  sections.furtherReading.id,
                  "Physical attacks list"
                ),
              })}
            </ListItem>
          </UnorderedList>
        </Section>

        <Section>
          <PathwayCard
            href="/security/scams/"
            title={t("page-security-ethereum-pathway-scams-title")}
            description={t("page-security-ethereum-pathway-scams-description")}
            banner={<Image src={baitedHookImg} alt="" sizes="160px" />}
          />
          <PathwayCard
            href="/security/"
            title={t("page-security-ethereum-pathway-why-title")}
            description={t("page-security-ethereum-pathway-why-description")}
            banner={<Image src={guardingDiamondImg} alt="" sizes="160px" />}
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

  const t = await getTranslations("page-security-ethereum")

  return await getMetadata({
    locale,
    slug: ["security", "ethereum"],
    title: t("page-security-ethereum-meta-title"),
    description: t("page-security-ethereum-meta-description"),
  })
}

export default Page
