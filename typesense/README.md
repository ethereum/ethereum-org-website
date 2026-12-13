# Typesense search index

Search is served from a self-hosted Typesense instance, one collection per locale
(`ethereumorg-en`, `ethereumorg-ja`, …). Collections are rebuilt by
`.github/workflows/typesense-index.yml`: English after every production deploy (dispatched
by `netlify/plugins/search-reindex`, see `docs/site-search.md`), and every locale weekly on
Friday evening (22:00 UTC).

Run it by hand from the Actions tab. The `locales` input takes a comma- or
space-separated list (`ja,ar`); leave it blank to rebuild all 25. Locales run five at a
time -- enough parallelism to finish in about two hours, gentle enough on production
ethereum.org and on the shared Typesense box.

## Why one collection per locale

A single combined index took ~16 hours to crawl, which is past GitHub Actions' 6-hour job
limit and made every locale wait on every other. Per-locale collections run as parallel
matrix jobs of ~25 minutes each, and a failure in one locale can't block or delay the
rest. Each collection can also declare its own tokenization, which is what Chinese
segmentation needs.

## The three steps

1. **Scrape** — `typesense/docsearch-scraper` crawls production ethereum.org into
   `ethereumorg-staging-<locale>`. Ranking hints come from the `docsearch:*` meta tags
   emitted by `src/lib/utils/metadata.ts`; the scraper copies any such tag onto every
   record it extracts.
2. **Promote** (`pnpm typesense:promote`) — swaps the `ethereumorg-<locale>` alias onto
   the new collection, but only if it passes: at least 90% of the live document count,
   a sortable `pagerank` field, and a non-zero count for its own language. On refusal the
   alias is left alone, so search serves slightly stale results rather than none.
3. **Curate** (`pnpm typesense:curate`) — applies the pinned results in
   `typesense/curation.json`, plus their localized forms from
   `typesense/curation-aliases.json`.

The scraper would otherwise swap its own alias the moment a crawl ends, with no checks at
all. Scraping to a staging name and promoting separately is what makes the swap
conditional -- the equivalent of Algolia's `safetyChecks.beforeIndexPublishing`.

## Query choices

The parameters the modal sends live in `src/components/Search/SearchModal.tsx`. Two are
worth knowing about because they are not what the library ships.

`group_limit: 1`, against the library's 3. Only one record per page is ever rendered: the
search adapter collapses each group to its best-scoring member and staples the rest onto it
under a key nothing reads. Asking for three returned three times the payload for the same
rows -- 55 KB against 18 KB for "wallet", on every keystroke.

`drop_tokens_threshold: 5` widens a multi-word query that finds fewer than five results.
The knobs usually reached for first do nothing here: typo correction is on by default, and
`walet` already returns 390 results, all of them wallet pages, so `num_typos` and
`typo_tokens_threshold` measure identical at every value. What a misspelling costs is rank,
not recall. Measured against the labeled queries misspelled one character each, this moves
hit@5 from 65% to 71% and leaves hit@1 on the correctly spelled set unchanged.

## Tokenization

Typesense splits on whitespace unless a field declares its language, which leaves CJK text
as a single token -- a search on `/zh/` comes back near-empty. The workflow sets `locale` on
`content` and the `hierarchy.lvl*` fields per crawl, for the languages Typesense has
customizations for: `ja`, `ko`, `ru`, `uk`, and `zh` (which `zh-tw` maps onto). Everything
else falls back to `en`, which covers European languages well.

No promote gate can catch a mistake here: the size and field checks pass, and the relevance
gate is English-only, so a CJK index that barely searches still promotes green.

## The scraper is a version behind

Typesense v30 replaced per-collection synonyms and overrides with synonym sets and curation
sets. Scraper 0.11.0 still calls the removed v29 endpoints in `commit_tmp_collection`, but
only when the `ethereumorg-staging-<locale>` alias resolves to a previous collection --
which is true from a locale's second run onward. The symptom is a full, successful crawl
that dies with `ObjectNotFound: [Errno 404]` at commit, having indexed everything and
published nothing.

The workflow therefore deletes that alias before every crawl, which makes each run look
like a first run. Nothing else reads it: search queries `ethereumorg-<locale>`, and promote
finds staged collections by name. We define no synonyms, and curation is reapplied from
`curation.json` after every promote, so there is nothing for the transfer to carry over.

A side effect worth knowing: the scraper also deletes the old collection at the end of
`commit_tmp_collection`. With the alias gone it no longer does, which leaves `prune` in
promote as the only thing that deletes collections -- one deleter instead of two racing
over the same names.

A 0.12.x image exists and may address this properly. It is deliberately not taken here:
every relevance number we have -- the field definitions, the `lvl0` XPath, hit@1 of 67% --
was measured on 0.11.0, and swapping the crawler would invalidate that baseline. Upgrading
is worth doing, against the ground truth set, as its own change.

## When promotion is refused

A refusal exits non-zero, so the workflow job fails and the Sentry check-in reports
`error` for that locale's environment. The other locales are unaffected. Check that the
Sentry alert rule fires on _error_ check-ins and not only on missed ones -- the check-in
does arrive, it just carries a failure.

**Curation is skipped as well**, because the step never runs. That is correct on its own
-- the alias did not move, and the collection still serving has its curation set attached
-- but it means a manual promote has to be followed by a manual curate.

Only shrinkage is gated. An index that grows is promoted without comment; the floor exists
to catch a truncated crawl, not to notice change.

The staged collection survives a refusal (`prune` runs only after a successful swap), so
the same index can be re-checked and published by hand:

```sh
# why it refused -- re-runs every check, touches nothing
pnpm typesense:promote -- --locale ja --dry-run

# a legitimate shrink: lower the floor for this run only, then pin
pnpm typesense:promote -- --locale ja --min-ratio 0.7
pnpm typesense:curate  -- --locale ja
```

The refusal log already names each failed gate and the document counts, so the dry run is
mostly for confirming a fix.

`--force` is narrower than it sounds: it bypasses the size ratio and the hit@1 floor, but
not the structural checks. A missing or unsortable `pagerank`, or zero documents tagged
for the locale, refuses either way -- an index that would silently break ranking cannot be
forced through.

Repeated refusals leave staged collections behind, and Typesense holds its indexes in
memory. The next successful promote for that locale prunes them, so this self-corrects --
but a locale that refuses several runs in a row is worth looking at.

Recovering from the Actions tab is not possible today: re-running the workflow re-crawls
and meets the same gate. The commands above need the admin key locally.

## Which networks appear

`src/data/networks/networks.ts` -- the same list `/layer-2/networks` renders. Each entry
carries a `searchExplorer` alongside its existing `blockExplorerLink`, so adding or
removing an L2 there is the only edit; nothing else enumerates them.

The two explorer fields are deliberately separate. `blockExplorerLink` stays whatever that
network's own users expect; `searchExplorer` prefers Blockscout, which is open source.
Explorers with a single route that resolves anything give `search`; those without give
`address` and `tx`, and the type makes it impossible to fill in half a pair.

`addressFormat` says which value shapes a network accepts: `evm` for a 20-byte address or
32-byte hash, `starknet` for a field element that could be either -- which is why Starknet
offers both routes rather than guessing.

EIP-3770 prefixes are typed by hand, and `tests/unit/search/networks-data.spec.ts` checks
each one against `chains.ts`, itself generated weekly from the same registry. A typo fails
CI with the correct value, and an upstream rename turns it red on the next chains update.

## curation.json

Query to ordered list of paths. Paths are locale-agnostic (brand names read the same in
every language, and ethereum.org uses English slugs throughout), so
`/wallets/find-wallet/metamask/` becomes `/ja/wallets/find-wallet/metamask/` for Japanese.

Curation **cannot** be entered in a dashboard. Typesense pins by document id, and the
scraper assigns ids as sequential counters that change on every crawl -- dashboard pins
would silently stop matching after the next run. Storing URLs here and resolving them at
promote time is what keeps them working.

Queries, unlike paths, are not locale-agnostic: a pin matches its string exactly, so the
English rules do nothing for a reader on `/ja/` typing ウォレット. A rule may therefore
name an ETHGlossary `term`, and `pnpm typesense:localize-curation` writes that term's
surface forms in every locale -- canonical term, glossary aliases, heading and tag forms,
plurals -- to `curation-aliases.json`. Curate pins each locale's forms next to the English
query. The generated file is committed and never hand-edited; re-run the command when a
rule gains a `term` or the glossary changes. It is the only thing here that talks to
ETHGlossary: one request per language, by hand, never at query or crawl time.

Not every rule has a term. Brands the glossary does not carry, English-only page titles
and the wallet names stay English-only, which is also how the pin behaves for a reader who
types the English word in any locale.

## CORS

The Typesense server must run with `--enable-cors`. The browser queries it directly, and
without an `Access-Control-Allow-Origin` header the response is discarded client-side --
the server returns 200, so the modal shows no results and nothing errors visibly.

Origin restriction buys nothing here: the search key ships in the browser bundle by
design, so the same query works from `curl` regardless. The key's scope is the real
control. An allowlist would also break on every new deploy-preview subdomain.

## Secrets

GitHub Actions secrets, which are separate from Netlify's environment variables. The
scripts read these names directly; the one exception is the scraper container, which is
handed the admin key as `TYPESENSE_API_KEY` because that is the name its own entrypoint
reads.

| Secret                 | Used for                                                                                                                                                |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `TYPESENSE_URL`        | full origin. The scraper's `TYPESENSE_HOST` is derived from it, so the two can't disagree                                                               |
| `TYPESENSE_ADMIN_KEY`  | collections, aliases, document import, curation                                                                                                         |
| `TYPESENSE_SEARCH_KEY` | queries; the admin key cannot search                                                                                                                    |
| `SENTRY_DSN`           | cron check-ins, one monitor environment per locale. Optional -- if unset the check-in steps no-op, so monitoring can never be the reason indexing fails |

## Local runs

The scripts read the same variable names as the secrets above, so `.env.example` works as
written. Both keys are required -- the admin key cannot search, and promote and curate both
query -- though a read-only command falls back to the `NEXT_PUBLIC_TYPESENSE_*` values in
`.env.local`, so it needs nothing the app does not already have.

```sh
pnpm typesense:promote -- --locale en --dry-run
pnpm typesense:curate  -- --locale en --dry-run
pnpm typesense:promote -- --all
```
