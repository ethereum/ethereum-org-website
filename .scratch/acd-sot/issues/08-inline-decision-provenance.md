# 08 — Inline decision provenance that doesn't break Forkcast's parser

Type: prototype
Status: closed (out of scope)
Blocked by: 07

## Question

If provenance goes into the Meta EIP (07a/07c), what does the markdown look like?

Constraint that makes this concrete rather than aesthetic: Forkcast **already** parses Meta EIPs
(`scripts/lib/meta-eip.mjs`, 130 lines, two regexes, with tests) reducing them to `Map<eipId, status>`.
Any format that breaks those regexes breaks the one existing consumer on day one.

The research's proposal to prototype: a trailing parenthetical on the existing bullet, e.g.
`* [EIP-7805](./eip-7805.md): FOCIL (declined acdc/171, 2025-12-11)` — additive, so the current regex
still matches the EIP and status.

Prototype by: running the real `meta-eip.mjs` against a modified snapshot and showing it still parses,
then writing the extension that extracts the provenance. Show both parsers passing on the same file.

Decide also: is a markdown parenthetical the right carrier at all, or does provenance belong in a
structured sidecar with the Meta EIP staying prose? 05's field assignment constrains this but does not
settle the syntax.

## Answer

Ruled **out of scope** by 04's Q1 reframe: the PoC is a producer, and Forkcast is a shape reference
rather than a consumer. Recorded in the map's Out of scope. Not a step on the route, so not in
Decisions-so-far.
