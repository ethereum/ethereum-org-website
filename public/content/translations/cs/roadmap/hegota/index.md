---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá je upgrade Etherea plánovaný po Glamsterdamu. Přečtěte si o rámcových transakcích, které umožňují účtům přijímat nové typy podpisů, a o dalších dosud naplánovaných změnách."
lang: cs
template: upgrade
---

Hegotá je aktualizace sítě [Etherea](/), u které se očekává, že bude následovat po aktualizaci [Glamsterdam](/roadmap/glamsterdam/). Její název vznikl spojením slov „Bogotá“ (aktualizace exekuční vrstvy, pojmenovaná po předchozím místě konání konference Devcon) a „Heze“ (aktualizace vrstvy konsensu, pojmenovaná po hvězdě).

Hegotá je v rané fázi plánování. Dosud jsou naplánovány čtyři změny, v čele s rámcovými transakcemi, ale plný rozsah a data aktivace ještě nebyly stanoveny.

V [aktualizaci z 8. prosince](https://blog.ethereum.org/2026/12/08/pqai-2) Nadace Ethereum uvedla, že upřednostňuje zacílení na první čtvrtletí roku 2027 pro Hegotá na Mainnetu, aby přinesla postkvantovou ochranu do exekuční vrstvy Etherea. Samostatný návrh na postkvantovou ochranu na vrstvě konsensu ve stejném čtvrtletí se stále vyvíjí. Jedná se o cíle, nikoli o potvrzená data aktivace.

## Rámcové transakce {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Rámcové transakce (Návrh na vylepšení Etherea (EIP-8141)) umožňují [účtu](/glossary/#account) samostatně rozhodnout, co se počítá jako platná transakce, místo toho, aby protokol trval na jednom pevném schématu podpisu.

Dnes je každá transakce autorizována stejným způsobem: jedním podpisem z jednoho klíče. [Účty chytrých kontraktů](/roadmap/account-abstraction/) to obcházejí směrováním transakcí přes dodatečnou infrastrukturu, což stojí gas a přidává pohyblivé části, které mohou selhat.

Rámcová transakce přesouvá tuto kontrolu do samotného účtu. Účet spouští svou vlastní ověřovací logiku, takže funkce, které v současnosti potřebují tuto dodatečnou infrastrukturu – sociální obnova, limity útraty, vyžadování několika schválení, možnost nechat někoho jiného zaplatit gas – se stávají věcmi, které protokol podporuje přímo.

Protože si účet volí svá vlastní pravidla, může si také zvolit schéma podpisu, které by kvantový počítač nedokázal prolomit. To z tohoto návrhu činí krok směrem ke [kvantové odolnosti](/roadmap/security/#quantum-resistance) a také k lepším peněženkám.

## Další naplánované změny {#other-scheduled-changes}

- **Registrace postkvantových klíčů (EIP-8483)**: Umožňuje [validátorům](/glossary/#validator) a tvůrcům bloků zaregistrovat kvantově odolný veřejný klíč před budoucím přechodem na postkvantové podpisy. Samotná registrace klíče nic neaktivuje.
- **Žádné nové 0x00 validátory (EIP-8365)**: Zastavuje vytváření nových validátorů s původním `0x00` [pověřením k výběru](/staking/withdrawals/). Po upgradu vklad, který by jej vytvořil, validátor nevytvoří a hlavní vývojáři [se shodli, že jeho ETH bude spáleno](https://forkcast.org/calls/acdc/193/). Stávající `0x00` validátory nadále fungují a stále mohou aktualizovat svá pověření.
- **Úklid Beacon chainu (EIP-8015)**: Odstraňuje stará pole vkladů a `eth1data` z Beacon chainu, která již nejsou potřeba od doby, kdy se vklady přesunuly do protokolu v upgradu [Pectra](/roadmap/pectra/).

## Co dalšího je v Hegotá {#scope}

Plný rozsah ještě není stanoven. Hlavní vývojáři [mají za cíl jej dokončit v prosinci 2026](https://forkcast.org/calls/acde/250/). Stav každého návrhu najdete ve zdrojích níže.

Mezi návrhy, o kterých se v současnosti uvažuje pro zahrnutí, patří EIP-3298, EIP-4758, EIP-5920, EIP-7668, EIP-7709, EIP-7906, EIP-7979, EIP-8077, EIP-8116, EIP-8131, EIP-8148, EIP-8151, EIP-8163, EIP-8250, EIP-8253, EIP-8272, EIP-8279, EIP-8298 a EIP-8360. To, že se o návrhu uvažuje, znamená, že týmy klientů návrh vyhodnocují, nikoli že bude v Hegotá vydán.

## FOCIL {#focil}

Seznamy zahrnutí vynucené volbou forku (FOCIL, neboli EIP-7805) byly navrženy jako hlavní tahák vrstvy konsensu pro Hegotá. Hlavní vývojáři [odmítli FOCIL pro Hegotá 10. prosince 2026](https://forkcast.org/calls/acdc/193/) poté, co jeho zastánci stáhli svou podporu, takže již není součástí tohoto upgradu.

FOCIL je o [odolnosti vůči cenzuře](/roadmap/security/#censorship-resistance): zajišťuje, že se platná transakce dostane do bloku, i když by ji lidé tvořící bloky raději vynechali. Toto rozhodnutí by se rozložilo mezi mnoho validátorů. Výbor by navrhl seznam transakcí, které by měly být zahrnuty, a pravidla protokolu by zavazovala tvůrce bloku tyto seznamy respektovat.

## Další čtení {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota) — živý stav každého návrhu
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081)
- [Technická specifikace EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)
- [Technická specifikace EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)
- [Technická specifikace EIP-7805](https://eips.ethereum.org/EIPS/eip-7805)
- [Plán vývoje Etherea](/roadmap/)
