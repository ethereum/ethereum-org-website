# Arabic (ar) Translation Review Findings

## PR #20149 (intl/pending-dev, run 48535798672) -- 2026-12-10 -- Score 8.0/10
Scope: new `page-security*.json` x4 (read in full), `common` 1 key, `page-apps` privacy/BN254 keys, `page-community-support`, `page-values`, and the md `scams`, `misconceptions`, `roadmap/security`, `quantum-resistance`. verify-structure (0), key/ICU/tag parity, U+3002/U+2060/CJK/Cyrillic/native-digit sweeps, MDX compile and an English-identical-value sweep clean. First run with #20129/#20119: no value left identical to English in the incremental JSON; the new namespaces carry one added gloss (`(Deepfake)`).

**Fixed in this branch:**

- English dates/currency in isolates: `July 2015`, `May 2023`, `November 2026`, `December 2, 2026`, `$1.5 مليار دولار` x2 (#123); `ETH2` token name x3 (`إيث 2`).
- Password manager rendered `برنامج/برامج إدارة كلمات المرور` x8 in `page-security-online`; the other namespaces and the tree use `مدير كلمات المرور` -> unified.
- `quantum-safe` as `آمنة كميًا`/`الآمنة كمومياً`/`المقاومة الكمومية` -> `مقاومة للحوسبة الكمومية` (glossary `مقاومة الحوسبة الكمومية`); `شبكات التدريب` -> `شبكات الاختبار`; `من المفترض` clause repaired; `(Deepfake)` removed; `الهدايا المزيفة` -> `الهدايا المجانية المزيفة` (giveaways); `لماذا يعتبر الأمان مهماً` -> `لماذا الأمان مهم` (matches the card and pathway strings).
- `Surveillance Self-Defense`, `Security in a Box`, `Front Line Defenders`, `Privacy Guides` back to Latin (dev precedent).
- Drift restored to dev: `scams` steps 3-4 and `مقدمة` (3 lines); `roadmap/security` heading/title/button/bold label (`المقاومة الكمية`, `هل تستطيع الحواسيب الكمومية...`); `quantum-resistance` bullets 1 and 3, the `ECDSA` heading, `J*`/`L*`/`M*` rows (the run had added `ما بعد الكم (PQ)` long forms), `بالكامل`; the `scams`/`misconceptions` DocLink text aligned to the JSON title.

**Open (warnings):**

- `الكود البرمجي` (page-security), `التعليمات البرمجية` (ethereum) and `كود` (scams) for "code"; `المدققين` for auditors (validator term) in `page-security` description-2; `حصة التخزين` for "staked" is clumsy; tanween style mixed (`مهماً` and `مهمًا`) across the four files.
- `(pig butchering)` Latin back-gloss kept; `Coinbase`/`Binance`/`Telegram`/`Discord` still transliterated on unchanged `scams` lines 77, 100; unchanged `quantum-resistance` English month spans (`March 2026`, `February 2026`, `August 2024`, `January 2026`, `April 2026`) on dev lines.

## PR #20091 (intl/pending-dev, run 47443355100) -- 2026-12-04 -- Score 8.6/10
Scope: `glossary-tooltip.json` (122 new terms and definitions, 244 values) and `component-account.json` (4 new keys), changed values only. verify-structure, ICU/tag parity, number parity against English, U+3002/U+2060, script and Mainland/Taiwan-term sweeps, ETHGlossary and `glossary.json` term comparison. `component-account.json` clean everywhere.

**Fixed in this branch:**

- Dropped added `(API)`, `(EVM)`, `(EIPs)`, `(DAO)`, `(L1)`/`(L2)` (#142); `Keccak-256` and `Ethash` restored to Latin (#141).

**Open (warnings):**

- Latin back-glosses (`Decentralized Science`, `Directed Acyclic Graph`, `nonce`, `little-endian`); pre-existing `wei-definition` carries an `<a>` English lacks (the one `verify-structure` error, on dev too).

## PR #20060 (intl/pending-dev, run 46990864210) -- 2026-12-02 -- Score 8.8/10
Scope: web3, glamsterdam, building-on-ethereum-in-2026 and 7702 pages, changed lines only. verify-structure (only the pre-existing 7702 inline-code warnings), MDX compile, U+3002/U+2060/CJK/Cyrillic sweeps, numbers/dates/gas figures against English (Oct 6, Dec 15 19:12:24 UTC, epoch 143,616, 200M/150M, 120 GiB, 24 to 64 KiB) clean.

**Fixed in this branch:**

- web3 `metaTitle` left English (#132) -> `ما هو ويب 3 ولماذا هو مهم؟` (`ويب 3` is now the ETHGlossary form, English moved to lowercase `web3`).
- English dates left in spans: glamsterdam:18 (`October 6, 2026`, `December 15, 2026 at 19:12:24 UTC`), building:66/78 and the older lines 16/22/40/42/44 -> Arabic months with LTR digit spans (#123).
- glamsterdam:16 `"Amsterdam"`/`"Gloas"` transliterated (`أمستردام`/`غلواس`) where dev kept the Latin codenames -> Latin in LTR spans.

**Open (warnings):**

- glamsterdam `الكتل الثنائية للبيانات` vs glossary `كتل البيانات`; `المصمم` for "modeled growth target"; `تدقيقها` -> `التحقق منها` drift on an unchanged sentence; ePBS `المكرس` (building) vs `المدمج` (glamsterdam).
- 7702: whole security section retranslated for one new link paragraph; result is cleaner than dev (Latin names, no added glosses) so kept, but `Safe`/`Alchemy`/`Ambire` lost their `dir="ltr"` spans.

## PR #20052 (intl/pending-dev, run 46909966003) -- 2026-12-02 -- Score 9.2/10
Scope: `component-diagrams.json` (vending machine, rollup cost, web eras, ZK door game), `page-courses.json` (6 lines), zero-knowledge-proofs and smart-contracts, changed lines only. verify-structure, ICU/placeholder/tag parity against en (all 146 new keys, full plural categories), isolate balance, stray-character sweeps and MDX compile clean. Glossary forms match (`مُثبِت`, `متحقق`, `شاهد`, `الكمال`/`السلامة` as dev, `تجميع`).

**Fixed in this branch:** none needed.

**Open (warnings):**

- `الكود` (`vending-machine-definition-rules`) vs `رمز` for code elsewhere.
- `L1`/`L2` expanded `طبقة 1 (L1)` in all rollup-cost values (glossary form, but heavy).

## PR #20029 (intl/pending-dev) -- 2026-11-30 -- Score 8.8/10
Scope: `page-courses.json` (new, 4668 keys), 28 other JSON namespaces, 58 md pages (incl. new 7702 guide, grants, privacy, glamsterdam, security; many alt-only), changed lines only. Scripted: verify-structure (0 new errors; gasless-token/maxeb heading counts and composability `/dao/` are pre-existing), ICU parse and placeholder/tag parity against en, isolate balance, MDX compile of all 119 RTL md files, U+3002/U+2060/CJK/Cyrillic sweeps: clean. courses read as a sample of 13 keys plus glossary term counts (`مُدَقِّق`, `التخزين`, `تجميع`, `رول أب متفائل` all glossary forms).

**Fixed in this branch:**

- prediction-markets: English `description` frontmatter (known-patterns #120) translated.
- English months/numbers in isolates: courses `May 7, 2025`, `May 2025`, `3.6 million ETH`; what-is-ethereum `July 2015`; merkle-proofs `March 2024`; 10-year `$123 billion`/`$75 billion` -> `مليار`.
- 10-year `page-10-year-nft-link-label` `رمز مرور عشر سنوات` (calque of "Ten Years") -> `«عشر سنوات من إيثيريوم»`.
- grants: `Uniswap` -> glossary `يونيسواب` (dev form).
- glamsterdam heading `(طبقة 1 (L1))` -> `(طبقة 1)` (English has no acronym).
- 7702 guide: `<span dir="ltr">23 bytes</span>` units -> `23 بايت`.

**Open (warnings):**

- grants rewrites the tree term `نظام ... البيئي` (230 uses) to `منظومة ... البيئية` (7); `منظومة` is also used in foundation and design-principles, so the tree is mixed.
- privacy: `<span dir="ltr">` wrappers dropped around Latin names (Raven, Kohaku, Spartan-WHIR, zkID, MACI, FOCIL), #109.
- courses: `إيثريوم كلاسيك` vs `إيثيريوم` in the same line (glossary form, left); some Latin units in spans (`20 days`-style) remain in tutorials.

## PR #19993 (intl/pending-dev) -- 2026-11-28 -- Score 8.5/10
Scope: 17 developer tutorials (ai-trading-agent, all-you-can-cache, app-plasma, clear-signing, downsizing-contracts, erc20-annotated-code, erc20-with-safety-rails, monitoring-geth, reverse-engineering, run-node-raspberry-pi, secret-state, server-components, short-abi, stealth-addr, token-integration-checklist, uniswap-v2-annotated-code, yellow-paper-evm), changed lines only. Read 7 diffs (ai-trading-agent, all-you-can-cache, reverse-engineering, run-node, secret-state, short-abi, clear-signing) plus a word diff of uniswap. Scripted sweeps (U+3002/U+2060/CJK/Cyrillic/Indic, SPDX, span/isolate balance, anchors, components, link order, English months, English units in spans, `(ABBR)` against English, transliterated tool names) clean apart from the items below. Glossary spot checks (overflow = تجاوز السعة, token = رمز مميز) match.

**Fixed in this branch:**

- English dates left in spans/link text: ai-trading-agent:539 (`October 23, 2026`), downsizing:16 (`November 22, 2016`), secret-state:50 and :704 (`April 2026`, `November 2023`, `April 2024`) -> Arabic months (recurrence of #18772/#19556).
- English unit in span: uniswap:380 `120 seconds` -> `120 ثانية`.
- Long forms added where English has bare abbreviations (#112): clear-signing `واجهة التطبيق الثنائية (ABI)` x12, `التكامل المستمر (CI)` x7, `طلب السحب (PR)` x3, `أداة سطر الأوامر (CLI)` x2, `الملف التمهيدي (README)` x2; short-abi `ABI` x5 (heading `{#the-abi}`, body) and `(EOA)` at :81; run-node:18 `ذاكرة وصول عشوائي (RAM)`; ai-trading-agent `(LLM)` x3 (:522, :986, :988; the heading and its two link texts keep dev's form).
- Tool re-transliterated: token-integration-checklist:73,74 `سليذر` -> `<span dir="ltr">Slither</span>` (#113).
- Hybrid `Optimism غويرلي` x4 in all-you-can-cache (:773, :796, :817) -> `<span dir="ltr">Optimism Goerli</span>` (#44).
- ai-trading-agent:810 `تغيير 29` lost the word "line" -> `تغيير السطر 29`.

**Open (warnings):**

- uniswap: `الدالة`/`الوظيفة` now mixed (37 `الوظيفة` vs 10 `الدالة`; the page and other tutorials use `دالة`); `طبقة 2 (L2)` expansion kept from dev.
- Glosses added where English has none: `(blobs)`, `(dapp)`, `(Checkout)`, `(commits)`, `(linter)`, `(replay attack)`, `(domain separator)`; yellow-paper `(PoW)`/`(PoS)`/`(EVM)` x2 each kept from dev; `(Boolean)` link text.
- Units left English inside spans (`100 bytes`, `256 bit`, `32 byte`, `24,576 bytes`, `22,100`); `launchpad` Latin where dev had `منصة الإطلاق`; ai-trading-agent `وقت كتابة هذا التقرير` ("this report") for "at time of writing".
- `إيثيريوم`/`إيثريوم` spelling mixed inside yellow-paper and reverse-engineering; `خارجياً` tanween style (short-abi, #19983 open item).
- Dropped `<span dir="ltr">` wrappers around Latin in run-node (98 spans to 4); untranslated image alt text in 4 files (pre-existing).

## PR #19983 (intl/pending-dev, run 46014807045) -- 2026-11-27 -- Score 8.6/10
Scope: 13 md pages (ethash, data-structures trio, frameworks, nodes-as-a-service, run-a-node, transactions, glossary, merge, statelessness, verkle-trees, what-is-ether/supply), changed lines only; all 13 diffs read. Sweeps (U+3002/U+2060/CJK/Cyrillic/Indic, SPDX, isolate and span balance, English months, expansions) clean apart from the items below.

**Fixed in this branch:**

- merge:3 frontmatter `⁦September 2022⁩` (English date left in isolates) -> `سبتمبر 2022`.
- nodes-as-a-service: `واجهة برمجة التطبيقات (API)` added where English has bare `API` at ~25 bullets (and bare `API` already on L28/L34) -> bare `API`; `(لآلة إيثريوم الافتراضية (EVM)، وTendermint)` and `17 سلسلة لآلة إيثريوم الافتراضية (EVM)` -> bare `EVM` (#112). frameworks:97 second-mention `EVM` expansion -> bare.
- Tools re-transliterated on changed lines -> Latin in `<span dir="ltr">` (#113): OpenZeppelin SDK (frameworks:109), Geth/Besu/Erigon/Nethermind/Reth in run-a-node table and both size notes, nodes-as-a-service:225, patricia-merkle-trie Geth console, verkle-trees Geth default.

**Open (warnings):**

- transactions: sanitizer-era tanween/case drift on changed lines (`سيكون هذا حساب مملوك خارجياً`, `إذا كان حساب مملوك خارجياً`, `وليس عقد`; accusative `حسابًا مملوكًا خارجيًا`/`عقدًا` required); `ـًا` -> `اً` style switch.
- English glosses added where English has none: `(terminal)`, `(beacon)`, `(blob)` (run-a-node), `(dapps)` (frameworks).
- frameworks:113 `أوبن زبلن SDK` and Geth in unchanged lines still glossary-transliterated, so the pages now mix forms.
- `الذي يُرغب في دفعها` (maxFeePerGas) drops the user as subject; ethash comment `ذو النهاية الصغرى` mis-cased.

## PR #19979 (intl/pending-dev, run 45975411591) -- 2026-11-27 -- Score 8.7/10
Scope: 72 md pages + 20 JSON namespaces (incl. 277 dev-tools descriptions), incremental updates; changed lines only. Sampled 12 md diffs and ~100 JSON keys; scripted sweeps (U+3002/U+2060/CJK/Cyrillic/Indic, English sentences, isolate balance, abbreviation expansions, glossary-translit names) clean apart from the items below.

**Fixed in this branch:**

- English dates left in `<span dir="ltr">` -> Arabic: developers/docs/bridges:127-132 (Sep 8, 2021 ... June 12, 2024), bridges:140 (July 5, 2022), roadmap/pectra description (`May 7, 2025`). Recurrence of #18772/#19556.
- `Robust Incentives Group` semantically translated (`مجموعة الحوافز القوية`) with no English kept at community/research:388 -> Latin (#69).
- `// SPDX-License-Identifier: MIT` translated to `// معرف ترخيص SPDX: MIT` inside two Solidity fences (interact-with-other-contracts:23,113): the compiler reads this comment -> restored.
- Developer tools and clients re-transliterated on 19 changed md lines (Slither, Echidna, OpenZeppelin, Erigon, Reth, Nethermind, Nimbus, Lighthouse, Chainlink) -> Latin in `<span dir="ltr">` per #113 (glossary forms were `سليذر`, `إيكيدنا`, `أوبن زبلن`...). MetaMask/Coinbase/Uniswap/Discord left as established consumer forms.
- ai-agents description: `التمويل اللامركزي (DeFi)` expanded where English has bare `DeFi` -> bare (#112).
- page-roadmap.json: `التمهيد لـ الدمج` -> `التمهيد للدمج`, `للـ مُدَقِّقين` -> `للمُدَقِّقين` (detached clitic).

**Open (warnings):**

- anatomy comments retranslated in full (~40 lines): `الكلمة المفتاحية` -> `الكلمة الرئيسية`, `uint` as `عدد صحيح موجب` (unsigned is not positive); tanween style switched `ـًا` -> `اً`.
- zk-rollups lost `<span dir="ltr">` around bare numbers (10, 16 gas); `لشحن الميزات` (about) calques "ship features".
- dev-tools descriptions repeat `واجهة برمجة تطبيقات (API)` x35, `(EVM)` x15, `(ABI)` x13 in every card (allowed on first mention per string, but heavy); added `(CI)`, `(EVM)` x3 in rust, `(NFT)` x4 in erc-721.
- Untranslated image alt text in 17 files (img-alt-untranslated); `June 18, 2022`/`January 8, 2022` still English at bridges/index.md:139,141 (unchanged lines).
- `Devcon` stays Latin in devcon-mumbai title/description while breadcrumb says `ديفكون` (#74).

## PR #19962 (intl/pending-dev) -- 2026-11-26 -- Score 9.3/10
Scope: `component-diagrams.json`, 257 changed keys (Merkle proof, optimistic rollup, base fee, Gasper finality, ZK-rollup diagrams), changed lines only.

Fixed: none needed. ICU binding, glossary forms (Casper FFG, aggregate/rollup terms) and bidi wrappers fine. Open: wrapper use is uneven (`{step}` isolated in gasper keys only); `كخلايا أيام {days}` word order.

## PR #19946 (intl/pending-dev) -- 2026-11-26 -- Score 9.2/10
Scope: new `component-account.json` (42 keys) and 19 new `page-start.json` keys.

Fixed: hard-coded Eastern digit `٠` in the `zero` branch of `wallet-cta`, `wallet-languages`, `apps-cta-count` -> `{countFormatted}` (ar numerals are Western). Open: none.

## PR #19902 (intl/pending-dev) -- 2026-11-25 -- Score 9.1/10
Scope: 7-8 re-translated pages (pos, portal-network, optimistic-rollups, zk-rollups, verifying, erc-721-vyper, SQL tutorial, glamsterdam), full PR review, sonnet agents.

0 critical. Open: slot as الفترات الزمنية vs خانة (glamsterdam), compiler مترجم vs مُصرّف, builder منشئي vs بُناة, dropped span dir=ltr wrappers in verifying (24 to 0), Ryuya Nakamura Latin in body but transliterated in author.

## PR #19815 (intl/pending-dev) -- 2026-11-24 -- Score 8.6/10
Scope: 12 re-translated dev-docs/roadmap pages with interactive diagrams + new `component-diagrams.json` namespace (933 keys), reviewed against English at PR head 86deeb25cd.

Fixed: nodes-and-clients English dates and Latin Mainnet/Beacon Chain cells restored to Arabic, slot/attestation/checkpoint glossary forms, Ethereum spelling in attestations description. Open: bytes untranslated in JSON, Verkle singular/plural, `الرمز` vs `الكود`.

> **PR:** #17105
> **Date:** 2026-03-17
> **Quality Score:** 5.2/10 (pre-fix)
> **Files reviewed:** 299 (excluding gaming)

## Glossary Terms (107 from EthGlossary API)

Key terms to verify in future reviews:
- proof-of-stake = إثبات الحصة
- proof-of-work = إثبات العمل
- consensus = إجماع
- smart contract = عقد ذكي
- validator = مُدقِّق (NOT عميل الإجماع, NOT المحقق)
- staking = التحصيص (NOT تجميد العملات, NOT المراهنة, NOT التخزين, NOT التوقيع المساحي)
- mainnet = الشبكة الرئيسية
- gas = الغاز
- node = عقدة
- state = حالة (NOT الدولة, NOT الجنسية, NOT الحكومية)
- block = بلوك (NOT حاجز)
- stablecoin = عملة مستقرة (NOT العملة التابعة)
- beacon chain = سلسلة المنارة
- rollup = الرول أب
- oracle = خدمة أوراكل

## Issues Fixed by Sanitizer

| Fix | Count | Details |
|-----|-------|---------|
| Brand garbles (GitHub) | 82 | "يجتبه" -> "غيت هاب" across 15 dev docs files |
| Brand garbles (Solidity) | 3 | "الصلابة" -> "سوليديتي" in Waffle tutorial tags |
| Duplicated tag values | 6 | "ERC-721ERC-721" -> "ERC-721" in 5 files |
| Crowdin boilerplate | 1 | Stripped from transactions/index.md |
| Stripped abbreviations | 2 | Restored (RWA) and (PoA) in frontmatter |
| Angle bracket escaping | 2 | Raw `<` before numbers |
| Inline block components | 18 | ai-agents, staking/solo |
| Heading anchor fixes | 3 | Junk text, non-ASCII IDs |
| LLM artifact tokens | 1 | `<bos>` stripped from how-to-translate |
| Link bracket fixes | 7 | Missing `[` in markdown links |
| Backtick fixes | 1 | Asymmetric pair |
| Bold/italic markers | 4 | Crowdin escaping |
| Tilde escaping | 3 | Prevent strikethrough |
| HTML tag collapsing | 5 | Match English structure |
| Blank line restoration | 2 | From English source |

## Issues Requiring Manual Review

### Critical (build-breaking or meaning-changing)
- **Igbo contamination:** page-roadmap.json ~60% in Igbo language
- **Semantic inversion:** what-are-apps/index.md says "Ethereum is centralized"
- **Romanized Arabic:** page-what-is-ethereum.json has Latin romanizations visible to users
- **Farsi text:** page-developers-docs.json has Farsi instead of Arabic
- **Broken MDX tags:** `<0>`/`</0>` in ai-agents, restaking
- **Broken ButtonLink:** payments/index.md

### High (semantic errors)
- **"State" polysemy:** "الدولة" (nation-state) in state-channels, statelessness, scaling -- should be "الحالة"
- **MEV as "SUVs":** mev/index.md interprets MEV as electric vehicles
- **Oracle as "fortune teller"/"sacred systems":** oracles/index.md severely corrupted
- **Validator as "consensus client":** glossary-tooltip.json
- **Block as "barrier":** both glossary files
- **POAP as "Consumer Protection Office":** glossary-tooltip.json
- **Liquid staking as "liquid mortgage":** community/research/index.md
- **Elixir page titled "Malaysian developers":** elixir/index.md
- **Meaningless titles:** gasper ("name for a system"), weak-subjectivity ("weak tool")

### Medium (untranslated content)
- 20+ files with substantial English paragraphs left untranslated
- Partial translations in: nft-minter, secure-development-workflow, using-websockets, pos/index.md, blocks/index.md, json-rpc/index.md
- Corrupted text in storage/index.md (romanized Arabic in Latin script)
- Multiple English sentences mixed into Arabic in community/get-involved

### Low (consistency)
- 6+ different Ethereum transliterations (needs standardization)
- 5 different staking terms (needs glossary alignment)
- Inconsistent oracle terminology
- "GitHub" garble now fixed but "Discord" and others need transliteration script

## Arabic-Specific Notes

- Arabic is RTL; formal Modern Standard Arabic (MSA) register maintained throughout
- Transliteration of proper nouns is standard practice: "Ethereum" -> "إيثيريوم"
- Glossary has "إيثريوم" (without extra ي) -- community may prefer either form
- Cross-script contamination detected: CJK characters (以, 太, 坊, 年, 月, 日) in translators-guide
- Arabic question mark (؟) used inconsistently vs Latin (?)

---

## PR #18418 (intl/pending-dev) -- 2026-06-16 -- Score 9.6/10

- 21 UI-string JSONs reviewed. 1 critical fixed: `glossary-tooltip.json` `wei-definition` leaked a sanitizer placeholder `<HTML-PLACEHOLDER-HTMLTAG-063f8a>` -> restored to `<a href="/glossary/#wei">` (pattern 22; pipeline fixed to prevent recurrence).
- Prior ar failure modes (Igbo/Farsi contamination, GitHub garble, "state"=nation-state, transliterated domains, semantic inversions) did NOT recur. MSA register consistent. Note: current ETHGlossary table now gives staking=التخزين and validator=مُدَقِّق -- translations follow the API (authoritative) over this file's older entries.

## PR #18772 (community-stories.json, 2026-07-10) -- 9.6/10
- CRIT fixed: story-dorgo-eth bidi-isolated untranslated "March 2020" -> مارس 2020. Same artifact existed in ur -- grep English month names in RTL files on every import.
- Ethereum/Bitcoin transliteration consistency was PERFECT across 26 entries (major improvement over PR #17105's 5-variant drift).
- Open judgment call: MoneyGram/Western Union kept Latin vs PayPal transliterated باي بال (both non-glossary; fleet-wide inconsistency, not fixed).

## PR #18937 (intl/pending-content-translation-program-remove-recruitment-pages) -- 2026-07-29 -- Score 8/10 pre-fix
- The `mode=full` regeneration of `translators-guide/index.md` **stripped the English Crowdin UI labels** from five instruction lines (`'إخفاء' (Hide)` -> `'إخفاء'`). Crowdin's interface is English-only, so the reader could no longer match the instruction to the button. Restored, wrapped in `<span dir="ltr">` per this file's own pattern rather than bare as dev had them.
- The terms-without-established-translations line invented `(PoW)`/`(PoS)` abbreviations not in the source and dropped the English glosses, leaving `التخزين` ("storage", a weak rendering of *staking*) with nothing to disambiguate it. Restored to full English glosses.
- Not patched: tashkeel dropped from ~6 passive verbs while others kept theirs (internally inconsistent but not wrong), and موضع -> وضع for "placement" (vaguer, not incorrect).
- Wins from the same run: `الأسماء الصحيحة` -> `أسماء الأعلام` (correct term for proper nouns), `نص الكتابة` -> `نظام الكتابة`, and three new LTR spans on the date-format examples.

## PR #18942 (intl/pending-dev) -- 2026-08-05 -- Score 9.6/10
Scope: accounts `CREATE2` + `page-app-descriptions`/`page-apps`/`page-developers-tools-descriptions`/`page-values`.

**Fixed in this branch:**

- #42 `{#contract-accounts}` heading restored from the pre-PR blob
- #43 blank line before `{#validators-keys}` restored
- #44 `Arbitrum One` de-hybridised in `app-session-description`

**Open (native call needed):**

- `app-session-description` was the only brand issue and it is fixed; nothing else substantive.

**Notes:**

- `salt` is LTR-wrapped consistently with the 11 existing `<span dir="ltr">` spans in the same file.
- `بسك` for game-sense mint is the established ar crypto verb (5 prior uses), not the coin-minting failure mode.

## PR #19015 (intl/pending-dev) -- 2026-08-10 -- Score 7.2/10 (pre-fix)

- Scope: 11-12 files (8-9 markdown + common / learn-quizzes / page-what-is-ethereum JSON). Fleet avg 8.4.
- `common.json` zero-knowledge-proofs root `براهين` -> `إثباتات` (ETHGlossary uses إثبات; learn-quizzes already had it right 9x). Brand transliterations still owed in `learn-quizzes.json`/`page-what-is-ethereum.json` (Optimism/Arbitrum/Aave/MakerDAO/ZK-STARK, `فاليديم`->`فاليديوم`) -- left for a native pass.
- Fleet-wide items fixed in this branch for every locale: the `<p></p>` MDX build-breaker (8 locales), the `.pdf` autolink corruption (#50), the deleted `{#will-my-smart-contracts-change}` FAQ section (#32), the missing `<QuizWidget>` component (#49), and the two stale glamsterdam prose clauses (#51 -- `Q4 2026` and the stakers/liquidity sentence).

## PR #19076 (intl/find-wallet-translations) -- 2026-08-14 -- Score 9.6/10

Scope: `page-wallets-find-wallet.json` only -- 47 added keys (persona hero copy + a new `page-find-wallet-fee-*` disclosure cluster), 1 changed (`persona-legend` filter -> browse), 5 removed. Fleet avg 9.35.

**Fixed in this branch:** none -- no critical issues.

**Open (native call needed):**

- `hardware-hero-title` "long-term storage" -> `التخزين`, which ETHGlossary mandates for **staking** and this file uses for staking in 4 keys -- the hero now reads "wallets for long-term staking". Suggest `محافظ لحفظ الأصول على المدى الطويل`. Not a glossary deviation; the collision is induced by the glossary's own staking choice.
- `fee-qualifier-free-under-fox-discounts` -> `مجانية أقل من {usd}` is telegraphic ("free less-than $1,000"); prefer `مجانية لما يقل عن {usd}`.
- `see-all-wallets` is byte-identical to the pre-existing `-showing-all-wallets`. The CTA is right; the fix belongs on the status key (`يتم عرض جميع المحافظ`).

**Notes:**

- Isolates verified: 42 U+2066 / 42 U+2069, zero unbalanced, no legacy embedding controls. Applied inconsistently though -- Latin literals are isolated, every fee-cluster placeholder is bare. Bidi ordering resolved by hand for `{value}/بطاقة`, `{value}/شهر` and the nested-paren L2 string: all correct under RTL base direction, so consistency item only.
- Zero glossary deviations across all 14 matched terms.

## PR #19115 -- staking redesign (6 MD + 1 JSON), 2026-08-19

**Score: 7.9/10** (fleet avg 7.8 -- lowest recorded in this series; the gap is structural, not linguistic)

Solvency slip `ملاءمة`->`ملاءة` in a saas risk bullet; `fork` as `الشوكات` (cutlery) vs glossary `تفرع`; English dates bidi-isolated in page-staking.json (recurrence of #18772); frontmatter LRI wrapping pure Arabic in dvt. Historic modes CLEAR: no `الدولة` for computational state, no GitHub garble, no MEV-as-vehicles, single consistent `إيثيريوم`.

Fleet-wide defects also present in this locale (see known-patterns #60-64): heading-anchor rotation in `run-a-node`, reverted `<Card title>` attributes, untranslated image alt text, and the `</ExpandableCard>` -> `</ButtonLink>` MDX breaker. All repaired in this PR.

## PR #19034 (intl/pending-dev) -- 2026-08-20 -- Score 8.8/10
Scope: new `page-open-source.json` (228 keys) + retranslated `community/research/index.md`, plus 3 single-key JSON changes. Fleet avg 8.67, median 8.80.
**Fixed in this branch:**
- `Robust Incentives Group` restored to English at 5 sites -- the name had been semantically translated with no English retained, making the EF team unsearchable.

- `page-open-source-copyleft-description-2` distributed "the Solidity compiler" across all four names, making Prysm/Nethermind/Grandine read as compilers. Swept all 24 locales -- ar was the only one that got this wrong.

**Open (native call needed):**

- `hexary` -> `السداسية` ("six-fold") against 30+ tree uses of `سداسية عشرية`.
- ETHGlossary's ar `validator` entry `مُدَقِّق` has SHADDA U+0651 before KASRA U+0650 -- non-canonical order. It appears 8x here and flipped this file from NFC to non-NFC. Upstream glossary fix, not a per-file one.

## PR #19142 (intl/pending-devcon-banner) -- 2026-08-21 -- Score 9.6/10
Scope: new `component-devcon-banner.json` (6 keys). Fleet avg 9.9.

**Fixed in this branch:**

- `Devcon` -> `ديفكون` in `title` and `subtitle`, and the U+2066/U+2069 bidi isolates were re-wrapped: the pair around the name is gone (it is no longer an LTR run) while the pairs around `8` and `10%` are kept. Verified balanced 4/4 and NFC-clean.

**Low confidence on the spelling -- flag for native review.** Policy 6.3 permits either ف or ڤ for English "v" and requires consistency. Gemini 3.1 Pro proposed `ديڤكون` (ڤ, strict phonetic accuracy); `blog.ethereum.org/ar` ships `ديفكون` (ف) in all 6 occurrences, and that is what shipped here. But the blog is produced by this same pipeline against this same glossary gap, so it is not independent evidence -- the tie is effectively unbroken. One character, on a banner; settle it in the glossary entry.

**Open (native call needed):**

- `اجتمع مع الفضوليين` for "Gather with the curious" -- `فضولي` carries a nosy/prying connotation in MSA, so it reads closer to "gather with the busybodies". Candidates: `الشغوفين بالمعرفة`, `أصحاب الفضول المعرفي`.

**Notes:**

- `طالب بخصمك` matches the ETHGlossary `claim` entry (`مطالبة`); see known-patterns #75 for why that entry reads bureaucratic here.
- Western numerals retained per the 6.3 default for ar.


## PR #19326 (intl/pending-dev) -- 2026-09-28 -- Score 7.8/10

Scope: `developers/docs/accounts/index.md`, `smart-contracts/languages/index.md`, `smart-contracts/testing/index.md`, `src/intl/ar/page-apps.json`, `roadmap/pectra/index.md`. 8 critical, 14 warnings. Brand 8/10 | Technical 7/10 | Semantic 8/10 | Consistency 8/10 | Tone 8/10. Fleet average 8.1 across 24 locales.

**Fleet-wide patterns (see known-patterns #79/#80):**

- Translated Geth/`clef` console output: ar affected on the full block; restored byte-exact from the English source. 17 of 24 locales hit.
- Whitehat parenthetical at `testing/index.md:245`: pre-existing, not introduced here; fixed anyway.
- Bare-acronym over-expansion in `page-apps.json`: collapsed to the ETHGlossary short form; **DAO, DEX** left expanded, ar has no bare short form in the `ui`/`tag` context.
- Trailing newline stripped at EOF by this run's writer; restored. Cosmetic only, no gate was checking it.

**Fixed in this branch (ar-specific):**

- `OpenZeppelin` -> `أوبن زبلن` (ETHGlossary transliterates this product name; every context is the transliteration)
- "operators" rendered `المعاملات`, which the glossary assigns to *transactions* -> `العوامل`, 2 sites

**Deliberately not fixed:**

- the third `معامل`-root hit in `languages/index.md` is a code comment genuinely about a *transaction*: false positive

**Notes:**

- Structure spotless: anchors, `dir="ltr"` spans, links, JSX, fences and backticks all match English, isolates balanced, zero cross-script contamination.
- Three `page-apps` keys were restored to their pre-PR values rather than machine-collapsed, because collapsing orphaned the U+2069 in the isolate pair around `NFT`. See known-patterns #80.


## PR #19351 (intl/pending-dev) -- 2026-09-29 -- Score 9.0/10

Scope: `consensus-mechanisms/pos/rewards-and-penalties/index.md` only (fence retagged `text` upstream). 0 critical, 1 warning (fixed on request). Brand 10/10 | Technical 9/10 | Semantic 8/10 | Consistency 9/10 | Tone 9/10.

**Fixed in this branch:**

- `rewards-and-penalties:29` "(as `sqrt(N)`)" -> `(مثل ...)` ("like") -> `(بما يتناسب مع ...)` ("in proportion to"), 2 sites.

**Notes:**

- Glossary terms (`مُدَقِّق`, `حقبة`, `خانة`, `لجنة المزامنة`, `مقترح الكتلة`) all match; `dir="ltr"` APR span intact. Passive `يتم حساب` -> `تُحسب` is a fluency improvement.
- `tutorials/send-token-ethersjs` is NOT in this PR and still carries the old `cdn.ethers.io` URLs and `npm install --save ethers` that English replaced with jsdelivr `ethers@5.7.2`; ar was not retranslated for that source change.


## PR #19357 (intl/pending-dev, full sweep) -- 2026-09-30 -- Score 8.6/10

Scope: full sweep, ~191-198 files. Sampled for idiom: largest prose diffs; glossary triage over scripted candidates restricted to changed lines.

**Fixed in this branch:**

- `page-find-wallet-private-transactions-desc` restored from the pre-rename `page-find-wallet-privacy-desc` value (shipped in English fleet-wide, known-patterns #81).
- `roadmap/glamsterdam:20` blob `الكتل الثنائية` (binary blocks) -> glossary `كتل البيانات`; same phrase remains on unchanged L71/L274.

**Open (warnings):**

- `zk-rollups:69` `<span dir="ltr">18 days</span>` untranslated.
- learn-quizzes `سحب` for "drawn at random" collides with glossary withdrawal; `أقل اختبارًا في المعارك` calques battle-tested.
- F-Droid `البرامج المجانية` (gratis, #83); cookie banner `شعار` (logo) should be `شريط`.

## PR #19474 (intl/pending-dev, /organizations namespaces) -- 2026-10-14 -- Score 8.6/10

Scope: full PR diff, ~27 files (8 new page-organizations*.json, common.json, small MD href/EIP updates). Label/meta acronym trim applied fleet-wide (known-patterns #86).

**Fixed in this branch:**

- `page-organizations-enterprise-l2s` `deployment-arbitrum-description` half-Latin `أربيتروم One` -> `⁦Arbitrum One⁩` (#44 recurrence).
- `small-business` `compare-privacy` stealth address `العناوين المخفية` -> `العناوين المتخفية`.

**Open (warnings):**

- `page-organizations-enterprise.json` missing: discarded by the placeholder-count gate bug (#85).
- `treasuries` read as vaults (`الخزانات`); `cold storage` `التخزين البارد` collides with staking term; إيثيريوم gender masculine in public-sector vs feminine elsewhere.
- `security/index.md` full retranslation repaired rotated anchors (legit 126-line deletion); `3-of-5` left untranslated.

## PR #19486 (intl/pending-dev, networks quarantine release) -- 2026-10-15 -- Score 8.6/10

- Fixed (JSON, #86): `stat-defi-tvl` -> `⁦DeFi TVL⁩`, `compare-col-private-dlt` -> `⁦DLT⁩ الخاصة`, `meta-description` DLT expansion removed (170 -> 152 chars).
- Open: CTA/title `(⁦DeFi⁩)`/`(⁦L2s⁩)` appended where English has none; `proprietary` -> `الاحتكارية` (monopolistic), `المملوكة` closer; md L31 definiteness (`المصرح بها`, `المفتوحة`), L21 garbled `سلسلة كتل إنتاج`; faucet labels Latin vs transliterated headings split.

## PR #19556 (intl/pending-dev, run 39679413921) -- 2026-10-21 -- Score 8.4/10

Scope: 25 files (smart-contracts/security + app-plasma retranslations, prediction-markets, scam-token-tricks, new `page-wallet-descriptions` / `component-catalog-item`, founders/stories JSON).

**Fixed in this branch:**

- `page-founders-tag-{accelerator,events,mentorship}` restored from dev (#81)
- app-plasma:1228 split L2s bidi span (`(L<span dir="ltr">2s</span>)` -> `(<span dir="ltr">L2s</span>)`)
- scam-token-tricks:82 English date (`<span dir="ltr">May 19th, 2023</span>` -> `<span dir="ltr">19</span> مايو <span dir="ltr">202`)
- prediction-markets:38,68 English dates (`<span dir="ltr">November 2022</span> إلى <span dir` -> `نوفمبر 2022 إلى مارس 2026`)
- prediction-markets:70 English dates (`<span dir="ltr">February 2024</span> و <span dir="` -> `فبراير 2024 وفبراير 2026`)
- page-founders.json:34 English month (`⁦October 2026⁩` -> `أكتوبر 2026`)

**Open (native call needed):**

- None at critical level.
- 16 warnings in the PR review (see the PR #19556 review body).

**Summary:** The glossary handling is solid and none of the old ar failure modes came back (no `الدولة` for state, no Ethereum spelling drift, no garbled brands). The criticals are deterministic regressions: English dates left inside isolates, one split LTR span, and three founders tags left in English. The main warnings are wording choices in the regenerated app-plasma and security pages (code→`رمز`, unsigned, underflow).

## PR #19568 (intl/pending-dev) -- 2026-10-22 -- Score 9.6/10
Scope: 6 repaired developer tutorials (hello-world, mint/view/write NFT series, sending-transactions, using-websockets), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- Code-fence drift restored from English: `sh` tags, `npm install dotenv` (known-patterns #92)

**Notes:**

- Warnings: `حساب` used for "computation" right after the same word for "account" (mint:116); English alt text (write-deploy:32,44); "leave `gas` out" rendered as "leave it empty" (sending:198).

## PR #19803 (intl/pending-dev) -- 2026-11-16 -- Score 9.4/10
Scope: 2 repaired developer tutorials (develop-and-test-dapps-with-a-multi-client-local-eth-testnet, how-to-use-echidna-to-test-smart-contracts), changed lines only. creating-a-wagmi-ui-for-your-contract was quarantined at the gate in all 24 locales (known-patterns #97). Scores are for the PR's initial state.

**Fixed in this branch:**

- multi-client:25 dangling `سوف:` before a list of verbal nouns -> `ستقوم بما يلي:`
- echidna:414 `John Regehr` reverted to bare Latin -> `جون ريجر (John Regehr)` (dev form)

**Open / notes:**

- echidna:298 "falsify the property" -> `تزييف` (forge); suggested `لإثبات بطلان الخاصية` -- native call

## PR #19901 (intl/pending-dev) -- 2026-11-25 -- Score 8.8/10
Scope: gas page, translation-program page, page-developers-index.json (3 files), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- Gas page inline code spans restored to English (known-patterns #101 recurrence)

**Open / notes:**

- Marathi spelling `المراثية` vs `الماراثية` -- native call.
- `page-developers-index.json` lost its final newline vs dev (matches en; cosmetic)
