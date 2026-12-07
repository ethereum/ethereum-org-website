# ethereum/pm: repo structure & where machine-readable fork schedule data could live

Research date: 2026-09-14. All facts below verified against `master` via `gh api` /
`raw.githubusercontent.com`. Repo snapshot: `master` tree sha `7f59b75e9fd1e34881ca67363dc320035d0d9e76`.

## Bottom line

**Not greenfield — a fork-activation registry already exists at `all-forks.json` in the repo
root, and it is the single best host for structured schedule data. But it is effectively
abandoned infrastructure**, which is both the opportunity and the risk:

- `all-forks.json` (10,154 bytes, 281 lines) is a hand-authored JSON document with
  `"schema_version": "1.0.0"`, covering the **complete** mainnet fork history from Frontier
  (block 0) through the two planned forks (Glamsterdam, Hegota), including BPO1/BPO2. It
  carries exact unix activation timestamps, blocks, epochs, TTD, per-fork EIP lists, meta-EIP
  numbers, and a `status` enum.
- It was added in **one PR (#2163, "add all forks json", merged 2026-07-16 by `nixorokish`,
  zero reviews)**, whose entire body is *"for the agents and such"*. One follow-up commit
  renamed Heka→Heze. **Two commits total, ever.**
- **Nothing writes it** (no workflow, no script, no bot). **Nothing reads it**: a GitHub code
  search for `all-forks` across `repo:ethereum/pm` returns 0 hits outside the file itself, and
  a global code search for `all-forks.json` returns **0 results** — zero known consumers.
- **Nothing validates it.** There is no JSON Schema anywhere in the repo
  (`search/code?q=repo:ethereum/pm+extension:json+filename:schema` → 0), and the only
  PR-validating workflow (`pr-validation.yml`) is path-filtered to `.github/ACDbot/**`, so
  edits to `all-forks.json` run no CI at all.

So the *slot* exists and has a declared schema version, but there is no schema, no producer,
no consumer, and no CI. Writing into it is a small, uncontested diff; making it trustworthy
means adding the schema + validation that were never built.

**Important second finding that changes the framing:** a machine-readable fork schedule
*already ships publicly*, just not from `ethereum/pm` — **`https://forkcast.org/api/upgrades.json`**
(live, HTTP 200, `application/json`, `generatedAt` timestamp, 7 records). Forkcast also
publishes `/api/eips.json`, `/api/calls.json`, `/api/eip-stage-changes.json`, `/search-light.json`
and documents them all in `https://forkcast.org/llms.txt`. Before proposing `ethereum/pm` as
the source of truth, note that the two datasets are complementary, not duplicative:

| | `ethereum/pm` `all-forks.json` | `forkcast.org/api/upgrades.json` |
|---|---|---|
| Coverage | Full history, Frontier → Hegota (incl. BPO1/BPO2) | 7 records, The Merge → Hegota, **no BPOs** |
| Activation precision | exact `timestamp` (unix), `block`, `epoch`, `ttd` per fork | `activationDateLabel` is **display text** (`"Sep 15, 2022"`, `"2027"`); `activationDetails` (block/epoch/slot) present only for Pectra & Fusaka; **no unix timestamps** |
| EIP lists | `eips[]` + `meta_eips[]` per fork | not in this endpoint (separate `/api/eips.json` with `forkRelationships[]`) |
| Maintained? | 2 commits, orphaned | generated per-build, live |

Also worth flagging: this repo's own
`/root/eth/ethereum-org-website/src/scripts/sync-upgrades/forkcast.ts:4` claims *"Forkcast
publishes no API covering upgrades (`/api/eip-stage-changes.json` carries only the 10 most
recent stage changes)"* and therefore snapshots the **repo tarball**
(`https://api.github.com/repos/ethereum/forkcast/tarball/main`), parsing `src/data/upgrades.ts`
as raw text. That comment is now **out of date** — `/api/upgrades.json` exists, and
`/api/eip-stage-changes.json` is 85,213 bytes covering *every* dated stage change, not 10.

---

## 1. Top-level directory layout (master)

```
.github/                      bot + automation (see §4)
.gitignore
AllCoreDevs-CL-Meetings/      148 files, `call_NNN.md` notes
AllCoreDevs-EL-Meetings/      199 files, `Meeting N.md` / topic-named notes
Breakout-Room-Meetings/       22 entries, mostly subdirs per topic ((e)PBS, EIPs-Wiki, EL-P2P, EOF, …)
Interop-Notes/                3 subdirs (Berlinterop, DevconSEA, eth2-interop)
LICENSE                       22,240 bytes
Network-Upgrade-Archive/      7 subdirs: Berlin, Dencun, Fusaka, London, Merge, Muir-Glacier, Pectra
README.md                     165,436 bytes — prose + the giant "Previous AllCoreDevs Meetings" table
all-forks.json                10,154 bytes — the fork activation registry (§3)
glamsterdam-mainnet-plan.md   2,181 bytes — blank-template incident-response plan for the next fork
processes/                    4 markdown process docs
```

Notes:

- Repo metadata: `default_branch: master`, `language: Python`, 1,886 stars, 493 forks,
  `has_pages: false`, `has_wiki: true`, description *"Project Management: Meeting notes and
  agenda items"*. Custom properties: `last_reviewed: 2020-01-01`, `team: ["to be defined"]`.
- `processes/` = `2025_championing_an_EIP.md`, `2026_championing_an_EIP.md`,
  `protocol-upgrade.md` (16,847 bytes), `running-a-breakout.md`.
- **Everything in the repo is Markdown or bot state. `all-forks.json` and
  `.github/ACDbot/**` are the only structured data.**
- `Network-Upgrade-Archive/<Fork>/` holds only prose: e.g. `Fusaka/` = `fusaka-mainnet-plan.md`,
  `fusaka-pm.md`, `peerdas-readiness.md`. `Pectra/` adds postmortems. `Dencun/` has 13 devnet
  notes. **No per-fork machine-readable file anywhere in the archive.**
- The fork "plan" documents are Markdown tables with human-typed epoch/slot/unix columns —
  `glamsterdam-mainnet-plan.md` currently has a completely **empty** upgrade-information row
  (`| | | | | | | |`), i.e. the next fork's schedule is not recorded in any form yet.
- `processes/protocol-upgrade.md` has a stale self-link: it points templates at
  `https://github.com/ethereum/pm/blob/master/Pectra/pectra-pm.md`, but that file now lives at
  `Network-Upgrade-Archive/Pectra/pectra-pm.md`.

## 2. Hardfork Meta EIPs — verified: they live in `ethereum/EIPs`, NOT `ethereum/pm`

Verified directly, not assumed.

- Every meta-EIP number referenced by `all-forks.json` resolves under
  `https://raw.githubusercontent.com/ethereum/EIPs/master/EIPS/eip-<n>.md` → HTTP **200** for
  7600, 7607, 7773, 8081, 8134, 8135, 7569.
- Frontmatter confirms the convention, e.g. `EIPS/eip-7607.md`:
  `title: Hardfork Meta - Fusaka`, `type: Meta`, `status: Final`,
  `requires: 7594, 7600, 7642, …`. And `EIPS/eip-8134.md`: `title: Hardfork Meta - BPO1`,
  `type: Meta`, `requires: 7892`.
- In `ethereum/pm`, a code search for `"Hardfork Meta"` returns **8 hits, all prose inside old
  EL meeting notes** (`AllCoreDevs-EL-Meetings/Meeting 21.md`, `37`, `57`, `59`, `60`, `61`,
  `63`, `64`). **No EIP files, no meta-EIP directory, no structured meta-EIP data in pm.**

So `ethereum/pm`'s `all-forks.json` *references* meta EIPs by number
(`"meta_eips": [7607]`) while the documents themselves are owned by `ethereum/EIPs`. That
number-reference pattern is the existing cross-repo join key.

## 3. The fork activation registry: `all-forks.json`

**Exact path:** `all-forks.json` (repo root, not in a subdirectory).
**Raw URL:** `https://raw.githubusercontent.com/ethereum/pm/master/all-forks.json`
**Format:** single JSON object, 2-space indent, with fork objects written with inner fields
inlined on one line (so it is hand-formatted, not `json.dumps`-emitted).

Schema, as observed (there is no schema *file*):

```jsonc
{
  "schema_version": "1.0.0",
  "network": "mainnet",
  "chain_id": 1,
  "genesis_time": 1438269973,
  "beacon_genesis_time": 1606824023,
  "seconds_per_slot": 12,
  "slots_per_epoch": 32,
  "forks": [
    {
      "name": { "execution": "Osaka", "consensus": "Fulu" },   // either may be null
      "combined_name": "Fusaka",                                // null for EL-only forks
      "type": "combined",                    // seen: "execution" | "combined" | "irregular"
      "activation": {
        "block": null, "timestamp": 1764798551, "epoch": 411392, "ttd": null
      },
      "eips": [7594, 7823, 7825, 7883, 7892, 7642, 7910, 7917, 7918, 7934, 7935, 7939, 7951],
      "meta_eips": [7607],
      "status": "active",                    // seen: "active" | "planned"
      "notes": ""
    }
  ]
}
```

Coverage and shape details worth knowing before writing to it:

- Ordered chronologically, Frontier → Hegota. Includes the DAO Fork as
  `"type": "irregular"` with `"meta_eips": [779]`.
- BPO forks are represented with `name.execution`/`name.consensus` both `null` and only
  `combined_name` set (`"BPO1"`, `"BPO2"`), typed `"combined"`.
- Planned forks carry an all-`null` `activation` object and `"status": "planned"` — Glamsterdam
  and Hegota are currently in exactly that state, with empty `eips: []`. **This is the natural
  insertion point for schedule data.**
- Free-text `notes` is used for caveats, and contains at least one typo (`"alsongside"` in the
  BPO2 record) — no spell/lint pass runs over it.

**Who/what writes it: a human, by hand, twice.** Full history:

| Date | Author | Message |
|---|---|---|
| 2026-07-16T15:03:12Z | `nixorokish` | add all forks json |
| 2026-07-16T15:06:33Z | `nixorokish` | Update consensus name from 'Heka' to 'Heze' |

Originating PR: `https://github.com/ethereum/pm/pull/2163` — author `nixorokish`, merged by
`nixorokish`, **0 reviews**, 1 file changed, body: `for the agents and such`.

## 4. Call artifacts: ACDbot output paths, manifests, formats

All of ACDbot lives under `.github/ACDbot/` and **everything is committed back into
`master`** — there is no external artifact store and no GitHub Pages (`has_pages: false`, and
there is **no `gh-pages` branch**; `git/trees/gh-pages` → 404).

Layout of `.github/ACDbot/`:

```
.gitignore  .python-version  LICENSE  README.md (9,135 b)
artifacts/                       per-series call artifacts + manifest.json
call_series_config.yml  (11,495 b)   "single source of truth for all call series configuration"
docs/new_call_series_checklist.md
meeting_topic_mapping.json  (358,062 b)  the bot's primary database
modules/     21 Python modules (zoom.py 41k, gcal.py 39k, mapping_manager.py, rss_utils.py, …)
pyproject.toml  pytest.ini  uv.lock (246,979 b)
scripts/     16 scripts + scripts/asset_pipeline/
tests/  thumbnails/
```

### 4a. `meeting_topic_mapping.json` — the bot database (YAML nowhere; JSON)

- Path: `.github/ACDbot/meeting_topic_mapping.json`, 358,062 bytes.
- Top-level JSON **object keyed by series slug** — 42 entries, e.g. `acde`, `acdc`, `acdt`,
  `eof`, `beam`, `one-off-2135`.
- Each entry: `{ call_series, meeting_id, occurrence_rate, duration, calendar_event_id,
  occurrences: [...] }`, where each occurrence carries `issue_number`, `issue_title`,
  `start_time` (ISO-8601 `Z`), `duration`, `youtube_video_id`, `discourse_topic_id`,
  `occurrence_number`, `telegram_message_id`, plus processing flags
  (`youtube_upload_processed`, `transcript_processed`, `upload_attempt_count`, …).
- The ACDbot README explicitly calls it *"the main database of the bot"* and warns that
  concurrent workflow writes cause **merge conflicts needing manual repair** — a real hazard
  for anyone adding another writer to this repo.

### 4b. `artifacts/manifest.json` — the published index

- Path: `.github/ACDbot/artifacts/manifest.json`, 91,371 bytes.
- Shape: `{ "version": 1, "series": { <slug>: { name, youtubePlaylist, calls: [ … ] } } }`,
  **21 series**: `acdc acde acdt allwalletdevs bal encryptthemempool fcr focil
  glamsterdamrepricings nativeaa one-off-1954 one-off-1971 one-off-1985 one-off-2135
  p2pnetworking pqinterop pqtransactionsignatures rpcstandards sszengineapi
  trustlesslogindex zkevm`.
- Each call: `{ date: "2026-09-03", path: "acdc/2026-09-03_186", number: 186, issue: 2199,
  videoUrl, resources: { transcript: "transcript.vtt", transcript_corrected:
  "transcript_corrected.vtt", changelog: "transcript_changelog.tsv", chat: "chat.txt",
  tldr: "tldr.json" } }`.
- Artifact directories follow `artifacts/<series>/<YYYY-MM-DD>_<zero-padded number>/`, e.g.
  `.github/ACDbot/artifacts/acdc/2026-09-03_186/`.
- Note `version: 1` (bare integer) vs `all-forks.json`'s `schema_version: "1.0.0"` (semver
  string) — **there is no consistent versioning convention in this repo.**

### 4c. How it gets in

`.github/workflows/meeting-asset-pipeline.yml` (cron `0 * * * *`, concurrency-grouped) runs
`poll_zoom_recordings.py` → `upload_zoom_recording.py` → `asset_pipeline/run_pipeline.py`,
then a final step *"Generate manifest and commit all changes"* runs
`asset_pipeline/generate_manifest.py` and does:

```bash
git add .github/ACDbot/meeting_topic_mapping.json
git add .github/ACDbot/artifacts/
git commit -m "Update meeting mapping, artifacts, and manifest"
git pull --rebase && git push
```

So artifacts are **committed straight to `master` by the bot**, not published elsewhere. The
recent `master` history is almost entirely these bot commits (`actions-user`,
`github-actions[bot]`) — of the last 30 commits, **all 30** are automated
("Update meeting mapping, artifacts, and manifest", "Update mapping for issue NNNN",
"Update ACD calls table from eth-protocol-transcripts", "Update active breakout series table").

`call_series_config.yml` is the only YAML data file; its header declares it the *"single source
of truth for all call series configuration"* and notes a manual coupling: *"You must ALSO
manually update the issue template dropdown at `.github/ISSUE_TEMPLATE/protocol-call-form.yml`"*.

## 5. Existing schema / validation / CI

Full workflow inventory (`.github/workflows/`):

| Workflow | Trigger | What it does |
|---|---|---|
| `close-stale-meetings.yml` | — | stale meeting cleanup |
| `discord-notify.yml` | — | Discord notifications |
| `manual-video-upload.yml` | dispatch | manual YouTube upload |
| `meeting-asset-pipeline.yml` | cron hourly + dispatch | §4c; commits artifacts + manifest |
| `pr-validation.yml` | `pull_request`, **paths: `.github/ACDbot/**`, `.github/actions/setup-acdbot/**`, self** | `uv run … pytest .github/ACDbot/tests` |
| `protocol-call-workflow.yml` | issue events w/ protocol label | membership gate + call creation (§6) |
| `regex-labeler.yml` | — | applies `.github/labeler.yml` title regexes |
| `rss-feed-generator.yml` | dispatch + `workflow_run` | `serve_rss.py --update-only`, commits `.github/ACDbot/rss/meetings.xml`, deploys folder to `gh-pages` |
| `upcoming-calls.yml` | cron `0 8 * * *` | `upcoming_calls.py --days 5` → Mattermost webhook |
| `update-acd-table.yml` | cron 16:30 + 20:00 UTC | `.github/sync/update_acd_table.py` rewrites the README table from `nixorokish/eth-protocol-transcripts`, commits |
| `update-active-breakouts.yml` | — | `.github/sync/update_active_breakouts.py` |

Findings:

- **No JSON Schema files exist in the repo.** `search/code?q=repo:ethereum/pm+extension:json+filename:schema`
  → `total_count: 0`.
- **The only CI is Python unit tests, and it is path-scoped to `.github/ACDbot/**`.** A PR
  touching `all-forks.json`, `README.md`, `processes/`, or `Network-Upgrade-Archive/` triggers
  **no checks whatsoever**.
- Two broken/dead bits worth knowing: `rss-feed-generator.yml` writes and deploys
  `.github/ACDbot/rss/meetings.xml`, but **`.github/ACDbot/rss/` does not exist on `master`**
  (contents API → 404) and **there is no `gh-pages` branch**, and repo `has_pages` is `false`.
  That RSS/Pages path is not a working publication channel today.
- For contrast, the *validation* culture lives in `ethereum/forkcast`, not here:
  `scripts/eip-schema.json` (7,605 b), `scripts/validate-eip-metadata.mjs` (12,460 b),
  `scripts/eip-record-sync.test.mjs`, `scripts/snapshot-runtime-routes.test.mjs`.

## 6. Write access, CODEOWNERS, contribution norms

- **No `CODEOWNERS`** — HTTP 404 at `CODEOWNERS`, `.github/CODEOWNERS`, `docs/CODEOWNERS`.
- **No `CONTRIBUTING.md`** — 404 at both root and `.github/`.
- **No branch protection / required reviews on `master`.** `branches/master/protection` → 404,
  and `repos/ethereum/pm/rulesets` returns exactly **one** ruleset, org-sourced and unrelated:
  `"Forbid removal of the repositories from org"` (`target: repository`, `source: ethereum`).
  There is no ruleset requiring reviews or status checks.
- **Merge norm is self-merge with zero reviews.** Of the 25 most recently merged PRs, **24 had
  `reviews: 0`**; the single exception is #2093 (`reviews: 1`, authored by `dionysuzx`, merged
  by `nixorokish`). Merging is done by a handful of people: `dionysuzx` (most), `nixorokish`,
  `wolovim`. External-ish contributors (e.g. `joshdavislight` on #2127, #2125) have their PRs
  merged **by** a maintainer (`wolovim`).
- Collaborator list is not readable at this token's access level
  (`repos/ethereum/pm/collaborators` → 403 *"Must have push access"*), so the exact push-access
  roster cannot be enumerated from outside. Two proxies for it:
  1. README: *"This repo is managed by the Ethereum Foundation's Protocol Support team and ACD
     call facilitators."* Named facilitators: Execution — `adietrichs` + `nixorokish`;
     Consensus — `parithosh` (interim), `ralexstokes` (OOO); Testing — EF EthPandaOps + STEEL.
  2. `protocol-call-workflow.yml` embeds an explicit **39-name trusted-contributor allowlist**
     (in addition to an `ethereum`/`ethcatherders` org-membership check via
     `secrets.ORG_READ_TOKEN`): `poojaranjan, adietrichs, carlbeek, timbeiko, nconsigny,
     justindrake, vbuterin, hwwhww, mathhhewkeil, jrudolf, soispoke, pipermerriam, potuz,
     will-corcoran, ralexstokes, samwilsn, shemnon, nixorokish, dcrapis, gabrocheleau,
     joshdavislight, nerolation, jihoonsong, bomanaps, misilva73, zsfelfoldi, kevaundray, jflo,
     gcolvin, asanso, mkalinin, tcoratger, kamilsa, ladidan, dionysuzx, kclowes, RazorClient,
     wolovim, jsign, lightclient`. (This gates *bot triggering*, not git push — but it is the
     repo's own written notion of "trusted".)
- The `nixorokish-patch-1..8`, `timbeiko-patch-1..3`, `ralexstokes-patch-1..2`,
  `wolovim-patch-1` branches present in the branch list confirm maintainers push branches
  directly to the upstream repo rather than working from forks.

**Practical read:** a PR adding or extending structured data here is a low-friction change —
no owners file to satisfy, no required review, no CI to pass — but by the same token there is
no mechanism that would *stop* the file from silently rotting, which is exactly what happened
to `all-forks.json`.

## 7. Existing machine-readable index consumed by third parties

Yes — but the consumed artifact is the **ACDbot manifest**, not the fork registry.

**`ethereum/forkcast` pulls `manifest.json` from `ethereum/pm` over raw.githubusercontent.com.**
From `https://raw.githubusercontent.com/ethereum/forkcast/main/scripts/sync-call-assets.mjs`:

```js
/**
 * Sync call assets from ethereum/pm repository.
 * Fetches manifest.json and downloads new/updated assets.
 */
const MANIFEST_URL = 'https://raw.githubusercontent.com/ethereum/pm/master/.github/ACDbot/artifacts/manifest.json';
const ASSETS_BASE_URL = 'https://raw.githubusercontent.com/ethereum/pm/master/.github/ACDbot/artifacts';
const LOCAL_ASSETS_DIR = join(ROOT, 'public/artifacts');
const GENERATED_JSON_PATH = join(ROOT, 'src/data/protocol-calls.generated.json');
```

`scripts/sync-call-config.mjs` then `normalizeManifest()`s it into
`src/data/protocol-calls.generated.json` (35,027 b) and mirrors the files into
`public/artifacts/`. There is a `SERIES_TO_TYPE` rename map (`glamsterdamrepricings`→`price`,
`trustlesslogindex`→`tli`, `pqtransactionsignatures`→`pqts`, `rpcstandards`→`rpc`,
`encryptthemempool`→`etm`, `allwalletdevs`→`awd`, `pqinterop`→`pqi`, `nativeaa`→`aa`,
`p2pnetworking`→`p2p`, `sszengineapi`→`ssz`) — i.e. **pm's series slugs are already a public
API surface with a downstream compatibility shim.**

Downstream of that, `forkcast.org` publishes the actual public JSON endpoints (all verified
HTTP 200, no auth):

- `https://forkcast.org/api/upgrades.json` — 7,901 b; `{ generatedAt, count, upgrades[] }`.
- `https://forkcast.org/api/eips.json` (~580 KB per llms.txt) and `/api/eips/{id}.json`.
- `https://forkcast.org/api/calls.json` — every protocol call with `type`, `date`, `number`, `path`.
- `https://forkcast.org/api/eip-stage-changes.json` — 85,213 b, flat chronology of stage changes.
- `https://forkcast.org/search-light.json` — ~950 KB editorial corpus (TL;DRs, notes, decisions).
- `https://forkcast.org/llms.txt` — 7,972 b, first-party documentation of all of the above.

And `ethereum.org` (this repo) is itself a third-party consumer one hop further down: `.github/workflows/sync-upgrades.yml`
commits `chore(data): sync upgrade data from forkcast` into `src/data/upgrades/generated.ts`,
sourcing from the forkcast **repo tarball** rather than the API.

So the chain today is: **ACDbot (in ethereum/pm) → manifest.json → forkcast repo →
forkcast.org JSON APIs → ethereum.org**. `all-forks.json` sits entirely outside this chain.

---

## Implications for hosting fork schedule data in ethereum/pm

1. `all-forks.json` is the designated slot and already models everything a schedule needs
   (block/timestamp/epoch/ttd, status, EIP + meta-EIP joins). Extending it beats inventing a
   new file.
2. It is the **only** dataset in the ecosystem carrying exact unix activation timestamps for
   the full fork history and for BPO forks; forkcast's API gives display strings and partial
   `activationDetails`. That's a genuine, non-duplicative reason for it to exist.
3. Its weaknesses are all fixable and all cheap: no schema file, no CI (because
   `pr-validation.yml` is path-filtered away from it), no producer, no consumers, no mention in
   the README or in `processes/protocol-upgrade.md`.
4. The repo's proven distribution mechanism is **raw.githubusercontent.com on `master`** — the
   forkcast↔manifest link shows third parties will consume a committed JSON file directly.
   GitHub Pages is not available here (`has_pages: false`, no `gh-pages` branch), so don't plan
   around it.
5. Contribution friction is near zero (no CODEOWNERS, no required reviews, self-merge norm),
   but so is the guardrail. Any proposal should pair the data with a schema + a path entry in
   `pr-validation.yml`, or it will drift the way `all-forks.json` already has.
6. Beware the concurrent-write hazard the ACDbot README documents for
   `meeting_topic_mapping.json`: an hourly bot already rebases and force-pushes to `master`.
   A new automated writer to a root-level JSON file will race it.

## Sources

Every URL/path below was fetched or queried on 2026-09-14 and returned the content described.

### ethereum/pm — API queries
- `gh api repos/ethereum/pm` (metadata: default_branch `master`, `has_pages: false`, language Python, 1,886 stars)
- `gh api repos/ethereum/pm/git/trees/master` (top-level layout; tree sha `7f59b75e9fd1e34881ca67363dc320035d0d9e76`)
- `gh api repos/ethereum/pm/git/trees/gh-pages` → **404 Not Found** (no gh-pages branch)
- `gh api repos/ethereum/pm/branches?per_page=100` (branch list, incl. `*-patch-N` maintainer branches)
- `gh api repos/ethereum/pm/branches/master/protection` → **404**
- `gh api repos/ethereum/pm/rulesets` → one org ruleset, `"Forbid removal of the repositories from org"`
- `gh api repos/ethereum/pm/collaborators?per_page=100` → **403 "Must have push access"**
- `gh api repos/ethereum/pm/commits?path=all-forks.json&per_page=30` → 2 commits, both `nixorokish`, 2026-07-16
- `gh api repos/ethereum/pm/commits?sha=master&per_page=30` → 30/30 automated bot commits
- `gh pr list --repo ethereum/pm --state merged --limit 25 --json number,title,mergedBy,author,reviews`
- `gh pr view 2163 --repo ethereum/pm` (body: "for the agents and such", 1 file, merged by author)
- `gh api repos/ethereum/pm/contents/.github` · `/processes` · `/Network-Upgrade-Archive`
- `gh api repos/ethereum/pm/contents/Network-Upgrade-Archive/{Fusaka,Pectra,Dencun}`
- `gh api repos/ethereum/pm/contents/{AllCoreDevs-CL-Meetings,AllCoreDevs-EL-Meetings,Breakout-Room-Meetings,Interop-Notes}`
- `gh api repos/ethereum/pm/contents/.github/{workflows,actions,sync,ISSUE_TEMPLATE}`
- `gh api repos/ethereum/pm/contents/.github/ACDbot` · `/artifacts` · `/artifacts/acdc` · `/docs` · `/scripts` · `/modules`
- `gh api repos/ethereum/pm/contents/.github/ACDbot/rss` → **404** (RSS output dir absent)
- `gh api "search/code?q=repo:ethereum/pm+%22Hardfork+Meta%22"` → 8 hits, all EL meeting notes
- `gh api "search/code?q=repo:ethereum/pm+all-forks"` → **0**
- `gh api "search/code?q=all-forks.json"` (global) → **0**
- `gh api "search/code?q=repo:ethereum/pm+extension:json+filename:schema"` → **0**

### ethereum/pm — raw files read
- `https://raw.githubusercontent.com/ethereum/pm/master/all-forks.json`
- `https://raw.githubusercontent.com/ethereum/pm/master/README.md`
- `https://raw.githubusercontent.com/ethereum/pm/master/glamsterdam-mainnet-plan.md`
- `https://raw.githubusercontent.com/ethereum/pm/master/processes/protocol-upgrade.md`
- `https://raw.githubusercontent.com/ethereum/pm/master/.github/ACDbot/README.md`
- `https://raw.githubusercontent.com/ethereum/pm/master/.github/ACDbot/call_series_config.yml`
- `https://raw.githubusercontent.com/ethereum/pm/master/.github/ACDbot/meeting_topic_mapping.json`
- `https://raw.githubusercontent.com/ethereum/pm/master/.github/ACDbot/artifacts/manifest.json`
- `https://raw.githubusercontent.com/ethereum/pm/master/.github/labeler.yml`
- `https://raw.githubusercontent.com/ethereum/pm/master/.github/workflows/pr-validation.yml`
- `https://raw.githubusercontent.com/ethereum/pm/master/.github/workflows/meeting-asset-pipeline.yml`
- `https://raw.githubusercontent.com/ethereum/pm/master/.github/workflows/protocol-call-workflow.yml`
- `https://raw.githubusercontent.com/ethereum/pm/master/.github/workflows/rss-feed-generator.yml`
- `https://raw.githubusercontent.com/ethereum/pm/master/.github/workflows/update-acd-table.yml`
- `https://raw.githubusercontent.com/ethereum/pm/master/.github/workflows/upcoming-calls.yml`
- 404-checked (absent): `CODEOWNERS`, `.github/CODEOWNERS`, `docs/CODEOWNERS`, `CONTRIBUTING.md`, `.github/CONTRIBUTING.md`

### ethereum/EIPs
- `https://raw.githubusercontent.com/ethereum/EIPs/master/EIPS/eip-7607.md` (frontmatter: `Hardfork Meta - Fusaka`, `type: Meta`)
- `https://raw.githubusercontent.com/ethereum/EIPs/master/EIPS/eip-8134.md` (frontmatter: `Hardfork Meta - BPO1`, `type: Meta`)
- HTTP 200 verified for `EIPS/eip-{7600,7607,7773,8081,8134,8135,7569}.md`
- `gh api repos/ethereum/EIPs/contents/EIPS` (flat `eip-N.md` layout)

### ethereum/forkcast
- `gh api repos/ethereum/forkcast/git/trees/main`
- `gh api repos/ethereum/forkcast/contents/{src/data,public,scripts}`
- `gh api "search/code?q=repo:ethereum/forkcast+%22ethereum/pm%22"` → 196 hits incl. `src/data/upgrades.ts`, `.agents/skills/*`
- `https://raw.githubusercontent.com/ethereum/forkcast/main/scripts/sync-call-assets.mjs` (MANIFEST_URL constant)
- `https://raw.githubusercontent.com/ethereum/forkcast/main/scripts/sync-call-config.mjs` (`normalizeManifest`)

### forkcast.org live endpoints (all HTTP 200, no auth)
- `https://forkcast.org/api/upgrades.json` (7,901 b; `generatedAt` 2026-09-14T06:57:02.048Z, count 7)
- `https://forkcast.org/api/eip-stage-changes.json` (85,213 b)
- `https://forkcast.org/llms.txt` (7,972 b — documents `/api/eips.json`, `/api/eips/{id}.json`, `/api/calls.json`, `/api/upgrades.json`, `/api/eip-stage-changes.json`, `/search-light.json`)
- `https://forkcast.org/robots.txt` (826 b)

### This repo (ethereum-org-website), for the consumer side
- `/root/eth/ethereum-org-website/src/scripts/sync-upgrades/forkcast.ts` (TARBALL_URL; the now-stale "no API" comment at line 4; reads `src/data/upgrades.ts`, `src/data/generated/devnet-launches.json`, `src/constants/timeline-phases.ts`, `src/data/eips/*.json`)
- `/root/eth/ethereum-org-website/.github/workflows/sync-upgrades.yml` (commit message + "Source: ethereum/forkcast")
