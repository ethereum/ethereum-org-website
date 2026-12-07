# 10 — The pm-side schema: extend `all-forks.json` or add a sibling?

Type: prototype
Status: resolved
Blocked by: 05

## Question

Build the actual file, and the JSON Schema for it, for Glamsterdam using real data.

The choice:
- **Extend `all-forks.json`.** Cheapest, and it is already the de-facto slot with `schema_version 1.0.0`
  declared. But it is mainnet-only, flat, and has no per-iteration or delta concept — phases, devnets and
  dated history don't fit without reshaping it, and reshaping a file that declares a schema version with
  no schema is its own problem.
- **Sibling file(s)** (e.g. `forks/<name>/schedule.json`) with `all-forks.json` left as the activation
  registry it already is, cross-referenced by fork name.

Deliverable: the file, the JSON Schema, and a one-paragraph note on what a breaking change would mean —
`schema_version` is already being asserted, so the PoC should say what it means.

Note the writer hazard from research 01: an hourly bot already `pull --rebase && push`es to `master`.

## Answer

Built: `schema/fork-schedule.schema.json` (draft 2020-12) and `forks/glamsterdam/schedule.json`,
generated from pinned real data by `scripts/build_schedule.py`. Self-check in
`scripts/test_scripts.py`; 6 assertions pass.

**What the real file shows.** 25 EIPs parsed deterministically from eip-7773, 10 devnets from
cartographoor — and **25 of 25 decisions carry no deciding call and no date**, because the Meta EIP
records a bucket and nothing else. Those nulls are left visible on purpose: they are exactly the gap
the extractor (16) has to fill, and hiding them would make the PoC look better while saying less.

**EIP-7723's loss, observed live rather than described.** eip-7773 is status `Review` at this pin, so
its Proposed / Considered / **Declined** for Inclusion sections are already gone, while its own
Abstract still claims to list them. `test_meta_eip_parsing` asserts this rather than narrating it — and
that assertion flipping is what "the project landed" would look like.

**Breaking-change note.** `schema_version` starts at `0.1.0`, deliberately below 1.0.0: `all-forks.json`
already asserts `1.0.0` with nothing to validate it, and the PoC should not repeat that. A change that
removes a field or narrows an enum is major; adding an optional field is minor.

Parser detail worth keeping: Meta EIP heading text is **not** stable ("EIPs Scheduled for Inclusion" in
7773 vs "Scheduled for Inclusion" elsewhere), so matching is by substring, with a test covering both.
