# Hindi (hi) -- Translation Review Findings

## PR #20149 (intl/pending-dev, run 48535798672) -- 2026-12-10 -- Score 8.4/10
Scope: new `page-security`, `-ethereum`, `-online`, `-scams` namespaces (full), `common`/`page-apps`/`page-community-support`/`page-values` incremental, `scams`, `misconceptions`, `roadmap/security`, `quantum-resistance` markdown; verify-structure, MDX compile, ICU/tag/arg parity, key parity, ETHGlossary filter on all four namespaces, per-term frequency across namespaces, unchanged-line diff against dev (#147).
Fixed (critical): `रिकवरी फ़्रेज़` x5 to `वाक्यांश` (wallets pages); `घोटाला`/`घोटालेबाज़` in `page-security-online` to the `स्कैम`/`स्कैमर` of the other three namespaces; `एआई` x3 to Latin `AI`; `टू-फ़ैक्टर` x4 to dev's `टू-फैक्टर`; `लेनदेन` x3 to `लेन-देन` in scams.md; link text `faucets` to `फॉसेट`; drifted unchanged lines restored to dev (scams 3, misconceptions frontmatter 2, security ExpandableCard title 1, quantum rows 3); `bridge-tokens` `(L2)` back to `(l2)`. Open: scam is `घोटाला` in scams.md and dev (147 on dev) but `स्कैम` in the new namespaces; `डिवाइस`/`उपकरण` both used; `Frame Transactions (EIP-8141)` link text Latin while bn/ta/te/mr transliterate.

## PR #20091 (intl/pending-dev, run 47443355100) -- 2026-12-04 -- Score 8.6/10
Scope: `glossary-tooltip.json` (122 new terms and definitions, 244 values) and `component-account.json` (4 new keys), changed values only. verify-structure, ICU/tag parity, number parity against English, U+3002/U+2060, script and Mainland/Taiwan-term sweeps, ETHGlossary and `glossary.json` term comparison. `component-account.json` clean everywhere.

**Fixed in this branch:**

- `Keccak-256`, `Ethash` Latin (#141).

**Open (warnings):**

- Terms differ from glossary.json (`बाइज़ेंटियम` vs `बायज़ेंटियम`, `कटौतीकर्ता` vs `स्लैशर`).

## PR #20060 (intl/pending-dev) -- 2026-12-02 -- Score 8.6/10
Scope: web3 (new `WebErasDiagram`, web1/web2/web3 rename), glamsterdam and building-on-ethereum-in-2026 (Hoodi update), 7702 (delegation guide link); changed lines diffed against dev.
Fixed (critical): `metaTitle` left English in web3 (known-patterns #135) translated; sentence-initial Latin `Web3` aligned to the glossary form on 5 prose lines; unchanged English paragraphs restored to dev wording in glam/building/7702 (known-patterns #130, #135).
Open: hi 7702 and glam unchanged paragraphs restored to dev; 7702 keeps dev's injected English glosses (`(dapp)`, `(whitelist)`, `(modifier)`), `एथेरियम फाउंडेशन` is the glossary form beside `इथेरियम`.

## PR #20052 (intl/pending-dev) -- 2026-12-02 -- Score 8.5/10
Scope: component-diagrams (about 146 lines: vending machine, rollup cost, web eras, zk proof game), 3 page-courses keys, zero-knowledge-proofs + smart-contracts incremental. Scripted ICU/tag/arg/stray/native-digit sweeps over changed keys: clean.
Fixed (critical): zero-knowledge-proofs L143-163 reverted to English (`true`/`false`, `**Completeness**`, `**Soundness**`, `**Challenge**`, `**Response**`, `interactive`, `Peggy`/`Victor`/`Jean-Jacques Quisquater`) -> dev forms (known-patterns #130).
Open: `वेब1` Latin digit (glossary form); `कॉन्ट्रैक्ट खाता` is not used in the new keys (glossary quirk).

## PR #20043 (intl/pending-dev) -- 2026-12-01 -- Score 8.8/10
Scope: `creating-a-wagmi-ui-for-your-contract` (incremental), diffed against dev.

Fixed (critical): the incremental run switched changed lines to the glossary `अनुबंध` / `लेन-देन` but left 9 `कॉन्ट्रैक्ट` and 2 `लेनदेन` in untouched lines and frontmatter, so the file mixed both; all unified to `अनुबंध`, `स्मार्ट अनुबंध`, `लेन-देन`. Double-backtick headings ``` ``Timer`` ``` / ``` ``Greeter`` ``` back to single.

## PR #20037 (intl/pending-dev) -- 2026-12-01 -- Score 8.7/10
Scope: first full `page-courses.json` (1769 keys), scripted ICU/tag/placeholder/script/glossary sweeps over all keys plus about 250 keys read against English. Structure clean (0 ICU, tag, placeholder, apostrophe, U+3002/U+2060 or native-digit findings). Fixed: 17 plural hints put the verb outside the branches (`1 ... हैं`, known-patterns #125); `कॉन्ट्रैक्ट खाता` x2 -> `अनुबंध खाता`; `ईथेरियम` -> `इथेरियम`; widget `ब्रिज किया गया ETH` x6 -> glossary `सेतु` (#124); course cross-reference `ETH अप क्लोज़`/`पाठ्यक्रम` aligned to the title and `कोर्स`; `(L2)` dropped after the layer 2 course title; ungrammatical `सत्यापक के किसे चुनने` rewritten; Lovelace fact deduplicated.
Open: `सेतु किया गया ETH` calque (about 15 sites, consistent); injected English glosses `(revoke)`, `(approve all)`, `(undo)`, `(final)`, `(slashed)`, `(friendship scam)`; `(PoW)`/`(PoS)` after spelled-out proof of work/stake (glossary form, kept); iOS UI labels `Share`/`Add to Home Screen` left Latin (matches mr).

## PR #20029 (intl/pending-dev) -- 2026-11-30 -- Score 8.8/10
Scope: 55 md (about 25 incremental or alt-only, 1 new 7702 guide) + 31 JSON (no page-courses; hi still pending); scripted sweeps over all changed lines. Fixed (critical): English `description:` in prediction-markets (#120, ETHGlossary `इथेरियम`); alt `एथेरियम फाउंडेशन` -> `इथेरियम फाउंडेशन`. Open: `जेसन-आरपीसी` in the 7702 guide (glossary-sanctioned, alias JSON-RPC exists); `एसेट` replaced `संपत्ति` in the security airdrop paragraph; gasless-token fence 63 whitespace drift predates the PR.

## PR #19993 (intl/pending-dev, runs 46112784113/46112790344/46118259298) -- 2026-11-28 -- Score 9.0/10
Scope: 17 developer tutorials (incremental updates), changed lines only; read 5 diffs in full (clear-signing, short-abi, erc20-with-safety-rails, secret-state, token-integration-checklist) plus scripted sweeps over all 17 (U+3002/U+2060/foreign script/native digits, `(ABBR)` against English, fence-vs-English, glossary-variant counts, leaked glossary notes). No JSON.

Fixed (critical): U+3002 ending a code comment (erc20-annotated-code:99) -> `।`; `स्लिथर के` -> `Slither के` (token-integration-checklist:73-74); added `(EOA)` after the spelled-out long form (short-abi:80) and `(PoW)`/`(PoS)` after spelled-out proof-of-work/stake (yellow-paper-evm:20) removed.

Open (warnings): `कॉन्ट्रैक्ट` x27 in short-abi (dev already used it; file-internal consistency kept) vs glossary `अनुबंध`; `लेनदेन हैश` (app-plasma:571); injected English glosses (`(exploits)`, `(raw hex calldata)`, `(compromised)`, `(skeleton)`, `(clear signing implementations)`); `Uniswap` still `यूनिस्वैप` on 11 unchanged uniswap-v2 lines, `ओपनजेपेलिन` on 8 unchanged erc20-annotated-code lines, `मेटामास्क` app-plasma:146 (unchanged from dev).

## PR #19983 (intl/pending-dev, run 46014807045) -- 2026-11-27 -- Score 8.5/10
Scope: 15 markdown pages (adds nodes-and-clients index), changed lines only; read 9 diffs (run-a-node, nodes-and-clients, ethash, patricia, statelessness, verkle, supply, privacy, nodes-as-a-service) plus scripted sweeps. No JSON in this PR. U+3002/U+2060/foreign-script/SPDX/untranslated sweeps clean.

Fixed (critical): `actor` as stage performer (known-patterns 37b/106): privacy L60 `केंद्रीय अभिनेता (actor)` -> `केंद्रीय पक्ष`, statelessness L29 `परोपकारी अभिनेता` -> `परोपकारी प्रतिभागी`; client names in run-a-node table/notes (`बेसु/एरिगोन/geth/नेदरमाइंड/रेथ` -> Latin, lowercase `geth` too) and nodes-and-clients table rows, Erigon/Lodestar paragraphs, `टर्बो-गेथ` -> Turbo-Geth, nodes-as-a-service `लाइटहाउस` L101; `जेसन-आरपीसी` -> JSON-RPC (patricia, statelessness, nodes-as-a-service); long forms added where English is bare (112): `विकेंद्रीकृत एप्लिकेशन (dapp)`, `विकेंद्रीकृत स्वायत्त संगठन (DAO)` x2, `लेयर 1 (L1)` link text, `कोहाकू (Kohaku)` -> Kohaku; `वैलिडेटर(्स)` -> glossary `सत्यापक` (statelessness 4, supply 6; same on dev, tree uses सत्यापक in 89 files); patricia `कॉन्ट्रैक्ट` -> `अनुबंध` x5 (glossary `स्मार्ट अनुबंध`, dev form, #104).

Open (warnings): hi nodes-and-clients table cells `Mainnet`/`Archive, Pruned` localized (`मेननेट`, `आर्काइव, प्रून`) where dev kept Latin; other nodes-and-clients lines still carry `प्रिज़्म/निम्बस/टेकु/लाइटहाउस/गेथ` on unchanged lines; `पहला कदम भेज दिया गया है` (shipped) in statelessness; `स्टेट रूट`/`स्टेट ट्री` vs glossary `स्थिति` in patricia; privacy L40 `अभिनेता` (pre-existing, unchanged line); `सर्जियो डेमियन लर्नर` person name transliterated in ethash; merge `कॉन्ट्रैक्ट` x5 unchanged from dev.

## PR #19979 (intl/pending-dev, run 45975411591) -- 2026-11-27 -- Score 8.6/10
Scope: 71 md pages + 20 JSON namespaces incremental updates (dev-tools descriptions, glossary, page-*). Sampled ~35 md diffs and ~120 JSON keys, changed lines only.

**Fixed in this branch:**

- anatomy: `पता` left in direct case before postpositions (`पता पर/को/से/तक/में/के अनुसार`) on 14 changed code-comment lines -> `पते`
- interact-with-other-contracts: `// SPDX-License-Identifier: MIT` translated to `SPDX-लाइसेंस-पहचानकर्ता` x2 (known-patterns #92) -> restored
- Latin names restored: `Robust Incentives Group` (community/research:388, #19034 recurrence), `Coinbase Cloud Node` (apis/backend x2, hybrid `कॉइनबेस Cloud Node`), `Lodestar`/`Nimbus` (light-clients, javascript), `Erigon, Nethermind` (node-architecture caption), `AaveKit Aave`, `जेसन-आरपीसी` -> `JSON-RPC` x8 in tools descriptions (unchanged dev lines left)
- `डेवकॉन` restored in devcon-mumbai-coming-2026 title/description/body (the PR flipped to Latin `Devcon`, #19142); `YouTube` kept Latin
- `कॉन्ट्रैक्ट` -> `अनुबंध` (storage:10, interacting link text); `London` -> `लंदन` (roadmap/security:82)
- glossary.json `block-builder-term` left as English `Block builder` -> `ब्लॉक निर्माता`; page-get-eth meta-description `रिवॉर्ड` -> `पुरस्कार`, `साथियों` -> `पीयर`

**Open (warnings):**

- Slither/Echidna/Manticore stay transliterated (`स्लिथर`, `एकिड्ना`) in the Trail of Bits tutorials: pre-existing dev convention, not normalized.
- Injected English parentheticals in anatomy code comments (`(constant)`, `(expression)`, `(array)`, `(modifier)`, `(revert)`, `(unique)`), `करप्शन (corruption)`, `जेनेसिस (genesis)`.
- bridges: further-reading link titles shipped in English (dev had Hindi); `फ़ैक्टरी` -> `फैक्ट्री` drift in interact-with-other-contracts; `ईथेरियम` spelling in eips description.
- oracles: `स्मार्ट कॉन्ट्रैक्ट` still used in 5 changed lines (present on dev, not normalized).

## PR #19962 (intl/pending-dev) -- 2026-11-26 -- Score 8.9/10
Scope: `component-diagrams.json`, 257 changed keys (Merkle proof, optimistic rollup, base fee, Gasper finality, ZK-rollup diagrams), changed lines only.

Fixed: `कॉन्ट्रैक्ट` to the glossary and dominant `अनुबंध` in 14 values (#104 drift; zk keys only). Open: injected English parentheticals `(leaves)`, `(bisection)`, `(calldata)`; `उम्मीदवार रूट` for candidate root.

## PR #19946 (intl/pending-dev) -- 2026-11-26 -- Score 9.2/10
Scope: new `component-account.json` (42 keys) and 19 new `page-start.json` keys.

Fixed: none needed. Open: `account-sessions-hint` `यह कभी नहीं कि यह कौन सा डिवाइस है` is a clipped calque of 'never which device it is'.

## PR #19902 (intl/pending-dev) -- 2026-11-25 -- Score 8.8/10
Scope: 7-8 re-translated pages (pos, portal-network, optimistic-rollups, zk-rollups, verifying, erc-721-vyper, SQL tutorial, glamsterdam), full PR review, sonnet agents.

Fixed: actor as film actors x3 (#37b recurrence), property as sampatti x2, epoch yugon to epok, opcode spelling, committee to samiti. Open: enshrined as sunishchit, portal heading singular.

## PR #19815 (intl/pending-dev) -- 2026-11-24 -- Score 8.3/10
Scope: 12 re-translated dev-docs/roadmap pages with interactive diagrams + new `component-diagrams.json` namespace (933 keys), reviewed against English at PR head 86deeb25cd.

Fixed: peer-das caption swap, checkpoint, builder, deploy (tainat), accounts contract regression (anubandh). Open: kadam vs charan, dashed rendered as dharashayi, derive rendered as prapt karen.

(Earlier findings from PR #17101 live in known-patterns.md.)

## PR #18772 (community-stories.json, 2026-07-10) -- 8.2/10
- CRIT fixed: double-negation inversion in story-0x3liza-eth: "a lack of trust" -> "अविश्वास की कमी" (lack of DIStrust = trust exists) -> corrected to "विश्वास की कमी". New pattern-4 variant: negating an already-negative noun.
- WARN (unfixed, fleet-consistency): smart contract as स्मार्ट कॉन्ट्रैक्ट here vs site convention स्मार्ट अनुबंध (common.json); Web2 transliterated वेब2 but Web3 kept Latin (asymmetric); "ship" rendered 2 ways in story-jatin-pandya.
- "client" correctly क्लाइंट -- PR #17101 fix held.

## PR #18925 (privacy roadmap + 2 video transcripts) -- 2026-07-27 -- 9.1/10

**Fixed (critical):** `शून्य-ज्ञान प्रूफ़` -> `शून्य-ज्ञान प्रमाण` (6 sites in `roadmap/privacy`) — the head noun was transliterated rather than taken from the compound glossary entry. Bare/adjectival uses at L88/L90 (`शून्य-ज्ञान वर्चुअल`, `शून्य-ज्ञान होता`, `शून्य-ज्ञान के`), L104 passport, L122 voting left unchanged. `गुमनामी सेट` -> `अनामिकता समूह`.

**Not fixed (warning):** 3 Latin speaker labels; `attester` rendered three ways across the PR (प्रमाणकर्ता / अनुप्रमाणक / अटेस्टिंग नोड).

## PR #18942 (intl/pending-dev) -- 2026-08-05 -- Score 9.2/10
Scope: accounts `CREATE2` + `page-app-descriptions`/`page-apps`/`page-developers-tools-descriptions`/`page-values`.

**Fixed in this branch:**

- #43 blank line before `{#validators-keys}` restored
- #44 `Arbitrum One` de-hybridised in `app-session-description`

**Open (native call needed):**

- #48 "exposure" -> `जोखिम` (risk) loses the transparency/exposed-ness antithesis.
- "onion" handled two ways in one file: `onion (Tor)` Latin in `app-3xpl-description` vs `अनियन रूटिंग` in `app-session-description`, and `अनियन` is an off transliteration (standard is `ऑनियन`).
- `app-semaphore-description` "provable" -> `प्रमाणित` (certified, implies external certification) rather than `प्रमाणनीय`.

**Notes:**

- Both headline polysemy traps resolved correctly: "salt" -> `सॉल्ट` (not `नमक`), "mint" -> `मिंट करना` in the creature sense (not coinage, not the herb). Zero glossary deviations.
- `ciphernodes` -> `साइफरनोड्स` was judged acceptable: English lowercases it and it matches hi's existing `साइफरपंक`.

## PR #19015 (intl/pending-dev) -- 2026-08-10 -- Score 8.9/10 (pre-fix)

- Scope: 11-12 files (8-9 markdown + common / learn-quizzes / page-what-is-ethereum JSON). Fleet avg 8.4.
- `actor` -> `पक्ष` (was अभिनेता, film performer) -- hi `learn-quizzes.json` already rendered the same English phrase correctly, which is what confirmed it. Open: `non-trusted setup` twice rendered with the *untrustworthy* reading, which ETHGlossary's `trustless` note explicitly warns against -- native call.
- Fleet-wide items fixed in this branch for every locale: the `<p></p>` MDX build-breaker (8 locales), the `.pdf` autolink corruption (#50), the deleted `{#will-my-smart-contracts-change}` FAQ section (#32), the missing `<QuizWidget>` component (#49), and the two stale glamsterdam prose clauses (#51 -- `Q4 2026` and the stakers/liquidity sentence).

## PR #19076 (intl/find-wallet-translations) -- 2026-08-14 -- Score 9.5/10

Scope: `page-wallets-find-wallet.json` only -- 47 added keys (persona hero copy + a new `page-find-wallet-fee-*` disclosure cluster), 1 changed (`persona-legend` filter -> browse), 5 removed. Fleet avg 9.35.

**Fixed in this branch:** none -- no critical issues.

**Open (native call needed):**

- `fee-qualifier-free-under-fox-discounts` -> `के तहत` is the abstract "under/pursuant to" sense, not a numeric threshold; prefer `{usd} से कम पर मुफ़्त`. All four sibling Indic locales used a spatial word.
- `fee-qualifier-of-rewards` -> `इनाम` (prize) vs the tree-dominant `पुरस्कार` for staking rewards (#56).
- `nfts-hero-description` -> `आपके ... वस्तुओं` needs feminine `आपकी`; `पता लगाना` is weak for "explore".

**Notes:**

- All 12 matched glossary terms exact; fee cluster composes correctly under SOV with formal आप throughout.

## PR #19115 -- staking redesign (6 MD + 1 JSON), 2026-08-19

**Score: 7.0/10** (fleet avg 7.8 -- lowest recorded in this series; the gap is structural, not linguistic)

Worst structural damage in the fleet and hi-only: 18 markdown links and JSX spans wrapped in backticks in staking/saas, killing every link on the page (0 on dev). Also a run-a-node table header reverted to English (only locale affected). Negation inversion at solo:220; must->should modal in a JSON risk disclosure; saas swung wholesale from glossary `पुरस्कार` to `इनाम` and from `कंपाउंडिंग` to the semantically wrong `संयोजित`. `अभिनेता` recurrence.

Fleet-wide defects also present in this locale (see known-patterns #60-64): heading-anchor rotation in `run-a-node`, reverted `<Card title>` attributes, untranslated image alt text, and the `</ExpandableCard>` -> `</ButtonLink>` MDX breaker. All repaired in this PR.

## PR #19034 (intl/pending-dev) -- 2026-08-20 -- Score 8.4/10
Scope: new `page-open-source.json` (228 keys) + retranslated `community/research/index.md`, plus 3 single-key JSON changes. Fleet avg 8.67, median 8.80.
**Fixed in this branch:**
- AI prompt-card fill-in blanks (`[app]`, `[my device]`, `[my system]`, `[this]`, `[this error]`, `[App]`) translated -- they were shipped as verbatim English.
- `Robust Incentives Group` restored to English at 5 sites -- the name had been semantically translated with no English retained, making the EF team unsearchable.

- `auditable` -> `श्रव्य` (**audible**). Exactly 1 occurrence tree-wide (this one) vs 6 for the correct `ऑडिट करने योग्य`.
- Two inversions of relational "against": `के खिलाफ` (opposing) for "designing against standards" and "report progress against it".
- `accounting rigorously for` -> `लेखांकन` (financial bookkeeping).
- `priced` -> `मूल्यवान बनाया` ("made valuable") -- flipped a listed harm into a benefit.

**Open (native call needed):**

- `attestations` -> `सत्यापन`, colliding with `सत्यापक` (validator) in the same sentence; tree form is `अनुप्रमाणन` (279).
- `peer review` rendered two ways within one PR.

## PR #19142 (intl/pending-devcon-banner) -- 2026-08-21 -- Score 9.8/10
Scope: new `component-devcon-banner.json` (6 keys). Fleet avg 9.9.

**Fixed in this branch:**

- `Devcon` -> `डेवकॉन` in `title` and `subtitle`, matching devcon.org's own Hindi site. `logo-alt` stays Latin (title lockup / alt text).

**Note:** devcon.org ships `डेवकॉन` (retroflex ड, the standard IT-loanword form -- cf. `डेवलपर`) while `blog.ethereum.org/hi` ships `देवकॉन` (dental द). devcon.org wins: it is the event's own India-facing site and more recent, and the blog is pipeline output rather than independent authority. Record `डेवकॉन` in the glossary entry so the two stop disagreeing.


## PR #19326 (intl/pending-dev) -- 2026-09-28 -- Score 7.8/10

Scope: `developers/docs/accounts/index.md`, `smart-contracts/languages/index.md`, `smart-contracts/testing/index.md`, `src/intl/hi/page-apps.json`. 7 critical, 8 warnings. Brand 8/10 | Technical 9/10 | Semantic 7/10 | Consistency 5/10 | Tone 10/10. Fleet average 8.1 across 24 locales.

**Fleet-wide patterns (see known-patterns #79/#80):**

- Translated Geth/`clef` console output: hi not affected, the clef transcript was already English. 17 of 24 locales hit.
- Whitehat parenthetical at `testing/index.md:245`: not affected.
- Bare-acronym over-expansion in `page-apps.json`: collapsed to the ETHGlossary short form; **DAO, DEX** left expanded, hi has no bare short form in the `ui`/`tag` context.
- Trailing newline stripped at EOF by this run's writer; restored. Cosmetic only, no gate was checking it.

**Fixed in this branch (hi-specific):**

- `कॉन्ट्रैक्ट` -> glossary `अनुबंध` across `languages/index.md`, 25 sites: the PR flipped this file wholesale while its sibling `testing/index.md` kept the entry form. Plural-oblique phrases were restored first so the blanket pass did not bake in singulars
- "unsound" `अस्वस्थ` (= *unwell*) -> `अविश्वसनीय`
- "property" `संपत्ति` (= *wealth/asset*) -> `गुण`, 33 of 34 sites, with gender agreement corrected (`गुण` masc. vs `संपत्ति` fem.); `वित्तीय संपत्तियों` left alone, English there is "financial assets"
- `page-apps-ready-button` shipped untranslated English `"Go"` -> `जाएं`; hi was the only locale of 25 doing so
- `लेनदेन` -> `लेन-देन`; `इनाम` -> `पुरस्कार`

**Notes:**

- Acronym expansion hit 18 `page-apps` keys including short category-chip `-name` labels, where the Indic UI-tag rule mandates Latin. `DAO` and `DEX` have no hi short form so 6 keys stay expanded.



## PR #19357 (intl/pending-dev, full sweep) -- 2026-09-30 -- Score 8.0/10

Scope: full sweep, ~191-198 files. Sampled for idiom: largest prose diffs; glossary triage over scripted candidates restricted to changed lines.

**Fixed in this branch:**

- `page-find-wallet-private-transactions-desc` restored from the pre-rename `page-find-wallet-privacy-desc` value (shipped in English fleet-wide, known-patterns #81).
- privacy-online `vpn-criteria-lead` `बहुत कम लोग` -> `बहुत कम VPN`.
- privacy-online `vpn-table-2-does` -> `साइटें आपका स्थान पता न लगा सकें`.
- `social-networks:72` `लेनदेन` -> `लेन-देन`; page-learn `रिवॉर्ड कमाएं` -> `पुरस्कार कमाएं`.

**Open (warnings):**

- EIP/API/DeFi/NFT over-expansion (#80), incl. duplicated `(EIP) (EIP-8081)` in hegota:42.
- `खाता` oblique-case errors in open-access (4 keys); Geth back to Latin in bug-bounty.

## PR #19474 (intl/pending-dev, /organizations namespaces) -- 2026-10-14 -- Score 7.6/10

Scope: full PR diff, ~27 files (8 new page-organizations*.json, common.json, small MD href/EIP updates). Label/meta acronym trim applied fleet-wide (known-patterns #86).

**Fixed in this branch:**

- `smart-contracts/security/index.md` full MT retranslation regressed 143 `कॉन्ट्रैक्ट` + 11 `ओरेकल` -> restored `अनुबंध`/`अनुबंधों` and `ऑरेकल` (anchors/fences/links verified unchanged).
- `small-business` `compare-description` 120-day dispute window inverted (after -> for 120 days).
- `enterprise-privacy` database corruption `भ्रष्टाचार` -> `दूषित होने`; relational against `के खिलाफ` -> `के साथ`.
- `enterprise-l2s` `deployment-cta` left as English `Go` -> `जाएं`.
- `लेनदेन` -> `लेन-देन` (x7), smart contract glossary fixes in org JSON.

**Open (warnings):**

- Security file retranslation itself was legit (dev copy had 6 missing anchors + stray fence).

## PR #19480 (intl/pending-dev, wagmi backtick retranslation) -- 2026-10-14 -- Score 9.0/10

- Warning (pre-existing, unfixed): wagmi uses `कॉन्ट्रैक्ट` 22x vs glossary `अनुबंध`; "evaluate to" rendered as "evaluate X" (L238, L303).

## PR #19486 (intl/pending-dev, networks quarantine release) -- 2026-10-15 -- Score 8.6/10

- Fixed: glossary `staker` -> `स्टेकर/स्टेकरों` (3x), `peer` -> `पीयरों` (L17).
- Open: nukta `फ़ॉसेट` (32x) vs glossary `faucet` = `फॉसेट`; `फ़ॉसेट` is an alias of `testnet faucet`, upstream inconsistency. L122 ब्लॉकचेन gender `करता` -> `करती`.

## PR #19556 (intl/pending-dev, run 39679413921) -- 2026-10-21 -- Score 8.4/10

Scope: 26 files (smart-contracts/security + app-plasma retranslations, prediction-markets, scam-token-tricks, new `page-wallet-descriptions` / `component-catalog-item`, founders/stories JSON).

**Fixed in this branch:**

- `page-founders-tag-{accelerator,events,mentorship}` restored from dev (#81)
- security: `कॉन्ट्रैक्ट` -> `अनुबंध` restored (141 sites; `ओपनजेपेलिन कॉन्ट्रैक्ट्स` kept)
- app-plasma: `लेनदेन` -> `लेन-देन` restored (56 sites; `लेनदेन हैश` kept)

**Open (native call needed):**

- developers/docs/smart-contracts/security/index.md:442: `oracle` is spelled two ways in one paragraph. The glossary form is `ऑरेकल` (16 other sites use it). (`"ओरेकल समस्या"` -> `"ऑरेकल समस्या"`)
- developers/docs/smart-contracts/security/index.md:442: Second instance of the same oracle spelling (`ब्लॉकचेन ओरेकल` -> `ब्लॉकचेन ऑरेकल`)
- 13 warnings in the PR review (see the PR #19556 review body).

**Summary:** The prose is fluent and structurally clean, and the new prediction-markets and wallet copy is accurate. The score is pulled down by two retranslations that went back to non-glossary forms: the security page's contract term (the third time this has happened) and app-plasma's transaction term.

## PR #19568 (intl/pending-dev) -- 2026-10-22 -- Score 9.6/10
Scope: 6 repaired developer tutorials (hello-world, mint/view/write NFT series, sending-transactions, using-websockets), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- Duplicated `json` response block in how-to-write-and-deploy-an-nft removed (known-patterns #93)
- Code-fence drift restored from English: `sh` tags, `npm install dotenv` (known-patterns #92)

**Notes:**

- Glossary itself splits एथेरियम (Foundation) and इथेरियम.

## PR #19803 (intl/pending-dev) -- 2026-11-16 -- Score 9.6/10
Scope: 2 repaired developer tutorials (develop-and-test-dapps-with-a-multi-client-local-eth-testnet, how-to-use-echidna-to-test-smart-contracts), changed lines only. creating-a-wagmi-ui-for-your-contract was quarantined at the gate in all 24 locales (known-patterns #97). Scores are for the PR's initial state.

**Fixed in this branch:**

- echidna frontmatter `author` transliterated `ट्रेलऑफ़बिट्स`; dev and all other hi Trailofbits tutorials use Latin -> `Trailofbits`

**Open / notes:**

- echidna:747 relative clause attaches "returns int256" to transactions instead of the function -- native call

## PR #19901 (intl/pending-dev) -- 2026-11-25 -- Score 9.0/10
Scope: gas page, translation-program page, page-developers-index.json (3 files), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- Gas page inline code spans restored to English (known-patterns #101 recurrence)

**Open / notes:**

- `man` -> `mulya` (value vs price) regression at gas:46; API spelled out.
- `page-developers-index.json` lost its final newline vs dev (matches en; cosmetic)
