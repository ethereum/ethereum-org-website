# Vietnamese (vi) Translation Review Findings

## PR #20149 (intl/pending-dev, run 48535798672) -- 2026-12-10 -- Score 8.3/10
Scope: four new `page-security*` namespaces (all values read), incremental JSON, `scams`, `misconceptions`, `roadmap/security`, `quantum-resistance`. verify-structure, MDX compile, ICU/tag parity clean.

**Fixed:** `phishing` rendered `lừa đảo` (the `scam` word) in 6 values, now `phishing` (the site writes `lừa đảo phishing`) (#147); `(passkey)` gloss dropped from 2 values (#148); `Tự vệ trước sự giám sát` back to `Surveillance Self-Defense`; `đã chung cuộc nó` and `ngừng chung cuộc` (finality verb) reworded; `scams.md` heading `Các loại lừa đảo cần chú ý` (#150) and DocLink text aligned to `trò lừa đảo`; drifted lines restored (`roadmap/security` 4, `quantum-resistance` 3, `scams` 3, `misconceptions` frontmatter quotes).

**Open (warnings):** `gian lận` used for `scams` in a few `online` values and `fraud` elsewhere; `Trình rút ruột ví` for `wallet drainers` is a calque (ETHGlossary has no entry).

## PR #20091 (intl/pending-dev, run 47443355100) -- 2026-12-04 -- Score 8.9/10
Scope: `glossary-tooltip.json` (122 new terms and definitions, 244 values) and `component-account.json` (4 new keys), changed values only. verify-structure, ICU/tag parity, number parity against English, U+3002/U+2060, script and Mainland/Taiwan-term sweeps, ETHGlossary and `glossary.json` term comparison. `component-account.json` clean everywhere.

**Fixed in this branch:**

- Dropped `(PoS)`/`(PoW)`/`(L1)`/`(L2)`/`(LST)` appended where English spells the term out (#142).

**Open (warnings):**

- `finney`/`szabo` lowercase; `Người cắt giảm` vs glossary.json `Trình phạt cắt giảm`.

## PR #20029 (intl/pending-dev) -- 2026-11-30 -- Score 8.8/10
Scope: 57 md (mostly alt-only or incremental) + 36 JSON incl. first `page-courses.json`; scripted sweeps over all files.

**Fixed:** `prediction-markets` `description` English verbatim; `ai-trading-agent` code comment `Client` -> `Máy khách` (matches the next paragraph).

**Open:** `events/organizing` lacks the `{#resources}` heading (also missing on dev).

## PR #19983 (intl/pending-dev, run 46014807045) -- 2026-11-27 -- Score 8.7/10
Scope: 15 markdown files, changed lines only; no JSON. Sweeps clean. 8 diffs read.

**Fixed in this branch (~12 critical):** #112 long forms where English is bare: `(DeFi)` x3, `(dapp)` x2, `(NFT)` x2, `Giao diện Lập trình Ứng dụng (API)` (`frameworks:54,59,97,119`, `nodes-and-clients:95`, `supply:45`); `lớp 1 (L1)` / `(lớp 2 (L2))` (`nodes-and-clients:161`); `Giá trị có thể trích xuất tối đa (MEV)` (`nodes-and-clients:185`); `(DAO)` (`privacy:122`, `statelessness:29`); `lớp 1 (L1)` (`statelessness:81`). Glossary: `tiền boa phí` (gratuity) -> `phí ưu tiên` (`merge:167`).

**Open (warnings):** `lớp 2 (L2)` kept where English says the long form; `(PBS)` added to English long form (`statelessness:68,91`); glossary-capitalized mid-sentence `Chuỗi khối`, `Ví`, `Giao thức`, `Nút`, `Mạng chính` (about 20 sites, `nodes-and-clients`, `verkle-trees`, `supply`); `bằng chứng dữ liệu` for "witness".

## PR #19979 (intl/pending-dev, run 45975411591) -- 2026-11-27 -- Score 8.8/10
Scope: 75 markdown pages (mostly SEO descriptions, L2BEAT to ETHBEAT, l1/l2 to L1/L2, Verkle to EIP-7864 rewrites, a few full prose passes) + 19 JSON namespaces. Full diff read (all md and JSON), placeholder/tag parity vs en clean, no foreign-script, U+3002 or U+2060, no untranslated English prose.

Fixed: `contributing/index.md:25` `trình xây dựng` (builder tool) -> `người xây dựng` for "builder article"; `formal-verification/index.md:59` curly quotes introduced around the ERC-20 invariant restored to straight quotes.

Open: `glossary-tooltip.json:142` `Pool bảo mật` vs `glossary.json:332` `Hồ chứa ẩn danh` for the same new term (prose uses Latin `shielded pool`); `glossary(-tooltip).json` light-client term `Máy khách nhẹ` but definition says `ứng dụng khách`; `roadmap/zkevm:102` bare `witness` (was `nhân chứng`); `storage:10` Latin `client` among `máy khách`; `interact-with-other-contracts` `chúng tôi` flipped from `chúng ta` at L54/L56; `single-slot-finality` title keeps `slot` while body/description use `khe`; `contributing/index.md:28` `công nghệ bảo vệ an toàn` hedges the en typo `sanctuary technologies`; glossary casing leak (`Chuỗi`, `Phân nhánh`, `Kỷ nguyên`) continues.

## PR #19973 (intl/pending-dev) -- 2026-11-26 -- Score 9.0/10
Scope: component-diagrams (5 new diagrams) and dev-tools descriptions (277 keys). 0 critical; `Tai trong` is payload, not Get. Open: glossary-capitalized `Giao thuc`, `Thu vien`, `Vi`, `Chuoi khoi` mid-sentence x17 (#113); `trinh tao block` mixes Latin `block` with `khoi` in one value.

## PR #19946 (intl/pending-dev) -- 2026-11-26 -- Score 9.0/10
Scope: new `component-account.json` (42 keys) and 19 new `page-start.json` keys.

Fixed: `page-start-steps-wallet-title` `Tai vi` (download) -> `Nhan vi` (get); same `Tai` = download trap as #19076 `get-wallet`. Open: none.

## PR #19902 (intl/pending-dev) -- 2026-11-25 -- Score 8.8/10
Scope: 7-8 re-translated pages (pos, portal-network, optimistic-rollups, zk-rollups, verifying, erc-721-vyper, SQL tutorial, glamsterdam), full PR review, sonnet agents.

Fixed: slot to khe (regression), optimistic rollup to Rollup lac quan x4. Open: claim as yeu cau nhan, equivocating as lap lo, tien boa for tip, storage as bo nho, locale-wide casing leak.

## PR #19815 (intl/pending-dev) -- 2026-11-24 -- Score 8.6/10
Scope: 12 re-translated dev-docs/roadmap pages with interactive diagrams + new `component-diagrams.json` namespace (933 keys), reviewed against English at PR head 86deeb25cd.

Fixed: phi uu tien, xac nhan nuoc doi, gas inline code, PoS in attestations description. Open: relay/blinded prose vs diagram, `claim` flattened to yeu cau, gossip four renderings.

## PR #18935 (intl/pending-content-translation-program-winddown-ctas) -- 2026-07-28 -- Score 8.4/10

First recorded review for this locale.

- **Tense (hand-fixed):** program page intro and "About" came back unmarked after the English present->past reframing. Fixed with `từng là` (line 7) and `đã` (line 25). Vietnamese marks past with optional particles, so tense-only English edits no-op unless `đã`/`từng` is added -- known-patterns #33. Note `đã nhằm mục đích` is correct but slightly stiff; a native editor would more likely recast as `hướng tới việc...` and let context carry the tense.
- **Meaning drift (left unfixed):** `contributing/index.md:15` reads `không còn tiếp nhận người dùng mới làm dịch giả` = "no longer accepting new *users* as translators"; English is "no longer onboarding new translators". Should be `dịch giả mới`.
- **Register:** `các tác phẩm của họ` for "their work" in the gratitude paragraph -- `tác phẩm` means artistic/literary works. `công sức` or `các bản dịch của họ` fits better.
- **Four renderings of "translator" across six files:** `dịch giả` (program page, page-collectibles), `người dịch` (get-involved), `người dùng mới làm dịch giả` (contributing), `biên dịch viên` (common.json). Worth settling on `dịch giả`.

## PR #18942 (intl/pending-dev) -- 2026-08-05 -- Score 8.4/10
Scope: accounts `CREATE2` + `page-app-descriptions`/`page-apps`/`page-developers-tools-descriptions`/`page-values` + full `scaling/plasma/index.md` retranslation.

**Fixed in this branch:**

- #42 `{#contract-accounts}` heading restored from the pre-PR blob
- #43 blank line before `{#validators-keys}` restored

**Open (native call needed):**

- **plasma:** `claim` flattened into the glossary form `yêu cầu nhận` where the sense is *assertion*, producing `một yêu cầu nhận định rằng` ("a request for assessment that"); should be `một khẳng định rằng`. The other use at L63 (claims to funds) is correct.
- **plasma:** `commitment scheme` -> `kế hoạch cam kết` ("commitment plan"); cryptographic `scheme` is `lược đồ`. `collation headers` -> `tiêu đề đối chiếu` ("comparison headers"); keep `collation`.
- **plasma:** load-bearing vocabulary split inside one fresh file — funds (`quỹ tiền` vs `tiền`/`số tiền`, 3 forms), malicious (`độc hại` vs `ác ý`), data unavailability (2), cryptographic proof (`chứng minh` vs `bằng chứng`), rollup (3 forms). `arbitrary users` -> `người dùng ngẫu nhiên` ("random users").
- **accounts:** `` Đây là cách hoạt động `CREATE` suy ra `` garden-paths, because `cách hoạt động` is the fixed idiom "how it works"; use `lệnh`/`toán tử`.
- #46 `các nút mật mã`; "shape its build" -> `định hình lối chơi` ("shape gameplay") loses the character-build sense.
- **Systemic, locale-wide:** ETHGlossary casing leaks mid-sentence capitals into Vietnamese prose (`Ví`, `Địa chỉ`, `Tài khoản`, `Bản cuộn`, `Chuỗi khối`, `Giao thức`). Fix at the glossary/prompt level, not per file.

**Notes:**

- `đúc Taruchi` for "mint" is glossary-correct (`mint => đúc`); brands intact.
- Zero ETHGlossary deviations across both files, verified against 60 plasma terms + 43 accounts terms, including the `zero-knowledge => không tri thức` vs `zero-knowledge proof => Bằng chứng không kiến thức` split and lowercase `l2`/`danksharding`.
- Tense-neutrality (#33) handled: `chưa được triển khai` carries "not yet".

## PR #19015 (intl/pending-dev) -- 2026-08-10 -- Score 8.4/10 (pre-fix)

- Scope: 11-12 files (8-9 markdown + common / learn-quizzes / page-what-is-ethereum JSON). Fleet avg 8.4.
- Dropped `[bản nâng cấp London]` and `[bản nâng cấp Pectra]` links restored. **Its historical untranslated-chunk failure mode was absent** (zero English prose found). Open: `exposure` -> `tiếp xúc` (physical contact) in 2 quiz keys where the article itself correctly uses `tiếp cận`; `client` rendered 3 ways across files.
- Fleet-wide items fixed in this branch for every locale: the `<p></p>` MDX build-breaker (8 locales), the `.pdf` autolink corruption (#50), the deleted `{#will-my-smart-contracts-change}` FAQ section (#32), the missing `<QuizWidget>` component (#49), and the two stale glamsterdam prose clauses (#51 -- `Q4 2026` and the stakers/liquidity sentence).

## PR #19076 (intl/find-wallet-translations) -- 2026-08-14 -- Score 9.2/10

Scope: `page-wallets-find-wallet.json` only -- 47 added keys (persona hero copy + a new `page-find-wallet-fee-*` disclosure cluster), 1 changed (`persona-legend` filter -> browse), 5 removed. Fleet avg 9.35.

**Fixed in this branch:**

- `get-wallet` `Tải {wallet}` -> `Nhận {wallet}` (critical: `Tải` = *download*. The CTA is unconditional in the wallet modal and links to `wallet.url`, and the page lists 7 hardware wallets carrying `device` fees -- Ledger, Trezor, Keystone, GridPlus Lattice1, Cypherock X1, Burner, imKey Pro -- so it read "Download Ledger Nano X" for a physical device you buy. vi's own corpus already had the right verb: `page-start.json` renders "Get wallet" as `Nhận ví`).

**Open (native call needed):**

- `fee-row-label` -> `Những gì bạn phải trả` = "what you must pay" (the amount); prefer `Bạn trả cho những gì`.
- `fee-label-shield-unshield` -> `che giấu` is *conceal/cover up*, used for concealing wrongdoing. The privacy sense survives but the valence is wrong (#57).
- `fee-qualifier-stablecoins-lower-l2` -> bare lowercase `các l2` vs the file's `Lớp 2` (#53).

**Notes:**

- Diacritics complete and correct throughout; vi's historical untranslated-chunk failure mode is absent.

## PR #19115 -- staking redesign (6 MD + 1 JSON), 2026-08-19

**Score: 8.2/10** (fleet avg 7.8 -- lowest recorded in this series; the gap is structural, not linguistic)

Signature untranslated-English-chunk failure is ABSENT -- verified paragraph-by-paragraph across all 6 files and 279 JSON keys. No duplication from the two pipeline passes. Remaining: `số dư hiệu quả` vs glossary `hiệu dụng`, Staking Launchpad translated in 3 of 14 places, and an ETHGlossary casing leak confined to one file (15 mid-sentence capitals from entries that ship capitalized).

Fleet-wide defects also present in this locale (see known-patterns #60-64): heading-anchor rotation in `run-a-node`, reverted `<Card title>` attributes, untranslated image alt text, and the `</ExpandableCard>` -> `</ButtonLink>` MDX breaker. All repaired in this PR.

## PR #19034 (intl/pending-dev) -- 2026-08-20 -- Score 8.8/10
Scope: new `page-open-source.json` (228 keys) + retranslated `community/research/index.md`, plus 3 single-key JSON changes. Fleet avg 8.67, median 8.80.
**Fixed in this branch:**
- AI prompt-card fill-in blanks (`[app]`, `[my device]`, `[my system]`, `[this]`, `[this error]`, `[App]`) translated -- they were shipped as verbatim English.

- `oracle` kept Latin and newly capitalized at 2 changed lines, against the glossary (`nguồn cấp dữ liệu`) and 255 tree occurrences.

**Open (native call needed):**

- Two pre-existing lines in the same section carry the same wrong form (L436 heading, L440 link) -- out of scope here.
- `tính hợp lệ` (validity) for "soundness" -- a distinct proof-system property.
- `Mã nguồn mở dễ dãi` injects a mildly pejorative "lax" valence into the neutral "permissive" license label.
- `Kiểm tra AlternativeTo` ("inspect/test") for the "Check out" button.
- `Giao thức`/`giao thức` split 10:9 within one file (the locale-wide glossary casing leak).

## PR #19326 (intl/pending-dev) -- 2026-09-28 -- Score 8.0/10

Scope: `developers/docs/accounts/index.md`, `smart-contracts/languages/index.md`, `smart-contracts/testing/index.md`, `src/intl/vi/page-apps.json`. 16 critical, 14 warnings. Brand 9/10 | Technical 6/10 | Semantic 8/10 | Consistency 7/10 | Tone 10/10. Fleet average 8.1 across 24 locales.

**Fleet-wide patterns (see known-patterns #79/#80):**

- Translated Geth/`clef` console output: vi affected on the full block; restored byte-exact from the English source. 17 of 24 locales hit.
- Whitehat parenthetical at `testing/index.md:245`: pre-existing, not introduced here; fixed anyway.
- Bare-acronym over-expansion in `page-apps.json`: collapsed to the ETHGlossary short form.
- Trailing newline stripped at EOF by this run's writer; restored. Cosmetic only, no gate was checking it.

**Notes:**

- Zero ETHGlossary deviations across all 4 files and no untranslated English chunks; vi's historical failure mode was absent. Both critical classes were the fleet-wide mechanical patterns.
- `testing/index.md:154` **adds** a `)` that the English source is itself missing. The paren bug is upstream in `public/content/developers/docs/smart-contracts/testing/index.md:154`.



## PR #19357 (intl/pending-dev, full sweep) -- 2026-09-30 -- Score 8.9/10

Scope: full sweep, ~191-198 files. Sampled for idiom: largest prose diffs; glossary triage over scripted candidates restricted to changed lines.

**Fixed in this branch:**

- `page-find-wallet-private-transactions-desc` restored from the pre-rename `page-find-wallet-privacy-desc` value (shipped in English fleet-wide, known-patterns #81).

**Open (warnings):**

- learn-quizzes:1315 misattached "largest"; open-access `giao tiếp linh hoạt` for resilient.
- Mid-sentence capitalized glossary terms still leak (known, glossary/prompt-level).

## PR #19474 (intl/pending-dev, /organizations namespaces) -- 2026-10-14 -- Score 9.2/10

Scope: full PR diff, ~27 files (8 new page-organizations*.json, common.json, small MD href/EIP updates). Label/meta acronym trim applied fleet-wide (known-patterns #86).

**Fixed in this branch:**

- `tokenization` `node` -> `nút` (glossary).

**Open (warnings):**

- client `client`/`máy khách` split; rollup `bản cuộn`/`Rollup` mix; glossary mid-sentence capitals leak.

## PR #19556 (intl/pending-dev, run 39679413921) -- 2026-10-21 -- Score 8.4/10

Scope: 26 files (smart-contracts/security + app-plasma retranslations, prediction-markets, scam-token-tricks, new `page-wallet-descriptions` / `component-catalog-item`, founders/stories JSON).

**Fixed in this branch:**

- `page-founders-tag-{accelerator,events,mentorship}` restored from dev (#81)
- security:208 English pronoun leaked (`giám sát them ngoài chuỗi` -> `giám sát chúng ngoài chuỗi`)
- common.json:10 acronym expanded in breadcrumb (#80) (`"Thêm dự án khoa học phi tập trung (DeSci)"` -> `"Thêm dự án DeSci"`)
- common.json:76 acronym expanded in breadcrumb (#80) (`"Tổ chức tự trị phi tập trung (DAO)"` -> `"DAO"`)
- common.json:85 acronym expanded in breadcrumb (#80) (`"Tài chính phi tập trung (DeFi)"` -> `"DeFi"`)
- common.json:89 acronym expanded in breadcrumb (#80) (`"Khoa học phi tập trung (DeSci)"` -> `"DeSci"`)
- common.json:142 acronym expanded in breadcrumb (#80) (`"Công nghệ trình xác thực phân tán (DVT)"` -> `"DVT"`)
- common.json:171 acronym expanded in breadcrumb (#80) (`"Tài chính tái tạo (ReFi)"` -> `"ReFi"`)
- common.json:40 acronym expanded in breadcrumb (#80) (`"Tài sản thế giới thực (RWA)"` -> `"RWA"`)

**Open (native call needed):**

- common.json:151: ETHGlossary deviation. `ethereum-foundation` is scriptRule `translate` and the vi form is `Tổ chức Ethereum`. The vi corpus uses that form 35 times and this new key uses Latin. Flag for human review (`"Ethereum Foundation"` -> `"Tổ chức Ethereum"`)
- developers/docs/smart-contracts/security/index.md:440: ETHGlossary deviation. `oracle` is scriptRule `translate` → `nguồn cấp dữ liệu`. This is a regression: the pre-PR heading matched the glossary. Flag for human review (`#### Thao túng oracle {#oracle-manipulation}` -> `#### Thao túng nguồn cấp dữ liệu {#oracle-manipulation}`)
- developers/docs/smart-contracts/security/index.md:452: Same `oracle` deviation, also a regression. Flag for human review (`##### Cách ngăn chặn thao túng oracle` -> `##### Cách ngăn chặn thao túng nguồn cấp dữ liệu`)
- developers/docs/smart-contracts/security/index.md:454: Same `oracle` deviation, also a regression. Flag for human review (`[tránh thao túng oracle]` -> `[tránh thao túng nguồn cấp dữ liệu]`)
- page-wallet-descriptions.json:33: ETHGlossary deviation. `blockchain` is scriptRule `translate` → `chuỗi khối`. Flag for human review (`từ nhiều blockchain` -> `từ nhiều chuỗi khối`)
- page-wallet-descriptions.json:35: Same `blockchain` deviation. Flag for human review (`dành cho nhiều blockchain` -> `dành cho nhiều chuỗi khối`)
- page-wallet-descriptions.json:42: Same `blockchain` deviation. Flag for human review (`trên các blockchain` -> `trên các chuỗi khối`)
- common.json:149: ETHGlossary deviation. `fork` is scriptRule `translate` → `phân nhánh`, and vi prose elsewhere already uses `các đợt phân nhánh`. Flag for human review (`"Lịch sử các đợt fork"` -> `"Lịch sử các đợt phân nhánh"`)
- 13 warnings in the PR review (see the PR #19556 review body).

**Summary:** The new prose (prediction markets, wallet descriptions, founders, SolidRPC/eth.zig entries) is fluent and accurate. The retranslation pass undid several glossary-correct forms (oracle, the availability-bond wording) and spread the known mid-sentence capitalization leak. The criticals are concentrated in common.json breadcrumb acronym expansion and three untranslated founders tags.

## PR #19568 (intl/pending-dev) -- 2026-10-22 -- Score 9.0/10
Scope: 6 repaired developer tutorials (hello-world, mint/view/write NFT series, sending-transactions, using-websockets), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- Duplicated `json` response block in how-to-write-and-deploy-an-nft removed (known-patterns #93)
- Code-fence drift restored from English: `sh` tags, `npm install dotenv` (known-patterns #92)

**Notes:**

- Warnings: glossary capitals mid-sentence; NFT spelled out too often; chúng tôi/chúng ta mixed.

## PR #19803 (intl/pending-dev) -- 2026-11-16 -- Score 9.8/10
Scope: 2 repaired developer tutorials (develop-and-test-dapps-with-a-multi-client-local-eth-testnet, how-to-use-echidna-to-test-smart-contracts), changed lines only. creating-a-wagmi-ui-for-your-contract was quarantined at the gate in all 24 locales (known-patterns #97). Scores are for the PR's initial state.

**Fixed in this branch:**

- None needed

**Open / notes:**

- Glossary capitals mid-sentence (`Chuỗi khối`, `Địa chỉ`) at multi-client 33/104/138 -- known vi pattern, left as is
- `dApp` in title/description vs `dapp` in body -- informational

## PR #19901 (intl/pending-dev) -- 2026-11-25 -- Score 8.4/10
Scope: gas page, translation-program page, page-developers-index.json (3 files), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- Gas page inline code spans restored to English (known-patterns #101 recurrence)

**Open / notes:**

- Glossary capitals (`Giao thuc`, `Tai khoan`, `Vi`) leak into mid-sentence; ambiguous clause at gas:89.
- `page-developers-index.json` lost its final newline vs dev (matches en; cosmetic)

## PR #19993 (intl/pending-dev) -- 2026-11-28 -- Score 8.4/10
Scope: 15 developer tutorials (incremental updates), changed lines only; no page-courses.json for this locale.

**Fixed in this branch:** none beyond the coordinator's. Sweeps found nothing critical.

**Open / notes:**

- Glossary capitals leak mid-sentence on changed lines (`Tài khoản`, `Địa chỉ`, `Chuỗi khối`, `Gas`; erc20-annotated-code, short-abi); warning, known-patterns #113.
- `khối dữ liệu` for "blob" (short-abi:32, :53, :62) collides with `khối` = block; warning.
- `tags: ["lớp 2 (L2)"]` keeps the glossary `(L2)` that English lacks (case-only change in this PR); warning.
