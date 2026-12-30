---
title: "Hegotá: od jednoho upgradu k několika"
metaTitle: "Hegotá: revidovaný plán pro Heze, Izar a Bogotu"
description: "Hegotá byl původní plán pro jediný upgrade Etherea kombinující Heze a Bogotu. Podívejte se, proč hlavní vývojáři tuto práci rozdělili a co mají Heze, Izar a Bogota přinést."
lang: cs
template: upgrade
---

Hegotá byl původně plánován jako jediný upgrade sítě [Ethereum](/) kombinující Heze a Bogotu. Dne 29. prosince 2026 se hlavní vývojáři [dohodli na oddělení registrace klíčů validátorů od frame transakcí](https://forkcast.org/calls/acde/252/), aby validátoři mohli přejít jako první. Revidovaný plán se skládá z Heze a doprovodného upgradu exekuční vrstvy, po kterém následuje Izar a později Bogota.

Název „Hegotá“ kombinoval „Heze“ (upgrade vrstvy konsensu, pojmenovaný po hvězdě) a „Bogota“ (upgrade exekuční vrstvy, pojmenovaný po předchozím místě konání Devconu). Nyní popisuje původní plán, nikoli nadcházející aktivaci v síti. Všechny tyto upgrady by měly přijít po [Glamsterdamu](/roadmap/glamsterdam/), který je naplánován pro Mainnet na 26. ledna 2027.

## Revidovaný plán {#stages}

1. **Heze s doprovodným upgradem exekuční vrstvy**: umožňuje validátorům a tvůrcům bloků [zaregistrovat postkvantové klíče](#heze). Doprovodný fork zatím nemá název. Není stanoveno žádné datum pro Mainnet: [Forkcast](https://forkcast.org/upgrade/heze/) odhaduje první čtvrtletí roku 2027 jako pracovní odhad, nikoli jako rozhodnutí.
2. **Izar**: [převádí validátory na postkvantové podpisy](/roadmap/security/quantum-resistance/#timeline) s prozatímním designem zvaným PQ Orbit. Pravděpodobně změní pouze vrstvu konsensu. Není stanoveno žádné datum pro Mainnet: [Forkcast](https://forkcast.org/upgrade/izar/) také odhaduje první čtvrtletí roku 2027, po Heze, jako pracovní odhad.
3. **Bogota**: přináší [frame transakce](#frame-transactions) a související změny účtů na exekuční vrstvu. Na hovoru z 29. prosince si hlavní vývojáři ponechali pracovní cíl na konec prvního čtvrtletí nebo začátek druhého čtvrtletí roku 2027. Nejedná se o potvrzené datum. Očekává se odpovídající upgrade vrstvy konsensu, ale jeho název a obsah nejsou stanoveny.

## Změny plánované pro Heze a jeho doprovodný upgrade {#heze}

Registrace postkvantového klíče (EIP-8483) vyžaduje změny na obou vrstvách a je to jediný EIP plánovaný pro doprovodný upgrade exekuční vrstvy. Ostatní změny jsou na vrstvě konsensu.

- **Registrace postkvantového klíče ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483))**: Poskytuje [validátorům](/glossary/#validator) a tvůrcům bloků způsob, jak zaregistrovat postkvantové klíče dříve, než budou potřeba. Jde o přípravu, nikoli o samotný přechod: registrace klíče nemění způsob, jakým dnes kdokoli podepisuje.
- **Žádné nové 0x00 validátory ([EIP-8365](https://eips.ethereum.org/EIPS/eip-8365))**: Zastavuje vklady před vytvářením nových validátorů s původním `0x00` [pověřením k výběru](/developers/docs/consensus-mechanisms/pos/withdrawal-credentials/). Pravidlo platí při zpracování vkladu, takže se vztahuje i na vklady, které stále čekají při aktivaci upgradu. Podle současné specifikace nelze ETH v odmítnutém vkladu získat zpět. Stávajících `0x00` validátorů se to netýká: mohou nadále validovat, přijímat navýšení a přejít na pověření k výběru na exekuční vrstvě.
- **Úklid Beacon chainu ([EIP-8015](https://eips.ethereum.org/EIPS/eip-8015))**: Odstraňuje stará pole vkladů a `eth1data` z Beacon chainu, která již nejsou potřeba od doby, kdy se vklady přesunuly do protokolu v [Pectra](/roadmap/pectra/).

### Kdo registruje klíč {#registration}

Zahrnuty jsou dvě role a mohou patřit různým lidem:

- **Operátor** provozuje validátor a připravuje nový postkvantový klíč.
- **Správce adresy pro výběr** autorizuje registraci. Musí být odeslána z adresy v pověření k výběru validátoru.

Validátoři s pověřením k výběru `0x01` nebo `0x02` se mohou zaregistrovat. Validátoři, kteří mají stále pověření `0x00`, musí nejprve přejít na pověření k výběru na exekuční vrstvě.

O tom, co se stane s validátory, kteří se nezaregistrují, rozhoduje Izar, nikoli Heze. [Současný návrh Izar (EIP-8558)](https://eips.ethereum.org/EIPS/eip-8558) by udržel validátor aktivní pouze tehdy, pokud má finalizovanou registraci nebo platnou konsolidaci do jiného validátoru. Ostatní by byli ukončeni. Ukončený validátor s pověřením `0x00` nemá žádnou adresu pro výběr, takže jeho prostředky by zůstaly uzamčeny. Uzávěrka registrace a pravidla pro pozdní registraci jsou stále otevřené.

Registrace ještě není spuštěna. [Zkontrolujte upozornění pro validátory](/staking/#validator-notice).

## Frame transakce, plánované pro Bogotu {#frame-transactions}

<EipTag upgrade="bogota" id={8141} />

Frame transakce (EIP-8141) zavádějí typ transakce, který odděluje kroky kontroly autorizace, schválení platby za gas a provedení požadovaných akcí.

Většina účtů na Ethereu dnes při odesílání transakcí spoléhá na podpis z jednoho soukromého klíče. [Abstrakce účtu](/roadmap/account-abstraction/) již uživatelům umožňuje přijmout flexibilnější pravidla peněženky prostřednictvím chytrých kontraktů a dalších nástrojů. Frame transakce na této práci staví tím, že umožňují účtům definovat, jak jsou transakce schvalovány a jak jsou v rámci protokolu placeny poplatky.

To dává vývojářům peněženek větší flexibilitu při podpoře funkcí, jako je rotace klíčů, vícenásobná schválení, dávkování akcí a placení transakčních poplatků jménem uživatelů. Poskytuje to také cestu pro účty k přijetí schémat podpisů navržených tak, aby odolávaly kvantovým útokům.

Stávající peněženky a transakce se po aktivaci Bogoty nestanou automaticky kvantově odolnými. Účty se musí k této možnosti přihlásit, peněženky budou muset podporovat nový typ transakce a mechanismy migrace a aplikace, které spoléhají na původní podpis účtu, mohou vyžadovat změny. Pro širší přechod sítě viz [postkvantový plán Etherea](https://pq.ethereum.org/plan/).

## Další změny plánované pro Bogotu {#other-scheduled-changes}

Přijetí nového typu podpisu a vyřazení starého klíče jsou samostatné kroky. Původní klíč účtu lze použít v transakcích a v kontraktech, které kontrolují podpisy, a každá cesta má svůj vlastní návrh.

- **Vyřazení původního klíče účtu ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Umožňuje účtu, který používá delegovaný kód peněženky, trvale vypnout pravomoc jeho původního klíče odesílat transakce, přičemž si stále zachovává možnost tuto delegaci aktualizovat.
- **Omezení obnovy starých podpisů ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Mění způsob, jakým funkce protokolu pro obnovu podpisu (`ecrecover`) zachází s migrovanými účty, takže jejich staré klíče nemohou nadále autorizovat akce v aplikacích, které na ni spoléhají. Kontrakty s vlastním kódem pro ověření podpisu nejsou zahrnuty a vyžadují samostatnou pozornost.
- **Rezervace instrukce EVM ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Rezervuje kód instrukce pro rozšíření používaná sítěmi EVM mimo Ethereum Mainnet. Na Mainnet nepřidává žádné nové chování.

Další návrh, VOUCH ([EIP-8565](https://eips.ethereum.org/EIPS/eip-8565)), by umožnil migrovanému účtu schválit jednotlivé podpisy pro kontrakty, které přijímají pouze `ecrecover`. Testuje se na devnetu, ale není potvrzen pro upgrade.

### Co se stane se SELFDESTRUCT {#selfdestruct}

Tato změna neodstraňuje `SELFDESTRUCT`. Hlavní vývojáři [upustili od plánu na jeho deaktivaci](https://forkcast.org/calls/acde/252/) (EIP-4758) v tomto upgradu. Místo toho [návrh EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) přidává jedno užší pravidlo, které není aktivní: pokud účet odesílající frame transakci zavolá `SELFDESTRUCT`, ponechal by si svou nonce, kód a úložiště, zatímco jeho zůstatek by stále přešel na příjemce. Každý jiný účet by se choval stejně jako dnes.

## Rozhodnutí o rozsahu a testování {#scope}

Starší zdroje stále popisují Hegotá jako jeden upgrade, včetně [Hegotá meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081), který předchází rozhodnutí z 29. prosince. Tam, kde se liší od [revidovaného plánu](#stages), je hovor hlavních vývojářů aktuálnější. Forkcast nyní sleduje [Heze](https://forkcast.org/upgrade/heze/), [Izar](https://forkcast.org/upgrade/izar/) a [Bogotu](https://forkcast.org/upgrade/bogota/) jako samostatné upgrady.

Na [hovoru All Core Devs Execution ze 17. prosince 2026](https://forkcast.org/calls/acde/251/) hlavní vývojáři naplánovali EIP-7851, EIP-8151 a EIP-8163 a odmítli většinu ostatních kandidátů, včetně návrhu na prahovou hodnotu pro sweep validátorů (EIP-8148) a dvou změn EVM z bezpečnostní kontroly Glamsterdamu (EIP-8455 a EIP-8456). O dalších ověřovatelích podpisů se stále diskutuje a nejsou ve výchozím nastavení zahrnuti. Hlavní vývojáři navrhli zmrazení specifikace Bogoty kolem workshopu ve dnech 16.–18. ledna 2027.

První společný devnet exekuční vrstvy a vrstvy konsensu (hegota-devnet-0) [byl spuštěn 14. prosince 2026](https://forkcast.org/calls/acdt/107/). Testuje frame transakce, registraci postkvantového klíče, úklid Beacon chainu, změnu `0x00` validátorů, EIP-7851 a EIP-8151. Druhý, [hegota-devnet-1](https://dora.hegota-devnet-1.ethpandaops.io/), byl spuštěn 29. prosince 2026. Oba byly pojmenovány před změnou plánu.

Naplánované funkce jsou aktuálním plánem. Během testování před aktivací se mohou ještě změnit.

## FOCIL {#focil}

Fork-choice enforced inclusion lists (FOCIL, EIP-7805) byly dříve navrženy jako hlavní funkce vrstvy konsensu pro Hegotá ke zlepšení [odolnosti proti cenzuře](/roadmap/security/#censorship-resistance). Hlavní vývojáři [odmítli FOCIL pro Hegotá 10. prosince 2026](https://forkcast.org/calls/acdc/193/) poté, co jeho zastánci stáhli podporu pro jeho zahrnutí do tohoto upgradu.

## Další čtení {#further-reading}

- [Hovor All Core Devs Execution #252](https://forkcast.org/calls/acde/252/) — rozhodnutí z 29. prosince 2026 o oddělení upgradů
- [Technická specifikace EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) — registrace postkvantového materiálu
- [Technická specifikace EIP-8558](https://eips.ethereum.org/EIPS/eip-8558) — PQ Orbit, návrh designu pro Izar
- [Technická specifikace EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) — Frame transakce
- Forkcast: [Heze](https://forkcast.org/upgrade/heze/), [Izar](https://forkcast.org/upgrade/izar/) a [Bogota](https://forkcast.org/upgrade/bogota/) — návrhy a milníky testování pro každý upgrade
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) — rozsah původního kombinovaného upgradu
- [Postkvantový přechod Etherea](https://pq.ethereum.org/transition/) — práce plánovaná napříč budoucími upgrady
- [Plán vývoje Etherea](/roadmap/)
