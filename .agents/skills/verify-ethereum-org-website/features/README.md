# Feature map

One file per user-facing feature, from the user's point of view. The site
has hundreds of content routes; these are the interactive surfaces. Map
more (dapps `/apps/`, staking, roadmap, quizzes, tutorials listing) when a
change touches them.

| Feature | Route | Test | Status |
| --- | --- | --- | --- |
| [Primary navigation](navigation.md) | every page | `tests/smoke.e2e.ts` | tested (landmark only) |
| [Find a wallet](find-wallet.md) | `/wallets/find-wallet/` | `tests/find-wallet.e2e.ts` | tested |
| [Language picker](language-picker.md) | every page, nav | none | untested |
| [Content pages](content-pages.md) | `/what-is-ethereum/`, `/developers/docs/...` | none | untested |
| [Site search](search.md) | every page, nav | none | untested (needs Typesense env) |
