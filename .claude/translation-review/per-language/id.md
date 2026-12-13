# id Translation Review Findings

## PR #20149 (intl/pending-dev, run 48535798672) -- 2026-12-10 -- Score 8.6/10
Scope: four new `page-security*` namespaces (all values read), `common`/`page-apps`/`page-community-support`/`page-values` incremental, `scams`, `misconceptions`, `roadmap/security`, `quantum-resistance`. verify-structure, MDX compile, ICU/tag parity clean.

**Fixed:** pathway titles unified (`Cara menjaga keamanan kripto Anda`, `Cara agar tetap aman saat online`, `giveaway palsu`); `Eth2` to `ETH2` (#151); `scams.md` heading `Jenis penipuan yang harus diwaspadai` to `Pelajari cara mengenali penipuan lainnya` (#150); drifted unchanged lines restored to dev (`quantum-resistance` 2, `scams` 2, `roadmap/security` 1, `bridge-tokens` `(l2)`).

**Open (warnings):** `bridge`/`Bridge` kept next to `jembatan` (#147 family, 4 values in `page-security-ethereum`/`online`); `Situs cetak` for `mint`; `Laporkan Penipuan` translates the UK service name.

## PR #20091 (intl/pending-dev, run 47443355100) -- 2026-12-04 -- Score 8.8/10
Scope: `glossary-tooltip.json` (122 new terms and definitions, 244 values) and `component-account.json` (4 new keys), changed values only. verify-structure, ICU/tag parity, number parity against English, U+3002/U+2060, script and Mainland/Taiwan-term sweeps, ETHGlossary and `glossary.json` term comparison. `component-account.json` clean everywhere.

**Fixed in this branch:**

- Dropped `(PoS)`/`(PoW)`/`(L1)`/`(L2)`/`(LST)` appended where English spells the term out (#142).

**Open (warnings):**

- English glosses (`whistle-blowing`, `payable`); terms differ from glossary.json (`Percabangan` vs `Fork`).

## PR #20043 (intl/pending-dev) -- 2026-12-01 -- Score 8.9/10
Scope: `creating-a-wagmi-ui-for-your-contract` (incremental), diffed against dev.

Fixed (critical): changed lines moved to the glossary `kejadian` (event) while the frontmatter description kept `peristiwa`; unified. Open: three bare `event` words in prose.

## PR #20029 (intl/pending-dev) -- 2026-11-30 -- Score 9.0/10
Scope: 53 md (mostly alt-only or incremental) + 36 JSON incl. first `page-courses.json`; scripted sweeps over all files.

**Fixed:** `prediction-markets` `description` English verbatim.

**Open:** `roadmap/pectra/maxeb` lacks the first FAQ entry (`{#change-luck-or-rewards}` heading and answer), also missing on dev. Slither tutorial still links `findbugs.sourceforge.net` (English moved to `spotbugs.github.io`).

## PR #19983 (intl/pending-dev, run 46014807045) -- 2026-11-27 -- Score 8.6/10
Scope: 15 markdown files (roadmap statelessness/privacy/merge/verkle, nodes-and-clients x3, frameworks, glossary, supply, transactions, data-structures x3, ethash), changed lines only; no JSON in this PR. Sweeps clean (U+3002, U+2060, foreign script, English leftovers). 12 diffs read.

**Fixed in this branch (3 critical, #112):** long forms added where English is bare: `merge:167` `Nilai Ekstrak Maksimal (MEV)` -> `MEV`; `statelessness:29` `organisasi otonom terdesentralisasi (DAO)` -> `DAO`; `nodes-and-clients:161` `lapisan 1 (L1)` / `(lapisan 2 (L2))` -> `L1` / `(L2)`.

**Open (warnings):** `lapisan 2 (L2)` / `lapisan 1 (L1)` glossary expansions kept where English writes the long form (dev had them lowercase); `(PBS)` / `(RLP)` / `(EOA)`-style parentheticals added to English long forms (`statelessness:79`); `Recursive Length Prefix (RLP)` translated at `transactions:102` but left English at `:218`; `memerlukan` -> `mewajibkan` / `diwajibkan` churn for "requires" (`transactions`, `merge`); `Miskonsepsi` -> `Kesalahpahaman` and `MBit/dtk` -> `MBit/s` churn, `1 dtk` kept in nodes-as-a-service.

## PR #19979 (intl/pending-dev, run 45975411591) -- 2026-11-27 -- Score 8.6/10
Scope: 76 markdown pages + 20 JSON namespaces (incl. 280 dev-tools descriptions), incremental updates, changed lines; sampled all MD diffs and ~120 JSON keys.

**Fixed in this branch:**

- Bare-abbreviation expansions the JSON fix pass missed (known-patterns 112): `tool-tatum`, `tool-watchdata` (`Antarmuka Pemrograman Aplikasi (API)` -> `API`), `tool-swiftnodes` (`lapisan 2 (L2)-nya` -> `L2-nya`), `tool-web3-ethereum-defi` (`keuangan terdesentralisasi (DeFi)` -> `DeFi`)
- about:L110 `menyisih` (opt out) -> `memilih keluar`; secure-development-workflow:30 `pihak ke-3` -> `pihak ketiga`

**Open (warnings):**

- Capitalization leak `Pustaka` mid-sentence (~20 sites in tools-descriptions), `Likuiditas` (eth-prices), `Bukti tanpa pengetahuan` capitalized mid-sentence (railgun, rsp)
- `OperasiPengguna` (fused calque of "user operations") at 5 sites; pre-existing form on dev, English is lowercase prose
- `dikirimkan sebagai` for "ships as" (Account Kit, GoldRush) and `mengirimkan paket Go`; `melawan percabangan privat` (against -> terhadap); `dan wajibkan` for `require` in coddy-solidity-course
- ETHGlossary `zero-knowledge proof` = `Bukti tanpa pengetahuan`; `page-learn` `more-on-ethereum-protocol-zero-knowledge-proofs` and `glossary-card-description` use `Zero-knowledge proof`
- `shielded-pool-term`: `Shielded pool` (glossary.json) vs `Kolam terlindung` (glossary-tooltip.json); `escrow-term` `Escrow` vs `eskro` (page-get-eth); neither term is in ETHGlossary
- `additional-reading-bridges` uses `Bridge` where the locale uses `jembatan`
- logging-events-smart-contracts: body moved to `kejadian`/`dikirimkan`, title/L13-15 still `peristiwa`/`dikirimkan`; anatomy still `Memancarkan kejadian`
- `hadiah staking` (page-get-eth meta description) vs `imbalan` (#56); `mensyaratkan`/`disyaratkan` for "required" in roadmap/user-experience and bug-bounty; `kompilator` vs `kompiler` split

**Notes:**

- L1/L2 casing and `(l1)` expansion drops are clean. Brand/tool names stay Latin in tools-descriptions and markdown. No U+3002, U+2060 or foreign-script hits in the PR's id files. Code/comment translations in tutorials follow English.

## PR #19962 (intl/pending-dev) -- 2026-11-26 -- Score 8.8/10
Scope: `component-diagrams.json`, 257 changed keys (Merkle proof, optimistic rollup, base fee, Gasper finality, ZK-rollup diagrams), changed lines only.

Fixed: 33 values `(l1)`/`l1` uppercased; numeral order (`selama putaran {rounds}` to `selama {rounds} putaran`, `nilai {leaves}`, `sel hari {days}`, `entri {leaves} pertama`, `jejak langkah eksekusi {steps}`). Open: `memperdebatkan` (debate) for dispute.

## PR #19902 (intl/pending-dev) -- 2026-11-25 -- Score 9.4/10
Scope: 7-8 re-translated pages (pos, portal-network, optimistic-rollups, zk-rollups, verifying, erc-721-vyper, SQL tutorial, glamsterdam), full PR review, sonnet agents.

Fixed: rollup optimis to rollup Optimistic (zk-rollups x5), equivocation to ekivokasi (pos L44). Open: L50 berdalih unchanged line, API/MEV over-expansion, capitalization leaks, mengkueri.

## PR #19815 (intl/pending-dev) -- 2026-11-24 -- Score 9.0/10
Scope: 12 re-translated dev-docs/roadmap pages with interactive diagrams + new `component-diagrams.json` namespace (933 keys), reviewed against English at PR head 86deeb25cd.

Fixed: checkpoint, Bukti Kepemilikan in attestations description, fork choice algorithm, ekivokasi, rantai blok. Open: `dikembalikan` for revert, head/kepala, stem/batang page vs diagram.

## PR #18925 (privacy roadmap + 2 video transcripts) -- 2026-07-27 -- 9.3/10

**Fixed (critical):** `set anonimitas` -> `himpunan anonimitas` (`roadmap/privacy` L74). The companion video transcript already used the glossary form 3x in the same PR — cross-file disagreement was the tell.

**Not fixed (warning):** `Likuiditas` capitalized mid-sentence — the glossary entry itself is capitalized, so this is a glossary-hygiene item, not a translation error. `attester` inconsistent within one transcript.

## Glossary Anchors (id)
- anonymity set = himpunan anonimitas (NOT `set anonimitas`)
- Indonesian legitimately borrows English technical terms; only flag whole untranslated sentences.

## PR #18935 (intl/pending-content-translation-program-winddown-ctas) -- 2026-07-28 -- Score 8.6/10
- **Tense (partially hand-fixed):** program page intro was unmarked present after English moved to past; fixed by adding `dulunya`. The "About" line (`bertujuan`) was **deliberately left unmarked** -- `telah bertujuan` is ungrammatical with a stative purpose verb, `pernah bertujuan` implies an abandoned goal, and a second `dulunya` in the same section reads as repetition. Line 7's marker sets the past frame for the page. Revisit only with a native reviewer; see known-patterns #33.
- **Terminology:** "issue" rendered `isu` on the program page vs `masalah (issue)` used throughout `contributing/index.md`.
- Winddown copy itself is accurate and idiomatic (`sedang dihentikan secara bertahap`, `karya mereka tetap tayang di situs ini`).

## PR #18942 (intl/pending-dev) -- 2026-08-05 -- Score 9.2/10
Scope: accounts `CREATE2` + `page-app-descriptions`/`page-apps`/`page-developers-tools-descriptions`/`page-values`.

**Fixed in this branch:**

- #43 blank line before `{#validators-keys}` restored

**Open (native call needed):**

- `Endpoint RPC` in `app-publicnode-description` is the only `Endpoint` in the locale; id renders "RPC endpoint" as `titik akhir RPC` in 5 other places.
- #48 "exposure" -> `pengungkapan` (disclosure) is neutral-to-positive and near-synonymous with `transparansi`.
- "worth little" -> `menjadi tidak berharga` (worthless) drops the hedge.

**Notes:**

- `bertujuan`-style tense-neutrality (#33) did not recur: `sebelum kontrak ada` and `belum diterapkan` both carry their temporal force.
- The adjectival/nominal zero-knowledge split (`bukti tanpa pengetahuan` nominal, `zero-knowledge` as modifier) is coherent and matches 6 pre-existing uses in the same file.

## PR #19015 (intl/pending-dev) -- 2026-08-10 -- Score 8.7/10 (pre-fix)

- Scope: 11-12 files (8-9 markdown + common / learn-quizzes / page-what-is-ethereum JSON). Fleet avg 8.4.
- No per-locale fixes needed beyond the fleet-wide items. Open: `common.json` `zero-knowledge-proofs` uses the hybrid `Bukti zero-knowledge` where the glossary compound is `Bukti tanpa pengetahuan`, which `learn-quizzes.json` already uses 8+ times.
- Fleet-wide items fixed in this branch for every locale: the `<p></p>` MDX build-breaker (8 locales), the `.pdf` autolink corruption (#50), the deleted `{#will-my-smart-contracts-change}` FAQ section (#32), the missing `<QuizWidget>` component (#49), and the two stale glamsterdam prose clauses (#51 -- `Q4 2026` and the stakers/liquidity sentence).

## PR #19076 (intl/find-wallet-translations) -- 2026-08-14 -- Score 9.7/10

Scope: `page-wallets-find-wallet.json` only -- 47 added keys (persona hero copy + a new `page-find-wallet-fee-*` disclosure cluster), 1 changed (`persona-legend` filter -> browse), 5 removed. Fleet avg 9.35.

**Fixed in this branch:** none -- no critical issues.

**Open (native call needed):**

- `fee-row-label` -> `Apa yang Anda bayar` leans to "what you pay"; `Untuk apa Anda membayar` is unambiguous.
- `fee-qualifier-of-rewards` -> `hadiah` (gift/prize); staking rewards is `imbalan` (#56).
- `hardware-hero-description` -> `luring` for offline is KBBI-sanctioned but rare in tech copy.

**Notes:**

- Cleanest of its bloc. The only locale in the whole fleet that kept `shield/unshield` as a term of art rather than calquing it -- the model for the #57 glossary request.

## PR #19115 -- staking redesign (6 MD + 1 JSON), 2026-08-19

**Score: 7.8/10** (fleet avg 7.8 -- lowest recorded in this series; the gap is structural, not linguistic)

dvt used `staking gabungan` (the pooled-staking form) for the pool entity at 9 sites. `hadiah` (gift) for reward -- recurrence of #19076. `simbol saham` (stock ticker) for crypto ticker. `obligasi` (debt security) for bond. Glossary-hygiene leakage recurrence (#18925): capitalized `Likuiditas`, lowercase `(lst)`/`(l2)`.

Fleet-wide defects also present in this locale (see known-patterns #60-64): heading-anchor rotation in `run-a-node`, reverted `<Card title>` attributes, untranslated image alt text, and the `</ExpandableCard>` -> `</ButtonLink>` MDX breaker. All repaired in this PR.

## PR #19034 (intl/pending-dev) -- 2026-08-20 -- Score 8.4/10
Scope: new `page-open-source.json` (228 keys) + retranslated `community/research/index.md`, plus 3 single-key JSON changes. Fleet avg 8.67, median 8.80.
**Fixed in this branch:**

- `Rekt News` -> `Berita Rekt`. The pre-PR line was correct; regression.

**Open (native call needed):**

- Three-way `open source` split: `common.json` breadcrumb and the new page title use `open source`, but the new `page-values` CTA uses `sumber terbuka`. The CTA and the page it links to disagree. Tree favours `sumber terbuka` ~20:1 -- needs one locale-level decision.
- `soundness` -> `keandalan` (reliability) at 3 sites; no established id form exists.
- `telah tidak disadari` is ungrammatical (perfective + negation).
- `salah satu` narrows a universal to an existential in `copyleft-description-3`.

## PR #19326 (intl/pending-dev) -- 2026-09-28 -- Score 8.8/10

Scope: `developers/docs/accounts/index.md`, `smart-contracts/languages/index.md`, `smart-contracts/testing/index.md`, `src/intl/id/page-apps.json`. 2 critical, 14 warnings. Brand 10/10 | Technical 9/10 | Semantic 8/10 | Consistency 8/10 | Tone 9/10. Fleet average 8.1 across 24 locales.

**Fleet-wide patterns (see known-patterns #79/#80):**

- Translated Geth/`clef` console output: id not affected, the clef transcript was already English. 17 of 24 locales hit.
- Whitehat parenthetical at `testing/index.md:245`: **regression introduced by this PR**; fixed.
- Bare-acronym over-expansion in `page-apps.json`: collapsed to the ETHGlossary short form.
- Trailing newline stripped at EOF by this run's writer; restored. Cosmetic only, no gate was checking it.

**Fixed in this branch (id-specific):**

- `-defi-description` lost a coordinate verb because the glossary maps both *lending* and *borrowing* to `peminjaman` -> all four verbs restored

**Notes:**

- The `akun milik eksternal (EOA)` / `disebarkan` glossary migration and the cross-contract and testnet corrections are real upstream fixes.



## PR #19357 (intl/pending-dev, full sweep) -- 2026-09-30 -- Score 9.2/10

Scope: full sweep, ~191-198 files. Sampled for idiom: largest prose diffs; glossary triage over scripted candidates restricted to changed lines.

**Fixed in this branch:**

- `page-find-wallet-private-transactions-desc` restored from the pre-rename `page-find-wallet-privacy-desc` value (shipped in English fleet-wide, known-patterns #81).

**Open (warnings):**

- privacy-fixes video L42 `melakukan Log` (glossary casing leaked into a verb) -> `mencatat`.
- zk-rollups:43 `diwajibkan` over-applied for "required"; API/ENS over-expansion.

## PR #19474 (intl/pending-dev, /organizations namespaces) -- 2026-10-14 -- Score 9.4/10

Scope: full PR diff, ~27 files (8 new page-organizations*.json, common.json, small MD href/EIP updates). Label/meta acronym trim applied fleet-wide (known-patterns #86).

**Open (warnings):**

- l2/L2 casing split; `Perbendaharaan` for treasuries; Auditabilitas/Kemampuan audit split.

## PR #19556 (intl/pending-dev, run 39679413921) -- 2026-10-21 -- Score 9.0/10

Scope: 26 files (smart-contracts/security + app-plasma retranslations, prediction-markets, scam-token-tricks, new `page-wallet-descriptions` / `component-catalog-item`, founders/stories JSON).

**Fixed in this branch:**

- `page-founders-tag-{accelerator,events,mentorship}` restored from dev (#81)
- security:440-456 `oracle` -> `orakel` restored (16 sites; `masalah oracle`/`oracle blockchain` kept)

**Open (native call needed):**

- page-wallet-descriptions.json:33: ETHGlossary `blockchain` (translate, high) is `rantai blok` (`dari banyak blockchain di` -> `dari banyak rantai blok di`)
- page-wallet-descriptions.json:35: Same `blockchain` deviation (`untuk banyak blockchain,` -> `untuk banyak rantai blok,`)
- page-wallet-descriptions.json:42: Same `blockchain` deviation (`di seluruh blockchain` -> `di seluruh rantai blok`)
- common.json:149: ETHGlossary `fork` (translate, high) is `percabangan`. English: "History of forks". (`"Riwayat fork"` -> `"Riwayat percabangan"`)
- 15 warnings in the PR review (see the PR #19556 review body).

**Summary:** Fluent, structurally clean Indonesian. The main problem is that the security page went back from `orakel` to `oracle`, against the high-confidence glossary entry, plus a few meaning shifts in the new founders and prediction-markets copy.

## PR #19568 (intl/pending-dev) -- 2026-10-22 -- Score 9.0/10
Scope: 6 repaired developer tutorials (hello-world, mint/view/write NFT series, sending-transactions, using-websockets), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- Duplicated `json` response block in how-to-write-and-deploy-an-nft removed (known-patterns #93)
- Code-fence drift restored from English: `sh` tags, `npm install dotenv` (known-patterns #92)

**Notes:**

- Warnings: exclusive `kami` mixed with inclusive `kita` in the mint tutorial; `peristiwa` vs glossary `kejadian` (websockets:79).

## PR #19803 (intl/pending-dev) -- 2026-11-16 -- Score 9.4/10
Scope: 2 repaired developer tutorials (develop-and-test-dapps-with-a-multi-client-local-eth-testnet, how-to-use-echidna-to-test-smart-contracts), changed lines only. creating-a-wagmi-ui-for-your-contract was quarantined at the gate in all 24 locales (known-patterns #97). Scores are for the PR's initial state.

**Fixed in this branch:**

- echidna: revert rendered passive `dikembalikan` ("is returned") at 3 sites, regressing dev's `mengembalikan (revert)` -> restored with the `(revert)` gloss (#96)
- echidna:145 `di-deploy` -> glossary `disebarkan`
- multi-client: non-standard `enklaf` -> `enklave` (6 sites)

## PR #19901 (intl/pending-dev) -- 2026-11-25 -- Score 8.8/10
Scope: gas page, translation-program page, page-developers-index.json (3 files), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- Gas page inline code spans restored to English (known-patterns #101 recurrence)

**Open / notes:**

- API expanded on L21 after L9.
- `page-developers-index.json` lost its final newline vs dev (matches en; cosmetic)

## PR #19993 (intl/pending-dev) -- 2026-11-28 -- Score 8.8/10
Scope: 17 developer tutorials (incremental updates), changed lines only; no page-courses.json for this locale.

**Fixed in this branch:** none beyond the coordinator's (fence indentation, ai-trading-agent fence 33). Sweeps (U+3002/U+2060/foreign script, `(ABBR)` additions, brand and code-fence checks) found nothing critical.

**Open / notes:**

- `tags: ["lapisan 2 (L2)"]` keeps the glossary `(L2)` that English `layer 2` lacks (only the case was fixed from `(l2)`); warning.
- `Mesin Virtual Ethereum (EVM)` in yellow-paper-evm adds `(EVM)` to an English long form; acceptable.
