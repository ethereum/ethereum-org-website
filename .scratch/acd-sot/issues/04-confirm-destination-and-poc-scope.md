# 04 — Confirm the destination and PoC scope

Type: grilling
Status: resolved
Blocked by: —

## Question

The map is charted on recommendations, not answers. Five destination-shaping questions were put to the
user and are unanswered; everything from 05 outward inherits them.

**Q1 — What does the PoC have to prove?** (a) read path, (b) write path, (c) thin round trip.
➡️ (c) weighted to (a). The persuasive artifact is: Glamsterdam's real schedule data in pm-repo shape,
CI that rejects a malformed edit, and Forkcast's exact files regenerated from it with a byte-level diff
against what Marc hand-maintains. *The diff is the finding* — every field it can't reproduce is a gap
in the upstream schema.

**Q2 — Which unsourced data kinds are in scope?** ➡️ Fork schedule + phases, and dated EIP inclusion
history. Cut sheets referenced (URL + pinned spec commit), not migrated. Champions and client stances
out (see map's Out of scope).

**Q3 — Real data or fixtures?** ➡️ Real, pinned. A dated snapshot so the PoC doesn't break when Marc
commits on Tuesday, but real so the reproduction percentage is defensible.

**Q4 — Repo home and visibility?** ➡️ Public, under `pettinarip`, not in the `ethereum` org — a repo
there reads as committing to a format before the EL specs group has agreed one.

**Q5 — When is the meeting, and is the PoC shown at it or after?** ➡️ Assumed ~1 week, shown at it as
evidence behind questions. If it's actually "after, on a timeline agreed there", cut-sheet migration
moves from out-of-scope to in-scope and the map grows.

**Added by research, and now the sharpest question of the five:** research 01+02 together contradict
the brief's central premise. The brief says the Meta EIP "should be the single machine-readable source
for schedule and inclusion data". But the Meta EIP is lossy by mandate (EIP-7723 deletes the buckets),
carries zero decision provenance, has a closed frontmatter vocabulary, and lands changes in 17min–56d
— while `ethereum/pm` already has an activation registry with no review friction at all.

So the evidence points at a **split canonical record**: `ethereum/EIPs` Meta EIP as the authoritative
*human* record of inclusion, `ethereum/pm` as the canonical *machine-readable* layer carrying schedule
plus the provenance the EIP cannot hold. Is the PoC allowed to argue that — i.e. to come back with
"the premise needs amending" — or must it demonstrate the brief as written?

## Answer

**Q1 — REFRAMED, and this is the load-bearing change.** Not a round trip and not a reader: the PoC is a
**producer**. It creates the canonical data files and keeps them updated as ACD calls happen. Forkcast
is *not* a consumer to satisfy — it is only a reference for what shape the data needs to be. So the
demo is not "we reproduced Forkcast's files", it is "the file was current after call N, without Marc".

Consequences, applied to the map:
- The byte-diff-against-Forkcast proof (old ticket 11) is **out of scope**. Forkcast informs the schema
  and nothing else.
- The Marc ask / direction-of-truth negotiation (old ticket 13) is **out of scope for now** — it is a
  consumer question and there are no consumers in this PoC.
- "Without breaking Forkcast's existing parser" (old ticket 08) stops being a constraint.
- **A new question becomes the crux**: what drives a post-call update? (new ticket 15.) The whole PoC
  hinges on it, because "keeps them updated as calls happen" is the entire claim.

**Q2 — agreed.** Fork schedule + phases, dated EIP inclusion history. Cut sheets referenced, not
migrated. Champions and client stances out.

**Q3 — real data**, pinned snapshots.

**Q4 — personal account** (`pettinarip`), public.

**Q5 — no time pressure.** Not tied to the meeting date. Note this *widens* scope: cut-sheet migration
was ruled out partly on a one-week budget, so 09 should be revisited on merit rather than on time.

**Q6 — answered implicitly by Q1.** "Create these data files" is the pm-JSON route, not the Meta EIP
markdown route. The PoC targets a structured file in `ethereum/pm`; the Meta EIP stays the human
narrative. The premise gap (EIP-7723 mandates deletion; no provenance fields; closed frontmatter) is
written up as a finding for Will rather than designed around silently.
