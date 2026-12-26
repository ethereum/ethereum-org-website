import { getMetadata, withMarkdownAlternate } from "../utils/metadata"

import { parseFrontmatter } from "./compile"
import { importMd } from "./import"

export const getMdMetadata = async ({
  locale,
  slug: slugArray,
}: {
  locale: string
  slug: string[]
}) => {
  const slug = slugArray.join("/")

  const { markdown } = await importMd(locale, slug)
  const frontmatter = parseFrontmatter(markdown)

  const title = frontmatter.metaTitle ?? frontmatter.title
  const pageTitle = title.includes("ethereum.org")
    ? title
    : `${title} | ethereum.org`
  const description = frontmatter.description
  const image = frontmatter.image
  const author = frontmatter.author

  const metadata = await getMetadata({
    locale,
    slug: slugArray,
    title: pageTitle,
    description,
    image,
    author,
  })

  return withMarkdownAlternate(metadata)
}
