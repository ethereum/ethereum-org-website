# 15 — What drives a post-call update?

Type: grilling
Status: resolved
Blocked by: —

## Question

The crux of the whole PoC. "Keeps the files updated as calls happen" is the entire claim, and ACD
decisions are *spoken on calls*. Something has to turn speech into a committed diff.

What research already established about the available inputs:
- **ACDbot commits call artifacts to `ethereum/pm` `master` hourly** — transcripts, chat logs, AI
  summaries, video links — indexed by `.github/ACDbot/artifacts/manifest.json`. This is a real,
  polled, machine-readable trigger that already exists.
- **Forkcast already solved this half**, and its solution is instructive: Claude Opus reads ACDbot's
  *summary* (not the raw transcript) and emits `key_decisions.json` — typed stage changes — and a
  maintainer reviews before commit. So the pipeline shape is proven; it just writes into a front end
  instead of upstream.
- Merge latency and conflict hazard: an hourly bot already `pull --rebase && push`es to pm `master`.

Options:
**(a) Poll `manifest.json` → LLM extraction from the ACDbot summary → open a PR with the proposed diff.**
Mirrors the proven path, keeps a human in the approval loop, and a PR is reviewable evidence. Slower.
**(b) Same, but commit directly** (pm has no branch protection, so this is possible). Faster, and
exactly how `all-forks.json` rotted — no reviewable record of who changed what.
**(c) Deterministic only** — no LLM. Parse what is already structured (Meta EIP buckets, cartographoor,
EELS spec pins) and refuse to infer anything from prose. Honest and boring; cannot capture inclusion
decisions, which is the whole gap.
**(d) Schema + validator only, humans author.** Cheapest, but it is not "keeps them updated".

➡️ **(a), with (c) as a separate always-on reconciler.** Extraction proposes, the deterministic
reconciler contradicts — two independent paths, and the disagreements are the interesting output.

Also decide:
- **Does the PoC write to real `ethereum/pm`, or to a fork/mirror in the PoC repo?** A PoC that opens
  live PRs against a repo we don't own is an outward-facing act needing a conversation first;
  a fork proves the same mechanism with no blast radius.
- **What is the acceptance test?** Proposal: replay the last N real ACD calls, and show what the file
  would have looked like after each — then compare that trajectory against what Forkcast recorded by
  hand, purely as a scoring reference (not as a consumer obligation).

## Answer

**(a) + (c), and against a fork.** Poll `.github/ACDbot/artifacts/manifest.json`; on a new call, run
LLM extraction over ACDbot's *summary* (not the raw transcript, matching the proven Forkcast shape) and
open a **PR** with the proposed diff to the canonical file. Never commit directly: the reviewable record
is the point, and direct-commit is precisely how `all-forks.json` rotted.

Alongside it, an **always-on deterministic reconciler** (c) reading only already-structured sources —
Meta EIP buckets, cartographoor, EELS spec pins. It infers nothing from prose.

**The disagreements between the two paths are the primary output**, not a QA afterthought. Two
independent derivations of the same facts is the mechanism that would have caught the devnet-11 genesis
drift (sheet says 1789387200/epoch 450; `config.yaml` and the live config server say 1788948000/epoch 1125).

**Writes target a fork of `ethereum/pm`, not the real repo.** Identical mechanism, zero blast radius,
and no need to negotiate write access to a repo we do not own before there is anything to show.

Acceptance test: replay the last N real ACD calls, show the file's trajectory after each, and report
extracted / missed / **hallucinated** as three separate counts — never one accuracy number.
