# Claude Code Doctor report — 2026-10-29

Report only — no changes were applied. Token figures are estimates (chars/4). Scan window: 50 most recent sessions across all projects, covering 6.4 days (thin, so lifetime `lastUsedAt` and install dates were used as well).

## Summary

The install is healthy and up to date (2.1.312), auto mode is already your default, and nothing is broken. Most of the cost is the project `CLAUDE.md`. It loads into every session at about 4k tokens (est.) and could drop to about 1.2k. Besides that, there are 10 skills, 1 plugin and 3 claude.ai connectors that you never or rarely use. All proposed changes can be undone.

| Component | Type | Scope | Uses (total since install) | Used in window? | Est. resident tokens | Verdict |
|---|---|---|---|---|---|---|
| `CLAUDE.md` (project) | CLAUDE.md | checked-in | — | — | ~4.0k → ~1.2k | trim + migrate |
| `~/.claude/CLAUDE.md` | CLAUDE.md | user | — | — | ~0.4k | keep (lean) |
| MEMORY.md index | memory | local | — | — | ~4.5k | warning only |
| standup, vercel-optimize, vercel-composition-patterns, use-railway, write-a-skill | skill | user | 0 (since Aug 18) | no | ~0.6k total | remove |
| architect, triage, writing-great-skills | skill (manual-only) | user | 0 (since Aug) | no | ~0 | remove (clutter) |
| skill-doctor (untracked local copy) | skill | project | 0 (since Aug 31) | no | ~75 | remove |
| herdr | skill | user | 0 | no | ~80 | keep: herdr is your daily multiplexer and lazygit/herdr-file-viewer get used |
| chrome-devtools-mcp, deslop | skill | user | 2 each (Sep) | no | ~150 | keep: recurring perf work |
| data-layer, intl-review, page-visual-tests, new-page, review-page | skill | checked-in | 0 | no | ~0.4k | keep: team domain docs, loaded only when needed |
| e2e, verify-ethereum-org-website | skill | project (untracked) | 0 (added Oct 16) | no | ~0.25k | keep: too new to judge |
| Other skills (lazygit, impeccable, code-review, …) | skill | — | used | yes / recent | — | not touching |
| web-quality-skills | plugin | user | 3 (last Oct 7) | no | ~0.4k (6 listings) | remove: overlaps your `performance` and perf-page-compare skills |
| mattpocock-skills, ponytail | plugin | user | 16 / 2866 | yes | — | not touching |
| claude-for-nonprofits@synced, built-ins | plugin | synced/built-in | 0 | — | — | not touching (org-managed) |
| claude.ai Adobe for creativity | MCP | claude.ai | n/a (no counter) | no (auth tools only) | deferred | disable |
| claude.ai Excalidraw | MCP | claude.ai | n/a (no counter) | no | deferred | disable |
| claude.ai Context7 | MCP | claude.ai | n/a (no counter) | no | deferred + ~150 server instructions | disable |
| sentry, figma, Claude Docs, chrome-devtools | MCP | local/user/claude.ai | n/a (no counter) | yes (29/10/9/1) | deferred | not touching |
| e2e | MCP | `.mcp.json` | n/a (no counter) | no | deferred | keep: added Oct 16, thin data |

## Proposed actions

### 0 — Setup health
Nothing to fix. There's one native install (`~/.local/bin/claude` → 2.1.312) with no npm leftovers and no `~/.claude/local`, and `installMethod` is `native`. PATH is fine. Every settings file, `~/.claude.json` and `.mcp.json` parses. There are no agent definitions, and all SKILL.md frontmatter parses.

### 1 — Disable unused extensions
- In `~/.claude/settings.json`, merge `"skillOverrides": {"standup":"off","vercel-optimize":"off","vercel-composition-patterns":"off","use-railway":"off","write-a-skill":"off","architect":"off","triage":"off","writing-great-skills":"off"}`.
- In `.claude/settings.local.json`, merge `"skillOverrides": {"skill-doctor":"off"}`.
- In `~/.claude/settings.json`, set `enabledPlugins."web-quality-skills@addy-web-quality-skills": false`.
- Run these yourself: `/mcp disable "claude.ai Adobe for creativity"`, `/mcp disable "claude.ai Excalidraw"`, `/mcp disable "claude.ai Context7"`. They apply to this project only, so repeat them elsewhere if you want the connectors off there too. Undo with `/mcp enable`.

### 2 — Local dedup
One local memory file duplicates something else. `~/.claude/projects/-root-eth-ethereum-org-website/memory/feedback-minimal-code-comments.md` repeats the "Code Comments" section of `~/.claude/CLAUDE.md`, which loads in every project. Delete the file and its line in MEMORY.md:
> `- [Minimal code comments](feedback-minimal-code-comments.md) — keep comments terse; add one only when the code/context can't explain itself.`

There are no material contradictions between local and checked-in guidance.

### 3 + 4 + 10 — Trim and migrate the project `CLAUDE.md`
The file goes from 16,133 to 4,771 characters, saving about 2.8k tokens (est.) per session. It is under the ~40k warning threshold both before and after. The original is recoverable with `git checkout CLAUDE.md` / `git show HEAD:CLAUDE.md`.

**What gets cut, because a session can work it out from the repo** (line numbers are from `HEAD`):
- L3–33: Project Overview and Technology Stack (~30 lines; `package.json` covers it). The `motion/react` and Tailwind CSS-first config notes are kept.
- L35–57: Project Structure (~23 lines; `ls`). The `docs/solutions/` pointer is kept.
- L72, 74: the `any` rule, which ESLint enforces, and the generic-constraints line.
- L79–81: `cn()`, CSS variables, mobile-first (generic).
- L88–117: Available Scripts (~30 lines; `package.json` scripts).
- L119–125: Testing Strategy (~7 lines).
- L140–151: the first three Markdown bullets and Asset Management (the SVGR line is also wrong under Turbopack).
- L153–158: SEO & Meta.
- L162–182: generic feature guidelines and Component Development steps (~20 lines). Server Components, i18n and locale-format rules are kept.
- L208–213: Content Updates.
- L239–257: Key Dependencies to Know (duplicate of the stack section).
- L275–279: Deployment (`netlify.toml`).

**What moves to lazy loading:**
- Storybook stories (L184–206) → new skill `.claude/skills/storybook-stories/SKILL.md`.
- Type-Safe Chain Names (L215–237) → `src/data/CLAUDE.md`, which loads only when working under `src/data/`.

The proposed files are below.

### 7 — Version
2.1.312 is the latest release on the `latest` channel. `autoUpdates: false` in `~/.claude.json` turns off background updates. That's your choice; just run `claude update` by hand now and then.

### 8 — Auto mode
Already your default (`permissions.defaultMode: "auto"` in `~/.claude/settings.json`), and this project doesn't override it.

### 9 — Pre-approving denied commands
Nothing to propose. Each denied command appeared only once (ArtifactData ×2, `git push`, `rm -rf`, a `python3` heredoc, and so on), and none of them were read-only.

### 10 — What /usage flagged
- **Stop old sessions (56%)**: a habit for you; some sessions ran 8 hours or more.
- **/clear when you switch tasks (53%)**: a habit for you.
- **Cheaper model for `general-purpose` subagents (37%)**: that agent is built in, so there's no agent file to edit. The fix is `"env": {"CLAUDE_CODE_SUBAGENT_MODEL": "sonnet"}` in `~/.claude/settings.json`. It applies to all subagents unless an agent definition sets its own model.
- **Trim CLAUDE.md (29%)**: handled by checks 3, 4 and 10 above.
- **/compact before you step away (14%)**: a habit for you.

## Warnings
- **5 — Hooks:** the herdr `SessionStart` hook (`~/.claude/hooks/herdr-agent-state.sh`) typically takes 1.7s, at most 5.6s, across 49 runs, with no timeouts. That's under the 10s threshold, so it's fine.
- **6 — Context:** the largest always-loaded items are the MEMORY.md index (~4.5k est., 18.2k characters), the project CLAUDE.md (~4.0k est.), and the skill listing (3 plugins plus about 33 user and project skills). Run `/context` for exact live numbers.

---

## Appendix A — proposed `CLAUDE.md`

````markdown
# CLAUDE.md - Ethereum.org Website

Next.js App Router site (Turbopack default; `pnpm dev:webpack` / `pnpm build:webpack` for webpack). Tailwind v4 is CSS-first: config lives in `src/styles/global.css`. Animations use `motion` -- import from `motion/react`, not `framer-motion`.

`docs/solutions/` holds documented fixes to past problems, organized by category with YAML frontmatter (module, tags, problem_type) -- check it before debugging a familiar-looking issue.

## Code Conventions

- **File naming**: components and pages kebab-case (`button-group.tsx`), utilities camelCase (`relativePath.ts`), assets kebab-case.
- Use `interface` for object shapes, `type` for unions/intersections. Export shared types from `@/lib/types`.
- **NEVER leave unused variables or parameters** - ESLint `unused-imports/no-unused-vars` fails the Netlify build. The only allowed unused arg is a single `_`. Do NOT use `_prefixedNames` -- use the variable or remove it.
- **Component variants**: use `tailwind-variants` (`tv`) for new and refactored work. Existing `cva` components don't need bulk migration -- swap to `tv` opportunistically when already touching the component.
- Prefer Server Components. `src/components/ui` is for shadcn/pure UI components.
- **i18n**: all user-facing text must be translatable. Server: `getTranslations`/`getLocale` from `next-intl/server`. Client: `useTranslations` from `next-intl`, one namespace-bound function per namespace -- bind another (`const tCommon = useTranslations("common")`) rather than reaching across namespaces.
- **Locale-aware formatting**: use `numberFormat()` (`src/lib/utils/numbers.ts`) instead of `new Intl.NumberFormat()`, and `dateTimeFormat()` (`src/lib/utils/date.ts`) instead of `new Intl.DateTimeFormat()` / `.toLocaleDateString()` / `.toLocaleTimeString()`. Both enforce correct numbering systems and calendar for Urdu and Arabic.

For UI work, see the **`design-system` skill**; for Storybook stories, the **`storybook-stories` skill**.

## Content Management

### Internationalization

- **25 languages** (canonical list: `i18n.config.json`); RTL for Arabic, Urdu. UI strings in `src/intl/[locale]/`; translated markdown in `public/content/translations/[locale]/`.
- Non-English markdown is propagated by the **intl-pipeline** (`src/scripts/intl-pipeline/`, entry `main.ts`). **Do not hand-propagate English changes into non-English files** -- let the pipeline run, or trigger `intl-pipeline.yml` with `stamp_only: true` if manifests must catch up urgently (e.g. unblocking a build). Hand-fixing a translation error is fine when the English side hasn't moved, since the manifest mapping stays valid. Spec: `tests/specs/PIPELINE-SPEC.md`.
- Glossary: base URL from `GLOSSARY_API_URL` env var; default in `src/scripts/intl-pipeline/config.ts`. ETHGlossary is authoritative for Ethereum term translations.

For pipeline mechanics, recovery, manifests and `intl/pending-{base}` orchestration, see the **`intl-pipeline` skill**. For translation-quality review, the **`intl-review` skill**.

### Markdown Content

- **All h1-h4 headings require a custom `{#lower-kebab-id}`** -- enforced by markdownlint in the pre-commit hook. Run `pnpm lint:md:fix` to auto-add missing IDs.

## A/B Testing

Cookie-less A/B testing on the Flags SDK precompute pattern + Matomo: the proxy assigns variants at the edge and rewrites to statically prerendered variant pages under `ab-code/[code]/`. Status, weights and scheduling live in the Matomo dashboard. Only the default locale is tested.

Key gotcha: **variants are matched by array index, not names** -- the `variants` array order must match the Matomo experiment order exactly, and the `testKey` must match the Matomo experiment name exactly. Full guide: `docs/ab-testing.md`.

## Site Search

Self-hosted Typesense, one collection per locale, crawled by DocSearch from production ethereum.org. A crawl goes to a staging collection and the live alias only moves if the new index passes size, field and relevance checks.

**Ranking hints reach the index as `docsearch:*` meta tags** from `src/lib/utils/metadata.ts`, so a ranking change does nothing until the site is deployed and re-crawled. **Block explorer results come from `src/data/networks/networks.ts`** -- adding an L2 there is the only edit needed.

Overview: `docs/site-search.md`. Runbook, secrets and recovery: `typesense/README.md`.

## Internal Infrastructure

These external-looking services are managed by the ethereum.org team:

- **`s3-dcl1.ethquokkaops.io`** — S3-compatible storage for app screenshots and media (`/dapps`, app listings). Downtime here means broken images on the live site.
- **Netlify Blobs** (`@netlify/blobs`) — KV store caching data-layer API responses, via `src/data-layer/storage.ts`.
````

## Appendix B — proposed `src/data/CLAUDE.md`

````markdown
# Type-safe chain names

`chainName` (`src/data/networks/networks.ts`) and `supported_chains` (`src/data/wallets/wallet-data.ts`) are typed as `ChainName`, derived from `src/data/chains.ts` (auto-updated weekly). Non-EVM chains such as Starknet use `NonEVMChainName`.

- Look up the exact `name` in `chains.ts` before adding one -- names are exact and case-sensitive: `"OP Mainnet"` not `"Optimism"`, `"Zircuit Mainnet"` not `"Zircuit"`, `"zkSync Mainnet"` not `"zksync Mainnet"`.
- Run `pnpm type-check` to verify.
````

## Appendix C — proposed `.claude/skills/storybook-stories/SKILL.md`

````markdown
---
name: storybook-stories
description: Use when adding, renaming or editing a Storybook story (`*.stories.tsx`) in ethereum.org -- file location, kebab-case filenames, enforced title sections/groups, autodocs blurbs, deprecated-component rule, and why a green build does not prove a story renders.
---

# Storybook stories

**Location**: `__stories__/` for flat directories (`ui/`, `styles/`), co-located for foldered components. Story globs are recursive, so nesting works. **Filenames are kebab-case** (`app-card.stories.tsx`) even inside a PascalCase component directory -- enforced by the test below.

**Title**: `Section / Group / Name`. The section is derived from the file path -- not a judgment call:

| Path                                  | Section         |
| ------------------------------------- | --------------- |
| `src/styles/**`                       | `Design System` |
| `src/components/ui/**`                | `UI`            |
| `src/components/**` (everything else) | `Components`    |
| `src/layouts/**`                      | `Layouts`       |
| `app/**`                              | `Pages`         |

Use a second-level group only when an established one fits (Actions, Forms, Layout, Navigation, Overlays, Data Display, Cards, Heroes, Site Chrome, Content, Data Viz, Features). **Don't invent a group for a single component** -- a flat `Components / Morpher` is correct and preferred. `tests/unit/storybook/story-titles.spec.ts` enforces the section prefix, explicit titles, and title uniqueness (Storybook silently merges duplicate titles into one sidebar entry).

**Don't add a story for a deprecated component or variant.** A rendered example reads as an endorsement whatever the caption says, so the showcase should only contain things that are available to use -- note the deprecation in prose instead (see `HR`). A component whose future is merely undecided can keep its story with a status blurb (see `Carousel`).

Add `tags: ["autodocs"]`. Write the `parameters.docs.description.component` blurb for someone deciding whether to use the thing -- constraints and gotchas, not a restatement of the props table.

**A green build does not mean a story renders.** `pnpm build-storybook` compiles stories without executing them, and every `UI /` story sets `chromatic: { disableSnapshot: true }`, so neither CI signal catches a story that throws. Open new stories in `pnpm storybook` before pushing.

Async server components render via a `next-intl/server` shim (`.storybook/next-intl-server.tsx`). Components calling `usePathname` need `parameters.nextjs.navigation.pathname`. New i18n namespaces must be added to the `ns` array in `.storybook/next-intl.ts`, or strings render as raw key tails.

````
