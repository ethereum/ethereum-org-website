# Brazilian Portuguese (pt-br) Translation Review Findings

## PR #20149 (intl/pending-dev, run 48535798672) -- 2026-12-10 -- Score 8.6/10
Scope: four new `page-security*` namespaces (all values read), incremental JSON, `scams`, `misconceptions`, `roadmap/security`, `quantum-resistance`. verify-structure, MDX compile, ICU/tag parity, stray-character sweeps clean.

**Fixed:** `passphrase` rendered `frase secreta`, which is also a seed-phrase alias, to `frase-senha` (#154); titles unified (`sua cripto segura`, `golpes de cripto`); `para eles` to `para ele`; `Eth2` to `ETH2`; `Transações de Quadro` to `Frame Transactions` as in `roadmap/security`; drifted unchanged lines restored (`roadmap/security` card title and `ButtonLink` `a resistência`, `O FOCIL`, `quantum-resistance` rows `J*`/`L*`, `scams` 3 incl. `corretoras (exchanges)`, `misconceptions` frontmatter, `bridge-tokens`) (#153, #155).

**Open (warnings):** `suas cripto` (plural) in `scams`/`online` vs `sua cripto` in hub/ethereum; `(pig butchering)` gloss.

## PR #20091 (intl/pending-dev, run 47443355100) -- 2026-12-04 -- Score 8.8/10
Scope: `glossary-tooltip.json` (122 new terms and definitions, 244 values) and `component-account.json` (4 new keys), changed values only. verify-structure, ICU/tag parity, number parity against English, U+3002/U+2060, script and Mainland/Taiwan-term sweeps, ETHGlossary and `glossary.json` term comparison. `component-account.json` clean everywhere.

**Fixed in this branch:**

- Dropped `(PoS)`/`(PoW)`/`(L1)`/`(L2)`/`(LST)` appended where English spells the term out (#142). `Camada 1 (L1)` -> `Camada 1`.

**Open (warnings):**

- `finney` lowercase; `assert` left English vs glossary.json `asserção`.

## PR #20029 (intl/pending-dev) -- 2026-11-30 -- Score 8.9/10
Scope: 54 md (mostly alt-only or incremental) + 35 JSON; scripted sweeps over all files.

**Fixed:** `prediction-markets` `description` English verbatim; `transfers-and-approval-of-erc-20-tokens-from-a-solidity-smart-contract` had `The buy function` / `The sell function` headings regressed to English (dev: `A função de compra` / `A função de venda`).

**Open:** none.

## PR #19993 (intl/pending-dev, runs 46112784113 / 46112790344 / 46118259298) -- 2026-11-28 -- Score 8.6/10
Scope: `page-courses.json` (4,668 keys, first translation) + 17 tutorials (changed lines); scripted placeholder/tag/ICU/digit/negation checks over all keys (clean), about 90 keys and 6 tutorial diffs read.

**Fixed in this branch (about 90 values):** LLM glossary-note annotations leaked into code comments in `app-plasma` (lines 624, 721, 765-768, 894; restored from English/dev). `(L2)` added in `uniswap-v2-annotated-code:757`. Courses: 299 values wrote `gas` (and `Gas`) where ETHGlossary and the whole pt-br tree use `gás`; replaced in 66 values (placeholders such as `{gas}` untouched). 11 values kept English decimals (`0.00042`, `12.5`) while the rest uses comma. `(PoW)`, `(PoS)`, `(L2)` removed where English spells the term out (3 keys).

**Open:** `a Ethereum` (24, mostly the blockchains course, "blockchain" feminine) vs `o Ethereum` (about 390, and the dev tree's form); `Wei`/`wei` mixed (glossary says `Wei`); `Prova de Trabalho` capitalized where dev uses lowercase. Register is consistent `voce`.

## PR #19983 (intl/pending-dev, run 46014807045) -- 2026-11-27 -- Score 9.1/10
Scope: 15 markdown files, changed lines; 6 diffs read in full (ethash, data-structures x3, frameworks, transactions), sweeps over all 15.

**Fixed in this branch (3 critical, #112):** ethrex `camada 1 (L1)` / `(camada 2 (L2))` -> `L1` / `(L2)`; privacy `organizacao autonoma descentralizada (DAO)` -> `DAOs`; frameworks Tenderly `experiencia do usuario (UX) de dapps` -> `UX de dapps`.

**Open:** `taxas de gas` vs `gas` mixed in transactions (dev has both); `(PBS)` not added in pt-br statelessness.

**Notes:** sweeps clean for U+3002, U+2060, foreign scripts, SPDX.

## PR #19979 (intl/pending-dev, run 45975411591) -- 2026-11-27 -- Score 8.8/10
Scope: 71 markdown pages + 19 JSON namespaces (incremental updates, changed lines only; sampled ~25 pages and all JSON diffs). 3 critical, 0 build-breakers; verify-structure errors (data-and-analytics heading-count, anatomy python fences, erc-4626 heading-count) all pre-exist on dev.

**Fixed in this branch:**

- Bare `gas` -> `gás` (glossary): intro-to-ethereum description, `learn-quizzes.json` gas-2-c-explanation (`economizar no gás`), `page-resources.json` ethgastracker (`preços do gás`)
- `glossary.json` `shielded-pool-term` `Pool blindada` -> `Pool blindado` (matches glossary-tooltip and the `pools blindados` tree form)

**Open (native call needed):**

- `glossary.json` byzantium-fork-definition `o EIP-649` (masculine) vs the tree's `a EIP`
- bridges docs `podem fazer bridge entre eles` (glossary lists `fazer bridge` as a note-level alternative to `transferir via ponte`)
- `page-get-eth-p2p-trusted-desc` mixes `Concordem` (plural) with `compartilhe`/`pague` (singular)
- `Ethereum` gender drifts (`da Ethereum` in fusaka description vs `do Ethereum` elsewhere)
- 19 untranslated image alts (pre-existing; verify-structure `img-alt-untranslated`)

**Notes:**

- No U+3002, U+2060 or foreign-script hits. No added long-form acronym expansions (`camada 2 (L2)` is the glossary form with capitals restored). Tool names (ETHBEAT, Lodestar, Slither, Echidna) stay Latin.

## PR #19973 (intl/pending-dev) -- 2026-11-26 -- Score 9.1/10
Scope: component-diagrams (5 new diagrams) and dev-tools descriptions (277 keys). 0 critical. Open: `Maquina Virtual Ethereum (EVM)` expanded in 16 dev-tools values where English has bare `EVM` (#112); `bond` kept English in labels.

## PR #19902 (intl/pending-dev) -- 2026-11-25 -- Score 8.9/10
Scope: 7-8 re-translated pages (pos, portal-network, optimistic-rollups, zk-rollups, verifying, erc-721-vyper, SQL tutorial, glamsterdam), full PR review, sonnet agents.

Fixed: bare gas to gas accent forms across 3 files, proposer compound propositores. Open: slashed left English, L1/L2 casing, Juntas agreement, frontmatter tag accent.

## PR #19815 (intl/pending-dev) -- 2026-11-24 -- Score 9.0/10
Scope: 12 re-translated dev-docs/roadmap pages with interactive diagrams + new `component-diagrams.json` namespace (933 keys), reviewed against English at PR head 86deeb25cd.

Fixed: buscadores, taxas de prioridade, escolha de fork, penalizacoes, verkle inline code. Open: plural participle in vault key, `Mesma origem`, acronym over-expansion.

## PR #18942 (intl/pending-dev) -- 2026-08-05 -- Score 9.4/10
Scope: accounts `CREATE2` + `page-app-descriptions`/`page-apps`/`page-developers-tools-descriptions`/`page-values`.

**Fixed in this branch:**

- #42 `{#contract-accounts}` heading restored from the pre-PR blob
- #43 blank line before `{#validators-keys}` restored

**Open (native call needed):**

- #47 gatekeeper -> `intermediário` vs `guardião` in `page-values-faq-3-p1`. The `bloquear` -> `congelar` change in that same string is a **correct** fix for "freeze" and should be kept.
- "sealed auctions" -> `leilões selados` is a calque; pt-br convention is `leilões de lance fechado`.

**Notes:**

- The curly quotes on the new lines correctly mirror the English source; the file's straight-quote line 59 is the pre-existing outlier, so the new text needs no change.
- `cunha Taruchi` matches the site-wide `cunhar`/`cunhagem` rendering of NFT minting (7 other keys).

## PR #19015 (intl/pending-dev) -- 2026-08-10 -- Score 8.8/10 (pre-fix)

- Scope: 11-12 files (8-9 markdown + common / learn-quizzes / page-what-is-ethereum JSON). Fleet avg 8.4.
- No per-locale glossary fixes needed. Open: `layer 2 (L2)` casing in 2 `page-what-is-ethereum.json` keys; `atualização London` vs the `Berlim` exonym used two lines earlier.
- Fleet-wide items fixed in this branch for every locale: the `<p></p>` MDX build-breaker (8 locales), the `.pdf` autolink corruption (#50), the deleted `{#will-my-smart-contracts-change}` FAQ section (#32), the missing `<QuizWidget>` component (#49), and the two stale glamsterdam prose clauses (#51 -- `Q4 2026` and the stakers/liquidity sentence).

## PR #19076 (intl/find-wallet-translations) -- 2026-08-14 -- Score 8.7/10

Scope: `page-wallets-find-wallet.json` only -- 47 added keys (persona hero copy + a new `page-find-wallet-fee-*` disclosure cluster), 1 changed (`persona-legend` filter -> browse), 5 removed. Fleet avg 9.35.

**Fixed in this branch:**

- `fee-label-shield-unshield` `Taxa de proteção/desproteção` -> `Taxa de blindagem/desblindagem` (critical: literal physical-protection reading of Railgun privacy-pool terminology, and `desproteção` implied the user was *removing* protection). Evidence: the pt-br tree already renders `shielded pools`/`shielded balance`/`shielding deposit` as `pools blindados`/`saldo blindado`/`depósito de blindagem` in `next-great-wallet-private/index.md` -- same protocol family, so this is the established form, not a coinage.
- `fee-label-swap` -> `Taxa de troca` and `-swap-bridge` -> `Taxa de troca/ponte` (critical: ETHGlossary pt-br is `troca`, AND the file's own chip is `Trocas`/`Trocar tokens` with `finance-hero-description` saying `troca de tokens` -- a user saw a chip labelled "Trocas" and a fee row labelled "Taxa de swap" for the same thing).

**Open (native call needed):**

- `persona-legend` -> `Navegar por carteiras por tipo de usuário` stacks `por ... por`; the verb correctly reflects *browse*, only the preposition needs work.
- `fee-qualifier-stablecoins-lower-l2` -> bare lowercase `em l2s` matches neither EN `L2s` nor the glossary's `camada 2 (l2)` (#53).

**Notes:**

- `fee-row-tooltip` still says `trocas (swaps)` -- a deliberate hybrid gloss, left in place.

## PR #19115 -- staking redesign (6 MD + 1 JSON), 2026-08-19

**Score: 8.5/10** (fleet avg 7.8 -- lowest recorded in this series; the gap is structural, not linguistic)

saas:71 turned "majority execution or consensus clients" into "the majority OF clients" while keeping English's singular `esse cliente` -- self-evidently wrong. `proponentes`->`propositores` (glossary compound). `resgate` used for claim, colliding with LST redemption. Ethereum and pool gender drifted feminine in JSON vs masculine in markdown.

Fleet-wide defects also present in this locale (see known-patterns #60-64): heading-anchor rotation in `run-a-node`, reverted `<Card title>` attributes, untranslated image alt text, and the `</ExpandableCard>` -> `</ButtonLink>` MDX breaker. All repaired in this PR.

## PR #19034 (intl/pending-dev) -- 2026-08-20 -- Score 8.2/10
Scope: new `page-open-source.json` (228 keys) + retranslated `community/research/index.md`, plus 3 single-key JSON changes. Plus the locale-only extra file in this PR. Fleet avg 8.67, median 8.80.
**Fixed in this branch:**

- Dropped `anti-` prefix inverting "Ethereum's anti-denial-of-service model" (whitepaper L171). The pre-PR text was correct.
- `aplicativo` -> `aplicação` for an invocation of `APPLY` (whitepaper L243); the identical clause at L86 was already correct.

**Open (native call needed):**

- `Robust Incentives Group` translated at 5 sites against pt-br's own 5:1 English precedent.
- ETHGlossary *context* forms (`o Nethermind`, `a linguagem Solidity`) leaked into a bare product-name enumeration.
- `(dapps)` acronym injected into the 2013 whitepaper where the source has none.
- Namecoin gender flips masculine/feminine within the file.

## PR #19326 (intl/pending-dev) -- 2026-09-28 -- Score 7.8/10

Scope: `developers/docs/accounts/index.md`, `smart-contracts/languages/index.md`, `smart-contracts/testing/index.md`, `src/intl/pt-br/page-apps.json`. 14 critical, 20 warnings. Brand 8/10 | Technical 7/10 | Semantic 8/10 | Consistency 7/10 | Tone 9/10. Fleet average 8.1 across 24 locales.

**Fleet-wide patterns (see known-patterns #79/#80):**

- Translated Geth/`clef` console output: pt-br affected on the full block; restored byte-exact from the English source. 17 of 24 locales hit.
- Whitehat parenthetical at `testing/index.md:245`: not affected.
- Bare-acronym over-expansion in `page-apps.json`: collapsed to the ETHGlossary short form.
- Trailing newline stripped at EOF by this run's writer; restored. Cosmetic only, no gate was checking it.

**Fixed in this branch (pt-br-specific):**

- `RLP` expansion reverted per the glossary note preferring the bare acronym

**Notes:**

- Every acronym critical in `page-apps.json` was a glossary expansion substituted for an acronym English leaves bare: 7 keys, worst `category-dao-meta-title` at 29 -> 81 chars.



## PR #19357 (intl/pending-dev, full sweep) -- 2026-09-30 -- Score 8.2/10

Scope: full sweep, ~191-198 files. Sampled for idiom: largest prose diffs; glossary triage over scripted candidates restricted to changed lines.

**Fixed in this branch:**

- `page-find-wallet-private-transactions-desc` restored from the pre-rename `page-find-wallet-privacy-desc` value (shipped in English fleet-wide, known-patterns #81).

**Open (warnings):**

- Same acronym over-expansion regressions as es (#80); `rollups de l2` / `servidor do Discord` lowercased.
- open-access pronoun agreement `Elas forneceram` / `Eles não decidem`; `agência financeira` calque.

## PR #19474 (intl/pending-dev, /organizations namespaces) -- 2026-10-14 -- Score 9.0/10

Scope: full PR diff, ~27 files (8 new page-organizations*.json, common.json, small MD href/EIP updates). Label/meta acronym trim applied fleet-wide (known-patterns #86).

**Fixed in this branch:**

- `enterprise-privacy` `swaps` -> `trocas` (glossary, same as #19076).

**Open (warnings):**

- `Desenvolvido por` for Powered by; `Tesourarias`; `Valor garantido/assegurado` split.

## PR #19556 (intl/pending-dev, run 39679413921) -- 2026-10-21 -- Score 8.4/10

Scope: 26 files (smart-contracts/security + app-plasma retranslations, prediction-markets, scam-token-tricks, new `page-wallet-descriptions` / `component-catalog-item`, founders/stories JSON).

**Fixed in this branch:**

- `page-founders-tag-{accelerator,events,mentorship}` restored from dev (#81)
- page-founders.json:18 Ethereum gender (`meetups locais da Ethereum` -> `meetups locais do Ethereum`)
- page-founders.json:27 Ethereum gender (`que beneficiam a Ethereum` -> `que beneficiam o Ethereum`)

**Open (native call needed):**

- page-wallet-descriptions.json:29: ETHGlossary `swap` gives pt-br `troca`. The loanword was already corrected to `trocas` in PRs #19076 and #19474 (`com swaps, staking` -> `com trocas, staking`)
- page-wallet-descriptions.json:35: ETHGlossary `swap` = `troca`; the adjective must change to feminine agreement (`com swaps integrados` -> `com trocas integradas`)
- page-wallet-descriptions.json:37: ETHGlossary `swap` = `troca` (`swaps entre criptomoedas` -> `trocas entre criptomoedas`)
- page-wallet-descriptions.json:39: ETHGlossary `swap` = `troca`; the article and adjective must change to feminine (`um swap de tokens integrado` -> `uma troca de tokens integrada`)
- page-wallet-descriptions.json:47: ETHGlossary `swap` = `troca` (`que combina swaps,` -> `que combina trocas,`)
- page-founders.json:46: ETHGlossary bare `gas` = `gás` (only the compound `gas fee` gives `taxa de gas`) (`"Patrocínio de gas"` -> `"Patrocínio de gás"`)
- 11 warnings in the PR review (see the PR #19556 review body).

**Summary:** The prose is fluent and has fewer anglicisms than before (security and app-plasma read well), but the new JSON content regressed on glossary use (`swaps`, `gas`, Ethereum's gender) and has three untranslated founders tags.

## PR #19568 (intl/pending-dev) -- 2026-10-22 -- Score 8.6/10
Scope: 6 repaired developer tutorials (hello-world, mint/view/write NFT series, sending-transactions, using-websockets), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- Duplicated `json` response block in how-to-write-and-deploy-an-nft removed (known-patterns #93)
- Code-fence drift restored from English: `sh` tags, `npm install dotenv` (known-patterns #92)
- `(weth)` changed to `(WETH)` (websockets:175)

**Notes:**

- Warnings: a/o Viem gender differs between files; `assinar`/`assinatura` used for "subscribe" (pre-existing). Note: `Rede Principal` (for Ethereum Mainnet) and `Mainnet` are both glossary forms, depending on context.

## PR #19803 (intl/pending-dev) -- 2026-11-16 -- Score 9.8/10
Scope: 2 repaired developer tutorials (develop-and-test-dapps-with-a-multi-client-local-eth-testnet, how-to-use-echidna-to-test-smart-contracts), changed lines only. creating-a-wagmi-ui-for-your-contract was quarantined at the gate in all 24 locales (known-patterns #97). Scores are for the PR's initial state.

**Fixed in this branch:**

- multi-client:99/163 `tem 1000 cunhados para eles` (reads "brothers-in-law") -> `tem 1000 fichas cunhadas para si`

**Open / notes:**

- Unchanged frontmatter tag `"tes"` (truncated `testes`) in both files -- not fixed, out of scope

## PR #19901 (intl/pending-dev) -- 2026-11-25 -- Score 8.4/10
Scope: gas page, translation-program page, page-developers-index.json (3 files), changed lines only. Scores are for the PR's initial state.

**Fixed in this branch:**

- Gas page inline code spans restored to English (known-patterns #101 recurrence)
- Bare `gas` -> `gás` on 6 lines (gas L32, L34, L40, L54, L56, table headers); API acronym shortened on translation-program L9, L21.

**Open / notes:**

- Lines this PR did not change (L16-L26) still use `gas`; the glossary says `gás` for the bare term, compounds stay `taxa de gas`.
- `page-developers-index.json` lost its final newline vs dev (matches en; cosmetic)
