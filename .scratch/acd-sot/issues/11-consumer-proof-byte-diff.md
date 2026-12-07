# 11 — Consumer proof: regenerate Forkcast's schedule from upstream

Type: prototype
Status: closed (out of scope)
Blocked by: 10

## Question

The load-bearing demo. Generate Forkcast's hand-maintained schedule files from the upstream file built
in 10, and diff against the real pinned snapshot.

The output that matters is **the diff, not the match**: every field that cannot be reproduced is a named
gap in the upstream schema, and the reproduction percentage is the headline number for the meeting.

Report:
- % of Forkcast's schedule fields reproduced from upstream.
- The enumerated list of fields that could not be, each with why (not upstream / wrong latency /
  judgment call / deleted by mandate).
- Explicitly flag the fields that are *maintainer judgment*, not data — research 03 notes the mainnet
  estimate is Marc's own judgment. A canonical source cannot produce those, and saying so plainly is
  more useful than a padded percentage.

## Answer

Ruled **out of scope** by 04's Q1 reframe: the PoC is a producer, and Forkcast is a shape reference
rather than a consumer. Recorded in the map's Out of scope. Not a step on the route, so not in
Decisions-so-far.
