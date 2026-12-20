# Site search on ethereum.org

TL;DR: site search runs on a self-hosted [Typesense](https://typesense.org/) instance, indexed by DocSearch, with one collection per locale. It replaced Algolia DocSearch, which was sponsored rather than self-hosted.

## How the index is built

`typesense/docsearch-scraper` crawls production ethereum.org from each locale's sitemap and extracts one record per content block, keyed by the headings above it. The crawl is driven by `typesense/scraper-config.json` -- selectors for each heading level, elements to strip, and the field definitions the collection is created with.

Every locale is its own collection (`ethereumorg-en`, `ethereumorg-ja`, …) rather than one combined index. A combined crawl took roughly 16 hours; per-locale crawls run in parallel and finish in about 25 minutes each, and a failure in one locale can't hold up the other 24.

Indexing runs from `.github/workflows/typesense-index.yml`: English after every push to `master` (releases and hotfixes), and every locale weekly on Friday evening. The push run waits until ethereum.org serves the pushed commit, read from the `sentry-release` value in the homepage's Sentry `baggage` meta tag, so it never crawls the previous deploy. It fails if the deploy hasn't shown up after about two hours, and steps aside without crawling if a newer push to `master` lands before its own deploy goes live (the newer push's run crawls instead). A promoted crawl serves immediately; search and Ask AI query the alias, so no redeploy is needed. It can also be run by hand from the Actions tab for one locale, a few, or all of them.

A Netlify rollback or a redeploy without a new commit doesn't trigger a crawl; the weekly run, or a manual `en` run, covers those, as it does a failed push run. Every run checks out `master` (a push run, its own commit), so the search config it applies (`typesense/*.json`, `src/scripts/typesense/`) matches the content production serves: a curation change merged to `dev` takes effect with the release that ships it. Weekly and manual runs still take their workflow steps from `dev`, so a step that calls a new script flag waits for that release too.

## What the crawler sees

- Translated pages are separated by collection, and additionally carry a `language` field, so a search never mixes locales.
- The crawler follows links as well as the sitemap and ignores `noindex`, so a noindex page that something links to still gets indexed. Keep it out with a regex in `stop_urls` (`typesense/scraper-config.json`); course lessons, Course Mastery and the profile are excluded this way.
- `aside`, `nav`, `footer` and `style` elements are stripped before indexing. Semantic markup therefore doubles as a way to keep content out of search -- wrapping a callout, banner or quiz in `aside` excludes it.
- A record's anchor is its heading's own `id`, else the last `id` inside the heading, else the nearest sibling or ancestor `id`; text records inherit the anchor of the heading above them. Radix generates its ids (`radix-…`) per build, so a heading rendered inside an Accordion, Tabs or similar primitive needs an explicit id -- `headingId` on `AccordionTrigger`, or `slugify(text, { unicode: true })` -- or its search results link to an anchor that breaks on the next deploy. `ExpandableCard` derives one from its `title` automatically.
- Ranking hints reach the index as `docsearch:*` meta tags emitted by `src/lib/utils/metadata.ts`. The scraper copies any tag with that prefix onto every record it extracts from the page, which is how `pagerank` and `category` get in.

## Publishing is gated

The scraper crawls into a staging collection. A separate promote step swaps the live alias onto it only if the new index passes a size check, has a sortable `pagerank`, and returns documents for its own language. A refused promotion leaves the previous index serving, so a bad crawl degrades freshness rather than breaking search.

Pinned results live in `typesense/curation.json` as query-to-URL mappings, in the repo rather than in a dashboard. Document ids change on every crawl, so pins are re-resolved against the new collection each time it is published. Pins match the query string exactly, so rules that name an ETHGlossary term also carry that term's forms in every locale, generated into `typesense/curation-aliases.json` by `pnpm typesense:localize-curation` and pinned alongside the English query.

## What the modal shows beyond page results

Three behaviors live in the app rather than the index, in `src/components/Search/SearchModal.tsx`.

**A page leads its own sections.** Results are grouped by page, and where the index returns only sections of one, a row for the page itself is synthesized from the heading every record carries. Without it a search can offer three anchors into a page it never offered on its own.

**Some pages are withheld.** The homepage, because what the crawler extracts from it is hero copy that appears more fully on the pages it links to. The glossary, unless searched for by name -- every entry is a one-word heading, which is an exact match for any one-word query and outranks the page actually about the term.

**A `0x` value or an ENS-style name gets block explorers instead.** Site content cannot answer it. Which networks appear comes from `src/data/networks/networks.ts`; see the runbook. We never probe explorers to find which chain a value belongs to, since that would hand the reader's address to every one of them on each keystroke -- all networks are offered and the reader picks.

## Ask AI

Ask AI (`app/api/ask/`) answers from the same English index: it retrieves sections for the question, groups them into at most eight numbered page excerpts and has the model cite them. Two kinds of sibling-site referral live in `src/data/search-referrals.ts`, matched by literal trigger words. A handoff (Devcon, ESP, EIPs) tells the model the topic is answered elsewhere and not to assemble an answer from passing mentions. A `see-also` referral (pq.ethereum.org, for quantum and AI security) keeps the answer grounded in ethereum.org, always includes that topic's own pages (`ground`) whatever retrieval ranks, and links the sibling site under the answer for the latest, since that is where the facts change first. With a `source`, the sibling's own `llms-full.txt` is read at answer time (cached for an hour), and its best-matching sections are cited first, so an edit on that site reaches answers within the hour without a deploy or re-crawl here; the status line names that site while the answer loads. A `short` name (PQAI27) prefixes those cited sections and joins the full name on the link, so readers connect the two.

`typesense/ask-eval.json` holds questions with the pages, referral and wording each answer should and should not have. `pnpm typesense:ask-eval -- --origin <deploy URL>` asks a deploy every one and exits non-zero on a failure. Answers are generated, so re-run a single failure before acting on it.

## Patches to the search library

`patches/typesense-docsearch-react.patch` changes two constants the package gives no way to configure. Both are load-bearing; a version bump must re-verify them, and `tests/unit/search/explorer-query.spec.ts` fails if the first stops applying.

- `MAX_QUERY_SIZE` 64 to 512. It is enforced twice -- as the input's `maxLength` and as a slice on every keystroke -- so a 66-character transaction hash was silently truncated and never matched.
- `groupBy` gains a per-item opt-out. It caps every section at five rows as a stand-in for `distinct`, which is right for content results but silently dropped four of the nine explorer rows.

## Resources

- Operator runbook, secrets and local commands: [`typesense/README.md`](../typesense/README.md)
- [Typesense documentation](https://typesense.org/docs/)
- [typesense-docsearch-scraper](https://github.com/typesense/typesense-docsearch-scraper)
