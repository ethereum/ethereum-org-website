# Polish (pl) Translation Review Findings

## PR #20149 (intl/pending-dev, run 48535798672) -- 2026-12-10 -- Score 8.3/10
Scope: four new `page-security*` namespaces (all values read), incremental JSON, `scams`, `misconceptions`, `roadmap/security`, `quantum-resistance`. verify-structure, MDX compile, ICU/tag parity, stray-character sweeps clean.

**Fixed:** `page-security.json` wrote `twoje`/`ci`/`cię` lowercase while the sibling namespaces and dev capitalize them (22 words); titles unified (`Jak chronić swoje krypto`, `Jak rozpoznać oszustwa krypto`, `fałszywe tokeny` as on dev); `pule wydobywcze` to `pule kopania` (glossary `kopanie`); `w niektórych jego oprogramowaniach`; `ETH2`; drifted unchanged lines restored (`roadmap/security` paragraph line 56, card title `dziś`, heading `wydajniejszy`, `quantum-resistance` summary points 1 and 3 and row `M*`, `scams` `(recovery scams)` gloss and paragraph, `misconceptions` frontmatter) (#153, #155).

**Open (warnings):** gendered masculine second person (`zdecydowałeś`, `wszedłeś`, `Zostałeś`); `(permits)`, `(dust)`, `(claim)`, `(giveaways)` glosses; `Drenery portfeli`.

## PR #20091 (intl/pending-dev, run 47443355100) -- 2026-12-04 -- Score 8.8/10
Scope: `glossary-tooltip.json` (122 new terms and definitions, 244 values) and `component-account.json` (4 new keys), changed values only. verify-structure, ICU/tag parity, number parity against English, U+3002/U+2060, script and Mainland/Taiwan-term sweeps, ETHGlossary and `glossary.json` term comparison. `component-account.json` clean everywhere.

**Fixed in this branch:**

- Dropped `(PoS)`/`(PoW)`/`(L1)`/`(L2)`/`(LST)` appended where English spells the term out (#142).

**Open (warnings):**

- `(Directed Acyclic Graph)`/`(offchain)`/`(payable)` English glosses; `Rozwidlenie` vs glossary.json `Fork`.

## PR #20029 (intl/pending-dev) -- 2026-11-30 -- Score 8.8/10
Scope: 55 md (mostly alt-only or incremental) + 36 JSON incl. first `page-courses.json`; scripted sweeps over all files.

**Fixed:** `prediction-markets` `description` English verbatim; `ipfs-decentralized-ui` had 5 headings regressed to English (`Rozpoczęcie pracy lokalnie`, `Przesyłanie`, `Korzystanie z IPFS`, `Wady`, `Odkrywalność poprzez ENS`).

**Open:** none notable; `page-courses.json` glossary coverage clean (flags were inflection false positives).

## PR #19993 (intl/pending-dev, runs 46112784113 / 46112790344 / 46118259298) -- 2026-11-28 -- Score 8.9/10
Scope: 17 tutorials, changed lines; sweeps over all 17 plus a prose read of uniswap-v2, reverse-engineering and all-you-can-cache. 3 critical fixed: LLM glossary notes leaked into code comments in `erc20-with-safety-rails` lines 108, 180, 200 (restored from English/dev). Open: none notable.

## PR #19983 (intl/pending-dev, run 46014807045) -- 2026-11-27 -- Score 8.9/10
Scope: 15 markdown files, changed lines; 7 diffs read in full (nodes-and-clients, ethash, data-structures x3, frameworks, transactions).

**Fixed in this branch (12 critical, #112):** `(NFT)` long form x2 (frameworks Crossmint, supply); `(DeFi)` x2 (GoldRush, supply); `(dapp)` long forms x3 (nodes-and-clients, Scaffold-ETH, Tenderly) -> `dapp`/`dappow`; nodes-and-clients `Maszyny Wirtualnej Ethereum (EVM)` -> `EVM`, `maksymalna wartosc do wyodrebnienia (MEV)` -> `MEV`; statelessness `zdecentralizowana organizacja autonomiczna (DAO)` -> `DAO` and `warstwy 1 (L1)` -> `weryfikacji L1`; privacy `zdecentralizowanych organizacjach autonomicznych (DAO)` -> `DAO`.

**Open:** `(PBS)` appended to `separacja proponujacego i budujacego` (3 sites); `konto posiadane zewnetrznie` is the ETHGlossary EOA form; table row for ethrex misaligned (renders fine); `blockchain` vs `blockchain-a` declension in nodes-and-clients.

**Notes:** sweeps clean for U+3002, U+2060, foreign scripts, SPDX.

## PR #19979 (intl/pending-dev, run 45975411591) -- 2026-11-27 -- Score 9.1/10
Scope: 19 JSON namespaces (diffs read in full) + 71 markdown pages (diffs read in full, changed lines only). 6 critical fixed, 0 open critical.

**Fixed in this branch:**

- `glossary.json` `byzantium-fork-definition`: English fragment `Difficulty Bomb Delay and Block Reward Reduction` left in the Polish sentence -> `czyli opóźnienie bomby trudności i zmniejszenie nagrody za blok`
- `glossary.json` `shielded-pool-term` `Pula osłonięta` -> `Osłonięta pula` (matches glossary-tooltip.json)
- `page-layer-2-networks.json` `page-layer-2-networks-main-network` `Główna sieć` -> `Sieć główna` (ETHGlossary mainnet)
- `verifying/index.md`: `binarnego interfejsu aplikacji (ABI)` and 2x `interfejsu programowania aplikacji (API)` expansions reverted to bare `ABI` / `API` (English is bare)
- `programming-languages/javascript/index.md` heading `klienty` -> `klienci`
- `page-get-eth.json` `page-get-eth-p2p-trusted-desc` `Ustalcie` (2nd plural) -> `Ustal` (rest of sentence is 2nd singular)

**Open (warnings):**

- `walidatory`/`walidatorzy` wobble: `roadmap/security` heading `Odporne walidatory` (was `Odporni walidatorzy`)
- `developers/docs/bridges` reading list: external article titles reverted from Polish to the English originals (matches en)
- `about/index.md` `Śledź postępy w Figma` (was `w Figmie`, uninflected); `a-developers-guide-to-ethereum-part-one` `Na twoim komputerze` lowercase `twoim`
- `contributing/index.md` `technologiami open-source i sanctuary` leaves `sanctuary` bare

**Notes:**

- ETHGlossary `non-fungible token` = `niewymienny token` vs `fungible token` = `token zamienny` (inconsistent pair); the repo uses both `niewymienny` (glossary, nft page) and `niezamienny` (older pages). Not changed.
- No U+3002, U+2060 or foreign-script characters in changed lines.

## PR #19973 (intl/pending-dev) -- 2026-11-26 -- Score 9.0/10
Scope: component-diagrams (5 new diagrams) and dev-tools descriptions (277 keys). 0 critical. Open: `pretendent` for challenger (claimant sense; `kwestionujacy` reads better), `Wszystkie {steps} krokow ... jest` agreement, `Budowniczowie` per glossary `budowniczy`.

## PR #19902 (intl/pending-dev) -- 2026-11-25 -- Score 9.0/10
Scope: 7-8 re-translated pages (pos, portal-network, optimistic-rollups, zk-rollups, verifying, erc-721-vyper, SQL tutorial, glamsterdam), full PR review, sonnet agents.

Fixed: klient warstwy wykonawczej x4, typos falzywych/przesylaja, mining to kopanie (SQL), klientow konsensusu. Open: wsad vs partia split across zk/optimistic pages, walidatory/walidatorzy, tu/impersonal mix in erc-721.

## PR #19815 (intl/pending-dev) -- 2026-11-24 -- Score 8.8/10
Scope: 12 re-translated dev-docs/roadmap pages with interactive diagrams + new `component-diagrams.json` namespace (933 keys), reviewed against English at PR head 86deeb25cd.

Fixed: pokwitowania replacing paragony (22 forms), ekwiwokacja. Open: missing `few` plural in 2 keys, gossip five ways, storage slot vs memory.

> **PR:** #18418 (intl/pending-dev)
> **Date:** 2026-06-16
> **Quality Score:** 9.8/10
> **Files reviewed:** 21 UI-string JSONs

## Issues Found

| Severity | File | Key | Issue | Fix |
|----------|------|-----|-------|-----|
| Critical (fixed) | glossary-tooltip.json | ommer-definition | Leaked sanitizer placeholder `<HTML-PLACEHOLDER-HTMLTAG-7ff424>` (pattern 22) | Restored to `<a href="/glossary/#pow">` |

## Notes

- Latin-script (brands stay Latin).
- No semantic inversions, no translated hrefs, no cross-script contamination, no transliterated domains. ICU placeholders and rich-text tags intact.
- The placeholder leak was a pipeline artifact (count mismatch in HTML restore), fixed in `json-batcher.ts`/`gemini.ts`; see `docs/solutions/logic-errors/intl-pipeline-html-placeholder-leak.md`.

## PR #18925 (privacy roadmap + 2 video transcripts) -- 2026-07-27 -- 9.5/10

**Fixed (critical):** `receipts` rendered in the retail sense `paragonów` (shop receipts) instead of the Ethereum sense (`ethereum-privacy-stack-andy-guzman` L105) -> `pokwitowań`. The same PR used `pokwitowań` correctly for "receipt-freeness" in `roadmap/privacy` L102.

**Not fixed (warning):** `walidatory` vs `walidatorzy` (non-personal vs personal plural) both used for validators.

## Glossary Anchors (pl)
- receipt = pokwitowanie (NEVER `paragon` — that is a shop receipt)

## PR #18942 (intl/pending-dev) -- 2026-08-05 -- Score 9.1/10
Scope: accounts `CREATE2` + `page-app-descriptions`/`page-apps`/`page-developers-tools-descriptions`/`page-values`.

**Fixed in this branch:**

- #42 `{#contract-accounts}` heading restored from the pre-PR blob
- #43 blank line before `{#validators-keys}` restored

**Open (native call needed):**

- #46 `ciphernodes` -> `węzłów szyfrujących`. The pl agent graded this **critical**; 14 other locales graded the same calque defensible, which is why it was left for an English-side fix rather than a one-locale edit.
- `app-kohaku-description` "adopt" -> `zaadaptować` (adapt/modify).
- `page-values-internet-list-open-code` regressed `w którym` to the colloquial `gdzie` with a non-spatial antecedent.

**Notes:**

- **Do not "fix" „sól" for salt.** Polish cryptography standardly uses *sól*, and the definitional framing plus quotes make the term-of-art reading unambiguous.
- `budowniczowie` for "builders" is house-consistent (31 occurrences in `src/intl/pl`). `wybijasz` for game-mint matches existing NFT usage.

## PR #19015 (intl/pending-dev) -- 2026-08-10 -- Score 8.8/10 (pre-fix)

- Scope: 11-12 files (8-9 markdown + common / learn-quizzes / page-what-is-ethereum JSON). Fleet avg 8.4.
- `receipt` -> `pokwitowanie` in both `receipts_root` table rows (was `paragon`, a till receipt) -- glamsterdam and learn-quizzes already had it right. Dropped `[aktualizacji London](/ethereum-forks/#london)` restored.
- Fleet-wide items fixed in this branch for every locale: the `<p></p>` MDX build-breaker (8 locales), the `.pdf` autolink corruption (#50), the deleted `{#will-my-smart-contracts-change}` FAQ section (#32), the missing `<QuizWidget>` component (#49), and the two stale glamsterdam prose clauses (#51 -- `Q4 2026` and the stakers/liquidity sentence).

## PR #19076 (intl/find-wallet-translations) -- 2026-08-14 -- Score 9.6/10

Scope: `page-wallets-find-wallet.json` only -- 47 added keys (persona hero copy + a new `page-find-wallet-fee-*` disclosure cluster), 1 changed (`persona-legend` filter -> browse), 5 removed. Fleet avg 9.35.

**Fixed in this branch:** none -- no critical issues.

**Open (native call needed):**

- `hardware-hero-description` -> `Inwestujesz długoterminowo?` reframes holding as investing (#58); prefer `Trzymasz długoterminowo?`.
- `new-to-crypto-hero-description` -> `abyś mógł` addresses a male reader; only 2 occurrences in all of `src/intl/pl`, so not a house pattern.
- `fee-qualifier-per-card` -> `{value}/kartę` puts accusative after a slash; unit-price convention is nominative or `za kartę`.

**Notes:**

- Plural branches verified correct: `Obsługuje` + one `1 sieć` (acc sg) / few `2 sieci` (acc pl) / many `5 sieci` (gen pl). Glossary-perfect including `wymiana` for swap.
- One of only 5 locales whose ETHGlossary L2 entry is correctly capitalized (#53).

## PR #19115 -- staking redesign (6 MD + 1 JSON), 2026-08-19

**Score: 8.8/10** (fleet avg 7.8 -- lowest recorded in this series; the gap is structural, not linguistic)

Highest score in the fleet. Only real criticals: `frazy seed`->`frazy odzyskiwania` (security-critical glossary term, correct 3x elsewhere in the same PR) and the dvt staking-pool conflation. `pokwitowanie` for receipt token held correctly. Animacy wobble now shows as `klienty`/`klienci` for software clients.

Fleet-wide defects also present in this locale (see known-patterns #60-64): heading-anchor rotation in `run-a-node`, reverted `<Card title>` attributes, untranslated image alt text, and the `</ExpandableCard>` -> `</ButtonLink>` MDX breaker. All repaired in this PR.

## PR #19034 (intl/pending-dev) -- 2026-08-20 -- Score 9.0/10
Scope: new `page-open-source.json` (228 keys) + retranslated `community/research/index.md`, plus 3 single-key JSON changes. Fleet avg 8.67, median 8.80.
**Fixed in this branch:**

- `events` -> `zdarzenia` (the Solidity/log-event word) in the community/outreach paragraph -> `wydarzenia`. Glossary over-application; regresses the pre-PR text and contradicts `common.json`.

**Open (native call needed):**

- `podążają dwoma podejściami:` dropped the preposition and left the list in the nominative.
- `z Erigon` missing instrumental declension.
- `klienty` (md) vs `klienci` (JSON) for the same referent.
- `solidność` for cryptographic soundness is a loose calque.
- Masculine-gendered past/conditional forms address a male reader at 3 sites.

## PR #19142 (intl/pending-devcon-banner) -- 2026-08-21 -- Score 9.6/10
Scope: new `component-devcon-banner.json` (6 keys). Fleet avg 9.9.

**Open (native call needed):**

- `Spotkaj się z ciekawymi na Devcon 8` -- bare `ciekawymi` is ambiguous between "curious (people)" and "interesting (things)". `z ciekawymi świata` or `z ciekawskimi` disambiguates toward the English "the curious".

**Open (upstream, do not fix in locale):**

- `Odbierz 10% zniżki` deviates from ETHGlossary `claim` = `roszczenie`. Not auto-fixed for the same reason as ru -- a `roszczenie`-based imperative is worse copy on a discount banner. See known-patterns #75.

## PR #19326 (intl/pending-dev) -- 2026-09-28 -- Score 8.0/10

Scope: `developers/docs/accounts/index.md`, `smart-contracts/languages/index.md`, `smart-contracts/testing/index.md`, `src/intl/pl/page-apps.json`. 8 critical, 12 warnings. Brand 10/10 | Technical 6/10 | Semantic 9/10 | Consistency 8/10 | Tone 7/10. Fleet average 8.1 across 24 locales.

**Fleet-wide patterns (see known-patterns #79/#80):**

- Translated Geth/`clef` console output: pl affected on the full block; restored byte-exact from the English source. 17 of 24 locales hit.
- Whitehat parenthetical at `testing/index.md:245`: not affected.
- Bare-acronym over-expansion in `page-apps.json`: collapsed to the ETHGlossary short form.
- Trailing newline stripped at EOF by this run's writer; restored. Cosmetic only, no gate was checking it.

**Fixed in this branch (pl-specific):**

- `-dao-description`: `zarządzać` (instrumental) and `tworzyć` (accusative) shared one object -> `tworzyć ... (DAO) i zarządzać nimi`

**Notes:**

- The run corrects more ETHGlossary deviations than it introduces: `Maszyna Wirtualna Ethereum (EVM)`, capitalized `Sieć główna`, six acronym expansions.



## PR #19357 (intl/pending-dev, full sweep) -- 2026-09-30 -- Score 9.0/10

Scope: full sweep, ~191-198 files. Sampled for idiom: largest prose diffs; glossary triage over scripted candidates restricted to changed lines.

**Fixed in this branch:**

- `page-find-wallet-private-transactions-desc` restored from the pre-rename `page-find-wallet-privacy-desc` value (shipped in English fleet-wide, known-patterns #81).

**Open (warnings):**

- privacy-online `vpn-table-3-not` `już nie` negation shift; "among the weakest" -> "the weakest"; F-Droid `darmowego` (#83).
- hegota:21 committee referent (each member proposes).

## PR #19474 (intl/pending-dev, /organizations namespaces) -- 2026-10-14 -- Score 9.2/10

Scope: full PR diff, ~27 files (8 new page-organizations*.json, common.json, small MD href/EIP updates). Label/meta acronym trim applied fleet-wide (known-patterns #86).

**Fixed in this branch:**

- `enterprise-privacy` `swapy` -> `wymiany` (glossary).

**Open (warnings):**

- `page-organizations-enterprise.json` missing: placeholder-count gate bug (#85).
- audited -> `zbadanych`; policy -> `polityczną`; twoj/Twoj capitalization mixed.

## PR #19480 (intl/pending-dev, wagmi backtick retranslation) -- 2026-10-14

- Fixed: translated metavariables inside inline code restored to English (known-patterns #88).

- Warning: enterprise JSON compare-row-auditability `Publiczne i weryfikowalne` should agree with feminine row label (`Publiczna i weryfikowalna`).

## PR #19556 (intl/pending-dev, run 39679413921) -- 2026-10-21 -- Score 9.2/10

Scope: 26 files (smart-contracts/security + app-plasma retranslations, prediction-markets, scam-token-tricks, new `page-wallet-descriptions` / `component-catalog-item`, founders/stories JSON).

**Fixed in this branch:**

- `page-founders-tag-{accelerator,events,mentorship}` restored from dev (#81)

**Open (native call needed):**

- None at critical level.
- 10 warnings in the PR review (see the PR #19556 review body).

**Summary:** The Polish output is accurate, idiomatic and consistent with the glossary. The only critical items are three founders tag labels the pipeline left in English across all locales. The rest are word-choice warnings, mainly the false friend `legalny` in scam-token-tricks.

## PR #19568 (intl/pending-dev) -- 2026-10-22 -- Score 9.6/10
Scope: 6 repaired developer tutorials (hello-world, mint/view/write NFT series, sending-transactions, using-websockets), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- Duplicated `json` response block in how-to-write-and-deploy-an-nft removed (known-patterns #93)
- Code-fence drift restored from English: `sh` tags, `npm install dotenv` (known-patterns #92)
- `podpisananą` typo changed to `podpisaną` (sending:202)

**Notes:**

- Warnings: NFT gender drift (mint, neuter vs masculine); MetaMask UI labels given only in Polish.

## PR #19803 (intl/pending-dev) -- 2026-11-16 -- Score 9.8/10
Scope: 2 repaired developer tutorials (develop-and-test-dapps-with-a-multi-client-local-eth-testnet, how-to-use-echidna-to-test-smart-contracts), changed lines only. creating-a-wagmi-ui-for-your-contract was quarantined at the gate in all 24 locales (known-patterns #97). Scores are for the PR's initial state.

**Fixed in this branch:**

- multi-client:35 "a major reason" overstated as `głównym powodem` -> `jednym z głównych powodów`

**Open / notes:**

- echidna:413 `f` switches to feminine (`wycofana`) vs neuter on L411 -- informational

## PR #19901 (intl/pending-dev) -- 2026-11-25 -- Score 9.0/10
Scope: gas page, translation-program page, page-developers-index.json (3 files), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- Gas page inline code spans restored to English (known-patterns #101 recurrence)

**Open / notes:**

- `kierują tłumaczeniami` shifts "guide"; `Wdrożenie.` bare noun in a step list.
- `page-developers-index.json` lost its final newline vs dev (matches en; cosmetic)
