# 01 — pm repo structure: where does schedule data belong?

Type: research
Status: resolved
Blocked by: —

## Question

What is the current structure of `ethereum/pm`, and is there already a place there where structured
fork schedule data belongs — or is it greenfield? Include write access, existing validation/CI, call
artifact flow, and any machine-readable index third parties already consume.

## Answer

Full findings: [`../research/01-pm-repo-structure.md`](../research/01-pm-repo-structure.md) (446 lines,
~60 verified URLs).

**Not greenfield — but close.** `all-forks.json` at the repo root is the right slot and it is abandoned
infrastructure: 2 commits ever, zero producers, zero consumers, zero validation. See the map's
Decisions-so-far for the gist. Load-bearing detail for later tickets:

- `pr-validation.yml` is path-filtered to `.github/ACDbot/**` → edits to `all-forks.json` run no CI.
- No JSON Schema exists anywhere in the repo.
- Call artifacts are committed to `master` by an hourly bot (`meeting-asset-pipeline.yml`) which does
  `git pull --rebase && push`. A second writer must expect conflicts; the ACDbot README already
  documents them for `meeting_topic_mapping.json`.
- The consumed index is `.github/ACDbot/artifacts/manifest.json`, hardcoded in Forkcast's
  `scripts/sync-call-assets.mjs` — so pm's series slugs are already a de-facto public API.
- `has_pages: false`, no `gh-pages` branch, rss workflow's deploy path is dead → raw.githubusercontent
  on `master` is the only proven distribution mechanism.
