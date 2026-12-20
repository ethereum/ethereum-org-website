import { getTranslations } from "next-intl/server"

import { FileContributor, Lang } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { type GlossaryGroup, glossaryHtmlToText } from "@/lib/utils/glossary"
import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { REFERENCE } from "@/lib/jsonld/references"
import { resolveAuthorsFromFrontmatter } from "@/lib/jsonld/utils"

export default async function GlossaryPageJsonLD({
  locale,
  groups,
  contributors,
}: {
  locale: Lang
  groups: GlossaryGroup[]
  contributors: FileContributor[]
}) {
  const t = await getTranslations("page-glossary")
  const tCommon = await getTranslations("common")

  const url = normalizeUrlForJsonLd(locale, "/glossary/")
  const termSetId = { "@id": `${url}#glossary` }
  const { authorGraphNodes, authorReferences } = resolveAuthorsFromFrontmatter(
    "Andreas Antonopoulos"
  )

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      ...authorGraphNodes,
      {
        "@type": "WebPage",
        "@id": url,
        name: tCommon("ethereum-glossary"),
        description: t("page-glossary-description"),
        url,
        inLanguage: locale,
        contributor: contributors.map((contributor) => ({
          "@type": "Person",
          name: contributor.login,
          url: contributor.html_url,
        })),
        author: authorReferences,
        isPartOf: REFERENCE.ETHEREUM_ORG_WEBSITE,
        breadcrumb: await getBreadcrumbListJsonLd(locale, "glossary"),
        publisher: REFERENCE.ETHEREUM_FOUNDATION,
        mainEntity: termSetId,
      },
      {
        "@type": "DefinedTermSet",
        ...termSetId,
        name: tCommon("ethereum-glossary"),
        description: t("page-glossary-description"),
        inLanguage: locale,
        author: authorReferences,
        hasDefinedTerm: groups.flatMap(({ entries }) =>
          entries.map(({ id, term }) => ({
            "@type": "DefinedTerm",
            "@id": `${url}#${encodeURIComponent(id)}`,
            termCode: id,
            name: glossaryHtmlToText(term),
            inDefinedTermSet: termSetId,
          }))
        ),
      },
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
