import { createTranslator } from "next-intl"

import type {
  AgentTagProps,
  AgentTagText,
  AgentTagWriter,
  AgentText,
} from "@/lib/types"

import { numberFormat } from "@/lib/utils/numbers"

import { DIAGRAM } from "./remarkFigureNumbers"

const FENCE = /^\s*(`{3,}|~{3,})/
const INLINE_CODE = /(`+).*?\1/g
const TAG_NAME = /<([A-Z]\w*)\b/g
const TAG_LINE =
  /^(\s*)<([A-Z]\w*)((?:\s+\w+(?:=(?:"[^"]*"|\{[^{}]*\}))?)*)\s*\/>\s*$/
const PROP = /(\w+)(?:=(?:"([^"]*)"|\{([^{}]*)\}))?/g
const RELATIVE_URL = /(\]\(<?|^\s*\[[^\]]+\]:\s*<?|\bsrc=["'])(\.\.?\/)/g

/** A tag's props as written: `{...}` as its source, a bare prop as "true". */
const parseProps = (source: string): AgentTagProps =>
  Object.fromEntries(
    [...source.matchAll(PROP)].map(([, name, text, expression]) => [
      name,
      text ?? expression?.trim() ?? "true",
    ])
  )

/**
 * The markdown an agent reads in place of `markdown`: each tag in `tags`
 * becomes its text, diagrams numbered like the page, and relative links point
 * into `dir` (the source's public directory, e.g.
 * `/content/developers/docs/gas/`), since the copy is served from elsewhere.
 * Throws on a diagram tag missing from `tags` or a tag it can't resolve, so a
 * build never ships one.
 */
export const toAgentMarkdown = async (
  markdown: string,
  { dir, tags }: { dir: string; tags: Record<string, AgentTagText> }
) => {
  const handled = (name: string) => name in tags || DIAGRAM.test(name)
  let fence = ""
  let n = 0
  const lines = markdown.split("\n").map((line, i) => {
    const marker = line.match(FENCE)?.[1]
    if (fence) {
      if (marker?.[0] === fence[0] && marker.length >= fence.length) fence = ""
      return line
    }
    if (marker) {
      fence = marker
      return line
    }
    const rebased = line.replace(
      RELATIVE_URL,
      (_, lead: string, rel: string) =>
        lead + new URL(rel, `https://x${dir}`).pathname
    )
    const names = [...line.replace(INLINE_CODE, "").matchAll(TAG_NAME)]
    if (!names.some(([, name]) => handled(name))) return rebased

    const match = line.match(TAG_LINE)
    const isDiagram = DIAGRAM.test(match?.[2] ?? "")
    const props = parseProps(match?.[3] ?? "")
    const { fig, ...extra } = props
    if (
      !match ||
      (isDiagram &&
        (Object.keys(extra).length ||
          (fig !== undefined && !/^\d+$/.test(fig))))
    )
      throw new Error(
        `line ${i + 1}: a tag with agent text must stand alone on its line, self-closing, with string or {literal} props (a diagram takes only a numeric fig): ${line.trim()}`
      )
    const [, indent, name] = match
    if (isDiagram) n += 1
    const number = isDiagram && fig ? Number(fig) : n
    const write = tags[name]
    if (!write)
      throw new Error(`line ${i + 1}: <${name} /> has no agent text entry`)
    return Promise.resolve()
      .then(() => write(number, props))
      .catch((error: Error) => {
        throw new Error(`line ${i + 1}: <${name} />: ${error.message}`)
      })
      .then((out) =>
        out
          .split("\n")
          .map((text) => (text ? indent + text : text))
          .join("\n")
      )
  })
  return (await Promise.all(lines)).join("\n")
}

/** Whether `markdown` has a tag `toAgentMarkdown` would write out. */
export const hasAgentTags = (
  markdown: string,
  tags: Record<string, AgentTagText>
) =>
  [...markdown.matchAll(TAG_NAME)].some(
    ([, name]) => name in tags || DIAGRAM.test(name)
  )

/**
 * `AgentText` over a locale's message files, `messages(namespace)` returning
 * one namespace. Throws on a missing key or an unfilled value instead of
 * rendering a fallback.
 */
export const createAgentText = (
  locale: string,
  messages: (namespace: string) => Record<string, string>
): AgentText => {
  const translators = new Map<string, ReturnType<typeof translator>>()
  const translator = (namespace: string) =>
    createTranslator({
      locale,
      messages: messages(namespace),
      onError: (error) => {
        throw error
      },
    })
  const get = (namespace: string) => {
    if (!translators.has(namespace))
      translators.set(namespace, translator(namespace))
    return translators.get(namespace)!
  }
  return {
    locale,
    t: (namespace, key, values) =>
      get(namespace)(key as never, values as never),
    markup: (namespace, key, values) =>
      get(namespace).markup(key as never, values as never),
    number: (value, options) => numberFormat(locale, options).format(value),
  }
}

/**
 * Each component tag's writer, bound to `text`. With `fallback`, a tag whose
 * strings fail in this locale is written from the fallback text instead, and
 * `onFallback` hears why.
 */
export const componentAgentTags = (
  writers: Record<string, AgentTagWriter>,
  text: AgentText,
  fallback?: {
    text: AgentText
    onFallback: (tag: string, error: Error) => void
  }
): Record<string, AgentTagText> =>
  Object.fromEntries(
    Object.entries(writers).map(([tag, write]) => [
      tag,
      async (_, props) => {
        try {
          return await write(props, text)
        } catch (error) {
          if (!fallback) throw error
          fallback.onFallback(tag, error as Error)
          return write(props, fallback.text)
        }
      },
    ])
  )
