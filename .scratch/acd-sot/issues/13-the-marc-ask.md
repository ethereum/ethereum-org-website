# 13 — What are we asking Marc for, and what if the answer is no?

Type: grilling
Status: closed (out of scope)
Blocked by: 05

## Question

The brief treats Forkcast as "the first consumer, proving the pattern", and Marc as the essential
subcontractor. Research 02 shows the code currently encodes the opposite direction of truth: Forkcast's
`reconcileMetaEip` comment reads "Forkcast is normally **ahead** of the meta EIP, so only flag when the
meta EIP is ahead of us." Forkcast is not a consumer that drifted into being a source — it is
*engineered* as the source, and it publishes its own API that ethereum.org already depends on.

So the real ask is: **invert the direction of truth in someone else's successful project.** Decide:
- What exactly is being asked — "publish your hand-maintained data upstream first, then consume it
  back"? Or "keep authoring where you author, and we mirror upstream from you"? The second is far
  easier to say yes to and still achieves the brief's resilience goal (the record survives Forkcast),
  while giving up the neutrality goal (the record still originates with one maintainer).
- What the PoC should demonstrate to make the ask concrete rather than abstract.
- **Plan B.** If the answer is "not yet", does 2A still proceed with pm as canonical and Forkcast
  unchanged, accepting two sources for a period? That has a real cost: two sources with no
  reconciliation is worse than one.
- Whether Marc should be in the room *before* the format is proposed rather than after. Research says
  he wrote both the Meta EIP parser and the reconcile logic, so the format decision is partly already
  made in his code.

## Answer

Ruled **out of scope** by 04's Q1 reframe: the PoC is a producer, and Forkcast is a shape reference
rather than a consumer. Recorded in the map's Out of scope. Not a step on the route, so not in
Decisions-so-far.
