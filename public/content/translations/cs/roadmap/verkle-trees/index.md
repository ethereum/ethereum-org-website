---
title: Verkle stromy
description: "Obecný popis Verkle stromů a důvodů, proč se plány Etherea ohledně stavového stromu přesunuly k binárnímu stromu"
lang: cs
template: roadmap
summaryPoints:
  - Zjistěte, co jsou Verkle stromy
  - Přečtěte si, proč byly Verkle stromy odloženy ve prospěch binárního stromu
---

Verkle stromy (složenina slov „Vector commitment“ a „Merkle Trees“) jsou datová struktura, kterou lze použít k aktualizaci uzlů sítě [Ethereum](/), aby mohly přestat ukládat velké množství stavových dat, aniž by ztratily schopnost validovat bloky.

Verkle stromy byly navrženy jako další stavový strom Etherea v [EIP-6800](https://eips.ethereum.org/EIPS/eip-6800), ale tento návrh nyní stagnuje a byl odložen ve prospěch binárního stromu. Současným návrhem je rozdělený binární strom (partitioned binary tree) ([EIP-8297](https://eips.ethereum.org/EIPS/eip-8297)), který staví na dřívějším konceptu binárního stromu ([EIP-7864](https://eips.ethereum.org/EIPS/eip-7864)). Binární strom sleduje stejný cíl malých svědků pro bezstavové klienty. Tato stránka vysvětluje, jak Verkle stromy fungují a proč se výzkum přesunul k binárnímu stromu.

## Bezstavovost {#statelessness}

Verkle stromy byly navrženy jako krok na cestě k bezstavovým klientům Etherea. Bezstavoví klienti jsou ti, kteří nemusí ukládat celou stavovou databázi, aby mohli validovat příchozí bloky. Místo použití vlastní lokální kopie stavu Etherea k ověření bloků používají bezstavoví klienti „svědka“ stavových dat, který dorazí s blokem. Svědek je sbírka jednotlivých částí stavových dat, které jsou vyžadovány k provedení konkrétní sady transakcí, a kryptografický důkaz, že svědek je skutečně součástí úplných dat. Svědek se používá _místo_ stavové databáze. Aby to fungovalo, musí být svědci velmi malí, aby mohli být bezpečně vysíláni po síti včas, aby je validátory mohly zpracovat během 12sekundového slotu. Současná struktura stavových dat není vhodná, protože svědci jsou příliš velcí. Verkle stromy byly navrženy k vyřešení tohoto problému tím, že umožňují malé svědky, čímž odstraňují jednu z hlavních překážek pro bezstavové klienty.

<ExpandableCard title="Proč chceme bezstavové klienty?" eventCategory="/roadmap/verkle-trees" eventName="clicked why do we want stateless clients?">

Klienti Etherea v současnosti používají k ukládání svých stavových dat datovou strukturu známou jako [Merkle-Patricia trie](/developers/docs/data-structures-and-encoding/patricia-merkle-trie/). Informace o jednotlivých účtech jsou uloženy v listech trie a každý uzel větve, který může mít až 16 potomků, je hashován společně s hashi svých potomků, úroveň po úrovni, dokud nezůstane pouze jediný hash. Tento konečný hash je známý jako „kořen“ (root). K ověření bloků klienti Etherea provedou všechny transakce v bloku a aktualizují svou lokální stavovou trii. Blok je považován za platný, pokud je kořen lokálního stromu identický s tím, který poskytl navrhovatel bloku, protože jakékoli rozdíly ve výpočtu provedeném navrhovatelem bloku a validujícím uzlem by způsobily, že by se kořenový hash zcela lišil. Problém s tímto přístupem je, že ověřování blockchainu vyžaduje, aby každý plný uzel udržoval celý stav Etherea spolu se záznamem nedávných změn, aby mohl zvládnout reorganizace řetězce. To vyžaduje, aby klienti měli přístup k velkému množství diskového prostoru, což je překážkou pro provozování plných uzlů na levném hardwaru s nízkým výkonem. Řešením je aktualizovat stavovou trii na efektivnější strukturu (jako je Verkle strom nebo binární strom), kterou lze shrnout pomocí malého „svědka“ dat, kterého lze sdílet místo úplných stavových dat. Přeformátování stavových dat do nové stromové struktury je odrazovým můstkem pro přechod na bezstavové klienty.

</ExpandableCard>

## Co je to svědek a proč je potřebujeme? {#what-is-a-witness}

Ověření bloku znamená opětovné provedení transakcí obsažených v bloku, aplikování změn na stavovou trii Etherea a výpočet nového kořenového hashe. Ověřený blok je ten, jehož vypočítaný hash stavového kořene je stejný jako ten, který je poskytnut s blokem (protože to znamená, že navrhovatel bloku skutečně provedl výpočet, o kterém tvrdí, že ho provedl). V dnešních klientech Etherea vyžaduje aktualizace stavu přístup k celé stavové trii, což je velká datová struktura, která musí být uložena lokálně. Svědek obsahuje pouze fragmenty stavových dat, které jsou vyžadovány k provedení transakcí v bloku. Validátor pak může použít pouze tyto fragmenty k ověření, že navrhovatel bloku provedl transakce bloku a správně aktualizoval stav. To však znamená, že svědek musí být přenášen mezi peery v síti Ethereum dostatečně rychle, aby byl přijat a zpracován každým uzlem bezpečně během 12sekundového slotu. Pokud je svědek příliš velký, může některým uzlům trvat příliš dlouho, než si jej stáhnou a udrží krok s řetězcem. To je centralizační síla, protože to znamená, že se validace bloků mohou účastnit pouze uzly s rychlým připojením k internetu. S dostatečně malými svědky, jako jsou ti, které měly Verkle stromy produkovat, by bezstavový klient nepotřeboval udržovat celou stavovou databázi na svém pevném disku. Mohl by ověřit blok pomocí bloku, stavového svědka, který jej doprovází, a dříve ověřeného stavového kořene. Bohužel, svědci, které lze vyprodukovat z dnešní hexární Merkle-Patricia trie, jsou příliš velcí na to, aby podporovali bezstavové klienty.

## Proč Verkle stromy umožňují menší svědky? {#why-do-verkle-trees-enable-smaller-witnesses}

Struktura dnešní hexární Merkle-Patricia trie způsobuje, že velikosti svědků jsou velmi velké – příliš velké na to, aby mohly být bezpečně vysílány mezi peery během 12sekundového slotu. Je to proto, že svědek je cesta spojující data, která jsou uložena v listech, s kořenovým hashem. K ověření dat je nutné mít nejen všechny mezilehlé hashe, které spojují každý list s kořenem, ale také všechny „sourozenecké“ uzly. Každý uzel v důkazu má sourozence, se kterým je hashován, aby se vytvořil další hash výše v trii. To je spousta dat. Verkle stromy byly navrženy tak, aby zmenšily velikost svědka zkrácením vzdálenosti mezi listy stromu a jeho kořenem a odstraněním potřeby poskytovat sourozenecké uzly pro ověření kořenového hashe. Udělaly to nahrazením hashů v Merkleově stromu [vektorovými závazky](https://blog.ethereum.org/2021/12/02/verkle-tree-structure), díky nimž jsou mnohem širší uzly efektivní. Návrh předložený v [EIP-6800](https://eips.ethereum.org/EIPS/eip-6800) používal Pedersenovy závazky, které jsou založeny na eliptických křivkách, a jediný kompaktní [vícenásobný důkaz (multiproof)](https://dankradfeist.de/ethereum/2021/06/18/pcs-multiproofs.html) mohl pokrýt mnoho přistupovaných hodnot najednou.

Důkaz otevření (opening proof) je pouze jednou částí svědka. Svědek také obsahuje samotné přistupované hodnoty a závazky podél jejich cest ke kořeni, takže jeho velikost stále roste s množstvím stavu, ke kterému blok přistupuje. EIP-6800 odhadoval v průměrném případě asi 200 bajtů na přistupovaný účet, ve srovnání s téměř 3 kB u dnešní hexární Merkle-Patricia trie, což by učinilo svědky bezstavových klientů přijatelně malými.

<ExpandableCard title="O kolik přesně mohou Verkle stromy zmenšit velikost svědka?" eventCategory="/roadmap/verkle-trees" eventName="clicked exactly how much can Verkle trees reduce witness size?">

Velikost svědka se liší v závislosti na počtu listů, které obsahuje. Za předpokladu, že svědek pokrývá 1000 listů, svědek pro dnešní hexární Merkle-Patricia trii by měl asi 3,5 MB (za předpokladu 7 úrovní trie). Svědek pro stejná data ve Verkle stromu (za předpokladu 4 úrovní stromu) by měl asi 150 kB – **asi 23x menší**. Toto zmenšení velikosti svědka by učinilo svědky bezstavových klientů přijatelně malými.

</ExpandableCard>

## Jaká je struktura Verkle stromu? {#what-is-the-structure-of-a-verkle-tree}

Verkle stromy jsou páry `(key,value)`, kde klíče jsou 32bajtové prvky složené z 31bajtového _kmene_ (stem) a jednobajtové _přípony_ (suffix). Tyto klíče jsou organizovány do _rozšiřujících_ (extension) uzlů a _vnitřních_ (inner) uzlů. Rozšiřující uzly představují jeden kmen pro 256 potomků s různými příponami. Vnitřní uzly mají také 256 potomků, ale mohou to být jiné rozšiřující uzly. Hlavní rozdíl mezi strukturou Verkle stromu a Merkle-Patricia trie je ten, že Verkle strom je mnohem plošší, což znamená, že existuje méně mezilehlých uzlů spojujících list s kořenem, a proto je k vygenerování důkazu potřeba méně dat.

<VerkleTreeDiagram />

[Přečtěte si více o struktuře Verkle stromů](https://blog.ethereum.org/2021/12/02/verkle-tree-structure)

## Současný pokrok {#current-progress}

[EIP-6800](https://eips.ethereum.org/EIPS/eip-6800), návrh na přesun stavu Etherea do jednotného Verkle stromu, nyní stagnuje. Současným návrhem stavového stromu je rozdělený binární strom, specifikovaný v [EIP-8297](https://eips.ethereum.org/EIPS/eip-8297). Staví na [EIP-7864](https://eips.ethereum.org/EIPS/eip-7864), dřívějším konceptu jednotného binárního stromu. Oba EIP jsou koncepty (drafts).

Návrhy binárního stromu uvádějí dva hlavní důvody pro odklon od Verkle stromů. Verkle stromy spoléhají na kryptografii eliptických křivek, která není bezpečná proti kvantovým počítačům, takže by nakonec musely být nahrazeny, zatímco binární strom spoléhá pouze na hashovací funkce. Pokrok v dokazovacích systémech také snižuje potřebu malých, rychle generovatelných důkazů, které byly hlavní výhodou Verkle stromů. Protože každý uzel v binárním stromu má pouze dva potomky, jeho důkazy jsou také mnohem menší než důkazy z dnešní hexární Merkle-Patricia trie.

V rozděleném binárním stromu žijí data účtů, úložiště a kód kontraktů v jednom binárním stromu. Prostor klíčů je rozdělen do zón pro hlavičky účtů, kód kontraktů a úložiště a kód kontraktů je rozdělen na malé kousky uložené ve stromu. Na rozdíl od změn gasu pro svědky z éry Verkle navržených v [EIP-4762](https://eips.ethereum.org/EIPS/eip-4762), EIP-8297 nemění rozvrh gasu.

Týmy klientů tuto změnu následovaly. Geth odstranil svůj kód z éry Verkle, včetně dřívějšího jednotného binárního stromu a změn gasu pro svědky z [EIP-4762](https://eips.ethereum.org/EIPS/eip-4762), a nyní má experimentální implementaci rozděleného binárního stromu. Experimentální implementace pro Erigon je ve vývoji.

Přechod na nový strom znamená konverzi veškerého stávajícího stavu Etherea. [EIP-8347](https://eips.ethereum.org/EIPS/eip-8347) navrhuje offline migraci: klienti převedou stav ve finalizovaném kotevním bloku (anchor block) do nového stromu a poté doženou zpoždění přehráním změn zaznamenaných v seznamech přístupů na úrovni bloku ([EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)). Pozdější upgrade sítě by pak přepnul stavový kořen ze současné trie na binární strom.

Pro tento přechod nebyl naplánován žádný upgrade sítě. Návrh stavového stromu není uveden v [Hegotá meta EIP](https://eips.ethereum.org/EIPS/eip-8081).

## Další čtení {#further-reading}

- [EIP-8297: Rozdělený binární strom (Partitioned Binary Tree)](https://eips.ethereum.org/EIPS/eip-8297)
- [EIP-8347: Offline migrace stavu na PBT](https://eips.ethereum.org/EIPS/eip-8347)
- [EIP-7864: Stav Etherea pomocí jednotného binárního stromu](https://eips.ethereum.org/EIPS/eip-7864)
- [Jak může Hegotá ovlivnit roadmapu stavu](https://ethresear.ch/t/how-hegota-can-influence-the-state-roadmap/25895)
- [Budoucnost stavu Etherea](https://blog.ethereum.org/2025/12/16/future-of-state)
- [„Completing the Circle: Transitioning from Verkle to Binary Trees in Ethereum“ od Guillaumea Balleta na EthCC[8]](https://ethcc.io/archives/completing-the-circle-transitioning-from-verkle-to-binary-trees-in-ethereum)

Verkle (historické):

- [Verkle stromy pro bezstavovost](https://verkle.info/)
- [Dankrad Feist vysvětluje Verkle stromy na PEEPanEIP](https://www.youtube.com/watch?v=RGJOQHzg3UQ)
- [Verkle stromy pro nás ostatní](https://web.archive.org/web/20250124132255/https://research.2077.xyz/verkle-trees)
- [Anatomie Verkle důkazu](https://ihagopian.com/posts/anatomy-of-a-verkle-proof)
- [Guillaume Ballet vysvětluje Verkle stromy na ETHGlobal](https://www.youtube.com/watch?v=f7bEtX3Z57o)
- [„Jak Verkle stromy dělají Ethereum efektivním a výkonným“ od Guillaumea Balleta na Devcon 6](https://www.youtube.com/watch?v=Q7rStTKwuYs)
- [Piper Merriam o bezstavových klientech z ETHDenver 2020](https://www.youtube.com/watch?v=0yiZJNciIJ4)
- [Dankrad Feist vysvětluje Verkle stromy a bezstavovost v podcastu Zero Knowledge](https://zeroknowledge.fm/podcast/202/)
- [Vitalik Buterin o Verkle stromech](https://vitalik.eth.limo/general/2021/06/18/verkle.html)
- [Dankrad Feist o Verkle stromech](https://dankradfeist.de/ethereum/2021/06/18/verkle-trie-for-eth1.html)
- [Dokumentace EIP k Verkle stromům](https://notes.ethereum.org/@vbuterin/verkle_tree_eip#Illustration)
- [EIP-6800: Stav Etherea pomocí sjednoceného Verkle stromu](https://eips.ethereum.org/EIPS/eip-6800)
