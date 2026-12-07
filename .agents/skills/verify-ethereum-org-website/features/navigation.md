# Primary navigation

The top bar on every page: logo, mega-menus, search, theme toggle, language
picker; a drawer on mobile.

## Sub-features

- Desktop menus `Learn`, `Use`, `Build`, `Participate`, `Research`,
  `Organizations`, each a button opening links (e.g. Build > `Builder's home`
  to `/developers/`).
- Mobile (<= md breakpoint): `Toggle menu button` opens a `dialog` drawer
  with the same sections.
- Theme toggle (moon icon) and `Languages EN` button.

## How to get to it (user POV)

Any page, starting at `/`. No account.

## Driving it with e2e

`tests/smoke.e2e.ts` pins `screen.getByRole('navigation', 'Primary')`.
Menus: `nav.getByRole('button', 'Build')`, then hover and
`nav.getByRole('link', "Builder's home")` (names from
`src/intl/en/common.json`, see `tests/e2e/fixtures/testData.ts`). Logo:
`getByTestId('nav-logo')`. Live walk: `open_session`, `observe`, `hover` the
Build node, `observe`, `tap` the link.

## Proof

URL becomes `/developers/` and its h1 renders; the menu closes.

## Charters

```
nav-menus|web|skeptic|Starting at /, open every Primary navigation menu and follow one link from each; report links that 404, land on the wrong page, or leave the menu open
nav-keyboard|web|default|Starting at /, operate the Primary navigation with the keyboard only (Tab, Enter, Escape, arrows); report menus that trap focus, cannot close, or skip items
```

## Gotchas

- The menus open on hover and click; a screenshot taken mid-transition shows
  a half-open panel.
- Each first visit to a linked route compiles for ~20s in dev.
