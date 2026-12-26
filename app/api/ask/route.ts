// Grounded answers over the search index, streamed. No auth and no server-side rate
// limit: the provider's cap on the key is the backstop, and an environment without a
// key answers 503. The per-browser limit in the UI is a courtesy, not a defence.

import {
  type AskErrorCode,
  type AskNoMatchCode,
  matchReferral,
  referralLabel,
  SITE_ORIGIN,
} from "@/lib/utils/ask"
import { SORT_BY, TEXT_MATCH_TYPE } from "@/lib/utils/searchParams"

import { ASK_FOLLOWUPS } from "@/data/ask-followups"

import { DEFAULT_LOCALE } from "@/lib/constants"

import {
  buildMessages,
  checkAddress,
  Citations,
  citedSources,
  type Excerpt,
  groupExcerpts,
  isBareBuyName,
  keywordQuery,
  matchBuyQuery,
  rankSections,
  type RetrievedRecord,
  sectionsFromLlmsText,
  sitePath,
  withLeads,
} from "./grounding"

/** Records pulled for grounding, before grouping collapses them to one per page. */
const RETRIEVE = 60
const MAX_PAGES = 8
/** Sibling-site sections cited ahead of ethereum.org's pages, within MAX_PAGES. */
const SIBLING_SECTIONS = 3
const MAX_TOKENS = 1200
const TIMEOUT_MS = 45_000
const SEARCH_TIMEOUT_MS = 5000

const LVLS = [0, 1, 2, 3, 4, 5, 6].map((n) => `hierarchy.lvl${n}`)

const typesenseOrigin = () => {
  const host = process.env.NEXT_PUBLIC_TYPESENSE_HOST
  if (!host) return ""
  const protocol = process.env.NEXT_PUBLIC_TYPESENSE_PROTOCOL ?? "https"
  const port = process.env.NEXT_PUBLIC_TYPESENSE_PORT
  const suffix = !port || port === "443" || port === "80" ? "" : `:${port}`
  return `${protocol}://${host}${suffix}`
}

const collectionFor = (locale: string) =>
  `${process.env.NEXT_PUBLIC_TYPESENSE_COLLECTION_PREFIX || "ethereumorg"}-${locale}`

const runSearch = async (
  params: Record<string, unknown>
): Promise<Record<string, string>[]> => {
  const origin = typesenseOrigin()
  // The public key is scoped to the search action, so the fallback grants nothing new.
  const key =
    process.env.TYPESENSE_SEARCH_KEY ||
    process.env.NEXT_PUBLIC_TYPESENSE_SEARCH_KEY
  if (!origin || !key) throw new Error("search is not configured")

  const response = await fetch(`${origin}/multi_search`, {
    method: "POST",
    headers: { "X-TYPESENSE-API-KEY": key, "content-type": "application/json" },
    body: JSON.stringify({
      searches: [
        {
          include_fields: [
            ...LVLS,
            "content",
            "url",
            "type",
            "description",
          ].join(","),
          // Heading-only records match titles hard and ground nothing. Drop once the
          // crawl uses `only_content_level`.
          filter_by: "type:=content",
          // Grounding wants the whole section, not the highlighted fragment.
          highlight_fields: "none",
          ...params,
        },
      ],
    }),
    signal: AbortSignal.timeout(SEARCH_TIMEOUT_MS),
  })
  if (!response.ok) {
    const body = await response.text().catch(() => "")
    throw new Error(`HTTP ${response.status} ${body.slice(0, 500)}`)
  }
  const json = await response.json()
  const result = json?.results?.[0]
  // `multi_search` answers 200 even when the search inside it failed.
  if (!result || result.error) {
    throw new Error(result?.error ?? "no search result returned")
  }
  // A grouped search answers with `grouped_hits` and leaves `hits` empty.
  const hits =
    result.hits ??
    (result.grouped_hits ?? []).flatMap(
      (group: { hits: { document: Record<string, string> }[] }) => group.hits
    )
  return (hits ?? []).map(
    ({ document }: { document: Record<string, string> }) => document
  )
}

/** Null when the search failed, so an outage is not read as "nothing matched". */
const search = (params: Record<string, unknown>) =>
  runSearch(params).catch((error) => {
    console.error("[ask] search failed:", error)
    return null
  })

/** `failed` when any search behind the records did; the others' records are kept. */
type Retrieved = { records: RetrievedRecord[]; failed: boolean }

const queryParams = (locale: string) => ({
  collection: collectionFor(locale),
  query_by: [...LVLS, "content"].join(","),
  sort_by: SORT_BY,
  text_match_type: TEXT_MATCH_TYPE,
  // Every token has to match by default, which starved long questions of results.
  drop_tokens_mode: "both_sides:3",
})

const pageFilter = (paths: string[]) =>
  `type:=content && url_without_anchor:=[${paths
    .map((path) => `${SITE_ORIGIN}${path}`)
    .join(",")}]`

const asRecord = (document: Record<string, string>): RetrievedRecord => ({
  url: sitePath(document.url),
  content: document.content || "",
  headings: LVLS.map((lvl) => document[lvl]).filter(Boolean),
  description: document.description,
})

/**
 * Two passes: the question as asked, and its content words alone. Neither subsumes the
 * other ("how do I get eth?" needs the keywords, "what is a DAO?" the question), and
 * keyword hits lead because they name the topic.
 */
const retrieve = async (query: string, locale: string): Promise<Retrieved> => {
  const base = {
    ...queryParams(locale),
    per_page: RETRIEVE,
    // The translators' contributors page is a list of names, so it matches any query
    // that names an app or exchange.
    filter_by: `type:=content && url_without_anchor:!=[${SITE_ORIGIN}/contributing/translation-program/contributors/]`,
  }
  const keywords = keywordQuery(query)
  const [asked, named] = await Promise.all([
    search({ ...base, q: query, drop_tokens_threshold: 30 }),
    keywords && keywords !== query.toLowerCase()
      ? search({ ...base, q: keywords, drop_tokens_threshold: 10 })
      : Promise.resolve([]),
  ])
  return {
    records: [...(named ?? []), ...(asked ?? [])].map(asRecord),
    failed: !named || !asked,
  }
}

/**
 * A topic's own pages, whatever the ranking does: each one's sections that match the
 * question, or its opening when none do.
 */
const groundRecords = async (
  paths: string[],
  query: string,
  trigger: string,
  locale: string
): Promise<Retrieved> => {
  if (!paths.length) return { records: [], failed: false }
  const grouped = {
    filter_by: pageFilter(paths),
    group_by: "url_without_anchor",
    per_page: paths.length,
  }
  const [matched, openings] = await Promise.all([
    search({
      ...queryParams(locale),
      ...grouped,
      // Tokens drop from the right until something matches, so the topic word goes
      // first and outlasts filler like "someone says".
      q: `${trigger} ${keywordQuery(query)}`,
      drop_tokens_mode: "right_to_left",
      group_limit: 3,
    }),
    search({
      collection: collectionFor(locale),
      ...grouped,
      q: "*",
      group_limit: 1,
      sort_by: "item_priority:desc",
    }),
  ])
  const onPage = (path: string) => (record: RetrievedRecord) =>
    record.url.split("#")[0] === path
  const records = paths.flatMap((path) => {
    const sections = (matched ?? []).map(asRecord).filter(onPage(path))
    return sections.length
      ? sections
      : (openings ?? []).map(asRecord).filter(onPage(path))
  })
  return { records, failed: !matched || !openings }
}

/**
 * A sibling site's current pages on the question. Cached for an hour, so an edit there
 * reaches answers within one without a deploy here. Any failure means none, never an
 * error: the ethereum.org excerpts still answer.
 */
const siblingExcerpts = async (
  question: string,
  referral?: { source?: string; name: string; short?: string; trigger: string }
): Promise<Excerpt[]> => {
  if (!referral?.source) return []
  try {
    const response = await fetch(referral.source, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const sections = sectionsFromLlmsText(
      await response.text(),
      referral.short ?? referral.name
    )
    // A format change there would otherwise empty this silently.
    if (!sections.length) throw new Error("no sections parsed")
    return rankSections(sections, question, SIBLING_SECTIONS, referral.trigger)
  } catch (error) {
    console.error("[ask] %s unusable:", referral.source, error)
    return []
  }
}

/** Each page's opening paragraph; `item_priority` is highest at the top of the page. */
const leadParagraphs = async (
  paths: string[],
  locale: string
): Promise<Map<string, string>> => {
  if (!paths.length) return new Map()
  const documents = await search({
    collection: collectionFor(locale),
    q: "*",
    filter_by: pageFilter(paths),
    group_by: "url_without_anchor",
    group_limit: 1,
    per_page: Math.min(paths.length, 50),
    sort_by: "item_priority:desc",
  })
  return new Map(
    (documents ?? [])
      .filter((document) => document.content)
      .map((document) => [
        sitePath(document.url).split("#")[0],
        document.content,
      ])
  )
}

const encoder = new TextEncoder()
const event = (payload: unknown) =>
  encoder.encode(`${JSON.stringify(payload)}\n`)

export async function POST(request: Request) {
  const { q, locale = DEFAULT_LOCALE } = await request
    .json()
    .catch(() => ({ q: "" }))
  if (typeof q !== "string" || !q.trim()) {
    return Response.json({ error: "Missing query" }, { status: 400 })
  }
  if (!process.env.INFERENCE_API_KEY || !process.env.INFERENCE_URL) {
    return Response.json({ error: "Not configured" }, { status: 503 })
  }
  // Enforced here too: the button not rendering elsewhere does not close the endpoint.
  if (locale !== DEFAULT_LOCALE) {
    return Response.json({ error: "Unsupported locale" }, { status: 400 })
  }

  const question = q.slice(0, 500)
  // A bare name skips search: retrieval only finds a loosely related page for it.
  if (isBareBuyName(question)) {
    const code: AskNoMatchCode = "buy-route"
    return Response.json(
      { error: "Nothing to ground an answer in", code },
      { status: 422 }
    )
  }
  const referral = matchReferral(question)
  const [ground, found, sibling] = await Promise.all([
    groundRecords(
      referral?.ground ?? [],
      question,
      referral?.trigger ?? "",
      locale
    ),
    retrieve(question, locale),
    siblingExcerpts(question, referral),
  ])
  const grouped = groupExcerpts([...ground.records, ...found.records], {
    maxPages: MAX_PAGES - sibling.length,
  })
  if (!grouped.length && !sibling.length) {
    // A local payment app or exchange: the country picker helps, "English only" does not.
    const buyQuery = matchBuyQuery(question)
    if (!buyQuery && (ground.failed || found.failed)) {
      return Response.json({ error: "Search unavailable" }, { status: 502 })
    }
    const code: AskNoMatchCode = buyQuery ? "buy-route" : "no-match"
    return Response.json(
      { error: "Nothing to ground an answer in", code },
      { status: 422 }
    )
  }
  const leads = await leadParagraphs(
    grouped.map((excerpt) => excerpt.url.split("#")[0]),
    locale
  )
  const excerpts = [...sibling, ...withLeads(grouped, leads)]

  const citations = new Citations(excerpts.length)

  const messages = buildMessages(question, excerpts, referral)
  // One deadline for both attempts, so a slow failure cannot double the wait.
  const deadline = AbortSignal.timeout(TIMEOUT_MS)
  const started = Date.now()
  const complete = (model: string) =>
    fetch(`${process.env.INFERENCE_URL.replace(/\/+$/, "")}/chat/completions`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${process.env.INFERENCE_API_KEY}`,
        "content-type": "application/json",
      },
      signal: deadline,
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.2,
        max_tokens: MAX_TOKENS,
        stream: true,
        // DeepSeek-V4.1-Flash thinks by default at effort 50, which spends `max_tokens`
        // reasoning and returns an empty answer. "none" is the only off value it takes.
        reasoning_effort: "none",
      }),
    }).catch((error) => {
      console.error("[ask] inference request to %s failed:", model, error)
      return null
    })

  let upstream = await complete(process.env.INFERENCE_CHAT_MODEL)
  // The proxy's own fallback does not cover this model group, so retry here, once,
  // before any token has streamed, and only while half the deadline is left to answer in.
  const fallback = process.env.INFERENCE_FALLBACK_MODEL
  if (
    fallback &&
    fallback !== process.env.INFERENCE_CHAT_MODEL &&
    Date.now() - started < TIMEOUT_MS / 2 &&
    (!upstream || upstream.status === 429 || upstream.status >= 500)
  ) {
    console.error(
      "[ask] %s failed with %s, retrying on %s: %s",
      process.env.INFERENCE_CHAT_MODEL,
      upstream?.status ?? "(no response)",
      fallback,
      upstream ? (await upstream.text().catch(() => "")).slice(0, 500) : ""
    )
    const second = await complete(fallback)
    // A busy primary keeps its retry-after unless the fallback actually answers.
    const busy = upstream?.status === 429 || upstream?.status === 503
    if (second?.ok || !busy) upstream = second
    else await second?.body?.cancel().catch(() => {})
  }

  // Passed through so the client can say how long to wait. A 503 is the provider out of
  // capacity: the reader is told the same, analytics keep it apart.
  if (upstream?.status === 503) {
    console.error(
      "[ask] upstream 503 %s",
      (await upstream.text().catch(() => "")).slice(0, 500)
    )
  }
  if (upstream?.status === 429 || upstream?.status === 503) {
    const retryAfter = upstream.headers.get("retry-after") ?? "20"
    return Response.json(
      { error: "Upstream busy", retryAfter: Number(retryAfter) || 20 },
      { status: upstream.status, headers: { "retry-after": retryAfter } }
    )
  }
  if (!upstream?.ok || !upstream.body) {
    // The client only ever sees a generic 502, which makes a rejected parameter and a
    // wrong model name indistinguishable. The body says which.
    console.error(
      "[ask] upstream %s %s",
      upstream?.status ?? "(no response)",
      upstream ? (await upstream.text().catch(() => "")).slice(0, 500) : ""
    )
    return Response.json({ error: "Upstream unavailable" }, { status: 502 })
  }

  const stream = new ReadableStream({
    async start(controller) {
      const reader = upstream.body!.getReader()
      const decoder = new TextDecoder()
      let sse = ""
      let answer = ""
      let held = ""
      let cutShort = false

      const finish = (code?: AskErrorCode) => {
        const tail = citations.flush()
        if (tail) controller.enqueue(event({ type: "token", value: tail }))
        if (code) controller.enqueue(event({ type: "error", code }))
        else {
          // Follow-up only from the page the answer leaned on most: its first citation.
          const cited = citedSources(excerpts, citations.used)
          const lead = cited[0]?.url.split("#")[0]
          controller.enqueue(
            event({
              type: "sources",
              sources: cited,
              referral: referral && {
                name: referralLabel(referral),
                url: referral.url,
              },
              followup: lead && lead in ASK_FOLLOWUPS ? lead : undefined,
            })
          )
        }
        controller.close()
      }

      try {
        for (;;) {
          const { done, value } = await reader.read()
          if (done) break
          sse += decoder.decode(value, { stream: true })
          const lines = sse.split("\n")
          sse = lines.pop() ?? ""
          for (const line of lines) {
            if (!line.startsWith("data:")) continue
            const data = line.slice(5).trim()
            if (!data || data === "[DONE]") continue
            let delta = ""
            try {
              const choice = JSON.parse(data)?.choices?.[0]
              delta = choice?.delta?.content || ""
              // The model ran into MAX_TOKENS.
              if (choice?.finish_reason === "length") cutShort = true
            } catch {
              continue
            }
            if (!delta) continue
            answer += delta
            held += delta
            const address = checkAddress(answer)
            if (address === "pending") continue
            if (address === "address") {
              await reader.cancel()
              return finish("address")
            }
            controller.enqueue(
              event({ type: "token", value: citations.feed(held) })
            )
            held = ""
          }
        }
        if (!answer.trim()) return finish("empty")
        // Nothing followed the 40th digit, so it was an address after all.
        if (held) return finish("address")
        finish(cutShort ? "truncated" : undefined)
      } catch {
        finish("truncated")
      }
    },
  })

  return new Response(stream, {
    headers: {
      "content-type": "application/x-ndjson; charset=utf-8",
      "cache-control": "no-store",
    },
  })
}
