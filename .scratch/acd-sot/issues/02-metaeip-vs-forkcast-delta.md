# 02 — Meta EIP fields vs what Forkcast displays

Type: research
Status: resolved
Blocked by: —

## Question

What does a Hardfork Meta EIP actually contain today, and what is the exact field-level delta vs what
Forkcast displays? Is it deterministically parseable? What does EIP-1 / the EIP process allow in one,
and how fast does a change land?

## Answer

Full findings: [`../research/02-metaeip-vs-forkcast-delta.md`](../research/02-metaeip-vs-forkcast-delta.md)
(840 lines, with a fork-level and EIP-level delta table carrying a YES/NO/DUP upstream verdict each).

Two findings are the actionable core, and both are in the map's Decisions-so-far:

1. **Lossy by mandate** — EIP-7723 requires deleting the inclusion buckets as the Meta EIP progresses.
   Forkcast's `statusHistory[]` is append-only. *That* is the delta, and it is a format-governance
   problem, not a tooling one.
2. **Zero decision provenance** — no call reference, no date, no headliner, anywhere.

Also settled here: parseability is answered empirically (Forkcast's `scripts/lib/meta-eip.mjs` already
does it in 130 lines + tests), heading text is NOT stable so parsers substring-match, frontmatter is a
closed vocabulary fixed by `eipw.toml`'s `preamble-order` with no slot for fork name/headliner/layer,
and BPO Meta EIPs (8134/8135/8138) are a separate genre — pure activation registries.

Ranked recommendation from the research, to be decided in 07/08: stop deleting the buckets → cite the
deciding call+date inline as a trailing parenthetical (keeps the existing regex working) → headliner
flag, layer, block number. Devnets, client stances and projected dates should stay downstream: they
churn faster than the measured PR latency allows.
