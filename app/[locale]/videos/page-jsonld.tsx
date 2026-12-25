import { getTranslations } from "next-intl/server"

import type { VideoCardData } from "@/lib/types"

import PageJsonLD from "@/components/PageJsonLD"

import { normalizeUrlForJsonLd } from "@/lib/utils/url"

import { getBreadcrumbListJsonLd } from "@/lib/jsonld/breadcrumbs"
import { BASE_GRAPH_NODES } from "@/lib/jsonld/constants"
import { getWebPageJsonLd } from "@/lib/jsonld/utils"

export default async function VideosPageJsonLD({
  locale,
  videos,
}: {
  locale: string
  videos: VideoCardData[]
}) {
  const t = await getTranslations("page-videos")

  const url = normalizeUrlForJsonLd(locale, `/videos/`)

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...BASE_GRAPH_NODES,
      getWebPageJsonLd({
        "@type": "VideoGallery",
        name: t("page-videos-meta-title"),
        description: t("page-videos-meta-description"),
        url,
        inLanguage: locale,
        breadcrumb: await getBreadcrumbListJsonLd(locale, "videos"),
        mainEntity: { "@id": `${url}#video-list` },
      }),
      {
        "@type": "ItemList",
        "@id": `${url}#video-list`,
        name: t("page-videos-hero-title"),
        description: t("page-videos-meta-description"),
        numberOfItems: videos.length,
        itemListElement: [...videos]
          .sort((a, b) => b.uploadDate.localeCompare(a.uploadDate))
          .map((video, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: video.title,
            url: normalizeUrlForJsonLd(locale, `/videos/${video.slug}/`),
          })),
      },
    ],
  }

  return <PageJsonLD structuredData={jsonLd} />
}
