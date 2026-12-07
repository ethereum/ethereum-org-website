# Find a wallet

A filterable wallet catalog with persona shortcuts, sidebar filters, a
results counter, and a per-wallet detail modal.

## Sub-features

- Persona cards (`New to crypto`, `Developer`, `Finance`, `Hardware`, `NFTs`)
  toggle a set of base filters; several AND-combine.
- Sidebar filters: Device (`Hardware`, ...), `Advanced filters` (`Multisig`,
  ...), `Reset`. Below lg the sidebar is a `Filters` dialog.
- Counter `Wallets found: <shown> / <total>`.
- Wallet card opens a detail `dialog` (URL unchanged); `Full details` goes to
  `/wallets/find-wallet/<slug>/` with `Similar wallets`.
- Deep links: `?devices=hardware`, `?advanced=...`, `/personas/<id>/`.

## How to get to it (user POV)

Nav `Use` > `Choose your wallet` (label from `nav-find-wallet-label`, check with `locate`), or `/wallets/find-wallet/`. No account.

## Driving it with e2e

`tests/find-wallet.e2e.ts` pins the NFTs persona and the modal. Locators:
`screen.getByRole('heading', 'Find the best crypto wallet for Ethereum')`,
`screen.getByText(/Wallets found:\s*\d+\s*\/\s*\d+/)`,
`screen.getByTestId('persona-cards-container').getByRole('checkbox', /^NFTs\b/)`
to assert; to click, the card's overlay
`browser.locator('[data-testid="persona-cards-container"] a[href$="/personas/nfts/"]')`
(the checkbox is `sr-only` under an `aria-hidden` link). Wallet card:
`browser.locator('a[href*="/find-wallet/metamask/"]').first()`, then
`screen.getByRole('dialog')`. More flows (reset, device filter, deep links,
UTM preservation) are in `tests/e2e/find-wallet.spec.ts` and its page object.

## Proof

After NFTs: its checkbox is checked, the counter's shown < total, URL is
`/wallets/find-wallet/?advanced=...`. Modal: dialog contains `MetaMask`, URL
still ends `/find-wallet/`, Escape hides it. Screenshots `nfts-filtered`,
`metamask-modal`.

## Charters

```
find-wallet-counts|web|skeptic|Starting at /wallets/find-wallet/, toggle each persona card and two sidebar filters, then reset; check the persona counts, the Wallets found counter, and the cards shown agree every time
find-wallet-urls|web|default|Starting at /wallets/find-wallet/, apply filters, reload, go back, and open the copied URL in place; report filters that are lost, doubled, or not reflected in the URL
```

## Gotchas

- Wallet list and counts come from mock data; numbers differ from production.
- The real checkbox is `sr-only`; tapping it fails with "intercepts pointer
  events". That is the overlay link doing its job, not a bug.
