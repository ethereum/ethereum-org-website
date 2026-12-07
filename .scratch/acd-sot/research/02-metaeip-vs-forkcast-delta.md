# Hardfork Meta EIP vs Forkcast — field-level delta

Research date: 2026-09-14. All claims verified against primary sources (raw
`ethereum/EIPs` markdown, `ethereum/forkcast` source, GitHub API). Every URL in
[Sources](#sources) was fetched and returned 200 unless noted.

## Bottom line

1. **A Hardfork Meta EIP is a flat markdown bullet list of `[EIP-N](./eip-N.md)`
   links grouped under `###` headings, plus one activation table.** That is
   essentially all of it. It is deterministically parseable — and it is already
   being parsed: Forkcast ships
   [`scripts/lib/meta-eip.mjs`](https://github.com/ethereum/forkcast/blob/main/scripts/lib/meta-eip.mjs),
   a 130-line parser with a test file, that reduces a Meta EIP to a
   `Map<eipId, status>`.

2. **The Meta EIP is lossy *by design*.** EIP-7723 §"Upgrade Meta EIPs" **mandates
   deleting** the inclusion buckets as the document matures: PFI and DFI lists
   are removed at `Review`, CFI at `Last Call`, and at `Final` SFI is renamed to
   `Included`. So by the time a fork ships, its Meta EIP can no longer answer
   "what was declined?" or "what was considered but dropped?". This is the single
   biggest structural difference from Forkcast, which keeps an append-only
   `statusHistory` per EIP per fork.

3. **Zero decision provenance.** Across all four current/recent Meta EIPs
   (7773 Glamsterdam, 8081 Hegotá, 7607 Fusaka, 7600 Pectra) the strings
   `headliner`, `devnet`, `champion`, `acdc`, `acde`, `acdt`, `all core devs`
   each occur **0 times**. No ACD call is ever cited for any status change. The
   git commit log ("Promote CFI to SFI", "Add EIP-8254 to DFI EIPs") is the only
   decision record, and it never names the call that decided it.

4. **Activation data does exist, and is the one field Forkcast does *not* source
   from the Meta EIP.** Final Meta EIPs carry epoch + unix timestamp + UTC time +
   Fork ID per network (incl. testnets), and Fusaka adds per-BPO tables. Forkcast
   gets the same facts from cartographoor (`src/data/generated/networks.json`)
   instead, so this is duplicated, not missing.

5. **No machine-readable derivative exists upstream.** `eips.ethereum.org` is a
   Jekyll site with `permalink: /:slug`; there is no JSON build output and no
   API (`/eips.json`, `/all.json`, `/api/eips.json`, `/EIPS/eip-7773.json` all
   404). The only structured output is 6 RSS/XML feeds, which dump `eip.content`
   as xml-escaped markdown — useless for the inclusion buckets.

6. **CI validates nothing Hardfork-Meta-specific.** `config/eipw.toml` has ~50
   lints, all generic preamble/section/link rules. `markdown-req-section`
   requires only Abstract / Specification / Rationale / Security Considerations /
   Copyright. **No lint knows the bucket headings exist**, so a typo'd
   `### Considered For Inclusion` or a stale bucket would pass CI silently.

**Upstream candidate, in one line:** the highest-value additions to the Meta EIP
are (a) a per-EIP decision citation (`acdc/171`, date) so the status change is
self-describing, and (b) *not deleting* the DFI/CFI history at status
transitions. Everything else Forkcast holds (champions, headliners, devnets,
client stances, layman descriptions) is editorial or fast-moving and does not
belong behind an editor-merged PR.

---

## 1. The Meta EIPs

| Fork | EIP | Status | `created` | Raw URL |
|---|---|---|---|---|
| Glamsterdam | **7773** | `Review` | 2024-09-26 | [eip-7773.md](https://raw.githubusercontent.com/ethereum/EIPs/master/EIPS/eip-7773.md) |
| Hegotá (next) | **8081** | `Draft` | 2025-11-11 | [eip-8081.md](https://raw.githubusercontent.com/ethereum/EIPs/master/EIPS/eip-8081.md) |
| Fusaka | **7607** | `Final` | 2024-02-01 | [eip-7607.md](https://raw.githubusercontent.com/ethereum/EIPs/master/EIPS/eip-7607.md) |
| Pectra | **7600** | `Final` | 2024-01-18 | [eip-7600.md](https://raw.githubusercontent.com/ethereum/EIPs/master/EIPS/eip-7600.md) |
| Dencun | **7569** | `Final` | 2023-12-01 | [eip-7569.md](https://raw.githubusercontent.com/ethereum/EIPs/master/EIPS/eip-7569.md) |
| BPO1 / BPO2 / BPO3 | **8134 / 8135 / 8138** | Final / Final / Draft | 2026-01 | [8134](https://raw.githubusercontent.com/ethereum/EIPs/master/EIPS/eip-8134.md) · [8135](https://raw.githubusercontent.com/ethereum/EIPs/master/EIPS/eip-8135.md) · [8138](https://raw.githubusercontent.com/ethereum/EIPs/master/EIPS/eip-8138.md) |

Supporting process EIP: **EIP-7723 "Network Upgrade Inclusion Stages"**, status
`Last Call` (deadline 2025-04-01), which defines the buckets —
[eip-7723.md](https://raw.githubusercontent.com/ethereum/EIPs/master/EIPS/eip-7723.md).

Found via `gh api search/code -f q='"Hardfork Meta" repo:ethereum/EIPs path:EIPS'`.
Note the BPO Meta EIPs are authored by Pooja Ranjan, not the ACD facilitators, and
are a different genre — pure activation registries, no inclusion buckets.

## 2. Exact structure

### YAML frontmatter

Glamsterdam (EIP-7773) verbatim:

```yaml
---
eip: 7773
title: Hardfork Meta - Glamsterdam
description: EIPs included in the Glamsterdam Ethereum network upgrade.
author: Tim Beiko (@timbeiko), Alex Stokes (@ralexstokes), Ansgar Dietrichs (@adietrichs), Nixo (@nixorokish), Parithosh Jayanthi (@parithosh)
discussions-to: https://ethereum-magicians.org/t/eip-7773-glamsterdam-network-upgrade-meta-thread/21195
status: Review
type: Meta
created: 2024-09-26
requires: 7607, 7723
---
```

That is the **entire** frontmatter vocabulary available. It is fixed by
`config/eipw.toml`, which enumerates the permitted keys and their order:

```toml
[lints.preamble-order]
kind = "preamble-order"
names = ["eip","title","description","author","discussions-to","status",
         "last-call-deadline","type","category","created","requires",
         "withdrawal-reason"]
```

There is **no** frontmatter slot for a fork name, an activation date, a
headliner, a devnet series, or a layer. `title` is capped at 44 chars and
`description` at 140 (`preamble-len-title`, `preamble-len-description`), so
neither can be overloaded to carry structured data.

`requires` is the only field that machine-links to member EIPs — but it is
unreliable as an inclusion list: Glamsterdam's `requires: 7607, 7723` names only
the predecessor fork and the process EIP, **not** any of its 18 scheduled EIPs.
Fusaka's `requires` lists 14 EIPs while its body lists 13. Do not use `requires`
to derive fork membership.

### Body sections

Body is constrained by two eipw lints:

```toml
[lints.markdown-req-section]
sections = ["Abstract","Specification","Rationale","Security Considerations","Copyright"]

[lints.markdown-order-section]
sections = ["Abstract","Motivation","Specification","Rationale",
            "Backwards Compatibility","Test Cases","Reference Implementation",
            "Security Considerations","Copyright"]
```

Everything interesting lives as free-form `###`/`####` subsections under
`## Specification`. Observed shapes:

**In-flight fork (7773 `Review`) — buckets as `###` headings + markdown bullet lists:**

```markdown
### EIPs Scheduled for Inclusion

* [EIP-2780](./eip-2780.md): Reduce intrinsic transaction gas
* [EIP-7688](./eip-7688.md): Forward compatible consensus data structures
* [EIP-7732](./eip-7732.md): Enshrined Proposer-Builder Separation
...
### Other EIPs

#### Networking EIPs

* [EIP-7975](./eip-7975.md): eth/70 - partial block receipt lists
...
#### Informational EIP

* [EIP-7904](./eip-7904.md): Compute Gas Cost Analysis
```

**Early fork (8081 `Draft`) — all four buckets present, two of them empty:**

```markdown
### EIPs Scheduled for Inclusion

* [EIP-7805](./eip-7805.md): Fork-choice enforced Inclusion Lists (FOCIL)
* [EIP-8141](./eip-8141.md): Frame Transaction

### Considered for Inclusion

### Declined for Inclusion

### Proposed for Inclusion

* [EIP-2488](./eip-2488.md): Deprecate the CALLCODE opcode
...
```

Note the heading text is **not stable**: `### EIPs Scheduled for Inclusion` but
`### Considered for Inclusion` (no "EIPs"). Any parser must substring-match.

**Shipped fork (7607 `Final`) — buckets gone, replaced by one `Included EIPs`
section with `#### Core EIPs` / `#### Other EIPs` sub-groups**, and some entries
carry a nested bullet of prose obligation:

```markdown
* [EIP-7642](./eip-7642.md): eth/69 - Drop pre-merge fields
    * Client teams MUST support this EIP by the activation of the Fusaka network upgrade.
```

### How inclusion is expressed — parseability

**Markdown list, not a table.** Bullets are `*`, each starting
`[EIP-<number>](./eip-<number>.md): <title>`. The link form is enforced
repo-wide by eipw (`markdown-refs`, `markdown-link-first`,
`markdown-re-eip-dash` — "proposals must be referenced with the form `EIP-N`"),
which is *why* it parses reliably.

**It is deterministically parseable, and already parsed.** Forkcast's
`scripts/lib/meta-eip.mjs` is the reference implementation — two regexes plus a
heading-nesting rule:

```js
const SECTION_STATUSES = [
  ['scheduled for inclusion', 'Scheduled'],
  ['considered for inclusion', 'Considered'],
  ['proposed for inclusion', 'Proposed'],
  ['declined for inclusion', 'Declined'],
  ['networking eip', 'Networking'],
  ['informational eip', 'Informational'],
  // Shipped forks list everything under one "Included EIPs" section.
  ['included eip', 'Included'],
];
```

```js
    const heading = line.match(/^(#{2,4})\s+(.*)$/);
    ...
    const item = line.match(/^\s*[*-]\s*\[EIP-(\d+)\]/);
    if (item && status) {
      entries.set(Number(item[1]), status);
    }
```

The only subtlety it handles is heading depth — an unmatched *deeper* heading
nests inside the current bucket (so `#### Core EIPs` stays inside
`### Included EIPs`), while a sibling or shallower heading closes it:

```js
      } else if (level <= statusLevel) {
        // Only a sibling or ancestor heading ends the section. Deeper unmatched
        // headings nest inside it: shipped forks split "Included EIPs" into
        // "Core EIPs" / "Other EIPs" subsections.
```

**Caveat:** parseability is a *convention*, not a guarantee. Nothing in eipw
validates bucket headings, bullet-vs-table, or that an EIP appears in exactly
one bucket.

## 3. Does any Meta EIP contain… (yes/no with evidence)

Method: `grep -i -c` over the raw markdown of 7773, 8081, 7607, 7600.

| Field | Present? | Evidence |
|---|---|---|
| **Activation epoch / timestamp / block** | **YES** (populated only once decided) | 7607 table has `Activation Epoch`, `Activation Timestamp`, `Activation Time (UTC)`, `Fork ID`: `Mainnet \| 411392 \| 1764798551 \| 2025-12-03 21:49:11 \| 0x5167e2a6`. **No block number** — epoch + timestamp only. 7600 has the narrower 2-column form (epoch + timestamp, no UTC, no Fork ID), so the table schema is not stable across forks. |
| **Testnet fork activation** | **YES**, same table | 7607 rows for `Holešky`, `Sepolia`, `Hoodi` alongside `Mainnet`. 7773/8081 have the rows present but **all cells blank**, with `**Note**: rows in the table above will be filled as activation times are decided by client teams.` |
| **Testnet *planning* dates (proposed/projected)** | **NO** | 7773's table is empty; there is no projected-date field anywhere. The word `testnet` appears 0 times in all four. |
| **Devnet references** | **NO** | `devnet` = **0 occurrences** in 7773, 8081, 7607, 7600. EIP-7723 *describes* devnets and the `upgradeName-devnet-version` convention, and ties CFI/SFI to devnet inclusion — but no Meta EIP names a single devnet. |
| **Headliner designation** | **NO** | `headliner` = **0 occurrences** in all four. The concept is entirely absent from the EIP repo's Meta EIPs. |
| **Champions** | **NO** | `champion` = **0 occurrences** in all four. EIP-7723 says a proposer "**SHOULD** serve as the primary point of contact for that EIP for the duration of the upgrade cycle" — but provides no field to record who that is. EIP-1 uses "champion" only as a synonym for *EIP author*, not per-fork. |
| **Decision history (which ACD call, with date)** | **NO** | `acdc`/`acde`/`acdt`/`all core devs` = **0 occurrences** in all four. Status changes are invisible in the document; only `git log` shows them, e.g. `Update EIP-7773: Promote CFI to SFI` (2026-08-05), `Update EIP-7773: Add EIP-8254 to DFI EIPs` (2026-08-05) — and neither names the call. |
| **Priority ordering of CFI EIPs** | **NO** | EIP-7723 requires it ("ACDE/ACDC facilitators should … propose a priority ordering of CFI EIPs … and then reflect this prioritization in the Meta EIP"). `priorit` matches once in 8081 and it is a false positive — the title of `EIP-8115: Batch priority fees at end of block`. **This is a documented process requirement that no Meta EIP actually satisfies.** |
| **Mascot** | **YES** (7773 only) | `### Mascot` / "Polar bear 🐻‍❄️ is the mascot … as per the [EIP-8066](./eip-8066.md) process." Not present in 7600/7607/8081. |
| **Layer (EL/CL) per EIP** | **PARTIAL / prose only** | 7600 has a `### Full Specifications` section naming which EIPs touch which layer in a sentence ("EIP-6110, EIP-7002 EIP-7251 … require changes to Ethereum's consensus layer"). Not machine-readable, and absent from 7607/7773/8081. |
| **BPO sub-fork schedules** | **YES** (7607) | `### Blob Parameter Only Forks` → `#### BPO 1`, `#### BPO 2`, each its own activation table. Also the standalone BPO Meta EIPs 8134/8135/8138. |

## 4. What EIP-1 says about Meta EIPs

**Definition** (EIP-1, itself `type: Meta`, status `Living`):

> A **Meta EIP** describes a process surrounding Ethereum or proposes a change to
> (or an event in) a process. Process EIPs are like Standards Track EIPs but apply
> to areas other than the Ethereum protocol itself. They may propose an
> implementation, but not to Ethereum's codebase; they often require community
> consensus; unlike Informational EIPs, they are more than recommendations, and
> users are typically not free to ignore them. Examples include procedures,
> guidelines, changes to the decision-making process, and changes to the tools or
> environment used in Ethereum development. Any meta-EIP is also considered a
> Process EIP.

**What's allowed in one.** EIP-1 imposes no Meta-specific content rules. It is
the generic section list (Preamble, Abstract, Motivation*, Specification,
Rationale, Backwards Compatibility*, Test Cases*, Reference Implementation*,
Security Considerations, Copyright Waiver). `category` is *not* permitted
(`preamble-req-category` requires it only when `type == "Standards Track"`); the
`type` enum is exactly `Standards Track | Meta | Informational`. So "Hardfork
Meta" is **a title convention, not a type** — there is no distinct schema for it
anywhere in EIP-1 or eipw.

**Who can merge.** EIP-1 §"EIP Editor Responsibilities": editors "Assign an EIP
number" and "Merge the corresponding pull request", and:

> The editors don't pass judgment on EIPs. We merely do the administrative &
> editorial part.

Meta-category editors are listed in
[`config/eip-editors.yml`](https://github.com/ethereum/EIPs/blob/master/config/eip-editors.yml):

```yaml
meta:
  - lightclient
  - SamWilsn
  - xinbenlv
  - g11tech
  - jochem-brouwer
```

`.github/CODEOWNERS` is a single line — `* @eth-bot` — and approvals are
computed by `ethereum/eip-review-bot@dist` against that editors file
(`.github/workflows/auto-review-bot.yml`). Existing authors can approve changes
to their own EIP (EIP-1: "At least one author must use a GitHub username, in
order to get notified on change requests and have the capability to approve or
reject them").

**The update process for inclusion buckets** is EIP-7723, not EIP-1:

> Anyone **MAY** draft a Meta EIP to list EIPs for a network upgrade. This Meta
> EIP **SHOULD** include four categories in its specification section … Even if a
> category is `TBD`, it **SHOULD** be included in the initial draft for clarity.
>
> When the Upgrade Meta EIP is moved to `Review`, the `Proposed for Inclusion` and
> the `Declined for Inclusion` list **SHOULD** be removed. When it is moved to
> `Last Call`, `Considered for Inclusion` lists **SHOULD** be removed, leaving
> only the `Scheduled for Inclusion` list.
>
> Before the Upgrade Meta EIP is moved to `Final`, the `Scheduled for Inclusion`
> stage **MUST** be renamed to `Included` and contain only EIPs that were
> activated with the upgrade.

and, on who merges bucket changes:

> To propose an EIP for inclusion, someone **MUST** open a pull request to add it
> to the `Proposed for Inclusion` (PFI) section of the Upgrade Meta EIP. …
> Reasonable pull requests **SHOULD** be merged in a timely fashion by the Upgrade
> Meta EIP author.

**How fast a change lands** — measured on EIPS/eip-7773.md (83 commits total):

| PR | Created | Merged | Latency |
|---|---|---|---|
| #12171 reorder & correct spelling | 2026-08-14T16:47 | 2026-08-14T17:04 | **17 min** |
| #12163 Add EIP-8261 to Informational | 2026-08-13T18:31 | 2026-08-13T18:49 | **18 min** |
| #12111 Add EIP-8254 to DFI | 2026-08-05T17:36 | 2026-08-05T17:58 | **22 min** |
| #12189 Remove EIP-7610 | 2026-08-17T22:40 | 2026-08-20T16:40 | **2.7 days** |
| #12116 Add polar bear mascot | 2026-08-06T00:57 | 2026-08-08T15:28 | **2.6 days** |
| #12022 Promote CFI to SFI | 2026-07-28T19:08 | 2026-08-05T02:55 | **7.3 days** |
| #11855 Move to Review | 2026-07-02T21:15 | 2026-08-27T19:58 | **56 days** |

So: routine list edits land in **minutes to ~3 days**; substantive status
promotions take **~1 week**; lifecycle transitions can take **~2 months**. Fast
enough for a weekly-cadence source of truth, too slow for same-call updates.

## 5. Existing machine-readable derivatives

**Does the eips.ethereum.org build produce JSON? — No.**
`_config.yml` is a plain Jekyll/kramdown config (`theme: minima`,
`permalink: /:slug`, `markdown: kramdown`) with no JSON generator, no
`jekyll-json` plugin, no `output: json` collection. Probed:

| URL | Result |
|---|---|
| `https://eips.ethereum.org/eips.json` | **404** |
| `https://eips.ethereum.org/all.json` | **404** |
| `https://eips.ethereum.org/api/eips.json` | **404** |
| `https://eips.ethereum.org/EIPS/eip-7773.json` | **404** |

**Is there an EIPs API? — No first-party one.** The repo root contains only
Jekyll HTML index pages (`all.html`, `core.html`, `meta.html`, …), no `api/`
directory. `_data/` holds exactly one file, `statuses.yaml`.

**The only structured output is RSS** — `rss/` contains `all.xml`,
`erc.xml`, `nonerc.xml`, `last-call.xml`, `erc-last-call.xml`,
`nonerc-last-call.xml`. `https://eips.ethereum.org/rss/all.xml` returns 200
`application/xml`. Its template exposes only frontmatter plus a raw content dump:

```liquid
        <title>{{ eip.title | xml_escape }}</title>
        <category>{{ eip.type | xml_escape }}/{{ eip.category | xml_escape }}</category>
        <description>{{ eip.content | xml_escape }}</description>
        <pubDate>{{ eip.created | date_to_rfc822 }}</pubDate>
```

Useless for inclusion buckets — you'd still have to parse the escaped markdown.
(Confirmed in the live feed: the first item's `<title>` is empty and
`<category>` is `/`, because `index.html` is swept in by `site.pages`.)

**CI validator: `eipw`.** `.github/workflows/ci.yml` job `eipw-validator` runs
`ethereum/eipw-action@b858a0f` with `options-file: config/eipw.toml` and
`unchecked: 1, 5069, 5757`. Alongside it: HTMLProofer + Jekyll doctor, a markdown
link checker (`config/mlc_config.json`), CodeSpell, and markdownlint
(`config/.markdownlint.yaml`).

**What eipw enforces relevant to a Hardfork Meta EIP** (all generic):

- `preamble-req` — `eip, title, description, author, discussions-to, status, type, created` all required
- `preamble-order` — fixed key order
- `preamble-enum-type` — `Standards Track | Meta | Informational`
- `preamble-enum-status` — `Draft | Review | Last Call | Final | Stagnant | Withdrawn | Living`
- `preamble-len-title` (2–44), `preamble-len-description` (2–140)
- `preamble-re-discussions-to` — must match `^https://ethereum-magicians.org/t/[^/]+/[0-9]+$`
- `preamble-requires-status` / `markdown-link-status` — **a `Review` EIP may not link to a `Draft` EIP**
- `markdown-req-section` — Abstract, Specification, Rationale, Security Considerations, Copyright
- `markdown-order-section`, `markdown-rel-links`, `markdown-refs`, `markdown-link-first`
- `markdown-re-eip-dash` — `EIP-N` form mandatory
- `markdown-copyright` — exact CC0 string

**What it does NOT enforce:** nothing mentions `Inclusion`, `Scheduled`,
`Considered`, `Proposed`, `Declined`, `Activation`, or `Hardfork`. There is **no
Hardfork-Meta-aware lint whatsoever**. A bucket heading could be renamed,
duplicated, or dropped and CI would stay green.

One notable *side effect*: `markdown-link-status` creates real friction for Meta
EIPs. EIP-7773 is `Review` and links to dozens of `Draft` EIPs, which is why the
status-flow lint matters — it couples the Meta EIP's own lifecycle to the
maturity of every EIP it lists.

## 6. Forkcast side

Repo: `github.com/ethereum/forkcast` (Astro). Data lives in `src/data/`, types in
`src/types/`, build-time compilers in `scripts/`.

### Fork schedule / phases — `src/data/upgrades.ts` (hand-edited)

```ts
export interface ActivationDetails {
  blockNumber: number;
  epochNumber: number;
  slotNumber: number;
}

export interface NetworkUpgrade {
  id: string;
  path: string;
  name: string;
  description: string;
  tagline: string;
  status: 'Live' | 'Upcoming' | 'Planning' | 'Research';
  activationDate?: string;
  /**
   * Working estimate of mainnet activation, as 'YYYY-MM-DD'. A planning
   * assumption, never an announced date — `/schedule` seeds its sandbox from it
   * and `/cadence` plots it, so it lives here rather than in either page to stop
   * the two drifting apart.
   */
  projectedActivation?: string;
  disabled: boolean;
  metaEipLink?: string;
  clientTeamPerspectives?: ClientTeamPerspective[];
  activationDetails?: ActivationDetails;
  macroPhaseOverride?: MacroPhase;
  highlights?: string;
  externalLink?: string;
  hideProgressBar?: boolean;
}
```

Glamsterdam's entry:

```ts
    status: 'Upcoming',
    activationDate: '2026',
    projectedActivation: '2026-12-02',
    disabled: false,
    metaEipLink: 'https://ethereum-magicians.org/t/eip-7773-glamsterdam-network-upgrade-meta-thread/21195',
```

Note `metaEipLink` points at the **Ethereum Magicians thread**, not the EIP.

Also here: `FORK_NAME_ALIASES` mapping layer forks to combined upgrades
(`gloas: 'glamsterdam'`, `amsterdam: 'glamsterdam'`, `heze: 'hegota'`,
`bogota: 'hegota'`) — a concept the Meta EIPs express only in prose.

### Testnet dates — `src/constants/timeline-phases.ts` (hand-edited)

```ts
export const GLAMSTERDAM_TIMELINE_PHASES: TimelinePhase[] = [
  { id: 'devnets',      title: 'Devnets',                        dateRange: 'Ongoing',        description: '…Devnet-11 is live alongside the public testnets.', status: 'in-progress' },
  { id: 'plataberget',  title: 'Platåberget Testnet Deployment', dateRange: 'Aug 13',         description: '…The network launched Aug 13; Gloas activates Aug 20.', status: 'in-progress' },
  { id: 'sepolia',      title: 'Sepolia Testnet Deployment',     dateRange: 'Oct 6 (proposed)', description: 'Deploy Glamsterdam to the permissioned validator testnet.', status: 'upcoming' },
  { id: 'hoodi',        title: 'Hoodi Testnet Deployment',       dateRange: 'Oct 26 (proposed)', description: '…', status: 'upcoming' },
  { id: 'mainnet',      title: 'Mainnet Deployment',             dateRange: 'Q4 2026',        description: '…', status: 'upcoming' }
];
```

`(proposed)` dates and the purpose-built `plataberget` testnet exist **only**
here. EIP-7773's activation table is blank.

Projected dates are also *computed* by `src/components/schedule/forkDateCalculator.ts`
from a mainnet target, working backwards:

```ts
export const DEFAULT_PHASE_DURATIONS: PhaseDurations = {
  HOODI_TO_MAINNET: 30,        // 30 days from Hoodi to mainnet
  SEPOLIA_TO_HOODI: 14,        // 2 weeks between testnets
  DEVNET_TO_SEPOLIA: 30,       // 30 days from last devnet to first public testnet
  DEVNET_DURATION: 14,         // 2 weeks per devnet
  DEVNET_COUNT: 6,             // 6 devnets total (based on Fusaka actual)
  EIP_SELECTION_TO_DEVNET: 30, // 30 days between CFI deadline and first devnet
  EIP_PFI_DURATION: 30,        // 30 days for EIP proposals (PFI to CFI)
  HEADLINER_SELECTION_DURATION: 30,
  SELECTION_TO_EIP_PFI: 7
};
```

```ts
export interface CalculatedDates {
  mainnet: Date; hoodi: Date; sepolia: Date; holesky: Date;
  devnets: Date[];
  eipSfiDeadline: Date;
  eipPfiDeadline: Date;
  headlinerSelectionDeadline: Date;
  headlinerProposalDeadline: Date;
}
```

**Actual (already-activated) fork data is not hand-edited** — it comes from
cartographoor via `src/data/generated/networks.json`, flattened by
`src/domain/networks/forkSchedule.ts`:

```ts
export interface ForkRow {
  timestamp: number;
  upgradeName: string | null;
  upgradePath: string | null;
  consensus: { name: string; epoch?: number } | null;
  execution: { name: string; block?: number } | null;
  minClientVersions: Record<string, string>;
  activated: boolean;
}
```

So Forkcast gets epoch/block/timestamp from cartographoor, **not** from the Meta
EIP table — and additionally has `minClientVersions`, which no Meta EIP carries.

### Devnets — `src/data/devnets/glamsterdam.json` (hand-edited)

```json
{
  "upgrade": "glamsterdam",
  "lastUpdated": "2026-05-21",
  "devnets": [
    {
      "id": "bal-devnet-4",
      "type": "headliner",
      "headliner": "BAL",
      "version": 4,
      "launchDate": "2026-04-22",
      "isTarget": true,
      "eips": [7928, 8024, 7843, 7708, 7778, 8037, 7954, 7976, 7981],
      "updatedEips": [8037],
      "optionalEips": [7975, 8159]
    },
    {
      "id": "glamsterdam-devnet-0",
      "type": "combined",
      "version": 0,
      "launchDate": "2026-04-24",
      "eips": [7708, 7732, 7778, 7843, 7928, 7954, 8024, 7976, 7981, 8159],
      "updatedEips": [7732, 7928, 8159],
      "optionalEips": [7975]
    }
  ]
}
```

Fields: `upgrade`, `lastUpdated`, `devnets[].{id, type, headliner, version,
launchDate, isTarget, eips, updatedEips, optionalEips}`. There are 14 devnets
listed for Glamsterdam alone.

Per-devnet *specs* are **scraped**, not hand-edited —
`src/data/devnets/glamsterdam-devnet-11.json` carries `sourceUrl`,
`scrapedAt: "2026-09-14T06:55:41.585Z"`, free-text `announcements`, per-EIP
`{number, title, status, url}`, `elClientSupport`/`clClientSupport` matrices,
`specReferences.{consensusSpecs,executionSpecs}.{version,url}`, and
`genesisTime`. Producer: `scripts/scrape-devnet-spec.mjs`.

### Inclusion history, champions, headliners — `src/data/eips/<n>.json` + `src/types/eip.ts`

`src/types/eip.ts`:

```ts
export interface ForkRelationship {
  forkName: string;
  statusHistory: Array<{
    status: 'Proposed' | 'Considered' | 'Scheduled' | 'Declined' | 'Included' | 'Withdrawn' | 'Informational' | 'Networking';
    call: `${'acdc' | 'acde' | 'acdt'}/${number}` | null;
    date: string | null;
    timestamp?: number; // Seconds into the call recording video
  }>; // Ordered oldest -> newest
  isHeadliner?: boolean;
  wasHeadlinerCandidate?: boolean;
  /** Maximum 2 champions allowed */
  champions?: Champion[];
  notice?: {
    title: string;
    text: string;
    call?: `${'acdc' | 'acde' | 'acdt'}/${number}`;
    timestamp?: number;
  };
  presentationHistory?: Array<{
    type: 'headliner_proposal' | 'headliner_presentation' | 'presentation' | 'debate';
    call?: `${'acdc' | 'acde' | 'acdt'}/${number}`;
    link?: string;
    date: string;
    timestamp?: number;
  }>;
}

export interface Champion {
  name: string;
  discord?: string;
  telegram?: string;
  email?: string;
}
```

Real data, `src/data/eips/7805.json` — note the **same EIP carries two
independent fork relationships**, Declined in one fork and Scheduled in the next,
each with the deciding call:

```json
  "forkRelationships": [
    {
      "forkName": "Glamsterdam",
      "statusHistory": [
        { "status": "Considered", "call": null,       "date": null },
        { "status": "Declined",   "call": "acdc/171", "date": "2025-12-11" }
      ],
      "isHeadliner": false,
      "wasHeadlinerCandidate": true,
      "presentationHistory": [
        { "type": "headliner_proposal",     "link": "https://ethereum-magicians.org/t/eip-7805-fork-choice-inclusion-lists-focil-as-a-candidate-for-glamsterdam/24342", "date": "2025-05-26" },
        { "date": "2025-05-29", "type": "headliner_presentation", "call": "acdc/158" }
      ],
      "champions": [
        { "name": "Jihoon Song", "discord": "jih2nn" },
        { "name": "soispoke",    "discord": "soispoke" }
      ]
    },
    {
      "forkName": "Hegota",
      "statusHistory": [
        { "status": "Considered", "call": "acdc/171", "date": "2025-12-11" },
        { "status": "Scheduled",  "call": "acdc/175", "date": "2026-02-19" }
      ],
      "isHeadliner": true,
      "wasHeadlinerCandidate": true,
      ...
    }
  ],
```

The rest of the `EIP` interface is editorial content with no upstream analogue:
`layer`, `reviewer`, `collection`, `specificationUrl`, `pendingPullRequest`,
`faq`, `laymanDescription`, `northStars`, `northStarAlignment.{scaleL1,scaleBlobs,improveUX}`,
`stakeholderImpacts.{endUsers,appDevs,walletDevs,toolingInfra,layer2s,stakersNodes,clClients,elClients}`,
`benefits`, `tradeoffs`, `supportingDocuments`.

Two more Forkcast-only structures worth naming:

- **Client team stances** — `src/data/prioritization/glamsterdam.json` (50 KB),
  typed in `src/types/prioritization.ts`: `ClientStance {clientName, clientType,
  ratingSystem, rawRating, normalizedScore, comment, sourceUrl, lastUpdated}`
  with `RatingSystem = 'tier-abcds' | 'tier-abcds-reject' | 'support-oppose' |
  'priority-tier' | 'custom'`. This is the machine-readable form of the CFI
  priority ordering EIP-7723 asks for and no Meta EIP provides.
- **Pre-EIP proposals** — `src/data/pending-proposals.ts`: `PendingProposal {id,
  title, description, forumLink, layer, champions, forkName}`, for "forum
  discussions that may become EIPs". Unrepresentable upstream (no EIP number).
- **`ClientTeamPerspective`** in `upgrades.ts`: 11 client teams × `teamName`,
  `teamType`, `headlinerBlogPostUrl`, `candidateBlogPostUrl`.

### Forkcast already reconciles against the Meta EIP

`scripts/lib/meta-eip.mjs` is consumed by `scripts/audit-eips.mjs` (lines 6–10,
161–178). Its `reconcileMetaEip` is deliberately one-directional, and the comment
states the assumed direction of truth:

```js
// Stages an EIP advances through. Forkcast is normally *ahead* of the meta EIP,
// so only flag when the meta EIP is ahead of us. Statuses outside this list
// (Declined, Networking, Informational, ...) are terminal and compared exactly.
const STAGE_RANK = { Proposed: 0, Considered: 1, Scheduled: 2, Included: 3 };
```

```js
    if (metaRank !== undefined && localRank !== undefined && localRank > metaRank) {
      continue; // Forkcast is ahead of the meta EIP, which is expected
    }
```

Forkcast also **mirrors the raw Meta EIP markdown** into its own static assets:
`public/eips/7773.md`, `public/eips/8081.md`, `public/eips/7607.md`,
`public/eips/7600.md`, `public/eips/7569.md` all exist.

---

## DELTA table

Legend — **Upstream candidate**: `YES` = should be added to the Hardfork Meta EIP;
`NO` = deliberately belongs downstream; `DUP` = already upstream, Forkcast sources
it elsewhere.

### Fork-level

| Field | In Meta EIP? | In Forkcast? | Upstream candidate |
|---|---|---|---|
| Fork name / title | YES (`title: Hardfork Meta - Glamsterdam`) | YES (`name`, `id`, `path`) | DUP |
| EL/CL layer fork names (gloas/amsterdam) | Prose only (`description`) | YES (`FORK_NAME_ALIASES`) | **YES** — cheap frontmatter or a 2-row table |
| Predecessor fork link | YES (`requires`, Abstract prose) | Implicit (array order) | DUP |
| Discussion thread | YES (`discussions-to`) | YES (`metaEipLink`) | DUP |
| Meta EIP link itself | n/a | YES, but points at the **Magicians thread** not the EIP | — |
| Lifecycle status | YES (`status: Review`) | YES (`status: 'Live'\|'Upcoming'\|'Planning'\|'Research'`) — different vocabulary | NO |
| Mainnet activation epoch | YES (once decided) | YES (`activationDetails.epochNumber`, cartographoor) | DUP |
| Mainnet activation timestamp | YES (unix + UTC) | YES (cartographoor `timestamp`) | DUP |
| Mainnet activation **block** | **NO** (epoch only) | YES (`activationDetails.blockNumber`) | **YES** — one column, trivially derivable |
| Mainnet activation **slot** | **NO** | YES (`activationDetails.slotNumber`) | marginal |
| Fork ID | YES in 7607; absent in 7600 | NO | NO (schema unstable upstream; fix upstream consistency) |
| `minClientVersions` | **NO** | YES (cartographoor) | NO |
| Testnet activation epoch/timestamp | YES (blank until decided) | YES (cartographoor) | DUP |
| **Projected** mainnet date | **NO** | YES (`projectedActivation: '2026-12-02'`) | NO — a planning assumption, not a spec fact |
| **Proposed** testnet dates | **NO** | YES (`dateRange: 'Oct 6 (proposed)'`) | NO — churns faster than PR latency |
| Purpose-built testnet (Platåberget) | **NO** | YES (`timeline-phases.ts`) | marginal |
| Timeline phases / macro phase | **NO** | YES (`TimelinePhase`, `macroPhaseOverride`) | NO |
| Phase-duration heuristics | **NO** | YES (`DEFAULT_PHASE_DURATIONS`) | NO |
| PFI/SFI/headliner deadlines | **NO** | YES (`CalculatedDates`) | NO |
| BPO sub-fork schedules | YES (7607 §BPO; EIP-8134/8135/8138) | via cartographoor | DUP |
| Mascot | YES (7773, per EIP-8066) | NO | — |
| Tagline / description / highlights | `description` ≤140 chars | YES (`tagline`, `description`, `highlights`) | NO |
| Client team perspectives (blog posts) | **NO** | YES (`ClientTeamPerspective`, 11 teams) | NO |

### EIP-level

| Field | In Meta EIP? | In Forkcast? | Upstream candidate |
|---|---|---|---|
| EIP number + title | YES (bullet list) | YES (`id`, `title`) | DUP |
| Current inclusion bucket | YES (`###` heading) | YES (last `statusHistory[]` entry) | DUP |
| PFI bucket | YES **only while `Draft`** (deleted at `Review` per EIP-7723) | YES, permanently | **YES** — stop deleting |
| CFI bucket | YES **only until `Last Call`** | YES, permanently | **YES** — stop deleting |
| DFI bucket | YES **only while `Draft`** | YES, permanently | **YES** — highest value; "what was declined" is unanswerable upstream today |
| SFI → Included rename | YES (`MUST` at `Final`) | No rename; `Included` is just another history entry | NO |
| **Full status history (ordered)** | **NO** — only current state, and only for surviving buckets | YES (`statusHistory[]`, append-only) | **YES** |
| **Deciding ACD call** | **NO** (0 occurrences of acdc/acde/acdt) | YES (`call: "acdc/171"`) | **YES — top candidate** |
| **Decision date** | **NO** | YES (`date: "2025-12-11"`) | **YES — top candidate** |
| Call-recording offset | **NO** | YES (`timestamp`, seconds into video) | NO |
| **Headliner flag** | **NO** (0 occurrences) | YES (`isHeadliner`) | **YES** — one boolean; the fork's defining fact |
| Was headliner candidate | **NO** | YES (`wasHeadlinerCandidate`) | marginal |
| Headliner proposal/presentation history | **NO** | YES (`presentationHistory[]` with `type`, `call`, `link`, `date`) | marginal |
| **Champions (name + contact)** | **NO** (0 occurrences) — though EIP-7723 requires a point of contact | YES (`champions[]`: `name`, `discord`, `telegram`, `email`) | **YES for names** / NO for contact handles (churn + privacy) |
| Layer (EL/CL) | Prose in 7600 only | YES (`layer: 'EL' \| 'CL'`) | **YES** — cheap, stable, machine-useful |
| Networking / Informational grouping | YES (`#### Networking EIPs`) | YES (as `status` values) | DUP |
| **CFI priority ordering** | **NO** — required by EIP-7723, never delivered | YES (`prioritization/*.json`, `normalizedScore` 0–5) | **YES for an ordering** / NO for per-client stances |
| Per-client stance / rating | **NO** | YES (`ClientStance`, 5 rating systems) | NO |
| **Devnet membership** | **NO** (0 occurrences) | YES (`devnets[].eips`, `updatedEips`, `optionalEips`) | NO — moves per devnet, far faster than PR latency |
| Devnet launch dates | **NO** | YES (`launchDate`, `isTarget`) | NO |
| Devnet spec refs (consensus/execution-specs version) | **NO** | YES (scraped `specReferences`) | NO |
| Per-EIP client support matrix | **NO** | YES (`elClientSupport`/`clClientSupport`) | NO |
| Client obligation prose ("MUST support by activation") | YES (nested bullet, 7600/7607) | **NO** | — (reverse delta: Forkcast drops it) |
| `requires` graph | YES (frontmatter, unreliable) | YES (`requires?: number[]`) | NO |
| Spec URL override | n/a (relative links enforced) | YES (`specificationUrl`) | NO |
| Open PR on the spec | **NO** | YES (`pendingPullRequest`, `EipOpenPr`) | NO |
| Layman description | **NO** | YES (`laymanDescription`) | NO |
| North-star alignment | **NO** | YES (`northStarAlignment.{scaleL1,scaleBlobs,improveUX}`) | NO |
| Stakeholder impacts (8 groups) | **NO** | YES (`stakeholderImpacts`) | NO |
| Benefits / tradeoffs / FAQ | **NO** | YES (`benefits`, `tradeoffs`, `faq`) | NO |
| Pre-EIP proposals (no number yet) | **Impossible** (needs an EIP number) | YES (`PendingProposal`) | NO |

### Recommended upstream additions, ranked

1. **Stop deleting the DFI/CFI/PFI lists** (amend EIP-7723). Zero new syntax,
   turns the Meta EIP from a snapshot into a record. Largest gain per unit of
   change.
2. **Cite the deciding call + date inline** — e.g.
   `* [EIP-8246](./eip-8246.md): Remove SELFDESTRUCT Burn (SFI: acdc/171, 2025-12-11)`.
   Forkcast's `call` type is already `acdc|acde|acdt/<number>`; a trailing
   parenthetical keeps `meta-eip.mjs`'s existing regex working unchanged.
3. **Mark the headliner(s)** — one boolean's worth of information, currently
   absent from the canonical document for the fork's defining feature.
4. **Add layer (EL/CL) and mainnet block number** — both stable, both cheap.
5. **Deliver the CFI priority ordering EIP-7723 already mandates** — today it is
   a `SHOULD` honoured in zero Meta EIPs.
6. **Add a Hardfork-Meta eipw lint** so bucket headings are validated. Without
   it, every downstream parser is guessing at a convention CI does not defend.

Do *not* push devnet membership, client stances, projected dates, or editorial
prose upstream: all churn on a sub-week cadence, and measured Meta EIP PR latency
is minutes-to-8-weeks with a ~1-week median for substantive status changes.

---

## Sources

All fetched 2026-09-14. `raw.githubusercontent.com` paths are on
`ethereum/EIPs@master` / `ethereum/forkcast@main`.

### Hardfork Meta EIPs (raw markdown)
- https://raw.githubusercontent.com/ethereum/EIPs/master/EIPS/eip-7773.md — Hardfork Meta - Glamsterdam, `Review`
- https://raw.githubusercontent.com/ethereum/EIPs/master/EIPS/eip-8081.md — Hardfork Meta - Hegotá, `Draft`
- https://raw.githubusercontent.com/ethereum/EIPs/master/EIPS/eip-7607.md — Hardfork Meta - Fusaka, `Final`
- https://raw.githubusercontent.com/ethereum/EIPs/master/EIPS/eip-7600.md — Hardfork Meta - Pectra, `Final`
- https://raw.githubusercontent.com/ethereum/EIPs/master/EIPS/eip-7569.md — Hardfork Meta - Dencun, `Final`
- https://raw.githubusercontent.com/ethereum/EIPs/master/EIPS/eip-8134.md — Hardfork Meta - BPO1, `Final`
- https://raw.githubusercontent.com/ethereum/EIPs/master/EIPS/eip-8135.md — Hardfork Meta - BPO2, `Final`
- https://raw.githubusercontent.com/ethereum/EIPs/master/EIPS/eip-8138.md — Hardfork Meta - BPO3, `Draft`

### Process EIPs
- https://raw.githubusercontent.com/ethereum/EIPs/master/EIPS/eip-7723.md — Network Upgrade Inclusion Stages, `Last Call`
- https://raw.githubusercontent.com/ethereum/EIPs/master/EIPS/eip-1.md — EIP-1, `Living`

### EIPs repo infrastructure
- https://raw.githubusercontent.com/ethereum/EIPs/master/config/eipw.toml — ~50 lints, no Hardfork-Meta-specific rule
- https://raw.githubusercontent.com/ethereum/EIPs/master/config/eip-editors.yml — `meta:` editor list
- https://raw.githubusercontent.com/ethereum/EIPs/master/.github/workflows/ci.yml — `eipw-validator` job
- https://raw.githubusercontent.com/ethereum/EIPs/master/.github/workflows/auto-review-bot.yml — `ethereum/eip-review-bot@dist`
- https://raw.githubusercontent.com/ethereum/EIPs/master/.github/CODEOWNERS — single line `* @eth-bot`
- https://raw.githubusercontent.com/ethereum/EIPs/master/_config.yml — Jekyll config, no JSON output
- https://raw.githubusercontent.com/ethereum/EIPs/master/rss/all.xml — RSS template
- https://eips.ethereum.org/rss/all.xml — **200** `application/xml`
- https://eips.ethereum.org/rss/last-call.xml — **200** `application/xml`
- https://eips.ethereum.org/eips.json — **404**
- https://eips.ethereum.org/all.json — **404**
- https://eips.ethereum.org/api/eips.json — **404**
- https://eips.ethereum.org/EIPS/eip-7773.json — **404**

### GitHub API queries (via `gh api`)
- `search/code -f q='"Hardfork Meta" repo:ethereum/EIPs path:EIPS'` — located all Meta EIPs
- `repos/ethereum/EIPs/contents` — repo root (no `api/` dir)
- `repos/ethereum/EIPs/contents/config` — config file list
- `repos/ethereum/EIPs/contents/_data` — only `statuses.yaml`
- `repos/ethereum/EIPs/contents/rss` — 6 XML feeds
- `repos/ethereum/EIPs/commits?path=EIPS/eip-7773.md&per_page=100` — 83 commits
- `repos/ethereum/EIPs/commits/<sha>/pulls` — PR latency table (§4)
- `repos/ethereum/forkcast/git/trees/HEAD?recursive=1` — full Forkcast file inventory

### Forkcast source
- https://raw.githubusercontent.com/ethereum/forkcast/main/scripts/lib/meta-eip.mjs — **the existing Meta EIP parser + reconciler**
- https://raw.githubusercontent.com/ethereum/forkcast/main/scripts/audit-eips.mjs — consumer of the above
- https://raw.githubusercontent.com/ethereum/forkcast/main/src/data/upgrades.ts — `NetworkUpgrade`, `ActivationDetails`, fork aliases
- https://raw.githubusercontent.com/ethereum/forkcast/main/src/types/eip.ts — `EIP`, `ForkRelationship`, `Champion`, `InclusionStage`, `KeyDecision`
- https://raw.githubusercontent.com/ethereum/forkcast/main/src/types/prioritization.ts — `ClientStance`, `RatingSystem`, `PrioritizationData`
- https://raw.githubusercontent.com/ethereum/forkcast/main/src/data/eips/7805.json — FOCIL: two fork relationships, ACD-call-cited history
- https://raw.githubusercontent.com/ethereum/forkcast/main/src/data/devnets/glamsterdam.json — 14 devnets, headliner tagging
- https://raw.githubusercontent.com/ethereum/forkcast/main/src/data/devnets/glamsterdam-devnet-11.json — scraped devnet spec
- https://raw.githubusercontent.com/ethereum/forkcast/main/src/data/prioritization/glamsterdam.json — 50 KB of client stances
- https://raw.githubusercontent.com/ethereum/forkcast/main/src/data/pending-proposals.ts — `PendingProposal`
- https://raw.githubusercontent.com/ethereum/forkcast/main/src/data/calls.ts — `CallType`, `eipCallTypes`
- https://raw.githubusercontent.com/ethereum/forkcast/main/src/data/events.ts — `TimelineEvent`
- https://raw.githubusercontent.com/ethereum/forkcast/main/src/data/eips.ts — loads `eips.json`
- https://raw.githubusercontent.com/ethereum/forkcast/main/src/data/devnet-specs.ts — devnet spec glob loader
- https://raw.githubusercontent.com/ethereum/forkcast/main/src/constants/timeline-phases.ts — hand-edited testnet phase dates
- https://raw.githubusercontent.com/ethereum/forkcast/main/src/components/schedule/forkDateCalculator.ts — `PhaseDurations`, `CalculatedDates`
- https://raw.githubusercontent.com/ethereum/forkcast/main/src/domain/networks/forkSchedule.ts — cartographoor flattening, `ForkRow`
- https://raw.githubusercontent.com/ethereum/forkcast/main/public/eips/7773.md — **200**, Forkcast's mirror of the Meta EIP
