# Language picker

Switches the site's locale and text direction.

## Sub-features

- Desktop nav button `Languages EN` opens a filterable list (placeholder
  `Type to filter`), options like `Español Spanish`, `العربية Arabic`.
- Mobile: inside the drawer, `getByTestId('mobile-menu-language-picker')`.
- Arabic flips the layout to RTL (`<html dir="rtl">`, logo moves right).

## How to get to it (user POV)

Any page, nav button. No account.

## Driving it with e2e

No e2e test yet; `tests/e2e/global.spec.ts` covers it in Playwright. Locators
(check with `locate`): `screen.getByRole('navigation', 'Primary')
.getByRole('button', /Languages/)`, `screen.getByPlaceholder('Type to
filter')`, `screen.getByRole('option', /^Español/)`. Live walk:
`open_session`, `tap` Languages, `type` `es`, `tap` the option, `observe`.

## Proof

URL gains `/es/` (or `/ar/`), `<html lang>` matches
(`browser.evaluate(() => document.documentElement.lang)`), Arabic sets
`dir="rtl"`.

## Charters

```
locale-switch|web|skeptic|Starting at /wallets/find-wallet/, switch to Español and then Arabic; report text left in English that should be translated, a page that changes route, or layout that does not mirror in Arabic
```

## Gotchas

- Only `en`, `es`, `ar` are built (`NEXT_PUBLIC_BUILD_LOCALES`); picking any
  other locale 404s locally. The Playwright test that switches to `zh` fails
  here for that reason.
- Untranslated pages fall back to English content by design.
