import { getTranslations } from "next-intl/server"

import type { BlogPost, FileContributor } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { REFERENCE } from "@/lib/jsonld/references"

export default async function BlogPageJsonLD({
  locale,
  blogPosts,
  contributors,
}: {
  locale: string
  blogPosts: BlogPost[]
  contributors: FileContributor[]
}) {
  const t = await getTranslations("page-latest")

  const url = normalizeUrlForJsonLd(locale, "/latest/")

  const contributorList = contributors.map((contributor) => ({
    "@type": "Person",
    name: contributor.login,
    url: contributor.html_url,
  }))

  const blogPostItems = blogPosts.map((post, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: normalizeUrlForJsonLd(locale, post.href),
    name: post.title,
  }))

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      {
        "@type": "CollectionPage",
        "@id": url,
        name: t("page-latest-title"),
        description: t("page-latest-meta-description"),
        url,
        inLanguage: locale,
        isPartOf: REFERENCE.ETHEREUM_ORG_WEBSITE,
        publisher: REFERENCE.ETHEREUM_FOUNDATION,
        contributor: contributorList,
        breadcrumb: await getBreadcrumbListJsonLd(locale, "latest"),
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: blogPosts.length,
          itemListElement: blogPostItems,
        },
      },
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
