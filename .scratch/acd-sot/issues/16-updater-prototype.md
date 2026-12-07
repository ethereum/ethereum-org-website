# 16 — The updater, run against real calls

Type: prototype
Status: open
Blocked by: 15, 10

## Question

Build the producer and prove it stays current.

Deliverable: a replay over the last N real ACD calls that shows, per call, the diff the updater
proposed against the canonical file — and, separately, what it missed or got wrong.

The honest-reporting requirements, since the failure modes are the finding:
- Per call: decisions correctly extracted / missed / hallucinated. A hallucinated stage change written
  upstream is worse than a missing one, so report them separately, never as one accuracy number.
- Name the fields that are **maintainer judgment, not data** — research 03 notes Forkcast's mainnet
  estimate is Marc's own judgment. No producer can derive those; say so rather than padding a score.
- Show the reconciler (15c) disagreeing with the extractor at least once, on real data.
