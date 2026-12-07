# 06 — Create the PoC repo and vendor pinned snapshots

Type: task
Status: resolved
Blocked by: —

## Question

Nothing to decide; the prototype tickets are blocked until this exists.

Do:
1. Create the repo (name/visibility/owner from 04).
2. Vendor dated snapshots, each with the commit SHA and fetch date recorded alongside:
   - `ethereum/EIPs` `EIPS/eip-7773.md` (Glamsterdam) + `eip-8081.md` (Hegotá)
   - `ethereum/pm` `all-forks.json`
   - `ethereum/forkcast` schedule TypeScript files + a sample of `src/data/eips/*.json`
   - `forkcast.org/api/upgrades.json` and `/api/eip-stage-changes.json`
   - cartographoor `networks.json`
   - one HackMD cut sheet raw markdown (glamsterdam-devnet-11 — the one with the known drift)
3. Record in the answer: exact SHAs/dates pinned, so the byte-diff in 11 is reproducible.

## Answer

**Repo live: https://github.com/pettinarip/acd-schedule-sot** (public, `pettinarip`, `main`).
Local clone: `~/eth/acd-schedule-sot`. First commit `ed98d6d`.

17 snapshots vendored under `snapshots/`, provenance in `snapshots/PROVENANCE.tsv` (source, path, fetch
time per file); re-pin with `./scripts/fetch-snapshots.sh`. Pinned SHAs:

- `ethereum/EIPs@c4f6cf42414ed3970d27c9e542384d94ade7736d` — eip-7773 (Glamsterdam), eip-8081 (Hegotá),
  eip-7607 (Fusaka), **eip-7723** (the spec that mandates deleting the buckets)
- `ethereum/pm@6c53514987a3aa1804b40147476d73d530c4a9f3` — `all-forks.json`,
  `glamsterdam-mainnet-plan.md`, `.github/ACDbot/artifacts/manifest.json`
- `ethereum/forkcast@36270ff0b3d317bf1264eabaccc584a04a81014f` — `upgrades.ts`, `devnet-specs.ts`,
  `7805.json`, `meta-eip.mjs`, `key-decisions.mjs` (shape reference only)
- Live endpoints: forkcast `/api/upgrades.json` + `/api/eip-stage-changes.json`, cartographoor
  `networks.json`, HackMD glamsterdam-devnet-11 raw, and that devnet's own `config.yaml`

### Facts established by actually reading the files

**`all-forks.json` is a mainnet chain-config file, not a schedule file.** Its real shape:
`{schema_version, network:"mainnet", chain_id:1, genesis_time, beacon_genesis_time, seconds_per_slot,
slots_per_epoch, forks:[{name:{execution,consensus}, combined_name, type, activation:{block,timestamp,epoch}, ...}]}`.
The top level is *chain* identity and slot math. This materially sharpens ticket 05 — phases, devnets,
dated inclusion history and testnet slots are not missing fields in this file, they are a different
subject. Confirms research 03's read that it has no per-iteration or delta concept.

**The ACDbot manifest is a usable trigger, confirmed by inspection.** 91KB,
`{version:1, series:{acdc:{name, youtubePlaylist, calls:[...]}}}`, each call carrying
`{date, path, number, issue, videoUrl, resources:{transcript, transcript_corrected, changelog, chat, tldr}}`.
So per-call `tldr.json` is addressable by path, and `issue` gives the pm issue number for free —
which is the provenance field the Meta EIP lacks entirely. Most recent acdc call in the snapshot:
2026-09-03 (#186, issue 2199).
