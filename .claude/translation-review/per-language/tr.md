# Turkish (tr) Translation Review Findings

## PR #20149 (intl/pending-dev, run 48535798672) -- 2026-12-10 -- Score 8.1/10
Scope: four new `page-security*` namespaces (all values read), incremental JSON, `scams`, `misconceptions`, `roadmap/security`, `quantum-resistance`. verify-structure, MDX compile, ICU/tag parity clean.

**Fixed:** `şifre` to `parola` in 7 values, `Çevrim içi`/`çevrim dışı` to `çevrimiçi`/`çevrimdışı`, `oltalama` to `kimlik avı` (4 values, site 20 vs 8) (#146); `Eth2` to `ETH2`; `ağı saldırıya uğraması` and `ETH, token'larınızı` grammar; broker sentence modifier; `Token`/`Sözleşme` lowercased in 13 changed `scams.md` lines; `scams.md` heading (#149); drifted lines restored (`roadmap/security` 2, `quantum-resistance` 3, `scams` 3, `misconceptions` frontmatter quotes).

**Open (warnings):** `Güvenlik İttifakı (SEAL)` translates the organization name (the other locales keep `Security Alliance (SEAL)`); `Trilyon Dolarlık Güvenlik` follows `page-trillion-dollar-security.json`; `scams-contact-title` is wordy; dev `scams.md` keeps `şifre` in unchanged lines.

## PR #20091 (intl/pending-dev, run 47443355100) -- 2026-12-04 -- Score 8.8/10
Scope: `glossary-tooltip.json` (122 new terms and definitions, 244 values) and `component-account.json` (4 new keys), changed values only. verify-structure, ICU/tag parity, number parity against English, U+3002/U+2060, script and Mainland/Taiwan-term sweeps, ETHGlossary and `glossary.json` term comparison. `component-account.json` clean everywhere.

**Fixed in this branch:**

- Dropped `(PoS)`/`(PoW)`/`(L1)`/`(L2)`/`(LST)` appended where English spells the term out (#142). `Katman 1 (L1)` -> `Katman 1`.

**Open (warnings):**

- `çatallanması` vs glossary.json `çatalı`; `Basım` for mint; bare `KYC` (ETHGlossary form).

## PR #20029 (intl/pending-dev) -- 2026-11-30 -- Score 9.0/10
Scope: 55 md (mostly alt-only or incremental) + 36 JSON incl. first `page-courses.json`; scripted sweeps over all files.

**Fixed:** `prediction-markets` `description` English verbatim.

**Open:** none; none of the historical client/mainnet/EHT failure modes recur in the changed lines.

## PR #19983 (intl/pending-dev, run 46014807045) -- 2026-11-27 -- Score 8.8/10
Scope: 15 markdown files, changed lines only; no JSON. Sweeps clean. 9 diffs read.

**Fixed in this branch (6 critical):** #112 `Özyineli Uzunluk Öneki (RLP) kodlamasıdır` -> `RLP kodlamasıdır` (`patricia:221`); `katman 1 (L1)` / `(katman 2 (L2))` -> `L1` / `(L2)` (`nodes-and-clients:161`); `merkeziyetsiz uygulamalarının (dapp)` -> `dapp'lerinin` (`nodes-as-a-service:59`); `(DAO)` (`privacy:122`, `statelessness:29`). Glossary: `ücret bahşişlerine` -> `öncelik ücretlerine` (`merge:167`, glossary tip = öncelik ücreti).

**Open (warnings):** `katman 2 (L2)` kept where English says the long form; `(PBS)` added to English long form (`statelessness:68,91`); mid-sentence `Gaz`, `Blokzincir`, `Cüzdanlar`, `Protokol` capitalized (`transactions:152`, `run-a-node:68,463`, `verkle-trees:21`); `bahşiş` still on unchanged lines `merge:70,74`.

## PR #19979 (intl/pending-dev, run 45975411591) -- 2026-11-27 -- Score 8.8/10
Scope: 73 markdown pages + 19 JSON namespaces, mostly small incremental updates (dev-tools descriptions not in this list). Sampled ~25 markdown diffs and ~90 changed JSON keys; scripted sweeps (U+3002, U+2060, foreign scripts, English leftovers, ICU/tag parity, anchors, component parity).

**Fixed in this branch (5 critical):**

- `developers/docs/smart-contracts/anatomy/index.md`: 60 code-comment lines regressed (about 25 comments left in English, `Sözleşme`/`Adres bilgisi` mid-sentence capitals, `işlev` -> `fonksiyon` drift). English only changed two URLs, so file restored from dev and the two URLs (OpenZeppelin 3.x SafeMath, Ethlint issue) applied.
- `programming-languages/javascript/index.md:7`: garbled opening sentence rewritten.
- `a-developers-guide-to-ethereum-part-one:151`: `` `Web3.` `` code span split from its period (`` `Web3`. ``) restored.
- `roadmap/dencun`: `1-of-N güven modeli` -> `N'de 1 güven modeli` (earlier wording).
- `oracles`: Stork `sürekli işlem piyasaları` -> `sürekli vadeli işlem piyasaları` (perpetuals). `payments` meta description `sabit paralarla` -> `sabitcoin'lerle` (locale convention).

**Open (warnings):**

- `developers/docs/bridges` further-reading titles now English (was translated); `ETHBEAT Bridge Risk Framework` etc.
- Glossary-driven mid-sentence capitals: `Protokoller`, `Düğümler`, `Gaz` (dencun), `Likiditeyi` (page-stablecoins-tools-pharos-description), `Ana ağ` vs `Ana Ağ` (page-layer-2-networks-main-network).
- `Harici olarak sahip olunan hesapların` (roadmap/security:78) for EOA vs glossary `harici sahipli hesap` (prior PR #19556 flag).
- `teklifçi` vs `teklif edici` mixed within attestations; `gaz`/`gas` mixed across docs; `değiştirilemez token` (erc-721 heading) vs corpus `misli olmayan`.
- Pre-existing, not this PR: data-and-analytics lacks `{#mobula}` and `{#envio}` anchors vs English.

**Notes:** none of tr's historical failure modes recurred (istemci, Ana Ağ, no katillik/MeFi/EHT/BSL, no cross-script).

## PR #19973 (intl/pending-dev) -- 2026-11-26 -- Score 9.1/10
Scope: component-diagrams (5 new diagrams) and dev-tools descriptions (277 keys). 0 critical. Open: batch is `yigin` in 8 optimistic-rollup labels and `parti` in the zk-rollup set and in `optimistic-rollup-title`; glossary-capitalized `Protokol` mid-sentence x6; `(subgraphs)`/`(seedless)` English parentheticals added in dev-tools.

## PR #19902 (intl/pending-dev) -- 2026-11-25 -- Score 9.1/10
Scope: 7-8 re-translated pages (pos, portal-network, optimistic-rollups, zk-rollups, verifying, erc-721-vyper, SQL tutorial, glamsterdam), full PR review, sonnet agents.

Fixed: block proposer to blok teklifcisi (glamsterdam). Open: at stake rendered stake edilen, geçerlliğini typo (fixed in follow-up), bırak- for drop, suffix harmony on code names.

## PR #19815 (intl/pending-dev) -- 2026-11-24 -- Score 8.4/10
Scope: 12 re-translated dev-docs/roadmap pages with interactive diagrams + new `component-diagrams.json` namespace (933 keys), reviewed against English at PR head 86deeb25cd.

Fixed: placeholder rebinding in peer-das and verkle keys, catallanma secimi, inline code (gas, verkle), libp2p casing, cifte imza, oncelik ucreti, onden kosma. Open: hard-coded suffixes after numeric placeholders (`{signedA}'si`), relay naming, `islem` ambiguity.

> **PR:** #18353 (stablecoins-2026-redesign, page-stablecoins.json)
> **Date:** 2026-06-05
> **Quality Score:** 9.2/10

## Issues Fixed

| Fix | Count | Key | Details |
|-----|-------|-----|---------|
| `Algormitik` -> `Algoritmik` | 1 | page-stablecoins-algorithmic | Spelling typo (letter transposition) in the section heading. Body string already used `algoritma` correctly. Hand-fixed (English side unchanged, manifest mapping valid). Committed in `dc5e60d71c`. |

## Glossary Anchors (tr)

- stablecoin = sabitcoin (page used "sabitcoin"/"Sabitcoinler" consistently)
- collateral = teminat
- lending = borc verme
- swap = takas
- decentralized = merkeziyetsiz
- smart contract = Akilli sozlesme
- mainnet = ana ag (not present in this file)
- client = istemci (not "musteri") -- carryover from PR #17182

## Notes

- None of the historical tr failure modes recurred: no brand translation (DeFi->MeFi, katillik), no ticker transposition (ETH->EHT, BLS->BSL), no Mainnet->Markette. All brands/tickers preserved in Latin.
- Glossary-driven mid-sentence capitalization of common nouns (Token, Cuzdan, Hesap) follows ETHGlossary `translation` casing -- consistent, non-idiomatic but not flagged as error.
- Big improvement over the PR #17182 baseline (7.7/10): this single new page is clean apart from the one heading typo.

---

## PR #18418 (intl/pending-dev) -- 2026-06-16 -- Score 9.7/10

- 21 UI-string JSONs reviewed. 0 critical. None of the historical tr failure modes recurred: client=istemci (not musteri), mainnet=Ana Ag (not market), no ETH/BLS ticker typos, no brand mistranslation, no Devanagari cross-script contamination.
- Comma decimals (%99,99) and Western numerals correct. ICU/tags/hrefs intact.

## PR #18772 (community-stories.json, 2026-07-10) -- 9.2/10
- CRIT fixed: spaced hybrid "sabit coin('ler/lerde/lerle/lere)" -> fused "sabitcoin" (5 occurrences). ETHGlossary has NO tr stablecoin entry; the old "sabit para" KB note is stale. Locale convention is "sabitcoin" (~130 occurrences across tr/*.json); common.json's "Stablecoin'ler" (3x) and "Sabit paralar" (1x) are the outliers, not the rule.
- No EHT/BSL transpositions, no DeFi letter drops, no Musteri/Markette recurrences.

## PR #18925 (privacy roadmap + 2 video transcripts) -- 2026-07-27 -- 9.3/10

**Fixed (critical):** `Blok önericilerinin` -> `Blok teklifçilerinin` (`roadmap/privacy` L58, compound entry `block proposer = blok teklifçisi`). The embedded video transcript uses `teklif edici`/`teklifçi` throughout, making `önerici` the outlier.

**Not fixed (warning):** `private` rendered `gizli` in the roadmap page but `özel` in the video embedded on that same page; PIR expanded two different ways. Visible side by side, worth a follow-up decision.

## PR #18942 (intl/pending-dev) -- 2026-08-05 -- Score 9.0/10
Scope: accounts `CREATE2` + `page-app-descriptions`/`page-apps`/`page-developers-tools-descriptions`/`page-values`.

**Fixed in this branch:**

- #42 `{#contract-accounts}` heading restored from the pre-PR blob
- #43 blank line before `{#validators-keys}` restored

**Open (native call needed):**

- `private` -> `özel` in the two new messaging strings vs `gizli` in 9 sibling `private*` strings in the same file — recurrence of the split logged for tr in PR #18925. `özel` also collides with `özel anahtar` (private key).
- #46 `şifreleme düğümleri`.
- `` `CREATE` işlemi `` collides with `işlem` = transaction 20 words earlier in the same sentence; the tr docs corpus uses `işlem kodu` for opcode (6x).
- `autobattler` half-translated as `otomatik savaşçı` (the unit, not the genre) while `roguelike` stays English; the tr corpus keeps genre names English.

**Notes:**

- **The `kontrat` vs `sözleşme` mix is glossary-prescribed, not a defect.** ETHGlossary has both `contract account => kontrat hesabı` (compound) and `contract => Sözleşme` (bare), so the restored heading `Kontrat hesapları` alongside body `Sözleşme adresi` is correct. Do not auto-normalize — see #30 for the inverse failure.
- `hash'inden` matches the corpus apostrophe convention (80x `hash'i`). The `page-values` rewrites are genuine improvements, including separating inspect=`incelemek` from audit=`denetlemek`.

## PR #19015 (intl/pending-dev) -- 2026-08-10 -- Score 8.6/10 (pre-fix)

- Scope: 11-12 files (8-9 markdown + common / learn-quizzes / page-what-is-ethereum JSON). Fleet avg 8.4.
- `stablecoin` had three competing forms in one PR; `common.json`'s spaced `Sabit coin'ler` -> fused `Sabitcoin'ler` (locale convention, ~130 occurrences elsewhere). Open: the stale form `sabit para` still in 6 sites of `payments/index.md`. **None of the historical tr failure modes recurred** -- no katillik, MeFi, Markette, Müşteriler, no PoS/PoW inversion.
- Fleet-wide items fixed in this branch for every locale: the `<p></p>` MDX build-breaker (8 locales), the `.pdf` autolink corruption (#50), the deleted `{#will-my-smart-contracts-change}` FAQ section (#32), the missing `<QuizWidget>` component (#49), and the two stale glamsterdam prose clauses (#51 -- `Q4 2026` and the stakers/liquidity sentence).

## PR #19076 (intl/find-wallet-translations) -- 2026-08-14 -- Score 9.3/10

Scope: `page-wallets-find-wallet.json` only -- 47 added keys (persona hero copy + a new `page-find-wallet-fee-*` disclosure cluster), 1 changed (`persona-legend` filter -> browse), 5 removed. Fleet avg 9.35.

**Fixed in this branch:**

- `fee-qualifier-stablecoins` and `-stablecoins-lower-l2`: spaced `sabit coin'ler` -> `sabitcoin'ler` (critical: **third recurrence** of this exact form after PR #18772 and PR #19015. Corpus 162 fused vs 9 spaced; `page-stablecoins.json` uses `Sabitcoinler` throughout; `sabitcoin'ler` is attested 12x. ETHGlossary has no tr stablecoin entry, so locale convention governs).

**Open (native call needed):**

- `fee-value-from` -> `{value}'den başlayan` glues a FIXED vowel-harmony suffix to a runtime placeholder. Newly introduced -- the only `{placeholder}'suffix` in all of `src/intl/tr`. The one live value (%0,5) actually needs `-ten`; other values would need `-dan`. Suffix-free fix: `{value} ve üzeri`. See #54.
- `fee-free-tier-plans` -> `{value}/ay'dan` puts a TDK-reserved apostrophe on a native common noun; `aydan` is correct.
- `crops-censorship-resistant-desc` -> `tekil` is the grammatical "singular"; should be `tek bir sağlayıcı`.
- `nfts-hero-description` -> `koleksiyonlarınızı` ("collections") narrows "collectibles".
- `fee-label-buy` (`Satın alma ücreti`) vs `-buy-sell` (`Alım/satım ücreti`) use two words for "buy" in adjacent labels in the same row.

**Notes:**

- None of the historical tr failure modes recurred: no `katılık`/`MeFi` brand mistranslation, no ETH/BLS transposition, no `Müşteri`/`Markette`, no cross-script contamination.
- `katman 2'lerde` spells L2 out rather than using the acronym -- legitimate, and the only locale to sidestep the #53 casing artifact entirely.
- Collapsing the ICU plural to one/other with identical text is correct for Turkish.

## PR #19115 -- staking redesign (6 MD + 1 JSON), 2026-08-19

**Score: 8.6/10** (fleet avg 7.8 -- lowest recorded in this series; the gap is structural, not linguistic)

NONE of the historic tr failure modes recurred: client is `istemci` throughout (zero müşteri misuse), mainnet is `Ana Ağ`, no katillik/MeFi brand corruption, no EHT/BSL transposition, no PoS/PoW inversion, state is `durum`. Remaining: `uzlaşma` for security compromise, `kurtarma kuyruğu` (rescue queue) for redemption queue -- which collides with `kurtarma ifadesi` = seed phrase.

Fleet-wide defects also present in this locale (see known-patterns #60-64): heading-anchor rotation in `run-a-node`, reverted `<Card title>` attributes, untranslated image alt text, and the `</ExpandableCard>` -> `</ButtonLink>` MDX breaker. All repaired in this PR.

## PR #19034 (intl/pending-dev) -- 2026-08-20 -- Score 8.6/10
Scope: new `page-open-source.json` (228 keys) + retranslated `community/research/index.md`, plus 3 single-key JSON changes. Fleet avg 8.67, median 8.80.
**Fixed in this branch:**

- `test donanımı` = test **hardware** for "test harness" at 2 sites (150+ tree uses of `donanım` = hardware).
- `ücretsiz kişi` ("free-of-charge people") for "unpaid people" -- the exact free-as-in-price/freedom confusion this page warns about.
- `Amazon Şefi` (Amazon's **chef**) for "Amazon Chief".

**Open (native call needed):**

- Full-file retranslation re-termed two settled locale words: `Kâhinler` -> `Oracle'lar` (the link target page is still titled `Kâhinler` in tr), and `borç ver/al` -> `ödünç ver/al`.
- `gizlilik` used for both "secrecy" (negative) and "privacy" (positive) on the same page.
- None of tr's historical brand failure modes recurred -- no `katillik`, no `MeFi`, no `Müşteri`-for-client.

## PR #19326 (intl/pending-dev) -- 2026-09-28 -- Score 8.8/10

Scope: `developers/docs/accounts/index.md`, `smart-contracts/languages/index.md`, `smart-contracts/testing/index.md`, `src/intl/tr/page-apps.json`. 2 critical, 11 warnings. Brand 10/10 | Technical 9/10 | Semantic 8/10 | Consistency 8/10 | Tone 9/10. Fleet average 8.1 across 24 locales.

**Fleet-wide patterns (see known-patterns #79/#80):**

- Translated Geth/`clef` console output: tr not affected, the clef transcript was already English. 17 of 24 locales hit.
- Whitehat parenthetical at `testing/index.md:245`: not affected.
- Bare-acronym over-expansion in `page-apps.json`: collapsed to the ETHGlossary short form.
- Trailing newline stripped at EOF by this run's writer; restored. Cosmetic only, no gate was checking it.

**Fixed in this branch (tr-specific):**

- "Linting" rendered `Hata ayıklama` (= *debugging*) in a sentence about static analysis -> `[Linting]`. The 3 genuine debugging uses in the same file were left
- "arbitrary properties" rendered `isteğe bağlı` (= *optional*) -> `keyfi özellikleri`

**Notes:**

- Zero cross-script contamination; the tr Devanagari-leak pattern did not recur.
- `bulanıklaştırma (fuzzing)` and `ticaret` verified as established tr corpus conventions, not drift. `` `CREATE` işlemi `` is faithful since English says "operation", not "opcode": closes a prior KB open item.



## PR #19357 (intl/pending-dev, full sweep) -- 2026-09-30 -- Score 8.8/10

Scope: full sweep, ~191-198 files. Sampled for idiom: largest prose diffs; glossary triage over scripted candidates restricted to changed lines.

**Fixed in this branch:**

- `page-find-wallet-private-transactions-desc` restored from the pre-rename `page-find-wallet-privacy-desc` value (shipped in English fleet-wide, known-patterns #81).
- privacy-online L162 `araştır` (imperative) -> `araştırır`.
- open-access `sabit coin` -> `sabitcoin` (4th recurrence after #18772/#19015/#19076).

**Open (warnings):**

- F-Droid `ücretsiz` (#83); `düşük engelli` (low-disabled); proposer `teklifçi` vs glossary `teklif edici` needs one locale call.

## PR #19474 (intl/pending-dev, /organizations namespaces) -- 2026-10-14 -- Score 9.2/10

Scope: full PR diff, ~27 files (8 new page-organizations*.json, common.json, small MD href/EIP updates). Label/meta acronym trim applied fleet-wide (known-patterns #86).

**Open (warnings):**

- `İşletmeler için Ethereum` used for both enterprise and business pathways; `tekil` for single recurs; PostgreSQL sidecars translated literally.

## PR #19480 (intl/pending-dev, wagmi backtick retranslation) -- 2026-10-14

- Fixed: translated metavariables inside inline code restored to English (known-patterns #88).

- Warning: hook/kanca drift within wagmi; `değere göre değerlendir` shifts "evaluate to".

## PR #19556 (intl/pending-dev, run 39679413921) -- 2026-10-21 -- Score 8.6/10

Scope: 25 files (smart-contracts/security + app-plasma retranslations, prediction-markets, scam-token-tricks, new `page-wallet-descriptions` / `component-catalog-item`, founders/stories JSON).

**Fixed in this branch:**

- `page-founders-tag-{accelerator,events,mentorship}` restored from dev (#81)
- app-plasma:896 encodes = encrypts (`şifrelediği işlemi` -> `kodladığı işlemi`)

**Open (native call needed):**

- developers/tutorials/scam-token-tricks/index.md:80: ETHGlossary deviation on a `translate` term: `eoa` → `harici sahipli hesap`. The PR moved this away from the glossary (it was `harici olarak sahip olunan`). Flag for human. (`[dışarıdan sahipli bir hesaptır]` -> `[harici sahipli bir hesaptır]`)
- developers/tutorials/scam-token-tricks/index.md:316: Same EOA deviation, 2 occurrences on this line.
- developers/tutorials/scam-token-tricks/index.md:382: Same EOA deviation. (`dışarıdan sahipli hesaplar` -> `harici sahipli hesaplar`)
- developers/tutorials/scam-token-tricks/index.md:416: Same EOA deviation. (`dışarıdan sahipli bir hesaptan` -> `harici sahipli bir hesaptan`)
- developers/tutorials/scam-token-tricks/index.md:425: Same EOA deviation. (`dışarıdan sahipli bir hesapsa` -> `harici sahipli bir hesapsa`)
- 14 warnings in the PR review (see the PR #19556 review body).

**Summary:** The prose is fluent and faithful, and none of tr's historical failure modes recurred: client stays `istemci`, mainnet stays `Ana Ağ`, and there are no ticker transpositions or brand mistranslations. The real problems are three page-founders tags shipped in English and one encode/encrypt error. The EOA term drifting away from the glossary needs a human call.

## PR #19568 (intl/pending-dev) -- 2026-10-22 -- Score 9.2/10
Scope: 6 repaired developer tutorials (hello-world, mint/view/write NFT series, sending-transactions, using-websockets), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- Duplicated `json` response block in how-to-write-and-deploy-an-nft removed (known-patterns #93)
- Code-fence drift restored from English: `sh` tags, `npm install dotenv` (known-patterns #92)

**Notes:**

- Warnings: decimal separator and betik/komut dosyası differ between files; glossary-driven mid-sentence capitals (known).

## PR #19803 (intl/pending-dev) -- 2026-11-16 -- Score 9.4/10
Scope: 2 repaired developer tutorials (develop-and-test-dapps-with-a-multi-client-local-eth-testnet, how-to-use-echidna-to-test-smart-contracts), changed lines only. creating-a-wagmi-ui-for-your-contract was quarantined at the gate in all 24 locales (known-patterns #97). Scores are for the PR's initial state.

**Fixed in this branch:**

- multi-client: Kurtosis "enclave" rendered `yerleşim bölgesi` (residential area) at 6 sites; dev kept `Enclave` and the CLI flag is `--enclave` -> `enclave` with suffixes (`enclave'inizde`)
- multi-client:35 "a major reason" overstated -> `başlıca nedenlerinden biridir`

**Open / notes:**

- multi-client "files artifacts" -> `dosya eserleri` (eser = creative work); dev had `Dosya Yapıları` -- native call
- `hala` should be `hâlâ` (multi-client:163, echidna:513) -- informational

## PR #19901 (intl/pending-dev) -- 2026-11-25 -- Score 8.6/10
Scope: gas page, translation-program page, page-developers-index.json (3 files), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- Gas page inline code spans restored to English (known-patterns #101 recurrence)

**Open / notes:**

- `tip` rendered `teşvik` at gas:36, :46 instead of glossary `öncelik ücreti`; left as is (tautology), the review agent called it critical -- native/maintainer call.
- `page-developers-index.json` lost its final newline vs dev (matches en; cosmetic)

## PR #19993 (intl/pending-dev) -- 2026-11-28 -- Score 8.7/10
Scope: 17 developer tutorials (incremental updates), changed lines only; no page-courses.json for this locale.

**Fixed in this branch:**

- all-you-can-cache:45 inline file name `Önbellek.sol` -> `Cache.sol` (identifier translated)

**Open / notes:**

- `tags: ["katman 2 (L2)"]` keeps the glossary `(L2)` that English lacks (case-only change in this PR); warning.
- `kontrat` for "contract" in short-abi (13 sites, glossary `sözleşme`) and capitalized `Token` mid-sentence are pre-existing dev style, not introduced here.
