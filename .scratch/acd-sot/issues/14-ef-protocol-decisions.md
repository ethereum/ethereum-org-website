# 14 — Enumerate the decisions EF Protocol must make

Type: grilling
Status: open
Blocked by: 05, 07, 09, 15

## Question

Brief deliverable 4. Produce the list of decisions Digital Studio **cannot** make alone, each phrased
so it can be answered yes/no or by picking a named option — not as an open discussion topic.

Seeded by research; sharpen and complete:
- **Format governance.** Who owns the schema? EIP-7723 amendment (07) needs EIP editors; a pm-side
  schema needs whoever owns pm. Today that is nobody in writing: no CODEOWNERS, no CONTRIBUTING.
- **Write access.** Who may edit the canonical file, and does it require review? Research 01: 24 of the
  last 25 merged pm PRs had zero reviews. Low friction is why this is landable — and why it rotted.
- **Maintenance norms.** Who updates it after each ACD call, and what happens when they don't? The
  failure mode is already on the record: `all-forks.json`, two commits, "for the agents and such."
- **ECH's role** (Pooja) in Meta EIP upkeep norms; note the BPO Meta EIPs are already hers.
- **Enforcement.** `eipw` has no Hardfork-Meta lint; pm has no validation on the file at all. Who
  merges and maintains the CI from 12, in repos Digital Studio doesn't own?
- **The premise question from 04.** If the evidence says the Meta EIP cannot be the single
  machine-readable source, EF Protocol has to accept a split record — that is their call, not ours.
