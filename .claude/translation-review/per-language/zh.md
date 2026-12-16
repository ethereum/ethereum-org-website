# Simplified Chinese (zh) Translation Review Findings

## PR #20149 (intl/pending-dev, run 48535798672) -- 2026-12-10 -- Score 8.6/10
Scope: `page-security*.json` (4 new namespaces, read in full), scams/misconceptions/roadmap-security/quantum-resistance md, 4 incremental JSON. verify-structure and MDX compile clean; ICU and numbers match English.

**Fixed in this branch (#145):** `您` to `你` in `page-security-online.json` (67; tree is `你`); `恢复短语` to `助记词` in all four namespaces and scams.md (dev scams used `助记词`; definition sentence keeps `也称为恢复短语或秘密恢复短语`); `桥接` to glossary `跨链桥`; `万亿美元安全计划` to common's `万亿美元级安全项目`; `social-list-4` rebuilt to one `<strong>` pair like English; `SIM卡劫持` spacing; `(L2)` back to dev `(l2)`; unchanged-line drift restored to dev in roadmap/security (6 lines), quantum-resistance (table rows), misconceptions (frontmatter, headings, `**`), scams (list items, `报案` heading).

**Open (warnings):** scams.md keeps dev `您` (49) against `你` in the JSON; `(PoS)` kept on the Shapella line (dev wording, English has none); `离场测试` for walkaway test is a calque with no glossary entry.

## PR #20091 (intl/pending-dev, run 47443355100) -- 2026-12-04 -- Score 8.9/10
Scope: `glossary-tooltip.json` (122 new terms and definitions, 244 values) and `component-account.json` (4 new keys), changed values only. verify-structure, ICU/tag parity, number parity against English, U+3002/U+2060, script and Mainland/Taiwan-term sweeps, ETHGlossary and `glossary.json` term comparison. `component-account.json` clean everywhere.

**Fixed in this branch:**

- Dropped `(PoS)`/`(PoW)`/`(L1)`/`(L2)`/`(LST)` appended where English spells the term out (#142).

**Open (warnings):**

- `desci-term` keeps the glossary.json long form `去中心化科学 (DeSci)`.

## PR #20071 (intl/pending-dev) -- 2026-12-03 -- Score 7.5/10 pre-fix (9.0/10 after)
Scope: adding-wallets, data-and-analytics, page-wallets-find-wallet.json, learn-quizzes.json. Fixed (critical): drifted unchanged lines in adding-wallets restored to dev (known-patterns #136), only the fee-market bullet, Customize-gas bullet and Walletbeat paragraph kept. JSON and data-and-analytics clean. Open: zh/zh-tw data-and-analytics still lack the Mobula and Envio sections (heading-count 12 vs 14, predates this PR).

## PR #20060 (intl/pending-dev) -- 2026-12-02 -- Score 8.4/10
Scope: web3, glamsterdam, building-on-ethereum-in-2026, pectra/7702 (incremental), diffed paragraph by paragraph against dev.

Fixed (critical): web3 `metaTitle` English fallback; unchanged paragraphs restored to dev wording (web3, glamsterdam, 7702, building `whats-next`); `格拉姆斯特丹 (Glamsterdam)` Latin gloss removed; `非同质化代币 (NFT)` over bare `NFT` removed; heading `接下来是什么` back to `下一步是什么`; lowercase `(l1)`/`(l2)` to `(L1)`/`(L2)`; 7702 `Ambire 的 7702` to `EIP-7702`. Open: 7702 `title`/`description` still lack `EIP-` (pipeline).

## PR #20043 (intl/pending-dev) -- 2026-12-01 -- Score 9.0/10
Scope: `creating-a-wagmi-ui-for-your-contract` (full re-translation), diffed against dev.

Fixed (critical): `<strong>必须</strong>` for English `_must_` back to `<em>必须</em>` (emphasis kind changed by the re-translation). Open: `Hook` -> `钩子` (both in the zh tree, 34 vs 13), `批准` -> `授权` for approve (tree has both), `wagmi`/`viem` lowercased (follows the English).

## PR #19993 (intl/pending-dev) -- 2026-11-28 -- Score 9.3/10
Scope: `page-courses.json` (4,668 keys, first translation) + 15 developer tutorials (incremental), changed lines only; every courses value checked by script (ICU names, tags, hrefs), 100 courses keys and 5 tutorial diffs read. Register is uniform (你 only, no 您).

Fixed (critical): `<strong>tip</strong>` dropped in `gas-fees-intro-p1` (restored as `<strong>优先费</strong>，也称<strong>小费</strong>`); two U+200B inside `blockchains-exam-link-prompt`; `(L2)` added to `二层网络` in 32 courses values, `(PoW)`/`(PoS)` in 10, `(EOA)` in short-abi, `(L2)` in uniswap-v2.
Open (warnings): `斑点` for blob matches the zh tree (dev) but reads oddly; `Rollup`/`汇总` mixed (汇总 as the noun in titles and prose, `Rollup` elsewhere; glossary says `Rollup`); lowercase `gas` in a few strings against glossary `Gas`; `<strong>` followed by a space in a few values (`<strong>提案作者</strong> 写下`); Latin glosses on terms English leaves bare (`兑换 (Swap)`, `复刻 (Fork)`, `草案 (Draft)`).

## PR #19983 (intl/pending-dev) -- 2026-11-27 -- Score 9.0/10
Scope: 15 md pages, markdown only; changed lines only; sampled 8 md diffs plus scripted sweeps (no foreign script, U+2060, SPDX; emphasis flanking not re-checked beyond the changed lines read).

Fixed (critical): transliterated names on changed lines restored to Latin with CJK spacing (Nethermind, Reth, Besu, Erigon, Lighthouse, Lodestar, Prysm, MetaMask; ~28 lines; `X (Latin)` hybrids collapsed; `Go以太坊 (Geth)` to `Geth`/`Go Ethereum`); `最大可提取价值 (MEV)` to `MEV` (2); `卡佩拉 (Capella)` to `Capella` (3, matches line 216); added `一层网络 (L1)` / `（二层网络 (L2)）` in ethrex reduced to bare `L1`/`L2`.
Open: `Gas`/`gas` casing mixed; `斑点` for blob (glossary); 100+ untouched lines still transliterate client names (`尼姆巴斯`, `普莱斯姆`, `泰库`); English typo `Dankrad Fiest` not present in zh text.

## PR #19979 (intl/pending-dev) -- 2026-11-27 -- Score 9.0/10
Scope: 72 md pages + 19 JSON namespaces (incremental updates), changed lines only; sampled 6 md diffs and ~45 JSON keys, plus scripted sweeps (emphasis flanking clean, no U+3002/U+2060 issues).

Fixed (critical): transliterated tool names on changed md lines restored to Latin with CJK spacing (Slither, Echidna, Uniswap, Reth, Erigon, Besu, Nethermind; 20 lines in archive-nodes, secure-development-workflow, smart-contract-security-guidelines, security, testing, dapps, rust); `以太坊虚拟机 (EVM)` over bare `EVM` (rust, security-guidelines); contributing `新译者的用户引导` (user onboarding) to `入门引导`.
Open: `斑点` for blob follows ETHGlossary but reads as "spots" (glossary); `Reth`/`瑞斯` gloss hybrid kept in rust; `二层网络 (L2)` / bare `L2` mixed within pages (dev had `(l2)`); `您`/`你` mix in bug-bounty and secure-development-workflow; `gas 上限` lowercase.

## PR #19973 (intl/pending-dev) -- 2026-11-26 -- Score 9.3/10
Scope: component-diagrams (5 new diagrams) and dev-tools descriptions (277 keys). 0 critical; full-width punctuation clean, no `**` flanking cases. Open: `gas 上限` lowercase beside `Gas` in `base-fee-label-limit`/`base-fee-description`; `node-clients-network-engine` is `Engine API` while its siblings use `引擎 API`.

## PR #19946 (intl/pending-dev) -- 2026-11-26 -- Score 9.2/10
Scope: new `component-account.json` (42 keys) and 19 new `page-start.json` keys.

Fixed: none needed. Open: new account strings use `你`, new page-start strings use `您` (both already mixed on dev).

## PR #19902 (intl/pending-dev) -- 2026-11-25 -- Score 8.8/10
Scope: 7-8 re-translated pages (pos, portal-network, optimistic-rollups, zk-rollups, verifying, erc-721-vyper, SQL tutorial, glamsterdam), full PR review, sonnet agents.

Fixed: optimistic rollup to 乐观 Rollup x5, two CJK emphasis-flanking defects (strong tags), plus one in verifying. Open: lone 您 in pos, 先决 vs 前提条件, API over-expansion, leaked English glosses in portal-network, Blob vs 斑点.

## PR #19815 (intl/pending-dev) -- 2026-11-24 -- Score 8.7/10
Scope: 12 re-translated dev-docs/roadmap pages with interactive diagrams + new `component-diagrams.json` namespace (933 keys), reviewed against English at PR head 86deeb25cd.

Fixed: peer-das caption swap, shuangqian for equivocation, youxianfei. Open: di N bu vs buzhou N, plate three ways, custody tuoguan vs baoguan.

> **PR:** #18418 (intl/pending-dev)
> **Date:** 2026-06-16
> **Quality Score:** 9.6/10
> **Files reviewed:** 21 UI-string JSONs

## Issues Found

| Severity | File | Key | Issue | Fix |
|----------|------|-----|-------|-----|
| Critical (fixed) | glossary-tooltip.json | ommer-definition | Leaked sanitizer placeholder `<HTML-PLACEHOLDER-HTMLTAG-7ff424>` (pattern 22) | Restored to `<a href="/glossary/#pow">` |

## Notes

- CJK-semantic: brands translated by meaning (Ethereum=以太坊). "smart contract" correctly 智能合约 (crypto sense), NOT 智慧合约 (smartphone sense) -- verified clean.
- Verified false positives (do NOT flag): MetaMask=梅塔马斯克 and rollups=汇总 both match ETHGlossary.
- No semantic inversions, no translated hrefs, no cross-script contamination. ICU/tags intact.
- Pipeline artifact fixed; see `docs/solutions/logic-errors/intl-pipeline-html-placeholder-leak.md`.

## PR #18935 (intl/pending-content-translation-program-winddown-ctas) -- 2026-07-28 -- Score 8.9/10
- **Aspect (hand-fixed):** intro and "About" sentences came back tense-neutral after English moved to past. Fixed with `是`->`曾是` and `旨在`->`曾旨在`. Chinese has no tense morphology, so a tense-only English edit needs an explicit 曾/了 marker or it silently no-ops -- known-patterns #33.
- **Terminology split (left unfixed):** `get-involved` drifted to `翻译项目`/`项目页面` while the program page, contributing, `common.json` and `page-collectibles.json` all use `翻译计划`/`计划页面`.
- `remains a priority` overstated as `首要任务` ("top priority") on the program page.
- Bold rendered as `<strong>` HTML rather than `**` in 1-2 spots per file (new this run; dev had none). Valid MDX, renders identically, and arguably safer given CJK emphasis-flanking rules -- noted, not fixed.

## PR #18937 (intl/pending-content-translation-program-remove-recruitment-pages) -- 2026-07-29
- Program page fully retranslated again; the aspect fixes from #18935 were wiped and re-applied (`曾是` / `曾旨在` on lines 7 and 25). See known-patterns #34.
- **Program-name term flipped file-wide** to `翻译项目` (14 occurrences, zero `翻译计划`), the reverse of the split logged yesterday, where `get-involved` used `翻译项目` and the program page used `翻译计划`. The re-applied lines follow the new dominant term so the page is internally consistent, but `contributing/index.md`, `common.json` and `page-collectibles.json` still use `翻译计划` -- the cross-file split persists, now pointing the other way. Worth settling centrally rather than per-run.

## PR #18942 (intl/pending-dev) -- 2026-08-05 -- Score 9.2/10
Scope: accounts `CREATE2` + `page-app-descriptions`/`page-apps`/`page-developers-tools-descriptions`/`page-values`.

**Fixed in this branch:**

- #42 `{#contract-accounts}` heading restored from the pre-PR blob
- #43 blank line before `{#validators-keys}` restored

**Open (native call needed):**

- `通用浏览器` unqualified reads as a *web* browser; the repo uses `区块浏览器` 15x, including later in the same string.
- `法律合约` for a PDF "legal contract" contradicts the ETHGlossary note on `contract` -> 合约 ("NOT a legal agreement"); `learn-quizzes.json` already uses `法律合同`.
- `合法身份` = "lawful status", not "legally recognized identity" (`法律身份`); `默认` = "by default" where English says "by design".
- `被关停` collocates with businesses/services, not people — the pre-reword `被封禁` was correct. `毫无价值` overstates "worth little". `塑造它的构建` misses the gaming noun sense of "build".

**Notes:**

- `隐形地址` for stealth address matches the dominant repo term (39 vs 6 for `隐身地址`).
- `《Asphodel: Prologue》` in 《》 follows Chinese title convention with the Latin name untouched — correct, not a brand modification.
- The `page-values` reword improves on the prior version, which over-translated "only a promise" as `一纸空头支票`.

## PR #19015 (intl/pending-dev) -- 2026-08-10 -- Score 9.4/10 (pre-fix)

- Scope: 11-12 files (8-9 markdown + common / learn-quizzes / page-what-is-ethereum JSON). Fleet avg 8.4.
- Second-highest of the fleet. Zero `智慧合约` regressions; `智能合约` correct throughout. No per-locale fixes needed beyond the fleet-wide items.
- Fleet-wide items fixed in this branch for every locale: the `<p></p>` MDX build-breaker (8 locales), the `.pdf` autolink corruption (#50), the deleted `{#will-my-smart-contracts-change}` FAQ section (#32), the missing `<QuizWidget>` component (#49), and the two stale glamsterdam prose clauses (#51 -- `Q4 2026` and the stakers/liquidity sentence).

## PR #19076 (intl/find-wallet-translations) -- 2026-08-14 -- Score 9.3/10

Scope: `page-wallets-find-wallet.json` only -- 47 added keys (persona hero copy + a new `page-find-wallet-fee-*` disclosure cluster), 1 changed (`persona-legend` filter -> browse), 5 removed. Fleet avg 9.35.

**Fixed in this branch:** none -- no critical issues.

**Open (native call needed):**

- `nfts-hero-description` -> `数字藏品` is the ONLY occurrence of that term in `src/intl/zh/`; the repo uses `数字收藏品` in 5 other files. Worse, `数字藏品` is the term mainland platforms adopted for regulated, non-transferable domestic NFT substitutes, deliberately distanced from crypto NFTs -- a poor fit for an Ethereum NFT wallet page. Suggest `数字收藏品`. zh-tw correctly used the repo term.
- `fee-label-shield-unshield` -> `屏蔽` is the established Zcash-Chinese rendering, but in mainland usage it overwhelmingly reads "block/mute/censor", and this same file uses `阻止` for "block your access". Flagging the ambiguity, not calling it wrong.
- `fee-qualifier-per-card` -> `{value}/张卡` stacks the measure word oddly; `{value}/张` or `每张卡 {value}`.
- `crops-secure` -> `安全` is byte-identical to `page-find-wallet-security`, losing the EN Security/Secure split; zh-tw distinguishes them.

**Notes:**

- All 13 glossary terms exact including the noun/verb bridge split (`跨链费` per the verb form, not the noun `跨链桥`). `你` consistent 21x with zero `您` leakage.

## PR #19115 -- staking redesign (6 MD + 1 JSON), 2026-08-19

**Score: 8.0/10** (fleet avg 7.8 -- lowest recorded in this series; the gap is structural, not linguistic)

`智慧合约` did NOT recur (all 23 sites correct); state is `状态`, zero `国家`; client is `客户端`. Remaining: `妥协` (concession) for security compromise, `验证者指数` (numerical index) for validator index -- a regression, dev had `索引`; JWT token as `代币`; and `slot` collapsed into `时段` (the epoch word) because zh has no slot entry. dvt flipped register 你->您 against its own prior state and 5 siblings.

Fleet-wide defects also present in this locale (see known-patterns #60-64): heading-anchor rotation in `run-a-node`, reverted `<Card title>` attributes, untranslated image alt text, and the `</ExpandableCard>` -> `</ButtonLink>` MDX breaker. All repaired in this PR.

## PR #19034 (intl/pending-dev) -- 2026-08-20 -- Score 9.3/10
Scope: new `page-open-source.json` (228 keys) + retranslated `community/research/index.md`, plus 3 single-key JSON changes. Fleet avg 8.67, median 8.80.
**Fixed in this branch:**

- Dropped character garbling a clause: `这里的研分为两条主线` -> `这里的研究分为两条主线` (`研` alone is not a word).

**Open (native call needed):**

- `Open Source AI Definition` is the only untranslated article title in the file, while the sibling key renders "The Open Source Definition" as `开源定义`.
- `Gas 上限计划` casing vs glossary `gas 上限`.
- ASCII/full-width comma mixing inside single strings.
- Zero Traditional-character leakage; the prior `slot`->`时段` collapse did not recur.

## PR #19326 (intl/pending-dev) -- 2026-09-28 -- Score 7.8/10

Scope: `developers/docs/accounts/index.md`, `smart-contracts/languages/index.md`, `smart-contracts/testing/index.md`, `src/intl/zh/page-apps.json`. 6 critical, 11 warnings. Brand 9/10 | Technical 6/10 | Semantic 9/10 | Consistency 9/10 | Tone 6/10. Fleet average 8.1 across 24 locales.

**Fleet-wide patterns (see known-patterns #79/#80):**

- Translated Geth/`clef` console output: zh affected on the full block; restored byte-exact from the English source. 17 of 24 locales hit.
- Whitehat parenthetical at `testing/index.md:245`: pre-existing, not introduced here; fixed anyway.
- Bare-acronym over-expansion in `page-apps.json`: collapsed to the ETHGlossary short form.
- Trailing newline stripped at EOF by this run's writer; restored. Cosmetic only, no gate was checking it.

**Notes:**

- `accounts/index.md` flipped wholesale from 你 (21 on dev) to 您 (24) while the two sibling files changed in the same PR kept 你; the zh dev-docs corpus runs 840:69 for 你. Third recorded instance, so it wants a pipeline pin rather than per-run repair.
- Zero ETHGlossary deviations across ~60 applicable terms, no Traditional leakage, and the run repaired three pre-existing errors: `原生 EVM` -> `原始 EVM`, the inverted Vyper "less features" clause, and an MMORPG/RPG over-expansion.



## PR #19357 (intl/pending-dev, full sweep) -- 2026-09-30 -- Score 7.8/10

Scope: full sweep, ~191-198 files. Sampled for idiom: largest prose diffs; glossary triage over scripted candidates restricted to changed lines.

**Fixed in this branch:**

- `page-find-wallet-private-transactions-desc` restored from the pre-rename `page-find-wallet-privacy-desc` value (shipped in English fleet-wide, known-patterns #81).
- page-resources bundler `打包者` (builder alias) -> `打包器`.

**Open (warnings):**

- 您/你 split: new page-privacy-online all 您, page-open-access all 你; glamsterdam:33 lone 您.
- whitepaper:301 data chunks as `区块`; privacy-online `句柄`, `遭到破坏`, `暗黑模式`; Hegotá `赫戈塔` nav label vs Latin elsewhere.

## PR #19474 (intl/pending-dev, /organizations namespaces) -- 2026-10-14 -- Score 9.2/10

Scope: full PR diff, ~27 files (8 new page-organizations*.json, common.json, small MD href/EIP updates). Label/meta acronym trim applied fleet-wide (known-patterns #86).

**Fixed in this branch:**

- `small-business` stealth address `隐身地址` -> `隐形地址`.

**Open (warnings):**

- 你/您 split across /organizations files; `透明的实用定价` mistranslates utility pricing.

## PR #19480 (intl/pending-dev, wagmi backtick retranslation) -- 2026-10-14 -- Score 9.2/10

- Fixed: `**必须**`/`**未**` regressed to `_..._` (literal underscores, known-patterns #89).
- Warning: Hook/钩子 drift; 求值 -> 计算 drift.

## PR #19556 (intl/pending-dev, run 39679413921) -- 2026-10-21 -- Score 9.0/10

Scope: 25 files (smart-contracts/security + app-plasma retranslations, prediction-markets, scam-token-tricks, new `page-wallet-descriptions` / `component-catalog-item`, founders/stories JSON).

**Fixed in this branch:**

- `page-founders-tag-{accelerator,events,mentorship}` restored from dev (#81)
- common.json:15 (l2) added (#86) (`"添加二层网络 (l2)"` -> `"添加二层网络"`)
- common.json:43 (l2) added (#86) (`"什么是二层网络 (l2)？"` -> `"什么是二层网络？"`)
- common.json:36 acronym expanded (#80) (`"以太坊改进提案 (EIP)"` -> `"EIP"`)
- common.json:76 acronym expanded (#80) (`"去中心化自治组织 (DAO)"` -> `"DAO"`)
- common.json:85 acronym expanded (#80) (`"去中心化金融 (DeFi)"` -> `"DeFi"`)
- common.json:165 acronym expanded (#80) (`"非同质化代币 (NFT)"` -> `"NFT"`)
- app-plasma:45 CJK underscore emphasis (#89) (`接收转账的_目标地址_` -> `接收转账的*目标地址*`)
- app-plasma:46 CJK underscore emphasis (#89) (`转账_金额_` -> `转账*金额*`)

**Open (native call needed):**

- None at critical level.
- 12 warnings in the PR review (see the PR #19556 review body).

**Summary:** The prose is high quality and matches the glossary. Every critical comes from the pipeline: renamed keys that shipped in English, acronym expansion in breadcrumb slots, and CJK underscore emphasis. All of them can be fixed by restoring the dev or ETHGlossary ui-context forms.

## PR #19568 (intl/pending-dev) -- 2026-10-22 -- Score 9.4/10
Scope: 6 repaired developer tutorials (hello-world, mint/view/write NFT series, sending-transactions, using-websockets), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- Duplicated `json` response block in how-to-write-and-deploy-an-nft removed (known-patterns #93)
- Code-fence drift restored from English: `sh` tags, `npm install dotenv` (known-patterns #92)
- `梅塔马斯` changed to `梅塔马斯克` (view-nft:40)
- `_x_` italics next to CJK characters converted to `<em>` (3 sites)

**Notes:**

- Warning: `gas 限制` in code comments vs `gas 上限` in prose.

## PR #19803 (intl/pending-dev) -- 2026-11-16 -- Score 9.4/10
Scope: 2 repaired developer tutorials (develop-and-test-dapps-with-a-multi-client-local-eth-testnet, how-to-use-echidna-to-test-smart-contracts), changed lines only. creating-a-wagmi-ui-for-your-contract was quarantined at the gate in all 24 locales (known-patterns #97). Scores are for the PR's initial state.

**Fixed in this branch:**

- echidna:60 `_种子_` underscore emphasis between CJK renders literally -> `*种子*` (#89)
- multi-client:97/161 minting sentence made the players the minters -> `以确认已为...每个玩家铸造了 1000 个代币`

**Open / notes:**

- echidna title dropped the Latin `(Echidna)` gloss; glossary-correct, but the tool name now appears nowhere in prose while users type `echidna` -- glossary follow-up

## PR #19901 (intl/pending-dev) -- 2026-11-25 -- Score 8.8/10
Scope: gas page, translation-program page, page-developers-index.json (3 files), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- Gas page inline code spans restored to English (known-patterns #101 recurrence)
- Spaces added around restored spans, as dev had.

**Open / notes:**

- API re-expanded on L21.
- `page-developers-index.json` lost its final newline vs dev (matches en; cosmetic)

## PR #20029 (intl/pending-dev) -- 2026-12-01 -- Score 8.9/10
Scope: 57 markdown files plus alt backfills, 36 JSON namespaces, changed lines only. Glossary lookups clean (佩克特拉, 弗萨卡, 格拉姆斯特丹, 默克尔证明, 委托, 二层网络 (L2)).

**Fixed in this branch:**

- `prediction-markets` frontmatter `description` was English; translated (known-patterns #120)

**Open / notes:**

- `recovery phrase` is `恢复短语` (matches 12 existing uses; glossary only has `助记词` for seed phrase)
- `汇总` for rollup (glossary says leave `Rollup`) is the long-standing convention on the site; informational

## PR #20052 (intl/pending-dev) -- 2026-12-02 -- Score 8.5/10
Scope: component-diagrams (new vending-machine, rollup-cost, web-eras, zk-proof-game), page-courses, smart-contracts, zero-knowledge-proofs. Placeholders, tags and plural branches clean; glossary clean.

**Fixed in this branch:**

- zk-proof-game used `暗语` for "secret phrase" while the existing zero-knowledge-proofs page says `咒语`; unified on `咒语` in the JSON
- `rollup-cost-run`/`rollup-cost-step-idle` use `卷叠批次` for the verb "roll up" (matches existing `卷叠` uses); `冒充者的机会` for "Faker's chance" would read better as `概率` (informational)
