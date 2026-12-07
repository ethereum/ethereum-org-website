# 05 — Which file do we write, and which fields does it own?

Type: grilling
Status: resolved
Blocked by: —

## Question

The PoC writes one canonical file. Decide its location and its field set.

Location candidates:
- **Extend `ethereum/pm`'s existing `all-forks.json`.** It is already the de-facto slot, already
  declares `schema_version 1.0.0`, and already joins to Meta EIPs by bare EIP number. But it is
  `network: mainnet` only, flat, and has no per-iteration or delta concept — phases, devnets and dated
  history do not fit without reshaping a file that asserts a schema version it has no schema for.
- **Sibling file(s)**, e.g. `forks/<name>/schedule.json`, with `all-forks.json` left as the activation
  registry it already is, cross-referenced by fork name.

Field set to place, and for each one decide **own it or reference it**:
fork status/phase, projected mainnet date, agreed testnet fork dates, proposed testnet slots,
activation epoch/timestamp/block/Fork ID, EIP inclusion current bucket, EIP inclusion dated history
with deciding call, headliner designation, devnet list, devnet launch dates, devnet EIP deltas.

Two traps to decide explicitly:
- **Don't duplicate what is already published.** Activation data is already in the Meta EIP *and*
  cartographoor. Research 03: duplicated genesis numbers are exactly what produced the devnet-11 drift
  (sheet says epoch 450, `config.yaml` says 1125). One owner per field; everything else references it.
- **Churn vs write latency.** Anything changing faster than its owner's write path cannot live there.

Since the PoC writes rather than reads, add one question the read-path framing didn't have: is the file
**append-only** (every decision retained, which is the whole point given EIP-7723 deletes buckets
upstream) or **current-state with history alongside**?

## Answer

**Sibling file: `forks/<name>/schedule.json`**, with `all-forks.json` left as the activation registry
it already is, cross-referenced by fork name.

Decided by reading the real file rather than the research summary: `all-forks.json` is a **mainnet
chain-config** file — `network`, `chain_id`, `genesis_time`, `beacon_genesis_time`, `seconds_per_slot`,
`slots_per_epoch`, then per-fork `activation`. Phases, devnets, testnet slots and dated inclusion
history are not missing fields in it, they are a different subject. Extending it would also mean
reshaping a file that asserts `schema_version 1.0.0` against no schema, and per-fork files mean one
call touches one file - which matters when an hourly bot already `pull --rebase && push`es to `master`.

**Append-only**, confirmed: `decisions[]` per EIP, oldest first, never edited or removed; a reversal is
a new entry. This is the whole point given EIP-7723 mandates deletion upstream, so it is enforced by
`scripts/validate.py` against the previously committed version rather than left as a convention.

**Owns**: fork phase, per-EIP decision history with provenance, devnet iteration list, headliner flag.
**References**: activation times (Meta EIP + cartographoor own them), devnet deployment config
(cartographoor + the devnet's own `config.yaml`). `validate.py` rejects a copied genesis timestamp
outright - copying those is what produced the devnet-11 drift.
**Held separately**: `judgment[]`, for estimates that are not decisions, so no consumer can mistake a
maintainer's guess for an agreed date.
