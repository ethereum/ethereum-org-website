# Map: ACD Schedule Source of Truth (Brief 2A) — PoC

Label: wayfinder:map
Effort slug: acd-sot

## Destination

A public PoC repo that **produces** the canonical ACD fork-schedule data files and keeps them current
as ACD calls happen — schema, producer, validator — proving the record can be maintained upstream
without a front end. Reached when the file is demonstrably current after a real call without anyone
hand-editing it, and every remaining question is named as a decision for EF Protocol.

## Notes

- **Execution is in scope** (overrides wayfinder's plan-don't-do default): the user asked for a
  working PoC, not only a scoping doc. Prototype tickets build real code.
- Domain: Ethereum ACD governance data. Brief 2A (2B is out of scope, see below).
- Consult: `mattpocock-skills:grilling` + `mattpocock-skills:domain-modeling` on every grilling
  ticket; `mattpocock-skills:prototype` on prototype tickets; `mattpocock-skills:research` on research.
- **Prior art the user supplied**: Forkcast Data Map artifact (verified 2026-09-08) — identifies the
  four "amber lane" data kinds with no upstream source at all.
- **CONFIRMED SCOPE** (ticket 04, answered by the user):
  - The PoC is a **producer**, not a reader. It writes the data files and keeps them updated as calls
    happen. **Forkcast is a shape reference only** — not a consumer to satisfy, not a diff target.
  - Scope: fork schedule + phases, and dated EIP inclusion history. Cut sheets referenced, not migrated
    (but see 09 — the time-budget half of that reason is gone).
  - Real pinned data snapshots, not fixtures.
  - Repo public, under `pettinarip`, not in the `ethereum` org.
  - **No time pressure**; not tied to the meeting date.
  - Target is a structured file in `ethereum/pm`, NOT the Meta EIP markdown. The premise gap is written
    up as a finding for Will, not silently designed around.

## Decisions so far

- [01 — pm repo structure: where schedule data belongs](issues/01-pm-repo-structure.md): **Not
  greenfield.** `ethereum/pm` already ships `all-forks.json` at the repo root (`schema_version 1.0.0`,
  Frontier→Hegota incl. BPO1/2, exact unix timestamp/block/epoch/ttd, `eips[]`, `meta_eips[]`).
  Two commits ever; added 2026-07-16 in PR #2163, body "for the agents and such."; zero producers,
  zero consumers, zero validation (`pr-validation.yml` is path-filtered to `.github/ACDbot/**`).
  Hardfork Meta EIPs live **only** in `ethereum/EIPs`; `all-forks.json` already joins by bare EIP
  number. Governance friction ~nil: no CODEOWNERS, no branch protection, 24 of last 25 PRs zero-review.
  Forkcast already publishes `/api/upgrades.json` + 3 more, documented in its own `llms.txt` — but
  7 records, no BPOs, and `activationDateLabel` is display text.
- [02 — Meta EIP fields vs Forkcast delta](issues/02-metaeip-vs-forkcast-delta.md): **The Meta EIP is
  lossy by mandate.** EIP-7723 *requires* deleting PFI+DFI at `Review`, CFI at `Last Call`, and
  renaming SFI→Included at `Final` — a shipped fork's Meta EIP structurally cannot answer "what was
  declined?". Zero decision provenance: `headliner`/`devnet`/`champion`/`acdc`/`acde`/`acdt` occur
  **0 times** across all four recent Meta EIPs. Forkcast **already has a Meta EIP parser**
  (`scripts/lib/meta-eip.mjs` + `reconcileMetaEip`) whose comment asserts "Forkcast is normally
  **ahead** of the meta EIP". Activation data *is* upstream (epoch+timestamp+Fork ID, incl. testnets)
  but Forkcast sources it from cartographoor — duplicated, not missing. No block number, only epoch.
  `requires` is useless for fork membership. `eipw` has **no Hardfork-Meta lint** — a dropped bucket
  heading passes CI green. Merge latency measured over 83 commits: list edits 17min–3d, status
  promotions ~1wk, lifecycle transitions up to 56d.
- [03 — Pandaops cut sheet formats](issues/03-pandaops-cut-sheets.md): A cut sheet is a hand-written
  HackMD note (`notes.ethereum.org/@ethpandaops/<fork>-devnet-<n>`, raw at `/download`); `md/sync.py`
  comments "remote is the source of truth". **The data splits in two and the halves don't reference
  each other**: decisions (EIP list, spec pins, client readiness, blocking PRs) are HackMD prose with
  no schema; deployment (genesis, fork epochs, blob schedule, images) is already YAML in
  `network-configs/<n>/metadata/config.yaml`. cartographoor is a live hourly registry (79KB, 83
  networks) but **never indexes the cut sheet**. `all-forks.json` is `network: mainnet` only with no
  per-iteration or delta concept, so devnet deltas have nowhere to go. **Prose already drifts from
  machine data**: devnet-11's sheet says genesis 1789387200/epoch 450, config.yaml says
  1788948000/epoch 1125. ~60–70% already structured or machine-derived; irreducible new schema =
  EIP-list-with-deltas, client-readiness matrix, per-devnet scope.

- [04 — Confirm the destination and PoC scope](issues/04-confirm-destination-and-poc-scope.md):
  **The PoC is a producer, not a reader.** It creates the canonical files and keeps them updated as
  calls happen; Forkcast informs the schema and nothing else. Scope = schedule + phases + dated
  inclusion history; real pinned data; public repo on `pettinarip`; no time pressure; target is a
  structured file in `ethereum/pm`, not the Meta EIP markdown. This killed the byte-diff proof and the
  direction-of-truth negotiation, and promoted "what drives a post-call update?" (15) to the crux.

- [15 — What drives a post-call update?](issues/15-what-drives-an-update.md): **Poll ACDbot's
  `manifest.json` → LLM extraction over the call *summary* → open a PR** (never direct-commit; the
  reviewable record is the point). Plus an **always-on deterministic reconciler** reading only
  already-structured sources, inferring nothing from prose. *The disagreements between the two paths are
  the primary output.* Writes target a **fork** of `ethereum/pm`, not the real repo. Acceptance test
  reports extracted / missed / hallucinated as three separate counts.

- [06 — Create the PoC repo and vendor pinned snapshots](issues/06-create-poc-repo.md):
  **https://github.com/pettinarip/acd-schedule-sot** is live and public; 17 snapshots vendored at pinned
  SHAs with provenance recorded. Two facts from reading the real files: `all-forks.json` is a *mainnet
  chain-config* file (chain identity + slot math + activation), so schedule/phases/history are a
  different subject rather than missing fields — this pushes 05 toward a sibling file. And ACDbot's
  manifest is a confirmed usable trigger: per-call `tldr.json` addressable by path, plus an `issue`
  number per call, which is exactly the provenance the Meta EIP lacks.

- [05 — Which file do we write, and which fields does it own?](issues/05-canonical-split.md):
  **Sibling `forks/<name>/schedule.json`**, `all-forks.json` untouched as the activation registry.
  Decided by reading the real file: it is a mainnet *chain-config*, so schedule/phases/history are a
  different subject, not missing fields. Decisions **append-only** (enforced, not conventional); owns
  phase + decision history + devnet list + headliner; **references** activation and devnet config;
  estimates quarantined in `judgment[]`.
- [10 — The pm-side schema](issues/10-pm-schedule-schema.md): built, with the real Glamsterdam file.
  **25 of 25 decisions carry no call and no date** — the Meta EIP records a bucket and nothing else,
  and the nulls are left visible because they are the gap the producer exists to fill. EIP-7723's loss
  is *asserted in a test* rather than described: eip-7773 is status `Review`, its Declined section is
  already gone, and its Abstract still claims to list it. `schema_version` starts at `0.1.0`,
  deliberately below the `1.0.0` that `all-forks.json` asserts with nothing validating it.
- [12 — The validator and CI gate](issues/12-validator-ci-gate.md): `validate.py` (schema +
  append-only against `git show HEAD` + no-copies) wired into a workflow — the path entry pm's
  `pr-validation.yml` lacks. Plus `reconcile.py`, which derives facts from three independent sources
  and **finds devnet-11's cut sheet is 5 days wrong about its own genesis** (and self-contradictory).
  The two machine sources agree, so the human record is the wrong one. Forkcast's reconciler only
  flags when upstream is ahead of it; this flags when any front end is ahead of upstream.

- **CORRECTION (found by comparing against `~/eth/upgrades-data`)**: "nothing can recover what was
  declined" was overstated in ticket 02 and in the PoC README. The *current* Meta EIP cannot answer it,
  but its **git history can** — replaying eip-7773's commits recovers 48 declined Glamsterdam EIPs,
  each with a SHA. What git history cannot give is *which call decided and when*: it dates by PR merge,
  days after the call. The irrecoverable part is decision provenance and timing, not membership.
  Fixed in the PoC README and builder output.

## Not yet specified

- **Extraction quality bar.** What accuracy makes an LLM-proposed upstream diff acceptable, and who
  approves it. Hangs on 15/16 — a hallucinated stage change written upstream is worse than a missing
  one, so this is a policy question, not a metric.
- **Backfill.** Whether the PoC reconstructs history for past forks or only runs forward from the next
  call. Backfill is what would make the file immediately credible; it is also where hallucination risk
  concentrates, over calls nobody will re-listen to.
- **Schema versioning and release.** `all-forks.json` already declares `schema_version 1.0.0` with no
  schema to match it. What breaking change means for consumers, once there are consumers.
- **Discovery / distribution.** raw.githubusercontent on `master` is the proven path (pm has
  `has_pages: false`, and the rss workflow's deploy path is dead). Whether a published endpoint is
  needed, and who would host it.
- **Multi-network modelling.** Devnets and testnets in one registry vs per-network files. Hangs on 09.
- **Client-readiness matrix schema.** Enumerable verdict + irreducibly prose reason, and the
  fastest-rotting field in the whole corpus. Hangs on 09.
- **How the record survives its maintainer.** The thing that rotted `all-forks.json` was not a missing
  schema, it was that nobody owned it. Governance ask, probably lands via 14.

## Out of scope

- [08 — inline decision provenance in the Meta EIP](issues/08-inline-decision-provenance.md): the
  "don't break Forkcast's existing parser" constraint died with 04 — the PoC writes a pm-side file, so
  Meta EIP markdown syntax isn't ours to design. Provenance shape moves into the schema (10).
- [11 — consumer proof / byte-diff against Forkcast](issues/11-consumer-proof-byte-diff.md): 04 ruled
  Forkcast a shape reference, not a consumer. Reproduction % is no longer the headline; "the file was
  current after call N" is.
- [13 — the Marc ask / inverting the direction of truth](issues/13-the-marc-ask.md): a consumer
  question, and this PoC has no consumers. Still the hardest *real* problem in 2A — revisit if the PoC
  earns a second phase.
- **Brief 2B (ethereum.org redundancy layer).** Separate ask; needs 2A's format settled first. A fresh
  map if it goes ahead. *Related finding worth handing over regardless:* this repo's
  `src/scripts/sync-upgrades/forkcast.ts:4` asserts "Forkcast publishes no API covering upgrades" and
  therefore parses the repo tarball's `upgrades.ts` as text — that comment is now false, and
  `/api/eip-stage-changes.json` is 85KB of full history, not the "10 most recent" it claims.
- **Champions / headliner contact data** (Forkcast amber lane ③). A contact database and a governance
  problem, not a data-layer one.
- **Client-team priority stances** (amber lane ④). Transcription of third-party blog posts; will never
  be canonical in `ethereum/pm`.
- **Migrating Pandaops deployment data.** Already YAML, already indexed hourly by cartographoor.
  Duplicating genesis numbers upstream is what caused the devnet-11 drift.
