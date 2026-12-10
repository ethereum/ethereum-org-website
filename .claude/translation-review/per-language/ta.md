# Tamil (ta) Translation Review Findings

## PR #20149 (intl/pending-dev, run 48535798672) -- 2026-12-10 -- Score 8.4/10
Scope: new `page-security`, `-ethereum`, `-online`, `-scams` namespaces (full), `common`/`page-apps`/`page-community-support`/`page-values` incremental, `scams`, `misconceptions`, `roadmap/security`, `quantum-resistance` markdown; verify-structure, MDX compile, ICU/tag/arg parity, key parity, ETHGlossary filter on all four namespaces, per-term frequency across namespaces, unchanged-line diff against dev (#147).
Fixed (critical): `செயற்கை நுண்ணறிவு` x4 to Latin `AI` (28 values already `AI`); Latin back-glosses `(bug bounty)`, `(Bug bounties)`, `(walkaway test)`, `(fork)`; `Curve` x2 in `page-apps-security-*` to `வளைவு`; link text `faucets` to glossary `பாசெட்`; drifted unchanged lines restored to dev (scams 4, misconceptions frontmatter 2, security heading 1, quantum 4). Open: `எத்2` and `எத்தீரியம் அறக்கட்டளை` are glossary forms beside `எத்திரியம்`; `Frame Transactions` link text transliterated but `Hegotá-வில்` Latin; `mint` rendered `அச்சிடு` (glossary) in the drainer preview.

## PR #20091 (intl/pending-dev, run 47443355100) -- 2026-12-04 -- Score 8.0/10 (about 5/10 before the fix)
Scope: `glossary-tooltip.json` (122 new terms and definitions, 244 values) and `component-account.json` (4 new keys), changed values only. verify-structure, ICU/tag parity, number parity against English, U+3002/U+2060, script and Mainland/Taiwan-term sweeps, ETHGlossary and `glossary.json` term comparison. `component-account.json` clean everywhere.

**Fixed in this branch:**

- 55 `*-term` values were English from `liquidity-term` to the end (#140): replaced with glossary.json/ETHGlossary forms; `Keccak-256`, `Ethash`, `Casper FFG`, `Geth` Latin (#141); Dropped `(PoS)`/`(PoW)`/`(L1)`/`(L2)`/`(LST)` appended where English spells the term out (#142).

**Open (warnings):**

- `Eth1`/`Eth2` transliterated `எத்1`; `token` `வில்லை` (ETHGlossary) beside `டோக்கன்` in compounds.

## PR #20060 (intl/pending-dev) -- 2026-12-02 -- Score 8.0/10
Scope: web3 (new `WebErasDiagram`, web1/web2/web3 rename), glamsterdam and building-on-ethereum-in-2026 (Hoodi update), 7702 (delegation guide link); changed lines diffed against dev.
Fixed (critical): `metaTitle` left English in web3 (known-patterns #135) translated; sentence-initial Latin `Web3` aligned to the glossary form on 5 prose lines; unchanged English paragraphs restored to dev wording in glam/building/7702 (known-patterns #130, #135).
Open: ta 7702 restored to dev incl. injected glosses (`(constructor)`, `(frontrunner)`, `(modifier)`, `(slots)`); `கருத்தொருமிப்பு` for consensus client matches dev but differs from glossary `ஒருமித்த கருத்து`; `எத்தீரியம் அறக்கட்டளை` is the glossary form beside `எத்திரியம்`; `inline-code` warning for added backticks on `init` in 7702.

## PR #20052 (intl/pending-dev) -- 2026-12-02 -- Score 9.0/10
Scope: component-diagrams, page-courses (3 keys), zero-knowledge-proofs + smart-contracts incremental. Glossary forms (`அடுக்கு`, `வில்லை`, `ரோலப்`, `வெப்3`, `திறன் ஒப்பந்தம்`) match the tree.
Fixed: injected `(true)`/`(false)` glosses removed from zero-knowledge-proofs L143. Open: `(Jean-Jacques Quisquater)` gloss kept; `போலியானவர்` (faker) acceptable.

## PR #20043 (intl/pending-dev) -- 2026-12-01 -- Score 8.8/10
Scope: `creating-a-wagmi-ui-for-your-contract` (incremental), diffed against dev.

Fixed (critical): double-backtick headings ``` ``Timer`` ``` back to single.

## PR #20037 (intl/pending-dev) -- 2026-12-01 -- Score 8.3/10
Scope: first full `page-courses.json` (1769 keys), scripted ICU/tag/placeholder/script/glossary sweeps over all keys (glossary forms `பணப்பை`, `வில்லை`, `தொகுதி`, `எரிவாயு`, `திறவுகோல்`, `சரிபார்ப்பான்` held), about 300 keys read against English. Fixed: `wrap`/`unwrap` rendered four ways (`ரேப்`/`மடி`/`பொதி`, `அன்ரேப்`/`அவிழ்`/`பிரி`) across the eth lessons, eth exam, smart-contracts and the widget buttons, now `பொதி செய்`/`பொதியப்பட்ட`/`பிரி` (glossary `பொதியப்பட்ட ஈதர்`, known-patterns #124, 32 keys); `ETH up close` course reference now the `eth-title` value; `NFT` key nested `(NFT)` inside the glossary term; `(ERC)` repeated after its own expansion.
Open: `payment` rendered `கட்டணம்` (also fee), `பேமெண்ட்` (27) and `செலுத்துதல்` (51), so fee and payment collide in sending and smart-accounts keys (native call); `(PoW)`/`(PoS)` kept as the glossary form; `ஆப்ஸ்`/`செயலி` and `இணையதளம்`/`வலைத்தளம்` splits; `Sunset Fox` transliterated plus Latin gloss in prose but Latin in the widget; `custodial` as `பாதுகாவலர் (Custodial)`; `Course Mastery` as `பாடநெறி தேர்ச்சி` makes `தேர்ச்சியில் தேர்ச்சி பெறுங்கள்` repeat.

## PR #20029 (intl/pending-dev) -- 2026-11-30 -- Score 8.2/10
Scope: 58 md + 31 JSON (no page-courses; ta still pending); scripted sweeps, 6 diffs. Fixed (critical): English `description:` in prediction-markets (#120); `நெட்வொர்க்குகள்` -> glossary `பிணையங்கள்` (page-wallet-descriptions 3 keys, community/grants:27; the 2 other wallet keys are unchanged dev lines). Open: injected English glosses (`(private time)`, `(compilation framework)`, `(Abstract Syntax Trees - AST)`, `(content identifier - CID)`); `ஒப்பந்தம்` vs glossary `திறன் ஒப்பந்தம்`; `எத்திரியம்`/`எத்தேரியம்`/`எத்தீரியம்` drift; `நாங்கள்` in mock-solidity tutorial.

## PR #19993 (intl/pending-dev, runs 46112784113/46112790344/46118259298) -- 2026-11-28 -- Score 8.5/10
Scope: 17 developer tutorials (incremental updates), changed lines only; read 5 diffs (clear-signing, reverse-engineering-a-contract, secret-state, token-integration-checklist, short-abi) plus scripted sweeps. No JSON.

Fixed (critical): `ஸ்லித்தரின்` -> `Slither-இன்` (token-integration-checklist:73-74).

Open (warnings): `(EOA)`/`(PoW)`/`(PoS)`/`(L2)` added after spelled-out long forms kept under the ta first-mention allowance (short-abi:80, yellow-paper-evm:20, uniswap-v2:757); `எத்திரியம்` (32) vs `எத்தேரியம்` (4) vs `எத்தீரியம்` (foundation, clear-signing:261) in changed lines; `ஒப்பந்தம்` (tree-dominant) vs glossary `திறன் ஒப்பந்தம்`; `ஆப்டிமிசத்தின்` erc20-with-safety-rails:53 unchanged from dev; injected English glosses.

## PR #19983 (intl/pending-dev, run 46014807045) -- 2026-11-27 -- Score 8.4/10
Scope: 15 markdown pages, changed lines only; read 6 diffs (nodes-and-clients, run-a-node, supply, privacy, transactions, nodes-as-a-service name lines) plus scripted sweeps over all 15. No JSON in this PR. U+3002/U+2060/foreign-script/SPDX/untranslated sweeps clean.

Fixed (critical): client names Latin in run-a-node table/notes (`பெசு/எரிகான்/கெத்/நெதர்மைண்ட்/ரெத்`, suffix `Geth-இன்`) and nodes-and-clients table rows, headings `எரிகான் (Erigon)`/`லோட்ஸ்டார் (Lodestar)`, Erigon/Lodestar paragraphs, nodes-as-a-service `பெசு` L225 and `லைட்ஹவுஸ்` L101 (113); privacy: English left in link text and prose (`EIP-8141 (Frame Transactions)` x2, `EIP-7805 (Fork-Choice Enforced Inclusion Lists, ...)`, `EIP-8250 (Keyed Nonces ...)` x2, `EIP-8182 (Private ETH and ERC-20 Transfers)`, `EIP-8182 (Protocol-Level Shielded Pools)`) translated; transactions L~70 `கோ எத்திரியம் (கெத்)` -> Geth; supply `மதிப்பீட்டாளர்` (evaluators) x6 -> glossary `சரிபார்ப்பான்` (same on dev; tree uses glossary form in 90 files vs 15).

Open (warnings): `ஸ்மார்ட் ஒப்பந்தம்` x6 vs glossary/dominant `திறன் ஒப்பந்தம்` (unchanged from dev); `ஜேசன்-ஆர்பிசி` for JSON-RPC is tree-dominant and glossary-sanctioned (left); expansions kept under the ta first-mention allowance (`பதிலீடு செய்ய முடியாத டோக்கன் (NFT)`, `பரவலாக்கப்பட்ட நிதி (DeFi)`, `பயன்பாட்டு நிரலாக்க இடைமுகம் (API)`, `பரவலாக்கப்பட்ட செயலி (dapp)` x2 in frameworks where the second should be bare, MEV in merge, PBS/DAO); other nodes-and-clients lines keep `நிம்பஸ்/ப்ரிஸ்ம்/டெகு/லைட்ஹவுஸ்` on unchanged lines; `Optimistic sync` gloss on an unchanged heading.

## PR #19979 (intl/pending-dev, run 45975411591) -- 2026-11-27 -- Score 8.3/10
Scope: 90 ta files (71 md, 19 JSON), changed lines only; read 12 md diffs and about 150 changed JSON keys (glossary, glossary-tooltip, learn-quizzes, page-roadmap, page-community, page-get-eth, page-layer-2-*, page-resources, page-bug-bounty and others).

**Fixed in this branch (9 criticals):**

- Exchange platform regressed from glossary `பரிமாற்றகம்` to swap `பரிமாற்றம்`: page-get-eth (find-exchange-title, find-exchange-desc, meta-description, p2p-desc), glossary kyc-definition and p2p-trading-definition, contributing/index.md L38 and L104.
- `wrapped-token-definition` token `டோக்கன்` -> glossary `வில்லை` (3 sites; dev had `வில்லை`).
- page-resources `l2safety-description` trade-offs `பரிமாற்றங்களின்` -> `சமரசங்களின்` (known-patterns #21).
- Solidity `// SPDX-License-Identifier: MIT` had been translated to `SPDX-உரிம-அடையாளங்காட்டி` in interact-with-other-contracts-from-solidity (2 code blocks); restored.
- smart-contracts/anatomy: about 25 translated code comments reverted to English in the ERC-721 block; Tamil restored from dev (Solium URL kept as English now has it).
- erc-7540: 3 headings reverted to English (`Introduction`, `ERC-4626 vs ERC-7540`, `ERC-7540 Functions and Features`); Tamil restored, anchors untouched.
- Developer/client names newly transliterated -> Latin: Erigon/Reth/Geth/Besu/Nethermind (archive-nodes L55, node-architecture L15), Lodestar/Geth/Nimbus (light-clients), Reth (rust), Lodestar (javascript L55/L57), Medusa (security-guidelines), OpenZeppelin (tokens/index L42), Chainlink/Tellor (oracles L390/L400).
- adding-layer-2s: `அடுக்கு 2 (L2)` repeats collapsed to the first mention (line 15).

**Open (native call needed):**

- Tree-wide transliterated tool names remain on untouched lines (Chainlink/Erigon/Slither/Echidna/OpenZeppelin); in-file consistency kept.
- `shielded-pool-term`: glossary.json `பாதுகாக்கப்பட்ட குளம்` vs glossary-tooltip.json `பாதுகாக்கப்பட்ட தொகுப்பு`.
- `ஒற்றை ஸ்லாட்` / `ஸ்லாட்` vs glossary `நேரப்பகுதி`; `ஒருமித்த கருத்து` vs `கருத்தொருமிப்பு` drift in roadmap/security; `நாங்கள்`/`நமது` mixed in tutorials.
- Added English parentheticals in anatomy comments (`(inherit)`, `(Mapping)`, `(function modifier)`, `(reverted)`).

## PR #19973 (intl/pending-dev) -- 2026-11-26 -- Score 8.9/10
Scope: component-diagrams (5 new diagrams) and dev-tools descriptions (277 keys). 0 critical. Open: `ZK-rollup` rendered with the letters spelled out (`ஜிகே-ரோலப்`, ZK dropped from 4 values); `disputed` as `விவாதிக்கப்பட்ட` (debated) in the optimistic-rollup labels; `ரோல்அப்`/`ரோலப்` spelling split inside one diagram (both glossary forms).

## PR #19946 (intl/pending-dev) -- 2026-11-26 -- Score 9.0/10
Scope: new `component-account.json` (42 keys) and 19 new `page-start.json` keys.

Fixed: none needed. Open: imperative register splits across sibling buttons (bare `அகற்று`/`வெளியேறு`/`நீக்கு`/`சேமி` vs polite `-வும்`/`-ங்கள்` vs literary `உலாவுக`), as in earlier runs.

## PR #19902 (intl/pending-dev) -- 2026-11-25 -- Score 8.2/10
Scope: 7-8 re-translated pages (pos, portal-network, optimistic-rollups, zk-rollups, verifying, erc-721-vyper, SQL tutorial, glamsterdam), full PR review, sonnet agents.

Fixed: commitment to urutippadu, deploy regressed twice (npayanpadutha), actors as performers, clients as customers, state root, private key, blob, slot, block explorer, trade-off. Open: batch vs block both thoguthi, trustless liveness, enshrined as urudhi, bidi isolates in glamsterdam.

## PR #19815 (intl/pending-dev) -- 2026-11-24 -- Score 8.5/10
Scope: 12 re-translated dev-docs/roadmap pages with interactive diagrams + new `component-diagrams.json` namespace (933 keys), reviewed against English at PR head 86deeb25cd.

Fixed: attestation description, tip, equivocation, slash, checkpoint, deploy (nilainirutthu) in 7 JSON keys, plus placeholder swaps missed by the review agent (peer-das caption, verkle). Open: 25 mev headings reverted to English (needs pipeline re-run), key terminology vicai/thiravukol.

> **PR:** #18353 (stablecoins-2026-redesign, page-stablecoins.json)
> **Date:** 2026-06-05
> **Quality Score:** 9.4/10

## Issues Found (not auto-fixed -- needs native judgment)

| Severity | Key | Issue | Current | Suggested |
|----------|-----|-------|---------|-----------|
| Warning | page-stablecoins-types-intro | "trade-offs" mistranslated as "exchanges/transfers" | பரிமாற்றங்கள் | சமரசங்கள் / சாதக-பாதகங்கள் (pros-and-cons sense) |

Left unfixed: choosing the right Tamil term for "trade-offs" (compromises/downsides) is a native-speaker judgment; பரிமாற்றங்கள் also collides with swap=பரிமாற்றம் used elsewhere on the page.

## Glossary Anchors (ta)

- stablecoin = ஸ்டேபிள்காயின்
- collateral = பிணையம் (NOTE: homograph with network = பிணையம்; context disambiguates)
- crypto = கிரிப்டோ
- swap = பரிமாற்றம்
- lending = கடனளிப்பு
- wallet = பணப்பை
- decentralized = பரவலாக்கப்பட்ட
- smart contract = திறன் ஒப்பந்தம்
- token = வில்லை (glossary notes டோக்கன் common in casual; வில்லை used consistently here)

## Notes

- collateral/network homograph (both பிணையம்) is glossary-endorsed; not an error.
- All hrefs/tickers/markup byte-identical; brands transliterated (ஆவே/Aave) or kept Latin per policy. No critical issues.

---

## PR #18418 (intl/pending-dev) -- 2026-06-16 -- Score 9.6/10

- 21 UI-string JSONs reviewed. 0 critical. No placeholder leak in glossary-tooltip (clean). The prior "trade-offs" polysemy issue does NOT apply here -- page-stablecoins.json is not in this PR; no "trade-offs" strings present.
- Minor warnings only: two valid Ethereum transliterations coexist (எத்திரியம்/எத்தீரியம்). ICU/tags/hrefs/domains all intact.

## PR #18772 (community-stories.json, 2026-07-10) -- 9.5/10
- WARN (unresolved term question): "smart contract" rendered ஸ்மார்ட் ஒப்பந்தங்கள் (3 keys, internally consistent) vs this file's prior documented anchor திறன் ஒப்பந்தம் (PR #18353). ETHGlossary carries NO ta entry for smart contract -- needs an ETHGlossary decision before either form is enforced.
- transfer/exchange/transaction (பரிமாற்றம்/பரிவர்த்தனை) disambiguation held up across all remittance stories -- the PR #18353 trade-offs polysemy risk did not recur.

## PR #18935 (intl/pending-content-translation-program-winddown-ctas) -- 2026-07-28 -- Score 8.1/10
- **2 criticals, hand-fixed:** `contributing/translation-program/index.md` lines 7 and 25 kept present tense (`முயற்சியாகும்`/`மாற்றுகிறது`, `கொண்டுள்ளது`) after English moved to past, so the page opened describing the Translation Program as ongoing two paragraphs above the notice it is closing. Fixed to `முயற்சியாக இருந்தது`/`மாற்றியது` and `கொண்டிருந்தது`. See known-patterns #33 -- Tamil needs explicit past marking; it will not fall out of a tense-only English edit.
- **Collateral regressions from the full-file retranslation** (left unfixed, need native judgment): `முக்கிய பகுதியாக` -> `திறவுகோல் பகுதியாக` ("keyhole part") at line 39; idiomatic `ஆங்கிலம் பேசாதவர்கள்` -> calque `ஆங்கிலம் அல்லாத பேச்சாளர்கள்`; sentence-final periods dropped at lines 69 and 71. All three were *correct* on dev before this run.
- **Terminology:** "onboarding" rendered as the stilted calque `பயனர் இணைவு` on the program page, contributing page and page-collectibles, while `get-involved` uses the cleaner `இணைத்துக்கொள்வதில்லை` in the same PR. Prefer the latter.

## PR #18942 (intl/pending-dev) -- 2026-08-05 -- Score 8.9/10
Scope: accounts `CREATE2` + `page-app-descriptions`/`page-apps`/`page-developers-tools-descriptions`/`page-values`.

**Fixed in this branch:**

- #43 blank line before `{#validators-keys}` restored
- #44 `Arbitrum One` de-hybridised in `app-session-description`

**Open (native call needed):**

- #48 "exposure" -> `ஆபத்து` (danger), a **regression** from the pre-PR `அம்பலப்படுத்துதலாக`.
- zero-knowledge spelled two ways inside this one PR: `பூஜ்ஜிய-அறிவு` (freedom-tool) vs `பூஜ்ய-அறிவு` (semaphore, zkpdf + 4 pre-existing). Normalize to `பூஜ்ய-அறிவு`.
- "payments" split `கட்டணம்` (fee/charge, file-dominant) vs `கொடுப்பனவுகள்`; "onion" transliterated in session but Latin in 3xpl.
- "deploy" -> `பயன்படுத்து` ("use") in the accounts markdown — matches the file's pre-existing convention (L7/18/23), so any fix must be file-wide, not line-local. Better: `நிறுவ`/`களமிறக்க`.
- Nested parenthetical for the salt gloss: `("சால்ட்" (salt))`. `கையாளுவிகள்` for "handlers" should be `கையாளிகள்`.

**Notes:**

- `அச்சிட்டு` for mint matches this file's 7 pre-existing mint strings — internally consistent, so not flagged despite reading closer to "stamp/print".
- `key` did **not** regress to `திறவுகோல்` this run (the #18935 failure), and "salt" was resolved as the cryptographic term with an English gloss rather than culinary `உப்பு`.

## PR #19015 (intl/pending-dev) -- 2026-08-10 -- Score 7.4/10 (pre-fix)

- Scope: 11-12 files (8-9 markdown + common / learn-quizzes / page-what-is-ethereum JSON). Fleet avg 8.4.
- Cross-script contamination fixed: a Bengali word `বিপুল` inside Tamil prose in `zero-knowledge-proofs` -> `பெரும்`. Open: `shared key` -> `விசை` where the glossary bare entry is `திறவுகோல்` (3 sites); `trade-offs` -> the swap sense `பரிமாற்றம்` (2 sites); `Twitter` left Latin against the glossary; `exposure` flattened to "obtain".
- Fleet-wide items fixed in this branch for every locale: the `<p></p>` MDX build-breaker (8 locales), the `.pdf` autolink corruption (#50), the deleted `{#will-my-smart-contracts-change}` FAQ section (#32), the missing `<QuizWidget>` component (#49), and the two stale glamsterdam prose clauses (#51 -- `Q4 2026` and the stakers/liquidity sentence).

## PR #19076 (intl/find-wallet-translations) -- 2026-08-14 -- Score 8.1/10

Scope: `page-wallets-find-wallet.json` only -- 47 added keys (persona hero copy + a new `page-find-wallet-fee-*` disclosure cluster), 1 changed (`persona-legend` filter -> browse), 5 removed. Fleet avg 9.35.

**Fixed in this branch:**

- `fee-qualifier-stablecoins` -> `ஸ்டேபிள்காயின்களுக்கு` and `-stablecoins-lower-l2` -> `ஸ்டேபிள்காயின்கள்` (critical: ETHGlossary ta is `ஸ்டேபிள்காயின்`, and the ta tree carries 155 occurrences of it vs 7 of the descriptive `நிலையான நாணய-` form used here, with no gloss).

**Open (native call needed):**

- `fee-label-shield-unshield` -> `பாதுகாக்கும்/பாதுகாப்பை நீக்கும் கட்டணம்` collides with this page's own `security` = `பாதுகாப்பு` and `crops-secure` = `பாதுகாப்பானவை`, so the row reads "protection fee / protection-removal fee". **Deliberately NOT fixed** -- see notes.
- Three imperative registers across sibling controls: `காட்டு` (bare familiar), `காண்க`/`உலாவுக` (literary), `தேடுங்கள்`/`பெறுங்கள்` (polite). The file's pre-existing buttons use bare stems.
- `fee-free-tier-plans` -> `இலவச அடுக்கு` for "free tier" collides with glossary-mandated `அடுக்கு 2` for layer 2. Change the tier word, never the layer one.
- `fee-qualifier-lower-with-premium` leaves Latin `Premium` -- the only Latin word in its bloc's new keys; house policy says transliterate, but no glossary entry exists.

**Notes:**

- **The shield/unshield finding was downgraded from critical to warning on evidence (#55).** The ta tree renders "shielded" as `பாதுகாக்கப்பட்ட` in 29 places -- including its own translation of `next-great-wallet-private/index.md`, the Railgun privacy article -- and `ஷீல்ட்` has ZERO precedent. Coining a transliteration against 29 established occurrences would be an unfounded fix. The real fix is a glossary entry (#57).
- Glossary-mandated native forms are all honored and must NOT be "fixed": wallet = பணப்பை, token = வில்லை, node = கணு, network = பிணையம், staking = பங்குவைத்தல்.
- `node` split: the new key uses glossary `கணு`; pre-existing `rpc-importing-desc` uses `முனை`. The drift is on the OLD line.

## PR #19115 -- staking redesign (6 MD + 1 JSON), 2026-08-19

**Score: 7.2/10** (fleet avg 7.8 -- lowest recorded in this series; the gap is structural, not linguistic)

Custody inversion cluster in page-staking-cex-*: "custodial"/"has custody of" collapsed into `பாதுகாப்பு` (safekeeping), turning the exchange RISK column into a safety claim. Garbled brand `மெகாகூல்பூல்` for megapool. `குளம்` (water pond) for staking pool. JWT auth token given the crypto-token glossary word `வில்லை`. trade-offs handled correctly, but the INVERSE error appeared: `சமரசம்` used for security "compromised".

Fleet-wide defects also present in this locale (see known-patterns #60-64): heading-anchor rotation in `run-a-node`, reverted `<Card title>` attributes, untranslated image alt text, and the `</ExpandableCard>` -> `</ButtonLink>` MDX breaker. All repaired in this PR.

## PR #19034 (intl/pending-dev) -- 2026-08-20 -- Score 7.6/10
Scope: new `page-open-source.json` (228 keys) + retranslated `community/research/index.md`, plus 3 single-key JSON changes. Fleet avg 8.67, median 8.80.
**Fixed in this branch:**
- AI prompt-card fill-in blanks (`[app]`, `[my device]`, `[my system]`, `[this]`, `[this error]`, `[App]`) translated -- they were shipped as verbatim English.
- `Robust Incentives Group` restored to English at 5 sites -- the name had been semantically translated with no English retained, making the EF team unsearchable.

- `சேணம்` (**saddle**) for "test harness" at 2 sites -> `கட்டமைப்பு` (2 prior tree uses).
- `லட்டு` (the **laddu sweet**) for "lattice-based" -> `லேட்டிஸ்` (2 prior uses in post-quantum files).
- `அந்நியச் செலாவணி` (**foreign exchange**) for "highest-leverage".
- `பழமையான` (**ancient**) for "cryptographic primitives".
- `காப்பகப் பாலங்கள்` (**archive** bridges) for "custodial bridges" -- turned a custody risk into an archive claim.
- `பரிமாற்றங்கள்` (transfers) for "tradeoffs" -> `சமரசங்கள்` (3rd recurrence for ta; tree 118 occurrences).

**Open (native call needed):**

- `வெளிப்புறங்கள்` (exteriors) for economic "externalities".
- `தணிக்கை` carries both "censorship" and "audit" in one file.
- Lowest score in the fleet (7.6) -- but every critical had a tree-backed correct form available, so all six were mechanically fixable.

## PR #19142 (intl/pending-devcon-banner) -- 2026-08-21 -- Score 9.6/10
Scope: new `component-devcon-banner.json` (6 keys). Fleet avg 9.9.

**Fixed in this branch:**

- `Devcon` -> `டெவ்கான்` in `title` and `subtitle`. Derived form (Gemini 3.1 Pro), consistent with 6.1's rule that ta transliterates brands and proper nouns while calquing concepts. `logo-alt` stays Latin.

**Open (native call needed):**

- Register splits inside one 6-key file: `headline` and `subtitle` use the bare imperative `உரிமைக்கோர்`, while `title` (`ஒன்றுகூடுங்கள்`) and `cta-get-tickets` (`பெறுங்கள்`) use the polite `-ungal` form. Tamil UI convention is polite throughout; `உரிமைக்கோருங்கள்` aligns it. Left for native review -- auto-fix cannot reliably pick a register.

**Notes:**

- `உரிமைக்கோர்` is the correct stem of the ETHGlossary `claim` term (`உரிமைக்கோரல்`) -- the finding is register, not terminology.


## PR #19326 (intl/pending-dev) -- 2026-09-28 -- Score 7.2/10

Scope: `developers/docs/accounts/index.md`, `smart-contracts/languages/index.md`, `smart-contracts/testing/index.md`, `src/intl/ta/page-apps.json`. 10 critical, 20 warnings. Brand 9/10 | Technical 7/10 | Semantic 7/10 | Consistency 6/10 | Tone 7/10. Fleet average 8.1 across 24 locales.

**Fleet-wide patterns (see known-patterns #79/#80):**

- Translated Geth/`clef` console output: ta affected on the full block; restored byte-exact from the English source. 17 of 24 locales hit.
- Whitehat parenthetical at `testing/index.md:245`: not affected.
- Bare-acronym over-expansion in `page-apps.json`: collapsed to the ETHGlossary short form.
- Trailing newline stripped at EOF by this run's writer; restored. Cosmetic only, no gate was checking it.

**Fixed in this branch (ta-specific):**

- "clients" rendered `வாடிக்கையாளர்கள்` (= *customers*) -> `கிளையன்ட்கள்`
- `deploy` -> glossary `நிலைநிறுத்து`, 6 sites. One is line 23, outside the PR diff, taken deliberately so the file ships one convention (open since PR #18942). The 6 remaining `பயன்படுத்த*` sites were each checked against English and are genuine "use"; note L98 shares the exact surface form with the L110 deploy site

**Notes:**

- `page-apps.json` turned the `DAO` category chip from 3 into 44 characters, where it renders as a breadcrumb, hero title and card title beside one-word siblings.
- "framework" and "compiler" were each retranslated in opposite directions across two files in this one PR: needs a locale-wide sweep, not point edits.



## PR #19357 (intl/pending-dev, full sweep) -- 2026-09-30 -- Score 8.0/10

Scope: full sweep, ~191-198 files. Sampled for idiom: largest prose diffs; glossary triage over scripted candidates restricted to changed lines.

**Fixed in this branch:**

- `page-find-wallet-private-transactions-desc` restored from the pre-rename `page-find-wallet-privacy-desc` value (shipped in English fleet-wide, known-patterns #81).
- privacy-online `vpn-tor-description-2` trade-offs `பரிமாற்றங்களுடன்` -> `சமரசங்களுடன்` (4th recurrence).
- `zk-rollups:17` deploy `பயன்படுத்தப்பட்ட` -> `நிலைநிறுத்தப்பட்ட`.

**Open (warnings):**

- glamsterdam:31 Latin `devnets` vs glossary `மேம்பாட்டாளர் வலையமைப்பு` (not auto-fixed, inflection).
- zk-rollups `பூஜ்ஜிய`/`பூஜ்ய` and `எத்தேரியம்`/`எத்திரியம்` drift in one file; open-access stablecoin alias.

## PR #19474 (intl/pending-dev, /organizations namespaces) -- 2026-10-14 -- Score 7.8/10

Scope: full PR diff, ~27 files (8 new page-organizations*.json, common.json, small MD href/EIP updates). Label/meta acronym trim applied fleet-wide (known-patterns #86).

**Fixed in this branch:**

- Transliterated loanwords -> glossary native forms: wallet `வாலெட்` -> `பணப்பை` x4, smart contract -> `திறன் ஒப்பந்தம்` x3, cryptography -> `குறியாக்கவியல்` x2, node -> `கணு`, smart account -> `திறன் கணக்கு`, token -> `வில்லை` x2, devnet -> `மேம்பாட்டாளர் வலையமைப்பு`.
- `small-business` refund agency inverted x2 (`திரும்பப் பெற` receive -> `திருப்பி அளிக்க` issue).

**Open (warnings):**

- glamsterdam parallelization regressed to `இணைப்படுத்தல்`; `பயன்பாட்டு வழக்குகள்` reads as lawsuits; privacy pools `குளங்கள்`.

## PR #19486 (intl/pending-dev, networks quarantine release) -- 2026-10-15 -- Score 9.4/10

- Fixed: "exchanges" `பரிமாற்றங்களும்` (acts of exchange) -> dev `பரிமாற்றகங்களும்`.
- Open: glossary `testnet faucet` (`சோதனைவலை குழாய்`) vs `faucet` (`பாசெட்`) conflict, upstream.

## PR #19556 (intl/pending-dev, run 39679413921) -- 2026-10-21 -- Score 7.6/10

Scope: 25 files (smart-contracts/security + app-plasma retranslations, prediction-markets, scam-token-tricks, new `page-wallet-descriptions` / `component-catalog-item`, founders/stories JSON).

**Fixed in this branch:**

- `page-founders-tag-{accelerator,events,mentorship}` restored from dev (#81)
- prediction-markets:35 odds = contradictions (`சந்தை உந்துதல் முரண்பாடுகள்` -> `சந்தையால் இயக்கப்படும் வாய்ப்புகள்`)

**Open (native call needed):**

- developers/docs/smart-contracts/security/index.md:375: "Deploy TimeLock" became "Use TimeLock". This is a regression and breaks ETHGlossary deploy=நிலைநிறுத்து (translate entry) (`1. TimeLock ஐப் பயன்படுத்தவும்` -> `1. TimeLock ஐ நிலைநிறுத்தவும்`)
- developers/docs/smart-contracts/security/index.md:376: Same regression: "Deploy" became "use" (`Attack ஐப் பயன்படுத்தவும்` -> `Attack ஐ நிலைநிறுத்தவும்`)
- common.json:149: Breaks ETHGlossary fork=கவை (the ta tree has about 400 uses of கவை and 8 of ஃபோர்க்) (`ஃபோர்க்குகளின் வரலாறு` -> `கவைகளின் வரலாறு`)
- page-wallet-descriptions.json:5, 8, 9, 10, 11, 13, 14, 27, 40, 45, 47: Breaks ETHGlossary network=பிணையம். All 13 occurrences in this new file use the transliteration (the src/intl/ta tree has 728 uses of பிணைய)
- page-wallet-descriptions.json:33, 35, 42: Breaks ETHGlossary blockchain=தொகுதிச்சங்கிலி
- 20 warnings in the PR review (see the PR #19556 review body).

**Summary:** ETHGlossary filter output: /tmp/claude-1000/-home-wackerow-dev-EF-ethereum-org-website/c16f81d0-e87a-403c-bec0-2dc1cfd4fcf3/scratchpad/gl-ta/ (aggregated terms in /tmp/claude-1000/-home-wackerow-dev-EF-ethereum-org-website/c16f81d0-e87a-403c-bec0-2dc1cfd4fcf3/scratchpad/gl-ta-terms.tsv)

## PR #19568 (intl/pending-dev) -- 2026-10-22 -- Score 8.8/10
Scope: 6 repaired developer tutorials (hello-world, mint/view/write NFT series, sending-transactions, using-websockets), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- Duplicated `json` response block in how-to-write-and-deploy-an-nft removed (known-patterns #93)
- Code-fence drift restored from English: `sh` tags, `npm install dotenv` (known-patterns #92)
- `இலசவமாக` typo changed to `இலவசமாக` (websockets:244)

**Notes:**

- Warnings: constructor term drift; எமது/நமது mixed; "call out" mistranslated (write-deploy:374).

## PR #19803 (intl/pending-dev) -- 2026-11-16 -- Score 9.0/10
Scope: 2 repaired developer tutorials (develop-and-test-dapps-with-a-multi-client-local-eth-testnet, how-to-use-echidna-to-test-smart-contracts), changed lines only. creating-a-wagmi-ui-for-your-contract was quarantined at the gate in all 24 locales (known-patterns #97). Scores are for the PR's initial state.

**Fixed in this branch:**

- echidna:145 deploy rendered `பயன்படுத்தப்படுகிறது` (used) -> glossary `நிலைநிறுத்தப்படுகிறது` (recurring ta pattern)
- multi-client:75/130 private/validator keys `திறப்புகள்` -> locale-standard `திறவுகோல்கள்`
- echidna:506 inclusive/exclusive we mix `நாம் எங்கள்` -> `நாம் நமது`

**Open / notes:**

- echidna:64 invariants as `மாறிலிகள்` (constants), same word used for constants on L46 -- native call
- multi-client: `கட்டமைப்பு` used for both framework and struct -- native call

## PR #19901 (intl/pending-dev) -- 2026-11-25 -- Score 8.2/10
Scope: gas page, translation-program page, page-developers-index.json (3 files), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- Gas page inline code spans restored to English (known-patterns #101 recurrence)
- Glossary: `வாலெட்டுகள்` -> `பணப்பைகள்` (translation-program:9); genitive `ETH-இன்` restored at gas:50.

**Open / notes:**

- `உறுதிப்பாடு` for "no obligation"; literary `செய்க` CTA among polite imperatives.
- `page-developers-index.json` lost its final newline vs dev (matches en; cosmetic)
