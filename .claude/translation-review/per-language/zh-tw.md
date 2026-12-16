# Traditional Chinese (zh-tw) Translation Review Findings

## PR #20149 (intl/pending-dev, run 48535798672) -- 2026-12-10 -- Score 8.6/10
Scope: `page-security*.json` (4 new namespaces; page-security-ethereum and scams sampled by term sweep, security and online by script), scams/misconceptions/roadmap-security/quantum-resistance md, 4 incremental JSON. verify-structure and MDX compile clean; ICU and numbers match English; no simplified characters.

**Fixed in this branch (#145):** `您` to `你` in ethereum, online and scams JSON (274; `page-security.json` and the tree use `你`); `種子詞`/`秘密助記詞` to glossary `恢復詞`/`秘密恢復詞`; `二次詐騙` to `資金追回詐騙` (the scams.md heading term); unchanged-line drift restored to dev in roadmap/security (unchanged paragraph `您`, 4 lines, `目標定於`), quantum-resistance (bullet, table rows), misconceptions (frontmatter, `**`), scams (2 list items, `報案` heading); `(PoS)` stripped from the Shapella line.

**Open (warnings):** md pages keep dev `您` while the JSON is now `你`; `燃料` for gas (ETHGlossary: `Gas 費`; dev tree `燃料`); `簽署`/`簽章` verb/noun split.

## PR #20091 (intl/pending-dev, run 47443355100) -- 2026-12-04 -- Score 8.4/10 (about 5/10 before the fix)
Scope: `glossary-tooltip.json` (122 new terms and definitions, 244 values) and `component-account.json` (4 new keys), changed values only. verify-structure, ICU/tag parity, number parity against English, U+3002/U+2060, script and Mainland/Taiwan-term sweeps, ETHGlossary and `glossary.json` term comparison. `component-account.json` clean everywhere.

**Fixed in this branch:**

- About 65 `*-term` values were English from `api-term` to `liquid-staking-tokens-term` (#140): replaced with glossary.json/KB forms; Dropped `(PoS)`/`(PoW)`/`(L1)`/`(L2)`/`(LST)` appended where English spells the term out (#142).

**Open (warnings):**

- `DeSci` bare while zh keeps `去中心化科学 (DeSci)`.

## PR #20071 (intl/pending-dev) -- 2026-12-03 -- Score 7.5/10 pre-fix (9.0/10 after)
Scope: adding-wallets, data-and-analytics, page-wallets-find-wallet.json, learn-quizzes.json. Fixed (critical): drifted unchanged lines in adding-wallets restored to dev (known-patterns #136), only the fee-market bullet, Customize-gas bullet and Walletbeat paragraph kept. JSON and data-and-analytics clean. Open: zh/zh-tw data-and-analytics still lack the Mobula and Envio sections (heading-count 12 vs 14, predates this PR).

## PR #20060 (intl/pending-dev) -- 2026-12-02 -- Score 8.4/10
Scope: web3, glamsterdam, building-on-ethereum-in-2026, pectra/7702 (incremental), diffed paragraph by paragraph against dev.

Fixed (critical): web3 `metaTitle` English fallback; unchanged paragraphs restored to dev wording (web3, glamsterdam, 7702); `智慧合約` back to glossary `智能合約`; `非同質化代幣 (NFT)` over bare `NFT` removed; `富薩卡 (Fusaka)`/`格蘭斯特丹 (Glamsterdam)` Latin glosses removed; `<strong>` kept where bold sits against CJK punctuation; `BALs` to `BAL`; 7702 `Ambire 的 7702` to `EIP-7702`. Open: new text mixes `燃料` and `Gas` for gas (dev mixes both too); 7702 `title`/`description` lack `EIP-` (pipeline).

## PR #19993 (intl/pending-dev) -- 2026-11-28 -- Score 9.0/10
Scope: `page-courses.json` (4,668 keys, first translation) + 15 developer tutorials (incremental), changed lines only; every courses value checked by script (ICU names, tags, hrefs), 80 courses keys and 5 tutorial diffs read.

Fixed (critical): second `<strong>EIP</strong>` restored in `upgrades-eips-intro-p1`; `(L2)` added to `第二層` in 32 courses values, `(L2)` in uniswap-v2, `(PoW)`/`(PoS)` in yellow-paper-evm; one English sentence left in reverse-engineering-a-contract (line 45).
Open (warnings): register mixes 你 (about 1,630) and 您 (about 570 across 160 runs of keys, plus the secret-state tutorial); common.json on dev uses 您 only while this file and `page-values` use 你, so pick one site-wide (`sed 's/您/你/g'` over the courses file is lossless; 你們 occurs once, 您們 never). `Gas`/`燃料` mixed (glossary 燃料; the tree mixes both); `Rollup`/`匯總`/`卷疊` mixed (glossary conflict, see known-patterns 113); Latin glosses on terms English leaves bare (`兌換 (Swap)`, `分叉 (Fork)`, `待處理 (Pending)`, `愛麗絲 (Alice)`).

## PR #19983 (intl/pending-dev) -- 2026-11-27 -- Score 8.9/10
Scope: 15 md pages, markdown only; changed lines only; sampled 8 md diffs plus scripted sweeps (no foreign script, U+2060, SPDX).

Fixed (critical): transliterated names on changed lines restored to Latin with CJK spacing (Nethermind, Reth, Besu, Erigon, Lodestar, Lighthouse; ~20 lines; `X (Latin)` hybrids collapsed; `Go 以太坊 (Geth)` to `Go Ethereum`/`Geth`); `非同質化代幣 (NFT)` to `NFT`; ethrex `第一層 (L1)`/`（第二層 (L2)）` to bare `L1`/`L2`; `區塊提議者` to `區塊提案者`, `區塊建構者` to `區塊構建者` (glossary).
Open: `Gas 費` (2) vs glossary `燃料` (dev uses both: 455 `燃料`, 50 `Gas 費`); `提案者與建構者分離` vs `構建者`; `您`/`你` mix; English typo `Dankrad Fiest` mirrored in verkle-trees L64; untouched lines still transliterate (`寧布斯`, `普萊斯姆`, `泰庫`).

## PR #19979 (intl/pending-dev) -- 2026-11-27 -- Score 8.8/10
Scope: 71 md pages + 18 JSON namespaces (incremental updates), changed lines only; sampled 6 md diffs and ~40 JSON keys, plus scripted sweeps.

Fixed (critical): transliterated tool names on changed md lines restored to Latin with CJK spacing (Slither, Lodestar, Lighthouse, Reth, Erigon, Nethermind, Besu, Uniswap; ~22 lines; `Lighthouse (Lighthouse)` and `Reth (Reth)` dupes collapsed); expansions over bare `API`/`EVM` (oracles L402, secure-development-workflow L42, rust L44, pectra L80). `埃奇德納` Echidna and `曼蒂科爾` forms on unchanged lines left.
Open: `您`/`你` mix (secure-development-workflow, bug-bounty); `時槽` vs `時隙`; `零知識卷疊` vs `匯總`; mainland vocabulary (`運行`, `輸出工具`) persists; `邊境` for Frontier.

## PR #19973 (intl/pending-dev) -- 2026-11-26 -- Score 9.1/10
Scope: component-diagrams (5 new diagrams) and dev-tools descriptions (277 keys). 0 critical; full-width punctuation clean. Open: `應用程式介面 (API)` expanded x7 where English has bare `API` (#112); `發佈` (22) and `發布` (18) both used in one file; rollup is `匯總` in most labels but `零知識卷疊` for ZK (glossary split, #113).

## PR #19946 (intl/pending-dev) -- 2026-11-26 -- Score 9.2/10
Scope: new `component-account.json` (42 keys) and 19 new `page-start.json` keys.

Fixed: none needed. Open: `你` in account strings vs `您` in page-start (both mixed on dev); `get-eth-description` renders `讓您 可以` with a stray space from the plural branch.

## PR #19902 (intl/pending-dev) -- 2026-11-25 -- Score 8.6/10
Scope: 7-8 re-translated pages (pos, portal-network, optimistic-rollups, zk-rollups, verifying, erc-721-vyper, SQL tutorial, glamsterdam), full PR review, sonnet agents.

Fixed: 智慧合約 to 智能合約 in code comment (4th recurrence). Open: 零知識卷疊 vs 匯總, 樂觀匯總 vs 樂觀 Rollup, 時隙 vs 時槽, 你/您 split, mainland vocabulary (檢測, 運行, 視圖), 3 new intraword underscore emphasis.

## PR #19815 (intl/pending-dev) -- 2026-11-24 -- Score 8.2/10
Scope: 12 re-translated dev-docs/roadmap pages with interactive diagrams + new `component-diagrams.json` namespace (933 keys), reviewed against English at PR head 86deeb25cd.

Fixed: zhixing kehuduan, shicao, lie/lan inversion on peerdas page (7 lines), peer-das caption swap, gossip as liuyan xieding. Open: mainland vocabulary (yunxing, miyao), nin/ni split, head touwu vs dingduan.

> **PR:** #18344 (latest/ builder blog, 3 posts)
> **Date:** 2026-06-03
> **Quality Score:** 9.5/10

## Issues Fixed

| Fix | Count | File | Details |
|-----|-------|------|---------|
| 智慧合約 -> 智能合約 | 1 | why-build-on-ethereum (L82) | "smart contract" rendered with 智慧 (smartphone sense). ETHGlossary mandates 智能合約 for crypto context; note explicitly rejects 智慧. The zh-tw privacy file (L49) already used the correct 智能合約. |

## Glossary Anchors (zh-tw)

- smart contract = 智能合約 (NOT 智慧合約 -- 智慧 is the consumer-electronics "smart")
- builder = 建構者 (privacy file used 開發者/developer in places -- warning, blurs builder/developer)
- bundler = 捆綁器 (building file used 打包者 doublet -- warning)

## Notes

- No Simplified-character leakage. All anchors/hrefs/tickers/domains preserved. No semantic inversions.
- Brand transliterations (佩克特拉/Pectra, 富薩卡/Fusaka, 格蘭斯特丹/Glamsterdam) correct.
- Remaining items are minor terminology-consistency warnings (builder, bundler), not blocking.

## PR #18772 (community-stories.json, 2026-07-10) -- 8.3/10
- CRIT fixed: 智慧合約 -> 智能合約, 4 occurrences in 3 keys (story-charles x2, story-rodrigo-nunez, story-mesoreefdao). FULL REGRESSION of the PR #18344 finding -- the pipeline re-emits this error on fresh translations; verify on every zh-tw import.
- Otherwise clean: no simplified-character leakage (even in story-shangzi whose source author wrote Simplified), no inversions.

## PR #18925 (privacy roadmap + 2 video transcripts) -- 2026-07-27 -- 9.4/10

**Fixed (critical):** `區塊提議者` -> `區塊提案者` (`roadmap/privacy` L58). The sibling `eip-7805-focil-explained` uses 提案者/區塊提案者 correctly 6+ times.

**Not fixed (warning):** `credible neutrality` rendered 可靠中立性 vs 可信中立性 in one file; 區塊構建 (23x) vs 區塊建構 (7x).

**Convention confirmed:** zh-tw keeps all 44/44 video speaker labels in Latin. That is deliberate — do not "fix" it (known-patterns #31).

## PR #18935 (intl/pending-content-translation-program-winddown-ctas) -- 2026-07-28 -- Score 9.2/10
- **Aspect (hand-fixed):** same as zh -- `是`->`曾是`, `旨在`->`曾旨在` on the program page intro and "About". zh-tw's intro was the only line in the whole 24-locale fleet left byte-identical to dev, i.e. the pipeline did not retranslate it at all.
- Traditional characters clean throughout, zero Simplified leakage; terminology internally consistent (`翻譯計畫`/`譯者`) including `get-involved`, where zh drifted.
- This run also cleaned up a stale 您/你 register inconsistency on the program page.
- `remains a priority` overstated as `首要任務`.

## PR #18942 (intl/pending-dev) -- 2026-08-05 -- Score 9.0/10
Scope: accounts `CREATE2` + `page-app-descriptions`/`page-apps`/`page-developers-tools-descriptions`/`page-values`.

**Fixed in this branch:**

- #42 `{#contract-accounts}` heading restored from the pre-PR blob
- #43 blank line before `{#validators-keys}` restored

**Open (native call needed):**

- #46 `密碼節點`, which in Taiwan usage parses as "password node".
- `讓你被關閉` for a person is a regression from the pre-PR `被封殺`; `關閉` takes accounts/services, not people.
- `預設` ("by default") for "by-design"; #45 `最自由` for "free-est".
- `您` in `app-asphodel-prologue-description` while every other player-addressing game entry in the file uses `你`.
- All four `page-values-internet-list-*` items were restructured so the bolded value name no longer leads the item, unlike English. Fidelity improved, list scannability worse.

**Notes:**

- The collateral `同樣具有` -> `也有一個` reword is meaning-neutral and safe to leave, though `一個 42 個字元` stacks 個 twice.
- Taiwan-vs-mainland choices are correct throughout (程式碼/實作/最佳化/生物辨識/螢幕截圖/網路, 雜湊 not 哈希); no Simplified leakage and no recurrence of the `智慧合約` regression logged for this locale.
- `處理常式` for "handler" is the correct MS zh-tw term.

## PR #19015 (intl/pending-dev) -- 2026-08-10 -- Score 9.0/10 (pre-fix)

- Scope: 11-12 files (8-9 markdown + common / learn-quizzes / page-what-is-ethereum JSON). Fleet avg 8.4.
- **Zero `智慧合約` regressions** -- the error that recurred in PRs #18344 and #18772 did not recur; keep checking it every import regardless. Fixed: `fee_recipient` described as the payer instead of the recipient in 2 table rows (`支付` -> `接收`), contradicted by its own `learn-quizzes.json`. Open: `free` rendered as 免費 (zero-cost) in `what-are-apps` frontmatter where the page itself later says ETH is required -- the liberty sense was meant.
- Fleet-wide items fixed in this branch for every locale: the `<p></p>` MDX build-breaker (8 locales), the `.pdf` autolink corruption (#50), the deleted `{#will-my-smart-contracts-change}` FAQ section (#32), the missing `<QuizWidget>` component (#49), and the two stale glamsterdam prose clauses (#51 -- `Q4 2026` and the stakers/liquidity sentence).

## PR #19076 (intl/find-wallet-translations) -- 2026-08-14 -- Score 9.6/10

Scope: `page-wallets-find-wallet.json` only -- 47 added keys (persona hero copy + a new `page-find-wallet-fee-*` disclosure cluster), 1 changed (`persona-legend` filter -> browse), 5 removed. Fleet avg 9.35.

**Fixed in this branch:** none -- no critical issues.

**Open (native call needed):**

- `fee-label-shield-unshield` -> `屏蔽` reads as physical/EM shielding in Taiwan (`屏蔽線`); Taiwan uses `封鎖` for content-blocking, as this very file does in `crops-censorship-resistant-desc`. The privacy-pool sense does not come through (#57).
- `fee-qualifier-per-card` -> `{value}/張卡`; `{value}/張` or `每張卡 {value}` reads better.

**Notes:**

- Best of its bloc. Glossary-exact including `網路` (zero `網絡`), `去中心化應用程式 (dapp)` per the Taiwan note, `橋接` for the verb, and uppercase `(L2)`.
- The recurring `智慧合約` regression (PRs #18344, #18772) did NOT recur -- zero occurrences.
- Only locale in the fleet that preserves the EN Security/Secure split (`安全性` / `安全`).
- Taiwan vocabulary correct throughout: 取得/匯入/自訂/裝置/金鑰/儲存/介面/檢視/存取/浮動/方案/新增, zero `添加`, zero `您`.

## PR #19115 -- staking redesign (6 MD + 1 JSON), 2026-08-19

**Score: 8.0/10** (fleet avg 7.8 -- lowest recorded in this series; the gap is structural, not linguistic)

`智慧合約` DID recur -- one site, run-a-node:406, now the third recurrence after #18344 and #18772. More serious: `去中心化礦池` described Rocket Pool as a MINING pool, a PoW/PoS inversion. `掃描` (scan) for the withdrawal sweep, contradicting withdrawals' own `清掃`. Zero Simplified-character leakage (verified against the repo's own zh/zh-tw corpora).

Fleet-wide defects also present in this locale (see known-patterns #60-64): heading-anchor rotation in `run-a-node`, reverted `<Card title>` attributes, untranslated image alt text, and the `</ExpandableCard>` -> `</ButtonLink>` MDX breaker. All repaired in this PR.

## PR #19034 (intl/pending-dev) -- 2026-08-20 -- Score 9.2/10
Scope: new `page-open-source.json` (228 keys) + retranslated `community/research/index.md`, plus 3 single-key JSON changes. Fleet avg 8.67, median 8.80.
**Fixed in this branch:** none needed -- zero criticals.


**Open (native call needed):**

- `十六進制` (mainland form) for hexary -- the only occurrence in the zh-tw corpus vs 64x `十六進位`.
- Register flipped 你 -> 您 at 3 new sites in the md; the JSON and `page-values` use 你 exclusively.
- `測試設備` (equipment) for "test fixtures"; these are JSON test vectors.
- `適度的硬體` parses as "an appropriate amount of hardware" rather than "low-end hardware".
- Zero Simplified leakage; neither `智慧合約` nor the #19115 `礦池` PoW/PoS inversion recurred.

## PR #19326 (intl/pending-dev) -- 2026-09-28 -- Score 8.0/10

Scope: `developers/docs/accounts/index.md`, `smart-contracts/languages/index.md`, `smart-contracts/testing/index.md`, `src/intl/zh-tw/page-apps.json`. 8 critical, 10 warnings. Brand 9/10 | Technical 7/10 | Semantic 8/10 | Consistency 7/10 | Tone 9/10. Fleet average 8.1 across 24 locales.

**Fleet-wide patterns (see known-patterns #79/#80):**

- Translated Geth/`clef` console output: zh-tw affected on the full block; restored byte-exact from the English source. 17 of 24 locales hit.
- Whitehat parenthetical at `testing/index.md:245`: not affected.
- Bare-acronym over-expansion in `page-apps.json`: collapsed to the ETHGlossary short form; **DEX** left expanded, zh-tw has no bare short form in the `ui`/`tag` context.
- Trailing newline stripped at EOF by this run's writer; restored. Cosmetic only, no gate was checking it.

**Notes:**

- `testing/index.md` flipped `使用者` -> `用戶` at all 14 sites. `用戶` is the zh-cn form; corpus-wide zh-tw runs 1723:162 for `使用者` and the three sibling files in this PR kept it. Left as a warning since "user" is not an ETHGlossary term, but it is a deterministic fix if the locale wants it.
- Best glossary compliance in this locale's recorded series: `智能合約` x107 with zero `智慧合約`. The regression from #18344/#18772/#19115 finally did not fire.



## PR #19357 (intl/pending-dev, full sweep) -- 2026-09-30 -- Score 7.8/10

Scope: full sweep, ~191-198 files. Sampled for idiom: largest prose diffs; glossary triage over scripted candidates restricted to changed lines.

**Fixed in this branch:**

- `page-find-wallet-private-transactions-desc` restored from the pre-rename `page-find-wallet-privacy-desc` value (shipped in English fleet-wide, known-patterns #81).
- page-resources bundler `打包者` -> `打包器`.
- builder `區塊構建者` -> `區塊建構者` (hegota x2, page-open-access, page-roadmap).

**Open (warnings):**

- Mainland vocabulary: `用戶` (validium), `數據` (the-graph), `檔案` for archival (zk-rollups).
- 您/你 split across the new privacy pages; `樂觀匯總` vs `樂觀 Rollup`.

## PR #19474 (intl/pending-dev, /organizations namespaces) -- 2026-10-14 -- Score 8.6/10

Scope: full PR diff, ~27 files (8 new page-organizations*.json, common.json, small MD href/EIP updates). Label/meta acronym trim applied fleet-wide (known-patterns #86).

**Fixed in this branch:**

- protocol `協議` -> `協定` x3; swap `交換` -> `兌換` (glossary).

**Open (warnings):**

- Mainland vocabulary leaks (`用戶`, `數據`); truncated `了解更多關於 X` CTAs; `智慧帳戶` outlier; enterprise-privacy on 你.

## PR #19486 (intl/pending-dev, networks quarantine release) -- 2026-10-15 -- Score 9.6/10

- Fixed: "legacy" `傳統` -> `舊版` (L192 heading).
- Open: "much faster" lost `得多` (L178).

## PR #19556 (intl/pending-dev, run 39679413921) -- 2026-10-21 -- Score 8.0/10

Scope: 26 files (smart-contracts/security + app-plasma retranslations, prediction-markets, scam-token-tricks, new `page-wallet-descriptions` / `component-catalog-item`, founders/stories JSON).

**Fixed in this branch:**

- `page-founders-tag-{accelerator,events,mentorship}` restored from dev (#81)
- security:482 OpenZeppelin transliterate (`[OpenZeppelin Contracts]` -> `[歐本齊柏林合約]`)
- security:496 OpenZeppelin transliterate (`[OpenZeppelin]` -> `[歐本齊柏林]`)
- security:502 Nethermind transliterate (`[Nethermind]` -> `[奈瑟邁]`)
- security:566 Slither transliterate (`如何使用 Slither 尋找` -> `如何使用斯立瑟尋找`)
- security:568 Manticore transliterate (`如何使用 Manticore 尋找` -> `如何使用曼蒂科爾尋找`)

**Open (native call needed):**

- None at critical level.
- 13 warnings in the PR review (see the PR #19556 review body).

**Summary:** The translation is fluent and structurally clean. The main problem is that the retranslated security page reverted five transliterated brand names to Latin, which are auto-fixable. The rest is terminology drift and mainland vocabulary in the new prediction-markets copy.

## PR #19568 (intl/pending-dev) -- 2026-10-22 -- Score 8.8/10
Scope: 6 repaired developer tutorials (hello-world, mint/view/write NFT series, sending-transactions, using-websockets), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- Duplicated `json` response block in how-to-write-and-deploy-an-nft removed (known-patterns #93)
- Code-fence drift restored from English: `sh` tags, `npm install dotenv` (known-patterns #92)
- `_x_` italics next to CJK characters converted to `<em>` (4 sites)

**Notes:**

- Warnings: MetaMask written in Latin vs `梅塔馬斯克` across files; 你/您 split within the NFT series; redundant ABI expansion (mint:34).

## PR #19803 (intl/pending-dev) -- 2026-11-16 -- Score 9.6/10
Scope: 2 repaired developer tutorials (develop-and-test-dapps-with-a-multi-client-local-eth-testnet, how-to-use-echidna-to-test-smart-contracts), changed lines only. creating-a-wagmi-ui-for-your-contract was quarantined at the gate in all 24 locales (known-patterns #97). Scores are for the PR's initial state.

**Fixed in this branch:**

- echidna:60 `_種子 (seeds)_` underscore emphasis renders literally -> `*種子 (seeds)*` (#89)
- multi-client:99/163 minting sentence subject -> `以確認已為...每位玩家鑄造了 1000 個代幣`

**Open / notes:**

- Mid-sentence English line breaks render as stray spaces between CJK (echidna 343, 581, 681) -- informational
- multi-client:250 `交易發送器` loses "spammer" -- informational

## PR #19901 (intl/pending-dev) -- 2026-11-25 -- Score 8.8/10
Scope: gas page, translation-program page, page-developers-index.json (3 files), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- Gas page inline code spans restored to English (known-patterns #101 recurrence)
- Spaces added around restored spans, as dev had.

**Open / notes:**

- `approve` rendered `授權` (authorize) -- `核准` fits the page; `滿區塊` vs dev `滿載區塊`.
- `page-developers-index.json` lost its final newline vs dev (matches en; cosmetic)

## PR #20029 (intl/pending-dev) -- 2026-12-01 -- Score 8.8/10
Scope: 55 markdown files plus alt backfills, 36 JSON namespaces, changed lines only. Glossary lookups clean (佩克特拉, 默克爾證明, 委託, 助記詞, 智能帳戶).

**Fixed in this branch:**

- `how-to-mock-solidity-contracts-for-testing`: 13 lines used double-backtick code spans (``x``) where English has single; normalized (inline-code gate false positives)
- `prediction-markets` frontmatter `description` was English; translated (known-patterns #120)

**Open / notes:**

- Double-backtick spans are a zh-tw-only habit (13 lines in one file, none in ja/ko/zh)
