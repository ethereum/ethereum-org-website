import { getMessages, getTranslations } from "next-intl/server"

import type { Lang, PageParams, ToCItem } from "@/lib/types"

import ContentFeedback from "@/components/ContentFeedback"
import FileContributors from "@/components/FileContributors"
import { PageHero } from "@/components/Hero"
import IdAnchor from "@/components/IdAnchor"
import MainArticle from "@/components/MainArticle"
import PageActions from "@/components/PageActions"
import TableOfContents from "@/components/TableOfContents"
import Translation from "@/components/Translation"
import { Flex, Stack } from "@/components/ui/flex"
import InlineLink from "@/components/ui/Link"
import { Section } from "@/components/ui/section"

import { getAppPageContributorInfo } from "@/lib/utils/contributors"
import {
  getGlossaryEntries,
  GLOSSARY_CONTRIBUTE_HREF,
  GLOSSARY_SOURCE_LINKS,
  groupGlossary,
} from "@/lib/utils/glossary"
import { getMetadata, withMarkdownAlternate } from "@/lib/utils/metadata"

import { DEFAULT_GLOSSARY_NS, EDIT_CONTENT_URL } from "@/lib/constants"

import GlossaryPageJsonLD from "./page-jsonld"

// Definitions embed their own hrefs; plain links, since a tooltip inside the glossary is redundant
const DEFINITION_LINKS = { a: InlineLink }

const GLOSSARY_SOURCE = `src/intl/en/${DEFAULT_GLOSSARY_NS}.json`

const Page = async (props: { params: Promise<PageParams> }) => {
  const { locale } = await props.params

  const t = await getTranslations("page-glossary")
  const tCommon = await getTranslations("common")

  const messages = await getMessages()
  const groups = groupGlossary(
    getGlossaryEntries(messages[DEFAULT_GLOSSARY_NS] as Record<string, string>),
    locale
  )

  const { contributors, lastEditLocaleTimestamp } =
    await getAppPageContributorInfo("glossary", locale as Lang)

  const tocItems: ToCItem[] = [
    ...groups.map(({ id, label }) => ({ title: label, url: `#${id}` })),
    { title: t("page-glossary-sources-title"), url: "#sources" },
    {
      title: t("page-glossary-contribute-title"),
      url: "#contribute-to-this-page",
    },
  ]

  return (
    <>
      <GlossaryPageJsonLD
        locale={locale}
        groups={groups}
        contributors={contributors}
      />

      <PageHero
        breadcrumbs={{ slug: "glossary" }}
        title={tCommon("glossary")}
        variant="no-divider"
      />

      <main className="px-page pb-page">
        <Flex className="w-full justify-between gap-x-space-3x max-lg:flex-col">
          <TableOfContents items={tocItems} isMobile />

          <MainArticle className="flow max-w-3xl">
            <PageActions
              slug="/glossary/"
              isTranslated
              editPath={new URL(GLOSSARY_SOURCE, EDIT_CONTENT_URL).href}
              className="my-4"
            />

            {groups.map(({ id, label, entries }) => (
              <Section key={id}>
                <h2 id={id} data-group className="group relative scroll-mt-28">
                  <IdAnchor id={id} />
                  {label}
                </h2>
                <div>
                  {entries.map(({ id: termId, term }) => (
                    <Stack
                      key={termId}
                      className="mb-8 items-stretch gap-4 text-start"
                    >
                      <h3
                        id={termId}
                        data-group
                        className="group relative scroll-mt-28"
                      >
                        <IdAnchor id={termId} />
                        {term}
                      </h3>
                      <div className="inline-block">
                        <Translation
                          id={`${termId}-definition`}
                          ns={DEFAULT_GLOSSARY_NS}
                          transform={DEFINITION_LINKS}
                        />
                      </div>
                    </Stack>
                  ))}
                </div>
              </Section>
            ))}

            <Section>
              <h2
                id="sources"
                data-group
                className="group relative scroll-mt-28"
              >
                <IdAnchor id="sources" />
                {t("page-glossary-sources-title")}
              </h2>
              <p>
                <em>
                  {t.rich("page-glossary-sources", {
                    book: (chunks) => (
                      <InlineLink href={GLOSSARY_SOURCE_LINKS.book}>
                        {chunks}
                      </InlineLink>
                    ),
                    authors: (chunks) => (
                      <InlineLink href={GLOSSARY_SOURCE_LINKS.authors}>
                        {chunks}
                      </InlineLink>
                    ),
                  })}
                </em>
              </p>
            </Section>

            <Section>
              <h2
                id="contribute-to-this-page"
                data-group
                className="group relative scroll-mt-28"
              >
                <IdAnchor id="contribute-to-this-page" />
                {t("page-glossary-contribute-title")}
              </h2>
              <p>{t("page-glossary-contribute-description")}</p>
              <p>
                <InlineLink href={GLOSSARY_CONTRIBUTE_HREF}>
                  {t("page-glossary-contribute-link")}
                </InlineLink>
              </p>
            </Section>

            <FileContributors
              className="mt-space-3x border-t"
              contributors={contributors}
              lastEditLocaleTimestamp={lastEditLocaleTimestamp}
            />
          </MainArticle>

          <TableOfContents items={tocItems} />
        </Flex>

        <ContentFeedback isArticle />
      </main>
    </>
  )
}

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await props.params

  const t = await getTranslations({ locale, namespace: "page-glossary" })
  const tCommon = await getTranslations({ locale, namespace: "common" })

  const metadata = await getMetadata({
    locale,
    slug: ["glossary"],
    title: tCommon("ethereum-glossary"),
    description: t("page-glossary-description"),
  })

  return withMarkdownAlternate(metadata)
}

export default Page
