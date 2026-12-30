import fs from "fs"
import { dirname, join, relative, sep } from "path"

import { AGENT_TAG_TEXT } from "@/components/agent-tag-text"
import { DIAGRAM_FIGURE_TEXT } from "@/components/Diagrams/figure-text"

import {
  getGlossaryEntries,
  glossaryToMarkdown,
  groupGlossary,
} from "@/lib/utils/glossary"

import {
  AGENT_CONTENT_DIR,
  CONTENT_DIR,
  DEFAULT_LOCALE,
  LOCALES_CODES,
} from "@/lib/constants"

import en from "@/intl/en/component-diagrams.json"
import {
  componentAgentTags,
  createAgentText,
  hasAgentTags,
  toAgentMarkdown,
} from "@/lib/md/agent-markdown"
import {
  diagramAgentTags,
  diagramTextFromMessages,
} from "@/lib/md/diagram-text"

const TAG_NAMES = [
  ...Object.keys(DIAGRAM_FIGURE_TEXT),
  ...Object.keys(AGENT_TAG_TEXT),
]
// Byte check before decoding: about 8k pages, a few dozen with tags.
const mayHaveTags = (bytes: Buffer) =>
  bytes.includes("Diagram") ||
  TAG_NAMES.some((name) => bytes.includes(`<${name}`))

const readMessages = (locale: string, namespace: string) => {
  const file = join("src/intl", locale, `${namespace}.json`)
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {}
}

/** A locale's messages over English, so an untranslated key reads in English. */
const messagesFor = (locale: string) => (namespace: string) => ({
  ...readMessages(DEFAULT_LOCALE, namespace),
  ...(locale === DEFAULT_LOCALE ? {} : readMessages(locale, namespace)),
})

const enText = diagramTextFromMessages(DEFAULT_LOCALE, en)
const enAgentText = createAgentText(DEFAULT_LOCALE, messagesFor(DEFAULT_LOCALE))
const enTags = {
  ...diagramAgentTags(DIAGRAM_FIGURE_TEXT, enText),
  ...componentAgentTags(AGENT_TAG_TEXT, enAgentText),
}

/** Tags in `locale`; a tag failing there falls back to English, with a warning. */
const tagsFor = (locale: string, page: string) => {
  if (locale === DEFAULT_LOCALE) return enTags
  const onFallback = (tag: string, error: Error) =>
    console.warn(
      `agent-markdown: ${page}: <${tag} /> falls back to English: ${error.message}`
    )
  const messages = messagesFor(locale)
  return {
    ...diagramAgentTags(
      DIAGRAM_FIGURE_TEXT,
      diagramTextFromMessages(locale, messages("component-diagrams")),
      { text: enText, onFallback }
    ),
    ...componentAgentTags(AGENT_TAG_TEXT, createAgentText(locale, messages), {
      text: enAgentText,
      onFallback,
    }),
  }
}

const pages = fs
  .readdirSync(CONTENT_DIR, { recursive: true, encoding: "utf8" })
  .filter((file) => file.endsWith(`${sep}index.md`) || file === "index.md")
  .map((file) => file.split(sep).join("/"))
  .filter((file) => {
    const bytes = fs.readFileSync(join(CONTENT_DIR, file))
    return mayHaveTags(bytes) && hasAgentTags(bytes.toString("utf8"), enTags)
  })

if (!pages.length) {
  console.error(`agent-markdown: no agent text tags found under ${CONTENT_DIR}`)
  process.exit(1)
}

const main = async () => {
  fs.rmSync(AGENT_CONTENT_DIR, { recursive: true, force: true })
  for (const page of pages) {
    const locale = page.match(/^translations\/([^/]+)\//)?.[1] ?? DEFAULT_LOCALE
    const source = join(CONTENT_DIR, page)
    try {
      const markdown = await toAgentMarkdown(fs.readFileSync(source, "utf8"), {
        dir: `/${relative("public", dirname(source)).split(sep).join("/")}/`,
        tags: tagsFor(locale, source),
      })
      const out = join(AGENT_CONTENT_DIR, page)
      fs.mkdirSync(dirname(out), { recursive: true })
      fs.writeFileSync(out, markdown)
    } catch (error) {
      console.error(`agent-markdown: ${source}: ${(error as Error).message}`)
      process.exit(1)
    }
  }
  for (const locale of LOCALES_CODES) {
    const messages = messagesFor(locale)
    const markdown = glossaryToMarkdown({
      title: messages("common")["ethereum-glossary"],
      description: messages("page-glossary")["page-glossary-description"],
      locale,
      groups: groupGlossary(getGlossaryEntries(messages("glossary")), locale),
      footer: messages("page-glossary"),
    })
    const out = join(
      AGENT_CONTENT_DIR,
      locale === DEFAULT_LOCALE ? "" : `translations/${locale}`,
      "glossary/index.md"
    )
    fs.mkdirSync(dirname(out), { recursive: true })
    fs.writeFileSync(out, markdown)
  }
  console.log(
    `agent-markdown: wrote ${pages.length} pages and ${LOCALES_CODES.length} glossaries to ${AGENT_CONTENT_DIR}`
  )
}

main()
