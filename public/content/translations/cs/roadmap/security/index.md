---
title: "Bezpečnější Ethereum"
description: "Plán vývoje Etherea dnes posiluje tvorbu bloků a odolnost vůči cenzuře, zatímco připravuje protokol na kvantové počítače, pokroky v umělé inteligenci a desetiletí spolehlivého provozu."
lang: cs
image: /images/roadmap/roadmap-security.png
alt: "Plán vývoje Etherea"
template: roadmap
summaryPoints:
  - Krátkodobá vylepšení zabezpečení, jako je zakotvené oddělení navrhovatele a tvůrce a seznamy pro zahrnutí, jsou v aktivním vývoji
  - Výzkumníci připravují kryptografii a software Etherea na kvantové počítače a pokroky v umělé inteligenci
  - Zjednodušení protokolu odstraňuje složitost a zmenšuje prostor pro útoky na Ethereum
---

Ethereum je již nyní velmi bezpečná, decentralizovaná platforma pro [chytré kontrakty](/glossary/#smart-contract). Plán vývoje má za cíl udržet tento stav po celá desetiletí tím, že **posiluje síť již dnes a zároveň se připravuje na hrozby, které se mohou objevit až za několik let**. Krátkodobé aktualizace lze sledovat na [forkcast.org](https://forkcast.org) a dlouhodobý návrh plánu vývoje je zveřejněn na [strawmap.org](https://strawmap.org).

<ExpandableCard title="Je dnes Ethereum bezpečné?" eventCategory="/roadmap/security" eventName="clicked is ethereum secure today?">

Ano. Ethereum běží nepřetržitě od roku 2015 bez výpadků. Vylepšení na této stránce činí již tak bezpečnou síť odolnější vůči útokům, cenzuře nebo narušení.

</ExpandableCard>

## Tvorba bloků nevyžadující důvěru {#trustless-block-building}

Většina bloků Etherea je dnes sestavována prostřednictvím dělby práce: specializovaní tvůrci sestaví co nejhodnotnější blok a [validátor](/glossary/#validator), který je na řadě, navrhne nejlepší nabídku. To brání tomu, aby profesionální tvorba bloků koncentrovala [stake](/glossary/#staking) mezi největší operátory, ale od roku 2022 se spoléhá na software mimo protokol, který síť nemůže ověřit.

**Zakotvené oddělení navrhovatele a tvůrce (ePBS, neboli EIP-7732)** přesouvá toto rozdělení do protokolu, čímž odstraňuje nutnost důvěřovat zprostředkovatelům (relays), tedy třetím stranám, které v současnosti předávají bloky mezi tvůrci a validátory. ePBS je součástí upgradu [Glamsterdam](/roadmap/glamsterdam/), který běží na testnetu Sepolia od 6. října 2026 a na [testnetu Hoodi](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule) od 15. prosince 2026. [Aktivace na Mainnetu je naplánována na 26. ledna 2027](https://forkcast.org/upgrade/glamsterdam).

<ButtonLink variant="outline" href="/roadmap/pbs/">Více o oddělení navrhovatele a tvůrce</ButtonLink>

## Odolnost vůči cenzuře {#censorship-resistance}

Síť odolná vůči cenzuře znamená, že nikdo nemůže zabránit tomu, aby se platná transakce dostala do řetězce. **Seznamy pro zahrnutí vynucené volbou forku (FOCIL, neboli EIP-7805)** dávají mnoha validátorům možnost mluvit do toho, co musí blok obsahovat: zveřejňují seznamy čekajících transakcí, které je tvůrce bloku povinen zahrnout. Žádný jednotlivý aktér tak nemůže vaši transakci potichu vynechat.

FOCIL byl navržen pro [Hegotá](/roadmap/hegota/#focil), kombinovaný upgrade původně plánovaný po Glamsterdamu, ale hlavní vývojáři jej [10. prosince 2026 pro Hegotá zamítli](https://forkcast.org/calls/acdc/193/). Výzkum šifrovaných mempoolů, které by skrývaly obsah čekajících transakcí, dokud nebudou bezpečně zahrnuty do bloku, pokračuje.

## Rychlejší finalita {#faster-finality}

Pro uživatele je [finalita](/glossary/#finality) okamžikem, kdy se transakce stává trvalou, a kdy by její zvrácení vyžadovalo, aby útočník ovládal obrovské množství stakovaných ETH. Dnes finalita trvá přibližně 15 minut a **výzkumníci to chtějí dramaticky zkrátit**. Výzkum prozkoumal několik návrhů, včetně finality v jednom slotu, finality ve třech slotech a Minimmitu, protokolu, ve kterém může být blok finalizován po jediném kole hlasování. V září 2026 označila skupina EF Protocol za svůj směr návrhu pro rychlejší finalitu [„oddělený konsensus“ (decoupled consensus)](https://blog.ethereum.org/2026/09/07/protocol-priorities#fast-finality), který odděluje finalitu od tvorby bloků. Od té doby dostala přednost postkvantová bezpečnost: v prosinci 2026 hlavní vývojáři [vyloučili oddělený konsensus pro blízkou budoucnost](https://forkcast.org/calls/acdc/193/) a [zvolili prozatímní postkvantovou změnu způsobu, jakým validátoři hlasují](https://forkcast.org/calls/acdc/194/), jako hlavní funkci nadcházejícího upgradu Izar. Finalita v řádu sekund zůstává dlouhodobým cílem na [strawmap](https://strawmap.org/) a žádný upgrade pro urychlení finality nebyl naplánován.

Jako preventivní opatření proti padělaným podpisům validátorů je naplánováno pozastavení automatických penalizací (slashing) na Mainnetu pro validátory, kteří podepíší konfliktní hlasy, a to od 7. ledna 2027, dokud [upgrade Izar](/roadmap/security/quantum-resistance/#timeline) nepřesune validátory na kvantově bezpečné podpisy ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)). Množství stakovaných ETH potřebných k finalizaci konfliktních bloků se nemění. Validátoři mohou stále přijít o stake za navržení dvou různých bloků pro stejný slot a komunita může stále penalizovat útočníka prostřednictvím koordinovaného upgradu, pokud se na tom shodne. [Validátoři musí aktualizovat své klienty](/staking/#validator-notice) před 7. lednem 2027.

<ButtonLink variant="outline" href="/roadmap/single-slot-finality/">Více o výzkumu rychlejší finality</ButtonLink>

## Odolné validátory {#resilient-validators}

Validátor je obvykle jeden stroj, který drží jeden podepisovací klíč. **Technologie distribuovaných validátorů (DVT)** nahrazuje tento jediný stroj výborem strojů, které sdílejí klíč a podepisují společně, takže selhání jednoho počítače nebo krádež jednoho klíče nevyřadí validátor z provozu. DVT je v produkčním provozu a ve velkém měřítku ji využívají operátoři stakingu. V lednu 2026 navrhl Vitalik Buterin zjednodušenou variantu na úrovni protokolu nazvanou DVT-lite; jedná se o raný návrh bez naplánovaného forku.

Síť se také chrání prostřednictvím [klientské diverzity](/developers/docs/nodes-and-clients/client-diversity/): Ethereum běží na několika nezávisle vytvořených softwarových implementacích, takže chyba v jednom klientovi ponechá zbytek sítě v chodu.

Dvě dřívější výzkumné myšlenky, view-merge a [tajná volba lídra](/roadmap/secret-leader-election/), již nejsou aktivními položkami plánu vývoje.

<ButtonLink variant="outline" href="/staking/dvt/">Více o technologii distribuovaných validátorů</ButtonLink>

## Kvantová odolnost {#quantum-resistance}

Ethereum využívá [kryptografii](/glossary/#cryptography) k udržení bezpečnosti sítě a ochraně prostředků uživatelů. Časem budou některé z těchto kryptografických metod **zranitelné vůči kvantovým počítačům**, které dokážou řešit specifické matematické problémy exponenciálně rychleji než klasické stroje.

**Žádný kvantový počítač dnes nedokáže prolomit kryptografii Etherea.** Potřebný hardware zatím v dostatečném měřítku neexistuje. Nedávný výzkum však naznačuje, že se tato propast zmenšuje rychleji, než se dříve očekávalo. V březnu 2026 publikovala společnost Google Quantum AI článek, ve kterém odhaduje, že prolomení 256bitové kryptografie eliptických křivek (typ, který Ethereum používá pro podpisy účtů) by mohlo vyžadovat zhruba 1 200 logických qubitů, což je asi 20krát méně než dřívější odhady.

Kryptografické přechody trvají roky, než se bezpečně naplánují a provedou, takže přípravy probíhají již nyní, dlouho předtím, než bude existovat samotný hardware. Byly identifikovány čtyři oblasti, které vyžadují postkvantové upgrady: podpisy konsensu validátorů (BLS), závazková schémata používaná pro dostupnost dat (KZG), podpisy účtů (ECDSA) a systémy důkazů s nulovou znalostí používané [rollupy](/glossary/#rollups).

Nadace Ethereum vytvořila v lednu 2026 specializovaný **tým pro postkvantovou bezpečnost** a jeho práce je veřejně sledována na [pq.ethereum.org](https://pq.ethereum.org). Aktivní práce zahrnuje podpisy validátorů založené na hashi (leanXMSS) spárované s minimálním zkVM (leanVM), které efektivně agreguje větší kvantově bezpečné podpisy, a od prosince 2026 také několik postkvantových testnetů.

[Rámcové transakce (EIP-8141)](https://eips.ethereum.org/EIPS/eip-8141) jsou [naplánovány pro plánovaný upgrade Bogota](/roadmap/hegota/#frame-transactions). Umožnily by účtům zvolit si způsob ověřování transakcí prostřednictvím nativní [abstrakce účtu](/roadmap/account-abstraction/), což by peněženkám poskytlo cestu k přijetí podpisů bezpečných proti kvantovým počítačům. To je jeden krok, nikoli migrace celé sítě.

Plánuje se, že validátoři půjdou jako první. S upgradem Heze a doprovodným upgradem exekuční vrstvy si mohou zaregistrovat nové klíče. V upgradu Izar by přešli na kvantově odolné podpisy. Ani jeden z upgradů nemá potvrzené datum. Volitelné změny pro účty budou následovat v upgradu Bogota, na kterém hlavní vývojáři pracují s cílem nasazení koncem prvního čtvrtletí nebo začátkem druhého čtvrtletí roku 2027. Ani to není potvrzené datum. [Podívejte se na úplnou postkvantovou časovou osu](/roadmap/security/quantum-resistance/#timeline).

Společnost Ethlabs stanovila [cíl pro širší přechod na první polovinu roku 2027](https://pq.ethereum.org/plan/). Nejedná se o termín pro uživatele peněženek a peněženky, aplikace a sítě [vrstvy 2](/layer-2/) přijmou nové metody vlastním tempem.

<ExpandableCard title="Mohou dnes kvantové počítače ukrást moje ETH?" eventCategory="/roadmap/security" eventName="clicked can quantum computers steal my ETH today?">

Ne. Žádný kvantový počítač dnes nedokáže prolomit kryptografii Etherea. Nikdo neví, kdy bude existovat schopný stroj, takže se Ethereum připravuje s velkým předstihem. Většina držitelů ETH zatím nemusí kvůli kvantovým počítačům dělat nic. Plánují se nové způsoby zabezpečení účtů, ale podpora se bude u jednotlivých peněženek lišit, proto sledujte oficiální oznámení vaší peněženky. Pokud držíte významné množství ETH nebo držíte klíče pro ostatní, [podívejte se na nejnovější postkvantové pokyny, co dělat nyní](https://pq.ethereum.org/for-you/).

</ExpandableCard>

<ButtonLink variant="outline" href="/roadmap/security/quantum-resistance/">Více o kvantové odolnosti</ButtonLink>

## Odolnost vůči umělé inteligenci {#ai-resilience}

Modely umělé inteligence nyní nacházejí chyby v produkčním softwaru rychleji, než je lidé dokážou zkontrolovat, a začínají vylepšovat desítky let staré algoritmy. To vytváří tlak jak na software Etherea, tak na matematiku, která stojí za jeho kryptografií. Na rozdíl od kvantového útoku by lepší algoritmus nepotřeboval žádné nové druhy hardwaru.

**Žádná veřejně známá technika umělé inteligence dnes nedokáže prolomit podpisy Etherea.** Nadace Ethereum však nyní považuje umělou inteligenci za naléhavější z obou hrozeb a v prosinci 2026 učinila z postkvantové bezpečnosti a bezpečnosti vůči umělé inteligenci nejvyšší prioritu pro všechny své zaměstnance. Reakcí je posilování bezpečnosti: přechod ke konzervativní kryptografii založené na hashi, formální verifikace klíčových komponent a mnoho nezávislých klientských týmů, aby chyba v jednom z nich nevyřadila z provozu celou síť.

<ButtonLink variant="outline" href="/roadmap/security/ai-resilience/">Více o odolnosti vůči umělé inteligenci</ButtonLink>

## Jednodušší a efektivnější protokol {#simpler-and-more-efficient-protocol}

Složitost vytváří příležitosti pro chyby a zranitelnosti. Část plánu vývoje se zaměřuje na **zjednodušení Etherea a odstranění technického dluhu**, aby se protokol snáze udržoval, auditoval a dalo se o něm lépe uvažovat. Jednodušší protokol také poskytuje útočníkům menší prostor pro útoky.

Dosud realizováno:

- **[Pectra (květen 2025)](/roadmap/pectra/)**: Zavedla EIP-7702, který umožňuje externě vlastněným účtům delegovat na kód chytrého kontraktu, což je odrazový můstek k plné abstrakci účtu.
- **[Fusaka (prosinec 2025)](/roadmap/fusaka/)**: Nasadila PeerDAS (EIP-7594), který distribuuje zátěž dostupnosti dat napříč sítí. Také zvýšila parametry blobů, čímž rozšířila datovou propustnost pro rollupy.
- **[Dencun (březen 2024)](/roadmap/dencun/)**: Zavedl blob transakce (EIP-4844) pro levnější data rollupů a omezil `SELFDESTRUCT` (EIP-6780), aby odstranil dlouhodobý zdroj složitosti.
- **[Shapella (duben 2023)](/staking/withdrawals/)**: Umožnila validátorům vybírat stakované ETH (EIP-4895), čímž odstranila dřívější omezení stakingu pomocí [důkazu podílem (PoS)](/glossary/#pos).
- **London (srpen 2021)**: Přepracoval oceňování gasu pomocí EIP-1559, zavedl základní poplatek a mechanismus spalování pro předvídatelnější transakční náklady.

Probíhá:

- **[Glamsterdam](/roadmap/glamsterdam/) (běží na Sepolii a Hoodi)**: Upgrade zahrnuje ePBS (EIP-7732), seznamy přístupů na úrovni bloku (EIP-7928) a změny v cenotvorbě gasu. Aktivace na Mainnetu je naplánována na 26. ledna 2027.
- **[Heze, Izar a Bogota](/roadmap/hegota/#stages) (v plánování)**: Heze a doprovodný upgrade exekuční vrstvy přinášejí registraci postkvantových klíčů (EIP-8483). Izar přesouvá validátory na postkvantové podpisy. Rámcové transakce (EIP-8141) budou následovat v upgradu Bogota. Tato práce byla původně plánována jako jeden upgrade s názvem Hegotá. FOCIL (EIP-7805) byl pro Hegotá v prosinci 2026 zamítnut.
- **Průběžně**: Snahy o zjednodušení [EVM](/developers/docs/evm/), harmonizaci klientských implementací a postupné vyřazení zastaralých funkcí pokračují napříč klientskými týmy. Práce na [bezstavovosti](/roadmap/statelessness/) (umožňující účastníkům ověřovat řetězec bez ukládání všech jeho dat) se přepracovává s využitím kvantově bezpečných binárních hashovacích stromů, které by nahradily dřívější návrh [Verkle stromů](/roadmap/verkle-trees/). Konečný přístup zatím nebyl potvrzen.

## Současný pokrok {#current-progress}

K polovině roku 2026:

- **Tvorba bloků a odolnost vůči cenzuře**: ePBS a seznamy přístupů na úrovni bloku běží na testnetech Sepolia a Hoodi jako součást Glamsterdamu. FOCIL byl pro Hegotá v prosinci 2026 zamítnut.
- **Finalita**: Rychlejší finalita nyní přichází na řadu až po postkvantové práci. Hlavní vývojáři v prosinci 2026 vyloučili oddělený konsensus pro blízkou budoucnost a žádný upgrade pro urychlení finality nebyl naplánován.
- **Kvantová odolnost**: Práce na postkvantových podpisech validátorů a důkazech konsensu pokračují. Podívejte se, [kdy se očekává příchod postkvantových změn](/roadmap/security/quantum-resistance/#timeline).
- **Zjednodušení**: Pectra a Fusaka byly nasazeny; Glamsterdam a Heze přinášejí další kolo úklidu.

Žádná část této práce není dokončena a všechny časové osy jsou odhady, které se mohou změnit.

## Další čtení {#further-reading}

- [Jak by kvantové počítání a umělá inteligence mohly změnit digitální bezpečnost](/pqai/)
- [Forkcast: Sledování upgradů sítě Ethereum](https://forkcast.org)
- [Strawmap: návrh plánu vývoje Etherea na vrstvě 1 (L1)](https://strawmap.org) - _EF Architecture_
- [Postkvantové Ethereum](https://pq.ethereum.org) - _Nadace Ethereum_
- [Sledování plánu vývoje Lean Ethereum](https://leanroadmap.org) - _ReamLabs_
- [Důkaz podílem (PoS) a finalita](/developers/docs/consensus-mechanisms/pos/#finality)
- [EVM](/developers/docs/evm/)
