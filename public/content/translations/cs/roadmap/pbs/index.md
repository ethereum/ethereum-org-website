---
title: Oddělení navrhovatele a tvůrce
description: "Zjistěte, jak a proč validátoři Etherea oddělují tvorbu bloku od jeho navrhování a jak to zakotvené PBS (ePBS) přináší do protokolu."
lang: cs
template: roadmap
---

V síti [Ethereum](/) je v každém slotu vybrán validátor, aby navrhl blok. Navrhovatel může vytvořit blok lokálně, nebo jej získat od specializovaného tvůrce. Toto rozdělení se nazývá **oddělení navrhovatele a tvůrce (PBS)**. Na Mainnetu dnes mohou validátoři používat [MEV-Boost](https://github.com/flashbots/mev-boost) k přijímání nabídek prostřednictvím relé mimo protokol Ethereum.

Zavedení PBS do protokolu (ePBS) je důležité z několika důvodů. Zaprvé může fungovat společně se seznamy pro zahrnutí (inclusion lists) a bránit tak cenzuře transakcí na úrovni protokolu. Zadruhé brání tomu, aby amatérští validátoři byli vytlačeni institucionálními hráči, kteří dokážou lépe optimalizovat ziskovost své tvorby bloků. Zatřetí pomáhá se škálováním Etherea tím, že umožňuje upgrady dankshardingu.

## PBS a odolnost vůči cenzuře {#pbs-and-censorship-resistance}

Samotné oddělení tvorby bloku od jeho navrhování cenzuře nezabrání. Seznamy pro zahrnutí (inclusion lists) jsou jedním ze způsobů, jak tvůrcům ztížit vynechání platných transakcí.

V rámci seznamů pro zahrnutí vynucovaných volbou forku ([FOCIL](/roadmap/hegota/#focil), [EIP-7805](https://eips.ethereum.org/EIPS/eip-7805)) zveřejňuje výbor validátorů seznamy transakcí ze svých lokálních transakčních poolů. Atestující validátoři kontrolují, zda blok obsahuje způsobilé transakce ze seznamů, které obdrželi včas. FOCIL byl navržen pro upgrade Hegotá, ale hlavní vývojáři jej pro Hegotá v prosinci 2026 odmítli.

[Šifrované mempooly](https://www.youtube.com/watch?v=fHDjgFcha0M&list=PLpktWkixc1gUqkyc1-iE6TT0RWQTBJELe&index=3) by také mohly znemožnit tvůrcům a navrhovatelům zjistit, které transakce do bloku zahrnují, dokud blok již není vyslán.

<ExpandableCard title="Jaké druhy cenzury řeší PBS?" eventCategory="/roadmap/pbs" eventName="clicked what kinds of censorship does PBS solve?">

Mocné organizace mohou vyvíjet tlak na validátory, aby cenzurovali transakce na určité adresy nebo z nich. Validátoři tomuto tlaku vyhoví tím, že ve svém transakčním poolu detekují adresy na černé listině a vynechají je z bloků, které navrhují. Po zavedení PBS to již nebude možné, protože navrhovatelé bloků nebudou vědět, které transakce ve svých blocích vysílají. Pro určité jednotlivce nebo aplikace může být důležité dodržovat pravidla cenzury, například když se to v jejich regionu stane zákonem. V těchto případech probíhá dodržování předpisů na aplikační úrovni, zatímco protokol zůstává nevyžadující povolení a bez cenzury.

</ExpandableCard>

## PBS a MEV {#pbs-and-mev}

**Maximální vytěžitelná hodnota (MEV)** označuje situaci, kdy validátoři maximalizují svou ziskovost výhodným uspořádáním transakcí. Mezi běžné příklady patří arbitrážní swapy na decentralizovaných burzách (např. frontrunning velkého prodeje nebo nákupu) nebo identifikace příležitostí k likvidaci pozic v decentralizovaných financích (DeFi). Maximalizace MEV vyžaduje sofistikované technické know-how a vlastní software připojený k běžným validátorům, což značně zvyšuje pravděpodobnost, že institucionální provozovatelé překonají jednotlivce a amatérské validátory v těžbě MEV. To znamená, že výnosy ze stakingu budou pravděpodobně vyšší u centralizovaných provozovatelů, což vytváří centralizační sílu, která odrazuje od domácího stakingu.

PBS tento problém řeší rekonfigurací ekonomiky MEV. Místo toho, aby navrhovatel bloku prováděl vlastní hledání MEV, jednoduše si vybere blok z mnoha, které mu nabídnou tvůrci bloků. Tvůrci bloků možná provedli sofistikovanou těžbu MEV, ale odměna za ni připadne navrhovateli bloku. To znamená, že i když malá skupina specializovaných tvůrců bloků dominuje těžbě MEV, odměna za ni může připadnout jakémukoli validátorovi v síti, včetně jednotlivých domácích stakerů.

<ExpandableCard title="Proč je v pořádku centralizovat tvorbu bloků?" eventCategory="/roadmap/pbs" eventName="clicked why is it OK to centralize block building?">

Jednotlivci by mohli být motivováni ke stakingu v poolech spíše než na vlastní pěst kvůli zvýšeným odměnám nabízeným sofistikovanými strategiemi MEV. Oddělení tvorby bloku od návrhu bloku znamená, že vytěžené MEV bude rozděleno mezi více validátorů, místo aby se centralizovalo u nejefektivnějšího hledače MEV. Zároveň to, že je umožněna existence specializovaných tvůrců bloků, zbavuje jednotlivce břemene tvorby bloků a také brání jednotlivcům v tom, aby si MEV ukradli pro sebe, a zároveň maximalizuje počet jednotlivých, nezávislých validátorů, kteří mohou kontrolovat, zda jsou bloky poctivé. Důležitým konceptem je „asymetrie dokazovatele a ověřovatele“ (prover-verifier asymmetry), což odkazuje na myšlenku, že centralizovaná produkce bloků je v pořádku, pokud existuje robustní a maximálně decentralizovaná síť validátorů schopných prokázat, že bloky jsou poctivé. Decentralizace je prostředek, nikoli konečný cíl – to, co chceme, jsou poctivé bloky.
</ExpandableCard>

## PBS a danksharding {#pbs-and-danksharding}

Danksharding je způsob, jakým bude Ethereum škálovat na >100 000 transakcí za sekundu a minimalizovat poplatky pro uživatele rollupů. Spoléhá na PBS, protože zvyšuje pracovní zátěž pro tvůrce bloků, kteří budou muset v každém slotu zpracovávat mnohem větší množství dat blobů. To bude pravděpodobně vyžadovat specializované tvůrce, kteří mohou tomuto úkolu věnovat poměrně značný hardware. V současné situaci by se však tvorba bloků mohla kvůli těžbě MEV stejně stále více centralizovat kolem sofistikovanějších a výkonnějších provozovatelů. Oddělení navrhovatele a tvůrce je způsob, jak tuto realitu přijmout a zabránit tomu, aby vyvíjela centralizační tlak na validaci bloků (což je ta důležitá část) nebo na rozdělování odměn za staking. Skvělým vedlejším přínosem je, že specializovaní tvůrci bloků jsou také ochotni a schopni převzít práci s daty navíc, kterou danksharding vyžaduje.

## Současný pokrok {#current-progress}

Zakotvené oddělení navrhovatele a tvůrce (ePBS, [EIP-7732](https://eips.ethereum.org/EIPS/eip-7732)) přináší toto oddělení do protokolu. Je to hlavní funkce [upgradu Glamsterdam](/roadmap/glamsterdam/#epbs). Aktuální harmonogram pro testnet a Mainnet najdete na [stránce Glamsterdam](/roadmap/glamsterdam/).

## Další čtení {#further-reading}

- [Stav výzkumu: odolnost vůči cenzuře v rámci PBS](https://notes.ethereum.org/@vbuterin/pbs_censorship_resistance)
- [Návrhy trhu s poplatky přátelské k PBS](https://ethresear.ch/t/proposer-block-builder-separation-friendly-fee-market-designs/9725)
- [PBS a odolnost vůči cenzuře](https://notes.ethereum.org/@fradamt/H1TsYRfJc#Secondary-auctions)
- [Seznamy pro zahrnutí (Inclusion lists)](https://notes.ethereum.org/@fradamt/forward-inclusion-lists)
- [EIP-7732: Zakotvené oddělení navrhovatele a tvůrce (Enshrined Proposer-Builder Separation)](https://eips.ethereum.org/EIPS/eip-7732)
- [EIP-7805: Seznamy pro zahrnutí vynucované volbou forku (FOCIL)](https://eips.ethereum.org/EIPS/eip-7805)
