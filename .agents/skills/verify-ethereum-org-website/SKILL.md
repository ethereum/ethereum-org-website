---
name: verify-ethereum-org-website
description: Launch, check, drive, prove, and bug bash the ethereum.org Next.js website (web UI on localhost:3000) with e2e. Use before claiming a UI change to the site works, when asked to verify, screenshot, or record a page in the running app, or to bug bash a route or branch.
---

# Verify ethereum.org

Read the e2e skill first ([../e2e/SKILL.md](../e2e/SKILL.md), or `npx e2e
guide`). This skill only says what is true of this app. The config is
`e2e.config.ts` (one `web` target, tests `tests/**/*.e2e.ts`). The
Playwright suite under `tests/e2e/*.spec.ts` is separate (`pnpm test:e2e`)
but its page objects in `tests/e2e/pages/` are the best source of locators.

**Node:** e2e needs Node >=22.22.3; `.nvmrc` pins 22.22.0, which it refuses.
Prefix every e2e command with `mise exec node@22.23.2 --` (written `E2E=`
below: `E2E="mise exec node@22.23.2 -- npx e2e"`). `.mcp.json` already
launches `e2e mcp` that way.

## Launch

The target's `app.command` runs `pnpm dev` (Turbopack) on port 3000 with
`USE_MOCK_DATA=true` (data layer reads `src/data-layer/mocks/*.json`, no
network) and `NEXT_PUBLIC_BUILD_LOCALES=en,es,ar`; Next also loads
`.env.local`. `reuseExisting: true`, so a server already on :3000 is used
as is, env and all.

A cold `next dev` takes ~5-7 min before `/` answers (startup timeout is
600s), every other route ~20s on first visit. So start one server and keep
it warm instead of letting each run spawn one:

```bash
USE_MOCK_DATA=true NEXT_PUBLIC_BUILD_LOCALES=en,es,ar setsid pnpm dev > .e2e/logs/dev.log 2>&1 &
echo $! > .e2e/logs/dev.pid
until curl -sf -o /dev/null --max-time 600 http://localhost:3000/; do sleep 5; done
```

Only one `next dev` per checkout can run (a second exits "Another next dev
server is already running"), and `http://work/` proxies to the same :3000,
so the user's server and yours are one instance. Never start a second; if
:3000 answers, reuse it and leave it running when done.

## Doctor

```bash
$E2E list                      # loads the config, starts nothing; exit 0, one line per test
$E2E run tests/smoke.e2e.ts    # opens /, pins the Primary navigation landmark; exit 0
```

`list` failing is the config, a dependency, or Node (the version message).
`run` failing with `APP_UNREACHABLE` quoting "Another next dev server" means
the reuse probe (2s) missed a busy server: `curl` `/` once and rerun. An
`ACTION_FAILED: operation timed out` on `app.open` is a cold compile; warm
the route with `curl` and rerun. No sign-in exists on this site.

## Drive

Live, over the `e2e` server in `.mcp.json`: `open_session`, `observe`, the
verbs, and `locate` before writing any locator (topic `mcp`). No
credentials, secrets, or project tools are declared. If the session lacks
the `mcp__e2e__*` tools, the server failed to start (usually Node); fix and
restart the client.

Scripted: `tests/<feature>.e2e.ts`, `screen` for named controls (the nav is
`navigation "Primary"`, headings carry their copy from `src/intl/en/*.json`).
No model is configured, so `agent.*` steps fail with `MODEL_UNAVAILABLE`;
write deterministic steps. Decorative overlays on cards (`aria-hidden` links,
`sr-only` checkboxes) intercept clicks: tap the element on top via
`browser.locator(css)` and assert on the accessible control. Viewport is
1280x720 (desktop nav); mobile menu needs `web({ viewport })` in a test
target.

## Evidence

Every run writes `.e2e/report.json`; a failed test gets
`.e2e/results/<test>/trace.md`; `--trace on` gives passing tests one;
`app.screenshot('<name>')` saves `attempt-1/screenshots/NNN-<name>.png`;
`--video` records (topic `running`). The next run clears `.e2e/results/`,
Doctor included, so a proof runs as
`$E2E run tests/<f>.e2e.ts --trace on --output .e2e/proof/<name>`.

A proof drives the user path (nav link, card, route), captures the action
and the state after it (URL query, checked state, counts), and screenshots
the result. Side effects here are client state only: the URL (filters on
`/wallets/find-wallet/` serialize to `?advanced=`/`?devices=`), the `<html
lang dir>` after a locale switch, `localStorage` theme. Server-side writes
do not exist; data is mocked, so a mock value on screen is expected.

## Bug bash

Needs a model; none is configured, so this is unproven here. To enable:
`pnpm add -D ai@^7 @ai-sdk/anthropic`, set `ANTHROPIC_API_KEY`, and write
an untracked `e2e.bugbash.config.ts` from topic `bug-bash` step 1 with:
the warm server (`targets: [{ name: 'web', engine: web(), app: { url:
'http://localhost:3000' } }]`, no command), `tests` plus
`tests/bugbash/**/*.e2e.ts`, `skeptic` and `fuzzer` personas on
`anthropic('<model id>')` with `maxSteps: 40, maxModelCalls: 40`, and this
`context`: "Read-only public content site, no accounts. Data is mock JSON,
so wallet/app/stat values are fixtures. Search has no Typesense key
locally and returns nothing. Only en, es, ar are built; other locales 404.
External links open new tabs. First visit to a route may take 20s to
compile; wait, do not call it dead."

No accounts to seed. One warm server serves many explorers (topic
`bug-bash` step 1, `reuseExisting`). Charters come from
[features/](features/), already in `slug|target|agent|charter` form.
`.e2e/bugbash/` and `.e2e/proof/` are gitignored. A finding is a bug only
once `tests/bugbash/<slug>.e2e.ts` fails with `ASSERTION_FAILED` on the
assertion that encodes it.

## Cleanup

The runner stops a server it spawned. A server you started: `kill --
-$(cat .e2e/logs/dev.pid)` (its process group; never `pkill node` or `pkill
next`). A server the user started stays. Remove `.e2e/bugbash/<slug>/`
for charters whose findings were all rejected. Keep `.e2e/proof/`,
`.e2e/results/`, `.e2e/report.json`; that is the evidence, all gitignored.

## Helpers

None. The e2e CLI is the helper.
