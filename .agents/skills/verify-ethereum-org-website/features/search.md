# Site search

A modal search (Typesense, one collection per locale) opened from the nav or
Ctrl+K.

## Sub-features

- Nav `search` button (`getByTestId('search-input-button')` desktop,
  `search-button` mobile) or Ctrl/Cmd+K opens `getByTestId('search-modal')`.
- Typing in its `searchbox` lists results in a `listbox`; no match shows "No
  results".

## How to get to it (user POV)

Any page. No account.

## Driving it with e2e

No e2e test. It needs `NEXT_PUBLIC_TYPESENSE_HOST`, `_PORT`, `_PROTOCOL`,
`_SEARCH_KEY` (and optionally `_COLLECTION_PREFIX`) in `.env.local`; this
checkout has none, so every query returns nothing. With them set, follow
`HomePage.search()` in `tests/e2e/pages/HomePage.ts`.

## Proof

The `listbox` shows options for a valid query; an invalid query shows "No
results" and no listbox.

## Charters

```
search-queries|web|fuzzer|Starting at /, open search and query empty, 300 characters, unicode, "eth staking", and a misspelling; report crashes, stale results, or a modal that cannot be closed
```

Run it only with the Typesense env set; otherwise every finding is the
missing key.

## Gotchas

- Ranking changes ship as `docsearch:*` meta tags and only show after a
  production re-crawl (`docs/site-search.md`); local search never reflects
  them.
