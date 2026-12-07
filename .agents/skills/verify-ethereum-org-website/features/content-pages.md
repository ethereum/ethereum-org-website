# Content pages

Markdown-driven educational pages from `public/content/**/index.md`: hero,
table of contents, headings with anchors, callouts, images, prev/next
docs navigation.

## Sub-features

- Static pages (`/what-is-ethereum/`, `/staking/`) with a sticky TOC.
- Developer docs (`/developers/docs/...`) with a left sidebar and
  previous/next links.
- Heading anchors: every h1-h4 has a `{#id}`, so `#id` links scroll to it.

## How to get to it (user POV)

Nav `Learn` > `What is Ethereum?`, or the route directly. No account.

## Driving it with e2e

No e2e test yet (`tests/e2e/whitepaper.spec.ts`, `tutorials.spec.ts` cover
some in Playwright). Locators: `screen.getByRole('heading', { level: 1 })`,
the TOC as `screen.getByRole('navigation', ...)` (check its name with
`locate`), heading links by text. Live walk: `navigate
/developers/docs/intro-to-ethereum/`, `observe`, `tap` a TOC entry,
`observe` the path's `#fragment`.

## Proof

The h1 renders the page title, tapping a TOC entry puts its `#id` in the URL
and the heading in view, prev/next land on sibling docs.

## Charters

```
docs-nav|web|default|Starting at /developers/docs/, walk the docs sidebar and next links through five pages; report broken links, TOC entries that do not scroll to their heading, or a sidebar that loses the current page
content-copy|web|skeptic|Starting at /what-is-ethereum/, read the page and follow every in-page link; report anchors that go nowhere, images that never load after scrolling, and claims that contradict another ethereum.org page
```

## Gotchas

- Images lazy-load; scroll and wait before calling one missing.
- First visit compiles MDX for ~20s; the page is blank until then.
