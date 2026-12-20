# Czech (cs) Translation Review Findings

## PR #20149 (intl/pending-dev, run 48535798672) -- 2026-12-10 -- Score 8.5/10
Scope: four new `page-security*` namespaces (all values read), incremental JSON, `scams`, `misconceptions`, `roadmap/security`, `quantum-resistance`. verify-structure, MDX compile, ICU/tag parity, stray-character sweeps clean.

**Fixed:** `fráze pro obnovení` to `obnovovací fráze` (5 values, dev and the ethereum namespace use `obnovovací`); `dvoufaktorového` and `dvoufázové` split settled on dev's `dvoufázové` (hub, `scams` pathway); `zkopíruujete` typo (2 values); `deposit note` left English in `page-apps` to `depozitní poznámku`; `síť část z nich zničí` to `část jejich ETH`; drifted unchanged lines restored (`roadmap/security` ExpandableCard title, `quantum-resistance` table row `I*`, `scams` 3 paragraphs, `misconceptions` frontmatter quotes, `bridge-tokens` `(l2)`) (#153, #155).

**Open (warnings):** `dvoufázové` vs `dvoufaktorové` is split site-wide on dev (14+ vs 6 uses); `(drainers)`, `(permit)`, `(giveaways)`, `(passkeys)` glosses on headings; `Rámcové transakce` for Frame Transactions.

## PR #20091 (intl/pending-dev, run 47443355100) -- 2026-12-04 -- Score 8.5/10
Scope: `glossary-tooltip.json` (122 new terms and definitions, 244 values) and `component-account.json` (4 new keys), changed values only. verify-structure, ICU/tag parity, number parity against English, U+3002/U+2060, script and Mainland/Taiwan-term sweeps, ETHGlossary and `glossary.json` term comparison. `component-account.json` clean everywhere.

**Fixed in this branch:**

- `Go Ethereum (Geth)` -> `Geth`; `Decentralizovaná věda (DeSci)` -> `DeSci` (glossary.json form); Dropped `(PoS)`/`(PoW)`/`(L1)`/`(L2)`/`(LST)` appended where English spells the term out (#142).

**Open (warnings):**

- `(proposed)`-style English glosses in `block-status`/`validator-lifecycle`; several terms differ from glossary.json (#143).

## PR #20029 (intl/pending-dev) -- 2026-11-30 -- Score 9.0/10
Scope: 54 md (294 alt-only or incremental) + 36 JSON incl. first `page-courses.json`; scripted sweeps (structure, MDX compile, ICU, stray chars, glossary regress vs dev, URL parity) over all files.

**Fixed (3 critical groups):** `prediction-markets` frontmatter `description` was the English string verbatim; `merkle-proofs-for-offline-data-integrity` had 7 headings regressed to English (dev had them translated: `Úvod`, `Jak to funguje?`, `Implementace`, `Vytvoření Merkleho kořene`, `Onchain kód`, `Merkleovy důkazy a rollupy se k sobě nehodí`, `Závěr`).

**Open:** `events/organizing` lacks the `{#resources}` heading (also missing on dev). `zero-knowledge` (`s nulovým vědomím`) is not used in courses (`s nulovou znalostí` forms instead; glossary has both). `gasless-token` fence errors are an English-side verifier quirk, unchanged.

## PR #19993 (intl/pending-dev, runs 46112784113 / 46112790344 / 46118259298) -- 2026-11-28 -- Score 9.0/10
Scope: 17 tutorials, changed lines; sweeps over all 17 plus a prose read of uniswap-v2 and short-abi. 0 critical; no glossary-note leaks, abbreviation expansions or translated code found. Open: none notable.

## PR #19983 (intl/pending-dev, run 46014807045) -- 2026-11-27 -- Score 8.9/10
Scope: 15 markdown files (nodes-and-clients + subpages, frameworks, data structures, transactions, glossary, roadmap, supply), changed lines; 7 diffs read in full, sweeps over all 15.

**Fixed in this branch (15 critical, #112):** `(API)` in patricia-merkle-trie (JSON-RPC API), `(NFT)` long form x6 (nodes-as-a-service x3, frameworks Crossmint, supply), `(DID)` in nodes-as-a-service, GoldRush `rozhrani ... (API)` and `(DeFi)` (frameworks, supply), `(DAO)` long form in statelessness, `vrstve 1 (L1)` in statelessness (English `L1` bare), `(dapp)` long forms in nodes-and-clients and the Tenderly UX line.

**Open:** `(PBS)` appended to the proposer-builder separation long form in statelessness (3 sites; English has no `(PBS)`); `plyn` vs `gas` mixed in transactions; `Verkle stromy` vs `Verkleuv strom` between roadmap pages; `operacnich kodu (opcodes)` in patricia-merkle-trie.

**Notes:** sweeps clean for U+3002, U+2060, foreign scripts, SPDX and directive comments, untranslated English sentences.

## PR #19979 (intl/pending-dev) -- 2026-11-27 -- Score 8.9/10
Scope: 91 cs files (71 markdown, 20 JSON incl. 277 rewritten dev-tools descriptions), changed lines only; 16 markdown diffs read, 60+ JSON keys sampled. No U+3002/U+2060/foreign-script hits in the PR files.

Fixed (12 criticals): `Můstky` -> `Mosty` (adding-layer-2s:45, bridge term regression); `důkazy s nulovým vědomím` -> `nulovou znalostí` (page-learn `glossary-card-description`, `more-on-ethereum-protocol-zero-knowledge-proofs`); `plynu`/`plyn` -> `gasu`/`gas` on changed lines (page-roadmap `page-roadmap-fusaka-gas-item-2`, page-what-is-the-ethereum-network `layer-2s-section-description-1`); added long forms on bare English abbreviations: Slither API (secure-development-workflow:39), DeFi x3 (dev-tools `tool-pendle-ai`, `tool-updraft`, `tool-web3-ethereum-defi`), GUI (`tool-stereum`), NFT (`tool-railgun-wallet-sdk`); `web3.py` casing; typo `reprodukovovat` (a-developers-guide-to-ethereum-part-one:28).

Open (warnings): glossary.json `byzantium-fork-definition` lost a comma/`a` ("EIP-649 Metropolis odložení"); `technologiemi útočiště` for "sanctuary technologies" (contributing:28; dev had `bezpečnými`); dev bridges link texts now English (dev had Czech titles); `rollup` undeclined in page-resources l2beat description; `nacenit` (tool-1inch-ai); `odkaz supervětšiny` vs prior `spojení`; `glosář` (contributing) vs `slovníček` (page-learn).

## PR #19962 (intl/pending-dev) -- 2026-11-26 -- Score 9.0/10
Scope: `component-diagrams.json`, 257 changed keys (Merkle proof, optimistic rollup, base fee, Gasper finality, ZK-rollup diagrams), changed lines only.

Fixed: 19 values with `(l1)`/`(l2)` uppercased. Open: `okno`/`období pro zpochybnění` and `odkaz`/`spojení supervětšiny` vary for window/link.

## PR #19902 (intl/pending-dev) -- 2026-11-25 -- Score 9.4/10
Scope: 7-8 re-translated pages (pos, portal-network, optimistic-rollups, zk-rollups, verifying, erc-721-vyper, SQL tutorial, glamsterdam), full PR review, sonnet agents.

Fixed: výběr forku to volba forku (pos heading + 2 body sites). Open: limit plynu vs gas (queue 13), validátor animacy, acronym expansion in link text, o lžící straně.

## PR #19815 (intl/pending-dev) -- 2026-11-24 -- Score 8.8/10
Scope: 12 re-translated dev-docs/roadmap pages with interactive diagrams + new `component-diagrams.json` namespace (933 keys), reviewed against English at PR head 86deeb25cd.

Fixed: verkle inline code, glossary (fork choice, kontrakt, prioritni poplatek, ekvivokace, vystup, hledac, stvrzenka replacing ucenka). Open: gas/plyn policy, validator client word order, head block.

> **PR:** #18344 (latest/ builder blog, 3 posts)
> **Date:** 2026-06-03
> **Quality Score:** 8.8/10

## Issues Fixed

| Fix | Count | File | Details |
|-----|-------|------|---------|
| `gas` -> `gasu` | 4 | building-on-ethereum-in-2026 | Rendered literal Czech "plynu" at L34/44/66/70; ETHGlossary note: Czech community uses loanword "gas", not "plyn". Same file already used "gasu" 14x. |
| smart-contract term | 1 | (zh-tw, see zh-tw.md) | n/a |

## False Positives (NOT fixed -- verified correct)

- **zero-knowledge**: agent flagged "s nulovou znalostí" as deviating from bare `zero-knowledge => s nulovým vědomím`. But ETHGlossary has a separate `zero-knowledge proof => důkaz s nulovou znalostí` entry. Translator correctly used the bare form for "zero-knowledge tooling/language" (L3, L65) and the proof form for "zero-knowledge proof" (title, L17, L41, L77, L89). Correct throughout. See known-patterns.md #20.

## Glossary Anchors (cs)

- gas = gas (NOT plyn) -- loanword, community standard
- zero-knowledge = s nulovým vědomím; zero-knowledge proof = důkaz s nulovou znalostí
- mainnet = Mainnet; Ethereum Mainnet = often abbreviated Mainnet
- layer 1 = vrstva 1 (l1) -- lowercase l1 per glossary

## Notes

- Tone/register consistent, natural professional Czech. No MDX/href/inversion/contamination issues.
- One cosmetic consensus-term variation (konsensuální klient vs vrstva konsensu) -- warning only.

---

## PR #18418 (intl/pending-dev) -- 2026-06-16 -- Score 9.5/10

- 21 UI-string JSONs reviewed. 1 critical fixed: `glossary-tooltip.json` `ommer-definition` leaked `<HTML-PLACEHOLDER-HTMLTAG-7ff424>` -> restored to `<a href="/glossary/#pow">` (pattern 22).
- gas=gas loanword honored (not "plyn"); zero-knowledge compound-form correct. No semantic inversions, hrefs/tickers intact.

## PR #18925 (privacy roadmap + 2 video transcripts) -- 2026-07-27 -- 9.2/10

**Fixed (critical):** the inverse of this file's #18344 false positive. Here the noun phrase genuinely used the bare entry: `důkazů s nulovým vědomím` at lines 16/82/94/106/120/132 -> `s nulovou znalostí` (compound entry). The link text on 132 pointed at `/zero-knowledge-proofs/` whose own cs title uses the compound form, so the visible text disagreed with its target.

Adjectival uses correctly left on the bare entry: L88 `důkaz skutečně s nulovým vědomím`, L90 `spíše stručná než s nulovým vědomím` + `na skutečné nulové vědomí`, L104 `ověřování pasů`, L122 `hlasování`. The #18344 note stands — check which sense before touching either form.

## PR #18942 (intl/pending-dev) -- 2026-08-05 -- Score 9.2/10
Scope: accounts `CREATE2` + `page-app-descriptions`/`page-apps`/`page-developers-tools-descriptions`/`page-values`.

**Fixed in this branch:**

- #43 blank line before `{#validators-keys}` restored

**Open (native call needed):**

- #46 `ciphernodes` -> `šifrovacích uzlů`.
- `šifrovaná spouštěcí prostředí` reads "launch environments"; execution = `prostředí pro vykonávání`. Mitigated by the retained English + `E3s`.
- `uzavřené aukce` reads "closed/restricted auctions" rather than sealed-bid (`aukce s uzavřenými nabídkami`).

**Notes:**

- The new `důkazech s nulovou znalostí` is the **glossary-correct** form. Three pre-existing out-of-scope strings in the same file still use `s nulovým vědomím` for the proof sense — the old ones are the drift. Do not "fix" the new string.
- `smlouva` in `app-zkpdf-description` is correct (legal paper document per the glossary note), not a `kontrakt` deviation. `razíte` for game-mint matches 5 existing uses.

## PR #19015 (intl/pending-dev) -- 2026-08-10 -- Score 7.4/10 (pre-fix)

- Scope: 11-12 files (8-9 markdown + common / learn-quizzes / page-what-is-ethereum JSON). Fleet avg 8.4.
- **`gas` rendered as the literal `plyn` in 42 sites across 5 files**, while cs `common.json` had `gas` right -- ETHGlossary's own cs note mandates the loanword. All fixed; unrelated Czech words (`plynulejší`, `plynout`) and the literal natural-gas flaring line in energy-consumption correctly untouched. Dropped `[aktualizace London](/ethereum-forks/#london)` restored; `cílovové` typo fixed.
- Fleet-wide items fixed in this branch for every locale: the `<p></p>` MDX build-breaker (8 locales), the `.pdf` autolink corruption (#50), the deleted `{#will-my-smart-contracts-change}` FAQ section (#32), the missing `<QuizWidget>` component (#49), and the two stale glamsterdam prose clauses (#51 -- `Q4 2026` and the stakers/liquidity sentence).

## PR #19076 (intl/find-wallet-translations) -- 2026-08-14 -- Score 9.7/10

Scope: `page-wallets-find-wallet.json` only -- 47 added keys (persona hero copy + a new `page-find-wallet-fee-*` disclosure cluster), 1 changed (`persona-legend` filter -> browse), 5 removed. Fleet avg 9.35.

**Fixed in this branch:** none -- no critical issues.

**Open (native call needed):**

- `fee-value-variable` -> `proměnlivé` (neuter) composes as `Poplatek za swap: proměnlivé`; `text: "variable"` only ever attaches to masculine `Poplatek` types in `wallet-data.ts`, so `proměnlivý`. Siblings `nezveřejněno`/`stanoveno poskytovatelem` are fine (impersonal neuter participles are idiomatic).
- `crops-*` adjectives are neuter/plural (`Odolné`/`Soukromé`/`Bezpečné`) but render as row labels for feminine `peněženka`; feminine or noun forms would read better.
- `new-to-crypto-hero-description` -> `udržují věci jednoduché` is a word-for-word "keep things simple".

**Notes:**

- Plural branches verified correct in wording and case: `Podporuje` + one `1 síť` / few `2 sítě` / other `5 sítí`, and `1 jazyk` / `2 jazyky` / `5 jazyků`.
- `L2` (vs the file's older `Vrstva 2`) matches the English source's own abbreviation, 31 sites in `src/intl/cs`. Not a defect.

## PR #19115 -- staking redesign (6 MD + 1 JSON), 2026-08-19

**Score: 8.0/10** (fleet avg 7.8 -- lowest recorded in this series; the gap is structural, not linguistic)

`gas`->`plyn` did NOT recur (all 12 sites use the loanword). Main issue: dvt conflated `staking pool` with `pooled staking` as `skupiny pro společný staking` at 10 sites, colliding with `skupina` used for actual groups in the same file. Compounding rendered 4 ways across the set.

Fleet-wide defects also present in this locale (see known-patterns #60-64): heading-anchor rotation in `run-a-node`, reverted `<Card title>` attributes, untranslated image alt text, and the `</ExpandableCard>` -> `</ButtonLink>` MDX breaker. All repaired in this PR.

## PR #19034 (intl/pending-dev) -- 2026-08-20 -- Score 8.8/10
Scope: new `page-open-source.json` (228 keys) + retranslated `community/research/index.md`, plus 3 single-key JSON changes. Fleet avg 8.67, median 8.80.
**Fixed in this branch:**
- AI prompt-card fill-in blanks (`[app]`, `[my device]`, `[my system]`, `[this]`, `[this error]`, `[App]`) translated -- they were shipped as verbatim English.

- `page-open-source-comparison-source-available-examples` shipped as verbatim untranslated English -- swept all 24, cs was the only locale affected.

**Open (native call needed):**

- `konsenzu`/`konsensus` stem mix introduced by this PR, incl. a direct hit on the `consensus layer => vrstva konsensu` glossary compound.
- Validator animacy flipped to inanimate in human-operator contexts.
- `Robust Incentives Group` translated against 7 English occurrences elsewhere in the cs tree.

## PR #19326 (intl/pending-dev) -- 2026-09-28 -- Score 8.2/10

Scope: `developers/docs/accounts/index.md`, `smart-contracts/languages/index.md`, `smart-contracts/testing/index.md`, `src/intl/cs/page-apps.json`. 2 critical, 9 warnings. Brand 10/10 | Technical 7/10 | Semantic 7/10 | Consistency 8/10 | Tone 9/10. Fleet average 8.1 across 24 locales.

**Fleet-wide patterns (see known-patterns #79/#80):**

- Translated Geth/`clef` console output: cs affected on the full block; restored byte-exact from the English source. 17 of 24 locales hit.
- Whitehat parenthetical at `testing/index.md:245`: not affected.
- Bare-acronym over-expansion in `page-apps.json`: collapsed to the ETHGlossary short form.
- Trailing newline stripped at EOF by this run's writer; restored. Cosmetic only, no gate was checking it.

**Fixed in this branch (cs-specific):**

- `-defi-description`: `obchodovat` needs `s`+instrumental and cannot share the accusative object, and `úročit svá krypto aktiva` inverted the interest agent -> restored the glossary-aligned verbal-noun phrasing

**Notes:**

- Acronym over-expansion pushed `page-apps-meta-description` from 145 to 257 chars while leaving `DeFi`/`DAO` bare elsewhere in the same file.



## PR #19357 (intl/pending-dev, full sweep) -- 2026-09-30 -- Score 8.6/10

Scope: full sweep, ~191-198 files. Sampled for idiom: largest prose diffs; glossary triage over scripted candidates restricted to changed lines.

**Fixed in this branch:**

- `page-find-wallet-private-transactions-desc` restored from the pre-rename `page-find-wallet-privacy-desc` value (shipped in English fleet-wide, known-patterns #81).
- `roadmap/privacy:120` `nulovým vědomím` -> `nulovou znalostí` (regression of the #18925 fix).
- `roadmap/glamsterdam:42` `limitu plynu` -> `limitu gasu` (gas = gas standing rule).

**Open (warnings):**

- `plyn` persists on unchanged lines (fusaka 140/142, page-roadmap 104, zk-rollups 183) -- whole-file cleanup owed.
- shielded pool split `stíněné`/`chráněný fond`; `updatu` vs `upgrade`; `Odsloužená doba` prison-sense calque.

## PR #19474 (intl/pending-dev, /organizations namespaces) -- 2026-10-14 -- Score 8.8/10

Scope: full PR diff, ~27 files (8 new page-organizations*.json, common.json, small MD href/EIP updates). Label/meta acronym trim applied fleet-wide (known-patterns #86).

**Fixed in this branch:**

- `roadmap/glamsterdam:42` `limitu plynu` -> `limitu gasu` (third recurrence; glossary compound `gas limit` = `limit plynu` contradicts `gas` = `gas`, normalization queue 13).

**Open (warnings):**

- `page-organizations-enterprise.json` missing: placeholder-count gate bug (#85).
- `přístup s řízeným přístupem` (permissioned glossary phrase bolted onto access); `zajištěná` read as collateralized; `reklamace` for card disputes.

## PR #19480 (intl/pending-dev, wagmi backtick retranslation) -- 2026-10-14

- Fixed: translated metavariables inside inline code restored to English (known-patterns #88).

## PR #19486 (intl/pending-dev, networks quarantine release) -- 2026-10-15 -- Score 9.4/10

- Fixed: `[EVM-based Chains]` -> `[Řetězce založené na EVM]` (regression to English).
- Open: `[Testnet Faucet]` label English (glossary `testnetový faucet`).

## PR #19556 (intl/pending-dev, run 39679413921) -- 2026-10-21 -- Score 8.6/10

Scope: 26 files (smart-contracts/security + app-plasma retranslations, prediction-markets, scam-token-tricks, new `page-wallet-descriptions` / `component-catalog-item`, founders/stories JSON).

**Fixed in this branch:**

- `page-founders-tag-{accelerator,events,mentorship}` restored from dev (#81)
- scam-token-tricks:441 typo (`není podezřelná` -> `není podezřelá`)

**Open (native call needed):**

- page-wallet-descriptions.json:4,5,7,9,10,12,13,14,17,18,26,27,32,34,35: Differs from ETHGlossary `self-custody` = `vlastní správa` (a translate term, high confidence). The phrase appears 18 times, only in this new file. Elsewhere cs uses `s vlastní správou` 14 times (`s vlastním držením` -> `s vlastní správou`)
- developers/tutorials/app-plasma/index.md:970: Differs from ETHGlossary `verifier` = `ověřovatel` (translate term). The same file uses `ověřovatel` at lines 1158, 1177 and 1190
- 11 warnings in the PR review (see the PR #19556 review body).

**Summary:** The Czech prose is fluent and structurally clean, with no build- or navigation-breaking defects. The main fixes are the self-custody term deviation in the new wallet-descriptions file, three English founders tags, and one misspelled word.

## PR #19568 (intl/pending-dev) -- 2026-10-22 -- Score 9.0/10
Scope: 6 repaired developer tutorials (hello-world, mint/view/write NFT series, sending-transactions, using-websockets), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- Duplicated `json` response block in how-to-write-and-deploy-an-nft removed (known-patterns #93)
- Code-fence drift restored from English: `sh` tags, `npm install dotenv` (known-patterns #92)
- `limit plynu` changed to `limit gasu` (mint, 4x; prose and code comments)

**Notes:**

- Warnings: NFT gender drifts between masculine and neuter across the NFT series.

## PR #19803 (intl/pending-dev) -- 2026-11-16 -- Score 9.8/10
Scope: 2 repaired developer tutorials (develop-and-test-dapps-with-a-multi-client-local-eth-testnet, how-to-use-echidna-to-test-smart-contracts), changed lines only. creating-a-wagmi-ui-for-your-contract was quarantined at the gate in all 24 locales (known-patterns #97). Scores are for the PR's initial state.

**Fixed in this branch:**

- echidna:605 `odstranena` -> `odstraněna`
- multi-client:23 case agreement `použitím` -> `použití`
- multi-client:35 `v frameworcích` -> `ve frameworcích`; "a major reason" overstated -> `jeden z hlavních důvodů`

## PR #19901 (intl/pending-dev) -- 2026-11-25 -- Score 8.8/10
Scope: gas page, translation-program page, page-developers-index.json (3 files), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- Gas page inline code spans restored to English (known-patterns #101 recurrence)

**Open / notes:**

- `limit plynu` (glossary compound) vs the cs `gas` = `gas` rule: decide for the whole file, not only changed lines (queue item 13); gas:107 `max fee` span was already translated on dev (out of scope, same #101).
- `page-developers-index.json` lost its final newline vs dev (matches en; cosmetic)
