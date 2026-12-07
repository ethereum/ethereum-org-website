# 12 — The validator and CI gate

Type: prototype
Status: resolved
Blocked by: 10

## Question

Build the guardrail whose absence is why `all-forks.json` rotted.

Two pieces:
1. A schema validator run in CI on the upstream file. In `ethereum/pm` this is one path entry added to
   `pr-validation.yml`, which today is filtered to `.github/ACDbot/**` and therefore ignores
   `all-forks.json` entirely.
2. A **reconciliation check** — the more interesting half. Forkcast's `reconcileMetaEip` already diffs
   the Meta EIP against Forkcast's data, with a comment asserting "Forkcast is normally ahead of the
   meta EIP, so only flag when the meta EIP is ahead of us". If pm becomes canonical, that assumption
   inverts. Prototype the check in its inverted form: flag when a front end is ahead of upstream.

Demonstrate it rejecting a malformed edit and flagging a drift, both on real data. The devnet-11 genesis
drift (sheet 1789387200/epoch 450 vs config 1788948000/epoch 1125) is a real drift to test against.

## Answer

Both halves built.

**The gate** — `scripts/validate.py`, three checks: JSON Schema conformance; **append-only** (diffs
`decisions[]` against `git show HEAD:<path>`, rejecting any rewritten or removed entry); and
**no-copies** (rejects a genesis/fork timestamp copied into the file instead of referenced). Wired up
in `.github/workflows/validate.yml` on PRs touching `forks/`, `schema/` or `scripts/`, with
`fetch-depth: 0` because the append-only check needs history. This is the one path entry
`ethereum/pm`'s `pr-validation.yml` is missing today.

**The reconciler** — `scripts/reconcile.py`, fully deterministic, derives the same facts from three
independent sources and reports disagreements. Run against the pinned data it finds real drift in
`glamsterdam-devnet-11`:

| | cut sheet (HackMD) | `config.yaml` (committed) | cartographoor (live) |
|---|---|---|---|
| `MIN_GENESIS_TIME` | 1789387200 = 2026-09-14 12:00 UTC | **1788948000 = 2026-09-09 10:00 UTC** | **1788948000** |
| `GLOAS_FORK_EPOCH` | 450 | **1125** | **1125** |

The two machine sources agree, so the human-facing document is **five days wrong about its own
network's genesis**. It also carries a self-contradiction (headline epoch 450 vs its own table row
`450 / 1789560000`). Nothing reconciles these today; cartographoor does not index the cut sheet at all.

The reconciler also guards its own premise: if the two machine sources ever disagree it says so and
tells you to re-pin, rather than reporting the prose as wrong.

Note the inversion research 02 flagged is now concrete. Forkcast's `reconcileMetaEip` only flags "when
the meta EIP is ahead of us"; this flags when any front end or human record is ahead of upstream.
