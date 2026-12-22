# Known Translation Patterns & Issues

> This is a living document. Updated after each language review.
> Last updated: 2026-12-04 (PR #20091, 24 langs, glossary-tooltip + component-account JSON: a contiguous block of short `*-term` values left English in ta/ur/zh-tw (#140), algorithm names transliterated in 14 locales (#141), `(PoS)`/`(PoW)`/`(L1)`/`(L2)` added where English spells the term out (#142), glossary.json/tooltip term splits and ETHGlossary conflicts (#143))
> Previous: 2026-11-26 (PR #19973, 12 langs, component-diagrams + dev-tools descriptions JSON: 0 critical; parenthetical acronym expansions persist after the capitals fix (#112), glossary-sanctioned transliterated tool names and internal glossary conflicts (#113))
> Previous: 2026-11-25 (PR #19902, 24 langs, 8 re-translated pages: retranslation regressed dev-correct glossary forms across the fleet, /filter misses inflected forms, actor/property polysemes recur, stray CJK punctuation in bn/ur)
> Previous: 2026-10-15 (PR #19486, 24 langs: networks/index.md quarantine release -- a full re-translation of a released file regresses dev-correct wording; ar enterprise JSON repeats #86; fleet avg 9.3)
> Previous: 2026-08-20 (PR #19034 full pipeline, 24 langs: **bracket-placeholder blanks are a coverage gap `verify-structure` cannot see** (11 locales), character-level generation corruption in 3 locales, the semantic-translation-of-an-org-name split, `soundness`/`test harness` as glossary gaps, the ar `validator` glossary entry breaking NFC, and the rule that a dominant-but-wrong tree form must be fixed globally or not at all; fleet avg 8.67)
> Previous: 2026-08-14 (PR #19076 find-wallet JSON, 24 langs: **ETHGlossary's own term data is the defect source** for lowercased acronym parentheticals and non-Western numerals, runtime-composed fragment keys forcing per-locale agreement guesses, the check-the-tree-before-fixing-a-term-of-art hygiene rule, and three glossary coverage gaps; fleet avg 9.35)
> Previous: 2026-07-29 (PR #18938 full pipeline, 24 langs: Indic loaded-polyseme bloc failure, sanitizer frontmatter-guard newline bug corrupting `uploadDate`, `/videos` frontmatter bypassing ETHGlossary, split-sentence `-strong` keys, partial-update manifest drift; fleet avg 8.9 -- lowest in months)
> Previous: 2026-07-22 (PR #18868 full pipeline, 22 langs: YAML colon-in-description build-breaker, raw-`<`-in-prose MDX break, and the `ExpandableCard title= "` attribute-extraction gap; fleet avg 9.7)
> Previous: 2026-06-30 (PR #18629 full-tree: empty `{#}` h5 build-breaker, code-fence corruption cluster, the source-language decision rule, and the "deterministic sweeps beat agent triage" methodology note)
> Previous: 2026-06-09 (PR #18375: MDX duplicated-closer / dropped-`>` breakers, duplicate ghost-heading artifact, ETHGlossary authority hierarchy)

## Issue Categories

### 1. Brand Name Handling -- Script-Aware Policy (CRITICAL)

Brand name rules differ by the target language's script system:

**Latin-script languages (de, es, fr, it, cs, pl, pt-br, sw, vi, id):**
Brand names MUST stay in English/Latin script. Translating them is an error.
- "Solidity" -> "katillik" (Turkish: rigidity/firmness) is WRONG
- "DeFi" -> "MeFi" (Turkish: letter dropped) is WRONG

**Non-Latin-script languages (hi, mr, bn, ta, te, ar, ur, ru, uk, ja, ko, zh, zh-tw):**
Brand names SHOULD be **transliterated** into the target script. This is standard
localization practice -- phonetic rendering, not semantic translation.
- "Solidity" -> "सॉलिडिटी" (Hindi Devanagari) is CORRECT
- "Hardhat" -> "हार्डहैट" (Hindi Devanagari) is CORRECT
- "Solidity" -> "ソリディティ" (Japanese Katakana) is CORRECT
- "Google" -> "গুগল" (Bengali) is CORRECT

| Script Type | Languages | Strategy |
|-------------|-----------|----------|
| Indic | hi, mr, bn, ta, te | Transliterate (phonetic) |
| RTL | ar, ur | Transliterate (mandatory for reading flow) |
| Cyrillic | ru, uk | Transliterate |
| East Asian | ja (Katakana), ko, zh, zh-tw | Transliterate/phonetic characters |
| Latin | de, es, fr, it, cs, pl, pt-br, sw, vi, id | Keep English |

**Exceptions that ALWAYS stay in Latin script regardless of target script:**
- Frontmatter `tags` arrays (machine-readable, used for filtering)
- Ticker symbols: ETH, BTC, ERC, EIP, BLS
- Token standards: ERC-20, EIP-1559, JSON-RPC
- URL paths (hrefs), domain names, email addresses
- Code identifiers inside code fences (`msg.sender`, variable names, etc.)
- Domain names: `ethereum.org`, `etherscan.io`, etc. (see Section 12)

**Numerals:** Use Western Arabic numerals (1, 2, 3) in all non-Latin scripts.
Devanagari numerals (e.g., Hindi: ०, १, २) are NOT used in modern tech writing
and would make the site look archaic. This is confirmed by Hindi tech media
standards (NDTV, Hindi Wikipedia, etc.).

**Rationale (confirmed by Gemini, 2026-03-16):** Mainstream Hindi tech media
(NDTV India, Aaj Tak, Hindi Wikipedia) strongly prefer uniform Devanagari script
for articles. Frequent script-switching (Latin mixed into Devanagari prose)
breaks the reader's visual flow. Hindi Wikipedia strictly transliterates foreign
words into Devanagari. This approach applies to all non-Latin-script languages.

**Author names:** The `author` frontmatter field renders to readers. For
non-Latin scripts, transliterated author names are correct (e.g.,
"Ori Pomerantz" -> "ओरी पोमरैंत्ज़" in Hindi).

**Proper noun categories for non-Latin scripts:**

| Category | Latin-Script Langs | Non-Latin-Script Langs | Notes |
|----------|-------------------|------------------------|-------|
| Human names (authors) | Keep as-is | Transliterate | Capture the sound; use locally accepted spelling for famous figures |
| Brand names (companies) | Keep as-is | Transliterate | Phonetic rendering into target script |
| Software/project names | Keep as-is | Transliterate | Keep code/CLI commands in English; transliterate the name in prose |
| UI buttons/labels | Translate | Translate | Semantic translation, not transliteration |

**Semantic translation vs transliteration:**
- "Rust" -> "जंग" (Hindi: corrosion) is WRONG -- semantic translation
- "Rust" -> "रस्ट" (Hindi: phonetic) is CORRECT -- proper transliteration
The sanitizer should detect semantic translations (wrong meaning) but NOT
flag phonetic transliterations.

**Transliteration authority:** ETHGlossary (https://glossary.ethereum.org) is the canonical source for term translations, including per-language transliterated forms for non-Latin scripts. The pipeline queries ETHGlossary directly; reviewers verify against the per-term `script_rule` returned by the API. The previous local bank at `.claude/translation-review/transliterations/` has been removed as of ETHGlossary v0.3.0.

**Authority hierarchy — terms ETHGlossary covers vs. items it doesn't (READ THIS before flagging a transliteration/calque/keep-Latin "error"):**

1. **For any term ETHGlossary covers, its per-term `script_rule` is the ONLY authority** for the transliterate / calque / keep-latin / always-latin decision. Query the API (`/filter` per file, or `/translations/{lang}/{termId}`); never assume.
2. **For items ETHGlossary does NOT cover** (author names, brand-new product names not yet in the glossary, etc.), apply the script-aware fallback above: **transliterate** into non-Latin target scripts, **keep as-is** for Latin scripts.
3. **Never infer a "default" `script_rule` for an unlisted term.** An absent glossary entry means "fall back to the script-aware policy," **NOT** "keep Latin." Example caught in PR #18375 review: a `te` author name "Mario Havel" rendered as "మారియో హావెల్" is **CORRECT** per the fallback — a reviewer flagging it as "should stay Latin" by assuming an `always_latin` default was a **false positive**. When ETHGlossary and a reviewer's instinct disagree, ETHGlossary (or, for unlisted items, this documented fallback) wins — there is one source of truth.

### 2. Cross-Script Contamination (CRITICAL)

Crowdin translation memory leaks content from other language translations.

**Known examples:**
- "Vitalik Buterin" rendered in Devanagari (Hindi script) inside Turkish translation files
- Files affected: `learn-quizzes.json`, `page-upgrades-index.json`

**Pattern:** Crowdin TM pulls from wrong-locale segments. Check for characters outside the expected Unicode range for the target locale.

### 3. MDX Syntax Errors (CRITICAL — breaks builds)

Predictable categories that appear in nearly every import:

| Pattern | Example | Fix |
|---------|---------|-----|
| Raw `<` before numbers | `<5GB` in MDX context | Escape to `&lt;5GB` |
| Missing closing backtick | `` `<contract>.<function>() `` | Add closing backtick |
| Misplaced backtick exposing JSX | ``(`<> ...` </>`)`` | Fix backtick placement |
| Orphaned HTML closing tags | `</a>` from sentence restructuring | Remove orphaned tag |
| Duplicated inner closer over a wrapper | `<ExpandableCard>…<ButtonLink>x</ButtonLink></ButtonLink>` (2nd should close the wrapper) | Restore the wrapper's real closing tag from the English source (`</ExpandableCard>`, `</Callout>`, …) |
| Dropped `>` in angle-bracket link whose URL has parens | `[t](<https://en.wikipedia.org/wiki/Electra_(star))` | Restore the `>` before the final `)`: `…_(star)>)` |

**Pattern:** The first two are most common. The last two were the entire cause of the failing build in **PR #18375** (77 files, all 24 langs). **Detect deterministically** by compiling each changed file through `@mdx-js/mdx` (the parser `next-mdx-remote` uses) — strip frontmatter and `{#id}` heading anchors first (else every file false-positives on the custom heading-id syntax), and confirm the English sources compile clean as a control before trusting the run.

### 3b. Duplicate "Ghost" Headings (CRITICAL — structural-migration artifact)

When a base-branch change shifts page block structure — e.g. the h1 → `frontmatter.title` migration that removed leading `#` headings — the pipeline's incremental block-matching can mis-align and emit a section **twice**: an anchor-less "ghost" copy (often an older or differently-worded translation, sometimes a different formality register) immediately followed by the correct `{#anchor}` copy. The reader sees the section rendered twice in a row.

**Signature:** a translated `h2`–`h4` heading **without** `{#id}` immediately followed (after blank lines and/or one duplicate paragraph) by a **same-level** heading **with** `{#id}`. English requires `{#id}` on every heading, so any anchor-less translated heading is the tell.

**Fix:** delete the ghost block (the anchor-less heading + its duplicate paragraph) up to the anchored twin; keep the anchored version that matches the English source. Observed in **PR #18375** at **254 occurrences across 69 files** (24 langs × `community/grants`, `contributing/adding-videos`, `roadmap/glamsterdam`).

**Detection:** scan changed translated files for `^#{2,4} ` lines lacking `{#` (outside code fences); classify each as ghost-twin (next same-level heading is anchored → safe to delete) vs. lone-missing-anchor (needs the anchor *added* from English) before fixing. **The durable fix belongs in the sanitizer** (collapse adjacent duplicate headings during sanitization) so future structural changes self-heal rather than shipping duplicates.

### 4. Semantic Inversions (CRITICAL)

Technical antonym pairs get swapped during translation.

**Known examples:**
- "proof-of-stake" ↔ "proof-of-work" swapped in Turkish `roadmap/merge/index.md`
- Beacon Chain described as "proof-of-work blockchain" instead of "proof-of-stake"

**High-risk antonym pairs:**
- proof-of-work / proof-of-stake
- validator / miner
- staking / mining
- mainnet / testnet
- Layer 1 / Layer 2

### 5. Translated Hrefs (HIGH)

Internal URL paths get translated when they must stay in English.

**Known pattern:** `/governance` → `/gobernanza` (Spanish), similar in other languages.

**Rule:** ALL internal hrefs (starting with `/`) must remain exactly as in English source. The sanitizer has `fixTranslatedHrefs()` but edge cases exist when block alignment breaks down.

### 6. Wrong Technical Term Selection (HIGH)

Common dictionary translations used instead of accepted Ethereum terminology.

**Known examples:**
- "Clients" → "Müşterileri" (Turkish: Customers) — should be "İstemcileri" (computing clients)
- "Mainnet" → "Markette" (Turkish: in the market) — should be "Ana Ağ"
- "underlying blockchain" → "yatak blockchain" (Turkish: bed blockchain) — should be "altta yatan blokzincir"

**Pattern:** Always reference the community glossary. The correct term is often non-obvious (both translations are valid Turkish, but only one is accepted in the Ethereum context).

### 7. Ticker/Acronym Typos (MEDIUM)

Character transpositions in protocol acronyms.

**Known examples:**
- ETH → EHT (3 occurrences in Turkish)
- BLS → BSL (2 occurrences in Turkish)

**Pattern:** Levenshtein distance 1 from canonical form. Common with 3-letter acronyms.

### 8. Domain Typos (MEDIUM)

**Known examples:**
- "ethereum.org" → "ethererum.org" (3 files in Turkish)
- "World Wide Web" → "World Wibe Web"

### 9. Untranslated Content Chunks (HIGH)

Entire paragraphs or sections left in English within translated files.

**Pattern:** Observed in Vietnamese review — some pages only partially translated. Requires re-submission to Gemini for completion.

**Detection:** Language detection at paragraph level (franc-min library).

### 10. Frontmatter Tag Translation — Brand Names Only (MEDIUM)

Frontmatter `tags` arrays contain a mix of brand names and concept/category terms. Only **brand-name tags** must remain in English; concept tags are intentionally translated by Crowdin.

**Brand-name tag example (MUST fix):** `tags: ["solidity", ...]` → `tags: ["katillik", ...]` in Turkish tutorials. "Solidity" is a programming language name and must never be translated.

**Concept tag example (CORRECT — do NOT flag):** `tags: ["smart contracts", ...]` → `tags: ["smart kontrakt účty", ...]` in Czech, or `tags: ["testing", ...]` → `tags: ["testování", ...]`. These are generic descriptive terms that Crowdin translates intentionally.

**Rule:** Only flag translated tags that are proper nouns or brand names (programming languages, company/product names, protocol names). Generic concept/category tags (e.g., "smart contracts", "testing", "security", "deploying", "storage", "transactions", "frontend", "nodes") are expected to be in the target language.

### 11. Code Block Translation Policy (HIGH)

Code fences contain a mix of functional code and comments. Only **functional code** must stay in English; **comments** may be translated.

**Must stay English (CRITICAL):** Identifiers, variable/function names, string literals, config keys/values, console output, error messages, struct field names, TOML/JSON/YAML keys.

**May be translated (CORRECT — do NOT flag):** Code comments (`//`, `/* */`, `#`). These exist purely for reader comprehension and don't affect execution. Translated comments improve accessibility for non-English speakers.

**Example (CORRECT):** `// Veřejná proměnná typu unsigned int` inside a Solidity code block in Czech — this is a comment explaining the code and benefits from translation.

**Example (MUST fix):** `bytes("záznam již zapsán")` — this is a string literal inside Solidity that affects runtime behavior.

### 12. Transliterated Domain Names (CRITICAL -- security risk)

Domain names (e.g., `ethereum.org`) must ALWAYS stay in Latin script, even in
non-Latin-script languages. Transliterating a domain name (e.g.,
`एथेरियम.org`) creates a string that is NOT a valid URL and could be exploited
as a scam vector (IDN homograph attack surface).

**Known examples (found in Hindi Crowdin import):**
- `एथेरियम.org` in `contributing/adding-staking-products/index.md` (3 occurrences)
- `एथेरियम.org` in `src/intl/hi/page-index.json` (1 occurrence)

**Rule:** The sanitizer and transliteration scripts must protect domain patterns
(`word.org`, `word.io`, `word.com`, etc.) before applying any transliteration.
If a human translator has transliterated a domain name, it must be reverted.

**Pattern:** `[a-zA-Z0-9][\w.-]*\.(org|com|io|net|dev|xyz|eth|fm|tv|co)`

### 13. Brand Name Garbled Transliterations (HIGH)

Crowdin TM produces consistent garbled transliterations of brand names that are
neither the correct Latin form nor a valid transliteration.

**Known garbles (discovered in Arabic PR #17105):**
- "GitHub" -> "يجتبه" (82 occurrences across 15 files)
- "Solidity" -> "الصلابة" (literal "hardness", 3 files in Waffle tutorials)

**Fix:** `fixKnownBrandGarbles()` in sanitizer maps the garbled form to the canonical Latin brand name. Both current entries (`يجتبه → GitHub`, `الصلابة → Solidity`) target brands ETHGlossary classifies as `keep_latin` or `always_latin`, so Latin is correct in all locales. If future garbles target brands with `script_rule: transliterate`, this function should grow ETHGlossary integration to fetch the per-locale form.

**Pattern:** Map of known garble -> correct form. Language-specific (يجتبه is Arabic-only).

### 14. Crowdin Boilerplate Injection (MEDIUM)

Crowdin thank-you messages injected mid-paragraph during translation.

**Known string:** "نشكرك على مشاركتك في برنامج الترجمة ethereum.org" (Arabic)
and "Thank you for your participation in the ethereum.org Translation Program" (English)

**Fix:** `stripCrowdinBoilerplate()` strips when embedded mid-sentence (after ". ").
Preserves standalone occurrences (legitimate in translation-program pages).

### 15. Duplicated Tag Values (MEDIUM)

Crowdin concatenates a tag value with itself: "ERC-721ERC-721".

**Fix:** `fixDuplicatedTagValues()` detects quoted strings where first half === second half.
Found in 5 files (3 MD frontmatter + 2 JSON glossary files).

### 16. Stripped Abbreviations in Parentheses (MEDIUM)

Crowdin strips Latin abbreviations from parentheses in frontmatter, leaving "()".

**Known examples:** "(RWA)" -> "()", "(PoA)" -> "()"

**Fix:** `restoreStrippedAbbreviations()` compares against English frontmatter and
restores ASCII abbreviations. Only operates in frontmatter section.

### 17. Igbo/Wrong-Language Contamination (CRITICAL)

Entire JSON files contain text in the wrong language. Arabic page-roadmap.json
was ~60% Igbo (Nigerian language). Not caught by cross-script detection because
Igbo uses Latin script (same as English).

**Detection:** Would need franc-min language detection extended beyond English detection.
Currently document-only (not automatable without false positive risk).

### 18. "State" Polysemy -- Computational vs Political (HIGH)

The word "state" consistently translated as political/governmental terms instead of
computational state across multiple non-Latin languages.

**Arabic examples:**
- "state channels" -> "قنوات الدولة" (nation-state channels) instead of "قنوات الحالة"
- "statelessness" -> "انعدام الجنسية" (statelessness/nationality) instead of "انعدام الحالة"
- Also seen in de, tr, sw, ru, uk, zh, zh-tw, te (8+ languages)

**Not automatable** -- requires semantic context. Glossary has "state" -> "حالة" for Arabic.

### 19. MEV Mistranslation as Vehicles (HIGH)

"MEV" (Maximal Extractable Value) interpreted as "multi-purpose electric vehicles"
in Arabic mev/index.md. Sentences read "electric SUV extraction rates surged."

**Not automatable** -- semantic error requiring human/AI review.

### 20. Compound/Multi-Form Glossary Entries -> False-Positive "Critical" Flags (REVIEW HYGIENE)

ETHGlossary frequently has multiple entries for one base term that differ by surrounding words. Checking only the bare entry produces false-positive critical flags. Before flagging a glossary deviation, check whether the English source uses a compound form and whether a matching compound glossary entry exists.

**Confirmed in PR #18344 (latest/ builder blog) -- 3 of 5 agent-flagged "criticals" were false positives:**
- pt-br: "Ethereum mainnet" -> "Rede Principal do Ethereum" flagged against bare `mainnet => Mainnet`, but glossary also has `Ethereum Mainnet => Rede Principal do Ethereum`. Correct.
- mr: same; glossary has `Ethereum Mainnet => इथरियम मेननेट` (note its इथरियम spelling intentionally differs from standalone `Ethereum => इथेरियम`).
- cs: "zero-knowledge proof" -> "důkaz s nulovou znalostí" flagged against bare `zero-knowledge => s nulovým vědomím`, but glossary has `zero-knowledge proof => důkaz s nulovou znalostí`. Translator correctly used the bare form for "zero-knowledge tooling/language" and the proof form for "zero-knowledge proof" (the vi agent caught this split; the cs agent missed it).

**Rule:** when a flagged term has adjacent qualifier words in English (X Mainnet, X proof, X layer), grep the glossary JSON for the multi-word entry before treating it as critical. The `/filter` output already includes both forms.

### 104. Re-translation regresses glossary forms that dev already had right (CRITICAL -- confirmed PR #19902)

`execution client` (pl, mr, te), `optimistic rollup` (id, te, vi, zh), `slot` (es, vi, ta), `blob` (ja, ru, ta), `deploy` (mr, ta), `epoch` (hi, mr, te, ru), `Fondazione Ethereum` (it), `block proposer` compound (tr, pt-br), and `Ethereum` to bare Latin across ~80 sites in ru optimistic-rollups. Diff changed lines against dev and grep the locale tree for the dominant form of every cross-linked term before accepting a new synonym.

### 105. ETHGlossary /filter misses inflected and plural forms (PROCESS -- confirmed PR #19902)

`equivocating`/`equivocated` (id, ur, ru, mr), `blobs`, `block explorers`, `execution clients` never came back from /filter. Spot-check recurring terms with `GET /translations/{lang}/{id}` and grep the tree for transliterated forms.

### 106. `actor`/`property`/`claim`/`at stake` polysemes recur (CRITICAL -- confirmed PR #19902)

`actor` as performer (hi, mr, te, ta, bn, ur); `property` as wealth (hi); `claim` as token-claim or billing sense (ja, uk, vi); `at stake` as staking (tr, it, ja, vi, zh-tw). Glossary-literal substitution corrupts idioms.

### 107. Stray CJK punctuation and word joiners in non-CJK locales (CRITICAL -- confirmed PR #19902)

U+3002 closing translated docstring comments in bn and ur erc-721 (also pre-existing in ur erc-1363); U+2060 around Latin runs in bn frontmatter. Sweep with `grep -P '\x{3002}|\x{2060}'`.

### 108. CJK emphasis flanking: `**` beside full-width punctuation (CRITICAL -- confirmed PR #19902)

zh: closing `**` after a full-width bracket before a CJK char, or opening `**` after a CJK char before a curly quote, renders literal asterisks. Use `<strong>` at that site (extends #89 beyond underscores).

### 109. Acronym over-expansion and dropped bidi wrappers (WARNING -- confirmed PR #19902)

Bare `API`/`ABI`/`MEV`/`NFT` expanded in link text and prose (de, es, cs, it, id, tr, bn, zh, te); #80 recurrence. ar verifying lost all 24 `span dir="ltr"` wrappers; compare wrapper counts against dev for RTL locales.

## Per-Language Notes

### All 24 languages -- page-stablecoins.json, Reviewed PR #18353 (stablecoins-2026-redesign)
- Single 124-key UI-strings JSON per language (one new redesigned page). Fleet avg ~9.7/10, **0 critical issues across all 24 languages**.
- Only objective fix: tr `page-stablecoins-algorithmic` heading typo `Algormitik` -> `Algoritmik` (body already correct). Hand-fixed.
- Notable warning: ta `page-stablecoins-types-intro` rendered "trade-offs" as "exchanges/transfers" (பரிமாற்றங்கள்) -- see new polysemy note below.
- es and ja scored clean 10.0; cs/ja had 0 warnings. vi's historical untranslated-chunk failure mode was ABSENT (big improvement on prior 7.2/10).
- Confirmed clean across the fleet: all 6 internal hrefs byte-identical, all tickers (ETH/USDS/USDC/GHO/GLO/USDGLO/DAI/USDT/TUSD/PYUSD/COMP) Latin, no semantic inversions in the overcollateralization / fiat-redemption / algorithmic-supply / Bitcoin-pizza passages, smart contract correct (智能合约/智能合約, not 智慧), no cross-script contamination, 124/124 key coverage everywhere.

### 21. "Trade-offs" Polysemy -- Exchange/Transfer vs Compromise (MEDIUM)
"trade-offs" (compromises/downsides) mistranslated as the financial/transfer sense of "trade" (exchange/swap). Seen in ta `page-stablecoins-types-intro` (PR #18353): "their benefits, and trade-offs" -> "...exchanges" (பரிமாற்றங்கள்), which also collides with swap=பரிமாற்றம். High-risk in languages where "trade" maps to a swap/exchange term. Not automatable -- requires the pros/cons sense. Check any "trade-off(s)" occurrence in pro/con or comparison contexts.

### All 24 languages -- page-get-eth.json (get-eth redesign), Reviewed PR #18767
- ~20 changed keys per language (hero / exchanges / safety strings), 24 langs, incremental scope. Fleet avg **~9.9/10**, **0 critical issues**, 8 cosmetic warnings, no fixes needed.
- Deterministic sweeps clean: JSON valid x24, key sets byte-match EN, both internal hrefs identical everywhere, no placeholder leaks (pattern 22 grep), no ticker/domain typos.
- Recurring nuance (NOT an error, do not auto-fix): "Get ETH" and "Receive ETH" merge into one verb in ru/uk/hi/tr (Получить / Отримати / प्राप्त करें / alın); mr and ar/ur differentiate. Native-speaker call.
- ur: "decentralized" carries Arabic kaf U+0643 instead of Urdu keheh U+06A9 -- traced to ETHGlossary's own entry (لامركزی), so per the authority policy it is NOT a translation error; logged as an ETHGlossary normalization candidate (like the lowercase `(l1)`/`(l2)` note).
- ta: the prior swap/exchange homograph concern (pattern 21 family) is now well-handled -- swap=பரிமாற்றம் vs exchange-platform=பரிமாற்றகம் (distinct derived form).
- Historically weak languages all clean: tr shows none of its client/mainnet/EHT modes; vi fully translated (no English chunks); ar shows none of its historical failure modes and keeps the get/receive distinction.

### Czech (cs) & Traditional Chinese (zh-tw) -- latest/ blog, Reviewed PR #18344
- cs 8.8/10: 1 real critical fixed -- "gas" rendered as literal "plyn" (4x in building-on-ethereum-in-2026); ETHGlossary note mandates the loanword "gas" (same file already used "gasu"). zero-knowledge flag was a false positive (see pattern 20).
- zh-tw 9.5/10: 1 real critical fixed -- "smart contract" as 智慧合約 -> 智能合約 (glossary: 智慧 is the smartphone sense, 智能 is the crypto term).
- 22 other languages clean (0 real critical); fleet avg ~9.6/10. No MDX/href/semantic-inversion/cross-script issues across 72 files.
- Several non-Latin glossary entries store lowercase `(l1)`/`(l2)`; translators render lowercase L1/L2 faithfully -- glossary-correct, not an error (candidate for ETHGlossary normalization).

### All 24 languages -- page-layer-2-networks.json chart labels, Reviewed PR #18765 (intl/pending-fix-rtl-l2-networks)
- 6 chart-legend/table-header labels per language (NFT / DeFi / Social / Token Transfers / Unlabeled / Actions). Fleet avg ~9.7/10, **0 critical issues**; single-agent review (scope-calibrated).
- Pattern worth remembering -- **acronym expansion in space-constrained labels**: 6 langs (ar, bn, cs, de, sw, vi) rendered bare "DeFi" as the glossary's FULL form "decentralized finance (DeFi)" while 18 kept the bare acronym matching English. Both glossary-legal; full form is heavy for a chart legend. Warning-level only, no change required -- but a candidate MT-prompt refinement: match the source's acronym-vs-expansion choice for UI labels.
- ta: token=வில்லை is ETHGlossary-mandated (native disc/medallion term, note sanctions casual டோக்கன்) and used consistently in-file -- do NOT flag as a mistranslation.
- "Actions" -> Azioni/Akcje/Ações/Acciones collides with the "shares/stocks" finance sense in it/pl/pt-br/es but is the standard UI-column translation -- not an issue.

### Turkish (tr) -- Reviewed PR #17182
- Quality score: 7.7/10
- 34 critical issues, 56 warnings across 301 files
- Community glossary: proof-of-stake = "hisse ispatı", mainnet = "ana ağ", client = "istemci", stablecoin = "sabit para"
- JSON Batch B agent hit context overflow with Opus — fell back to Sonnet
- See: `docs/solutions/translation-review/crowdin-import-review-turkish-pr-17182.md`

### Hindi (hi) -- Reviewed PR #17101
- Quality score: 6.6/10 (pre-fix), improved after fixes
- 20 critical issues fixed, 25+ warnings across 297 files
- PoW/PoS semantic inversion in roadmap/merge (known failure mode -- confirmed)
- 11 translated URL paths (Devanagari hrefs) across 6 files
- Translated code (APPLY/ERROR) in whitepaper code fences
- Glossary aligned: "zero-knowledge" -> "ज़ीरो-नॉलेज", "cryptocurrency" -> "क्रिप्टोकरेंसी"
- "client" mistranslated as "ग्राहक" (customer) instead of "क्लाइंट" (computing)
- Tone/register: perfectly consistent formal (आप) throughout
- Zero cross-script contamination
- Body-text brand transliterations (Solidity -> सॉलिडिटी etc.) are CORRECT per Hindi conventions
- "Rust" -> "जंग" (corrosion) was a semantic translation error, not transliteration

### Vietnamese (vi) -- Reviewed PR #17176
- Quality score: 7.2/10
- 37 critical issues, 124 warnings across 277 files
- Same MDX error patterns as Turkish (misplaced backticks, orphaned HTML tags)
- Significant untranslated content chunks requiring Gemini re-pass
- See: `docs/solutions/translation-review/crowdin-import-review-vietnamese-pr-17176.md` (on PR branch)

### Arabic (ar) -- Reviewed PR #17105
- Quality score: 5.2/10 (pre-fix)
- ~85 critical issues, ~60 warnings across 299 files (excluding gaming)
- 4 showstoppers: Igbo contamination in page-roadmap.json, "Ethereum is centralized" semantic inversion, romanized Arabic visible in page-what-is-ethereum.json, Farsi text in page-developers-docs.json
- Systematic "GitHub" garbled as "يجتبه" across 15 files (82 occurrences) -- fixed by sanitizer
- Systematic "state" polysemy: "الدولة" (nation-state) instead of "الحالة" (computational)
- "Solidity" literally translated as "الصلابة" (hardness) in 3 Waffle tutorial tags
- MEV interpreted as "multi-purpose electric vehicles/SUVs" in mev/index.md
- Oracle rendered 5+ ways including "fortune teller" and "sacred systems"
- 20+ files with untranslated English paragraphs
- 5+ different Ethereum transliterations with no consistency
- 5 different staking terms used across files
- Crowdin boilerplate injected mid-content in transactions/index.md
- ERC-721 tag duplicated as "ERC-721ERC-721" in 5 files
- POAP translated as "Consumer Protection Office" in glossary-tooltip.json
- "validator" as "consensus client", "block" as "barrier" in glossary files
- "liquid staking" as "liquid mortgage" in community/research
- Tone/register: formal MSA consistently maintained where translated

### 22. Leaked HTML Placeholder Tokens in JSON Restore (CRITICAL -- pipeline artifact)

The intl-pipeline extracts attributed HTML tags (`<a href>`, `<img>`) from JSON string values into content-addressed wrappers `<HTML-PLACEHOLDER-HTMLTAG-{hash}>text</...>` before translation, then restores them. A restore bug let a placeholder token ship verbatim into shipped files (reader-visible junk).

**Signature:** literal `HTML-PLACEHOLDER-HTMLTAG-<6hex>` (or `-CODE-`/`-LINK-`/`-IMAGE-`/`-COMPONENT-`) text inside a translated JSON value.

**Root cause (PR #18418):** the translated value contained a placeholder hash MORE times than the English source had the tag (LLM/TM reused a linked phrase); the old restore rebuilt only the first occurrence per source entry, and the surplus leaked silently (the single entry restored fine, so no failure was logged). The hash is content-addressed from the English tag, so the SAME hash leaks across every affected locale -- a fleet-wide tell.

**Detection (deterministic):** `grep -rl "HTML-PLACEHOLDER" src/intl/` -- EN source is always clean, so any hit is a translation-side leak. **Run this grep on every JSON import as a backstop, regardless of agent findings.**

**Fix:** restore by global token replacement (a hash always maps to one original tag) + residual-placeholder guard (`json-batcher.ts`), and a hard throw on any placeholder reaching merged output (`gemini.ts`). Full writeup: `docs/solutions/logic-errors/intl-pipeline-html-placeholder-leak.md`.

### All 22 languages -- glossary-tooltip + 20 page JSONs, Reviewed PR #18418 (intl/pending-dev)
- 22 langs x 21 UI-string JSONs (it: 20; `page-history.json` failed upstream, excluded). Fleet avg **~9.7/10**.
- **Only critical fleet-wide: pattern 22** -- 7 langs leaked one placeholder in `glossary-tooltip.json` (`ar` wei-definition `#wei`; `cs/ja/ko/pl/uk/zh` ommer-definition `#pow`). All hand-fixed to the correct anchor; pipeline fixed to prevent recurrence.
- Scores: fr/it/vi 10.0; de/es/hi/id/pl/ru/ur 9.8; tr 9.7; ar/bn/ja/ko/sw/ta/uk/zh 9.6; cs 9.5; mr/te 9.4.
- Confirmed clean across the fleet: no semantic inversions (PoW/PoS, validator/miner, mainnet/testnet), no translated internal hrefs, no transliterated domains, no cross-script contamination, ICU placeholders + rich-text tags intact, brand/script policy correct per group. zh `智能合约` correct (not `智慧`). Historically weak ar/vi/tr clean of prior failure modes.

### All 24 languages -- page-privacy.json, Reviewed PR #18739 (intl/pending-privacy-page)
- Single 71-key UI-string JSON (privacy landing page) x 24 langs. Fleet avg **~9.5/10** (range: te 8.3, ur/it 9.3, up to es/id/ko/pt-br 9.8).
- Structure clean fleet-wide (deterministic script): full key parity, all 6 named rich-text tags (`<dragnet>`, `<ftcReport>`, `<harvest>`, `<manipulate>`, `<nccStudy>`, `<reported>`) + `{value}` placeholder preserved, stats intact (376, 135, years). Two balanced `<strong>` redistributions (ar/ko) safe for RTL/SOV word order. Urdu correctly wraps metric `{value}` in U+2066/U+2069 bidi isolates (RTL-correct, not an artifact).
- **1 critical (te): pattern 26** -- Uber "does not use" denial inverted by the `-మని` reported-directive suffix. Hand-fixed.
- Minor fixes applied: de/cs/it/sw grammar+spelling typos; ar detached-lam spacing (2 strings); ru decimal `2.8`->`2,8`; zh/zh-tw/hi/bn "price gouging" softening (pattern 27).
- Ethereum correctly transliterated per ETHGlossary in every non-Latin script (イーサリアム, 以太坊, 이더리움, Эфириум, إيثيريوم, इथेरियम, எத்திரியம், ఎథీరియం). Glossary density low for this page (~10 matched terms; mostly privacy/metadata/permissionless/zero-knowledge/cryptography).

### 23. Empty `{#}` Heading Anchors on h5 (CRITICAL — build-breaker)

MT injects empty `{#}` tokens (often duplicated: `{#} {#} {#}`) onto h5 (`#####`) headings that have NO anchor in English (only h1-h4 require `{#id}`). `escapeHeadingIds` only escapes `{#word}` (needs a word char), so empty `{#}` reaches the MDX parser as a `{#}` expression -> "Could not parse expression with acorn" -> build fails. **Detect deterministically** by compiling each changed file through `@mdx-js/mdx` (strip frontmatter + escape `{#id}` first). **Fix:** strip the empty `{#}` tokens (English h5 has no anchor). Seen in PR #18629 `developers/docs/networks/index.md`, all 23 langs, 9 tokens/file.

### 24. Code-Fence Corruption Cluster + the Source-Language Rule (CRITICAL)

**The rule (decision tree for any code-fence content):** look at the *source language* of the line.
- English prose -> translate. This **includes** English strings inside code: `console.log("Hello world")` -> `console.log("Hola mundo")` is CORRECT, and an untyped (no language) code block is treated like prose and translated (e.g. an LLM-prompt example).
- A programming-language token (keyword/identifier) -> stays English. Translating Solidity `contract`/`constructor`/`function`, or corrupting a JS identifier like `getContractFactory`, breaks the code.
- **CAVEAT — reproduced program OUTPUT** shown in a walkthrough (terminal sessions, prediction logs, printed results) stays in whatever the code actually emits. If the code's `print("Current price:")` was left English, the shown output `Current price: 1843.16` must also be English (so the reader can match their terminal). If the `print` string was translated, the output should match the translation. Output must be consistent with its own code.

PR #18629 hit every variant fleet-wide: `short-abi` Solidity keywords (incl. ko SOV word-order: keyword placed *after* or *between* identifier+parens, e.g. `faucet 함수()`, `CalldataInterpreter 컨트랙트 {`); `getContractFactory` -> `get<word>Factory` in both non-Latin (`getКонтрактFactory`) and Latin (`getMkatabaFactory`, `getContratFactory`); verbatim terminal output translated in hello-world / sending-transactions / manticore / ai-trading-agent. **Fix deterministically** with English-anchored line/fence replacement (preserved identifiers, numbers, tx hashes anchor the match across langs).

### 25. Methodology — Deterministic Sweeps Beat Agent Triage for Systematic Code Issues

In PR #18629, deterministic sweeps (MDX compile + anchored grep against English) caught **~2x** the code/output criticals that 24 per-language Sonnet agents found. Agents reported es/id/ko as "0 critical" while all three had `getContractFactory` corrupted; short-abi keyword translation was missed by most agents. **Lesson:** for systematic, file-repeated issues (same English source mistranslated the same way across langs), do NOT rely on per-language agent triage for coverage — run a deterministic detection+fix sweep keyed on stable English anchors, then use agents for the judgment calls (semantics, glossary, tone). Reserve agent findings for what can't be grepped.

### 26. Reported-Speech Negation Inversion in SOV/Agglutinative Langs (CRITICAL — semantic)

A denial in indirect speech ("X says it does **not** do Y") can silently flip to an affirmative directive when the negation rides a verb suffix that collides with a reported-command marker. **Telugu (PR #18739):** "Uber says it does not use this to set fares" became `...దీనిని ఉపయోగించమని Uber చెబుతోంది` -- `-మని` is the standard reported-directive suffix ("says TO use"), so the default parse is the OPPOSITE of the source; only a strained `ఉపయోగించము+అని` (we-do-not-use) reading recovers the negative. On a page making a factual claim about a named company this is a meaning inversion, not a nit. **Fix:** unambiguous negative -- verbal-noun + లేదని (`ఉపయోగించడం లేదని` = "is not using") or 3rd-person negative `ఉపయోగించదని`. **Detection:** agent-only (not greppable) -- flag any "<entity> says ... not ..." denial and confirm the target keeps an explicit negation. Watch other SOV/agglutinative langs (Tamil, Telugu, Korean, Japanese) where negation is a suffix.

### 27. Pejorative / Term-of-Art Flattening -- "price gouging", "surge" (LOW/MEDIUM — nuance)

English words carrying a pejorative or technical shade lose it when MT picks the neutral core sense. Recurring on the privacy page: "algorithmic price **gouging**" -> plain "price increase" (bn, hi) or "price **fraud**" (zh `价格欺诈`, zh-tw `價格欺詐`) -- drops the exploitative-overcharging sense; `"surge" price` (Uber, a quoted term-of-art) collapses into the same word used for "dynamic pricing" (it, pl, pt-br, zh) -- loses the demand-spike nuance and the scare-quote framing. Not build/meaning-breaking; whether to fix depends on how load-bearing the nuance is. **Easy patches:** zh/zh-tw gouging = `哄抬` (哄抬价格/物价, the standard term); insert an "unfair/exploitative" qualifier (hi `अनुचित`, bn `অন্যায্য`) before "increase". **Detection:** agent-only -- give reviewers the loaded source terms explicitly so they verify the shade survived.

### All 24 languages -- community-stories.json (26 keys) + 3 common.json keys, Reviewed PR #18772 (stories-intl)
- New namespace of first-person community testimonials; fleet avg ~9.6/10, 7 criticals across 6 languages, all hand-fixed in-branch.
- **zh-tw 智慧合約 REGRESSION**: the exact PR #18344 error recurred in all 4 "smart contract" occurrences (3 keys) of the new import -- the pipeline does not consult prior review fixes; check this term on EVERY zh-tw import.
- **RTL untranslated Latin date fragments** (new tell): "March 2020" shipped bidi-isolated but untranslated in ar AND ur (story-dorgo-eth) while all Latin-script langs translated it. Deterministic detection: grep English month names in RTL/Indic/CJK locale files.
- **Passive-voice agency reversal** (pattern 4 variant): sw rendered "all banks denied my loan apps" as "benki zote zilikataliwa" (banks WERE denied). Passive constructions can invert who-did-what without touching an antonym pair.
- **Double-negation inversion** (pattern 4 variant): hi rendered "a lack of trust" as "अविश्वास की कमी" (lack of DIStrust). Negating an already-negative noun flips polarity.
- **tr stablecoin**: ETHGlossary has NO tr entry (old KB note "sabit para" is stale); locale convention is the fused loanword "sabitcoin" (~130 occurrences) -- the import's spaced hybrid "sabit coin" was collapsed to match.
- Scores: it/de 9.9, vi 9.9, cs/es/fr/pt-br/ru/uk/zh 9.8, id 9.7, ar/ja/ko/mr/te(9.4) 9.4-9.6, ta 9.5, pl 9.6, tr 9.2, sw 9.1, ur 9.1, bn 9.4, hi 8.2, zh-tw 8.3.
- Clean fleet-wide: key parity 26/26 everywhere, ICU-safe, \n\n paragraph structure exact in all 4 multi-paragraph stories, no placeholder leaks, no cross-script contamination, amounts intact, no untranslated chunks (vi's historical failure mode absent).

### 28. Unquoted `description` with an internal `: ` -> YAML build-breaker (CRITICAL — build-breaker)

MT rewrites an English em-dash/parenthetical in the `description` frontmatter as a colon, producing an unquoted YAML scalar with an internal `: ` (colon+space). `next-mdx-remote`'s frontmatter parser (the eemeli `yaml` package, NOT js-yaml) reads the second colon as a nested mapping -> `YAMLParseError: Nested mappings are not allowed in compact mappings` / `BLOCK_AS_IMPLICIT_KEY`, and the page prerender fails.

**Seen in PR #18868:** English `applications—no passwords` (em-dash) became `applicaciones Ethereum: sin contraseñas` in es/fr/it `developers/docs/ethereum-stack/authentication`. **Fix:** wrap the value in double quotes (`description: "…: …"`) — do NOT drop the colon. **Detect deterministically:** scan changed-file frontmatter for any top-level `key: value` where the plain (unquoted, non-`[`/`{`/`|`/`>`) value contains `: ` or ends with `:`. Both eemeli-yaml and js-yaml reject it, so gray-matter validation catches it too.

Companion break in the same PR (pattern 3 family): a translator added a raw `<` in prose inside full-width parens (`より小さい（<）` in ja `evm/opcodes`) where English had none (`uint256 less-than`). MDX parses `<）` as a JSX tag open -> `Unexpected character before name`. Fix = escape to `&lt;`. Caught by the `next-mdx-remote/serialize` compile sweep, not the frontmatter scan.

### 29. `ExpandableCard title= "..."` (space after `=`) defeats pipeline attribute extraction (HIGH — fleet-wide untranslated UI string)

A user-facing `<ExpandableCard title= "...">` title shipped **untranslated in all 24 locales** on `roadmap/single-slot-finality` (`"Why can't we have SSF today?"`). Root cause is in the **English source**: `title= "..."` has a space between `=` and the opening quote, which the pipeline's attribute-value extractor doesn't match, so the string is never sent for translation (the card *body* translates fine; only the `title` attribute leaks English). The `eventName`/`eventCategory` attributes are intentionally skipped (analytics), but `title` is reader-visible.

**Detection (deterministic, cross-locale):** grep the English verbatim title across `public/content/translations/*/<page>` — a string present unchanged in ~all locales is an extraction gap, not per-language laziness. **Durable fix:** normalize `attr= "` -> `attr="` in the English source AND/OR make the pipeline's JSX-attribute extractor tolerate whitespace around `=`, then re-pass. This is the JSX-attribute analogue of the untranslated-chunk failure mode.

### All 22 languages -- full pipeline import, Reviewed PR #18868 (intl/pending-dev)
- 22 langs x ~64 changed files each (1,063 markdown + 480 UI-string JSON = 1,543 total). Fleet avg **~9.7/10**. Deterministic layer (MDX compile, JSON parse, HTML-PLACEHOLDER, hrefs, domains, tickers, cross-script) **clean fleet-wide** except the 4 build-breakers below.
- **Build-breakers (4, hand-fixed + committed `a0ca2f940e`, Netlify deploy preview green):** patterns 28 (es/fr/it authentication YAML colon) + 3-family (ja opcodes raw `<`).
- **2 criticals, both `ur` untranslated chunks** (`gaming/index.md` two sections; `yellow-paper-evm` ~half the prose) — left for a pipeline re-pass, NOT hand-translated. ur scored 8.4 (lowest); all other langs 9.2-9.9.
- **Systematic content-sync gaps (not per-lang defects):** pattern 29 ExpandableCard title (all 24); `ethrex` execution-client row dropped in `es` (English recently added it, others kept the paragraph but dropped the row); dropped headings/anchors (zh `erc-4626` `## Introduction`, id `pectra/maxeb` FAQ heading, id `gaming` H2 anchor). All trace to recent English-side moves or pipeline coverage — re-pass territory.
- **Recurring nuance (warning-level):** "trade-off" polysemy rendered with the glossary's *swap/exchange* term (ur تبادلہ, ta பரிமாற்றம், mr) instead of the compromise sense; loanword-vs-calque term choices (it `contratti intelligenti` vs preferred loanword `smart contract`; tr `sabit coin` vs fused `sabitcoin`); ar MEV glossed "miner extractable value" on PoS pages (pbs correct). No semantic inversions, no reported-speech negation flips, no cross-script contamination, brand/script policy correct per group.
- **Methodology confirmed (pattern 25):** deterministic sweeps caught 100% of build-breakers before any agent ran; the 22 agents added the judgment layer (untranslated chunks, polysemy, glossary nuance) that grep can't. Calibrated 1-agent-per-language (not 3) was sufficient given the clean deterministic pass.

## Agent Architecture Notes

- JSON files with 40+ entries can exceed Opus context window — plan for Sonnet fallback or 3-way split
- 5-agent parallel review architecture validated in Turkish review: Core Pages, Dev Docs, Tutorials, JSON Batch A, JSON Batch B
- Recommended sub-agent split for Phase 2+: MDX Syntax, Brand Names, Href Validation, Semantic Review, Build Verification

### 30. Compound glossary entries lose to their bare counterpart on a new page (CRITICAL — recurring)

ETHGlossary carries distinct entries for a bare term and its compound (`zero-knowledge` vs `zero-knowledge proof`; `proposer` vs `block proposer`; `anonymity` vs `anonymity set`). When the pipeline translates a **brand-new** page, it frequently resolves the bare entry and appends a literal/transliterated head noun, producing e.g. bn `জিরো-নলেজ প্রুফ` instead of `শূন্য-জ্ঞান প্রমাণ`, or uk `пропонент блоку` instead of `пропонувач блоку`. Pattern 20 covers the inverse false positive; this is the true-positive direction.

**Tell that it is real, not a variant:** the same PR's *sibling* file usually renders the compound correctly (a video transcript alongside the roadmap page). Cross-file disagreement inside one PR is the signal.

**Detect deterministically:** for a page whose English contains a compound term, extract the locale's rendering of the shortest unambiguous anchor — the markdown link text is ideal (`- [Zero-knowledge proofs](/zero-knowledge-proofs/)` -> one line per locale) — and diff against the glossary's compound entry. Prefix/substring matching on inflected languages produces both false 0s and inflated counts; compare the whole link text instead.

**Fix scope discipline:** only the noun-phrase occurrences change. Adjectival uses (`truly zero-knowledge`, `zero-knowledge passport verification`, `zero-knowledge voting`, `zkVM`) legitimately keep the bare entry.

### 31. Partial speaker-label transliteration in video transcripts is a convention question, not a defect (WARNING)

Long transcripts show `**Speaker Name:**` bylines left in Latin while the body text of the same turn is fully translated. Counts from PR #18925 `eip-7805-focil-explained` (85 labels): ja 45 Latin, ko 46, bn 11, ru 10, mr 4, uk 4, hi 3.

**The failure unit is the `####` section, all-or-nothing, and it repeats across languages.** Every affected section has 100% of its labels untranslated; unaffected sections have 0%. The *same* sections fail in unrelated locales — section@136 in ru/bn/uk/ja/ko, section@168 in hi/ru/ja/ko, section@206 in mr/ja/ko. Since per-language runs are independent, identical section-level failures mean the pipeline splits the document into section-sized units and the name-transliteration step skips some units outright. Deterministic, reproducible, upstream — not model randomness.

Verify with: for each locale, bucket `^\*\*.+:\*\*` label lines by preceding `^#### ` heading and compare the Latin-label count to the section total. A section that is 4/4 or 0/4 (never 2/4) confirms the mechanism.

**Do not hand-fix.** `zh` (57/57) and `zh-tw` (44/44) keep *every* label in Latin, i.e. all-Latin is an accepted locale convention, so there is no single correct target — hand-fixing means imposing arbitrary transliterations across scripts. Fix upstream in the name-substitution pass, or leave. Agents disagree on severity for exactly this reason (ru's agent called it critical; uk/mr/hi's called it a warning).

### All 24 languages -- privacy roadmap import, Reviewed PR #18925 (intl/pending-privacy-roadmap)
- 24 langs x 6 files each (3 new markdown: `roadmap/privacy`, 2 video transcripts; 3 UI-string JSON) = 144 content files + 216 manifests. Fleet avg **~9.5/10**.
- **Deterministic layer clean fleet-wide except `ur`:** `roadmap/privacy/index.md` truncated at 41% (2 of 6 sections, 57/136 lines), ending mid-sentence on a leaked `<HTML-PLACEHOLDER-LINK-d08112` (MDX build-breaker) plus `EIP-۸۱۴۱` Eastern-Arabic numerals in an identifier. **Repaired by a scoped pipeline re-run** (`target_path` + `target_languages=ur` + `mode=full`), NOT hand-translated — the sanctioned repair for missing content.
- **10 criticals hand-fixed** (`39e2229215`), all pattern-30 compound-entry misses plus pl `receipts` (retail sense `paragony` for the Ethereum sense `pokwitowanie`) and it `Omoforma` (not an Italian word; `Omomorfa`).
- **JSON key deletions were all legitimate prunes** — verify with a true key-set difference (`comm -23 old new | comm -12 - en`), never by grepping `^-` diff lines: modified keys emit a `-`/`+` pair and a naive grep reported 61 phantom regressions.
- **English line 58 is a fleet-wide weak spot:** the FOCIL/`block proposer` sentence drew criticals in ja/tr/uk/zh-tw and warnings in pt-br/sw/mr — 7 of 24 locales fumbled the same sentence. Two distinct causes, do not conflate them: `block proposer`/`block builder` ARE in ETHGlossary (so those misses are pattern-30 compound-resolution failures, and adding glossary entries will not help), whereas `inclusion list`, `attester`/`attesting node`, `FOCIL`/`fork-choice`, and `censorship resistance` are **absent from ETHGlossary** — which is why each locale improvised, sometimes 2-3 renderings within one file (de Inclusion List vs Inklusionsliste; vi two forms ~15x each; mr three forms; attester varying across hi/mr/ru/id/ja). Those four are real glossary gaps worth filing.
- **Suspect bare entry:** `builder => Ersteller` (de) coexists with `block builder => Block-Builder`. Bare "builder" in Ethereum prose still means block builder, so the bare entry produced a glossary-compliant but contextually wrong "Der Ersteller beobachtet" for "The builder observes".
- **Methodology:** deterministic sweeps (structure, anchors, hrefs, fences, numerals, placeholder leaks, JSON key sets) ran *before* the agents and found the only build-breaker; the 24 one-per-language Sonnet agents then supplied the judgment layer. Telling agents which checks were already done kept their reports focused and cut re-reported noise to near zero.

### 32. Incremental merge corrupts files whose English blocks were DELETED or REPLACED (CRITICAL — pipeline bug)

When an English edit removes or swaps whole blocks (not just words inside a block), `runIncremental` mis-maps the surviving translated blocks and produces four distinct failures in one run. Observed on PR #18935 (translation-program winddown), where two of four markdown files were structurally edited and two had in-place sentence edits — only the structurally edited pair broke:

| Symptom | Scope observed |
|---|---|
| Whole section silently deleted from the locale file | `contributing/index.md` lost `## How to work on ethereum.org` (18 lines) in 19/24 locales; the intended new bullet also never landed in 20/24 |
| New block's URLs spliced into unrelated old blocks by position | All 24 locales: both `discord.gg/ethereum-org` hrefs on the program page overwritten with the new GitHub-issue URL, anchor text still reading "Discord"; de step 3 got `/acknowledgements/` + `/contributors/` (the two links from the new gratitude paragraph) in place of `/how-to-translate/` + `/translators-guide/` |
| Heading anchor updated while its body keeps the OLD copy | All 24: `{#help-us-translate}` → `{#program-status}` with the 5-step Crowdin signup list and `<ButtonLink>` still underneath — i.e. the page announced a status section but rendered recruitment |
| Blank line before the next `###`, and trailing newline at EOF, eaten | All 24, but only in the incrementally-merged files |

**Detect deterministically, before reading any prose:** diff the *sets* of links and `{#anchors}` between each locale file and its English source (`grep -oE '\]\((/[^)]*|https?://[^)]*)\)|href="[^"]*"'`, sort, `diff`). Set equality catches splicing, deletion, and stale anchors in one pass. Run it from a worktree on the English base branch — running it from a stale `dev` checkout compares against the pre-change English and every locale looks "wrong" identically, which is the tell that the baseline is bad, not the translations. Also check for content files with `additions == 0 && deletions > 0` in the PR file list; that combination means blocks were dropped with nothing written back.

**Repair is a scoped `mode=full` re-run, never a hand-patch.** `main.ts:843` short-circuits on `config.mode === "full"` before the manifest is read, and `runFullTranslation` (`main.ts:415`) passes only the English `file.content` + glossary to `translateFile` — the locale file is never read, so the merge path is bypassed entirely and deleted sections are regenerated. Cost for 2 pages x 24 locales was $1.75 / 4 min.

**A plain re-run does NOT fix it.** The failed run still stamps manifests as current (`generatedAt` bumped, tree keyed on the new anchor), so `auto` mode sees no English change and skips the file forever. `mode=full` or a manifest reset is mandatory.

**Do not delete the pending branch to recover.** When the target branch exists the pipeline merges base into it and appends (`main.ts:671-703`); deleting it discards the locales/files that came out clean and forces them through an unnecessary retranslation.

### 33. Tense-neutral languages drop an English present→past reframing (WARNING, sometimes CRITICAL)

An English edit that only changes tense (`is` → `was`, `aims` → `aimed`) is invisible to languages that mark tense with optional particles or not at all. On PR #18935 the two reframed sentences came back present/tense-neutral in **ta, zh, zh-tw, id, vi** — 5 of 24 — while morphological languages (de, ru, hi, bn, sw, tr, ja, ko...) got it right automatically. Only zh-tw's line was byte-identical to the previous version; the other four were genuinely re-translated and the model simply chose an unmarked form.

Severity depends on the neighbouring copy: here the page opened "The Translation Program **is** a collaborative effort" two paragraphs above "the program is winding down", i.e. the exact contradiction the PR existed to remove, so ta's reviewer called it critical while zh/id/vi's called it a warning. Judge by contradiction, not by grammar.

Fixes applied (minimal marker, everything else byte-identical): zh/zh-tw `是`→`曾是`, `旨在`→`曾旨在`; vi `là`→`từng là`, added `đã`; id added `dulunya`; ta `முயற்சியாகும்`/`மாற்றுகிறது`→`முயற்சியாக இருந்தது`/`மாற்றியது`, `கொண்டுள்ளது`→`கொண்டிருந்தது`.

**Not every such line can be marked.** Indonesian `bertujuan` has no clean past marker — `telah bertujuan` is ungrammatical with a stative purpose verb, `pernah bertujuan` implies the goal was abandoned, and a second `dulunya` in the same section reads as repetition. That line was left unmarked deliberately: line 7's marker sets the past frame for the page. Prefer leaving one sentence unmarked over forcing a construction a native speaker would not write.

### All 24 languages -- Crowdin winddown copy, Reviewed PR #18935 (intl/pending-content-translation-program-winddown-ctas)
- 24 langs x 6 files (4 markdown + `common.json` + `page-collectibles.json`). Fleet avg **~9.2/10**; range ta 8.1 / sw 8.2 / vi 8.4 → fr 9.8 / hi 9.8 / bn 9.7.
- **The first (incremental) run was unshippable** — see pattern 32. The second run (`mode=full`, 2 files) fixed it: link+anchor set parity with English restored in all 96 markdown files, Crowdin `ButtonLink` gone 24/24, both Discord links restored 24/24.
- **Hand-fixed in this branch:** 10 tense lines (pattern 33), plus whitespace-only repairs of the pipeline artifacts — 48 missing blank lines before `###`, 24 missing EOF newlines. Whitespace repair by hand is safe here because the English side had not moved, so manifest mapping stays valid.
- **Left for upstream, not hand-patched:** ar/ur `contributing/index.md` shed most `<span dir="ltr">` wrappers (ar 20→7, ur 26→16) — bidi still resolves but the file is now inconsistent with the rest of the RTL corpus; hi/bn gained invisible isolates around `ethereum.org` (hi 4→8 LRI/PDI, bn 0→14 WORD JOINER), zero-width but they break plain-text grep.
- **Full-file retranslation churns lines the English change never touched.** ta regressed `முக்கிய பகுதி` → `திறவுகோல் பகுதி` ("keyhole part") and lost two sentence-final periods; es appended an unrequested gloss and re-translated "Onchain Achievement Token"; fr moved the *opposite* way on the same term. Budget review attention for collateral drift, not just the intended diff.
- **`page-collectibles.json` is where program-name splits hide.** es casing, it casing, pl `Program tłumaczeń` vs `Program Tłumaczeń`, cs `utlumuje` vs `chýlí ke konci`, ru `перевода`/`переводов`, uk `перекладу`/`перекладів`, te `కార్యక్రమం`/`ప్రోగ్రామ్`, mr `अनुवाद`/`भाषांतर`, sw two names + three winddown verbs. The JSON was translated in a separate task from the markdown, so the two drift apart; check them against each other explicitly.
- **ja softened the message:** `縮小` ("scaling down", implies continued operation) on the program and contributing pages, vs the correct `段階的に終了` it used in get-involved and page-collectibles. Left unfixed — worth a native call.

### 34. Hand-fixes to translated content are erased by the next `mode=full` run on that file (PROCESS)

Nine aspect-marker fixes hand-applied to `contributing/translation-program/index.md` in PR #18935 were wiped when PR #18937 re-ran `mode=full` on the same file one day later — `runFullTranslation` regenerates from English and never reads the locale file, so any human edit in it is discarded silently. Seven of the nine had to be redone; the other two (ta) happened to regenerate correctly.

**Sequence hand-fixes after the last pipeline run that touches the file, never before.** If another run is likely, log the fix in `.claude/translation-review/per-language/` and re-apply afterwards rather than assuming it stuck. Re-request replacement lines against the *current* text — the regeneration rewords surrounding clauses, so yesterday's full-line replacement would silently revert unrelated wording (zh's file-wide term had flipped `翻译计划` -> `翻译项目`, 14 occurrences, so the old replacement line would have reintroduced the minority form).

**Verify markers by reading, not grepping for a specific verb.** A marker grep reported ta line 7 as reverted when the regeneration had simply restructured the sentence and used a different past form (`அமைந்தது` instead of `ஆக இருந்தது`). Regeneration also *fixed* all three ta regressions logged the day before, so re-checking beats assuming the previous findings still hold.

### 35. `auto` mode is unsafe for ANY English edit on a page with structural markup, not just block deletions (CRITICAL)

Pattern 32 framed the incremental bug as triggered by deleted/replaced blocks. PR #18937 disproved the narrow framing: `translators-guide/index.md` had a **single 1:1 sentence replacement** — the shape that had come through cleanly on `get-involved` and `web3` — and the incremental run **deleted the `## Using Crowdin {#using-crowdin}` heading outright in 17 of 24 locales** while correctly translating the replacement paragraph below it, plus ate the blank line before the following heading. Re-running the same file with `mode=full` produced 24/24 clean output for $1.79.

Cost of the failed shortcut was $0.38 and one review cycle; the full run that fixed it cost $1.79. **Default to `mode=full` for any English edit to these content pages** and treat `auto` as reserved for runs where nothing structural (headings, list items, links, JSX) is touched. If you do use `auto`, the anchor-set diff against English is the check that catches it — links alone passed 24/24 on the run that dropped the heading, because the heading carried no link.

### 36. Hand-patching translated content through a text channel silently alters Unicode composition (PROCESS)

Fixing a *content* defect introduced an *encoding* defect that no content review would catch. A Bengali replacement line pasted from a subagent's report arrived with two precomposed য় (U+09DF) decomposed into য + ় (U+09AF U+09BC), taking `bn/contributing/translation-program/index.md` from a uniform 36/0 precomposed to 34/2 mixed. The reviewer had predicted exactly this ("in case your paste path does any normalization, which would silently alter it"), which is the only reason it was checked.

**Any hand patch of non-Latin content needs a codepoint-level diff, not a visual one.** Count the at-risk characters in the file before and after, and compare against the file's own dominant convention rather than against NFC — several locale files are deliberately non-NFC (bn/index.md is 36 precomposed / 0 decomposed; bn/translators-guide is the mirror image at 191 decomposed / 9 precomposed, which is why normalization drift there needs its own pass rather than a line fix).

Characters that bit or nearly bit in one session: U+09DF Bengali YYA, U+0931 Devanagari RRA (mr), U+200C ZWNJ inside Telugu inflected forms, U+2066/U+2069 bidi isolates (ur). Ask the reviewer which normalization form to emit and verify the count after applying.

**Corollary: ask for full lines, never do the substring swap yourself.** A Korean fix looked like a one-word noun swap (`잠재고객` -> `독자`) but the two nouns end in a consonant and a vowel respectively, so the particles had to change too (`독자을` would have been ungrammatical) -- and on one of the three lines the correct word was neither, but `사람들`. A Tamil heading fix needed two words changed, not one, to keep an adjectival/nominalized pair parallel. Subagents also caught their own errors mid-handoff twice (a wrong `Crowdin` occurrence extracted for a Tamil heading; two line numbers cited from diff-hunk offsets rather than file lines).
### 37. Loaded English polysemes resolve to the WRONG sense in Indic locales, as a bloc (CRITICAL)

Where an English word is an auto-antonym or carries a loaded secondary sense, MT into the five Indic-script locales (`bn`, `hi`, `mr`, `ta`, `te`) resolves to the everyday/administrative/religious reading rather than the legal-technical one. **The split follows the script family, not translator quality** — in PR #18938 all 19 non-Indic locales rendered the same words correctly.

Confirmed on the brand-new `/privacy/ethereum` page (`page-privacy-ethereum.json`):

| English | Wrong sense produced | Locales |
|---|---|---|
| **sanctioned** wallets (sanctions-listed) | *approved / permitted* — inverts a blocklist into an allowlist | bn `অনুমোদিত`, hi `स्वीकृत`, mr `मंजूर`, ta `அனுமதிக்கப்பட்ட`, te `మంజూరు చేయబడిన` |
| **communal** pool (shared) | *sectarian / religious* — te literally "religious"; `सांप्रदायिक` is politically loaded in India | bn, hi, mr, ta, te |
| proof of **innocence** (not guilty) | *naivety* (ta `அப்பாவித்தனம்`, te `అమాయకత్వం`), *integrity* (ko `무결성`), *candour* (id `Kepolosan`) | ta, te + ko, id |

Why it happens: in Hindi/Marathi/Bengali/Tamil/Telugu the dominant borrowed sense of "sanction" is administrative approval (`मंजूर बजट` = "sanctioned budget"), and "communal" is the religious-community sense first.

**Detection is deterministic, and agent triage is NOT sufficient** — per-language agents caught only 3 of the 8 individual misses in #18938; `ta` and `te` were found only by sweeping the string across all 24 locales. For any English source containing a loaded polyseme, extract each locale's rendering of that one term and diff the Indic group against the intended sense.

**Durable fix:** pin these senses per-locale in ETHGlossary, and keep a loaded-polyseme watchlist for the pre-ship sweep. Starter list: sanction, communal, innocence, state, actor, semantics, receipt, stake(s), audit, exposure, bundle, front-run, niche, unstructured.

### 37b. "actor" -> stage/film performer (CRITICAL — same family, wider blast radius)

English "actor" meaning *party/agent* becomes a theatrical performer in `mr` (`अभिनेते`), `ta` (`நடிகர்`), `te` (`నటులు`) and `ur` (`اداکار`). Reads as "bad film-actor", "state-employed actors", "malicious performers". The tell that it is real and not a variant: the same PR's `page-values.json` renders "bad actors" correctly with a non-theatrical word (`वाईट प्रवृत्तीचे लोक`, `చెడ్డ వ్యక్తులు`), so it is cross-file disagreement inside one import. Fix with the entity/party word (`घटक`, `தரப்புகள்`, `వ్యక్తులు/సంస్థలు`, `عناصر`).

### 38. Frontmatter guard requires a trailing newline -> sanitizer corrupts YAML in frontmatter-only files (CRITICAL — build/data)

`fixBareRtlDates`, `fixBareRtlMath` and `fixBareRtlValues` each split frontmatter off with `/^(---\n[\s\S]*?\n---\n)/`, which **requires a newline after the closing `---`**. `/videos/*` stubs are frontmatter-only and the pipeline emits them **without** a trailing newline, so the match returns null, `frontmatter` becomes `""`, the entire file is treated as body, and `RTL_SKIP_PATTERN` does not protect YAML. Result in PR #18938: `uploadDate: <span dir="ltr">2025-12-09</span>` in all 4 ar/ur video files.

Reader impact is silent, not a build break: `gray-matter` parses the value as a **string** rather than a Date, so `formatDate()` fails `isValidDate` and returns `""` — the video page renders a **blank** upload date — and `app/[locale]/videos/[slug]/page-jsonld.tsx` emits `<span dir="ltr">2024-11-14</span>T00:00:00+00:00` as the schema.org `VideoObject.uploadDate`, injecting raw HTML into structured data. `VideoGalleryFilter` also sorts on the string, and `<` (0x3C) sorts after digits.

Note `uploadDate` was **already** on the sanitizer's `syncProtectedFrontmatterFields` protected list and the LLM is explicitly forbidden from doing this (`prompt-builder.ts`) — the sanitizer did it to itself, *after* the correct value had been copied from English. Guards downstream of a protection step must be verified independently.

**Fixed in #18938:** all four guards now accept `\n---(?:\n|$)`, the pipeline emits a trailing newline, and `tests/unit/intl-pipeline/sanitizer/standalone-fixes.spec.ts` covers the frontmatter-only case for both `fixBareRtlDates` and `fixBareRtlValues` (both new tests fail without the patch). Patching the guard does **not** clean already-corrupted files — `RTL_SKIP_PATTERN` protects existing `<span dir="ltr">` for idempotency, so shipped corruption needs a separate unwrap.

### 39. `/videos/*` frontmatter is translated on a path that never consults ETHGlossary (HIGH — fleet-wide)

In PR #18938 the two new video stubs disagreed with their *own locale's* JSON on the PR's core terms, while the JSON files were glossary-clean — the signature of a separate, unbound translation path rather than per-language error. Six locales (`bn`, `hi`, `ru`, `te`, `uk`, `ur`) rendered `privacy` differently in the stub than in their `page-privacy-ethereum.json`; every non-Latin locale with a translated `Ethereum Foundation` entry used a phonetic transliteration instead (ar `إيثريوم فاونديشن` vs `مؤسسة إيثيريوم`, ko `이더리움 파운데이션` vs `이더리움 재단`, ru `Этериум Фаундейшн` vs `Фонд Ethereum`, ja `イーサリアム・ファウンデーション` vs `イーサリアム財団`); `ta`/`te` left `Ethereum` in Latin against a 163-occurrence mandate; `hi`/`mr`/`ta`/`te` transliterated `account abstraction` and `decentralized identity` instead of using the compound entries.

**Detection:** for each locale, diff the stub's rendering of a core term against the same locale's JSON for the same term. Cross-file disagreement inside one PR is the tell (same logic as #30). Latin-script locales keeping the `author` byline in Latin is the **established convention** and is not a defect.

### 40. Splitting one sentence across two intl keys forces English word order on every locale (HIGH — English-source defect)

A `<strong>{t("x-strong")}</strong>{" "}{t("x")}` render pattern makes the second key a grammatical **fragment** that only parses in English order, joined by a space hard-coded in the component. Translators cannot see or change the join, so locales whose syntax differs have no legal rendering. On `/values` in PR #18938: German requires a comma before the relative clause and could not add one; Turkish repeated the head noun to stay grammatical, shipping "**Güvenlik** güvenlik ..." (= "Security security you cannot inspect"). A continuation key that begins with punctuation (`". It's the result of ..."`) is worse — the sentence boundary lives in the wrong file.

Reviewers: treat any `-strong`/`-continued`/`-part2` key pair as a defect in the **English source**, not a translation error, and expect the same bullet to break in several unrelated locales at once. Fix = one key per sentence with inline tags rendered via `t.rich` + `Strong`/`Emphasis` from `@/components/IntlStringElements`. Rule recorded in the `design-system` skill (`references/i18n-rtl.md`).

### 41. Partial JSON updates ship translated content without refreshing `translation.json` (MEDIUM — manifest drift)

When a JSON namespace is updated **incrementally** (a subset of keys), the pipeline writes the new `source.json` rootHash but leaves `translation.json` untouched, so the manifest records the translation as behind English even though the content just shipped. Full-file updates refresh both.

PR #18938: `page-community.json` (28 of 55 keys) and `learn-quizzes.json` (49 of 744) shipped translated content with `translatedAt` still reading 2026-06-16 / 2026-05-07 and `englishManifestHash` pointing at the **old** rootHash, e.g. `de/page-community` `source.rootHash=f2518dbf3879` vs `trans.englishManifestHash=2ea5fe9c1b8f`. The two fully-new files (`page-values`, `page-privacy-ethereum`) matched correctly.

**Consequence is record-keeping only — do NOT over-escalate this.** Verified in the #18938 review: the incremental gate is `hasEnglishChanged(englishContent, source.json)` (`manifest-adapter.ts:141`), which reads **`source.json` alone**. `translation.json` is never read for any decision and `englishManifestHash` is **write-only** across the whole pipeline. So a stale `translation.json` does **not** trigger re-translation and does **not** put review fixes at risk. What it does break is observability: `translatedAt` and `englishManifestHash` misreport when a locale was last translated, so the manifests can't be trusted to answer "is this locale current?".

**`stamp_only` will not fix it.** That flag writes only the *source* manifest, and it sits behind the same `hasEnglishChanged` gate — for a file whose `source.json` is already current it is a complete no-op. Fixing this needs a pipeline change that writes `translation.json` on the incremental path, not a workflow run.

**Check with a hash comparison, not timestamps alone:** `source.json.rootHash == translation.json.englishManifestHash` per file per locale.

### All 24 languages -- /values + /privacy/ethereum + privacy quiz + community, Reviewed PR #18938 (intl/pending-dev)
- 24 langs x 8 files (es: 9) = 193 content files. Changed surface: `page-values.json` 39/39 (new page), `page-privacy-ethereum.json` 116/116 (new page), `page-community.json` 28/55, `learn-quizzes.json` 49/744 (new privacy quiz), plus 4 markdown (2 new frontmatter-only video stubs, `roadmap/security`, `nodes-as-a-service`). Fleet avg **8.9** — well below the 9.5-9.7 of recent runs.
- Scores: fr/pt-br 9.6, cs 9.5, zh 9.4, it 9.3, id/ja/pl/ru/zh-tw 9.2, ar/de/tr/vi 9.1, ko 8.8, es 8.7, sw/uk 8.6, bn/hi 8.4, mr 8.0, te/ur 7.9, ta 7.4. **The bottom six are five Indic locales plus `ur`** — see #37.
- **Deterministic layer clean**: MDX compile 97/97 (English controls clean, no build-breakers), full JSON key parity, rich-text tag + ICU sets byte-match, zero `HTML-PLACEHOLDER` leaks, hrefs byte-identical, zero ticker/domain typos, no `<span dir=` in JSON values.
- **`roadmap/security` was broken in all 24 locales** and repaired by a scoped `mode=full` re-run (not hand-edits): English had been rewritten to 8 sections, every locale still carried the superseded 5, and this PR patched only the "Current progress" block onto them — 23 locales also lost `{#current-progress}`, and `ur` received 19 lines of **verbatim untranslated English** while losing its translated section. The re-run also restored `summaryPoints` and replaced the invalid `variant="outline-color"` ButtonLinks. It additionally fixed the zh-tw negation-scope error and left ja `devnet` bare (hand-fixed to `デブネット`).
- **English-source defects, inherited by every locale:** `page-values` Open Source / Security card **descriptions swapped** (flagged independently by 14 agents; fixed by exchanging the values in all 25 files, which needs no re-translation since both strings already existed everywhere); the split-sentence `-strong` keys of #40; `Quicknode` -> `QuickNode` casing, which several locales had already corrected on their own.
- **Hand-fix sequencing (per #34) was deliberate here:** the `mode=full` re-run of `roadmap/security` was triggered *first*, and every hand-fix — including ja `devnet` -> `デブネット` in that same regenerated file — was applied afterwards. ~90 term fixes across non-Latin locales now live in `page-privacy-ethereum.json`, `page-values.json`, `page-community.json`, `learn-quizzes.json` and the two `/videos` stubs; a future `mode=full` on any of those paths will erase them. They are derived from ETHGlossary entries and agent-stated expected values but are **not native-speaker reviewed** — the `ta`/`te` inflected forms most of all.
- **METHODOLOGY — a sweep that silently matches nothing is worse than no sweep.** The first href/heading/ticker/domain pass in this review was a **no-op**: written in zsh, `for L in $LANGS` does not word-split, so every iteration skipped and all four checks reported clean. That masked a 23-locale anchor deletion until an agent contradicted the result. Always print a per-item count and assert a non-zero file count before trusting a sweep; and treat an agent that contradicts a deterministic "clean" as a signal to re-run the sweep, not as a false positive.

### 42. A pure block INSERTION on the English side deletes the heading above it (CRITICAL — pipeline bug, narrower sibling of #32)

#32 was diagnosed on blocks that were **deleted or replaced** in English. PR #18942 shows the same corruption from an English edit that only **added** blocks: `developers/docs/accounts/index.md` gained one sentence to an existing paragraph plus one new paragraph, and 10 of 24 locales (ar, fr, ko, pl, pt-br, sw, tr, vi, zh, zh-tw) silently lost `## Contract accounts {#contract-accounts}` — the h2 four blocks *above* the edit. The surviving locales got the same content correctly, so this is a mapping race, not a prompt problem. Do not assume "additive English change = safe incremental run"; #35's rule (auto mode is unsafe for ANY English edit on a page with structural markup) covers insertions too.

Blast radius is smaller than #32's: the section body survives, so nothing is lost — it merges into the preceding section and drops out of the TOC. Check inbound anchor links before escalating (`grep -rn 'accounts/#contract-accounts' public/content src app`); here there were none, so the damage was TOC + section structure only.

**Detect:** per locale, diff the `{#anchor}` ID **set** and the h1-h4 **count** against the English source. Heading count 11 vs 12 with an otherwise-identical ID set localizes the drop immediately. This is cheaper and more reliable than agent triage (#25).

**Repair by hand is correct here, unlike #32.** The corruption is one missing line, precisely located, and the surviving prose is good — a `mode=full` re-run would retranslate 137 lines x 24 locales and invite the collateral drift #33 warns about. **Extract the heading from the pre-PR blob with `git show <base>:<path>`, never retype it** (#36: hand-typing through a text channel silently alters Unicode composition). Insert heading + blank line before the paragraph that follows it in English.

### 43. An inserted block eats the blank line before the next heading (LOW — fleet-wide whitespace)

Same run, all 24 locales: the new paragraph was written flush against `## ... {#validators-keys}`. CommonMark still parses an ATX heading that interrupts a paragraph, so this is not a build-breaker, but it diverges from English and from every other heading in the file. Safe to hand-repair (whitespace only, no manifest implication). Same signature as the "blank line before the next `###` eaten" row in #32's table — that row is not specific to deletions.

**Detect:** `awk 'NR>1 && /^#{1,4} / && prev !~ /^$/ {print NR": "$0} {prev=$0}' <file>`.

### 44. Multi-word product names come back half-transliterated in non-Latin locales (HIGH — brand)

PR #18942, `app-session-description`: "Arbitrum One" shipped as `أربيتروم ⁦One⁩` (ar), `আরবিট্রাম One` (bn), `आर्बिट्रम One` (hi), `アービトラム One` (ja), `아비트럼 One` (ko), `आर्बिट्रम् One` (mr), `ஆர்பிட்ரம் One` (ta), and fully transliterated `آربٹرم ون` (ur) — 8 of 24, and **no convention supports the hybrid**. The first token gets transliterated because the bare brand has locale precedent; the second stays Latin because it does not.

**The fix reference is the locale's own corpus, not your judgment.** All 8 render the same product as Latin `Arbitrum One` in `page-layer-2.json`, so aligning to that is a consistency fix rather than a policy call. For ar/ur, keep the `⁦...⁩` (U+2066/U+2069) isolate that file uses around Latin runs.

**Detect:** for each Latin brand token in the English string, if an early token is absent from the translation while a later token of the same name is present, it is a hybrid.

### 45. English coinages with two live senses split the fleet (HIGH — English-source defect)

`app-publicnode-description` says "Fastest, **free-est**, and privacy first RPC endpoints". 20 locales read it as free-of-charge (`مجانية`, `nejbezplatnější`, `kostenlosesten`, `gratuitos`, `darmowe`, `бесплатные`, `bure`, `ücretsiz`, `miễn phí`, `最免费`, ...); 4 read it as liberty — ja `最も自由`, ko `가장 자유로우며`, uk `найвільніші`, zh-tw `最自由`. The majority reading is the correct one (PublicNode's pitch is zero-cost public RPC).

**Do not hand-fix the 4 locales.** "free-est" is a superlative of a non-gradable adjective, so several target languages have no clean rendering at all (cs `nejbezplatnější`, de `kostenlosesten` and pl `najbardziej darmowe` are all grammatically odd in the same way English is). Inventing superlatives in 4 languages is worse than fixing the source. Durable fix = disambiguate the English, and the whole fleet follows on the next run.

### 46. Lowercase product-component nouns get calqued fleet-wide (MEDIUM — English-source casing)

`app-the-interfold-description` says "a distributed network of **ciphernodes**". Ciphernodes is Enclave/Interfold's named component, but the English lowercases it mid-sentence, so ~15 of 24 locales reasonably treated it as a common noun: cs `šifrovacích uzlů`, es `nodos de cifrado`, fr `nœuds de chiffrement`, pl `węzłów szyfrujących`, ru `шифроузлов`, sw `nodi za usimbaji`, tr `şifreleme düğümleri`, uk `шифровузлів`, vi `các nút mật mã`, zh `密码节点`, zh-tw `密碼節點` (which reads as "password node" in Taiwan usage), plus transliterations in bn/hi/ja/mr/te/ur.

**Reviewer policy: this is a warning, not a critical, and it must not be fixed in one locale.** Agents will disagree on severity for exactly this reason (pl called it critical, 14 others called it defensible) — the split is a signal that the English is ambiguous, not that one locale erred. Fix by capitalizing `Ciphernodes` English-side if it is meant as a product term; a per-locale sweep otherwise just trades one inconsistency for another.

### 47. "gatekeeper" collapses onto the locale's word for "middleman" (MEDIUM — same-file term collision)

`page-values.json` uses **two** distinct English gatekeeping words in sibling strings: "middleman" (`page-values-card-censorship-resistance-description`) and "gatekeeper" (`page-values-internet-list-privacy`, `page-values-faq-3-p1`). Six locales mapped the new "gatekeeper" onto the word already carrying "middleman" while leaving the FAQ's gatekeeper distinct — es `intermediario` vs `guardián`, fr `intermédiaire` vs `gardien`, it `intermediario` vs `guardiano`, pt-br `intermediário` vs `guardião`, ru `посредник`, bn dropped it. So one English term now has two renderings and two English terms share one. uk got it right (`контролер`, matching its own FAQ string).

Not a glossary term, so either word is defensible in isolation — the defect is intra-file. Check `page-values` gatekeeper/middleman pairs explicitly on any run that touches that namespace.

### 48. A negative-valence English abstraction loses its valence across the Indic + id bloc (MEDIUM — semantic softening)

`page-values-internet-list-open-code`: "turns transparency into **exposure**". English "exposure" here is the harm (laid bare to surveillance); the translations reach for a neutral or positive near-synonym of "transparency", making the warning tautological. bn `উন্মুক্ততা` (openness), hi `जोखिम` (risk), id `pengungkapan` (disclosure), mr `उघडपणा` (frankness), ta `ஆபத்து` (danger) — 5 of 24, all in the Indic + Malay-Indonesian group, same failure shape as #37 but on an abstraction rather than a polyseme. Two of them (hi, ta) *replaced* a previously-correct rendering, so this is regression-prone on re-translation.

Reviewers: on any virtue-becomes-harm construction ("transparency into exposure", "openness into surveillance"), check the second noun is not a synonym of the first in the target language.

### All 24 languages -- accounts CREATE2 + 4 page JSONs + ru/vi plasma, Reviewed PR #18942 (intl/pending-dev)
- 24 langs x 5 artifacts (`developers/docs/accounts/index.md` + `page-app-descriptions` / `page-apps` / `page-developers-tools-descriptions` / `page-values`), plus a full retranslation of `developers/docs/scaling/plasma/index.md` for ru and vi. 122 content files, 644 changed JSON strings. Fleet avg **9.1**.
- Scores: ar/te 9.6, bn/it/ko/pt-br 9.4, ja 9.3, cs/de/hi/id/uk/zh 9.2, pl 9.1, es/fr/sw/tr/zh-tw 9.0, ta 8.9, ur 8.8, mr/ru/vi 8.4.
- **Deterministic layer found both structural defects; no agent surfaced either.** #42 (10 locales lost `{#contract-accounts}`) and #43 (24 locales lost a blank line) came from an anchor-set/heading-count sweep run before the fleet launched, and telling the agents these were already handled kept 24 reports from re-reporting the same two lines. JSON layer was clean on the first scoped pass: ICU placeholders, `<strong>` tags, key parity, empty values, cross-script leakage all byte-correct across 644 strings.
- **Two false positives worth remembering.** (1) A `[ऀ-ॿ]` "Devanagari leak" check fires on every Bengali string, because Bengali shares the danda `।` U+0964 with the Devanagari block — exclude U+0964/U+0965. (2) Checking brand presence with `en.includes(b) && !tr.includes(b)` flags "Ethereum" in every non-Latin locale (legitimately transliterated) and in Czech (legitimately declined to `Ethereu`); scope brand sweeps to distinctive product names and to PR-changed keys only, or you get 1500 hits and no signal.
- **Fixes applied (47 across 34 files):** #42 heading restored in 10 locales from the pre-PR blob; #43 blank line in 24; #44 `Arbitrum One` in 8; ur `app-tornado-cash-description` `لین دین` -> `ٹرانزیکشنز` (ETHGlossary reserves the transliteration for signed transactions and names `لین دین` as the term to avoid); ur Arabic kaf U+0643 -> Urdu keheh U+06A9 in the 4 PR-introduced strings that inherited the file's misspelling of `لامرکزی`; ru `Таручи` -> `Taruchi` (23 of 24 keep the game-creature name Latin); fr `frappez Taruchi` -> `frappez le NFT Taruchi`, since `frapper` + a bare proper noun parses as "you **hit** Taruchi" and every other `frapper` in that file has an explicit NFT/token object.
- **Left unfixed on purpose:** #45 free-est (English-side), #46 ciphernodes (English-side), #47 gatekeeper (intra-file style), #48 exposure (needs native calls in 5 locales), ru plasma `Мейннет`/`основная сеть` split (6 vs 22 in one file, both glossary-sanctioned, declension-sensitive) and 2 stray `ё` in an otherwise ё-less corpus, vi plasma `kế hoạch cam kết` / `tiêu đề đối chiếu` / `yêu cầu nhận định` concept-level term errors. All are native-speaker calls, not mechanical corrections.
- **The plasma retranslations are a net upgrade with consistency debt.** ru replaced non-glossary forms throughout (`офф-чейн`, `ролл-апы`, `обязательства по состоянию`, `вайтпейпер`) and restored 3 missing heading anchors + 1 link; vi has zero glossary deviations across 60 matched terms. Both then split load-bearing vocabulary inside the one fresh file — ru: Mainnet, contract/smart-contract, block producer; vi: funds (3 forms), malicious (2), data unavailability (2), cryptographic proof (2), rollup (3). Full-file retranslation trades old wrong terms for new inconsistent ones; budget review attention accordingly (#33's collateral-drift warning applies to terminology, not just tense).
- **#41 recurred:** `accounts/index.md` shipped translated content in all 24 locales with `source.json` bumped to 2026-07-30 and `translation.json` still reading 2026-06-18. Record-keeping only, per #41 — the incremental gate never reads `translation.json`.
- **`kontrat` vs `sözleşme` in tr is not a defect.** The restored heading reads `Kontrat hesapları` while the body says `Sözleşme adresi`; ETHGlossary has both `contract account => kontrat hesabı` (compound) and `contract => Sözleşme` (bare), so the mix is exactly what the glossary prescribes. Do not auto-normalize it — see #30 for the inverse failure.

### 49. A JSX component added to an English page is NEVER propagated to any locale (CRITICAL — pipeline coverage gap)

When a component with no translatable text is appended to an English page, the pipeline does not carry it into any locale. PR #19015: `<QuizWidget quizKey="..." />` (and the `<Divider />` above it, where present) was added to 8 English pages by the quiz-expansion effort and was missing from **all 24 locales on all 8 pages — 192 files**. The quiz *strings* were fully translated in every locale (`learn-quizzes.json`, full key parity for all 8 quizzes), so the only thing missing was the one-line component invocation: every non-English reader silently lost the end-of-page quiz.

The pipeline **can** carry the component — 217 already-translated files elsewhere in the tree contain `<QuizWidget>` — so this is an incremental-propagation gap on newly added components, not a policy.

**Detect deterministically:** per file, diff the count of each `<Component` between English and each locale. A component present in English and absent in 24/24 locales is a coverage gap, never per-language error (the same logic as #29's extraction gap).

**Repair by hand is correct and safe:** the block requires zero translation. Copy the trailing component block verbatim from the English source and append it, preserving the blank-line separation. Verify the referenced `quizKey` has full string coverage in every locale *first* — if the strings are missing, the widget renders broken.

### 50. The angle-bracket autolink corruption of #3 also appears as a MOVED `>`, not only a dropped one (CRITICAL)

Pattern 3's last row covers a *dropped* `>` in `[t](<url_(qual)>)`. PR #19015 produced the sibling form: the `>` was **moved to before the file extension**, giving `[src](<https://…PayPal-(1)>).pdf>)` — a broken href plus a literal `).pdf>)` rendered as visible junk. **All 24 locales, both table rows of `energy-consumption/index.md`, 48 dead links**, and PR-introduced (zero occurrences pre-PR).

**The regex matters.** A naive `\]\(<[^)]*?>\)` finds nothing, because the URL itself contains `)`. Grep for the tell instead: `>\)\.[a-z]+>\)` (or simply `>)\.pdf`). Fix is `s/>\)\.pdf>\)/.pdf>)/`. Add this to the standard deterministic sweep — the MDX compiler does **not** flag it, so it ships silently.

### 51. One English commit can propagate its STRUCTURAL edits and silently drop its PROSE edits (CRITICAL)

#32/#35 frame incremental-merge damage as deleted headings and spliced links. PR #19015 shows a quieter variant: of the 6 changes in English commit `0e42e1a2ee`, **4 landed in all 24 locales and 2 did not** — and the 2 that failed were both single-clause prose edits inside otherwise-updated paragraphs:

| English change | Propagated? |
|---|---|
| section retitle, note rewrite, whole EIP-8080→8061 section body, resources link | 24/24 ✅ |
| `H2 2026` → `Q4 2026` in the alert | 0/24 ❌ |
| `democratize liquidity` → `speed up how quickly stakers can move their stake` | 0/24 ❌ |

The same run also deleted a whole FAQ section (#32) in 24/24. So a run can be simultaneously right about the hard parts and wrong about the easy ones — **"the big restructure came through" is not evidence the small edits did.**

**Detect deterministically:** enumerate the English commit's changed lines (`git show <sha> -- <path> | grep -E '^[+-][^+-]'`) and assert each one's counterpart changed in every locale. Anchor on a distinctive token from the new English (a date, an EIP number, a renamed noun) — set-based anchor/link diffs pass cleanly here because neither stale clause carried a link or an anchor.

**Repair choice hinges on the line count, not the pattern.** Two stale prose lines × 24 is cheaper and lower-risk to hand-patch from per-locale agent output than a `mode=full` re-run, which would also discard hand-repairs already made to the same file (#34) and invite collateral drift (#33). Reserve `mode=full` for when whole sections are missing or the count runs past a handful of lines per locale.

### 52. Balanced `<strong>` count mismatches in SOV/RTL locales are CORRECT — do not flag (REVIEW HYGIENE)

English bolds a contiguous verb+object (`<strong>Distribute public funds</strong> and benefits…`). In SOV and verb-final languages the verb moves to the end, so the bolded phrase legitimately splits into two discontiguous runs and the locale ships **two** balanced `<strong>` pairs where English has one. PR #19015: 26 such mismatches across bn/hi/ja/ko/ta/tr/ur/zh/zh-tw in `page-what-is-ethereum.json`, every one correct.

**The discriminator is direction, not count:** `translated > english` and balanced = legitimate redistribution; `translated < english` = a genuinely dropped emphasis (one real case in #19015: bn lost the `<strong>` around `DeFi`). Confirm the key renders through `t.rich` — next-intl accepts repeated tags, so the split is safe. Same family as the ar/ko redistributions noted under PR #18739.

### All 24 languages -- glamsterdam + core docs + what-is-ethereum, Reviewed PR #19015 (intl/pending-dev)
- 24 langs x 11-12 files (8-9 markdown + `common.json` / `learn-quizzes.json` / `page-what-is-ethereum.json`) = 200 markdown + 72 JSON. Pages: `bridges`, `developers/docs/{blocks,evm,transactions}`, `energy-consumption`, `payments`, `roadmap/glamsterdam`, `what-are-apps`, plus `zero-knowledge-proofs` in 8 locales. Fleet avg (pre-fix) **8.4**.
- Scores: ru 9.6, zh 9.4, bn 9.1, fr/zh-tw 9.0, hi 8.9, pl/pt-br 8.8, id/it/ko 8.7, tr 8.6, mr 8.5, ja/te/uk/vi 8.4, de 8.3, es 7.7, ur 7.5, cs/ta 7.4, ar 7.2, sw 6.2.
- **The Netlify build was RED on arrival.** Cause: `<p>` collapsed to `<p></p>` in `zero-knowledge-proofs/index.md` in 8 locales (bn hi ko mr ta te tr ur), orphaning the following `</p>` -> `Unexpected closing tag </p>, expected closing tag for <AlertDescription>`. Fixed; 200/200 compile clean and a scoped `NEXT_PUBLIC_BUILD_LOCALES` build passes.
- **Deterministic sweeps found every structural defect; no agent surfaced any of them first** (#25 again). Five fleet-wide finds: the build-breaker (8 locales), #50 `.pdf` autolink corruption (24 locales, 48 links), #32 deleted FAQ section `{#will-my-smart-contracts-change}` (24 locales), #49 missing `<QuizWidget>` (192 files), and 13 ghost duplicate blocks (7 locales). Agents then supplied the judgment layer *and* the per-locale replacement prose the sweeps could not write.
- **Resuming a finished per-language agent to request one exact line is the cheapest way to hand-patch a fleet-wide prose defect.** 18 agents were resumed from transcript for the #51 lines; each returned a full grammatical line in seconds with its locale context still loaded, avoiding both a `mode=full` re-run and reviewer-authored prose in 24 languages (#36).
- **Confirmed clean fleet-wide:** JSON validity 72/72, full key parity, ICU placeholders, rich-text tag sets (modulo #52), zero `HTML-PLACEHOLDER` leaks, no untranslated English prose chunks (vi's historical failure mode absent), no ticker/domain typos, no transliterated domains. One real cross-script contamination: a Bengali word `বিপুল` inside Tamil prose in `ta/zero-knowledge-proofs`.
- **Recurring per-locale glossary regressions, all fixed against ETHGlossary + the locale's own corpus:** cs `gas`->`plyn` (42 sites across 5 files, while cs `common.json` had it right); sw `client`->`mteja` (customer) instead of `kiteja` (31 sites, worst score of the fleet); the `actor`->film-performer polyseme (#37b) recurring in bn/hi/mr/ur; fr `créneau`->`slot` reversion and bare `L1`/`L2` nav strings; pl `receipt`->`paragon` (till receipt); es untranslated `banks` and `Merge`; it/es `gatekeeper` collapsing onto `intermediario` (#47 recurred); mr `miners`->`खनिज` (mineral); te/ar/mr `zero-knowledge proof` nav labels disagreeing with their own page titles.
- **The stray `# <Title> {#anchor}` h1 in translated `roadmap/glamsterdam` (24/24) is PRE-EXISTING**, inherited from the h1 -> `frontmatter.title` migration (`d9f62fb787`); English has no h1 and the locales still carry one. It is corpus-wide, not this PR's regression — left alone, still owed a dedicated sweep.

### 53. ETHGlossary's OWN term data carries lowercased acronym parentheticals and non-Western numerals (CRITICAL — glossary data, fleet-wide)

The authority is the defect source. `GET /api/v1/translations/{lang}/L2` returns, verbatim:

| correct `(L2)` | lowercased `(l2)` |
|---|---|
| ar `طبقة 2 (L2)`, de `Layer 2 (L2)`, ja `レイヤー2 (L2)`, pl `warstwa 2 (L2)`, zh-tw `第二層 (L2)` | the other **19 of 24** — es `capa 2 (l2)`, fr `couche 2 (l2)`, ru `уровень 2 (l2)`, cs `vrstva 2 (l2)`, zh `二层网络 (l2)`, ko `레이어 2(l2)`, id, it, hi, sw, ta, te, tr, uk, vi, pt-br, bn, mr, ur |

Three locales additionally carry non-Western numerals in the term form itself: bn `লেয়ার ২ (l2)`, mr `स्तर २ (l2)`, ur `لیئر ۲ (l2)`. The English canonical is `layer 2 (L2)` with `avoid: ["Layer 2", "layer-2", "Layer-2"]` and preferred aliases `layer 2` / `L2`, so the lowercase exists only on the translation side. The same lowercasing hits `(l1)` at 1–12 sites per language file.

**Blast radius:** 1,609 occurrences in `src/intl/`, 4,665 in `public/content/translations/`.

**Why this matters more than the count.** The pipeline is faithfully reproducing its authority, so **every one of these is a false positive under the ETHGlossary-as-authority policy** and must NOT be hand-fixed — a local fix is reverted by the next run on that file (#34). The proof that the authority (not the content) is broken: **bn and mr resolved the identical glossary-vs-house-policy numeral conflict in OPPOSITE directions** in this very PR — bn used Western `লেয়ার 2` (house rule, contradicts glossary), mr used `स्तर २` (glossary, contradicts house rule). Neither translator erred. Two authorities disagree and the pipeline has no tiebreak.

**Fix order:** normalize the ETHGlossary entries (uppercase the acronym parenthetical; Western numerals in term forms per the house numeral rule), then re-run, then sweep the residue. Do not open per-locale fix PRs first.

**Reviewer rule:** a lowercase `(l2)`/`(l1)` or a non-Western numeral inside a glossary term form is an **upstream data item, not a locale finding**. Query `/translations/{lang}/{alias}` before filing it. Note `/translations/{lang}/layer-2-l2` returns `Term not found` — resolve via the `L2` alias.

### 54. Runtime-composed fragment keys force a per-locale agreement guess, and are safe only by accident (HIGH — English-source/data design)

The find-wallet fee cluster ships fragments assembled at render time: `page-find-wallet-fee-item` = `{label}: {value}`, plus `from {value}`, `{value}/month`, `{value}/card`, `Get {wallet}`. Every inflected locale must pick a case/gender/class for a value it cannot see, and all 24 picked differently:

- **ru is the only one that solved it** — `варьируется` / `не разглашается` / `устанавливается провайдером` are finite VERBS, so no agreement is exposed. Recommend this shape to other locales.
- **cs/es/it/pt-br/ar/sw agree with their own "fee" noun** and are correct *only because* `wallet-data.ts` never pairs a `type: "device"` label (masc./class-7) with a `text` value — device entries always carry a `usd` amount. Add one `{type: "device", text: "undisclosed"}` row and six locales break agreement simultaneously.
- **fr already mismatches** — masculine singular fragments against plural `frais`.
- **tr glued a FIXED vowel-harmony suffix to the placeholder**: `{value}'den başlayan`. Newly introduced in this PR and the only `{placeholder}'suffix` in all of `src/intl/tr`. The single live value (%0,5) actually requires `-ten`; other values need `-dan`. No suffix can be right for a variable number.
- **pl/uk put accusative after a slash** (`{value}/kartę`, `{value}/картку`) where unit-price convention is nominative.

**Durable fix is on the English/data side, not in 24 locales:** emit `≥ {value}` instead of `from {value}`, and prefer whole translatable sentences over `{label}: {value}` concatenation. Same family as #40 (split-sentence keys forcing English word order).

**Reviewer rule:** for any fragment key, read `src/data/wallets/wallet-data.ts` (or the equivalent data source) and enumerate the label/value pairings that actually occur before judging agreement. "It agrees with the noun I assumed" is not a check.

### 55. Check the locale tree's established rendering BEFORE "fixing" a term of art (REVIEW HYGIENE)

An agent filed ta `fee-label-shield-unshield` = `பாதுகாக்கும்/பாதுகாப்பை நீக்கும் கட்டணம்` as critical, reasoning that "shield/unshield" is Railgun privacy-pool terminology and the protect-root reading is wrong. The recommended fix was a transliteration, `ஷீல்ட்/அன்ஷீல்ட்`.

That fix would have been wrong. `ஷீல்ட்` has **zero** occurrences in the ta tree, while `பாதுகாக்கப்பட்ட` has **29** — including ta's own translation of `next-great-wallet-private/index.md`, which is the Railgun privacy article and renders EN "shielded pools"/"shielded balance" with exactly that root. The translator followed house convention; coining a transliteration against 29 established occurrences would have been the defect.

The **inverse** check validated the sibling finding: pt-br's `proteção/desproteção` genuinely contradicts its own tree, which renders the same Railgun concepts as `pools blindados` / `saldo blindado` / `depósito de blindagem`. So `Taxa de blindagem/desblindagem` was applied as an evidence-backed fix, not a guess.

**Rule:** before changing a term of art, grep the locale's `src/intl/` AND `public/content/translations/` for the concept — ideally in the English article that discusses it, so you compare like with like. Precedent count decides. Downgrade to a warning + a glossary request when the locale is internally consistent and only the *page* has a collision.

### 56. "rewards" lands on the gift/prize word wherever ETHGlossary has no entry (MEDIUM — glossary gap)

`fee-qualifier-of-rewards` = "{value} of rewards" (a staking-commission cut) drifted to the gift/prize sense in id `hadiah`, sw `zawadi`, hi `इनाम`, bn `রিওয়ার্ড`, te `రివార్డ్` — while each tree's dominant staking-rewards term is different (hi/bn `पुरस्कार`/`পুরস্কার`, te `ప్రతిఫలాలు`, id `imbalan`). No ETHGlossary entry exists for `rewards`, so none of these is a policy violation. Given how often staking rewards appear site-wide, this warrants an entry.

### 57. "shield / unshield" has no glossary entry and split the fleet six ways (HIGH — glossary gap)

One string, six strategies: id kept it Latin (best — matches the wallet's own UI); it kept it Latin; ur transliterated (`شیلڈ/ان شیلڈ`, preserves the term of art); ja/ko transliterated (`シールド/アンシールド`, `쉴드/언쉴드`); es reached the correct term of art (`blindaje/desblindaje`); and ar `الحماية`, sw `kukinga`, vi `che giấu`, fr `masquage`, ta `பாதுகாக்கும்`, zh/zh-tw `屏蔽` all reached for protect/conceal/block verbs. `che giấu` carries a cover-up valence; `屏蔽` reads "block/censor" in mainland usage and "physical/EM shielding" in Taiwan — both bad on a fee row.

A six-way split on a single term is the signal that **the English is opaque without protocol context**, not that ten translators failed. Pin `shielded` / `shielding` / `unshield` in ETHGlossary and this resolves fleet-wide in one edit instead of ten hand-fixes (and see #55 — several of the "wrong" renderings are each locale's established form).

### 58. "holding" gets reframed as "investing" in the persona/marketing register (MEDIUM — editorial)

EN `Holding for the long run?` came back as pl `Inwestujesz długoterminowo?`, ru `Инвестируете на долгий срок?`, ko `장기 투자를 계획하고 계신가요?` — three locales, same clause, same drift into investment framing that ethereum.org copy deliberately avoids. ru additionally dropped the trailing `while you hold` clause. cs/uk/tr/ja/zh/zh-tw all kept holding/storing correctly.

**Detect:** grep new persona/marketing keys for each locale's invest-root (`inwest`, `инвест`, `투자`, `inversión`, `investi`) and check it against an English source that never says "invest".

### 59. Hard-coded punctuation in a component defeats correct locale punctuation in the string (LOW — code-side i18n)

`src/components/FilterableCatalog/index.tsx:306` renders `{labels.resultsLabel}:{" "}` — an ASCII colon appended in JSX. zh/zh-tw/ja render `找到的钱包: 42` where the convention is full-width `：`, and fr wants `&nbsp;:`. Both CJK translators used `：` correctly in `page-find-wallet-fee-item`, where the punctuation is inside the string and therefore theirs to control. Fold the separator into the translatable string, or make it locale-aware.

**Reviewer rule:** when a locale's punctuation looks wrong on the rendered page but right in the JSON, grep the component for the glue.

### All 24 languages -- find-wallet UI strings, Reviewed PR #19076 (intl/find-wallet-translations)
- Feature-branch PR, not `intl/pending-dev`. 24 locales x 1 file (`page-wallets-find-wallet.json`) = 24 files, plus 24 manifests. 47 added keys (5 persona hero title/description pairs + a 24-key `page-find-wallet-fee-*` disclosure cluster + `crops-*` badges), 1 changed (`persona-legend`: filter -> browse), 5 removed. Fleet avg **9.35** -- second-highest recorded, behind #18868's 9.7.
- Scores: it 9.8, cs/id/ru 9.7, ar/pl/uk/zh-tw 9.6, hi/ur 9.5, de/ja/mr/sw/te 9.4, tr/zh 9.3, bn/es/ko/vi 9.2, fr 8.8, pt-br 8.7, ta 8.1.
- **19 of 24 locales had zero criticals.** 10 fixes applied across 6 locales: vi `Tải`->`Nhận` (get-wallet read "Download Ledger Nano X" for a physical device), fr `fee-row-label` (dropped the "for", so the header stated an amount), es `fee-row-label` (`Por qué` = interrogative "why"), tr `sabit coin`->`sabitcoin` x2 (**third recurrence**, after #18772 and #19015), ta `நிலையான நாணய-`->`ஸ்டேபிள்காயின்` x2 (glossary, 155-vs-7 corpus margin), pt-br shield/unshield -> `blindagem/desblindagem` and swap x2 -> `troca`.
- **Structural layer was clean on arrival and needed no repair** — the first review in this series where that held. A real `@formatjs/icu-messageformat-parser` pass over all 24 locales: exact key parity (0 missing, 0 extra), every ICU argument set matching English, all messages parsing, zero unbalanced braces. ar/ur bidi isolates balanced (42/42, 47/47) with no legacy U+202A–U+202E controls. No cross-script contamination, no `HTML-PLACEHOLDER` leaks, no untranslated strings, no dangling code references from the 5 removed keys.
- **cs/pl/ru/uk correctly EXPANDED the ICU plural beyond what English required** — English ships `one`/`other` in `meta-description-fallback`; cs added `few`, and pl/ru/uk added `few`+`many`, i.e. full CLDR categories. Agents then verified each branch's wording AND case against the governing verb: uk's `one` branch is correctly ACCUSATIVE (`Підтримує 1 мережу`), the branch most commonly botched. **A plural-category count mismatch against English is expected and correct for Slavic locales — do not flag it** (same family as #52).
- **The headline finding was upstream, and the deterministic layer found it, not the agents** (#25 again). My sweep flagged lowercase `(l2)` in 16 locales; querying ETHGlossary showed the glossary itself ships it in 19 of 24 (#53). Three agents independently reached the same "glossary-legal, do not fix" conclusion from their own `/filter` responses. **1,609 + 4,665 occurrences were correctly left untouched.**
- **Three glossary coverage gaps surfaced in one 47-key cluster**: shield/unshield (#57, six-way split), rewards (#56, five locales to gift/prize), and no entry for `stablecoin` in tr (which is why the #18772/#19015 `sabit coin` regression keeps returning — nothing upstream pins it). Adding these three entries would have prevented 6 of this PR's 8 criticals.
- **`crops-*` was understood as a data-field prefix in all 24 locales** — no locale translated "crops" agriculturally. The `persona-legend` filter->browse change propagated correctly in 23 of 24 (ja used `探す`, "search for"), and in every case matched the verb that locale already used for the pre-existing "Browse all wallets".
- **zh vs zh-tw are genuinely regionally differentiated, not a character conversion** — ~30 lexical divergences in the 47 new keys (網路/网络, 取得/获取, 匯入/导入, 自訂/自定义, 金鑰/密钥, 方案/套餐, 浮動/可变, 封鎖你的存取/阻止你的访问), plus zh-tw restructuring 4 of 5 persona titles rather than translating word-for-word. Character-set sweep: 417/418 unique CJK chars, all divergences pure S↔T counterparts, zero leakage either way. zh-tw's recurring `智慧合約` regression (#18344, #18772) did NOT recur.
- **Review scale note:** 5 language-bloc agents (Latin-Romance/Germanic, Slavic+Turkic, Indic, East Asian, RTL+SEA/African) at ~5 locales each, not 3 role-agents per locale. For a single-file 47-key JSON payload this was the right calibration — 24x3 agents on ~9KB packets would have been waste. Deterministic sweeps (ICU parse, arg parity, isolate pairing, protected-token, numeral-system, identical-to-English) ran FIRST and were injected into every agent prompt as "already verified, do not re-report", which kept the reports free of placeholder noise.
- **One agent finding was downgraded on verification** (#55): ta shield/unshield, where the proposed transliteration fix would have contradicted 29 established occurrences in the ta tree. Worth restating as method — the agent's reasoning was sound and its conclusion still wrong, because it never checked the tree.

### 60. Positional anchor assignment desyncs when English gains an unanchored heading (CRITICAL — silent navigation break)

The pipeline asks the model to carry `{#anchor}` ids through translation (`prompt-builder.ts`: "Preserve heading anchor IDs exactly as in English"). Given a file where some headings have anchors and some do not, the model zips the *sequence* of anchors onto the *sequence* of headings and skips the gaps — so every anchor lands on the wrong heading and the tail loses its anchors entirely.

**Root cause is structural, not stochastic:** `extractSections()` in `incremental-translate.ts` indexes sections by `{#id}` and drops unanchored headings outright (`if (customId)`). Only h1–h4 require ids, so any `#####` heading is invisible to the section model.

**Signature:** heading count and level sequence match English exactly, but the anchor sequence is offset by *n*, where *n* is the number of unanchored headings before the first anchored one. Fires identically in all 24 locales, because it is a deterministic reasoning error on a fixed input shape — not per-locale noise.

**Why every existing sweep missed it:** the multiset of anchor values is unchanged, so href-parity passes; the anchors are non-empty, so the `{#}` check (pattern 23) passes; the file compiles, so MDX validation passes. Only heading↔anchor *correspondence* reveals it.

**Detect:** compare `(level, anchor)` pairs positionally against the English source. `verify-structure.ts` check `heading-anchor`.

**Fix:** reassign each translated heading the anchor of the English heading at the same index; strip anchors where English has none. Deterministic and language-independent — never ask a model to redo it.

**Observed:** PR #19115, all 24 locales × `developers/docs/nodes-and-clients/run-a-node/index.md`, 33 of 44 headings wrong per locale, breaking 4 in-page links and the sidebar TOC in every language. The redesign added exactly three unanchored `#####` headings, and the offset was exactly three.

### 61. Translatable JSX attributes revert to English when the surrounding block is retranslated (CRITICAL)

`<Card title="...">` came back in English in all 24 locales while the `description` on the same tag was translated correctly. `origin/dev` had the titles translated, so the retranslation *lost* shipped work.

**Signature:** within one JSX tag, one translatable attribute is translated and a sibling is not. A partially-translated `<Grid>` is the tell — in this case `Self-sovereignty` was translated in every locale while the two cards beside it were not, which proves the attribute is reachable and the miss is stochastic.

**Cause:** attributes are not extracted as discrete translation units. `prompt-builder.ts` tells the model "TRANSLATE the values of: title, description" and "Preserve all JSX/HTML components and their attributes exactly" in the same rule block, then nothing verifies coverage.

**Detect:** for each translatable attribute, compare the translated value against the English value positionally; flag matches. `verify-structure.ts` checks `attr-untranslated:*`. Note this check can legitimately fire (`Maintenance` is a French word), so it is warn-level, not error-level.

**Recovery without a new MT run:** if the English attribute value is unchanged from the previous release, `git show origin/dev:<path>` already holds the correct translation — restore it verbatim. In PR #19115 this recovered 120 of 192 strings; another 23 came from the same page's own translated `h2`. Always exhaust these before generating anything.

### 62. Whole heading-block translation miss (CRITICAL)

`ja/staking/pools` and `ja/staking/saas` shipped with **all 14 section headings** byte-identical to English while their body prose was fully translated. Locale-specific: the other 23 locales were clean at 0/14. `dev` had the saas headings in Japanese, so it was a regression; pools was already broken on `dev` and had never been caught.

**Detect:** count headings identical to English per file. A handful can be legitimate (`Hardware`); a majority means the block was never translated. `verify-structure.ts` check `headings-untranslated`.

### 63. Model wraps links and inline JSX in backticks (CRITICAL — kills every link on the page)

`hi/staking/saas/index.md` shipped 18 spans of the form `` `[text](/path)` `` and `` `<em style={{...}}>text</em>` ``. Inside a code span the markdown never becomes a link and the JSX renders as literal source, so every link on the page was dead. hi-only; the English control has zero backticked links.

**Detect:** grep translated markdown for `` `\[[^\]]*\]\([^)]*\)` `` and `` `<[a-zA-Z][^`]*>` ``, with the English source as control.

**Fix:** strip the wrapping backticks. Deterministic.

### 64. Bidi isolates wrapping pure-RTL text in frontmatter (HIGH — RTL rendering)

`ar` and `ur` `staking/dvt/index.md` wrapped whole Arabic/Urdu frontmatter values (`title`, `description`, all `summaryPoints`) in U+2066 LEFT-TO-RIGHT ISOLATE. The prompt correctly instructs the model to use U+2066/U+2069 for *Latin* fragments inside frontmatter (a `<span dir="ltr">` would break the YAML), and the model over-applied it to the entire value. An LRI forces LTR base direction over RTL text, so sentence-final punctuation renders on the wrong visual edge.

**Detect:** find U+2066…U+2069 pairs whose contents contain no Latin letters or digits.

**Fix:** strip the isolate pair, keep the text. Deterministic. Do **not** remove isolates that genuinely wrap Latin/numeric runs — those are correct.

### 65. Methodology: the pipeline validates translation quality but not structural fidelity

Patterns 60–64, plus 3 (duplicated wrapper closer), 22 (placeholder leak) and 23 (empty `{#}`), are all the same failure: **a mechanically-derivable invariant was delegated to the LLM and never checked afterward.** `output-validation.ts` checks refusals, truncation, frontmatter translation and code-fence placeholders — it does not check heading/anchor correspondence, JSX tag balance, component-name preservation, attribute coverage, internal-href parity, or whether the file compiles.

That is why "every run causes regressions no matter how small": each generation rolls the dice on hundreds of structural details per file, and a green run only means the dice landed well. Prompt tuning is whack-a-mole; the invariants have to be *asserted*.

`src/scripts/intl-pipeline/verify-structure.ts` is that assertion. Run against the pre-fix state of PR #19115 it reproduced every shipped defect class from the English source alone, in under a second, with no model involved. Two design rules keep it usable:

- **Split severity.** Structural invariants that can never legitimately differ (anchors, tag multisets, hrefs, code fences, placeholder residue, JSON key/ICU parity) are `error` and fail the gate. Coverage heuristics that *can* legitimately match English are `warn`. A gate that false-fails gets switched off — which is how a pipeline runs a year without one.
- **Run it before the commit step, not in review.** Everything it catches is cheaper to prevent than to triage across 24 locales.

### All 24 languages -- staking redesign (6 MD + 1 JSON each), Reviewed PR #19115 (intl/pending-staking-redesign)
- Feature-branch PR against `staking-redesign` (base PR #19030), 168 content files + 312 manifests. Fleet avg **7.8** -- the lowest recorded in this series, and the gap is almost entirely structural rather than linguistic.
- Scores: pl 8.8, tr 8.6, pt-br/ru 8.5, de/fr/vi 8.2, te 8.1, cs/uk/zh/zh-tw 8.0, ar 7.9, bn/id 7.8, ja 7.7, it/mr/ur 7.6, es 7.3, ko/ta 7.2, hi 7.0, **sw 5.6**.
- **The prose was good and the scaffolding failed.** Every locale had digit-exact numerals (32/2048/16 ETH, 115,200/day, 6.4-min epochs, the 400k-800k sweep table); slashing vs inactivity leak, custodial vs non-custodial, rebasing vs exchange-rate LSTs, and partial-withdrawal vs full-exit were kept distinct in all 24. What broke was patterns 60-64: 72 MDX build-breakers (pattern 3 recurrence), the fleet-wide anchor rotation, 192 reverted Card titles, 28 untranslated ja headings, 48 untranslated image alts, 18 backticked hi links, and ar/ur frontmatter isolates.
- **Image `alt` text is untranslated in all 24 locales** on both files that have one. The pipeline does not extract markdown image alt text at all -- this is a coverage gap, not a generation miss, and it is presumably tree-wide beyond this PR.
- **Recovery without new MT spend:** 143 of 192 Card titles came back from `origin/dev` (120) and from the same page's own translated `h2` (23); 6 ja headings from `dev`. Only 49 titles, 48 alts and 22 ja headings needed to be written. Establish this order -- prior release, then in-file equivalent, then glossary -- before spending on generation.
- **Genuine per-locale criticals worth remembering:** sw rendered software `client` as `mteja` (animate = customer) at ~85 sites while ETHGlossary itself mandates `mteja wa mwafaka` for *consensus client*, so 27 of the hits were correct and a blind sweep would have broken them. te propagated a `స్టాకింగ్` ("stacking") misspelling out of a faulty ETHGlossary compound row into a page title and nav label. ta collapsed "custodial"/"has custody of" into `பாதுகாப்பு` ("safekeeping"), turning the centralized-exchange **risk** column into a safety claim. zh-tw called Rocket Pool a `礦池` (mining pool) -- a PoW/PoS inversion. Four locales misparsed "majority client" as "many clients", inverting a client-diversity risk bullet.
- **JWT-token polysemy is a new glossary gap:** ta/zh/zh-tw all rendered the `jwtsecret` auth token with the crypto-`token` glossary entry (`வில்லை`/`代币`/`代幣`). ETHGlossary has no auth-token sense, so the correct forms (`டோக்கன்`/`令牌`/`權杖`) had to be supplied per locale. Same shape for `slot` in zh, which had no entry and got absorbed into `epoch` (`时段`).
- **Recurring glossary-side defects (fix upstream, not per-file):** lowercase Latin parentheticals `(dvt)`/`(geth)`/`(lst)`/`(l2)` in hi/id/bn/tr/ur/mr (pattern 53 again); capitalized common nouns leaking mid-sentence in id (`Likuiditas`, `Epok`), ru (`Адрес`) and vi (`Địa chỉ`, `Giao thức`); the te `స్టాకింగ్` typo; ur `لامركزی` carrying Arabic kaf U+0643 instead of keheh U+06A9. Missing entries that caused real errors: `cold storage` (it invented "celle frigorifere" = refrigerated rooms), `externally owned account (EOA)`, `delegated staking`, `auth token`, `slot` (zh).
- **Pre-existing defects surfaced but out of scope:** `mr/smart-contracts/index.md` carries 3 leaked `<HTML-PLACEHOLDER-COMPONENT-00000N />` tokens **on `dev`** -- reader-visible junk live on the site, and a new signature (sequential ids, not content hashes) versus pattern 22. `fr/developers/docs/accounts/index.md` has the same EOA custody inversion (`compte détenu par un tiers`) that this PR introduced in `withdrawals`.
- **Review scale:** 24 review agents (one per locale, 7 files each) then 24 fix agents. Deterministic sweeps ran first and were injected as "already verified, do not re-report" -- but note that the anchor rotation was found by the *agents*, not the sweeps, because no sweep existed for it. Every fleet-wide finding was then re-verified deterministically before being acted on; two agent claims (a stale MDX read, and "anchor stripping looks unintended") were false and would have wasted a fix cycle if taken at face value.

### 66. Unquoted YAML scalar containing ": " becomes a mapping (CRITICAL — build-breaker that compiles clean)

Recurrence of the YAML colon defect first logged in PR #18868, in a new field. English wrote `Delegation spans a spectrum, from services where...` with a comma; ru and uk both translated the comma as a colon:

```yaml
summaryPoints:
  - Делегування охоплює широкий спектр: від сервісів, де ви зберігаєте...
```

YAML reads `key: value` inside an unquoted scalar as a **mapping**, so `summaryPoints[2]` becomes an object instead of a string. Next.js then fails prerendering with `Objects are not valid as a React child (found: object with keys {Делегування охоплює широкий спектр})`.

**Why compiling is not enough.** The MDX parses fine and `@mdx-js/mdx` reports zero failures — the defect is in the frontmatter, and it only surfaces when React renders the value. Any check that stops at "does it compile" will pass this file. PR #19115's first fix round did exactly that and the Netlify build failed on `/uk/staking/saas` afterwards.

**Detect:** parse frontmatter with the same parser the site uses (`gray-matter`) and compare the *shape* of every field against English — string vs array vs object, and element-wise for arrays. `verify-structure.ts` check `frontmatter-shape`, error severity.

**Fix:** quote the scalar (`- "text: more text"`). Preserves the translator's punctuation; changing the colon to a comma also works but overrides a legitimate stylistic choice. Neither value here contained a `"`, so plain double-quoting was safe.

**Prompt-side prevention:** the format rules already warn against `<span dir="ltr">` inside frontmatter because the inner quote breaks YAML. The same rule should say that any frontmatter value containing `: ` must be quoted. Languages that punctuate with a colon where English uses a comma will keep hitting this otherwise.

### 67. Bracket fill-in blanks are user-facing prose, and 9 of 24 locales left them in English (HIGH -- coverage gap)

`page-open-source.json` has six `page-open-source-ai-prompt-*-text` keys: copy-paste prompt templates whose lead-in tells the reader to fill in the blanks. The blanks are written as `[app]`, `[my device]`, `[my system]`, `[this]`, `[this error]`, `[App]`.

Fully English: **bn cs hi ja mr sw ta te vi**. Localized: the other 15.

**Watch the false positive.** A first pass counted 11 locales by flagging any bracket token byte-identical to English. **de** `[App]` and **it** `[app]` are the correct native words in German and Italian, and both locales had localized every other blank. Byte-identity with English is not evidence of an untranslated string whenever the English word is also the target-language word -- check the locale's other blanks before counting it.

**Why nothing caught it.** These are not ICU placeholders. `verify-structure.ts`'s `json-placeholder` check tracks `{name}` and `<tag>`; `[...]` is free text, so both the pipeline and the gate treat it as translatable prose that happens not to have been translated. And because a `[...]` token *looks* like a placeholder, the model plausibly protected it on purpose.

**Detect:** compare the multiset of `\[[^\]]+\]` tokens in each locale value against English. Equality across a whole file is the signal -- a locale that translated the surrounding sentence but kept every bracket token verbatim did not make 6 independent decisions. Add as a `bracket-placeholder-parity` **warn** check (warn, not error: `[app]` is a legitimate rendering in some locales).

**Resolved in PR #19034.** All 9 locales were translated, taking each locale's own vocabulary from its tree rather than inventing it: the site's `Apps` nav word for `[app]`, and the "my device" form each locale had *already written* in its own `policy-text` string in the same file. Frequency counting alone would have picked the wrong word for "error" in 4 of 6 locales -- `ভুল`/`चूक`/`తప్పు`/`kosa` outrank the technical term in raw counts but mean "mistake", and substring matching inflates them; the computing sense (`ত্রুটি`/`त्रुटि`/`त्रुटी`/`hitilafu`/`பிழை`/`ఎర్రర్`) is the right pick. Two edits needed grammar beyond substitution: **hi** required the verb to change (`मिला` -> `मिली`, because `त्रुटि` is feminine), and **cs** required absorbing the noun that sat *outside* the bracket (`k aplikaci [app]` -> `k [aplikaci]`) so the case marking landed inside the slot.

**Prevention:** stop overloading square brackets. Either use real ICU placeholders so the invariant is machine-checkable, or write the blanks as underscored prose so nothing looks protected.

### 68. Character-level generation corruption reappears, and it is invisible to every structural check (CRITICAL)

Three locales shipped junk at the character level in the same PR:

| Locale | Key/line | Shipped | Effect |
|---|---|---|---|
| bn | `page-open-source-local-ai-description-2` | `কোথাও কিছু পাঠানো হয়বিধা নেই` | junk syllable `বিধা` destroys the negation of "Nothing sent anywhere" |
| ru | `page-open-source-movement-description` | `побеждами с ними` | non-word; visible gibberish |
| zh | `community/research/index.md` L54 | `这里的研分为两条主线` | `研` alone is not a word ("Research here divides...") |

All three parse, compile, keep every tag balanced, and pass all 20 `verify-structure` invariants. bn's is the third recurrence of that locale's junk-syllable family (see #19015).

**There is no cheap deterministic detector for this.** Attempts that do NOT work: intra-word script-mixing (fires on `<strong>` glued to text -- 100% false positives on this PR), and length-ratio-vs-English truncation (CJK is naturally ~40% of English character length, so every zh/zh-tw string looks truncated). Both were run on this PR and discarded. Per-language spell/dictionary checking is the only real answer; until then this class is found by reading, which is an argument for keeping a native-language agent per locale rather than trusting the gate.

### 69. Semantically translating an org's proper name deletes it (HIGH -- brand, fleet split)

`Robust Incentives Group` (an EF team with its own site, rig.ethereum.org) appears at 5 sites in `community/research/index.md`. The fleet split four ways:

- Kept English bare: **de it pl**
- Translated **with** an English gloss in parens: **cs fr id ko pt-br ru tr uk vi zh zh-tw** -- acceptable, the name stays searchable
- Transliterated: **bn ja mr te ur** -- policy-correct for non-Latin scripts (#1)
- **Semantically translated with no English retained: ar es hi sw ta** -- defect. `Grupo de incentivos robustos` / `मजबूत प्रोत्साहन समूह` / `Kikundi cha Motisha Imara` cannot be searched for, and a reader cannot connect the label to the org.

The rule that resolves all four: **an org's proper name must remain recoverable.** Keep it, transliterate it, or gloss it -- never replace it with a description of what the words mean. ur additionally shows the failure mode of transliterating badly (`روبسٹ انسیٹوز گروپ` drops the ن of *-cen-*), which is why a gloss is the safest default.

### 70. Check whether a wrong form is DOMINANT before fixing its PR-introduced instances (REVIEW HYGIENE -- the inverse of #55)

The ur agent correctly identified 7 PR-added instances of `لامركزی` carrying Arabic kaf U+0643 where Urdu orthography wants keheh U+06A9, and proposed fixing them, citing PR #18942's precedent.

Verified codepoint counts across the ur tree: **646 kaf vs 186 keheh.** The defective form is dominant 3.5:1 -- a long-standing systematic defect, not a convention. Patching 8 sites moves it to 638/194: it fixes nothing a reader experiences and it *increases* intra-tree inconsistency, which then makes the next reviewer's precedent check ambiguous.

**Rule.** #55 says check the tree before "fixing" a term. This is its inverse: when the tree says the wrong form is the majority, the fix is global or it is nothing. Normalize the upstream ETHGlossary entry, then run one tree-wide sweep, in its own commit. Do not spend a PR's fix budget moving a ratio by 1%.

### 71. ETHGlossary term data can be non-NFC, and one entry denormalizes every file that uses it (MEDIUM -- glossary data)

`ar/community/research/index.md` was NFC-normalized on `origin/dev` and is **not** after this PR. Length delta is 0, so nothing was added or lost -- it is a canonical-ordering change: `مُدَقِّق` ("validator") carries SHADDA U+0651 *before* KASRA U+0650, where canonical order (ccc 32 before 33) puts kasra first.

Source: ETHGlossary's own ar `validator` entry, 1 of 165 ar translations, and the only non-NFC one. It occurs 8x in this PR's ar file. It renders identically, so no reviewer sees it; it breaks byte-level search, diffing and dedup.

**Detect:** `text == unicodedata.normalize("NFC", text)` per file, plus the same assertion on glossary responses. A **warn**-level `nfc` check, with one caveat that stops it false-failing: bn legitimately uses precomposed U+09DF (BENGALI LETTER YYA), which is in the Unicode composition-exclusion table, so NFC *decomposes* it. bn files are therefore permanently "non-NFC" and that is correct. Compare against the pre-PR file, not against an absolute NFC ideal.

### 72. English-source defects that split the fleet on one page (ENGLISH SOURCE)

Fix these in `public/content/community/research/index.md` and `src/intl/en/page-open-source.json` rather than in 24 locales:

| English | Problem | Fleet damage |
|---|---|---|
| "designing **against** standards that already exist" (L269) | jargon for "designing *to*"; the bare preposition reads adversarially | hard inversion in **hi** and **te**, ambiguous in **ja**. Reword: "designing to standards that already exist" |
| "report progress **against** it" (L17) | same | inverted in hi and te |
| "**accounting** rigorously for the security of the proof systems" (L229) | reads as bookkeeping | wrong sense in **hi ar pt-br ja**. Reword: "rigorously assessing" |
| "witness gas **schedule**" (L94) | a gas *cost table*, not a timetable | timetable sense in **it ru es id** |
| "**soundness**" (L229/241/363) | no ETHGlossary entry | "reliability"/"validity" in **de id pl ta vi** |
| "test **harness**" (L349/L358) | no glossary entry; the physical sense dominates in most languages | **tr** hardware, **ta** saddle, **es**/**fr** horse-harness, **sw** apparatus |
| "Publishing code **is speech**" | terse US First-Amendment idiom | 14 locales rendered the *right* ("is freedom of speech") rather than the *act*. Majority behaviour -- reword the English, do not fix 14 locales |
| "have no **recourse**" | redress sense | "no way out" in **ru id pl uk** |
| "safeguard against **capture**" | corporate/regulatory capture | flattened to "monopoly" in **ko ja mr it** |
| "Four **families**" | taxonomic sense | household sense in **bn mr ur** |
| "The most polished first install of the three" | modifier stacking | word-order garble in **es pt-br tr** |

Glossary entries to file: `soundness`, `test harness`, `custodial`/`custody`, `recourse`, `capture` (the takeover sense), `locally`, `derivatives`.

### 73. Methodology -- central sweeps and per-locale agents catch disjoint defect sets

This review ran 24 locale agents (one each, 5-6 files) *after* a deterministic `verify-structure` pass that came back **0 errors / 6 warnings** on all 123 files. That result was injected into every agent prompt as "already verified, do not re-report", which moved the entire fleet's effort onto terminology and semantics. No agent wasted a cycle on MDX, anchors, hrefs, tags or key parity.

The 13 central sweeps run alongside the agents earned their keep in both directions:

- **Sweeps found what agents missed.** fr shipped `harnais de test` and its own agent did not flag it; a cross-locale sweep of one sentence surfaced it immediately. The bracket-blank gap (#67) and the org-name split (#69) are only visible as fleet counts.
- **Sweeps proved isolated criticals really were isolated.** The cs untranslated string, the ar compiler-scope error, the de finality regression and the sw won/lost inversion were each swept across all 24 locales and each was the only instance. That converts "one agent's claim" into a bounded, safely auto-fixable finding.
- **Sweeps overruled an agent.** #70 (ur kaf) -- the finding was right and the proposed fix was wrong.
- **Two sweeps were themselves invalid** and were discarded rather than reported: intra-word script mixing and length-ratio truncation (see #68). Design the sweep against a known-true instance first; if it does not fire cleanly on that, it is not ready to run on 24 locales.

Fleet avg **8.67**, median 8.80, range it 9.5 to ta 7.6. Zero criticals in **it fr ja mr uk zh-tw**. The prose quality was high across the board; nearly every critical was a single wrong word with a tree-backed correct form already available, which is why 47 of them were mechanically fixable in one verified pass.

### 74. `Devcon` is missing from ETHGlossary, and the tree's Latin-everywhere habit was the defect -- not the one locale that transliterated (HIGH -- glossary gap, resolved in PR #19142)

`Devcon` is not in ETHGlossary (532 ko terms scanned via `/filter`; only `claim` matched) and is not in `PROTECTED_BRAND_NAMES` in `intl-sanitizer.ts`. Term role is `brand-or-project`, whose policy default is `transliterate` per group rules -- it is not a developer tool, so the "Latin allowed for technical brands in UI tags" carve-out does not apply. On arrival the fleet split 12-1: twelve non-Latin locales kept Latin, ko alone shipped `데브콘`.

**The review error this pattern exists to prevent:** the reviewer flagged ko as the outlier and "fixed" it to Latin, reasoning from (a) `src/intl/*/common.json` carrying `"devcon": "Devcon"` in 24/24 locales and (b) the CJK-phonetic UI-tag rule. Both inputs were real; the conclusion was backwards. `common.json` unanimity is 24 copies of one untested habit, not authority. And an annual conference name is ordinary prose, not a dev tool. Reverted; ko became the reference and eight locales were brought in line with it.

**Resolved forms (PR #19142):**

| Locale | Form | Evidence class |
|---|---|---|
| hi, mr | `डेवकॉन` | devcon.org's own hi/mr sites -- independent of this pipeline |
| ko | `데브콘` | pre-existing tree precedent (`데브콘` x10 in ko content) |
| ja | Latin `Devcon` | independent JP crypto press (fisco, neweconomy, hedge.guide, pocketcampus, Yahoo) -- all Latin, zero katakana |
| ar | `ديفكون` | LOW confidence, tie unbroken -- see #76 |
| bn, ta, te, ur | `ডেভকন`, `டெவ்கான்`, `డెవ్కాన్`, `ڈیوکان` | derived (Gemini 3.1 Pro), no independent precedent found |
| ru, uk | Latin | 6.2 Cyrillic default; ru additionally blocked on case/apposition, uk has no candidate form |
| zh, zh-tw | Latin | 6.5 `keep_latin` default -- do NOT auto-generate phonetic Hanzi |
| `logo-alt` (all 24) | Latin | the formal title lockup and image alt text stay Latin in every locale, per devcon.org |

**Rules:**

1. A unanimous form in `src/intl/*/common.json` is evidence of consistency, not correctness. Never cite it to overrule the ETHGlossary fallback.
2. Reserve "Latin allowed in UI tags" for developer tooling. Event, org and program names are prose.
3. Separate the title lockup and asset `alt` text from running text. They take Latin even where the name transliterates.

### 75. ETHGlossary `claim` is scoped to on-chain claiming and reads bureaucratic in marketing copy (INFORMATIONAL -- glossary scope)

The `claim` entry defines itself as "the act of collecting tokens from an airdrop, reward, or vesting contract" and its per-language terms carry that legal-instrument weight: ru `востребование`, pl `roszczenie`, cs `nárok`, uk `затребування`, fr `réclamation`, ur `دعویٰ`, ja `請求`, ko `청구`. On "Claim your 10% discount" -- marketing, not a vesting contract -- 22 of 24 locales followed the glossary and 2 did not (ru `Получите`, pl `Odbierz`, both the more natural discount verb).

`claim` has `script_rule: null` / `term_role: null`, so per the severity matrix a deviation is **High, not critical, and not auto-fixable** -- "no, flag for review". Do not auto-fix these toward the glossary: `востребуйте скидку` and a `roszczenie`-based Polish imperative are worse copy than what shipped. The fix belongs upstream (a `contexts.ui`/marketing sense on the entry, or a separate `redeem` entry), not in the locale files.

**Reviewer rule:** when a glossary hit is a generic English verb rather than an Ethereum term, check the entry's own `definition` before calling a deviation. An out-of-domain glossary hit is a glossary-scope finding, not a locale defect.

### 76. `blog.ethereum.org` is not independent evidence -- it is this pipeline's own output (METHODOLOGY)

While resolving #74 the reviewer cited `blog.ethereum.org/{ar,ja,ko,hi,ru}` as authoritative for the `Devcon` transliteration. It is not. The EF blog is translated by **this same LLM pipeline against this same ETHGlossary**, so on any term the glossary is missing it inherits the identical gap. Citing it to settle a glossary gap is circular: it reports what the pipeline already guessed, in a more confident-looking venue.

This cost real accuracy. The `ar` choice between `ديفكون` (ف) and `ديڤكون` (ڤ) -- both legal under 6.3 -- was called for ف on the blog's usage, when in truth the tie was never broken. The `hi` case is the tell: the blog ships `देवकॉन` (dental द) while devcon.org ships `डेवकॉन` (retroflex ड). Two EF-adjacent sources, two different answers, because only one of them involved a human deciding.

**Evidence hierarchy for a term the glossary does not cover:**

1. **The brand owner's own localized site** (devcon.org/hi, devcon.org/mr) -- a human made that call.
2. **Independent target-language press and community usage** -- what the ja resolution actually rests on.
3. **Pre-existing tree precedent** in this repo, if a human wrote it.
4. **A fresh LLM-derived transliteration**, labeled as derived, pending native review.
5. **Never:** other output of this same pipeline (blog.ethereum.org, sibling locale files from the same run) dressed up as corroboration.

Also from the same episode: an LLM's "established form, confidence High" claim is checkable and is sometimes false. Gemini 3.1 Pro asserted that Japanese crypto press "consistently use デブコン, e.g. CoinPost"; every outlet found writes Latin 「Devcon」. Its supporting reasoning was internally broken too -- it cited デベロッパー as evidence for ブ, but that word uses ベ. **Verify "established" claims with one search before shipping the form.** Its bn "established" claim failed the same check; the form was kept on phonetic merit and relabeled derived.

### 77. A ticket-tier proper noun absent from the glossary splits the fleet four ways (PATTERN -- glossary gap)

`General Admission` is a named Devcon ticket tier, not a generic phrase, and it is in neither ETHGlossary (`/filter` against the banner source still matches only `claim`) nor `PROTECTED_BRAND_NAMES`. With nothing to anchor it, PR #19228 produced four different treatments of one string:

| Treatment | Locales |
| --- | --- |
| Kept Latin `General Admission` | bn, id, pl, vi |
| Transliterated | hi `जनरल एडमिशन`, mr `जनरल ॲडमिशन`, te `జనరల్ అడ్మిషన్`, ur `جنرل ایڈمیشن` |
| Translated as the tier | cs, de, es, fr, it, ja, ko, pt-br, sw, ta, tr, uk, zh-tw, ar |
| Translated as a generic ticket class | ru `стандартный входной билет` (standard entry ticket), zh `普通门票` (ordinary ticket) |

This is #74's shape exactly -- an event-adjacent proper noun with no entry, re-decided every run -- so the durable fix is the same: an ETHGlossary entry, requested in normalization-queue section 10. Do NOT hand-normalize the 24 locale files toward one treatment. Unlike #74's `Devcon`, there is no reference locale here: the right treatment depends on what a ticket buyer will actually see at checkout, which is a devcon.org question, not a linguistic one.

**Reviewer rule:** the tier name and the code are two different risks. The code (`ETHORG10`) must survive byte-identical because the user types it -- that is checkable and was 24/24 clean. The tier name only has to be recognizable at the checkout page, so treat its variance as a warning pending the glossary entry, never as a critical.

**What raises the stakes here:** the campaign URL no longer carries `voucher=ETHORG10` (dropped in PR #19227 so the link can be locale-routed to devcon.org/{en,hi,mr}/tickets). The code is now transcribed by hand, which makes any mutation of it -- including invisible characters adjacent to it -- user-visible failure rather than cosmetic drift. See #78.

### 78. Bidi isolates and agglutinative suffixes touching a user-typed code (INFORMATIONAL -- RTL/script correctness, copy-paste caveat)

In ar and ur the sanitizer wraps the Latin run as `⁦ETHORG10⁩` (LRI/PDI), which is correct -- it is what keeps the code from reordering against surrounding RTL text, and isolates were balanced 4/4 in both files. In ja, ko and te the case particle or suffix attaches with no separator (`ETHORG10を`, `ETHORG10을`, `ETHORG10ని`), which is likewise correct typography for those scripts.

Both are right for rendering and both mean a reader who *selects* the code gets more than the code: invisible U+2066/U+2069 in ar/ur, a trailing particle in ja/ko/te. Reading and retyping is unaffected, which is the normal path for a voucher code.

**Reviewer rule:** do not "fix" either one -- stripping the isolates breaks RTL ordering and detaching the particle breaks the grammar. Flag it as a product question instead (is the code presented anywhere copy-clickable?) and leave the locale files alone.

### 79. Translated program output inside a code fence, and why nothing catches it (PATTERN -- pipeline blind spot)

PR #19326 shipped the `clef newaccount` terminal transcript in `developers/docs/accounts/index.md` translated into **17 of 24 locales** (clean: de, hi, id, it, ja, tr, uk). Three variants appeared: the full block (ar, bn, fr, ko, mr, sw, ta, te, ur, vi, zh, zh-tw), the full block plus the `<path>`/`<password>` argument placeholders (cs, pl, pt-br), and the placeholders alone (es, ru). This is a recurrence -- the same defect was fixed fleet-wide once already in commit `0ded5412`.

It recurs because **the two translation paths protect code fences differently, and only one of them uses a mechanism.**

- The **full-file** path (`gemini.ts:172`) calls `extractCodeBlocks`, which replaces every fence with an `<!-- CODE_BLOCK_N -->` placeholder before the model sees the file, then `restoreCodeBlocks` (`:210`) puts the original bytes back. `output-validation.ts` additionally asserts the placeholders survived and that the model did not hallucinate new fences. Code cannot be translated on this path.
- The **incremental** path (`incremental-translate.ts:305`, `extractSections`) slices the file on headings and takes each section `body` as raw lines. Fences ride along as plain text. There is no placeholder and no post-hoc comparison; the only protection is a prompt line (`prompt-builder.ts:114`, "never translate the functional code inside it").

Verified against the real file. For `developers/docs/accounts/index.md`, `extractCodeBlocks` yields one block (`language: ""`) and the resulting prose does **not** contain `Your new key was generated`; `extractSections` yields 15 sections, of which `account-creation` carries the whole fence, program output included, with no placeholder. A prompt-only guarantee holds exactly as often as the model obeys it: 7 of 24 times in this run.

Two nearby mechanisms are *not* the cause, and were ruled out rather than assumed:

- `extractComments` skips untagged blocks outright (`if (!block.language || !block.content.trim()) continue`), and this fence has no language tag, so the comment-translation path never touched it. (Note the latent trap for tagged blocks: `getCommentSyntax` falls through to `return "js"` for any unrecognized tag, so an unfamiliar language is scanned for `//` and `/* */`.)
- `intl-sanitizer.ts` splits fences out at ten call sites so its prose rules cannot corrupt code. That is correct and deliberate; it means the sanitizer is not where this should be caught.

**The check that would close it:** a `code-fence-content` rule in `verify-structure` asserting that, for each fence pair, every **non-comment** line inside the translated fence is byte-identical to its English counterpart. Comment lines are exempt by policy -- ETHGlossary's `llms.txt` says so directly: "Fenced code blocks and inline code (single backticks) are non-translatable in full... Code comments are the exception." That single invariant catches the defect on both paths, needs no language knowledge, and would have caught all 17 locales here plus every prior recurrence. Two caveats for whoever builds it: comment detection must key off the fence info string rather than guessing, and a legitimately changed English fence must surface as a re-translate signal rather than a hard gate, or a routine English code edit blocks the whole run.

**Reviewer rule until it exists:** check the fence bodies of every changed markdown file explicitly -- do not assume the sanitizer looked. The fix is a wholesale replacement of the fence body from the English source, which preserves column-alignment space runs and hex addresses byte-for-byte; do not hand-edit line by line.

### 80. Glossary expansion substituted for an acronym the English source leaves bare (PATTERN -- context selection)

PR #19326 expanded bare `NFT` / `DeFi` / `DAO` / `DEX` into their full localized phrases across **22 of 24 locales and 155 `page-apps.json` keys** (clean: de, ja), pushing 34 SEO meta strings past cap -- worst cases pt-br `category-dao-meta-title` 29 -> 81 chars and it `meta-description` 151 -> 241. It also hit short UI chip labels, turning vi's 4-character `DeFi` category name into a 30-character phrase that renders beside one-word siblings as a breadcrumb, hero title and card title.

This is not translator error and not a sanitizer bug -- it is **context selection**. ETHGlossary already carries the right answer: each term is translated once per context (`prose`, `heading`, `tag`, `ui`), and the `ui`/`tag` contexts hold the bare acronym for nearly every language. The `decentralized-finance-defi` entry goes further and marks `DeFi` an alias with `status: preferred`, note "Acronym preferred in all contexts". The pipeline fed the prose/full form into UI and meta strings.

Short-form availability is not universal, so the rule has to be conditional:

| Acronym | Locales with NO bare short form in `ui`/`tag` |
| --- | --- |
| DAO | ar, hi, mr |
| DEX | ar, hi, mr, ur, zh-tw |
| DeFi | ko |
| NFT | none |

**Pipeline rule:** when the English string uses a bare acronym, select the term's `ui` (or `tag`) context, not `prose`. Where that context is itself the expanded phrase, leave it expanded -- the gap belongs in the glossary (normalization queue section 12a), not in the locale file.

**Reviewer rule:** severity depends on the slot. In a `-name` chip label or a `meta-title`/`meta-description` it is critical (layout and SERP truncation). In body prose it is a warning. Watch for the inverse too: `page-apps-category-dao-description`'s English spells the phrase out with no acronym attached, so a locale appending `(DAO)` there is over-expansion of a *correct* translation -- strip the parenthetical, keep the phrase.

**Collapsing it safely:** restore the acronym-bearing token exactly as the locale wrote it pre-PR, not a bare ASCII acronym. Agglutinative locales carry a suffix (`NFTகள்`) and RTL locales wrap the run in bidi isolates (`U+2066 NFT U+2069`). A naive collapse in ar orphaned the closing isolate in three keys; reverting those keys wholesale to their pre-PR values was the correct repair.

### 81. Renamed JSON key ships the English value in every locale (CRITICAL -- pipeline gap)

PR #19357: #19266 renamed `page-find-wallet-privacy{,-desc}` to `page-find-wallet-private-transactions{,-desc}` with identical English text. The title key came back translated, but `-desc` shipped as the English string in all 24 locales. verify-structure cannot see it (keys and placeholders match) and the candidate glossary pass cannot either (no glossary term). Detection: for every key added in the PR, flag a locale value byte-identical to English when English is prose. Repair: when the English value is unchanged across a rename, restore the locale's old-key value from `dev` -- no retranslation needed.

Recurred in PR #19556: `page-founders-support-tag-{accelerator,events,mentorship}` -> `page-founders-tag-*` (English `Accelerator` / `Events` / `Mentorship` unchanged) shipped English in all 24 locales; 10 of 24 review agents missed it because short single-word values look like loanwords. Restored from `dev` (70 values). Second occurrence, so this needs a pipeline fix: carry the old-key value forward when a removed and an added key share byte-identical English.

### 82. "Both" dropped from a two-fact privacy claim (PATTERN -- semantic, fleet-wide)

PR #19357 `page-privacy-online.json` `vpn-tor-description-1`, `vpn-relay-description`, `app-tor-browser-description`: "no single relay knows *both* who you are and where you go" became "no relay knows who you are or where you go" in at least bn, ta, te, es, pt-br. The rewrite overstates Tor/Private Relay (each hop knows one fact). Same file also produced "very few [people] earn a recommendation" for VPNs (hi, mr, te) and "place you by location" read as "put you somewhere" (hi, mr). Treat as a warning unless the claim inverts; fix by adding the language's "both / at the same time" particle.

### 83. "Free software" rendered as gratis (PATTERN -- semantic)

PR #19357 `app-f-droid-description`: F-Droid's "free software" became the price sense in pl `darmowego`, tr `ücretsiz`, ru `бесплатного`, uk `безкоштовного`, ar `المجانية`. The libre forms are `wolnego`, `özgür`, `свободного`, `вільного`, `الحرة`. Same confusion class as the #19034 tr `ücretsiz kişi` fix. Warning.

### 84. Pre-pass glossary matching is dominated by unchanged lines (INFORMATIONAL -- review method)

A naive "English has term X, locale lacks form Y" scan over PR files produced ~3.7k candidate rows for PR #19357; well over 80% sat on lines the PR never touched (the ~70 `videos/*` files only gained a `topic:` tag and an EOF newline). Real pre-existing deviations surfaced this way (ru `Бинанс Академи`, uk `Майкрософт Сек'юріті`, mr `वेब3`, te `లిడో`, mr `डेंकुन`, ur `ڈینکون`) are out of scope for the PR but worth a cleanup pass. Restrict candidate rows to added lines before handing them to review agents.

### 85. Placeholder-count gate discards valid ICU plurals (CRITICAL -- pipeline bug)

PR #19474: `verify-structure.ts` `icu()` compares sorted placeholder *occurrence* lists, not the set of names. English `{years, plural, one {{count} year} other {{count} years}}` has `{count}` twice; a correct cs (one/few/other), pl/ru/uk (one/few/many/other) or ar (six forms) plural repeats it 3-6 times and fails `json-placeholder`. `page-organizations-enterprise.json` was translated, then discarded and quarantined for ar/cs/pl/ru/uk (expires 2026-10-28), so those locales fall back to English. Committed files with the same shape (`page-developers-tools-modal-more`, `page-find-wallet-meta-description-fallback`) only passed because they predate the gate. Reviewer rule: a locale missing a namespace that every other locale has is almost always this gate -- check `.manifests/quarantine.json` before calling it a translation gap. Fix: compare unique names (and balanced tags), then release the quarantine entries and re-dispatch.

### 86. Acronym expansion in stat captions and column headers (PATTERN -- #80 in a new slot)

PR #19474: the new /organizations pages render short stat-tile captions (`-stat-*`) and comparison-table headers (`-compare-col-*`, `-approach-col-*`). MT expanded every bare acronym there: en `DeFi TVL` -> it `Valore totale bloccato (TVL) della finanza decentralizzata (DeFi)`; en `L1 alternatives` -> es `Alternativas de capa 1 (l1)`. 184 strings across 23 locales (de clean); also an added `(l2)` in `l2s-meta-title` where English has no acronym. ETHGlossary `ui` context could only collapse ~54 (TVL/DeFi); for L1/L2 and some DEX the `ui` form is itself the expanded lowercase phrase (es `Capa 2 (l2)`, pl `Warstwa 2`), so a glossary-driven patch is insufficient (normalization queue 13). Fixed by per-language agents: bare uppercase acronym mirroring English, locale case endings (tr `L1'deki`, te `L2లపై`, bn `L2-গুলো`), ar/ur bidi isolates, gender agreement in Romance/Slavic. Prose expansion left as warning.

### 87. Semantic traps recurring in the /organizations content (PATTERN -- semantic)

PR #19474: "database corruption" -> moral corruption/bribery (bn `দুর্নীতি`, te `అవినీతి`, hi `भ्रष्टाचार`); "tokenized treasuries" (government bills) -> treasury department/vault (de `Schatzkammern` fixed; es/pt-br/fr/id/vi/tr/ar/ur/te left as warnings); relational "settle against liquidity" -> "in opposition to" (te, hi -- known trap); "scalable" -> "measurable" (mr `मोजण्यायोग्य`); refund agency inverted (ta: staff *receive* refunds); "reused address" -> "used once" (te); "for 120 days after a sale" -> "after 120 days" (hi). "Ethereum for enterprises" and "Ethereum for business" collapse to one title in tr, sw, de -- two pathway cards with identical headings.

### 88. Metavariable placeholders translated inside inline code (CRITICAL -- code)

PR #19480: the wagmi tutorial's pseudo-syntax spans `{<expression>}`, `{<condition> && <value>}` and `<variable>?.<field>` were translated in cs, pl, tr and fr (`{<výraz>}`, `<zmienna>?.<pole>`, `<değişken>?.<alan>`, `<valeur>`), though dev had them in English and the other 20 locales kept them. A retranslation pass of a line can reach code spans that earlier runs left alone. Restore English; the surrounding prose explains the placeholders.

### 89. Underscore emphasis between CJK characters renders literally (WARNING -- rendering)

PR #19480: zh retranslation turned `它**必须**在` / `我们**未**连接` into `它_必须_在` / `我们_未_连接`. remark-gfm with no CJK plugin cannot open `_` emphasis flanked by CJK characters, so readers see the underscores. `**` works in that position; `<em>` always works. Revert to the dev form when the run regressed it; pre-existing cases in ja/zh-tw are warnings.

### 90. Gate quarantines that never clear (INFORMATIONAL -- pipeline)

PR #19480 `.manifests/quarantine.json`: (a) `developers/docs/networks/index.md` gated in all 24 locales because English h5 headings (`##### Resources`, `##### Faucets`) carry no ID and the model emits an empty `{#}` -- it will re-quarantine every run until English h5s get IDs or the sanitizer strips empty `{#}`. (b) ar `page-organizations-enterprise.json` gated by `json-plural-branch` because the Arabic `two` (dual) branch omits `{count}` -- idiomatic Arabic, gate false positive (follow-up to #85).

### 91. Quarantine release = full re-translation that regresses dev-correct text (PATTERN -- review scope)

PR #19486: the #90 networks quarantine cleared, so all 24 locales re-translated `developers/docs/networks/index.md` even though English only gained 4 links. Most findings were regressions of wording that was already right on dev: sw translated the brand `Chain Platform` (`Jukwaa la Chain`), te/ur transliterated it and ur did the same to `Google Cloud`; hi/mr swapped glossary `staker`/`peer` for descriptive phrases (mr `सहकाऱ्यांमधील` = "among coworkers"); mr "deprecated" -> `नाकारलेले` ("rejected", 8x); cs/ja `EVM-based Chains` label and ja `Optimistic Sepolia` heading reverted to English; ta "exchanges" -> `பரிமாற்றங்களும்` (acts of exchange); de `Layer 2-Testnetze` lost compound hyphenation; ur `EF بلاگ` -> `EF Blog`; bn/te gained RTL isolates (U+2066/2068/2069) around `ETH` on an LTR page. ar `page-organizations-enterprise.json` (released from the same quarantine) re-expanded `DeFi TVL`/`Private DLT` exactly as #86. **Reviewer rule:** for a quarantine-release file, diff every `+` line against `origin/dev` and treat "dev was right, run changed it" as the default suspicion; brand names absent from ETHGlossary (Chain Platform) have no guard and drift per locale.

PR #19556: the same regression happened without any quarantine release. `smart-contracts/security` and `app-plasma` were fully retranslated, which reverted earlier review fixes: hi `अनुबंध` -> `कॉन्ट्रैक्ट` (141 sites, previously fixed in #19474) and `लेन-देन` -> `लेनदेन` (56); ur `سمارٹ کنٹریکٹ` -> `اسمارٹ کانٹریکٹ` (196); id `orakel` -> `oracle` (16); transliterated brands went back to Latin in ur/uk/zh-tw (OpenZeppelin, Slither, Manticore, Nethermind, ConsenSys, Ethereum); and ar/ur dates went back to English inside `dir="ltr"` spans. Large one-way swaps of a glossary term in a single file can be restored mechanically after you check for compound exceptions (hi `लेनदेन हैश`, id `masalah oracle` / `oracle blockchain`).

### 92. Code-only English edits never propagate (CRITICAL -- pipeline gap)

PR #19568: drift detection hashes only translatable leaves (prose and code comments; `lib/llm/content-normalizer.ts`), so an English edit that only changes a fence language tag or a non-comment code line never marks the section stale. The tutorial repairs added `sh` tags (hello-world, sending-transactions) and changed `npm install dotenv --save` to `npm install dotenv`; all 23 locales kept the old code while their manifests were stamped current. The fix is mechanical: compare fence info strings and non-comment code lines between English and the locale, and restore them from English while keeping translated comments. Until the pipeline syncs code deterministically, run that comparison on every review.

Since #99: a section whose fence code or tag changed goes to the model, which gets English's fences back verbatim with translated comments. A file whose only English change is a fence tag is still never picked up, because the manifest hash leaves tags out.

### 93. Indented code converted to a fence is duplicated (CRITICAL -- pipeline bug)

PR #19568: English Step 5 of how-to-write-and-deploy-an-nft turned a 4-space-indented inline-code line into a fenced `json` block. In the 21 locales updated incrementally, the old indented line survived in place and the lifted fence was restored at the end of the section, directly against the next heading with no blank line. A fence-count check passes, because the stale copy is not a fence. Detect it by grepping each locale for the English fence body occurring twice, or for a 4-space-indented code line English no longer has. Locales that were retranslated in full (ar, te) were correct.

PR #19608: ur was quarantined during #19568. When its quarantine was released, it ran incrementally and hit the same defect. The fix in #19568 does not carry over to locales that were quarantined at that time, so check #93 again on every quarantine release of this file.

Since #99 the step that appended an added fence to the end of its section is gone: a fence English adds sends the whole section to the model instead.

### 94. Unescaped `dir="ltr"` quotes break the ur JSON reply (INFORMATIONAL -- pipeline)

PR #19568: 4 of 5 quarantined tasks were ur, all failing with `Expected ',' or '}' after property value`. The model writes `<span dir="ltr">` inside JSON string values without escaping the quotes. The mr failure was a bad escape sequence. Reruns usually pass; a durable fix is a repair step that escapes attribute quotes inside the reply before `JSON.parse`, or asking for `dir='ltr'`.

PR #19608: on the second attempt, 3 ur tasks failed again with the same error (mint-nft, sending-transactions, using-websockets). This means a plain rerun does not reliably clear it, and the repair step is needed.

### 95. ETHGlossary `/filter` returns lowercase tickers (INFORMATIONAL -- glossary)

PR #19568: `/filter` returned `Wrapped Ether (WETH) -> ... (weth)` for mr, pt-br, bn and it, while the glossary website pages show `WETH`. Agents following the API flagged correct uppercase as a deviation, and in mr the translation itself copied `(weth)`. Tickers stay uppercase whatever the API returns. Report the casing discrepancy to ETHGlossary.

### 96. Glossary citation form inserted without inflection (WARNING -- grammar)

PR #19803: the Echidna tutorial uses "revert" and "assertion" as verbs and nouns in running prose, and several locales pasted the glossary headword in unchanged: mr `पूर्ववत करणे होतात` (infinitive used as a predicate, 4 sites), ko `되돌리기됩니다` (noun verbalized, 4 sites), sw imperative `thibitisha` for the noun "assertion" (7 sites, incl. 2 headings), id passive `dikembalikan` that reads "is returned". de `rückgängig gemacht` and fr `annulés` are glossary-literal but make overflows "undone/cancelled". Each was a regression of dev wording that inflected correctly or kept a `(revert)` gloss. Fix by restoring the dev form or inflecting the glossary stem (mr `पूर्ववत होतात`, sw `uthibitisho`); ko and de/fr wording are native calls. The glossary term is right; its grammatical slot is wrong, so a glossary-match check passes these.

### 97. Whole-file gate quarantine from a placeholder nested in inline code (INFORMATIONAL -- pipeline, fixed)

PR #19803: `developers/tutorials/creating-a-wagmi-ui-for-your-contract` failed the gate in all 24 locales with the identical reason `jsx-tags: HTML (en=0 tr=1)` plus `placeholder-residue` and `code-fence-content` on fences 25 and 28. Root cause was deterministic and model-independent: the incremental pass fell back to full translation (link/code-only English edits such as `abitype.dev` -> `viem.sh` were not drift-detected, #92), and in the full path `normalizeContent` extracts HTML tags (pass 3) before inline code (pass 4), so `` [`<hr />` for a horizontal line](...) `` stored an `<HTML-PLACEHOLDER-HTMLTAG-... />` token inside its CODE extraction. `reconstructFromPlaceholders` expanded block placeholders in insertion order, so the HTMLTAG key was processed before the CODE expansion revealed it and the token leaked into the output (an identity "model" reproduces it). Fixed by expanding block placeholders in reverse insertion order (`tests/unit/intl-pipeline/nested-placeholder-restore.spec.ts`); across all 332 English pages the fix changes only this file's round trip. Signature to recognise: the same `HTML (en=0 tr=N)` gate failure in every locale on a page with a self-closing tag inside backticks. Until the fix landed, the stale translations kept the removed contract address (`0x7143d5c1...3BF0`) live in all 24 locales; the failed run metered $33.30 (289 calls) against an $11.25 estimate. The re-run after that fix (run 45129072259) still failed all 24 locales, on `code-fence-content` for fences 25, 28 and 33: a second deterministic bug, in the sanitizer (#98), which quarantined the pair until 2026-12-07.

### 98. Deterministic gate failures from pipeline code, caught by the identity sweep (INFORMATIONAL -- pipeline, fixed)

Feeding every English page through normalize -> reconstruct -> sanitize -> gates with the model replaced by an echo (`pnpm intl:identity-sweep`) failed 10 of 332 pages, so each would fail in all 24 locales on any full translation regardless of the model:

- **Wrong wrapper closer** (`community/online`, `community/support/scams`, `roadmap/statelessness`, `roadmap/scaling`, `restaking`, `staking/solo|pools|saas`; silently also `prediction-markets`, `zero-knowledge-proofs`). The HTMLTAG/COMPONENT rebuild took the first `</x>` in the original, so `<p><strong>a</strong></p>` came back `<p>a</strong></strong>` and `<ExpandableCard>...<ButtonLink>..</ButtonLink></ExpandableCard>` closed with `</ButtonLink>`. Same pattern in the json batcher. Now one shared `wrapperTags()` uses the element's own trailing closer.
- **Sanitizer splitting indented closers** (wagmi fences 25/28/33, `gasless-token`). `normalizeBlockHtmlLines` matched `([^\n])[ \t]*</div>`, so an indentation space counted as "content before the closer", and it never skipped code: every indented `</div>` inside a fence became ` \n</div>`. `fixBlockComponentLineBreaks` had the same pattern and also split `icon={<Fish />}` inside `<Card ... />`. Both now need `\S` before the closer and skip fences and inline code.
- **CRLF source** (`gasless-token`): `restoreHeadingIds` dropped the `\r` from every heading line it touched.

The sweep also showed two sanitizer false positives that silently corrupted correct text in every locale without failing a gate, because the gates don't compare external URLs or inline code: `fixDroppedAutolinkClose` inserted `>)` into autolinks that continue after a parenthesised segment (`kauri.io/...-(java-ethereum)/5dfa...`, `...PayPal-(1).pdf`; `design-and-ux`, `programming-languages/java`, `energy-consumption`), and `fixCrowdinSplitBackticks` merged two adjacent correct spans (`` `withdraw()` in `Victim` `` -> `` `withdraw() in `Victim` ``, `` `QUANTITY` `1` `` in json-rpc). The autolink fix now requires that no `>` follows in the same URL, and the split-span fix only touches lines with an odd backtick count. The sweep now also fails when sanitizing English alters any link target or code span. Over all 7,848 committed translations the fixed sanitizer changes 151 files, every one a repair (213 Card lines, 96 links, 8 code spans). Positional recovery now only counts a token as missing if it was in the prose sent to the model, so tokens held inside another extraction don't block it. Run `pnpm intl:identity-sweep` (about 30 seconds) before merging any change to the normalizer, reconstruction, sanitizer or gates; it should report 0 failing.

### 99. Incremental failures and silent drops from pipeline code, caught by the pair sweep (INFORMATIONAL -- pipeline, fixed)

`pnpm intl:identity-sweep --pairs` dry-runs the next run: every pair whose English moved is merged with the model replaced by the planner's own section bodies, then sanitized and gated. On `dev` merged into `intl/pending-dev` (2026-11-23) it failed 58 of 3,577 pairs whatever the model returned, and sent 511 to full translation. Review then found pairs that passed every check while losing their English change: 48 in that dispatch, and 70 of 834 single-value edits (inline code, link URLs, inline attributes) mutated into real `de` pages. Causes:

- **Routing missed edits.** A parent section's own prose edit is reported as an element (`setup/prose:0`) and was routed under that id, which no section has (app-plasma `#stage-2`, roadmap/privacy `#private-writes`). Fence code, fence tags, and inert values whose element id repeats after a fence (`link:0` again; all-you-can-cache, uniswap-v2-annotated-code) had no change entry or no step applying it. A changed value occurring twice in a section was rewritten in both places (videos/ethereum-staking-withdrawals `0x00`). Instead of more per-case rules, routing now runs the deterministic steps once with English-A standing in for the locale; any section that doesn't come out as English-B's goes to the model.
- **Sections the diff doesn't report.** A subsection added under a former leaf is not in `diff().added` (clear-signing `### Add a test file`), so new anchors are found by comparing the trees. A new first section (translation-program) is inserted before the next section the locale has.
- **Headings without an anchor split sections two ways.** The merge ended a section at any heading, but the planner and the content tree end one only at an anchored heading. So `##### Geth` went to the model as part of `#run` while the merge spliced the reply in before it. Sections now end at an anchored heading or any h1-h4. A reply opening with a deeper heading is no longer taken for an echoed section heading (uniswap `#pair-update-internal`).
- **Old defects reported as new** (`secret-state` 23 locales, `app-plasma` 2, zh `optimistic-rollups`). The incremental gate compared the old locale with current English. When English added fences above a fence the locale had broken long ago, the numbers shifted and the old defect looked new; a deleted English section did the same for a heading zh was already missing. Fence findings are now matched by content (tag and code) against the locale's fences that no fence of its own English matches (`baselineEnglish`, the manifest's commit), or against any English-B fence (subsections English reordered). The heading count is matched by its gap to that English. Stale fence code used to pass when no fence moved; it now fails.
- **Backstop.** `findStructuralRegressions` also compares fence tag and code, sections out of English order (the merge reorders h2 only), and every inline code span English changed outside the retranslated sections: the locale must change it as often, which catches a substitution that found nothing to rewrite because the locale words the span differently. A section sent to the model that the locale doesn't have is reported too (evm/opcodes in de lost its only heading, so the edit had nowhere to go). Each sends the pair to full translation.
- **Assembly.**
  - A removed component was matched on every attribute value, translated `title` included, so on the locale nothing matched (roadmap/security's card stayed in de, ja and ur). It is now matched on its untranslated attributes only.
  - A new section was inserted with its English heading, because the reply carries body text only (264 sections in this dispatch). The planner now sends the heading of a section the locale lacks as part of its content.
  - When English empties a section's own body, the locale keeps its heading instead of getting the English one.
- **Sanitizer.** `fixUnclosedParagraphTags` closed a bare `<p>` whose next line opened with a link, leaving an orphan `</p>` (`zero-knowledge-proofs`, 8 locales). `fixTranslatedJsonPlaceholders` renamed arguments by position, which swapped a value with repeated arguments (tr `verkle-tree-description`, itself a model error for review). Over all 9,864 committed translations the only change is the 8 `<p>` repairs.
- **CRLF English** (`gasless-token`). The content tree finds no headings in CRLF text, so a merge kept the old locale text or wrote English over it, passing every gate. Such a pair now falls back to full translation.

After the fixes, on the same data: 0 failing and 29 pairs to full translation (what-is-ether/supply, whose manifest commit is gone, and 5 nodes-and-clients locales that lack a section English has). 0 of 834 mutated edits are lost in each of de, ja, ur and ko, and 127 of 127 component removals reach de. A reply-faithful stand-in (fences lifted and restored as `main.ts` does) agrees with the sweep on every pair. Run `--pairs` with pending merged in before each large dispatch.

Still open: components English added that older runs dropped stay missing until their section changes again: 57 locale files on pos (`QuizWidget`), glamsterdam (`EipTag`), optimistic-rollups and zk-rollups (`VideoWatch`) on 2026-11-24, fixed by running those pages with `mode: full`. And an English heading's text never reaches the locale incrementally. The reply carries section bodies only, and `diff()` reports a heading edit as no drift at all. A heading edit inside inline code now falls back to full translation; other heading edits are silently kept old. 49 pairs on 3 pages had one on 2026-11-23 (portal-network, smart-contracts/verifying, learn-foundational-ethereum-topics-with-sql); run those with `mode: full` or fix the heading in review.

Also stale with an up-to-date manifest: `developers/tutorials/erc-721-vyper-annotated-code` in all 24 locales. A July run stamped the manifests at the Vyper 0.4 English without applying its code (the locales still import `ERC721` from `vyper.interfaces`), so no run sees drift; run it with `mode: full`. A scan of every up-to-date locale page on 2026-11-24 found no other stale code. The routing check costs some extra model calls: on dev's manifests (2026-11-24) it added 576 of 8,088 routed sections, on 12 pages, where the deterministic merge would have come out wrong. Copying a repeated value by position, or `intl-content-tree` numbering inline ids per section (an unpublished 0.5.0 branch), would merge some of those without the model; neither is needed for correctness.

### 100. ICU placeholders rebound to the wrong slot in `component-diagrams.json` (CRITICAL -- wrong numbers rendered; confirmed PR #19815)

Placeholder names and counts survive but are bound to the wrong words after the translator reorders the sentence (SOV/head-final locales most affected: ja, ko, mr, ta, te, tr, ur, zh, zh-tw, hi, bn). The set-equality placeholder gate cannot see it. Recurring keys: `peer-das-erasure-caption` (`{needed}`/`{total}` swapped), `peer-das-definition-subnet` and `peer-das-subnets-description` (`{first}`/`{last}` reversed; `{balance}`/`{columns}` swapped), `verkle-tree-description` (`{levels}`/`{merkleLevels}`), `validator-keys-description` (`{stake}`/`{max}`/`{amount}`/`{compounding}`). Review method: for every key with 3+ distinct arguments, read the English and the locale side by side and check which word each argument sits beside, not just that the set matches.

### 101. Inline code spans translated in re-translated pages (CRITICAL -- confirmed PR #19815)

`gas/index.md` `` `max fee - (base fee + tip)` `` (bn, de, es, fr, it, te, tr, vi) and `verkle-trees/index.md` `` `(key,value)` `` (cs, es, it, pt-br, tr). Both were correct before the re-translation; the pipeline's inline-code backstop did not catch the substitution. Check every inline span in changed lines against English. Recurred in PR #19901: the same gas page lost every `` `base fee` ``, `` `priority fee` ``, the `` `units of gas used * (base fee + priority fee)` `` formula and the `` `21,000 * (10 + 2) = 252,000 gwei` `` / `` `current base fee * 112.5%` `` examples in 23 of 24 locales (also `Gwei` re-cased inside spans and number separators localized). Review agents split on severity (one filed it as a warning); it is CRITICAL. Fix by mapping each span in changed lines to the English span by index; where English has `` `priority` `` followed by plain "fee", keep `` `priority` `` plus the locale's fee word.

### 102. The same glossary misses recur across locales on the same English lines (WARNING -> CRITICAL per glossary -- confirmed PR #19815)

`mev/index.md` "priority tips" (tip -> fee, not gratuity/hint) and "equivocation" (rendered as ambiguity/dual-meaning in ~16 locales); `attestations/index.md` "fork choice algorithm"; `networking-layer/index.md` "slashings"/"slots". When one locale shows a miss on a line, grep the same line in the other 23.

### 103. English moved after the PR head, so locales lag (INFORMATIONAL -- confirmed PR #19815)

Merging latest `dev` into the review worktree brings newer English (`<BaseFeeDiagram />`, 60M-gas table, Verkle EIP-6800/7864 links, 257 extra `component-diagrams` keys). Compare locale files against the English at the PR head (`git show <PR head>:<path>`), not the worktree, or every locale reports phantom missing keys and tags.

### 110. Inline code lost or altered by the model (WARNING -- pipeline, retried)

The full path swaps inline code for `<HTML-PLACEHOLDER-CODE-* />` tags; a reply that dropped one shipped with only a log line, and a repeated one was not even logged. The incremental path sent code as is, so the model could also translate it (`` `randomness beacon` ``, `` `[shift] + scroll` ``) or unescape it (`` `a \|\| b` `` in a table). PR #19901 showed the scale (and #101 on #19815): the gas page lost `` `base fee` ``, `` `priority fee` `` and the fee formula in 23 of 24 locales. The incremental planner now lifts inline code into numbered `<HTML-PLACEHOLDER-CODE-n />` tags as the full path does, and restores them before the checks and assembly, so the model never sees the code. Both paths also re-send with a note, up to 3 attempts: full when any tag's count differs, incremental when an English span the section sent is missing from its reply, a code tag comes back twice, a placeholder tag is left over (an unknown index, a wrapper form, or a tag in a section that sent none), or a `<!-- CODE_BLOCK_n -->` marker isn't kept exactly once. Backticks the model only adds outside the lifted spans are style and are not re-asked. Each section keeps the reply that lost the least, counting copies, not tags. A lost fence marker or leftover tag (incremental) or a lost link, image or component placeholder (full) outranks any lost inline code, since those fail the file. A re-send whose call fails ships the reply in hand (the run fuse still stops the run). So lost inline code alone never fails a file; a fence marker or leftover tag in every reply still does. `verify-structure` reports what is left as an `inline-code` warning, which `/review-translations` repairs on the lines the PR changed. On up-to-date locale pages (2026-11-24), of about 7,000 sections with inline code, 53 had lost or altered English code (ja had the most, 10) and about 100 only added backticks.

### 111. Glossary-lowercased `l1`/`l2` and numeral-after-noun in diagram strings (CRITICAL -- confirmed PR #19962)

ETHGlossary data carries `layer 1 (l1)` / `layer 2 (l2)` (lowercase acronym parentheticals, #53) in bn cs es fr id it ko mr; the model expanded bare `L1`/`L2` into `capa 1 (l1)`, `la l1`, `couche 1 (l1)` in about 250 `component-diagrams.json` values; fix by uppercasing the token (no dev precedent for the file). Same file, id: ICU arguments placed after the noun read as ordinals (`selama putaran {rounds}` = "during round N", `nilai {leaves}`, `sel hari {days}`); head-initial locales need `{n} noun`. Also hi drifted `अनुबंध` (3730 hits on dev) to `कॉन्ट्रैक्ट` in 19 values (#104), and a clipped word (`ko` `트랜잭` for `트랜잭션`) shipped in one status label.

**Pipeline fix:** the sanitizer restores the capitals of any digit-bearing acronym English writes in capitals (`fixLowercasedAcronyms`, per JSON value against its own English), and the prompt now says to follow the English: never expand an abbreviation English leaves bare, keep its English case. The old rule told the model to expand on first mention, which drove #80 and #86. Expansions of a bare acronym still need review; the ETHGlossary entries themselves are still lowercase for bn cs es fr hi id it ko mr (#53).

### 112. Parenthetical acronym expansions slip past the capitals fix (CRITICAL -- fixed in PR #19973)

`component-diagrams.json` (5 new diagrams) and the 277 rewritten dev-tools descriptions: no lowercase `l1`/`l2` anywhere, but the model still expands a bare English acronym on first mention. ru/uk/sw/ur write `уровне 1 (L1)` / `tabaka la 1 (L1)` / `لیئر ۱ (L1)` in 17-19 diagram values each, where English has bare `L1`/`L2` (the same locale then uses bare `L1` in the next key). dev-tools: sw `Kiolesura cha Kupanga Programu Tumizi (API)` x24, te `అప్లికేషన్ ప్రోగ్రామింగ్ ఇంటర్‌ఫేస్ (API)` x10, zh-tw `應用程式介面 (API)` x7, pt-br `Máquina Virtual Ethereum (EVM)` x16, plus `(DeFi)` in ~10 locales. `fixLowercasedAcronyms` only restores capitals and does not see an added `(X)` parenthetical. Check: `grep -c '(API)'` against English (0). Same family as #80, #86, #111; fix when a locale's expansion count is nonzero where English is zero.

Policy (Gemini 3.1 Pro per-locale check, 2026-11-27): keep a bare English abbreviation bare in 21 of 24 locales (ar, mr, ta prefer expanding on first mention only); all 24 want a separate abbreviation-only glossary entry (`L1` -> `L1`) beside `layer 1 (L1)`. PR #19973 removed the added long forms in every locale except ta (232 values). Treat a long form added where English is bare as critical.

PR #19979 (24 locales): the JSON fix pass also missed `(DeFi)`, `(TVL)`, `(ZK)`, `(ABI)`, `(GUI)`, `(NFT)`, `(dapp)` and `(PBS)`, and the same expansions appear in markdown prose, link text and frontmatter `description` (fr zkevm/fusaka/dencun, pl verifying, sw/de/cs secure-development-workflow, es bridges). Check every changed file, not just JSON: count each `(ABBR)` in the locale against English; keep the glossary form only where English itself writes the long form.

PR #19983 (markdown only, 24 locales): every locale again added `(DAO)`, `(NFT)`, `(DeFi)`, `(dapp)`, `(MEV)`, `(API)`, `(RLP)`, `(EVM)`, `(CPU)` long forms, including regressions of lines dev had bare (ru frameworks `(dapp)`; ar nodes-as-a-service `(API)` x25). Also seen: `(PBS)` appended to a long form English writes without it (warning).

PR #19993 (page-courses 8 locales, first translation; 19 tutorials): the #19985 prompt rules cut bare-abbreviation expansions from hundreds per run to a few dozen, but the inverse case remains. Where English spells out the long form without a parenthetical ("proof of work", "layer 2", "an ERC, short for Ethereum Request for Comments", "externally-owned account", "large language model"), the model still appends the glossary's `(ABBR)`: zh and zh-tw `(L2)` x32 each in courses, `(PoW)`/`(PoS)`/`(EOA)`/`(LLM)`/`(DoS)` across locales, and in ar clear-signing ~26 expansions of bare `ABI`/`CI`/`PR`/`CLI`/`README` written as `(<span dir="ltr">X</span>)` (strip spans before counting). Check: per value or line, every `(ABBR)` in the locale that the English value or line doesn't have.

**Pipeline fix:** every prompt's glossary (`relevantGlossary`: full, incremental, comment and JSX-attribute paths) shows a "long form (ABBR)" entry as `"L2" -> "L2"` when the prompt's text has the abbreviation but not the long form, and whole only when the text has both (an entry /filter matched through an alias rides in every prompt, but is still shown bare where only its abbreviation appears). Glossary notes on an entry the pipeline corrected are dropped ("Kept entirely lowercased"). Frontmatter text values count (a title with the long form gets the whole entry; `image:` paths don't); JSON keys don't, on the full path or as incremental section headings (`tag-layer-2` no longer counts as the long form); abbreviations of 4 characters or fewer match whole words only (no `IDE` from "provide"). The entry's abbreviation is also restored to the English form at load (`englishAbbreviation`: `(l2)` -> `(L2)`, ur `(اے بی آئی)` -> `(ABI)`), and the prompt rule now names prose, headings, link text and frontmatter. Expansions in already-committed lines still need review.

### 113. Brand and tool names stay in Latin script; ETHGlossary transliterations are wrong (CRITICAL -- fixed in PR #19973)

A brief that says "tool names stay English" collides with the glossary: ru/uk render Besu, Lighthouse, Teku, Reth, Nimbus, Nethermind, Erigon, Lodestar, Echidna as Бесу, Лайтхаус, Теку, Рет, ... and ta/te/ur render Coinbase, MetaMask, Polygon, Uniswap, Chainlink as the glossary lists them. Gemini 3.1 Pro per-locale check (2026-11-27): 22 of 24 locales keep brand, client, wallet, protocol and tool names in Latin script (transliteration reads as unprofessional and hurts search); hi and mr prefer Devanagari for consumer brands but Latin for developer tools; ar, ta, ur accept established forms for a few consumer brands (MetaMask, Coinbase, Uniswap). Developer tools and clients stay Latin everywhere. PR #19973 restored Latin names in ru, uk, ta, te, ur, zh, zh-tw (232 values). The transliterating glossary entries are queued for an ETHGlossary fix; until then Latin wins over the glossary for names.

PR #19979: markdown re-translations re-transliterate tools and clients from the glossary (ar 19 lines, ur 23, CJK ~80, hi/mr/bn/ta/te), and ja/ko/zh default to katakana/hangul/hanzi names because neighbouring dev lines do. Fix only lines the PR changed; untouched dev lines still carry native-script names, so pages can mix both until a sweep.

PR #19983: the `nodes-and-clients` client tables and prose, the `run-a-node` disk-size table and `nodes-as-a-service` were re-transliterated in hi/mr/bn/ta/te, ar/ur, ru/uk and all CJK locales (Geth, Besu, Erigon, Nethermind, Reth, Lighthouse, Lodestar, Nimbus, Prysm, Teku, OpenZeppelin, MetaMask), plus `X (Latin)` hybrids like `Besu（ベス）`. ETHGlossary also transliterates `Portal Network` (ru `Портал Нетворк`, sw `Potal Netwoki`). Glossary entries that conflict internally: sw `block` = `kitalu` but `block builder` = `mjenga kizuizi` (`kizuizi` is an obstruction; 6 sites in dev-tools), sw `prover` = `mthibitishaji` (same word as `validator`), ru `builder` = `сборщик` (the locale uses `Разработчики` x179), zh `MetaMask`/`Uniswap`/`Chainlink` = `梅塔马斯克`/`尤尼斯瓦普`/`切恩林克` (zh text keeps Latin for MetaMask), zh-tw `rollup` = `匯總` but `zero-knowledge rollup` = `零知識卷疊`, ur `decentralized` with Arabic kaf (#71). Also glossary-capitalized common nouns land mid-sentence in vi (`Giao thức`, `Thư viện`, `Ví`, `Chuỗi khối`, 17 sites) and tr (`Protokol`, 6 sites).

**Pipeline fix:** the site rules now say names of software, clients, wallets, protocols, companies, libraries, programming languages and tools stay Latin in every group (the "phonetic transliteration alongside" allowance and the ja/ko Katakana/Hangul tag override are gone); only Ethereum, Ether and Bitcoin follow the glossary, and a brand's own official native-script name may be used. A glossary entry whose ETHGlossary `termRole` (from `/style-guide`; `/filter` returns none) is brand-or-project, programming-language or os-platform and whose form is not the English name (ignoring case, spaces, hyphens) reaches the prompt as keep-Latin (`"MetaMask" -> "MetaMask"`, `keepsLatinName` in `prompt-builder.ts`), which also catches part-transliterated (`キャスパー・FFG`, `Каспер FFG`) and translated forms (es `enjambre`, sw `Kundi` for Swarm). Exempt: names containing Ethereum, Ether or Bitcoin (the `(Geth)` of `Go Ethereum (Geth)` is restored to Latin), and the official Chinese names in `OFFICIAL_NATIVE_NAMES` (zh, zh-tw: Binance, Huobi, Microsoft, PayPal, Twitter, Telegram, Facebook, CryptoKitties). Checked against live `/filter` output for mr, ja, ru, ur, zh, zh-tw and es: MetaMask, Uniswap, Lighthouse, Besu, Teku, Slither, Chainlink, Prysm, OpenZeppelin, Swarm, Portal Network, Casper-FFG (plus Coinbase, Binance, Polygon, Microsoft, Twitter outside Chinese where not Latin) render keep-Latin; zh/zh-tw keep 币安/幣安, 微软/微軟, 推特; concept terms, Ethereum, ether, Bitcoin, people (Vitalik Buterin) and upgrade names keep their glossary forms. Untouched dev lines with native-script names still need a sweep.

### 114. Machine-read comments translated inside code fences (CRITICAL -- confirmed PR #19979)

`// SPDX-License-Identifier: MIT` came back translated in ar, ur, bn, hi, mr, ta and te (`interact-with-other-contracts-from-solidity`, both fences): `// معرف ترخيص SPDX: MIT`, `// SPDX-लाइसेंस-पहचानकर्ता: MIT`. Compilers read this line; it must stay byte-identical, as must `solhint-disable`, `prettier-ignore`, `eslint-disable` and similar directives. Check: `grep -rn SPDX <locale files> | grep -v SPDX-License-Identifier`.

**Pipeline fix:** `extractComments`, which every comment translation path (full, incremental, legacy) and the `code-fence-content` gate share, treats tool directives (`DIRECTIVE_COMMENT_RE` in `lib/shared-patterns.ts`: SPDX, solhint/eslint/slither enable and disable, prettier-ignore, @ts-ignore/expect-error/nocheck, istanbul ignore, forgefmt, `#!`, type: ignore, noqa, `#pragma version` and similar) as code (a block comment with a directive on any line stays English whole), so they are never sent to the model and the gate now fails a translated one. The sanitizer's `restoreDirectiveComments` restores any directive line that still comes back translated from the English fence at the same index and line.

### 115. `glossary.json` and `glossary-tooltip.json` translate the same new term differently (WARNING -- confirmed PR #19979)

New `*-term` keys without an ETHGlossary entry split across the two files: `shielded pool` differs in ru, pt-br, pl, es, fr, vi, sw, id and ta (e.g. es `Shielded pool` vs `Fondo blindado`, sw three different terms). Check: diff each `*-term` value present in both files; terms with no ETHGlossary entry (`shielded pool`, `escrow`) should be added to ETHGlossary.

### 116. ETHGlossary notes pasted into translated code comments (CRITICAL -- confirmed PR #19993)

The code-comment pass returned glossary notes as part of the term: ru `// Когда Аккаунт (A digital identity on Ethereum with an address, balance, and optional code.)ы заморожены`, `address(0)` -> `Адрес (A unique hexadecimal identifier ...)(0)`, `freezeAccount` -> `заморозить Аккаунт (...)`, and ur `// https://Vite (Developer tool or library; kept Latin ...).dev/config/` inside a URL. Seen in ru, ko, id, te, bn, de, es, fr, pl, pt-br, it and ur (`erc20-with-safety-rails` 108/180/200, `token-integration-checklist`, `short-abi`, `app-plasma`, `all-you-can-cache`, `run-node-raspberry-pi`, `stealth-addr`). The comment prompt lists glossary terms as `- "account" -> "<translation> (<note>)"` under "Use these exact translations", with none of the main prompt's rules, so the model copies the quoted value whole. Check: `grep -nE "NOT a |A digital|kept Latin|Verb form|identifier \(0x|Always translate|loanword" <changed files>`; restore the comment (identifiers like `address(0)` and `freezeAccount` stay English).

**Pipeline fix:** `loadGlossary` keeps notes out of the translation value (`FileGlossary.notes`); only the full and incremental prompts show a note, on its own "Usage note (guidance only, never write it in the translation)" line, and the comment and JSX-attribute prompts get the term alone. The comment prompt now says identifiers, call expressions such as `address(0)`, URLs, file names and code stay verbatim and no glosses are added. Backstop: the sanitizer's `restoreFenceCode` puts the English comment back when a translated comment gained a parenthetical shaped like a note (a parenthetical with at least 2 distinct English function words, absent from the English comment; the whole comment returns to English); short glosses such as `(public)` or `(NFT)` stay. dev still carried 4 such comments after the #19993 hand fix (ja `secret-state` and `token-integration-checklist`, id `run-node-raspberry-pi` x2); they are restored when the file is next translated.

### 117. First line of a code fence loses its leading indentation (CRITICAL -- confirmed PR #19993)

211 fences in tutorials (mostly `secret-state`, 11 per locale) came back with the first body line's leading spaces stripped (`        def hashMap(...)` -> `def hashMap(...)`); the rest of the fence was identical. `verify-structure` reports it as `code-fence-content`. Fix: restore the fence body from English when it differs only by first-line leading whitespace (`/tmp/intl-l1-check/fence_indent.py`).

**Pipeline fix:** no current step trims: every one of these fences came from June 2026 runs, when untagged fences were still sent to the model as prose (fixed 2026-09-28); the #19993 runs left them because the incremental gate grandfathers a fence the locale already had wrong, and the de run that retranslated `secret-state` restored the indentation. Tests now pin both lift/restore paths. Backstop: the sanitizer's `restoreFenceCode` restores any code line that drifted from the English fence at the same index (same tag and line count, at least half its code lines matching, all or nothing per fence), keeping translated comments, so these fences heal whenever their file is translated.

### 118. Program input or code corrupted inside fences on the incremental path (CRITICAL -- confirmed PR #19993)

`ai-trading-agent` fence 33 (the untagged LLM prompt the code sends) was translated in 19 locales; it is program input and stays English. ko `short-abi` fence 21 had `describe("CalldataInterpreter", function () {` replaced by `contract CalldataInterpreter {`. File names in inline-code link text were translated (`Cache.sol` -> sw `Kache.sol`, tr `Önbellek.sol`, uk `Кеш.sol`, ur `کیشے.sol`). Testnet and algorithm names were transliterated (`Goerli`, `Holesky`, `Keccak-256`, `Launchpad`, `Slither` on `token-integration-checklist` 73-74 in bn/hi/mr/ta/te/ar/ur/ja/ko); extend #113 to network and hash-function names. `short-abi` fence 36 (a translated `/* */` comment on the first line) is a `verify-structure` false positive.

**Pipeline fix:** the fence 33 prompt, the ko `describe` line and the link-text file names all predate #19993 (June runs and the 2026-06-30 hand repair `17c132a15f`, which replaced the `describe` line); the current paths send none of them to the model (the incremental `liftInlineCode` already lifts code spans in link text), and the incremental gate grandfathered them. The sanitizer now restores them when the file is next translated: `restoreFenceCode` puts drifted code lines back from the English fence, and restores an English fence with no comments whole even when the translation merged lines (bn, hi, mr fence 33); `restoreLinkTextCode` restores a lone code span in link text from the English link to the same URL. The false positive is fixed in `extractComments`, which left an inline `/* */` comment (and a one-line docstring) in the stripped code the gate compares. Testnet and hash-function names are not handled here.

### 119. Markdown image alt text left in English (WARNING -- pipeline, confirmed PR #19902)

The SQL tutorial's image alts stayed English in every locale on #19902. Fleet-wide on dev, 167 of 180 comparable alts in de, ja and ar (93%) are byte-identical to English. Cause: the full path swapped the whole `![alt](src)` for a self-closing placeholder (its `image-alt` leaf fed nothing), and the incremental path sent images raw with no alt rule. `verify-structure` reports what is left as an `img-alt-untranslated` warning (multi-word alts only). Fix in review only on lines the PR changed; elsewhere wait for the backfill.

**Pipeline fix:** both paths now send the alt as wrapper text (`<HTML-PLACEHOLDER-IMAGE-*>alt</...>`; the incremental path lifts each image after inline code with `liftSectionProse`) and rebuild the image through `rebuildImage`, so src and title stay byte-identical to English, newlines, unescaped brackets and a trailing backslash cannot end or break the image, and an emptied alt falls back to English. The prompt says to translate the alt as a one-line plain-text caption. An incremental reply whose images differ from English by src (dropped, repeated or invented) or that empties an alt English gives is re-sent and ranks with a lost fence marker. The gate fails such a loss unless, on an incremental run, the locale it replaces already had the same finding; then a loss every retry kept ships with only the retry warning. New gate errors: `img-src` (src or title changed, one finding per src) and `img-alt-empty` (images paired by src, since the model may reorder them). Known limit: an alt with unescaped nested brackets is not parsed by either path or the gate, so it stays English; the one instance is `![The change in Storage[6]](storage6.png)` in `developers/tutorials/reverse-engineering-a-contract/index.md`. Also a known limit: a link around an image whose alt holds an escaped bracket (`[![a \] b](x.png)](href)`) is not matched by the link pattern, so the link stays raw (no instance on dev). Alts in sections whose English does not move are only reached by a backfill (FUTURE.md 1c), never by `mode=full` (#104). `<span dir="ltr">` inside an alt (ar/ur, from the RTL sanitizer) is harmless: MDX renders it as plain alt text.

### 120. English `description` frontmatter inserted into a translated file (CRITICAL -- pipeline, confirmed PR #20029, all 24 locales)

The frontmatter propagation added `prediction-markets/index.md`'s `description` verbatim in English in every locale (one added line after `buttons:`, line 16 or 20). `verify-structure` does not flag it (key present, string value). Sweep: compare each frontmatter `title`/`description`/`metaTitle` to English per key, and flag added frontmatter lines in non-Latin locales whose Latin-letter ratio is above half. Translated by hand in the review. Cause: an added translatable field was never routed to the model, so a run with no other change to the file built no translator and copied English; fixed in the pipeline (fix/intl-gate-repairs).

### 121. Translated headings revert to English on the incremental path (CRITICAL -- pipeline, confirmed PR #20029)

Headings came back English on the same `{#id}` where dev had them translated: cs `merkle-proofs-for-offline-data-integrity` x7, fr/it `how-to-use-slither-to-find-smart-contract-bugs` x5/x6, pl `ipfs-decentralized-ui` x5, pt-br `transfers-and-approval-of-erc-20-tokens-from-a-solidity-smart-contract` x2, ja `deploying-your-first-smart-contract` L17/L56, ko `guide-to-smart-contract-security-tools` L36/L58/L87. `verify-structure` does not flag it. Sweep: parse `{#id}` headings of the PR file vs dev and English; flag `tr == en && dev != en`, and restore from `git show origin/dev:<path>`. Cause: a retranslated section's reply repeated its `heading=` attribute in English, and the merge took that heading line. The pipeline now keeps the locale heading when English did not change it (`restoreUnchangedHeadings`, fix/intl-gate-repairs); a heading English did change can still come back English. Related, same PR: a new file can land in a different register than its siblings (es EIP-7702 guide in `usted` among `tu` guides; count formal/informal markers against sibling files), and translations missing a whole English block that dev also lacks (id/it/sw maxeb first FAQ entry, sw ethereum-forks `{#pectra}`, cs/fr/vi events/organizing `{#resources}`) surface only as `heading-count` errors and need a pipeline re-run, not hand edits.

### 122. Glossary-sourced native numerals in `layer 2` forms (WARNING -- glossary, see #53, confirmed PR #20029, bn mr)

bn `লেয়ার ২ (L2)` and mr `स्तर २ (L2)` are reproduced from the ETHGlossary term form on every changed line that mentions layer 1 or 2 (bn scaling 20+, glamsterdam, data-availability; mr the same pages plus common.json, page-layer-2.json). Dev already carries them (bn scaling.md: 34 native digits on dev and head), so the PR did not introduce them. Left alone per #53 (a local fix is reverted by the next run); other native digits (`৩টি`, `३ रांगा`, `३३०`) are not glossary-sourced and were restored to Western on changed lines.

### 123. ar/ur full translations repeat the same deterministic slips (CRITICAL -- confirmed PR #20029, ar/ur)

`page-courses.json` (4668 keys per locale) and the new 7702 guide arrived with: English dates, numbers and units left inside isolates (`⁦May 7, 2025⁩`, `⁦3.6 million ETH⁩`, `⁦$123 billion⁩`, `⁦July 2015⁩`, `<span dir="ltr">October 23, 2026</span>`); ur oblique case missed on `پتہ` before a postposition (127 sites, `پتے` required); ur `اسمارٹ` against the tree form `سمارٹ` (1674 vs 97 on dev); ur `لین دین کی فیس` for transaction fee (glossary: `ٹرانزیکشن فیس`); 163 ur option labels given a closing `۔` where English has none. ur `short-abi` regressed dev-correct `آپٹیمسٹک رول اپس`, `آپٹیمزم`, `آربٹرم` (ETHGlossary forms) to Latin link text and expanded bare `ABI` (heading `{#the-abi}`); an ordered-list marker was wrapped in a span (`<span dir="ltr">6. USD</span>C`), turning step 6 into a paragraph. ur transliterated `JSON-RPC` (`جے سن آر پی سی`); keep it Latin. ETHGlossary sanctions `صفر ایڈریس` for zero address (ur) and `إيثريوم كلاسيك`/`مقترح تحسين إيثريوم` (ar): leave them. Sweep: `grep -nP` the month and unit words inside `⁦...⁩` and spans, the `پتہ (پر|کی|سے|کا|کو|کے|میں) ` pattern on changed lines, `اسمارٹ`, and any line starting with a span before a list number.

### 124. One UI verb rendered several ways inside a single course, including opposite-meaning button pairs (CRITICAL -- confirmed PR #20037, hi it ta)

`page-courses.json` full translations drift on the same English verb between lessons, exam keys and widget buttons: ta `wrap` as `ரேப் செய்` (eth lessons), `மடி` (eth exam, smart-contracts) and `பொதி செய்` (widget button), `unwrap` as `அன்ரேப்`/`அவிழ்`/`பிரி`; hi `bridged` as `ब्रिज किया गया` (widget) vs `सेतु किया गया` (prose); it widget `Unwrap` rendered `Scarta` (discard) beside prose `fai l'unwrap`. Course cross-references also drift from the title key (hi `ETH अप क्लोज़`, ta `'ETH up close'` vs the `eth-title` value). Sweep: `grep -c` each rendering across `*-widget-*`, `*-exam-*` and lesson keys for the verbs wrap, unwrap, bridge, claim, approve, revoke, and compare every "The X course" reference with the `X-title` key.

### 125. Plural branches split before a shared verb (WARNING -- confirmed PR #20037, hi)

hi `{count, plural, one {# X} other {# Y}} गलत समूह में हैं।` puts the verb after the plural block, so count 1 reads `1 सिक्का ... हैं` (17 `*-sort-hint`/`*-hint-missed` keys). Put the verb inside each branch (`one {# X गलत समूह में है।} other {# Y गलत समूह में हैं।}`), as it and ta already do. Sweep: English keys with `one {... is}` / `other {... are}` and check the verb sits inside the target branches.


### 126. Incremental run applies glossary forms to changed lines only, leaving the file mixed (CRITICAL -- confirmed PR #20043, hi mr te id)

On an incremental update the changed lines carried the ETHGlossary form (hi `अनुबंध`/`लेन-देन`, mr `व्यवहार`/`घटना`, te `ఘటన`, id `kejadian`) while untouched lines and the frontmatter description kept the old form (hi `कॉन्ट्रैक्ट`, mr `ट्रान्झॅक्शन`/`इव्हेंट`, te `ఈవెంట్`, id `peristiwa`), so one page used both. Sweep: count each glossary term and its old form in the translated file after an incremental run, then unify to the glossary form (check grammatical gender in mr). A full re-translation has the opposite risk (#104): it can swap an established dev form for a synonym (ja `ガス代` -> `ガスコスト`, ko `가져옵니다` -> `임포트`, fr `salutation` -> `message d'accueil`); compare term counts against `origin/dev` before accepting it.

### 127. Double-backtick code span in a heading (WARNING -- confirmed PR #20043, hi mr ta ru)

`##### ``Timer`` घटक {#timer-component}`: the English has a single-backtick span. It still renders as code, but the byte differs from the source; collapse to single backticks.

### 128. A term linked twice where English links it once (CRITICAL -- gate, confirmed 3 runs 2026-12-01, zh-tw)

zh-tw `guides/how-to-check-and-remove-eip-7702-delegation` failed the gate three times on `internal-href: /glossary/#gas (en=1 tr=2)`: the model linked a second `燃料` to the glossary entry. The sanitizer now unwraps surplus copies of an internal link English has, keeping the copies that line up with English's link order (`unwrapSurplusInternalLinks`). Review: a duplicate left in a PR file is one the sanitizer could not judge (a titled link `[b](/x/ "t")`, or a gate count already level because an image with the same href was dropped); unwrap the copy English does not have.

### 129. Localized MDN link sends an incremental update to full translation (WARNING -- pipeline, confirmed PR #20043, ru ja ko zh fr)

The model rewrote an English `developer.mozilla.org/en-US/...` link to the locale's MDN page, and the incremental structural check counted it as a dropped link plus a stale one, then retranslated the whole file, which regresses established terms (#104, #126). The check now compares MDN links regardless of locale segment. Review: a localized MDN link that resolves to the same article is fine; keep it.

### 130. Incremental rewrite reverts established prose terms to English (CRITICAL -- confirmed PR #20052, hi bn te)

zero-knowledge-proofs L143-163: the incremental retranslation of the changed paragraph returned `'true'`/`'false'`, bold list terms (`**Completeness**`, `**Soundness**`, `**Challenge**`, `**Response**`), `interactive`, `Challenge`/`Response` in running prose and the names Peggy/Victor/Jean-Jacques Quisquater in Latin (hi), where dev had `सही`/`गलत`, `पूर्णता (Completeness)`, `चुनौती`, `प्रतिक्रिया`, `इंटरैक्टिव`, `पैगी`/`विक्टर` (bn the same for true/false and the four bold terms; te `true`/`false`). This is the #121 family for non-heading text. te also swapped dev's `ప్రకటన` for `స్టేట్‌మెంట్`/`కంటెంట్` on changed lines (#126). Check: `grep -nE "[A-Za-z]{4,}" <changed paragraph>` against dev's same lines; restore the dev form.

### 131. Same concept, different term between a re-translated page and its new diagram JSON (CRITICAL -- confirmed PR #20052, de es fr id sw tr vi)

`zero-knowledge-proofs/index.md` and the new `zk-proof-game-description` name completeness and soundness separately in one locale: de md `Korrektheit` vs JSON `Stichhaltigkeit` (dev md and community pages use `Stichhaltigkeit`), fr md `Fiabilité` and JSON `exhaustivité`/`fiabilité` (dev `Complétude`/`Solidité`), id md `Keshahihan` vs JSON `keandalan` (dev `Kekokohan`), es JSON `integridad` vs md `Completitud`, sw JSON `uimara` vs md `Uthabiti`, tr JSON `tamlık` vs md `Eksiksizlik`, vi md `Tính đúng đắn` (dev `Tính vững chắc`). Also de/id JSON added `(Completeness)`/`(Soundness)` glosses English lacks, and sw/md used `duru` against JSON `mzunguko` for "round". Sweep: grep each criterion term in the md and in the diagram JSON for the same locale; restore the dev form and align the JSON to it.

New-diagram JSON slips seen in the same run: sw appended `(L1)`/`(L2)` to 22 values where English writes "layer 1"/"layer 2" (#112), and left English `by` in a `web-eras` description; tr/vi capitalized glossary nouns mid-sentence (`Blokzincir`, `Düğüm`, `Hesap`, `Token`, `Akıllı sözleşme`, `Chuỗi khối`, `Rollup`; lowercase dominates dev); pl put answer values in the genitive (`właściciela witryny`) where the readout label needs the nominative; tr placed a locative after a plural block so "on layer 2" attached to the bus; es used `¿Pagó...?` among `tú` strings. Check: capitalized word after a lowercase word, per new key, in tr and vi.

### 132. English `metaTitle` left in the frontmatter of a re-translated page (CRITICAL -- pipeline, confirmed PR #20060, all 24 locales)

`web3/index.md` (English renamed `Web3` to `web3` in title, metaTitle and description): `metaTitle: "What is web3 and why is it important?"` shipped verbatim in 20 locales (every locale except de, fr, id, sw; ar and ur fixed in review); `title` and `description` were translated in the same run. `verify-structure` does not flag it (#120 family). Sweep: `grep -L` the English string across `translations/*/web3/index.md`. ar/ur also: English dates inside spans on changed lines of the glamsterdam and building-on-ethereum-in-2026 pages (`December 15, 2026 at 19:12:24 UTC`, `200 million`, #123), ur 7702 section retranslated in full for one new link paragraph (dev's `سیکیورٹی`, `اسٹوریج متغیر`, `لامركزی` forms replaced, `Open Zeppelin's Reentrancy Guard` left English in link text): restored from dev and only the new paragraph inserted (#104, #130).

**Pipeline fix:** `metaTitle`, `breadcrumb` and `summary` were missing from `TRANSLATABLE_ATTRIBUTES` (`lib/shared-patterns.ts`), so an English edit to them was applied as an inert update; full runs translated them only because the full prompt sends the whole frontmatter. They are now translatable (source manifests re-derived with `migrate-manifests.ts`), and the gate's `frontmatter-english` check fails an incremental output that ships a translatable frontmatter string equal to English where the locale had a translation. `buttons[].content` (4 pages) still travels as an inert nested field.

### 133. Incremental run on a casing-only English edit rewrites whole pages (CRITICAL -- confirmed PR #20060, cs de es fr id it pl pt-br sw tr vi)

`web3/index.md` (English only recased `Web3` -> `web3`, `Web 1.0` -> `Web1`, images -> `<WebErasDiagram />`): every locale shipped `metaTitle` in English (`What is web3 and why is it important?`, the #120 family for an edited key), plus synonym drift on unchanged paragraphs (de `Epochen` -> `Zeitabschnitte`, `Erbauern` -> `Entwicklern`; sw `Wavuti wa` for `Wavuti ya`, dropped `(World Wide Web)`; tr title `Giriş` -> `giriş`). Fix: take dev's text and apply only the English delta (regex `Web ?N(.0)` -> `WebN`, image lines -> the diagram tag); the `Making Sense of Web 3` link text stays `Web 3` because English keeps it. `glamsterdam` and `building-on-ethereum-in-2026` (one English paragraph moved): 6-17 unchanged blocks per locale drifted (de `Was als Nächstes kommt` -> `ansteht`), and bullets in a re-sent block came back with English EIP titles (de `Deterministic factory predeploy`, `ETH transfers and burns emit a log`; #130). New paragraphs added `(L1)` (it) and `(PBS)` (id) where English is bare (#112), `Gas` capitalized mid-sentence (vi, #131), `Fixe un coût ... fixe` (fr), `reconoces` in an es usted page. Method: split English old/new and dev/PR into blank-line blocks, align with difflib, keep dev for every block English did not change, then line-level inside re-sent blocks (`/tmp/pr20060-tools/splice.py`). ETHGlossary capitalizes mainnet (`Red principal`, `Réseau principal`, `Sieć główna`, `Ana Ağ`, `Mạng chính`, `Mtandao Mkuu`); leave the capital even where dev's older lines are lowercase. `it` 7702 `heading-count` (en=10 tr=8) is already on dev.

**Pipeline fix (#130, #133-#135):** after the merge, `restoreUnchangedBlocks` (`pipeline.ts`) puts back the locale's block for every blank-line block whose English is byte-identical between the manifest's English and current English, aligned by LCS, the same method as the review splice. A section is touched only when the locale mirrors old English block for block and the merge mirrors new English (kind, line count and list-item count per block); a locale block still in English keeps the fresh translation. Replayed on #20060's raw output, 89% of restored blocks match the reviewed text; the rest carried older defects in dev (ar `طبقة 1 (L1)` expansions, lost `dir="ltr"` spans), which the restore keeps. Changed lines inside a re-sent block still drift.

### 134. CJK re-translated sections drift in unchanged paragraphs and gain Latin glosses (CRITICAL -- confirmed PR #20060, ja ko zh zh-tw)

web3 (all four, see #132/#133 for the `metaTitle` fallback and the splice method): zh-tw swapped glossary `智能合約` for `智慧合約`, zh/zh-tw added `非同質化代幣 (NFT)` over bare `NFT`, dev's zh/ko pages carry lowercase `(l1)`/`(l2)` (glossary is `(L1)`/`(L2)`), which the PR fixed only in the pages it touched. glamsterdam and 7702: only the Hoodi, EIP-8037, FAQ and one 7702 paragraph changed in English, yet every paragraph of those sections was rewritten (zh/zh-tw `格拉姆斯特丹 (Glamsterdam)` and `富薩卡 (Fusaka)` Latin glosses added where English and dev are bare; ko `헤고타` to `Hegotá`, `글램스테르담(Glamsterdam)`). Review: for a section the manifest marks changed, diff each paragraph against dev and restore dev wording wherever the English paragraph did not move. Korean particles after `웹2`/`웹3` follow the spoken `투`/`쓰리` (vowel: `는`, `가`, `라는`), after `웹1` the spoken `원` (`이`, `으로`).

### 135. Indic: incremental rewrite rewords unchanged paragraphs and drops the glossary form for a renamed term (CRITICAL -- confirmed PR #20060, bn hi mr ta te; see #132-#134 for the cross-locale pattern)

English `Web 2.0`/`Web3` became `web2`/`web3` in `web3/index.md`, and the run left `metaTitle` as the English string in all five Indic locales (the `description:` copy-through of #120, now for `metaTitle`; `verify-structure` does not flag it). The same run re-translated whole sections around the two `abc215d283` paragraphs in `glamsterdam` and `building-on-ethereum-in-2026` (about 10 to 16 unchanged paragraphs per locale reworded: bn `অর্জিত`->`করা`, `ফোকাস করেছিল`->`মনোনিবেশ করেছিল`, `l1`->`L1`) and the `7702` guide (bn `রিকোয়ার করুন` for "require", mr/hi section label reworded). The lowercase `web3` lines took the glossary form while unchanged sentence-initial `Web3` lines stayed Latin, so one page mixed both. Check: compare `metaTitle` per locale to English, diff changed lines against dev for paragraphs whose English did not change, and grep `Web3` outside link text. Fix: translate `metaTitle`, restore dev wording for unchanged English (keep `(L1)`/`(L2)` uppercase), use one `web3` form per page.

### 136. Paragraph restore (#20064) did not fire on a re-sent section: every unchanged bullet drifted (CRITICAL -- pipeline, confirmed PR #20071, ja ko zh zh-tw)

`contributing/adding-wallets/index.md`: English changed 3 lines (fee-market bullet, "Customize gas fees" bullet, new Walletbeat paragraph), yet the run rewrote 18-30 further unchanged lines per locale with synonym swaps (ja `アクティブなチームによって開発されている` reworded, zh `二层网络 (l2)` to `二层网络`, `去中心化应用 (dapp)` to `dapp`, zh-tw/ko likewise). Fixed by rebuilding each file from dev and splicing only the 3 changed lines. Review method: `git diff -U0 origin/dev...HEAD -- <file>`; any hunk outside the English-changed lines is drift, restore dev. `data-and-analytics` (1 inserted paragraph) and the JSON keys were clean.

### 137. Latin: same #136 drift in all 11 locales, including unchanged headings, labels and separators (CRITICAL -- confirmed PR #20071, cs de es fr id it pl pt-br sw tr vi)

The re-sent lists came back with 27-69 changed lines per locale (cs: unchanged heading `nutné požadavky`->`co nesmí chybět`, `–`->`-`, `kontrakty`->`smlouvy`; pt-br: label `Personalização`->`Personalizar` and `Mainnet`->`Rede Principal`, against the glossary). Fix as in #136: start from dev, splice bullets 7 and 24 (counting the intro link bullet) and the new paragraph, keep dev's separator after the bold label (`–` in cs/de/pl, `:` in es/it, `-` elsewhere). Also check new text for glossary regressions the rewrite introduces (pt-br `Mainnet`).

### 138. Paragraph restore skips list items next to a changed item (CRITICAL -- pipeline, confirmed PR #20071, bn hi mr ta te)

`contributing/adding-wallets/index.md` (English changed list items at lines 26 and 49 and added one paragraph): bn, hi, mr, ta, te all still reworded unchanged items of the same lists and unchanged prose (bn: `প্রকল্প` -> `প্রজেক্ট`, `সম্প্রদায়` -> `কমিউনিটি`, `নন-কাস্টোডিয়াল` items; every locale had 20+ drifted lines), so the #20064 restore works per blank-line block and a list with one changed item counts as changed. New text also used a term other than the locale's glossary/file form: ta `எத்திரியத்தின்` and a split case suffix (`வலைப்பின்னல் இல்`), te `ఫీజు` for glossary `రుసుము`, mr `मुख्यनेट`/`निर्देशांक` for `मेननेट`/`इंडेक्स`, bn `সূচক` for `ইনডেক্স`. Check: diff against dev line by line and confirm only the English-changed lines moved. Fix: restore dev lines for unchanged English items, keep only the changed items, use the file's existing term.

**Pipeline fix (#136-#138):** the restore paired whole blank-line blocks, so a tight list with one changed item was one changed block. It now also pairs the top-level items of a changed list block (LCS on items, same guards as for blocks, only when the locale and the merge mirror English item for item). Separately, a paragraph opening with the RTL sanitizer's `<span dir="ltr">5</span>` counted as a tag block, so the shape check skipped its whole section (ur `data-and-analytics`, #20071); inline tags at the start of a line now count as text. Replayed on #20071's raw output, lines not in the reviewed text fell from 421 to 39 on `adding-wallets` and from 10 to 4 on `data-and-analytics`. A changed nested sub-item still counts its whole top-level item as changed. Near-twin guard: a model can swap two near-identical paragraphs (`enabled on mainnet` / `disabled on testnet`) while rewording, and no check on the translations tells them apart; an unchanged English unit (block or list item) whose words match any changed English unit in the same section (blocks and changed list items alike) at word-level Dice 0.8 or more, with the same links and code, keeps the fresh translation (reproduced by a second external review of #20064). Twins in different sections are not compared. **Superseded (keep markers):** pairing after the merge was replaced. Before a changed section goes to the model, every block or top-level list item English left byte-identical is swapped for a `<!-- KEEP_BLOCK_n -->` marker (only when the locale mirrors old English block for block, the locale unit is translated, carries the same links, code spans and numbers, and holds no fence); the locale's text goes back by marker, so correspondence is exact and twins cannot trade places. A reply that drops, repeats or inlines a marker is re-sent like a lost code marker and fails the task if it never comes back. On #20060/#20071 inputs this keeps 49-75% of re-sent content out of the prompt (web3 17%, where most lines changed). Reviewers should no longer see unchanged paragraphs reworded in sections that kept markers; drift now only appears where a section was sent whole (locale blocks not mirroring English) or in changed units themselves. The re-send check and the restore share one validator (`keptMarkerLoss`): markers exactly as sent, alone on their lines, in order, with text wherever text was sent, so a marker-only or reordered reply is re-sent. Known limits: the locale's units map to old English by position within a section, so a locale whose paragraphs are in a different order than its own English (only from earlier damage; shapes, length ratios, links, code and numbers must still agree) can keep a paragraph against the wrong English one; and section bodies are compared trimmed, so an English edit that only indents a section's first line is not seen.

### 139. Headingless section on dev: the run inserts a whole second copy of the section (CRITICAL -- pipeline, confirmed PR #20083, 13 locales)

`developers/docs/data-and-analytics`: dev already carried the Mobula and Envio paragraphs in ar bn cs fr hi mr pt-br ru te tr vi zh zh-tw but without their `## Mobula {#mobula}` / `## Envio {#envio}` headings (two blank lines where the heading belongs, the next `##` glued to the previous paragraph). The run treated both sections as new and appended heading plus freshly translated paragraphs after the orphans, so every locale shipped each section twice (`grep -c "mobula.io/)\|envio.dev/)"` gives 6, not 3) and re-sent the whole `the-graph` and `further-reading` sections, rewording 3-12 lines per locale (hi `आगे की पढ़ाई` -> `आगे की जानकारी`, ar lost the `Graph` link-text forms). Fix: take dev, insert only the two headings (replace the surplus blank line, keep one blank before the next heading). Sweep: count each English section's distinctive URL in the PR file against dev; a count above English's is a duplicate. The 7702 guide had the same shape in it/ru/uk (`## Abstract`, `## Best practices` missing, three `###`/`####` headings without `{#id}`): restore dev, add the two headings and the ids from the PR file. Elsewhere in the 7702 files dev already carried the `EIP-`/`ERC-` forms; only the title, `metaTitle` (English on dev, #132), description and one or two body lines were behind, and the full-section re-send still reworded 9-28 unchanged lines per locale (ar dropped its `span dir="ltr"` wrappers, fr/de reverted the translated `AA team` table cell to English, #104). Rebuild by non-blank line index against English (dev and head both align line for line; blank-line blocks do not, since dev keeps headings tight to the next paragraph), apply `7702` -> `EIP-7702` and `4337` -> `ERC-4337` to the English-changed lines only. Frontmatter: pt-br body uses masculine `o EIP-7702`, the retranslated metaTitle/description used `a`/`da`; hi/bn kept stray U+3002 from dev on three lines (replaced with the danda).

### 140. A contiguous block of short `*-term` JSON values comes back identical to English while the definitions are translated (CRITICAL -- pipeline, confirmed PR #20091, ta ur zh-tw)

`glossary-tooltip.json` backfill (122 new keys per locale): ta kept English from `liquidity-term` to the end (55 terms: `Liquidity`, `Max Fee Per Gas`, `Merkle Root`, `Oracle`, `Token`, `Transaction`, `Zero-knowledge rollup`), ur from `api-term` to `message-term` (about 65 terms: `Base fee`, `Block explorer`, `Hard fork`, `Gas limit`), zh-tw from `api-term` to `liquid-staking-tokens-term` (about 65). The `*-definition` keys of the same files were translated, and every other locale translated its terms. The run reports PASS, and `verify-structure` has no rule for an untranslated JSON value (the `same-as-English` heuristic only fires on long values). Check: per locale, count `*-term` keys whose value equals English and is not a name (`ASIC`, `DAG`, `Solidity` are fine); a run of consecutive keys is a lost batch, not a style choice. Fix: take the locale's `glossary.json` value for the same key (it exists for almost every term), ETHGlossary where it has the entry (ta `slasher` `வெட்டுபவர்`, `token` `வில்லை`, `trustlessness` `நம்பிக்கை தேவையின்மை`; ur `syncing` `ہم آہنگی`), and keep names Latin (#113). zh-tw `api`/`layer 1` follow the KB forms (`應用程式介面 (API)`, `第一層`).

**Pipeline fix:** `gateWithRerequest` re-requests new or changed JSON values left identical to English once (a lowercase word of 4+ letters; in a file that already looks like a lost batch, any word of 4+ letters, so `Liquidity` is asked for again, while a stray `Signal` or `Brave` is not), with a prompt rule that names, brands, units and identifiers stay English, and undoes any re-requested value the gate then rejects, and the `json-english` gate fails the file+locale when more than 8% (and at least 3) of the new values with a lowercase word of 4+ letters still equal English (`shouldBeTranslated`). Replaying PR #20091 fails ta (16 of 172), ur and zh-tw (34 of 172). Capitalized one-word terms (`Account`, `Liquidity`) are re-requested but can never fail the gate, so a short run of them can still ship English: keep checking `*-term` keys.

### 141. Algorithm and protocol names transliterated or re-spelled in `glossary-tooltip.json` (CRITICAL -- confirmed PR #20091, 14 locales)

`Keccak-256` (ar bn hi ja ko mr ta te: `كيكاك-256`, `केकाक-256`, `ケチャック・256`, `케착-256`; ur `کیچاک-۲۵۶` in the definition) and `Ethash` (ar bn hi ja ko mr ru ta te uk: `إيثاش`, `एथैश`, `イーサッシュ`, `이더해시`, `Этхэш`) follow ETHGlossary's transliterations, so #113/#118 apply: algorithm names stay Latin. Also `Casper-FFG` (ja ko mr ru ta uk; English `Casper FFG`), `LMD GHOST` in ko/mr/bn/hi/te/ur definitions (English `LMD-GHOST`), and `Geth` written `Go Ethereum (Geth)` / `고 이더리움 (Geth)` / `கோ எத்திரியம் (Geth)` in the term (cs ko ta; English term is bare `Geth`). dev still carries the transliterated forms on older keys (`hash-definition` link text `케착-256`, `terminal-total-difficulty-definition` `이더해시`), so a file can mix both until a sweep. Also bn/mr native digits in new keys (`ইথ১`, `ईथ१`, `२०२०`, `स्तर १`): Western digits in Indic locales, converted on every new key (bn `লেয়ার 1` and `লেয়ার ২` coexisted in one file).

### 142. Abbreviation parentheticals added where English spells the term out, and long forms added to bare abbreviations, in `glossary-tooltip.json` (CRITICAL -- pipeline, confirmed PR #20091, 22 locales; same family as #112)

English writes `proof-of-stake`, `proof-of-work`, `layer 1`, `layer 2` in full, yet the locales appended `(PoS)` in 93 values, `(PoW)` in 67, `(L2)` in 43, `(L1)` in 26 and `(LST)` on `liquid staking tokens` (counts across locales); CJK locales also left a stray space (`ステーク (PoS) において`). Bare English `API`/`EIPs`/`DAO` and `EVM bytecode` came back as `واجهة برمجة التطبيقات (API)`, `مقترحات تحسين إيثيريوم (EIPs)`, `المنظمات المستقلة اللامركزية (DAO)`, `رمز البايت لآلة إيثريوم الافتراضية (EVM)` (ar), and link text `…仮想マシン (EVM) の詳細` / `통합 개발 환경 (IDE)에 대해` (ja ko) where English link text has no parenthetical. Check with the #112 recipe: every `(ABBR)` in the locale value that the English value lacks (strip tags and bidi isolates first). Fix: drop the parenthetical (CJK: also the space), keep a term's own `(ABBR)` where the English term has it. Left as warnings: Latin back-glosses of translated words (`Decentralized Science`, `Directed Acyclic Graph`, `Application-specific integrated circuit`, `(proposed)`/`(scheduled)` in de/cs/zh-tw, `(nonce)` in ar) and `desci-term` expansions in ko/zh that match the locale's `glossary.json`.

**Pipeline fix:** `stripRunAbbreviations` (in `intl-sanitizer.ts`, run by each task before the sanitizer) drops `(X)`/`（X）` when X is an abbreviation (2-6 letters/digits, two capitals or a capital and a digit) the English unit has neither in parentheses nor bare (plural and case variants count), with CJK spacing closed. It keeps a parenthetical the locale goes on to use bare (`propriété intellectuelle (PI) ... cette PI`), a localized form of an English parenthetical (`Wake Island (USA)` -> `Pulau Wake (AS)`), and the long-form-before-bare-English case (`واجهة برمجة التطبيقات (API)`), which still needs review. Code, URLs, link targets and href/src values are never touched. It only edits what the run translated: JSON messages that are new or whose English changed, markdown lines the locale file did not already have (a full translation is all new). Parentheticals already committed (about 5,500 in JSON and 10,100 in markdown on dev, 2026-12-07) stay until their text is retranslated; keep flagging them in review. Replaying PR #20091 strips 267 in new glossary-tooltip keys across 24 locales (ta 6, de 1) where a whole-file strip would have removed 566.

### 143. `glossary.json` and `glossary-tooltip.json` disagree on the same new terms; ETHGlossary is internally inconsistent (WARNING -- glossary, confirmed PR #20091; extends #115)

About 100 new `*-term` values differ from the locale's `glossary.json`, mostly where ETHGlossary has no entry: `byzantium fork`/`constantinople fork` (pl `Rozwidlenie Bizancjum` vs `Fork Byzantium`, tr `çatallanması` vs `çatalı`, id `Percabangan` vs `Fork`, pt-br `Bifurcação Bizâncio` vs `Fork Byzantium`), `evm`/`eip`/`api`/`rlp` (de/it/id/pt-br/sw translated, glossary.json English), `kyc` (ko/pt-br/sw/tr bare `KYC`, ETHGlossary's own form), `layer 1` (`(L1)` in the glossary page for fr pl sw ar hi ru, bare in the tooltip and English), `slasher` (es/id/it/pt-br/tr translated per ETHGlossary, glossary.json `Slasher`), `trustlessness` (every locale a different noun). ETHGlossary itself: sw `block header` `kichwa cha kizuizi` (kizuizi = obstruction) against `block` `kitalu` and `fork choice algorithm` `mchepuko` against `fork` `mchepuo` (both kept, the compound wins), bn `consensus` `ঐক্যমত` against `consensus rules` `ঐকমত্যের নিয়ম`, `keccak-256`/`ethash`/`casper ffg`/`lmd-ghost` transliterated in most non-Latin locales (#113 overrides), ur `eth1` `ایتھ ۱` with a native digit (#122). Reconcile by adding the missing entries to ETHGlossary (`escrow`, `byzantium fork`, `constantinople fork`, `desci`) and re-running the glossary page, not by editing one file.

### 144. First translation of a prose-heavy history page: person and organization names transliterated, abbreviation expansions, a few slips (CRITICAL -- confirmed PR #20094, `page-open-source.json` history section, 24 locales)

149 new keys per locale came back structurally clean (key parity, ICU, years and figures all intact, no consecutive English runs, no stray U+3002/U+2060, no native digits), so the findings are all naming and register. People: `Stallman` and `Torvalds` transliterated in body text (ar hi mr ru uk: `ستالمان`, `स्टॉलमैन`, `Столлман`, `Лінус Торвальдс`), and the citation authors (Stallman, Banon, Freund, Hoffmann/Nagle/Zhou) in ar mr ru te uk; dev already carries transliterated authors on older reference keys (`resources-roads`, `resources-critique-lockin`), so those stay until a sweep. Organizations: `Free Software Foundation` translated in ar pl ru uk mr tr zh zh-tw although every locale's own `org-fsf-name` is Latin (ko zh zh-tw use `native (Latin)`, so zh/zh-tw and ko keep that hybrid); zh/zh-tw `EFF`, `OSI`, `Document Foundation`, `Linux Foundation` and `The Unix Heritage Society` (ar zh) translated in reference keys. `Cambridge Analytica` transliterated in mr (zh/zh-tw `剑桥分析` is the established name: warning). Same family as #113/#141. #112: ar `قانون الألفية للملكية الرقمية (DMCA)` added to bare English `DMCA` in 3 values. Other slips: zh `c5-years` left `2016–present`; ja `Source {number}` as `ソース` (reads as source code; `出典`); sw `exception` as `ubaguzi` (discrimination); ta Latin back-glosses `(fork)`, `(copyleft)`, `(Telemetry)`, `(Shrink-wrap)`, `(Object code)`, `(Open source)` x8. Left as warnings: Harvard/Microsoft/Broadcom exonyms and official Chinese names, `(Latin)` back-glosses of translated terms in ko vi zh zh-tw, bibliographic source titles left in English in bn de fr hi ja ko (dev precedent: `reference-kindle`, `reference-car-thing`), pl `Uniksa`, te `c3-title` (`ఉమ్మడి వనరులు`) vs `step-commons` (`సామాన్యులు`), hi `artifacts` as `कलाकृतियां`, zh-tw `c5-s2-headline` adds "without your knowledge". Check: for each locale, grep `Stallman`, `Torvalds`, `Free Software Foundation` in the new `history-c2-*` and `reference-history-*` values; count `(ABBR)` against English.

### 145. CJK: new multi-namespace page set split across second-person register and security terms; incremental markdown rewords unchanged paragraphs (CRITICAL -- confirmed PR #20149, ja ko zh zh-tw)
The four `page-security*.json` namespaces were translated as separate batches, so one locale carries two renderings of one English word. zh-tw used `你` in `page-security.json` and `您` in the other three (274 vs 47 hits); zh used `你` in three and `您` in `page-security-online.json` (67); the tree is `你` (zh 90%, zh-tw 70%). zh rendered `recovery phrase` as `恢复短语` in 16 values and `助记词` in 12 (page-security-ethereum), and `bridge` as `桥接` where the glossary noun is `跨链桥` (zh-tw already `跨鏈橋`). ko mixed `당신`/`여러분`, `프라이빗 키`/`개인 키`, `사기꾼`/`스캐머`, `멀웨어`/`악성 코드`, `허가`/`퍼밋`, `이더2` for the literal token name `ETH2`. ja mixed `スマートコントラクト`/`スマート・コントラクト` (glossary middle dot), `二要素`/`2要素認証`, `AI・エージェント`, and `デリゲート` next to `委任`. Incremental markdown (`roadmap/security`, `quantum-resistance`, `misconceptions`, `scams`) again rewrote unchanged paragraphs in all four locales (#136): `<strong>` swapped for `**` and back, `您`/`你` flipped, `量子コンピューター` re-spelled, `ロンドン` to `London`, `PQ`/`後量子` table cells, unchanged headings reworded (`有人可以…`/`有人能…`), unchanged list bullets (`**更改密码**，…`) reflowed. zh `social-list-4` split one `<strong>` pair into two. `page-community-support-bridge-tokens` (English unchanged, no `(L2)`) changed `(l2)` to `(L2)` in ko zh. Check: count `你`/`您` per file across the four namespaces and grep each glossary term once per locale before reading prose; run the paragraph-level diff against dev (restore script: `difflib` over lines) and restore every line whose English did not change.

### 146. RTL: new security namespaces repeat #123 slips and split one term across the four batches; incremental markdown re-words unchanged headings, attributes and table rows (CRITICAL -- confirmed PR #20149, ar ur)
Both locales: the token name `ETH2` came back as `إيث 2` / `ایتھ ۲` (4 values per locale, `page-security` scam-description and the two `upgrades-description` values of `page-security-scams`); the Bybit loss as `⁦$1.5⁩ مليار دولار` (ar, dollar sign plus `دولار`) and `⁦$1.5 billion⁩` (ur) in isolates; ar `⁦July 2015⁩`, `⁦May 2023⁩`, `⁦November 2026⁩` and `<span dir="ltr">December 2, 2026</span>` (ar and ur, `quantum-resistance` L124, `roadmap/security` L64, ur) left English inside isolates (#123 again). ar: password manager as `برنامج إدارة كلمات المرور` x8 in `page-security-online` against `مدير/مديري كلمات المرور` in the other three batches and the tree (21 on dev); `quantum-safe` as `آمنة كميًا`, `آمنة كموميًا` and `الآمنة كمومياً` beside the glossary `مقاومة الحوسبة الكمومية`; `practice networks` as `شبكات التدريب` (glossary testnet `شبكة اختبار`); org names `Front Line Defenders`, `Privacy Guides` transliterated (#113); `(Deepfake)` Latin gloss added (`celebrity-description-1`); `من المفترض` after `يمكنك` broke the clause. ur: scam as `گھپلے` x28 in `page-security-scams` against `اسکیم` (dev 135 md, 42 json) in the other batches; `کرپٹو` feminine in scams and `page-security` (`آپ کی کرپٹو`) and masculine elsewhere (dev json 5 to 0, masculine wins); `سمجھوتہ` for compromised (#19115: `ہیک`); `برجز` for bridge where the glossary and dev use `پل` (128 json); `مناظر`/`منظر` for previews (dev `پیش نظارہ`); `جعلی تحائف` for giveaways (dev `گیو اوے`); `ہر تہہ` against `ہر لیئر` in the same sentence of two files; `ٹو فیکٹر آتھنٹیکیشن` against `ٹو فیکٹر تصدیق`; `کوانٹم-سیف` against `کوانٹم-محفوظ`; `لاک ڈاؤن کریں` (lockdown calque) for "lock down"; `پن (PIN)` on bare `PIN` x3; `پتہ` before a postposition x2 (`کرپٹو پتہ کو`, `حملہ آور کے پتہ سے`, #123); Latin gloss `(SIM swapping)`, `(encryption)`, `(alias)`, `(previews)`, `(dust)`. Incremental markdown (#136/#138 again): `roadmap/security` reworded unchanged headings and labels in ar (`## المقاومة الكمية` to `مقاومة الكم`, the `ExpandableCard` title `هل تستطيع الحواسيب الكمومية…` re-spelled with `⁦ETH⁩` isolates, the bold bullet label) and ur (`سادہ` to `آسان` in a heading, the same `ExpandableCard` title, `ہیگوٹا` gaining a Latin `(Hegotá)` gloss); `quantum-resistance` table rows `J*`/`L*`/`M*` (English unchanged) re-sent with `ما بعد الكم (PQ)` long forms in ar and `دستخط کا مجموعہ` for `ایگریگیشن` in ur, two unchanged `quantum computers` bullets and a `ECDSA` heading span in ar, `signature agility` retranslated `چابک دستی` for dev's `چستی` in ur; `scams` steps 3-4 and the "upfront fee" sentence reworded in both (ur also gender-flipped `کرپٹو`). `page-community-support-bridge-tokens` (English unchanged) went `(l2)` to `(L2)` in ur (benign, the glossary form). Check: grep each security term across the four namespaces per locale, diff every incremental md file against dev and restore lines whose English did not change (`git diff 64257b13ba origin/dev` on the English file, then compare headings, component attributes and table rows first).

### 147. Latin and Cyrillic (id ru sw tr uk vi): same English security term rendered two ways across the four new `/security` namespaces, `scams.md` and the pathway cards (CRITICAL -- confirmed PR #20149)

The pathway cards repeat one English title in several files (`pathway-ethereum-title`, `pathway-online-title`, `pathway-scams-title`, `-description`), and the run translated each file in its own batch. sw: `recovery phrase` as `kifungu cha maneno cha kurejesha` in page-security/online/scams and `kirai cha urejeshaji` in page-security-ethereum (the site uses `kirai cha kurejesha`, 24 values); `passkeys` as `funguo za siri` (= private keys) next to `vifunguo`; `nywila` vs `nenosiri`; `ulaghai` vs `utapeli`; `kodi` for source code next to `msimbo`; `laghai` for `scammer`. tr: `şifre` vs `parola`, `Çevrim içi`/`çevrim dışı` vs the site's `çevrimiçi`/`çevrimdışı`, `Oltalama` vs `kimlik avı` (20 vs 8 on the site) for `phishing` in the same file. id: `Cara menjaga kripto Anda tetap aman` vs `Cara menjaga keamanan kripto Anda`, `daring` vs `online`, `hadiah palsu` vs `giveaway palsu`. ru: `Как сохранить вашу криптовалюту в безопасности` vs `Как обезопасить свою криптовалюту`, `в сети` vs `в интернете`, `Почему безопасность важна` vs `имеет значение`, `криптовалютное мошенничество` vs `мошенничество с криптовалютой` (the misconceptions DocLink). uk: `Як зберігати`/`зберегти`, `онлайн`/`в інтернеті`, `розіграшів`/`роздач`. vi: `phishing` rendered `lừa đảo` (the word for `scam`) in 6 values. Check: count each term variant per namespace (`node` over the four JSON files, one regex per term) before reading prose; compare every DocLink text in `scams.md` and `misconceptions` with the matching JSON title.

### 148. Glosses and abbreviations added in parentheses where English is a bare lowercase term (CRITICAL -- pipeline, confirmed PR #20149, ru uk vi sw)

`pathway-online-description` / `scams-pathway-online-description`: `ключей доступа (passkeys)` (ru uk), `mã khóa (passkey)` (vi, 2 values), `scams-poisoning-title` `Підміна адрес (Address poisoning)` (uk), `video feki za AI (deepfake)` (sw). English has `passkeys`, `Address poisoning`, `deepfake` bare. `stripRunAbbreviations` (#142) only drops 2-6 capital abbreviations, so lowercase English glosses survive. `page-community-support-bridge-tokens` (English unchanged, `layer 2` with no abbreviation) went from `(l2)` to `(L2)` in id ru sw uk vi: the casing fix is the run touching an unchanged key, and the added `(L2)` is the same drift as #112/#142. Left a gloss only where English itself keeps the term in parentheses (`pig butchering`, `Permit`).

### 149. Unchanged English retranslated in incremental markdown and JSON (CRITICAL -- pipeline, confirmed PR #20149, id ru sw tr uk vi; extends #136-#138)

`roadmap/security/quantum-resistance`: the four PQ table rows (`I*`, `J*`, `L*`, `M*`) and `summaryPoints[2]` came back reworded in ru uk (`кошелька` to `кошельков`, `Прекомпиляции` to `Прекомпилы`, `подписей PQ` to `PQ-подписей`), tr sw vi id (`hợp đồng biên dịch sẵn` to `biên dịch trước (precompile)`); `roadmap/security`: the quantum paragraph, the `ExpandableCard` title (`мой ETH` to `мои ETH`), a bullet in vi and sw; `scams.md`: 2-5 unchanged lines per locale (`последующих` to `повторных`, `Bất cứ ai` to `Bất kỳ ai`); `misconceptions`: frontmatter `title`/`description` gained quotes in ru tr uk vi. 32 lines restored to dev with a `difflib` pass (old English at `b7ee6bce98` / `64257b13ba` vs new English, equal blocks taken from dev). ru and uk quantum-resistance have one extra dev line, so the line map needs a manual offset there.

### 150. Heading `Learn to spot other scams` translated as `types of scams to watch` (CRITICAL -- confirmed PR #20149, id ru sw tr uk vi)

`scams.md` `{#scam-types}`: id `Jenis penipuan yang harus diwaspadai`, ru `Виды мошенничества, которых следует остерегаться`, sw `Aina za utapeli za kuangalia`, tr `Dikkat edilmesi gereken dolandırıcılık türleri`, vi `Các loại lừa đảo cần chú ý` (a list label, where English is an instruction that introduces the DocLink). Fixed to an imperative in each locale.

### 151. Small slips in the new `/security` namespaces (WARNING -- confirmed PR #20149)

`ETH2` re-cased to `Eth2` (id ru sw tr uk, one token name, `page-security-scams-upgrades-description-1` and `page-security-future-scam-description`; vi kept it); ru straight quotes `"..."` in 12 `scams` values where the rest of the file uses `«»`, `Втеревшись` for `Втершись`, spelled-out `one`/`two`/`six` turned into digits (`1 веб-сайт`, `минимум 2`, `из 6 слов`); sw resource titles translated (`Kujilinda dhidi ya Ufuatiliaji`, `Usalama katika Sanduku`) and vi `Tự vệ trước sự giám sát` for the proper titles `Surveillance Self-Defense` / `Security in a Box` (id ru tr uk kept English); tr `ağı saldırıya uğraması` (wrong case), `ETH, token'larınızı` (missing `'nizi`), `Token`/`Sözleşme` capitalized mid-sentence in 13 `scams.md` lines; vi `đã chung cuộc nó` (finalized, no object); sw `Tovuti feki za kufua` for `mint`. Check: `ETH2` and every `(` gloss in the pathway cards, resource titles in `*-reference-*`, and DocLink text, once per locale.

### 152. Indic: new security namespaces split one term across the four batches, and the incremental run re-sends neighbours of changed lines (CRITICAL -- confirmed PR #20149, bn hi mr ta te)

The four new `page-security*` namespaces and `community/support/scams` are translated in separate batches, so one English term got two renderings inside a locale: recovery phrase hi `रिकवरी फ़्रेज़` x5 beside `रिकवरी वाक्यांश` x22 (the wallets pages and glossary alias use `वाक्यांश`), mr `रिकव्हरी फ्रेज` x24 beside `रिकव्हरी वाक्य` (wallets pages), te `రికవరీ ఫ్రేజ్` x13 beside `రికవరీ పదబంధం` (wallets pages); scam hi `घोटालेबाज़`/`घोटाला` in `page-security-online` beside `स्कैमर`/`स्कैम` in the other three, mr the same split between `page-security`/`-online` (`घोटाळा`) and `-ethereum`/`-scams` (`स्कॅम`); AI as `AI` in 8 to 15 values and spelled out in `page-security-ethereum` (hi `एआई`, bn `এআই`, mr `एआय`, ta `செயற்கை நுண்ணறிவு` x4, te `కృత్రిమ మేధ` x3); ta passkey `நுழைவுவிசை` (glossary) beside `பாஸ்கீ`; hi `टू-फ़ैक्टर` (nukta) x4 beside dev's `टू-फैक्टर` (43). Slips: bn `কি (keys)` for `কী` (x3), mr `The walkaway test` left as `(The walkaway test)` gloss in the title, mr/ta `cryptographic curve`/`Curve` left English in `page-apps-security-*`, link text `faucets` left English in hi bn mr ta `scams/index.md` (te already `ఫాసెట్‌ల`; glossary hi `फॉसेट`, bn `ফসেট`, mr `फॉसेट्स`, ta `பாசெட்`), te organization and author names transliterated (`ఎలక్ట్రానిక్ ఫ్రాంటియర్ ఫౌండేషన్`, `ట్రాయ్ హంట్`, `యూరోపోల్`, `మోసాన్ని నివేదించండి` for `Report Fraud`) where the other four keep them Latin, Latin back-glosses `(keys)`, `(red flags)`, `(alias)`, `(bug bounty)`, `(fork)`. Incremental drift: `scams` steps 3 and 128 to 132 (English unchanged, next to the rewritten recovery-scams text) reworded in all five; `misconceptions` frontmatter `title`/`description` gained YAML quotes in all five; `quantum-resistance` table rows `I*`/`J*`/`L*`/`M*` (English unchanged, only the header and last row changed) reworded in all five (mr `प्रमाणक` to `व्हॅलिडेटर्स`, te `సంతకం` to `సంతక`); `roadmap/security` bn line 60, hi `ExpandableCard` title (`मेरा` to `मेरे`), ta heading (`மிகவும் திறமையான` dropped `மிகவும்`), te 8 lines; `page-community-support-bridge-tokens` (English unchanged) `(l2)` to `(L2)` in all five. Check: per-term frequency across the four namespaces and `scams/index.md` per locale (recovery phrase, scam, AI, passkey), `git diff 64257b13ba origin/dev` on each English file and line-compare the unchanged lines against dev. Fix: pick the wallets-page and glossary form, restore dev lines, keep new content lines as translated.

### 153. Latin (cs de es fr it pl pt-br): the four new `/security` namespaces split second-person register, pronoun case and the title of one page across the batches (CRITICAL -- confirmed PR #20149)

Same cause as #145-#147: each namespace is translated in its own batch. de `page-security-ethereum.json` came back in `du` while `page-security`, `-online`, `-scams`, `scams.md` and `quantum-resistance` use `Sie` (68 values rewritten to `Sie`); es `page-security-online.json` came back in `usted` while the other three namespaces and `page-apps` are `tú` (61 values to `tú`; `scams.md` stays `usted` as on dev); pl `page-security.json` wrote `twoje`/`ci`/`cię` lowercase while the siblings and dev capitalize `Twoje`/`Ci`/`Cię` (22 words). The same English title also came back in two or three renderings between the hub pathway card, the page `title`/`meta-title`, the CTA and `community-support`: `How to keep your crypto safe` (cs `fráze pro obnovení` vs `obnovovací fráze` in 5 values; de `So bewahren Sie`/`Wie man`/`Wie du`; es `seguras`/`a salvo`; fr `votre crypto`/`vos cryptos`/`Comment sécuriser`; it `tenere`/`mantenere`; pl `Jak dbać o bezpieczeństwo`/`Jak chronić`; pt-br `suas cripto seguras`/`sua cripto segura`), `How to spot crypto scams` (de `So erkennen`/`Wie man`, es `de cripto`/`cripto`, it `individuare`/`riconoscere`, pl `rozpoznawać`/`rozpoznać`, pt-br `golpes cripto`/`golpes de cripto`) and `How to identify scam tokens` (it `truffa` vs dev `truffaldini`, pl `oszukańcze` vs dev `fałszywe`, de `identifizieren` vs dev `erkennen`). `scammer` also split inside one locale (fr `escroc` in three namespaces, `arnaqueur` in `scams`; `escroqueries` vs `arnaques`). **Check:** per-locale frequency of second-person forms per namespace, and a diff of the pathway-card, `*-title`, `*-cta` and `*-reference-*` values against each other and against the `DocLink` text in `scams.md`. **Fix:** the form the hub and dev use; do not rewrite `scams.md` register.

### 154. Passphrase and seed phrase share one word; passphrase left in English or rendered with the seed-phrase term (CRITICAL -- confirmed PR #20149, fr pt-br)

fr `page-security-online.json` rendered `passphrase` as `phrase secrète`, and `phrase secrète` is also the ETHGlossary seed-phrase term the ethereum namespace names as an alias (`également appelée phrase secrète`); pt-br did the same with `frase secreta` (also the seed-phrase alias there). A reader cannot tell a master password from the wallet backup. Fixed to `phrase de passe` and `frase-senha`. es/it/pl/de/cs already use a distinct term (`frase de contraseña`, `passphrase`, `hasło`, `Passphrase`, `přístupová fráze`). Also in these locales: `ETH2` re-cased to `Eth2` in the hub and/or `scams` (ETHGlossary spelling; English writes `ETH2`, restored in all seven); es `passkeys` left English in `scams` pathway description; it `Furto d'identità` (identity theft) for `Impersonation`, `impersonificazione`, `crittografia a prova di quantistica`, `ripristino` for `ripristinino`; es `detuvieron brevemente a la red de finalizar`; cs `deposit note` left English in `page-apps`; de straight quotes `"zur Sicherheit"` in a file that uses `„...“`; pl gendered `zdecydowałeś`/`wszedłeś`/`Zostałeś` (generic masculine, left); English glosses added in parentheses on headings and values (cs `(drainers)`, `(permit)`, `(giveaways)`; pl `(permits)`, `(dust)`, `(claim)`; it `(drainer)`, `(dust)`, `(clipboard)`; es `(pig butchering)`; left, #148).

### 155. Latin: incremental run rewords unchanged table rows, card titles, frontmatter quoting and a `(l2)` value (CRITICAL -- pipeline, confirmed PR #20149, all seven; extends #149 and #136-#138)

On dev-unchanged English: `quantum-resistance` table rows `I*`/`J*`/`L*`/`M*` reworded in 9 files (de 3 rows, it 2, pt-br 2, cs/es/fr/pl 1 each), cs/es/pl summary points 1 and 3; `roadmap/security` `ExpandableCard title` (cs `Mohou mi dnes ... mé ETH`, es `mis ETH`, pt-br `Os computadores`, pl `dziś`), pl heading `wydajniejszy` and a whole paragraph (line 56, `Obecnie żaden komputer kwantowy` to `Żaden komputer kwantowy nie jest dziś`), pt-br `ButtonLink` `resistência` without `a` and `O FOCIL` to `FOCIL`, it heading `Tappe fondamentali` to `Traguardi`; `scams.md` 2-4 paragraphs per locale (`Jakmile zaplatíte`, `Chiunque prometta questo`, `Sécuriser` to `Sécurisez`, `corretoras (exchanges)` dropped, `token truffaldini` to `token truffa`, pl `(recovery scams)` added); `misconceptions` frontmatter `title`/`description` re-quoted in all seven (YAML re-serialization); `page-community-support-bridge-tokens` `(l2)` to `(L2)` in cs es fr it pt-br. All restored from dev. **Check:** `git diff -U0 origin/dev -- <file>` against `git diff -U0 <previous English commit> origin/dev` on the English file, and line-compare the unchanged lines (the pipeline's own incremental fix #149).

### 156. `ExpandableCard` title with a nested quoted term comes back with a stray `>` and newline; "hardness assumptions" rendered `Solidity` (CRITICAL -- pipeline, confirmed PR #20149, `roadmap/security/ai-resilience`, fr ru uk ar)

English `title="Does 'post-AI' mean Ethereum is safe from any future AI?"` came back in fr, ru and uk as `title="« post-IA >` + newline + ` signifie-t-il ...?"` (the closing `»` became `>`, then a line break inside the attribute; L104-105 in each file). It compiles, but the card title renders with a `>` and a line break. es and it used `&quot;`, the other 17 kept single quotes. Latent risk: `COMPONENT_WITH_CHILDREN_RE` in `lib/llm/content-normalizer.ts` L375-376 reads the attribute string with `[^>]*`, so a `>` inside a title truncates it on the next incremental parse. ar quote block: `hardness assumptions` came back `افتراضات Solidity` (a brand name where English has none). **Check:** `grep -L '^<ExpandableCard title=".*" eventCategory=.*">$'` over the page's translations (a title line that does not end the tag is corrupt), and grep each quoted English block for Latin product names English lacks. The same page left `post-AI` English inside the title in 8 locales (bn id mr sw ta te ur vi) while the body translated it; made consistent with the body.

### 157. New single-page full translation repeats #113/#141, #123/#146 and #148 (CRITICAL -- confirmed PR #20149, `roadmap/security/ai-resilience`)

`Keccak-256` (the page's one algorithm name, 3 uses in prose, link text and the source title) came back transliterated in 10 of 22 locales from the ETHGlossary form (ar `كيكاك-256`, bn `কেক্যাক-২৫৬` with native digits, hi mr `केकाक-256`, ja `ケチャック・256`, ko `케착-256`, ta `கெக்காக்-256`, te `కేకాక్-256`, uk `Кеччак-256`, ur `کیچاک-۲۵۶`); restored to Latin (ur in a `dir="ltr"` span). English dates stayed English in ar and ur (`December 2026` x2, `January 2027`, `December 2, 2026`, in `<span dir="ltr">`); ur also left the quoted `"post-quantum"`/`"post-AI"` and the `CISA, NSA and ONCD` source label in English. Latin glosses added where English is bare: hi `(hardening)`, mr `(specification)` `(technical debt)` `(delegations)`, ko `(hardening)` `(hash-based cryptography)` `(post-quantum)` `(post-AI)`, de `(Recovery Phrase)`, ur `(specification)`, cs uk `(bug bounty)`. de used `du` against `Sie` in the three sibling roadmap pages and all four `page-security*.json` (#153 again, 8 sites incl. the heading); zh-tw used `用戶端` (5) against `客戶端` (945 on the tree). Also: te `ship` rendered `రవాణా చేయడానికి` (transport), mr `सहामाही` gender (`चे पहिले` for `ची पहिली`), bn `কমিটমেন্ট` for the general noun `commitment` (the glossary term is the cryptographic one), id/sw upgrade and assumption words off the tree (`pemutakhiran` vs `peningkatan`, `sasisho`/`mawazo` vs `uboreshaji`/`dhana`). **Check:** `grep` every locale for the glossary transliteration of each Latin algorithm and tool name on the page, month names inside spans, and `\([A-Za-z -]{4,}\)` in locales whose script is not Latin.

### 158. Indic: incremental run rewords unchanged prose and re-spells settled terms in the changed lines (CRITICAL -- pipeline, confirmed PR #20158, bn hi mr ta te)

On a 3-line English edit (FOCIL declined for Hegota) the run rewrote every line it touched, not the changed sentence: all five locales (BALs, frame-transaction and security-page sentences, `/roadmap/privacy/` lines 50-120, `ExpandableCard` titles, te `## క్వాంటం నిరోధకత` heading, lines 88-92 of te `security` that English never touched), and te `building-on-ethereum-in-2026` lines 3 34 44 60 70 82 84 88 (only `l1` to `L1`, #53). Term drift inside the touched lines: ta `validator` `சரிபார்ப்பாளர்கள்` to `மதிப்பீட்டாளர்கள்` (evaluators; ETHGlossary `சரிபார்ப்பான்`), ta `core developers` `மைய உருவாக்குநர்கள்` against the tree's `முக்கிய உருவாக்குநர்கள்`, ta `மேம்படுத்தல்` to `மேம்பாடு` (development) in `hegota/index.md` (5 sites), ta FOCIL name `சேர்ப்புப் பட்டியல்கள்` to `சேர்த்தல் பட்டியல்கள்`, te FOCIL name `ఫోర్క్-ఛాయిస్ ఎన్‌ఫోర్స్డ్ ఇన్‌క్లూజన్ లిస్ట్స్` to `ఫోర్క్-ఎంపిక అమలు చేయబడిన చేరిక జాబితాలు`, te `క్వాంటం` (60+ on the tree, 0 `క్వాంటమ్`) to `క్వాంటమ్` in new text, hi `सत्यापनकर्ता` to `वैलिडेटर्स`, bn/mr/hi/te `hegota/index.md` switching native-script `হেগোটা` / `हेगोटा` / `హెగోటా` to Latin `Hegotá` inside a page whose title and headings use the native form, and mr heading `## हेगोटामध्ये आणखी काय आहे {#scope}` to `## Hegotá मध्ये ...`. Stale label: bn `## প্রধান বৈশিষ্ট্য: FOCIL` kept for English's now plain `## FOCIL`. Restored dev's line and re-applied only the changed English sentence. **Check:** `git diff --word-diff=plain -U0 origin/dev...HEAD` per file and map each changed run to an English change; grep the locale for the tree's form of validator, core developers, upgrade and quantum before accepting a new spelling.

### 159. Unchanged list items, a table, a trailing space and the final newline rewritten next to a small English edit (CRITICAL -- pipeline, confirmed PRs #20197, #20213, all locales)

`community/get-involved` lost one job-board link and every locale's other link labels were reworded (de `[ethereum.org Jobs]` to `[Jobs bei ethereum.org]`, zh-tw `職缺看板` to `徵才看板`); `contributing/adding-wallets` gained one item and the unchanged last item of the list lost its trailing space and got `(l2)` to `(L2)`; `developers/tutorials/secret-state` gained a warning and the unchanged intro paragraphs and tool table were retranslated in bn de te ur zh zh-tw; `latest/privacy-apps-on-ethereum` gained a final newline dev did not have in every locale.

**Pipeline fix (queue 67):** the length-ratio check skips tables (mostly names, numbers and alignment padding), so secret-state's paragraphs and table are kept. `keepCommittedText` now finishes every incremental output, through `finishOutput`, which main.ts and the identity sweep share: it pairs lines with the locale ignoring trailing whitespace, puts the locale's bytes back on cosmetic differences, and keeps the locale's final-newline state unless English changed its own. A name item (only link labels and numbers, the locale's byte-identical to English's once RTL `<span dir="ltr">` wrappers are removed) holds nothing of a neighbour, so it skips the swap test, and it may stay English when every label spells the last two labels of its own link's host, alone or with its TLD (`[Web3 Army](https://web3army.xyz/)`, `[GitHub](https://github.com/...)`; not `[Web3 Jobs](https://web3.career)` or `[Foundry book](https://book.getfoundry.sh/)`). **Not fixed:** get-involved's link list. A word left in an English label (`jobs`) and missing from a translated sibling could be a moved clause, so the stray-word check still withholds the list and its items go to the model in most locales, as on dev. Review showed every relaxation tried (pinned units skipping the proof, words inside labels excused, reworded or longer name labels) letting a merged sentence ship twice. Replayed with an echo model, adding-wallets, secret-state and privacy-apps-on-ethereum differ from the locale only in the changed English unit in all 24 locales; get-involved keeps what dev kept. **Check:** diff each touched page against dev; a unit whose English changed, and on get-involved the jobs list, is the model's reply.
