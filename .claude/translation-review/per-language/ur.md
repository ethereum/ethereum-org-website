# Urdu (ur) -- Translation Review Findings

## PR #20149 (intl/pending-dev, run 48535798672) -- 2026-12-10 -- Score 7.8/10
Scope: new `page-security*.json` x4 (read in full), `common` 1 key, `page-apps` privacy/BN254 keys, `page-community-support`, `page-values`, and the md `scams`, `misconceptions`, `roadmap/security`, `quantum-resistance`. verify-structure (0), key/ICU/tag parity, U+3002/U+2060/CJK/Cyrillic sweeps, MDX compile clean. First run with #20129/#20119: no English-identical value in the incremental JSON (only the three resource titles kept Latin); `پن (PIN)` long forms survived the abbreviation strip because English is bare on the other side.

**Fixed in this branch:**

- `ایتھ ۲` -> `ETH2` x3; `⁦$1.5 billion⁩` -> `$1.5 بلین`; English `December 2, 2026` x2 -> `۲ دسمبر ۲۰۲۶`; four Western year isolates in `page-security-ethereum` -> native digits (#123).
- Scam term unified: `گھپلے` x28 -> `اسکیم`/`اسکیمز` with feminine agreement (dev tree); `کرپٹو` masculine everywhere (`اپنے کرپٹو`, dev json 5 to 0; `common` breadcrumb, `page-security`, scams); `برجز` -> `پل` (glossary); `مناظر`/`منظر` -> `پیش نظارہ`; `جعلی تحائف` -> `گیو اوے`; `سمجھوتہ` -> `ہیک` x3; `ہر تہہ` -> `ہر لیئر`; `ٹو فیکٹر آتھنٹیکیشن` -> `ٹو فیکٹر تصدیق`; `کوانٹم-سیف` -> `کوانٹم-محفوظ`; `لاک ڈاؤن` -> `محفوظ بنائیں`; `پن (PIN)` -> bare `PIN`; `پتہ` -> `پتے` x2 before postpositions; `Trillion Dollar Security` -> `ٹریلین ڈالر سیکیورٹی` (dev).
- Drift restored to dev: `scams` steps 3-4, the recovery-scam fee sentence (`آپ کی ادائیگی کے بعد`, feminine `کرپٹو`); `roadmap/security` heading `سادہ`, the `ExpandableCard` title, the `ہیگوٹا` bullet label; `quantum-resistance` bullets 1 and 3 (with `۔`), `M*` row, `دستخطی چستی`, `پر جا سکتے ہیں`; the `scams` and `misconceptions` DocLink text aligned to the JSON title.

**Open (warnings):**

- Latin back-glosses `(SIM swapping)`, `(SIM swap)`, `(encryption)`, `(alias)`, `(previews)`, `(dust)`, `(liveness)`; `سم کے تبادلے` / `سم سویپ` mixed; `AI` (11) beside `مصنوعی ذہانت` (4) in the same namespaces (both on dev); `پتہ زہر آلود کرنا` for address poisoning where dev has `ایڈریس پوائزننگ`; `ڈرینر`/`پرمٹ فشنگ` transliterations.
- Mixed digits: Western `⁦3.6⁩`, `⁦500,000⁩`, `⁦12⁩ یا ⁦24⁩`, `اسٹیج ⁦0⁩` beside native years; `لیئر ۲` (glossary form, #122); unchanged `scams` lines 77/100/118 transliterate `Coinbase`, `Binance`, `Twitter`, `Discord`, `Telegram`; unchanged `quantum-resistance` English month spans.

## PR #20091 (intl/pending-dev, run 47443355100) -- 2026-12-04 -- Score 8.2/10 (about 5/10 before the fix)
Scope: `glossary-tooltip.json` (122 new terms and definitions, 244 values) and `component-account.json` (4 new keys), changed values only. verify-structure, ICU/tag parity, number parity against English, U+3002/U+2060, script and Mainland/Taiwan-term sweeps, ETHGlossary and `glossary.json` term comparison. `component-account.json` clean everywhere.

**Fixed in this branch:**

- About 65 `*-term` values were English from `api-term` to `message-term` (#140): replaced with glossary.json forms (names kept Latin); `syncing-term` `ہم آہنگ کرنا` -> ETHGlossary `ہم آہنگی`; `Keccak-256` definition had `کیچاک-۲۵۶` (#141); Dropped `(PoS)`/`(PoW)`/`(L1)`/`(L2)`/`(LST)` appended where English spells the term out (#142).

**Open (warnings):**

- `لیئر ۱`/`لیئر ۲` native digits in the layer 1/2 forms (#122).

## PR #20060 (intl/pending-dev, run 46990864210) -- 2026-12-02 -- Score 8.2/10
Scope: web3, glamsterdam, building-on-ethereum-in-2026 and 7702 pages, changed lines only. verify-structure, MDX compile and character sweeps clean; numbers/dates/gas figures match English.

**Fixed in this branch:**

- web3 `metaTitle` left English (#132) -> `ویب۳ کیا ہے اور یہ کیوں اہم ہے؟` (`ویب۳` is the ETHGlossary form); DAO heading `غیر مرکزی` -> dev's `لامركزی`.
- English dates/units left in spans: glamsterdam `October 6, 2026`, `December 15, 2026 at 19:12:24 UTC`, `200 million` x2, `150 million` x2; building 16/22/40/42/44/66/78 -> Urdu months and `ملین` (#123).
- glamsterdam drift on unchanged sentences restored to dev: `Amsterdam`/`Gloas`/`Scale L1`/`Scale Blobs` LTR spans, `متوازی کاری`, `پھیلاؤ`/`پھیلائے`, `سستے ہارڈویئر` (the new `سستی ہارڈویئر` had the wrong gender), `مقاصد`.
- building: ePBS `وضع کردہ` ("coined") -> `شامل شدہ`, matching the glamsterdam page.
- 7702: the run retranslated the security section for one new link paragraph and regressed dev (`حفاظتی` for `سیکیورٹی` in 5 places, `Open Zeppelin's Reentrancy Guard` English link text, `ویری ایبل`, added `(frontrunner)`/`(Storage Collisions)`/`(Phishing)`/`(deployer)` glosses). Restored the file from dev and inserted only the new paragraph.

**Open (warnings):**

- web3 mixes native digits in `ویب۳` with Western digits in dates and `1 ملین`; building `لیئر ۱ (L1)` expansions remain on unchanged lines; `سٹوریج`/`اسٹوریج` split tree-wide (81 vs 63 files).
- web3 `سرفنگ دی ویب` for "surfing the web"; `اسمارٹ کانٹریکٹس` link text on an unchanged line.

## PR #20052 (intl/pending-dev, run 46909966003) -- 2026-12-02 -- Score 8.9/10
Scope: `component-diagrams.json` (vending machine, rollup cost, web eras, ZK door game), `page-courses.json` (6 lines), zero-knowledge-proofs and smart-contracts, changed lines only. verify-structure, ICU/placeholder/tag parity against en (all 146 new keys), isolate balance, U+3002/U+2060/CJK sweeps and MDX compile clean.

**Fixed in this branch:**

- zero-knowledge-proofs criteria list: the run renamed dev's `کامل ہونا (Completeness)` / `مضبوطی (Soundness)` / `صفر علم (Zero-knowledge)` to `تکمیلیت` / `پختگی` / `صفر علم` and dropped the English glosses; the same page (`'مضبوطی'`, L191) and the new diagram used other forms. Restored dev's forms with glosses and aligned the diagram (`مکملیت`/`پختگی` -> `کامل ہونا`/`مضبوطی`).
- `کوئسکوٹر` -> dev's `کوئسکیٹر` (Quisquater).

**Open (warnings):**

- `لیئر ۱ (L1)` expansions throughout the rollup-cost diagram and mixed native/Western digits (`۱ میں سے`, `ویب۳` glossary form) in the same file.

## PR #20043 (intl/pending-dev) -- 2026-12-01 -- Score 8.8/10
Scope: `creating-a-wagmi-ui-for-your-contract` (incremental), diffed against dev.

Fixed (critical): `[Sepolia](https://sepolia.dev/)` link text had been dropped to plain `Sepolia` in install step 1 (dev already lacked it); restored from English.

## PR #20029 (intl/pending-dev) -- 2026-11-30 -- Score 8.4/10
Scope: `page-courses.json` (new, 4668 keys), 30 other JSON namespaces, 63 md pages (incl. new 7702 guide, short-abi, ai-trading-agent, downsizing, grants, security), changed lines only. Scripted sweeps and gates as for ar (verify-structure, ICU, tags, isolates, MDX compile of all md): clean apart from the items below.

**Fixed in this branch:**

- prediction-markets: English `description` frontmatter (known-patterns #120) translated.
- `پتہ` + postposition -> oblique `پتے` on 127 changed lines (courses 119, glamsterdam, wallet, web2-auth, transfers, 7702 guide).
- `اسمارٹ` -> tree form `سمارٹ` (courses 39, security, wallet-descriptions, 7702 guide).
- `لین دین کی فیس` -> `ٹرانزیکشن فیس` (courses x2, block-explorers, forks).
- 163 `page-courses.json` option labels lost a closing `۔` that English does not have.
- English dates/numbers in isolates: courses `May 7, 2025`; what-is-ethereum `July 2015`/`December 2025`; ai-trading-agent `October 23, 2026`; downsizing `November 22, 2016`; courses `3.6 million ETH`; 10-year `$123/$75 billion` -> `ارب`.
- short-abi: dev-correct `آپٹیمسٹک رول اپس`/`آپٹیمزم`/`آربٹرم` link text restored from Latin (4 sites); bare-`ABI` expansions collapsed (title line, `{#the-abi}` heading, one body line); `(EOA)` expansion and ungrammatical `بیرونی ملکیت کا اکاؤنٹ` -> `بیرونی ملکیت والے اکاؤنٹ`; word order in a code comment; lost closing `۔`.
- ai-trading-agent:757 list item 6 had its number inside a span and `USD</span>C` split -> real list item with `USDC` isolated.
- 7702 guide: `جے سن آر پی سی` -> `JSON-RPC`; `سمجھوتہ شدہ اکاؤنٹ` (compromised, KB #19115) -> `ہیک شدہ اکاؤنٹ`. `صفر ایڈریس` is the ETHGlossary form: kept.

**Open (warnings):**

- Numerals mixed in courses (`لیئر ۲`, `۱۸ دن` against Western digits elsewhere); `گھپلے` vs `اسکیم` for scam; `سکرین`/`اسکرین` split in alts.
- Latin `Uniswap Foundation`/`Arbitrum Foundation`/`EF Ecosystem Support Program` in grants (glossary: `یونی سویپ`, `آربٹرم`); `<strong>` doubled in what-is-ethereum governments-benefit-1/2 (cosmetic).
- English glosses added in mock-solidity and merkle tutorials (`(mock)`, `(inheritance)`, `(keyword)`); units left English in spans (`20-byte`, `49,152 bytes`).

## PR #19993 (intl/pending-dev) -- 2026-11-28 -- Score 8.4/10
Scope: 14 developer tutorials (all-you-can-cache, app-plasma, clear-signing, erc20-annotated-code, erc20-with-safety-rails, monitoring-geth, reverse-engineering, run-node-raspberry-pi, secret-state, server-components, stealth-addr, token-integration-checklist, uniswap-v2-annotated-code, yellow-paper-evm), changed lines only. Read 7 diffs (all-you-can-cache, run-node, clear-signing, yellow-paper, uniswap word diff, reverse-engineering, token-integration). Scripted sweeps (U+3002/U+2060/CJK/Cyrillic/Indic, SPDX, span/isolate balance, anchors, components, link targets, English months/units, `(ABBR)` against English, transliterated tool names, `پتہ`+postposition, `لین دین`, `اداکار`) clean apart from the items below.

**Fixed in this branch:**

- all-you-can-cache:49 file name `` `کیشے.sol` `` -> `` `Cache.sol` `` (the link target is `Cache.sol`; verify-structure `inline-code` warning).
- Hybrid `Optimism گورلی` x3 (:773, :796, :817) -> `<span dir="ltr">Optimism Goerli</span>` (#44).
- token-integration-checklist:73,74 Slither `سلدر` -> `<span dir="ltr">Slither</span>` (#113).
- yellow-paper-evm:20 `<span dir="ltr">September 2022</span>` -> `ستمبر 2022`.
- yellow-paper-evm:47 semantic inversion: `non-volatile` storage rendered `غیر مستحکم (non-volatile)` (the word used for volatile memory two paragraphs earlier) -> `پائیدار (non-volatile)`.
- run-node:94,106 LTR spans split across a parenthesis (`<span>9000 (TCP</span> اور <span>UDP)</span>`) -> `<span>9000</span> (<span>TCP</span> اور <span>UDP</span>)`.
- Oblique case before a postposition: token-integration-checklist:16,69,98 x2 `پتہ پر`/`پتہ کی` -> `پتے`; run-node:148 `اپنے پتہ سے` -> `اپنے پتے سے`.

**Open (warnings):**

- uniswap: English glosses added where English has none (`(destination)`, `(square root)`, `(pair exchanges)`, `(pairs)`, `(volatile memory)`, `(chain identifier)`, `(approve)`); `لیئر ۲ (L2)` expansion kept from dev; `تبادلہ` used for both swap and exchange.
- yellow-paper: `(PoW)`/`(PoS)` parentheticals and `(Boolean)` glosses; `غیر مستحکم` also used for volatile memory (L39, L53; `عارضی` is closer); `لفظ میں خالی جگہ` at L41 is clipped.
- all-you-can-cache: units left English in spans (`100 bytes`, `22100 gas`, `256 bit`); Arabic-kaf `لامركزی` at erc20-annotated-code:30 (glossary data, #71).
- run-node: `میمونک فریز (mnemonic phrase)` gloss; `ہم منصبوں` for peers; untranslated image alt text in 3 files (pre-existing).

## PR #19983 (intl/pending-dev, run 46014807045) -- 2026-11-27 -- Score 8.2/10
Scope: 16 md pages (ethash, data-structures trio, frameworks, nodes-and-clients index/nodes-as-a-service/run-a-node, transactions, glossary, merge, privacy, statelessness, verkle-trees, supply), changed lines only; all diffs read. Sweeps clean (U+3002/U+2060/CJK, SPDX, isolates, span balance, Eastern-Arabic digits in identifiers) apart from below.

**Fixed in this branch:**

- English dates in `<span dir="ltr">`/isolates: merge:3 (`September 2022`), statelessness:10/33/91 (`September 2026`, `July 2025` x2), run-a-node:104-105 (`September 2026`, `July 2023`) -> `ستمبر`/`جولائی`.
- NaaS:288 `⩽ 1 sec` unit left English in the span -> `<span dir="ltr">⩽ 1</span> سیکنڈ`.
- Expansions of bare English acronyms (#112): `ایتھیریم ورچوئل مشین (EVM)` x2 (nodes-and-clients), `تھرڈ پارٹی ایپلیکیشن پروگرامنگ انٹرفیس (API)` and `پبلک ... (API)` (nodes-and-clients:124,126), `زیادہ سے زیادہ قابل اخراج قدر (MEV)` x4 (merge, nodes-and-clients) -> bare/dev forms.
- Tools re-transliterated on changed lines -> Latin (#113): OpenZeppelin SDK (frameworks:109), Geth in patricia-merkle-trie, NaaS:225 (Geth/Besu), run-a-node size table and notes, nodes-and-clients client tables and ~14 paragraph lines (Geth, Besu, Erigon, Nethermind, Reth, Lighthouse, Lodestar, Nimbus, Prysm, Teku).

**Open (warnings):**

- nodes-and-clients tables now carry `Mainnet, Sepolia, Hoodi` / `Beacon Chain` in Latin where dev had Urdu (matches English cells; native call).
- transactions:55,77 `مثالی` ("ideal") for "Example"; `Gwei` where English writes `gwei`.
- English glosses added where English has none: `(trie)`, `(opcodes)`, `(arguments)`, `(spec)`, `(draft)`, `(hexary trie)`, `(proving systems)`, `(bottleneck)`, `(cryptographic proof)`.
- `Capella` Latin vs `کیپیلا` elsewhere in merge; `(PoW)`/`(PoA)` parentheticals dropped; many `dir="ltr"` spans around `24/7` removed (cosmetic).
- Unchanged lines still transliterate clients (run-a-node:159-163, 244-308; nodes-and-clients paragraphs), so pages mix forms; Arabic-kaf `لامركزی` (#71) persists.

## PR #19979 (intl/pending-dev, run 45975411591) -- 2026-11-27 -- Score 8.5/10
Scope: 70 md pages + 18 JSON namespaces, incremental updates; changed lines only. Sampled 12 md diffs and ~100 JSON keys; scripted sweeps (U+3002/U+2060/CJK, English sentences, isolate balance, glossary-translit names, expansions) clean apart from the items below. Most `(l1)`/`(l2)` diffs are only the sanitizer's capital fix on expansions dev already had.

**Fixed in this branch:**

- English dates left in `<span dir="ltr">` -> Urdu: developers/docs/bridges:127-132, bridges:140, pectra and fusaka descriptions (`May 7, 2025`, `December 3, 2025`).
- `بدنیتی پر مبنی اداکاروں` ("malicious actors", film actors) -> `فریقوں` at zk-rollups (#106).
- `// SPDX-License-Identifier: MIT` translated to `// SPDX-لائسنس-شناخت کنندہ: MIT` inside two Solidity fences (interact-with-other-contracts:18,108) -> restored.
- Developer tools, clients and protocols re-transliterated on 23 changed md lines (Slither, Echidna, OpenZeppelin, Erigon, Nethermind, Nimbus, Lighthouse, Reth, Chainlink, Tellor, Starknet) -> Latin in `<span dir="ltr">` per #113. Reverses the #19556 choice (`سلدر`); policy now says developer tools stay Latin. MetaMask/Coinbase/Uniswap/Discord left.
- glossary.json `checkpoint-definition`: `(⁦12 seconds⁩)` / `(⁦32 slots⁩)` English units in isolates -> `⁦12⁩ سیکنڈ`, `⁦32⁩ سلاٹس`.
- ai-agents description: `غیر مرکزی مالیات (DeFi)` expanded where English has bare `DeFi` -> bare (#112).

**Open (warnings):**

- a-developers-guide-part-one: English glosses added where English has none (`(simulate)`, `(dependencies)`, `(denominations)`, `(helper methods)`, `(cents)`, `(tab completion)`); `<span dir="ltr">` dropped around Python/IPython/Web3.py.
- Person names in bridges further-reading now Latin spans (dev had `دمتری بیرینزون (Dmitriy Berenzon)`).
- zk-rollups heading `زیرو نالج رول اپس` vs body `صفر علم رول اپس`; `Devcon` Latin in devcon-mumbai while breadcrumb says `ڈیوکون`.
- Glossary data: `wrapped` = `ریپڈ` (reads as "rapid") in `wrapped-token-definition`, 8 sites; Arabic-kaf `لامركزی` still pervasive (#71).
- Untranslated image alt text in 17 files.

## PR #19973 (intl/pending-dev) -- 2026-11-26 -- Score 8.9/10
Scope: component-diagrams (5 new diagrams) and dev-tools descriptions (277 keys). 0 critical. Open: `لیئر ۱ (L1)` / `لیئر ۲ (L2)` first-mention expansions in 17 diagram values (#112; native numerals are the glossary form); `ZK-rollup` as `زیڈ کے رول اپ`; `لامركزی` with Arabic kaf in dev-tools (glossary data, #71). Western digits and `۔` full stops clean; bidi isolates wrap only Latin runs.

## PR #19946 (intl/pending-dev) -- 2026-11-26 -- Score 8.8/10
Scope: new `component-account.json` (42 keys) and 19 new `page-start.json` keys.

Fixed: `get-eth-description` `اپنے پتہ پر` -> `اپنے پتے پر` (glossary citation form not inflected). Open: `account-name-reserved` `کے لیے استعمال ہو سکتا ہے` reads as 'could be used for', not 'could pass for'; `account-sessions-hint` `یہ کبھی نہیں کہ` is clipped; `account-name-edit` `مدون کریں` for 'edit' (`ترمیم کریں`).

## PR #19902 (intl/pending-dev) -- 2026-11-25 -- Score 8.6/10
Scope: 7-8 re-translated pages (pos, portal-network, optimistic-rollups, zk-rollups, verifying, erc-721-vyper, SQL tutorial, glamsterdam), full PR review, sonnet agents.

Fixed: equivocating to dogla pan x2 (pos); follow-up fixed erc-721 L169 inversion, U+3002 x3, portal L17 Latin full stop. Open: actor as adakar (verifying), creation bytecode as takhliqi, burn as barn vs jalana, Western digits in prose; erc-1363 U+3002 pre-existing.

## PR #19815 (intl/pending-dev) -- 2026-11-24 -- Score 8.4/10
Scope: 12 re-translated dev-docs/roadmap pages with interactive diagrams + new `component-diagrams.json` namespace (933 keys), reviewed against English at PR head 86deeb25cd.

Fixed: peer-das caption swap (isolates preserved), transaction fee, builder and searcher across the MEV-Boost diagram, PoS in attestations description. Open: qadam vs marhala, polynomial, relay as `rileez`.

## PR #18868 (full pipeline import, 2026-07-22) -- 8.4/10 (lowest in fleet)
- CRIT (NOT hand-fixed, needs pipeline re-pass): `gaming/index.md` -- two whole sections (`## Gaming on Ethereum`, `## Ethereum's gaming ecosystem overview`) verbatim English between translated sections. `developers/tutorials/yellow-paper-evm/index.md` -- ~half the explanatory prose (sec 9, 9.3, 9.4, 9.4.2, 9.4.3, Opcode cost, Expanding memory cost) left English. Block-matching coverage gap, not laziness.
- WARN: "trade-off" -> تبادلہ (glossary's *swap* term) on single-slot-finality; zkEVM correctly used سمجھوتہ. Prefer سمجھوتہ / loanword ٹریڈ آف.
- WARN: pattern 29 ExpandableCard `title="Why can't we have SSF today?"` untranslated (fleet-wide, English-source `title= "` extraction gap -- not ur-specific).
- WARN: secret-leader-election title uses لیڈر (loanword) vs glossary خفیہ انتخابِ قائد (قائد). Low severity.
- WARN (recurring, fleet-decision): written-out English dates (`1st March 2023`, `May 7, 2025`) and Western digits in prose vs the ur native-numeral convention. Consistent across the roadmap set; same note as PR #18772.
- Clean: no semantic inversions, near-perfect glossary compliance (MEV expanded correctly), names transliterated to Nastaliq, domains Latin, register consistent.

## PR #18772 (community-stories.json, 2026-07-10) -- 9.1/10
- CRIT fixed: bidi-isolated untranslated "March 2020" in story-dorgo-eth -> مارچ 2020 (Western digits kept, matching the file's other years). Same artifact as ar -- grep English month names on every RTL import.
- WARN (unfixed): numeral-style inconsistency -- Western 2021/400 vs native ۵/۸ in prose; ur convention doc prefers native numerals for prose but the file is mixed; left as-is pending a fleet decision.
- LRI/PDI bidi isolation marks all correctly paired across 26 keys.

## PR #18925 (privacy roadmap + 2 video transcripts) -- 2026-07-27 -- 9.8/10 (after repair)

**Repaired via scoped pipeline re-run, not by hand:** `roadmap/privacy/index.md` arrived truncated at 41% (57 of 136 lines, 2 of 6 sections), ending mid-sentence on a leaked `<HTML-PLACEHOLDER-LINK-d08112` — an MDX build-breaker — and carried `EIP-۸۱۴۱` (Eastern-Arabic numerals) in an identifier at L52. Re-dispatched `intl-pipeline.yml` with `target_path=public/content/roadmap/privacy/index.md`, `target_languages=ur`, `mode=full`; result is 135 lines, all 6 headings, no placeholder, no numeral corruption. Truncation is missing *content* — regenerate it, never hand-translate.

**Clean on re-review:** no glossary deviations, no negation flips across a very negation-dense FOCIL Q&A, formal آپ register consistent. The historical `trade-off` polysemy trap (تبادلہ/swap) is correctly rendered سمجھوتہ here — an improvement over prior reviews.

**Note:** Eastern-Arabic numerals in ordinary prose (`لیئر ۲`, `۱۰، ۱۲`) are correct Urdu convention. Only ASCII-digit corruption *inside* EIP-/ERC- identifiers is a defect.

## PR #18937 (intl/pending-content-translation-program-remove-recruitment-pages) -- 2026-07-29 -- Score 6/10 pre-fix
- The `mode=full` regeneration of `translators-guide/index.md` introduced **five oblique-case errors** that dev did not have (ترجمہ/صفحہ where ترجمے/صفحے is required before a postposition), including the frontmatter title and the `{#translating-metadata}` heading. All hand-fixed in this branch.
- **Quotation-mark demonstration broken**: the run translated the Latin sample text inside the directional quote glyphs (`„example text“` -> `„مثالی متن“`), which bidi-reverses the glyphs and destroys the thing being demonstrated. Restored to Latin, matching zh/ja and dev. Any locale reviewing this section should check the sample stays Latin.
- `<span dir="ltr">` was wrongly wrapped around the Arabic word إيثيريوم (RTL text in an LTR isolate). Removed.
- Heading/body split on وین vs واوین resolved toward واوین (the standard plural).
- Not patched, logged as judgment calls: the Capitalization sub-heading coinage (dev's term was better but broke the section's Urdu-term-first pattern), and `dir="ltr"` spans dropped from `(dd/mm/yyyy)` / `(dapps)` / `(PoW)` / `(PoS)` -- strong-LTR tokens that render fine unisolated, and the file's net span coverage rose 63->67.
- Genuine wins from the same run: 7 legacy U+2066/U+2069 isolate characters replaced with proper `<span dir="ltr">` markup, and a dropped "of Ethereum" restored to match the source.

## PR #18942 (intl/pending-dev) -- 2026-08-05 -- Score 8.8/10
Scope: accounts `CREATE2` + `page-app-descriptions`/`page-apps`/`page-developers-tools-descriptions`/`page-values`.

**Fixed in this branch:**

- #43 blank line before `{#validators-keys}` restored
- #44 `Arbitrum One` de-hybridised in `app-session-description`
- `app-tornado-cash-description` `لین دین` -> `ٹرانزیکشنز` (ETHGlossary reserves the transliteration for signed transactions and names `لین دین` as the form to avoid)
- Arabic kaf U+0643 -> Urdu keheh U+06A9 in the 4 PR-introduced strings that inherited the file's misspelling of `لامرکزی`

**Open (native call needed):**

- `تخلیقی کوڈ` for "creation code" reads as *creative* code — the same phrase this locale uses in `app-art-blocks-description`. The sense is initcode/constructor bytecode; prefer `کریئیشن کوڈ`.
- 36 pre-existing Arabic-kaf `لامركزی` instances remain in out-of-scope strings; only the 4 PR-introduced ones were corrected. Needs a locale-wide character sweep.
- `سکرین شاٹ`/`سکرین شاٹس` in `page-apps.json` vs this locale's `اسکرین` elsewhere.

**Notes:**

- The accounts markdown follows the file's existing convention of leaving backticked identifiers unwrapped while `<span dir="ltr">` handles bare Latin runs — RTL handling is internally consistent.
- The `page-values` reword improved intra-file consistency (`بھروسہ`/`ٹول` now align with the FAQ strings).

## PR #19015 (intl/pending-dev) -- 2026-08-10 -- Score 7.5/10 (pre-fix)

- Scope: 11-12 files (8-9 markdown + common / learn-quizzes / page-what-is-ethereum JSON). Fleet avg 8.4.
- `actor` -> `فریق` (was اداکار, film performer). Open: the glossary-AVOID form `لین دین` for "transaction fee" in 4 sites across 2 files (`ٹرانزیکشن فیس` is correct and used elsewhere in the same doc); `وٹالک بوٹیرن` vs the corpus-standard `وٹالک بوٹرین` in 4 sites; brand transliterations (Optimism/Arbitrum/ZKsync/Coinbase/PayPal) left Latin in the two JSON files. **No truncation, untranslated chunks or Eastern-Arabic numerals this run** -- ur's historical failure modes were all absent.
- Fleet-wide items fixed in this branch for every locale: the `<p></p>` MDX build-breaker (8 locales), the `.pdf` autolink corruption (#50), the deleted `{#will-my-smart-contracts-change}` FAQ section (#32), the missing `<QuizWidget>` component (#49), and the two stale glamsterdam prose clauses (#51 -- `Q4 2026` and the stakers/liquidity sentence).

## PR #19076 (intl/find-wallet-translations) -- 2026-08-14 -- Score 9.5/10

Scope: `page-wallets-find-wallet.json` only -- 47 added keys (persona hero copy + a new `page-find-wallet-fee-*` disclosure cluster), 1 changed (`persona-legend` filter -> browse), 5 removed. Fleet avg 9.35.

**Fixed in this branch:** none -- no critical issues.

**Open (native call needed):**

- `fee-qualifier-free-under-fox-discounts` -> `کے تحت` is the abstract "pursuant to" sense (`قانون کے تحت`), not a numeric threshold; prefer `{usd} سے کم پر مفت`. Warning not critical because `مفت` + an amount still steers the reader correctly.
- `results-label` -> `دریافت شدہ والیٹس` reads as "discovered wallets"; for a results counter, `ملنے والے والیٹس`.
- `fee-free-tier-plans` -> `ادا شدہ پلانز` reads as "plans that have been paid" rather than paid tiers.

**Notes:**

- Isolates verified: 47 U+2066 / 47 U+2069, zero unbalanced. Applied inconsistently WITHIN single strings -- `{usd}`/`{percent}` isolated while the adjacent `{value}` is bare. No rendering break; pick one convention.
- `L2s` correctly Latin here while the file elsewhere says `لیئر ۲` -- the Latin form is right per the always-Latin rule, so the PRE-EXISTING keys are the outlier.
- All 14 glossary terms exact including the hard ones (`ٹرانزیکشن` not `لین دین`, `پل` for bridge, `تبادلہ` for swap).

## PR #19115 -- staking redesign (6 MD + 1 JSON), 2026-08-19

**Score: 7.6/10** (fleet avg 7.8 -- lowest recorded in this series; the gap is structural, not linguistic)

Ungrammatical `نہیں گی۔` opening 4 of 5 dvt FAQ answers. `سمجھوتہ` doing double duty for trade-off (correct) and security compromise (wrong) across 4 sentences, one inverting agency. Eastern-Arabic digits inside 2 JSX title attributes. English dates bidi-isolated (#18772 recurrence) and `اداکار` (#19015 recurrence). U+2066 LRI wrapping pure-Urdu frontmatter. `پتہ`+postposition oblique-case error at ~50 sites.

Fleet-wide defects also present in this locale (see known-patterns #60-64): heading-anchor rotation in `run-a-node`, reverted `<Card title>` attributes, untranslated image alt text, and the `</ExpandableCard>` -> `</ButtonLink>` MDX breaker. All repaired in this PR.

## PR #19034 (intl/pending-dev) -- 2026-08-20 -- Score 7.8/10
Scope: new `page-open-source.json` (228 keys) + retranslated `community/research/index.md`, plus 3 single-key JSON changes. Fleet avg 8.67, median 8.80.
**Fixed in this branch:**

- Untranslated English month: `⁦August 2023⁩` -> `اگست ⁦2023⁩`. Recurrence of the class fixed in #18772 and #19115.

**Open (native call needed):**

- **Arabic kaf U+0643 in `لامركزی`, 7 PR-added sites + 1 in `common.json`: verified but deliberately NOT fixed here.** Orthographically Urdu wants keheh U+06A9, but tree-wide counts are 646 kaf vs 186 keheh -- the defective form is dominant 3.5:1. Patching 8 sites moves 646->638 and increases intra-tree inconsistency. Correct action is upstream: normalize the ETHGlossary `decentralized` ur entry, then one tree-wide codepoint sweep.
- MEV expansion regression: `میکسیمل ایکسٹریکٹ ایبل ویلیو` (1 site) replaced `زیادہ سے زیادہ قابلِ اخراج قدر` (11 sites).
- `روبسٹ انسیٹوز گروپ` -- garbled transliteration dropping the ن of *-cen-*.
- U+2066 LRI wrapping pure-Urdu frontmatter title/description (KB #64).
- Numeral system split within one new file: `۲۰۰۹` vs `1990`.

## PR #19142 (intl/pending-devcon-banner) -- 2026-08-21 -- Score 9.9/10
Scope: new `component-devcon-banner.json` (6 keys). Fleet avg 9.9.

**Fixed in this branch:**

- `Devcon` -> `ڈیوکان` in `title` and `subtitle`, with the bidi isolates re-wrapped (pair around the name removed, pairs around `8` and `10%` kept). Verified balanced 4/4, NFC-clean. Derived form (Gemini 3.1 Pro): retroflex ڈ, و for English "v" per standard Urdu tech transliteration (cf. `ویڈیو`). Consistent with 6.3's instruction to transliterate aggressively in Nastaliq. `logo-alt` stays Latin.

**Notes:**

- Western numerals retained. 6.3 mandates native Eastern Arabic-Indic numerals for ur *prose*, but does not carve out UI the way the bn rule does, and 7.5 says default conservative when the surface is ambiguous. The tree is overwhelmingly Western anyway (`src/intl/ur` 4547 Western vs 423 native), so this is a pre-existing tree-wide gap, not a defect introduced here.

## PR #19326 (intl/pending-dev) -- 2026-09-28 -- Score 8.2/10

Scope: `developers/docs/accounts/index.md`, `smart-contracts/languages/index.md`, `smart-contracts/testing/index.md`, `src/intl/ur/page-apps.json`. 16 critical, 18 warnings. Brand 9/10 | Technical 7/10 | Semantic 8/10 | Consistency 7/10 | Tone 10/10. Fleet average 8.1 across 24 locales.

**Fleet-wide patterns (see known-patterns #79/#80):**

- Translated Geth/`clef` console output: ur affected on the full block; restored byte-exact from the English source. 17 of 24 locales hit.
- Whitehat parenthetical at `testing/index.md:245`: **regression introduced by this PR**; fixed.
- Bare-acronym over-expansion in `page-apps.json`: collapsed to the ETHGlossary short form; **DEX** left expanded, ur has no bare short form in the `ui`/`tag` context.
- Trailing newline stripped at EOF by this run's writer; restored. Cosmetic only, no gate was checking it.

**Fixed in this branch (ur-specific):**

- `لین دین` -> `ٹرانزیکشنز`; the glossary entry names the former as the form to avoid (recurrence of #18942/#19015)
- `C++` (1 site) and `Yul+` (8 sites) un-isolated in RTL prose, rendering as `++C` / `+Yul` -> wrapped in the file's existing `<span dir="ltr">`
- whitehat parenthetical: ur was the inverted case, a stray extra `)` rather than a dropped one

**Deliberately not fixed:**

- `Ethers.js` -> `ethers.js`: false positive, the English source itself reads `ethers.js`
- `لامركزی` Arabic kaf: matches the glossary entry verbatim; per #19034 this is upstream plus a tree-wide sweep
- frontmatter LRI wrap: a no-op at render time since the isolated run is all strong-RTL, so it belongs in the sanitizer, not a hand edit



## PR #19357 (intl/pending-dev, full sweep) -- 2026-09-30 -- Score 8.2/10

Scope: full sweep, ~191-198 files. Sampled for idiom: largest prose diffs; glossary triage over scripted candidates restricted to changed lines.

**Fixed in this branch:**

- `page-find-wallet-private-transactions-desc` restored from the pre-rename `page-find-wallet-privacy-desc` value (shipped in English fleet-wide, known-patterns #81).
- English months/"million" inside isolates: open-access argentina/myanmar/ukraine references + `emergency-description-2`; fusaka:138 February/September -> `فروری`/`ستمبر`, `⁦$60⁩ ملین`.

**Open (warnings):**

- Not fixed (unchanged lines): `ڈینکون` x7 vs glossary `ڈینکن`.
- zk-rollups `آپٹیمسٹک` vs `آپٹمسٹک` drift; `18 days` untranslated; `انخلا` for bank withdrawals.

## PR #19474 (intl/pending-dev, /organizations namespaces) -- 2026-10-14 -- Score 8.2/10

Scope: full PR diff, ~27 files (8 new page-organizations*.json, common.json, small MD href/EIP updates). Label/meta acronym trim applied fleet-wide (known-patterns #86).

**Fixed in this branch:**

- `Arbitrum One` hybrid -> isolated Latin; wallet `بٹوے`/`والٹس` -> `والیٹس` x4; address `ایڈریسز` -> `پتے`; onchain transaction `لین دین` -> `ٹرانزیکشنز` x4; garbled `(l2)s`.
- English left in isolates: `October 2025` -> `اکتوبر 2025`, `$187 billion` -> `$187 ارب` x2, `24h`/`12-month` in DEX stat label.

**Open (warnings):**

- Three L2 forms; Robinhood/Morpho script drift.

## PR #19486 (intl/pending-dev, networks quarantine release) -- 2026-10-15 -- Score 8.4/10

- Fixed: `EF Blog` -> `EF بلاگ` (2x, regression); `Chain Platform`/`Google Cloud` restored to Latin inside `dir="ltr"` spans.
- Open: `ہم مرتبہ افراد` adds "persons" to peers; "you write" dropped L29; `آپٹیمسٹک` spelling split.

## PR #19556 (intl/pending-dev, run 39679413921) -- 2026-10-21 -- Score 7.8/10

Scope: 26 files (smart-contracts/security + app-plasma retranslations, prediction-markets, scam-token-tricks, new `page-wallet-descriptions` / `component-catalog-item`, founders/stories JSON).

**Fixed in this branch:**

- `page-founders-tag-{accelerator,events,mentorship}` restored from dev (#81)
- security:3 Ethereum transliterate (`محفوظ ⁦Ethereum⁩ سمارٹ` -> `محفوظ ایتھیریم سمارٹ`)
- security:9 Ethereum transliterate (`[Ethereum](/)` -> `[ایتھیریم](/)`)
- security:13 Ethereum transliterate (`یہ گائیڈ Ethereum ڈیولپرز` -> `یہ گائیڈ ایتھیریم ڈیولپرز`)
- security:500,506,510,512,526,544 Web3 always_latin (`ویب 3` -> `Web3`)
- security:102 Optimism transliterate (`[Optimism]` -> `[آپٹیمزم]`)
- security:118 Slither transliterate (`Mythril اور Slither` -> `Mythril اور سلدر`)
- security:566 Slither transliterate (`<span dir="ltr">Slither</span>` -> `سلدر`)
- security:226,482 OpenZeppelin transliterate (`[OpenZeppelin Contracts]` -> `[اوپن زیپلن کنٹریکٹس]`)
- security:496 OpenZeppelin transliterate (`[OpenZeppelin]` -> `[اوپن زیپلن]`)
- security:486 ConsenSys transliterate (`[ConsenSys Diligence]` -> `[کنسینسس ڈیلیجنس]`)
- security:532 ConsenSys transliterate + English title (`[ConsenSys: Smart Contract Known Attacks]` -> `[کنسینسس: سمارٹ کنٹریکٹ کے معلوم حملے]`)
- security:550 ConsenSys transliterate + English title (`[ConsenSys: Ethereum Smart Contract Security Best ` -> `[کنسینسس: ایتھیریم سمارٹ کنٹریکٹ سیکیورٹی کے بہتری`)
- security:11 English in LTR span (`<span dir="ltr">$1 billion</span>` -> `<span dir="ltr">$1</span> بلین`)
- security:23 untranslated English (`<span dir="ltr">externally owned accounts (EOAs)</` -> `بیرونی ملکیت والے اکاؤنٹس (EOAs)`)
- security:267 untranslated English (`کسی externally owned account (EOA) سے` -> `کسی بیرونی ملکیت والے اکاؤنٹ (EOA) سے`)
- security:27 heading reverted to English (`#### Ownable pattern {#ownable-pattern}` -> `#### Ownable پیٹرن {#ownable-pattern}`)
- security:25 untranslated bold terms (`**Ownable pattern** اور **role-based control**` -> `**Ownable پیٹرن** اور **رول پر مبنی کنٹرول**`)
- app-plasma:1228 split L2s bidi span (`L<span dir="ltr">2s</span>` -> `<span dir="ltr">L2s</span>`)
- scam-token-tricks:82 English date (`<span dir="ltr">May 19th, 2023</span>` -> `19 مئی 2023`)
- issuance:87 English month (`<span dir="ltr">September 2022</span>` -> `ستمبر <span dir="ltr">2022</span>`)
- security: `اسمارٹ کانٹریکٹ`/`کانٹریکٹ` -> `سمارٹ کنٹریکٹ`/`کنٹریکٹ` restored (196 sites)

**Open (native call needed):**

- developers/docs/smart-contracts/security/index.md:29, 33, 134, 136, 142, 150, 218, 262, 26: "address" spelled differently from the glossary (dev had پتہ 20 times; the glossary rule is "translate") (`ایڈریس` -> `پتہ` / `پتے` (inflect)`)
- developers/docs/smart-contracts/security/index.md:7, 35, 202, 214, 216, 444, 452 (9 uses): "decentralized" spelled differently from the glossary (dev had لامركزی; the glossary rule is "translate") (`ڈی سینٹرلائزڈ` / `ڈی سینٹرلائز` -> `لامركزی` / `لامرکزی بنانا`)
- 15 warnings in the PR review (see the PR #19556 review body).

**Summary:** Most files are clean and follow the glossary. The score is pulled down by security/index.md, which was translated again in full because of two English link changes and undid dozens of correct dev forms. Restoring that file from dev and re-applying the two links fixes most of the critical list.

## PR #19568 (intl/pending-dev) -- 2026-10-22 -- Score n/a (2 files)
Scope: 6 repaired developer tutorials (hello-world, mint/view/write NFT series, sending-transactions, using-websockets), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- None

**Notes:**

- 4 tasks quarantined (unescaped `dir="ltr"`; #94). Warning: `ٹیسٹ نیٹ` vs glossary `آزمائشی نیٹ ورک`.

## PR #19608 (intl/pending-dev, run 1023-1817) -- 2026-10-23 -- Score 9.4/10
Scope: how-to-write-and-deploy-an-nft (released from quarantine and fully reworked) and hello-world (small edit). Changed lines only.

**Fixed in this branch:**

- how-to-write-and-deploy-an-nft:58-67: the `json` response block was duplicated and placed after the next paragraph, and the old indented line was left in (known-patterns #93)

**Notes:**

- The testnet drift from #19568 is fixed (`آزمائشی نیٹ ورک`). The `console` fence is correct. Code matches English byte for byte, and all 124 `dir="ltr"` spans are balanced.
- 3 tasks were still quarantined after the second attempt (#94).

**Open (warnings):**

- nft:274 comment translates `PRIVATE_KEY` as `نجی کلید` while keeping `API_URL` in Latin
- nft:348 `دلائل` (arguments in the debate sense) is used for function arguments; prefer `آرگیومنٹس`/`پیرامیٹرز`
- nft:342 `مثالیں` (examples) is used for object instances; prefer `انسٹینسز`
- nft:226, 290 `ماحولیاتی` (ecological) is used for env file/variable; prefer `انوائرنمنٹ`
- The step-6 heading and the word for installation differ between hello-world and the NFT tutorial

## PR #19803 (intl/pending-dev) -- 2026-11-16 -- Score 9.0/10
Scope: 2 repaired developer tutorials (develop-and-test-dapps-with-a-multi-client-local-eth-testnet, how-to-use-echidna-to-test-smart-contracts), changed lines only. creating-a-wagmi-ui-for-your-contract was quarantined at the gate in all 24 locales (known-patterns #97). Scores are for the PR's initial state.

**Fixed in this branch:**

- echidna:16/602 `Echidna 2.3.3` / `Echidna 2.3.0` left Latin inside the ltr span; glossary transliterates -> `ایکڈنا <span dir="ltr">2.3.3</span>` (critical)
- multi-client:99/163 dropped token noun made `1000 منٹ` read as "1000 minutes" -> `1000 ٹوکن منٹ`
- echidna:317 heading lost its `(assert)` clarifier vs dev -> restored

**Open / notes:**

- echidna:66 `نامانوس` (unfamiliar) for invalid; multi-client:205 `متضاد` (contradictory) for heterogeneous -- both pre-existing wording on changed lines, native call

## PR #19901 (intl/pending-dev) -- 2026-11-25 -- Score 9.4/10
Scope: gas page, translation-program page, page-developers-index.json (3 files), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- Gas page inline code spans restored to English (known-patterns #101 recurrence)
- Only the two formula spans at gas L44 and L69 needed restoring (the review agent reported none).

**Open / notes:**

- `paused` lost its temporary sense (translation-program:29).
- `page-developers-index.json` lost its final newline vs dev (matches en; cosmetic)
