# Find-wallet A/B follow-ups

**Status 2026-09-09:** both PRs pushed as drafts: PR A = #19251, PR B = #19252 (base dev).
- PR A: worktree `.claude/worktrees/find-wallet-seo-titles`, branch `feat/find-wallet-seo-titles`, commit c09d096eb6 (includes e2e fixture fix: heading now reads `page-find-wallet-title`).
- PR B: worktree `.claude/worktrees/find-wallet-persona-filters`, branch `feat/find-wallet-persona-filters`, commit 50209f4bb1. Prod build green; e2e 19/20 desktop+mobile Chrome, the 1 failure (modal 'Full details' soft nav) is the local image-optimizer connection-pool stall, passes with `_next/image` stubbed.
- Persona-page HTML: 488KB vs index 544KB (prod build, en, mocks).
- Perf pass 2026-09-09 (local prod builds, 6x CPU throttle, iPhone 12, `_next/image` stubbed), baseline = origin/dev:
  - TTFB: all pages static, ~15-20ms both builds (local).
  - HTML gzip: index 72.4 -> 73.4KB; persona page 60.5 -> 70.7KB (ships all 48 wallets, 16 hidden). JS +10.6KB gzip (client modal).
  - INP steady: openModal 80 -> 56ms; filterSheet 112 -> 104ms; deviceToggle (desktop) 160 -> 136ms; personaToggle 280ms mobile / 184ms desktop (was a route navigation).
  - INP early (hydration-bound) ~1.5-2.0s at 6x on both builds, unchanged class.
  - Fix commit 74734f64b2: server-built filter options (stable refs) + startTransition for the modal; before it openModal was 904ms.

Source: https://ethorg-analytics-hub.vercel.app/matomo/ab-test-find-wallet-catalog.html ("Do this").
Base: `origin/dev` (post #19218 cleanup). `pr-19124` predates the cleanup; do not branch from it.
Skipped on purpose: "put a wallet link back on the card" (product decision), "add more wallets" (item 5).

## Decisions (grilled 2026-09-08)

| Topic | Decision |
| --- | --- |
| Persona logic | Own filter axis on precomputed `wallet.personas`; multiple personas AND-combine. Sidebar checkboxes untouched. |
| Persona page SSR | Persona page = index page + `initialSelection={{personas:[id]}}`. All wallets ship; non-matching cards SSR with `hidden`. JSON-LD + last-updated keep using the subset. |
| URL update | `history.replaceState` only. Hero/H1 does not change client-side. No pushState (Back would route-change). |
| Persona ↔ path | Exactly 1 persona → `/wallets/find-wallet/personas/{id}/`; 0 or 2+ → `/wallets/find-wallet/`. Swap the trailing segment on `window.location.pathname` (keeps locale prefix). |
| Query params | 5 groups (`devices`, `networks`, `purchases`, `language`, `advanced`), comma-joined, absent when empty. Search text NOT in URL. Read once on mount from `window.location` (no `useSearchParams` → no CSR bailout). Flash for query-derived state accepted; none for path-derived persona. |
| State ownership | `FilterableCatalog` gains controlled `selection`/`onSelectionChange` + `onFilteredChange`. Uncontrolled default kept; `ToolsCatalog` untouched. `WalletsCatalog` owns the bag incl. `personas`. |
| Card counts | Live: wallets in the deferred filtered set that also belong to that persona (old-arm semantics). |
| Reset | Sidebar Reset and empty-state reset clear sidebar filters (+ search for empty state) only. Personas untouched. `Filters (n)` excludes personas. |
| "See all wallets" link | Removed. |
| Card style | Checkbox copied from old `ProductTable/PresetFilters.tsx` `PresetCard`: sr-only Radix `Checkbox` + colored fake box with `Check`, `FieldSet` + sr-only legend. Active card keeps current colored border + tint from `PERSONA_STYLES`. No scroll on toggle. `UserPersona` Matomo event kept verbatim. |
| Titles | Split keys: `metaTitleKey`/`metaDescKey` per persona. Meta title AND H1 get the phrases. Hardware + Developer unchanged. Card titles / breadcrumb leaf keep `titleKey`. |
| Modal | Drop intercepting route; client-side modal, no URL change. Card payload extended with `url`, `discord`, `twitter`; labels shipped once. |
| Packaging | Two PRs. |

## PR A — titles (intl + metadata only)

- `src/data/wallets/personas.ts`: add `metaTitleKey`, `metaDescKey` to each persona.
- `personas/[persona]/page.tsx` `generateMetadata` → meta keys. `personas/[persona]/page-jsonld.tsx` `name`/`description` → meta keys (H1 stays `heroTitleKey`).
- `src/intl/en/page-wallets-find-wallet.json`:
  - New keys: `page-find-wallet-{new-to-crypto,developer,finance,hardware,nfts}-meta-title` and `-meta-description` (descriptions copy the current hero descriptions as starting values).
  - Edit in place: `page-find-wallet-title` and `page-find-wallet-meta-title` → "List of Ethereum wallets: compare by feature"; `page-find-wallet-nfts-hero-title` → "NFT wallets for Ethereum"; `page-find-wallet-finance-hero-title` → "DeFi wallets for Ethereum"; `page-find-wallet-new-to-crypto-hero-title` → "Ethereum wallets for beginners". New meta-title values = same phrases; hardware/developer meta-title = current hero title.
- en only; other locales fall back until the pipeline runs.

## PR B — persona filters, URL sync, client modal

### FilterableCatalog (`src/components/FilterableCatalog/index.tsx`)
- Props: `selection?: CatalogFilterState`, `onSelectionChange?: (next) => void`, `onFilteredChange?: (items: TItem[]) => void`.
- Controlled when `selection` given; `setFilter` calls `onSelectionChange` with the merged bag. `useDeferredValue` stays inside. `resetAll` clears search and calls the consumer-provided reset (must not wipe personas).
- `onFilteredChange` fires from an effect on `filteredItems`.

### WalletsCatalog (`_components/WalletsCatalog.tsx`)
- Owns `selection` (5 groups + `PERSONAS_KEY = "personas"`), `openSlug`, `personaCounts`.
- Initial state: `initialSelection` prop from server (persona page passes `{personas:[id]}`); on mount merge query params from `window.location.search`.
- Effect on `selection`: build path (persona rule) + query string (5 groups) → `history.replaceState(null, "", url)` only when it differs from current.
- `filterFn` adds: `asArray(state[PERSONAS_KEY]).every(p => wallet.personas.includes(p))`.
- Live counts from `onFilteredChange`: for each persona, `filtered.filter(w => w.personas.includes(id)).length`.
- Renders `<WalletPersonaCards>` above `<FilterableCatalog>` (own `Section`, same edge-to-edge scroll classes as today), then one `<WalletDetailModal>` for `openSlug`.
- Reset (`WalletFiltersHeader` + empty state): clear the 5 group keys only.

### WalletPersonaCards → client
- Props: `personas: {id,title,desc}[]` (translated on server), `counts`, `selected`, `onToggle`, `legend`, `countLabel` template.
- Markup/style per Decisions. Toggle → `setFilter(PERSONAS_KEY, toggleId(...), {scroll:false})` + `UserPersona` event.

### Pages
- `page.tsx` and `personas/[persona]/page.tsx`: same props (all wallets, networks/languages/counts from all). Persona page adds `initialPersonaId`. Remove `key={currentPersonaId}` remount and the "See all wallets" block from `WalletsPageBody`.

### Modal
- Delete `find-wallet/layout.tsx`, `find-wallet/@modal/**`.
- `walletData.ts`: `CatalogWalletCard` + `toCatalogCard` gain `url`, `discord`, `twitter`.
- `WalletCatalogLabels.modal`: CROPS labels + tooltips (`CROPS_PROPERTIES` label/desc keys), yes/no, network/device/language labels, fee label + tooltip, `page-find-wallet-full-details`, `page-find-wallet-get-wallet` (pre-rendered per wallet is wasteful → keep template; interpolate on client with simple replace of `{wallet}`), close.
- `WalletDetailModal.tsx` → takes `wallet: CatalogWalletCard`, `labels`, `open`, `onOpenChange`. Body = intercept page JSX moved verbatim, `DetailRow` moved along. CROPS support = `advancedFlags.includes(key)`. "Full details" becomes a normal `InlineLink`. Chains via `getRenderableChains(supported_chains)`.
- `WalletCard`: keep `<a href="/wallets/find-wallet/{slug}/">` (crawlable, modifier-click works) but plain anchor, not next/link (kills 49 prefetches). Plain click → `preventDefault` + `onOpen(slug)`. Keep `open_wallet_modal` event.
- Standalone `[wallet]/page.tsx` untouched (uses `WalletCard`; pass a no-op/undefined `onOpen` so it navigates normally there).

### Tests
- `tests/e2e/find-wallet.spec.ts` + `pages/FindWalletPage.ts`: "persona card navigates" → persona card filters + URL becomes `/personas/nfts/` without reload; second persona → URL back to root; query-param deep link (`?devices=hardware`) pre-checks the box; modal opens with no URL change.

### Verify before opening PR B
- Persona-page HTML size now that every wallet ships.
- Query-param deep link on a persona page (`/personas/nfts/?devices=ios`) round-trips.
- `pnpm type-check`, `pnpm lint`, e2e find-wallet spec, Storybook stories touching WalletsCatalog/FilterableCatalog still render.

## Matomo notes
- Per-wallet modal pageview disappears (no route change); `find-wallet/open_wallet_modal` event remains.
- `WalletFilterSidebar`, `UserPersona`, `Wallet_empty_state` event triples unchanged.
