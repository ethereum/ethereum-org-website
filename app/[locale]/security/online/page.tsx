import {
  ClipboardCheck,
  Download,
  FileWarning,
  KeyRound,
  Lock,
  MessageSquareWarning,
  Puzzle,
  RefreshCw,
  ScanSearch,
  Smartphone,
  TextCursorInput,
  TriangleAlert,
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
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from "@/components/ui/alert"
import { ButtonLink } from "@/components/ui/buttons/Button"
import {
  Card,
  CardContent,
  CardHeader,
  CardIconContainer,
  CardParagraph,
  CardTitle,
} from "@/components/ui/card"
import { Grid, type GridProps } from "@/components/ui/grid"
import { ListItem, OrderedList, UnorderedList } from "@/components/ui/list"
import { Section } from "@/components/ui/section"
import VideoWatch from "@/components/Videos/VideoWatch"

import { getAppPageContributorInfo } from "@/lib/utils/contributors"
import { getMetadata } from "@/lib/utils/metadata"
import { createPageTracking } from "@/lib/utils/pageTracking"

import PageJsonLD from "./page-jsonld"

import { ContentLayout } from "@/layouts/ContentLayout"
import engravingBackupImg from "@/public/images/security/person-engraving-steel-seed-backup-with-cat.png"
import heroImg from "@/public/images/security/person-plugging-security-key-into-laptop-with-dog.png"
import guardingDiamondImg from "@/public/images/security/team-guarding-eth-diamond-with-key-and-magnifier.png"

const SUMMARY_ID = "summary"

const Page = async (props: { params: Promise<{ locale: Lang }> }) => {
  const { locale } = await props.params
  const t = await getTranslations("page-security-online")

  const { contributors, lastEditDate, lastEditLocaleTimestamp } =
    await getAppPageContributorInfo("security/online", locale)

  const sections = {
    passwords: {
      id: "use-a-password-manager",
      title: t("page-security-online-passwords-title"),
    },
    passkeys: {
      id: "switch-to-passkeys",
      title: t("page-security-online-passkeys-title"),
    },
    twoFactor: {
      id: "two-factor-authentication",
      title: t("page-security-online-2fa-title"),
    },
    email: {
      id: "secure-your-email",
      title: t("page-security-online-email-title"),
    },
    devices: {
      id: "keep-your-devices-safe",
      title: t("page-security-online-devices-title"),
    },
    social: {
      id: "social-engineering-and-ai",
      title: t("page-security-online-social-title"),
    },
    compromised: {
      id: "if-an-account-is-compromised",
      title: t("page-security-online-compromised-title"),
    },
    privacy: {
      id: "privacy-is-a-security-tool",
      title: t("page-security-online-privacy-title"),
    },
    furtherReading: {
      id: "further-reading",
      title: t("page-security-online-further-reading-title"),
    },
  }

  const tocItems: ToCItem[] = Object.values(sections).map(({ id, title }) => ({
    title,
    url: `#${id}`,
  }))

  const { track, linkTo } = createPageTracking(
    "security-online",
    sections.furtherReading.id
  )

  type Tip = {
    id: string
    icon: ReactNode
    title: string
    description: ReactNode
  }

  const passwordTips: Tip[] = [
    {
      id: "main",
      icon: <TextCursorInput />,
      title: t("page-security-online-passwords-main-title"),
      description: t.rich("page-security-online-passwords-main-description", {
        a: linkTo(
          "https://ssd.eff.org/module/creating-strong-passwords",
          sections.passwords.id,
          "EFF strong passwords"
        ),
      }),
    },
    {
      id: "breach",
      icon: <ScanSearch />,
      title: t("page-security-online-passwords-breach-title"),
      description: t.rich("page-security-online-passwords-breach-description", {
        a: linkTo(
          "https://haveibeenpwned.com",
          sections.passwords.id,
          "Have I Been Pwned"
        ),
      }),
    },
    {
      id: "personal",
      icon: <UserX />,
      title: t("page-security-online-passwords-personal-title"),
      description: t("page-security-online-passwords-personal-description"),
    },
  ]

  const twoFactorTips: Tip[] = [
    {
      id: "security-keys",
      icon: <KeyRound />,
      title: t("page-security-online-2fa-keys-title"),
      description: t.rich("page-security-online-2fa-keys-description", {
        strong: Strong,
        nitrokey: linkTo(
          "https://www.nitrokey.com",
          sections.twoFactor.id,
          "Nitrokey"
        ),
        yubikey: linkTo(
          "https://www.yubico.com",
          sections.twoFactor.id,
          "YubiKey"
        ),
      }),
    },
    {
      id: "authenticator-apps",
      icon: <Smartphone />,
      title: t("page-security-online-2fa-apps-title"),
      description: t.rich("page-security-online-2fa-apps-description", {
        aegis: linkTo("https://getaegis.app", sections.twoFactor.id, "Aegis"),
        ente: linkTo(
          "https://ente.com/auth/",
          sections.twoFactor.id,
          "Ente Auth"
        ),
        twofas: linkTo("https://2fas.com", sections.twoFactor.id, "2FAS"),
      }),
    },
    {
      id: "sms",
      icon: <MessageSquareWarning />,
      title: t("page-security-online-2fa-sms-title"),
      description: t("page-security-online-2fa-sms-description"),
    },
  ]

  const deviceTips: Tip[] = [
    {
      id: "update",
      icon: <RefreshCw />,
      title: t("page-security-online-devices-update-title"),
      description: t("page-security-online-devices-update-description"),
    },
    {
      id: "extensions",
      icon: <Puzzle />,
      title: t("page-security-online-devices-extensions-title"),
      description: t("page-security-online-devices-extensions-description"),
    },
    {
      id: "downloads",
      icon: <Download />,
      title: t("page-security-online-devices-downloads-title"),
      description: t("page-security-online-devices-downloads-description"),
    },
    {
      id: "strangers",
      icon: <FileWarning />,
      title: t("page-security-online-devices-strangers-title"),
      description: t("page-security-online-devices-strangers-description"),
    },
    {
      id: "clipboard",
      icon: <ClipboardCheck />,
      title: t("page-security-online-devices-clipboard-title"),
      description: t("page-security-online-devices-clipboard-description"),
    },
    {
      id: "lock",
      icon: <Lock />,
      title: t("page-security-online-devices-lock-title"),
      description: t("page-security-online-devices-lock-description"),
    },
  ]

  const renderTips = (tips: Tip[], size: GridProps["size"] = "slim") => (
    <Grid columns={3} size={size} data-flow="cta">
      {tips.map(({ id, icon, title, description }) => (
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
            breadcrumbs={{ slug: "security/online" }}
            heroImg={heroImg}
            title={t("page-security-online-title")}
            description={t("page-security-online-hero-description")}
            buttons={[
              {
                content: t("page-security-online-hero-cta"),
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
                <h2>{t("page-security-online-summary-title")}</h2>
              </CardTitle>
              <UnorderedList className="mb-0">
                {[1, 2, 3, 4].map((n) => (
                  <ListItem key={n}>
                    {t.rich(`page-security-online-summary-item-${n}`, {
                      strong: Strong,
                    })}
                  </ListItem>
                ))}
              </UnorderedList>
            </CardContent>
          </Card>
        </Section>

        <Section>
          <p>{t("page-security-online-intro-1")}</p>
          <p>{t("page-security-online-intro-2")}</p>
        </Section>

        <Section id={sections.passwords.id}>
          <h2>{sections.passwords.title}</h2>
          <p>{t("page-security-online-passwords-description-1")}</p>
          <p>
            {t.rich("page-security-online-passwords-description-2", {
              strong: Strong,
            })}
          </p>
          <p>
            {t.rich("page-security-online-passwords-picks", {
              bitwarden: linkTo(
                "https://bitwarden.com",
                sections.passwords.id,
                "Bitwarden"
              ),
              keepassxc: linkTo(
                "https://keepassxc.org",
                sections.passwords.id,
                "KeePassXC"
              ),
              protonpass: linkTo(
                "https://proton.me/pass",
                sections.passwords.id,
                "Proton Pass"
              ),
            })}
          </p>
          {renderTips(passwordTips)}
        </Section>

        <Section id={sections.passkeys.id}>
          <h2>{sections.passkeys.title}</h2>
          <p>{t("page-security-online-passkeys-description-1")}</p>
          <p>
            {t.rich("page-security-online-passkeys-description-2", {
              strong: Strong,
            })}
          </p>
          <p>
            {t.rich("page-security-online-passkeys-description-3", {
              strong: Strong,
            })}
          </p>
        </Section>

        <Section id={sections.twoFactor.id}>
          <h2>{sections.twoFactor.title}</h2>
          <p>{t("page-security-online-2fa-description")}</p>
          {renderTips(twoFactorTips)}
          <Alert variant="update">
            <AlertIcon size="lg">
              <KeyRound />
            </AlertIcon>
            <AlertContent>
              <AlertTitle size="lg">
                {t("page-security-online-2fa-backup-title")}
              </AlertTitle>
              <AlertDescription>
                {t("page-security-online-2fa-backup-description")}
              </AlertDescription>
            </AlertContent>
          </Alert>
          <h3>{t("page-security-online-sim-title")}</h3>
          <p>{t("page-security-online-sim-description")}</p>
          <VideoWatch slug="crypto-security-passwords" startTime="3479" />
        </Section>

        <Section id={sections.email.id}>
          <h2>{sections.email.title}</h2>
          <p>{t("page-security-online-email-description")}</p>
          <UnorderedList>
            {[1, 2, 3, 4].map((n) => (
              <ListItem key={n}>
                {t.rich(`page-security-online-email-list-${n}`, {
                  strong: Strong,
                })}
              </ListItem>
            ))}
          </UnorderedList>
          <ButtonLink
            href="/privacy/online/#use-online-privacy-tools"
            variant="outline"
            data-flow="cta"
            customEventOptions={track(sections.email.id, "Email aliases")}
          >
            {t("page-security-online-email-cta")}
          </ButtonLink>
        </Section>

        <Section id={sections.devices.id}>
          <h2>{sections.devices.title}</h2>
          {renderTips(deviceTips, "narrow")}
        </Section>

        <Section id={sections.social.id}>
          <h2>{sections.social.title}</h2>
          <p>{t("page-security-online-social-description-1")}</p>
          <p>{t("page-security-online-social-description-2")}</p>
          <UnorderedList>
            {[1, 2, 3, 4].map((n) => (
              <ListItem key={n}>
                {t.rich(`page-security-online-social-list-${n}`, {
                  strong: Strong,
                })}
              </ListItem>
            ))}
          </UnorderedList>
          <Alert variant="warning">
            <AlertIcon size="lg">
              <TriangleAlert />
            </AlertIcon>
            <AlertContent>
              <AlertTitle size="lg">
                {t("page-security-online-social-alert-title")}
              </AlertTitle>
              <AlertDescription>
                {t("page-security-online-social-alert-description")}
              </AlertDescription>
            </AlertContent>
          </Alert>
        </Section>

        <Section id={sections.compromised.id}>
          <h2>{sections.compromised.title}</h2>
          <OrderedList>
            {[1, 2, 3, 4].map((n) => (
              <ListItem key={n}>
                {t(`page-security-online-compromised-step-${n}`)}
              </ListItem>
            ))}
            <ListItem>
              {t.rich("page-security-online-compromised-step-5", {
                a: linkTo(
                  "/community/support/scams/",
                  sections.compromised.id,
                  "Scam support"
                ),
              })}
            </ListItem>
          </OrderedList>
        </Section>

        <Section id={sections.privacy.id}>
          <h2>{sections.privacy.title}</h2>
          <p>{t("page-security-online-privacy-description")}</p>
          <ButtonLink
            href="/privacy/online/"
            variant="outline"
            data-flow="cta"
            customEventOptions={track(sections.privacy.id, "Privacy online")}
          >
            {t("page-security-online-privacy-cta")}
          </ButtonLink>
          <VideoWatch slug="why-your-online-security-matters" />
        </Section>

        <Section id={sections.furtherReading.id}>
          <h2>{sections.furtherReading.title}</h2>
          <UnorderedList>
            <ListItem>
              {t.rich("page-security-online-reference-ssd", {
                a: linkTo(
                  "https://ssd.eff.org",
                  sections.furtherReading.id,
                  "Surveillance Self-Defense"
                ),
              })}
            </ListItem>
            <ListItem>
              {t.rich("page-security-online-reference-security-in-a-box", {
                a: linkTo(
                  "https://securityinabox.org/en/",
                  sections.furtherReading.id,
                  "Security in a Box"
                ),
              })}
            </ListItem>
            <ListItem>
              {t.rich("page-security-online-reference-privacy-guides", {
                a: linkTo(
                  "https://www.privacyguides.org/en/passwords/",
                  sections.furtherReading.id,
                  "Privacy Guides passwords"
                ),
              })}
            </ListItem>
            <ListItem>
              {t.rich("page-security-online-reference-hibp", {
                a: linkTo(
                  "https://haveibeenpwned.com",
                  sections.furtherReading.id,
                  "Have I Been Pwned"
                ),
              })}
            </ListItem>
            <ListItem>
              {t.rich("page-security-online-reference-security-questions", {
                a: linkTo(
                  "https://vitalik.eth.limo/general/2024/02/09/securityquestions.html",
                  sections.furtherReading.id,
                  "Ask security questions"
                ),
              })}
            </ListItem>
          </UnorderedList>
        </Section>

        <Section>
          <PathwayCard
            href="/security/ethereum/"
            title={t("page-security-online-pathway-ethereum-title")}
            description={t("page-security-online-pathway-ethereum-description")}
            banner={<Image src={engravingBackupImg} alt="" sizes="160px" />}
          />
          <PathwayCard
            href="/security/"
            title={t("page-security-online-pathway-why-title")}
            description={t("page-security-online-pathway-why-description")}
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

  const t = await getTranslations("page-security-online")

  return await getMetadata({
    locale,
    slug: ["security", "online"],
    title: t("page-security-online-meta-title"),
    description: t("page-security-online-meta-description"),
  })
}

export default Page
