import { CircleAlert, LifeBuoy } from "lucide-react"
import { getTranslations } from "next-intl/server"
import type { ReactNode } from "react"

import type { Lang, ToCItem } from "@/lib/types"

import PathwayCard from "@/components/cards/pathway-card"
import ExpandableCard from "@/components/ExpandableCard"
import PageHero from "@/components/Hero/PageHero"
import { Image } from "@/components/Image"
import { Strong } from "@/components/IntlStringElements"
import { StandaloneQuizWidget } from "@/components/Quiz/QuizWidget"
import { AccordionContainer } from "@/components/ui/accordion"
import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from "@/components/ui/alert"
import { ButtonLink } from "@/components/ui/buttons/Button"
import { Card, CardContent, CardTitle } from "@/components/ui/card"
import { LinkWithArrow } from "@/components/ui/Link"
import { ListItem, UnorderedList } from "@/components/ui/list"
import { Section } from "@/components/ui/section"

import { getAppPageContributorInfo } from "@/lib/utils/contributors"
import { getMetadata } from "@/lib/utils/metadata"
import { createPageTracking } from "@/lib/utils/pageTracking"

import PageJsonLD from "./page-jsonld"

import { ContentLayout } from "@/layouts/ContentLayout"
import heroImg from "@/public/images/security/friends-inspecting-coin-baited-hook.png"
import engravingBackupImg from "@/public/images/security/person-engraving-steel-seed-backup-with-cat.png"
import securityKeyLaptopImg from "@/public/images/security/person-plugging-security-key-into-laptop-with-dog.png"

const SUMMARY_ID = "summary"
const EVENT_CATEGORY = "_security-scams"

const Page = async (props: { params: Promise<{ locale: Lang }> }) => {
  const { locale } = await props.params
  const t = await getTranslations("page-security-scams")

  const { contributors, lastEditDate, lastEditLocaleTimestamp } =
    await getAppPageContributorInfo("security/scams", locale)

  const sections = {
    redFlags: {
      id: "red-flags",
      title: t("page-security-scams-red-flags-title"),
    },
    impersonation: {
      id: "impersonation",
      title: t("page-security-scams-impersonation-title"),
    },
    tooGood: {
      id: "too-good-to-be-true",
      title: t("page-security-scams-too-good-title"),
    },
    signature: {
      id: "signature-traps",
      title: t("page-security-scams-signature-title"),
    },
    hidden: {
      id: "hidden-in-plain-sight",
      title: t("page-security-scams-hidden-title"),
    },
    malware: {
      id: "malware-and-fake-jobs",
      title: t("page-security-scams-malware-title"),
    },
    upgrades: {
      id: "fake-upgrades-and-migrations",
      title: t("page-security-scams-upgrades-title"),
    },
    scammed: {
      id: "already-scammed",
      title: t("page-security-scams-scammed-title"),
    },
    furtherReading: {
      id: "further-reading",
      title: t("page-security-scams-further-reading-title"),
    },
  }

  const tocItems: ToCItem[] = Object.values(sections).map(({ id, title }) => ({
    title,
    url: `#${id}`,
  }))

  const { track, linkTo } = createPageTracking(
    "security-scams",
    sections.furtherReading.id
  )

  type Scam = {
    id: string
    title: string
    preview: string
    body: ReactNode[]
    link?: { href: string; label: string; name: string }
  }

  const scamGroups: {
    section: keyof typeof sections
    description: string
    scams: Scam[]
    footer?: ReactNode
  }[] = [
    {
      section: "impersonation",
      description: t("page-security-scams-impersonation-description"),
      scams: [
        {
          id: "fake-support",
          title: t("page-security-scams-support-title"),
          preview: t("page-security-scams-support-preview"),
          body: [
            t("page-security-scams-support-description-1"),
            t.rich("page-security-scams-support-description-2", {
              strong: Strong,
            }),
          ],
        },
        {
          id: "celebrity-giveaways",
          title: t("page-security-scams-celebrity-title"),
          preview: t("page-security-scams-celebrity-preview"),
          body: [
            t("page-security-scams-celebrity-description-1"),
            t.rich("page-security-scams-celebrity-description-2", {
              strong: Strong,
            }),
          ],
        },
        {
          id: "hacked-accounts",
          title: t("page-security-scams-social-title"),
          preview: t("page-security-scams-social-preview"),
          body: [
            t("page-security-scams-social-description-1"),
            t("page-security-scams-social-description-2"),
          ],
        },
      ],
    },
    {
      section: "tooGood",
      description: t("page-security-scams-too-good-description"),
      scams: [
        {
          id: "airdrop-bait",
          title: t("page-security-scams-airdrop-title"),
          preview: t("page-security-scams-airdrop-preview"),
          body: [
            t("page-security-scams-airdrop-description-1"),
            t("page-security-scams-airdrop-description-2"),
          ],
        },
        {
          id: "fake-brokers",
          title: t("page-security-scams-broker-title"),
          preview: t("page-security-scams-broker-preview"),
          body: [
            t.rich("page-security-scams-broker-description", {
              strong: Strong,
            }),
          ],
        },
        {
          id: "relationship-scams",
          title: t("page-security-scams-pig-butchering-title"),
          preview: t("page-security-scams-pig-butchering-preview"),
          body: [
            t("page-security-scams-pig-butchering-description-1"),
            t.rich("page-security-scams-pig-butchering-description-2", {
              strong: Strong,
            }),
          ],
        },
        {
          id: "fake-yield",
          title: t("page-security-scams-yield-title"),
          preview: t("page-security-scams-yield-preview"),
          body: [t("page-security-scams-yield-description")],
          link: {
            href: "/staking/",
            label: t("page-security-scams-yield-link"),
            name: "Staking",
          },
        },
        {
          id: "ai-trading-bots",
          title: t("page-security-scams-ai-bots-title"),
          preview: t("page-security-scams-ai-bots-preview"),
          body: [
            t.rich("page-security-scams-ai-bots-description", {
              strong: Strong,
            }),
          ],
          link: {
            href: "https://www.cftc.gov/PressRoom/PressReleases/8854-24",
            label: t("page-security-scams-ai-bots-link"),
            name: "CFTC AI scams advisory",
          },
        },
      ],
    },
    {
      section: "signature",
      description: t("page-security-scams-signature-description"),
      scams: [
        {
          id: "wallet-drainers",
          title: t("page-security-scams-drainer-title"),
          preview: t("page-security-scams-drainer-preview"),
          body: [t("page-security-scams-drainer-description")],
        },
        {
          id: "permit-phishing",
          title: t("page-security-scams-permit-title"),
          preview: t("page-security-scams-permit-preview"),
          body: [
            t("page-security-scams-permit-description"),
            t.rich("page-security-scams-permit-description-2", {
              strong: Strong,
            }),
          ],
        },
        {
          id: "delegation-phishing",
          title: t("page-security-scams-delegation-title"),
          preview: t("page-security-scams-delegation-preview"),
          body: [
            t("page-security-scams-delegation-description"),
            t("page-security-scams-delegation-description-2"),
          ],
        },
      ],
      footer: (
        <div className="space-y-2" data-flow="cta">
          <LinkWithArrow
            href="/guides/how-to-revoke-token-access/"
            customEventOptions={track(sections.signature.id, "Revoke guide")}
          >
            {t("page-security-scams-signature-cta")}
          </LinkWithArrow>
          <LinkWithArrow
            href="/guides/how-to-check-and-remove-eip-7702-delegation/"
            customEventOptions={track(
              sections.signature.id,
              "EIP-7702 delegation guide"
            )}
          >
            {t("page-security-scams-delegation-cta")}
          </LinkWithArrow>
        </div>
      ),
    },
    {
      section: "hidden",
      description: t("page-security-scams-hidden-description"),
      scams: [
        {
          id: "address-poisoning",
          title: t("page-security-scams-poisoning-title"),
          preview: t("page-security-scams-poisoning-preview"),
          body: [
            t("page-security-scams-poisoning-description"),
            t.rich("page-security-scams-poisoning-description-2", {
              strong: Strong,
            }),
          ],
        },
        {
          id: "phishing-sites",
          title: t("page-security-scams-phishing-title"),
          preview: t("page-security-scams-phishing-preview"),
          body: [
            t.rich("page-security-scams-phishing-description", {
              strong: Strong,
            }),
          ],
        },
        {
          id: "poisoned-ai-answers",
          title: t("page-security-scams-ai-answers-title"),
          preview: t("page-security-scams-ai-answers-preview"),
          body: [
            t.rich("page-security-scams-ai-answers-description", {
              strong: Strong,
            }),
          ],
          link: {
            href: "https://www.netcraft.com/blog/large-language-models-are-falling-for-phishing-scams",
            label: t("page-security-scams-ai-answers-link"),
            name: "Netcraft AI phishing research",
          },
        },
        {
          id: "fake-apps",
          title: t("page-security-scams-fake-apps-title"),
          preview: t("page-security-scams-fake-apps-preview"),
          body: [t("page-security-scams-fake-apps-description")],
        },
        {
          id: "scam-tokens",
          title: t("page-security-scams-tokens-title"),
          preview: t("page-security-scams-tokens-preview"),
          body: [t("page-security-scams-tokens-description")],
          link: {
            href: "/guides/how-to-id-scam-tokens/",
            label: t("page-security-scams-tokens-link"),
            name: "Scam token guide",
          },
        },
      ],
    },
    {
      section: "malware",
      description: t("page-security-scams-malware-description"),
      scams: [
        {
          id: "fake-job-interviews",
          title: t("page-security-scams-jobs-title"),
          preview: t("page-security-scams-jobs-preview"),
          body: [
            t("page-security-scams-jobs-description"),
            t("page-security-scams-jobs-description-2"),
          ],
          link: {
            href: "https://www.ic3.gov/PSA/2024/PSA240903",
            label: t("page-security-scams-jobs-link"),
            name: "FBI fake job warning",
          },
        },
        {
          id: "poisoned-downloads",
          title: t("page-security-scams-supply-chain-title"),
          preview: t("page-security-scams-supply-chain-preview"),
          body: [t("page-security-scams-supply-chain-description")],
        },
        {
          id: "clipboard-hijackers",
          title: t("page-security-scams-clipboard-title"),
          preview: t("page-security-scams-clipboard-preview"),
          body: [t("page-security-scams-clipboard-description")],
        },
      ],
    },
  ]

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
            breadcrumbs={{ slug: "security/scams" }}
            heroImg={heroImg}
            title={t("page-security-scams-title")}
            description={t("page-security-scams-hero-description")}
            buttons={[
              {
                content: t("page-security-scams-hero-cta"),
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
                <h2>{t("page-security-scams-summary-title")}</h2>
              </CardTitle>
              <UnorderedList className="mb-0">
                {[1, 2, 3, 4].map((n) => (
                  <ListItem key={n}>
                    {t.rich(`page-security-scams-summary-item-${n}`, {
                      strong: Strong,
                      a: linkTo(
                        "/community/support/scams/",
                        SUMMARY_ID,
                        "Support page"
                      ),
                    })}
                  </ListItem>
                ))}
              </UnorderedList>
            </CardContent>
          </Card>
        </Section>

        <Section>
          <Alert variant="error">
            <AlertIcon size="lg">
              <CircleAlert />
            </AlertIcon>
            <AlertContent>
              <AlertTitle size="lg">
                {t("page-security-scams-contact-title")}
              </AlertTitle>
              <AlertDescription>
                {t("page-security-scams-contact-description")}
              </AlertDescription>
            </AlertContent>
          </Alert>
          <p>{t("page-security-scams-intro-1")}</p>
          <p>{t("page-security-scams-intro-2")}</p>
        </Section>

        <Section id={sections.redFlags.id}>
          <h2>{sections.redFlags.title}</h2>
          <p>{t("page-security-scams-red-flags-description")}</p>
          <Card size="lg" data-flow="cta">
            <CardContent>
              <UnorderedList className="mb-0">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <ListItem key={n}>
                    {t.rich(`page-security-scams-red-flag-${n}`, {
                      strong: Strong,
                    })}
                  </ListItem>
                ))}
              </UnorderedList>
            </CardContent>
          </Card>
        </Section>

        {scamGroups.map(({ section, description, scams, footer }) => (
          <Section key={section} id={sections[section].id}>
            <h2>{sections[section].title}</h2>
            <p>{description}</p>
            <AccordionContainer data-flow="cta">
              {scams.map(({ id, title, preview, body, link }) => (
                <ExpandableCard
                  key={id}
                  id={id}
                  title={title}
                  contentPreview={preview}
                  eventCategory={EVENT_CATEGORY}
                  eventAction={sections[section].id}
                  eventName={id}
                >
                  {body.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                  {link && (
                    <LinkWithArrow
                      href={link.href}
                      customEventOptions={track(
                        sections[section].id,
                        link.name
                      )}
                    >
                      {link.label}
                    </LinkWithArrow>
                  )}
                </ExpandableCard>
              ))}
            </AccordionContainer>
            {footer}
          </Section>
        ))}

        <Section id={sections.upgrades.id}>
          <h2>{sections.upgrades.title}</h2>
          <p>{t("page-security-scams-upgrades-description-1")}</p>
          <p>
            {t.rich("page-security-scams-upgrades-description-2", {
              strong: Strong,
            })}
          </p>
        </Section>

        <Section id={sections.scammed.id}>
          <h2>{sections.scammed.title}</h2>
          <Alert variant="update">
            <AlertIcon size="lg">
              <LifeBuoy />
            </AlertIcon>
            <AlertContent className="flow">
              <p>{t("page-security-scams-scammed-description")}</p>
              <p>
                {t.rich("page-security-scams-scammed-recovery", {
                  strong: Strong,
                })}
              </p>
              <ButtonLink
                href="/community/support/scams/"
                customEventOptions={track(sections.scammed.id, "Support")}
              >
                {t("page-security-scams-scammed-cta")}
              </ButtonLink>
            </AlertContent>
          </Alert>
        </Section>

        <Section id={sections.furtherReading.id}>
          <h2>{sections.furtherReading.title}</h2>
          <UnorderedList>
            <ListItem>
              {t.rich("page-security-scams-reference-ic3", {
                a: linkTo(
                  "https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf",
                  sections.furtherReading.id,
                  "IC3 2025"
                ),
              })}
            </ListItem>
            <ListItem>
              {t.rich("page-security-scams-reference-revoke-cash", {
                a: linkTo(
                  "https://revoke.cash/learn",
                  sections.furtherReading.id,
                  "Revoke.cash learn"
                ),
              })}
            </ListItem>
            <ListItem>
              {t.rich("page-security-scams-reference-id-scam-tokens", {
                a: linkTo(
                  "/guides/how-to-id-scam-tokens/",
                  sections.furtherReading.id,
                  "Scam token guide"
                ),
              })}
            </ListItem>
            <ListItem>
              {t.rich("page-security-scams-reference-revoke-guide", {
                a: linkTo(
                  "/guides/how-to-revoke-token-access/",
                  sections.furtherReading.id,
                  "Revoke guide"
                ),
              })}
            </ListItem>
          </UnorderedList>
        </Section>

        <Section>
          <PathwayCard
            href="/security/ethereum/"
            title={t("page-security-scams-pathway-ethereum-title")}
            description={t("page-security-scams-pathway-ethereum-description")}
            banner={<Image src={engravingBackupImg} alt="" sizes="160px" />}
          />
          <PathwayCard
            href="/security/online/"
            title={t("page-security-scams-pathway-online-title")}
            description={t("page-security-scams-pathway-online-description")}
            banner={<Image src={securityKeyLaptopImg} alt="" sizes="160px" />}
          />
        </Section>

        <Section id="quiz-section">
          <StandaloneQuizWidget quizKey="security" />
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

  const t = await getTranslations("page-security-scams")

  return await getMetadata({
    locale,
    slug: ["security", "scams"],
    title: t("page-security-scams-meta-title"),
    description: t("page-security-scams-meta-description"),
  })
}

export default Page
