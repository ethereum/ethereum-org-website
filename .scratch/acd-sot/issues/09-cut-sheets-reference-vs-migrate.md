# 09 — Cut sheets: where exactly does the reference/migrate line fall?

Type: grilling
Status: open
Blocked by: 05

## Question

Research 03 splits a cut sheet into decisions (HackMD prose, no schema) and deployment (already YAML,
indexed hourly by cartographoor). The brief asks for cut sheets to live in or be referenced from the PM
repo "in a structured, versioned format". Decide the line, field by field.

Specifically:
- Deployment data: **reference only** (cartographoor already publishes it hourly and duplicating genesis
  numbers is what caused the devnet-11 drift) — confirm or overturn.
- The EIP-list-with-deltas: the actual gap. `all-forks.json` has no per-iteration concept, so this needs
  either a new file shape or a new nesting level. Which?
- The client-readiness matrix: enumerable verdict + irreducibly prose reason, and the fastest-rotting
  field in the corpus. Schematise, or leave in HackMD and link?
- Per-devnet scope / rules of engagement: prose. In or out?
- ~3 of 9 sections are fork-family-specific (fusaka's CL×EL supernode matrix, bal's feature flags).
  Loose schema, explicitly partial schema, or per-family extensions?

This ticket also owns the question of whether cut sheets are in the PoC at all, given 04's scope answer.
If they are out, close this with the boundary recorded and move the detail to the map's Out of scope.

## Note added after 04

04's Q5 removed the time pressure that was half the reason to rule migration out. Revisit on merit:
the irreducible new-schema surface (EIP-list-with-deltas, client-readiness matrix, per-devnet scope) is
small, and `all-forks.json`'s lack of a per-iteration concept is now *our* problem to solve in 05/10
rather than a reason to defer.

## Note added after Q9

Sequencing confirmed: **stay referenced for now**, revisit on merit once the schema exists (10). Not a
scope reduction — the per-iteration/delta gap in `all-forks.json` is ours to solve either way.
