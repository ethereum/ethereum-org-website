---
title: "Průvodce bezpečnostními nástroji pro chytré kontrakty"
description: "Přehled tří různých technik testování a analýzy programů"
author: "Trailofbits"
lang: cs
tags: ["Solidity", "chytré kontrakty", "bezpečnost"]
skill: intermediate
breadcrumb: "Bezpečnostní nástroje"
published: 2020-09-07
source: Building secure contracts
sourceUrl: https://github.com/crytic/building-secure-contracts/tree/master/program-analysis
---

Budeme používat tři odlišné techniky testování a analýzy programů:

- **Statická analýza pomocí nástroje [Slither](/developers/tutorials/how-to-use-slither-to-find-smart-contract-bugs/).** Všechny cesty programu jsou aproximovány a analyzovány současně prostřednictvím různých reprezentací programu (např. graf toku řízení).
- **Fuzzing pomocí nástroje [Echidna](/developers/tutorials/how-to-use-echidna-to-test-smart-contracts/)** (nebo [Medusa](https://github.com/crytic/medusa), novějšího fuzzeru od stejného týmu). Kód je spouštěn s pseudonáhodným generováním transakcí. Fuzzer se pokusí najít sekvenci transakcí, která poruší danou vlastnost.
- **Symbolické provádění pomocí nástroje [hevm](https://hevm.dev/).** Technika formální verifikace, která překládá každou cestu provádění do matematického vzorce, nad kterým lze kontrolovat omezení. Nástroj hevm dokáže symbolicky spouštět testy ve frameworku Foundry a Echidna jej používá pro svůj `verification` [režim testování](https://github.com/crytic/echidna#testing-modes).

Každá technika má své výhody a úskalí a bude užitečná ve [specifických případech](#determining-security-properties):

| Technika | Nástroj | Použití | Rychlost | Přehlédnuté chyby | Falešné poplachy |
| ------------------ | --------- | ----------------------------- | ------- | ----------- | ------------ |
| Statická analýza | Slither | CLI a skripty | sekundy | střední | nízké |
| Fuzzing | Echidna | Vlastnosti v Solidity | minuty | nízké | žádné |
| Symbolické provádění | hevm | Vlastnosti a testy v Solidity | hodiny | žádné\* | žádné |

\* pokud jsou všechny cesty prozkoumány bez vypršení časového limitu

**Slither** analyzuje kontrakty během několika sekund, avšak statická analýza může vést k falešným poplachům a bude méně vhodná pro složité kontroly (např. aritmetické kontroly). Spusťte Slither přes CLI pro okamžitý přístup k vestavěným detektorům nebo přes API pro uživatelsky definované kontroly.

**Echidna** musí běžet několik minut a bude produkovat pouze skutečně pozitivní nálezy. Echidna kontroluje uživatelem poskytnuté bezpečnostní vlastnosti napsané v jazyce Solidity. Může přehlédnout chyby, protože je založena na náhodném průzkumu.

**Symbolické provádění** pomocí nástroje hevm provádí „nejtěžší“ analýzu. Stejně jako Echidna kontroluje uživatelem poskytnuté vlastnosti. Bude potřebovat více času na spuštění a složitý kód může způsobit vypršení časového limitu nebo vrátit neprůkazný výsledek, ale když se dokončí, může prokázat platnost vlastnosti a nebude hlásit falešné poplachy. Vestavěný nástroj kompilátoru Solidity [SMTChecker](https://docs.soliditylang.org/en/latest/smtchecker.html) je další možností formální verifikace pro kontrolu příkazů `assert`.

## Navrhovaný pracovní postup {#suggested-workflow}

Začněte s vestavěnými detektory nástroje Slither, abyste se ujistili, že se v kódu nenacházejí žádné jednoduché chyby nyní ani nebudou zaneseny později. Použijte Slither ke kontrole vlastností souvisejících s dědičností, závislostmi proměnných a strukturálními problémy. Jak kódová základna roste, použijte nástroj Echidna k testování složitějších vlastností stavového stroje. Vraťte se k nástroji Slither a vytvořte vlastní kontroly pro ochrany, které nejsou v jazyce Solidity dostupné, jako je ochrana proti přepsání funkce. Nakonec použijte symbolické provádění k cílené verifikaci kritických bezpečnostních vlastností, např. aritmetických operací.

- Použijte CLI nástroje Slither k zachycení běžných problémů
- Použijte nástroj Echidna k testování bezpečnostních vlastností vašeho kontraktu na vysoké úrovni
- Použijte Slither k psaní vlastních statických kontrol
- Použijte hevm, jakmile budete chtít hloubkové ujištění o kritických bezpečnostních vlastnostech

**Poznámka k jednotkovým testům**. Jednotkové testy jsou nezbytné pro tvorbu vysoce kvalitního softwaru. Tyto techniky však nejsou nejvhodnější k hledání bezpečnostních chyb. Obvykle se používají k testování pozitivního chování kódu (tj. kód funguje podle očekávání v normálním kontextu), zatímco bezpečnostní chyby se obvykle nacházejí v okrajových případech, které vývojáři nezvažovali. V naší studii desítek bezpečnostních auditů chytrých kontraktů [nemělo pokrytí jednotkovými testy žádný vliv na počet nebo závažnost bezpečnostních chyb](https://blog.trailofbits.com/2019/08/08/246-findings-from-our-smart-contract-audits-an-executive-summary/), které jsme našli v kódu našich klientů.

## Určování bezpečnostních vlastností {#determining-security-properties}

Abyste mohli efektivně testovat a ověřovat svůj kód, musíte identifikovat oblasti, které vyžadují pozornost. Vzhledem k tomu, že vaše zdroje vynaložené na bezpečnost jsou omezené, je pro optimalizaci vašeho úsilí důležité vymezit slabé nebo vysoce hodnotné části vaší kódové základny. S tím může pomoci modelování hrozeb. Zvažte prostudování:

- [Rychlé hodnocení rizik (Rapid Risk Assessments)](https://infosec.mozilla.org/guidelines/risk/rapid_risk_assessment.html) (náš preferovaný přístup, když je málo času)
- [Průvodce modelováním hrozeb systémů zaměřených na data](https://csrc.nist.gov/pubs/sp/800/154/ipd) (známé také jako NIST 800-154)
- [Shostackovo modelování hrozeb](https://www.amazon.com/Threat-Modeling-Designing-Adam-Shostack/dp/1118809998)
- [STRIDE](<https://wikipedia.org/wiki/STRIDE_(security)>) / [DREAD](<https://wikipedia.org/wiki/DREAD_(risk_assessment_model)>)
- [PASTA](https://wikipedia.org/wiki/Threat_model#P.A.S.T.A.)
- [Použití asercí (Assertions)](https://blog.regehr.org/archives/1091)

### Komponenty {#components}

Znalost toho, co chcete zkontrolovat, vám také pomůže vybrat správný nástroj.

Mezi široké oblasti, které jsou pro chytré kontrakty často relevantní, patří:

- **Stavový stroj.** Většinu kontraktů lze reprezentovat jako stavový stroj. Zvažte kontrolu, že (1) nelze dosáhnout žádného neplatného stavu, (2) pokud je stav platný, lze ho dosáhnout, a (3) žádný stav kontrakt neuvězní.

  - Echidna (nebo Medusa) je preferovaným nástrojem pro testování specifikací stavového stroje. Nástroj hevm pak může ověřit nejkritičtější přechody.

- **Řízení přístupu.** Pokud má váš systém privilegované uživatele (např. vlastníka, kontrolory, ...), musíte zajistit, že (1) každý uživatel může provádět pouze autorizované akce a (2) žádný uživatel nemůže blokovat akce privilegovanějšího uživatele.

  - Slither, Echidna a hevm mohou zkontrolovat správné řízení přístupu. Například Slither může zkontrolovat, že modifikátor onlyOwner chybí pouze u funkcí na seznamu povolených. Echidna a hevm jsou užitečné pro složitější řízení přístupu, jako je oprávnění udělené pouze v případě, že kontrakt dosáhne daného stavu.

- **Aritmetické operace.** Kontrola správnosti aritmetických operací je kritická. Od verze Solidity 0.8.0 je aritmetika [ve výchozím nastavení kontrolována](https://docs.soliditylang.org/en/latest/control-structures.html#checked-or-unchecked-arithmetic) a při přetečení/podtečení se vrátí zpět, ale stále musíte zkontrolovat každý blok `unchecked` a zvážit další aritmetické nedostatky, včetně problémů se zaokrouhlováním, ztráty přesnosti a chyb, které kontrakt uvězní.

  - Symbolické provádění pomocí nástroje hevm je zde nejlepší volbou. Nástroj Echidna lze použít, pokud je aritmetika mimo rozsah řešitele SMT.

- **Správnost dědičnosti.** Kontrakty v jazyce Solidity silně spoléhají na vícenásobnou dědičnost. Snadno lze zanést chyby, jako je stínící funkce, které chybí volání `super`, a nesprávně interpretované pořadí linearizace C3.

  - Slither je nástroj, který zajistí detekci těchto problémů.

- **Externí interakce.** Kontrakty spolu interagují a některým externím kontraktům by se nemělo důvěřovat. Pokud například váš kontrakt spoléhá na externí orákula, zůstane bezpečný, pokud bude polovina dostupných orákul kompromitována?

  - Echidna a hevm jsou nejlepší volbou pro testování externích interakcí s vašimi kontrakty. Použijte mock kontrakty jako náhradu za externí kontrakty, kterým nedůvěřujete.

- **Shoda se standardy.** Standardy sítě Ethereum (např. ERC-20) mají historii nedostatků ve svém návrhu. Buďte si vědomi omezení standardu, na kterém stavíte.
  - Slither, Echidna a hevm vám pomohou odhalit odchylky od daného standardu.

### Tahák pro výběr nástrojů {#tool-selection-cheatsheet}

| Komponenta | Nástroje | Příklady |
| ----------------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Stavový stroj | Echidna, hevm | |
| Řízení přístupu | Slither, Echidna, hevm | [Cvičení Slither 2](https://github.com/crytic/slither/blob/master/docs/src/tutorials/exercise2.md), [Cvičení Echidna 2](https://github.com/crytic/building-secure-contracts/blob/master/program-analysis/echidna/exercises/Exercise-2.md) |
| Aritmetické operace | hevm, Echidna | [Cvičení Echidna 1](https://github.com/crytic/building-secure-contracts/blob/master/program-analysis/echidna/exercises/Exercise-1.md), [Výukový program testování hevm Forge](https://hevm.dev/std-test-tutorial.html) |
| Správnost dědičnosti | Slither | [Cvičení Slither 1](https://github.com/crytic/slither/blob/master/docs/src/tutorials/exercise1.md) |
| Externí interakce | Echidna, hevm | |
| Shoda se standardy | Slither, Echidna, hevm | [`slither-erc`](https://github.com/crytic/slither/wiki/ERC-Conformance) |

V závislosti na vašich cílech bude nutné zkontrolovat i další oblasti, ale tyto hrubě vymezené oblasti zaměření jsou dobrým začátkem pro jakýkoli systém chytrých kontraktů.

Naše veřejné audity obsahují příklady ověřených nebo testovaných vlastností. Zvažte přečtení sekcí `Automated Testing and Verification` v následujících zprávách, abyste si prohlédli bezpečnostní vlastnosti z reálného světa:

- [0x](https://github.com/trailofbits/publications/blob/master/reviews/0x-protocol.pdf)
- [Balancer](https://github.com/trailofbits/publications/blob/master/reviews/BalancerCore.pdf)
