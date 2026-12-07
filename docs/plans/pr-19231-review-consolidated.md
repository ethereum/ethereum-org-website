# PR #19231 — consolidated code review

`feat(search): block explorer results and page-level grouping` · `feat/typesense-v2` → `feat/typesense-search` · diff `e3d4384b0d…39dc59b494` (26 files, +1811/−204)

Sources (2026-09-11 13:26):

- `/mattpocock-skills:code-review PR 19231` — session `d773a9ed`, two axes (Standards vs. repo conventions, Spec vs. PR description), 2 sub-agents, key claims re-verified against the published library tarball.
- `/code-review PR 19231` — session `88761336`, 10 findings, no per-finding verification pass (no `verdict` set).

Neither ran `pnpm test:unit` (the guard test reads `node_modules/typesense-docsearch-react`, needs the branch installed).

## 1. Both reviews flagged it (highest confidence)

### A. `only_content_level: true` reshapes the index — undocumented
`typesense/scraper-config.json:134`. The scraper skips every non-content node *before* the `min_indexed_level` test, so **no lvl0–lvl6 records are produced at all**.

Knock-ons: `withPageRow`'s `items.some(type === "lvl1")` branch and the lvl1 sort in `transformItems` are dead in production; `sort_by … item_priority:desc` can't break ties toward the h1 because no h1 record exists; the PR's own "Known gaps" remedy (`min_indexed_level: 0`) is a no-op under this flag. Pages whose copy lives in cards/tables/divs rather than `p`/`li` produce zero records and drop out of search.

It is the largest behavioural change in the PR and appears nowhere in the description. **The two reviews split on the failure direction**: built-in reads the lvl1 page-row gap as becoming permanent; mattpocock reads `withPageRow`'s bail as never firing, so it *always* synthesizes. Unresolvable without a re-crawled index — author call.

### B. `SORT_BY` / `QUERY_BY` are not actually shared; pointer is stale
`src/scripts/typesense/client.ts:53` documents these as shared "so a script cannot measure something users never receive" — then `SearchModal.tsx:300` re-types the same literal. `group_by: "url_without_anchor"` is hardcoded in both `SearchModal.tsx:286` and `promote.ts:197` and isn't exported at all. The invariant is enforced nowhere.

Fix note (mattpocock): `client.ts` touches `ADMIN_KEY` at module scope, so the browser *can't* import it — this needs a keyless shared-params module, not a plain import.

### C. Patch covers only `dist/esm`
`patches/typesense-docsearch-react.patch`. `main` is the UMD build, which still inlines `maxLength: 64` (66-char tx hashes truncated) and the hard 5-row `groupBy` cap; only `module` is patched.

**The reviews disagree on live impact**: built-in claims Next's server compiler resolves `['main','module']` and so picks the unpatched UMD *today*; mattpocock verified client bundling resolves `module` and calls it **inert today**, with the exposure being that `explorer-query.spec.ts:205` reads the esm file only and wouldn't notice a resolution change. Either way: patch both builds, or assert on the UMD file too.

### D. Stale cross-references
`client.ts:48` and `promote.ts:194` both point at `src/components/Search/index.tsx`, which this PR emptied of search params. A third lives at `docs/stack.md:16` (the sub-agent missed it). `docsearch.css:228` still says "colour" after the American-spelling commit.

## 2. Correctness / privacy — built-in review only

1. **Pasted addresses leak to Matomo** (`SearchModal.tsx:204`). Explorer rows render via `BaseLink`, whose external branch fires `trackCustomEvent({eventName: \`Clicked on external link - ${href}\`})` (`src/components/ui/Link.tsx:117-127`) with the full `…/search-results?q=0x<address>`. The PR refuses to hand the value to explorers by probing, then records it verbatim in analytics on the first click. Pass a value-free `customEventOptions` eventName, or a plain `<a target="_blank" rel="noopener noreferrer">`.
2. **Positional explorer `objectID`s collide in Recent** (`SearchModal.tsx:161`). IDs encode only group/row position, so clicking "Base" for address A then address B makes `createStoredSearches.add` splice out A's saved entry. Include the value (or a hash) in the id.
3. **Explorer sections pollute "Try searching for"** (`SearchModal.tsx:261`). `DocSearchModal` harvests `searchSuggestions` from `Object.keys(sources)`, now including injected explorer headings — the no-results screen offers "Search this address on Blockscout" as a prefill query that returns nothing.
4. **Glossary escape hatch is English-only** (`searchResults.ts:108`). `isGlossaryUrl` is locale-aware but the "user asked for it by name" test is `/glossar/i`, so 用語集 / "glosario" never match and the glossary is unfindable in 24 locales.
5. **ENS path calls `targetsFor(…, 0)`** (`explorerQuery.ts:154`), whose fallback is `digits === EVM_ADDRESS_DIGITS ? address : tx` — always `/tx/` for 0. Works today only because the eth-prefixed entry defines `search`. Guard on `hasSearchRoute(mainnet.explorer)`.
6. **`chain.shortName` can break `pnpm type-check` on a chains sync** (`networks-data.spec.ts:66`). `chains.ts` is `JSON.stringify(...) as const`, which drops undefined keys; one chain without `shortName` upstream fails the *automated sync* PR. Read as `(chain as { shortName?: string }).shortName`, or make it optional on `Chain`.
7. **`stem: true` with no per-field locale** → English stemmer for all 25 locale collections (JA/RU/AR stemmed with English rules). Also falsifies `typesense/curation.json`'s `_comment` ("the index does not stem…"), making the singular/plural pins redundant.

## 3. Standards — mattpocock only

1. **Comment volume — the dominant issue in the diff.** Global instruction is "default to no comment; one or two lines max; no multi-line explanatory blocks, no design history." Breached pervasively: `SearchModal.tsx:291-302` (11-line block narrating "hit@10 improves 81% → 84%"), `searchResults.ts:64-81` (18-line doc with rejected-alternative rationale), `explorerQuery.ts:43-50` (8-line probability essay), `docsearch.css` (3–5 line why-the-vendor-was-wrong paragraph per rule), plus a 4-line prose comment injected into vendor source via the `.patch`. Load-bearing ones (the `truncate`/atomic-inline CSS gotcha, the `transformItems` zero-results constraint) qualify; the rest belongs in `docs/site-search.md`, which this diff already updates.
2. **Raw `<a>` instead of `BaseLink`** — `SearchModal.tsx:200` returns `<a href={hit.url}>` for every content hit while using `BaseLink` two lines down for explorer hits. Against `design-system/SKILL.md:25`. Verified verbatim.
3. **Types outside `src/lib/types.ts`** (`docs/code-conventions.md`): `ExplorerKind`/`Role`/`Target`/`Group`/`Query`/`Network` in `explorerQuery.ts`, `PageResult` in `searchResults.ts`, `AddressFormat`/`SearchExplorer` in `networks.ts`. Colocation is defensible but it's a documented rule.

Smells (judgement calls): four type-system bypasses in one file (`__explorerIcon`, `__docsearchNoLimit` via `as unknown as {…}`, `as unknown as DocSearchHit[]`, the `transformSearchClient` double cast); `SearchModal.tsx` grew 372 lines and now owns env config, title mutation, explorer synthesis, row rendering, navigation and the translations map (Divergent Change); `truncateHex(value, lead = 10, tail = 8)` params only ever defaulted outside tests (Speculative Generality); `networks-data.spec.ts` regex-parses `networks.ts` as text and breaks on reformatting.

## 4. Spec vs. PR description — mattpocock only

- **"The four new `docsearch-explorer-*` strings"** — there are **five** (`address`, `contract`, `hash`, `name`, `transaction`, `src/intl/en/common.json:73-77`); `-name` arrived in `0aeecbf8ce`.
- **"`src/data/explorers.ts` is generated … chain list stays hand-curated in `constants.ts`"** — **neither file exists on the branch.** `fbe03c93d4`/`961983eea3` moved the data into `networks.ts:62-290` as hand-typed `searchExplorer` blocks; `chains.ts` only gained `shortName` so `networks-data.spec.ts:57` can *check* prefixes. Nothing is generated.
- **Scope creep — "Deferred" work that shipped.** The description defers stemming and the 0.12.x scraper image pending #19194; both are in this diff (`"stem": true` on `content` + all seven `hierarchy.lvl*`; `typesense-index.yml:146` `0.11.0` → `0.12.2`). Neither is on the base branch.

## 5. Refuted — do not act on

> "`transformItems` receives the whole flat hit list, so every page's lvl1 is hoisted above every other page's sections."

False. `typesense-docsearch-react@3.4.1` `DocSearchModal.js:220` does `Object.values(groupBy(items, i => i['hierarchy.lvl1'])).map(transformItems)` — it runs once per page group, so `withPageRow`'s "Results arrive one page at a time" is correct and the sort is group-local.

Residual (mattpocock's own, narrow, untested): the grouping key is h1 **text**, not URL, so two distinct pages with an identical h1 merge into one group and `withPageRow` emits a single page row keyed off `items[0].url` for both.

## Verified correct (mattpocock)

8 Blockscout L2s + mainnet; Starkscan/Zircuit as their own sections; every EIP-3770 prefix matches `chains.ts` `shortName`; 56-digit Starknet floor; `.eth` 3-char minimum; `MAX_QUERY_SIZE` 512; `groupBy` opt-out via `__docsearchNoLimit`; `/search-results?q=` routing; homepage/glossary withholding. `docs/site-search.md` and `typesense/README.md` are truthful.
