---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá je upgrade Etherea plánovaný po Glamsterdamu. Prozkoumejte změny plánované pro peněženky, validátory a síť a sledujte postup upgradu."
lang: cs
template: upgrade
---

Hegotá je upgrade sítě [Ethereum](/), u kterého se očekává, že bude následovat po [Glamsterdamu](/roadmap/glamsterdam/). Jeho název kombinuje „Bogotá“ (upgrade exekuční vrstvy, pojmenovaný po předchozím místě konání Devconu) a „Heze“ (upgrade vrstvy konsensu, pojmenovaný po hvězdě).

Hegotá se zaměřuje na to, aby účtům umožnila přechod na kvantově odolnou autentizaci a připravila validátory na pozdější změnu jejich podpisů. Frame transakce jsou hlavní funkcí naplánovanou pro tento upgrade. První společný devnet exekuční vrstvy a vrstvy konsensu (hegota-devnet-0) [byl spuštěn 14. prosince 2026](https://forkcast.org/calls/acdt/107/). Testování probíhá a některé části specifikace a rozsahu se stále dolaďují.

Hegotá nemá potvrzené datum aktivace na Mainnetu. Ve své [aktualizaci z 8. prosince 2026](https://blog.ethereum.org/2026/12/08/pqai-2) Nadace Ethereum podpořila vydání v prvním čtvrtletí roku 2027, aby se na exekuční vrstvu přinesla postkvantová ochrana. [Plán](/roadmap/) zobrazuje aktuální pracovní odhad z [Forkcastu](https://forkcast.org/upgrade/hegota/), který se od tohoto cíle může lišit. Přechod na postkvantové podpisy konsensu se navrhuje samostatně.

## Rámcové transakce {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Frame transakce (EIP-8141) zavádějí typ transakce, který odděluje kroky kontroly autorizace, schválení platby za gas a provedení požadovaných akcí.

Většina účtů na Ethereu dnes při odesílání transakcí spoléhá na podpis z jednoho soukromého klíče. [Abstrakce účtu](/roadmap/account-abstraction/) již uživatelům umožňuje přijmout flexibilnější pravidla peněženky prostřednictvím chytrých kontraktů a dalších nástrojů. Frame transakce na této práci staví tím, že umožňují účtům definovat, jak jsou transakce schvalovány a jak jsou v rámci protokolu placeny poplatky.

To dává vývojářům peněženek větší flexibilitu při podpoře funkcí, jako je rotace klíčů, vícenásobná schválení, dávkování akcí a placení transakčních poplatků jménem uživatelů. Poskytuje to také cestu pro účty k přijetí schémat podpisů navržených tak, aby odolávaly kvantovým útokům.

Stávající peněženky a transakce se po aktivaci Hegotá nestanou automaticky kvantově odolnými. Peněženky budou muset podporovat nový typ transakce a mechanismy migrace a aplikace, které spoléhají na původní podpis účtu, mohou vyžadovat změny. Pro širší přechod sítě viz [postkvantový plán Etherea](https://pq.ethereum.org/plan/).

## Další naplánované změny {#other-scheduled-changes}

- **Registrace postkvantového klíče (EIP-8483)**: Umožňuje [validátorům](/glossary/#validator) s pověřením k výběru na exekuční vrstvě a tvůrcům bloků zaregistrovat materiál pro postkvantovou autentizaci před budoucím upgradem konsensu. Registrace klíče nemění způsob, jakým validátoři nebo tvůrci bloků v současnosti podepisují.
- **Žádné nové 0x00 validátory (EIP-8365)**: Zastavuje vytváření nových validátorů s původním `0x00` [pověřením k výběru](/staking/withdrawals/). Podle současné specifikace by ETH vložené k vytvoření takového validátoru nebylo možné získat zpět. Stávající `0x00` validátoři mohou nadále validovat, přijímat navýšení a aktualizovat svá pověření.
- **Úklid Beacon chainu (EIP-8015)**: Odstraňuje stará pole vkladů a `eth1data` z Beacon chainu, která již nejsou potřeba od doby, kdy se vklady přesunuly do protokolu v [Pectra](/roadmap/pectra/).
- **Vyřazení původního klíče účtu ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Umožňuje účtu, který používá delegovaný kód peněženky, trvale vypnout pravomoc jeho původního klíče odesílat transakce, přičemž si stále zachovává možnost tuto delegaci aktualizovat.
- **Omezení obnovy starých podpisů ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Mění způsob, jakým funkce protokolu pro obnovu podpisu (`ecrecover`) zachází s migrovanými účty, takže jejich staré klíče nemohou nadále autorizovat akce v aplikacích, pokud kód účtu podpis nepřijme. Některé aplikace, které na této funkci závisí, mohou vyžadovat změny.
- **Rezervace instrukce EVM ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Rezervuje kód instrukce pro rozšíření používaná sítěmi EVM mimo Ethereum Mainnet. Na Mainnet nepřidává žádné nové chování.

[Jak podpisy validátorů chrání síť](/roadmap/security/quantum-resistance/#protecting-the-network)

## Co dalšího je v Hegotá {#scope}

Na [hovoru All Core Devs Execution ze 17. prosince 2026](https://forkcast.org/calls/acde/251/) hlavní vývojáři naplánovali EIP-7851, EIP-8151 a EIP-8163 a odmítli většinu ostatních kandidátů, včetně návrhu na prahovou hodnotu pro sweep validátorů (EIP-8148) a dvou změn EVM z bezpečnostní kontroly Glamsterdamu (EIP-8455 a EIP-8456). O dalších ověřovatelích podpisů se stále diskutuje a nejsou ve výchozím nastavení zahrnuti.

První devnet Hegotá testuje Frame transakce, registraci postkvantového klíče, úklid Beacon chainu, změnu `0x00` validátorů, EIP-7851 a EIP-8151.

Sledujte [Hegotá na Forkcastu](https://forkcast.org/upgrade/hegota/) pro nejnovější stav zahrnutí a milníky testování. Naplánované funkce jsou aktuálním plánem; během testování před aktivací se mohou ještě změnit.

## FOCIL {#focil}

Fork-choice enforced inclusion lists (FOCIL, EIP-7805) byly dříve navrženy jako hlavní funkce vrstvy konsensu pro Hegotá ke zlepšení [odolnosti proti cenzuře](/roadmap/security/#censorship-resistance). Hlavní vývojáři [odmítli FOCIL pro Hegotá 10. prosince 2026](https://forkcast.org/calls/acdc/193/) poté, co jeho zastánci stáhli podporu pro jeho zahrnutí do tohoto upgradu.

## Další čtení {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota/) — živý stav návrhů a milníků testování
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) — technický rozsah upgradu
- [Technická specifikace EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) — Frame transakce
- [Technická specifikace EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) — registrace postkvantového materiálu
- [Postkvantový přechod Etherea](https://pq.ethereum.org/transition/) — práce plánovaná napříč budoucími upgrady
- [Plán vývoje Etherea](/roadmap/)
