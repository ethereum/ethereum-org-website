# 03 — Pandaops cut sheets: format and publication

Type: research
Status: resolved
Blocked by: —

## Question

What is a devnet "cut sheet", what format is it in today, where is it published, who writes it, and
what would a structured migration into `ethereum/pm` actually require?

## Answer

Full findings: [`../research/03-pandaops-cut-sheets.md`](../research/03-pandaops-cut-sheets.md) (542 lines).

Gist in the map's Decisions-so-far. The decision-shaping points for ticket 09:

- The clean split: **decisions = HackMD prose with no schema anywhere; deployment = already YAML** in
  `network-configs/<n>/metadata/config.yaml` + `ansible/.../images.yaml`. The halves don't cross-reference.
- `md/sync.py` (hand-run, no CI) already parses the markdown *as if it were a schema* — regex-rewrites
  `[PR-####]` labels from the GitHub API and re-pins each EIP row with `spec@<hash>` from EELS. Strong
  evidence that part of the sheet is de-facto structured already.
- cartographoor publishes hourly and is discovered by scanning for `network-configs/` dirs, but
  **never indexes the cut sheet** — `serviceUrls.devnetSpec` points at the GitHub `metadata/` dir.
- `all-forks.json` is `network: mainnet` only, no per-iteration or delta concept.
- Only `glamsterdam-devnets` has an `md/` dir, holding exactly one mirrored note (devnet-4).
- ~3 of 9 sections are fork-family-specific → any schema is loose or explicitly partial.
