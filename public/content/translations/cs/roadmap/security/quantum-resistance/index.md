---
title: "Příprava Etherea na kvantové počítače"
description: "Co by kvantové počítače mohly znamenat pro Ethereum, jak se Ethereum připravuje pomocí postkvantové bezpečnosti, kdy ke změnám dojde a zda musíte něco udělat."
lang: cs
image: /images/roadmap/roadmap-future.png
alt: "Plán vývoje Etherea"
template: roadmap
---

<Alert variant="update">
<AlertContent>
<AlertTitle size="lg">Většina držitelů ETH dnes nemusí přesouvat své ETH kvůli kvantovým počítačům</AlertTitle>
<AlertDescription>

Žádný veřejně předvedený kvantový počítač nedokáže prolomit kryptografii Etherea. Výkonnější stroje by ji však jednoho dne mohly částečně prolomit, a proto se Ethereum připravuje s velkým předstihem.

Plánuje se, že validátoři přejdou jako první a účty se budou moci připojit později. [Podívejte se na plánované pořadí a data](#timeline). Žádný z těchto upgradů není termínem pro uživatele peněženek.

Toto se týká pouze kvantových počítačů. Podvody a ukradené obnovovací fráze představují riziko již dnes, proto [svou peněženku nadále chraňte](/security/ethereum/).

</AlertDescription>
</AlertContent>
</Alert>

## Proč je odolnost vůči kvantovým počítačům důležitá? {#why-quantum-resistance-matters}

Ethereum používá kryptografii k prokázání toho, kdo co vlastní. Když odešlete transakci, vaše peněženka ji podepíše tajným klíčem. Kdokoli může podpis zkontrolovat, ale vytvořit jej může pouze vlastník klíče. [Validátoři](/glossary/#validator), počítače, které zabezpečují Ethereum, podepisují své hlasy o nových blocích stejným způsobem.

Dostatečně výkonný kvantový počítač by mohl z veřejných informací zjistit tajný klíč a tyto podpisy zfalšovat. Dnešní kvantové počítače jsou na to příliš malé a dělají příliš mnoho chyb. Nikdo neví, kdy bude existovat schopný stroj, ale [výzkumné odhady stroje potřebného k prolomení dnešních podpisů](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) se neustále zmenšují.

Včasný upgrade je jako výměna zámků předtím, než má někdo klíč, který do nich pasuje. Dává to Ethereu čas na pečlivý návrh, testování a zavedení nových bezpečnostních metod, místo aby se změna uspěchala pod tlakem.

## Jak se Ethereum připravuje? {#the-plan}

Ethereum plánuje nahradit ohrožené části metodami založenými na hashovacích funkcích. Jedná se o typ kryptografie, který Ethereum již používá a u kterého se očekává, že při použití s dostatečně velkými parametry zůstane bezpečný proti kvantovým počítačům. Práce pokrývá tři oblasti.

### Ochrana účtů {#protecting-accounts}

Plánovaný upgrade umožní peněženkám přidat nové typy podpisů, včetně těch kvantově odolných. Jedním z cílů je, aby si lidé mohli ponechat stávající účet a změnit způsob jeho zabezpečení, místo aby přesouvali každý token na novou adresu. Podpora se bude lišit v závislosti na peněžence a typu účtu. Přidání nového typu podpisu samo o sobě nestačí: původní klíč účtu musí být také vyřazen, aby nemohl obejít ten nový. Změny [naplánované pro upgrade Bogotá](/roadmap/hegota/#other-scheduled-changes) jsou navrženy tak, aby to umožnily. Některé aplikace, jako jsou protokoly DeFi a mosty, mohou také potřebovat své vlastní bezpečnostní aktualizace.

### Ochrana sítě {#protecting-the-network}

Validátoři přejdou na podpisy odolné vůči kvantovým počítačům. Ty jsou mnohem větší než ty dnešní a validátoři podepisují hlasy neustále. Aby síť běžela hladce, výzkumníci vytvářejí způsob, jak spojit mnoho podpisů do jednoho malého důkazu, který může kdokoli zkontrolovat. Než to bude připraveno, plánuje se, že [bude hlasovat méně validátorů najednou](#timeline).

### Ochrana škálovacích sítí {#protecting-scaling-networks}

Sítě [vrstvy 2](/layer-2/) publikují data na Ethereum, aby je mohl kdokoli zkontrolovat. Metoda, kterou Ethereum používá k ověření těchto dat, [závazky KZG](/roadmap/danksharding/#what-is-kzg), by mohla být prolomena kvantovým počítačem, takže se plánuje její nahrazení. Každá síť vrstvy 2 bude také muset upgradovat své vlastní systémy, jako jsou mosty a administrátorské klíče.

## Kdy ke změnám dojde? {#timeline}

Změny budou přicházet krok za krokem prostřednictvím několika upgradů sítě. Plánované upgrady se mohou před svým spuštěním ještě změnit.

Jsou naplánována dvě data:

- **7. ledna 2027**: Dočasné pozastavení penalizací atestátorů (slashingu) ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)) vstoupí v platnost na Mainnetu v 06:27:35 UTC. Jde o preventivní opatření, které zabrání tomu, aby zfalšované podpisy validátorů byly použity k penalizaci mnoha validátorů najednou. Provozovatelé uzlů a validátoři musí do té doby [aktualizovat své klienty](/staking/#validator-notice).
- **26. ledna 2027**: Upgrade [Glamsterdam](/roadmap/glamsterdam/) je naplánován pro Mainnet.

Upgrady po Glamsterdamu nemají potvrzená data. Forkcast odhaduje první čtvrtletí roku 2027 pro Heze a Izar, ale to je pracovní odhad, nikoli rozhodnutí. Podle [hovoru hlavních vývojářů z 29. prosince 2026](https://forkcast.org/calls/acde/252/) je plánované pořadí následující:

- **Heze, s doprovodným forkem exekuční vrstvy (datum otevřené)**: Validátoři a tvůrci bloků mohou registrovat kvantově odolné klíče, známé jako klíče leanXMSS ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)). To připravuje půdu pro přechod, ale nemění to způsob, jakým kdokoli podepisuje. Doprovodný fork zatím nemá jméno.
- **Izar (datum otevřené)**: Validátoři přejdou na kvantově odolné podpisy. Hlavní vývojáři 22. prosince 2026 [zařadili PQ Orbit do upgradu Izar](https://forkcast.org/calls/acdc/194/). PQ Orbit ([EIP-8558](https://eips.ethereum.org/EIPS/eip-8558)) je prozatímní návrh a stále se jedná o koncept. Podle tohoto konceptu:
  - Validátoři podepisují pomocí podpisů leanXMSS založených na hashi, které nejsou spojeny do jednoho důkazu. Aby byly bloky zvládnutelné, v každé [epoše](/glossary/#epoch) hlasují pouze největší validátoři a rotující vzorek ostatních.
  - Dnešní klíče validátorů (BLS) jsou vypnuty. Aby validátor zůstal aktivní, potřebuje finalizovanou registraci klíče nebo platnou konsolidaci do jiného validátora. Ostatní jsou ukončeni. Uzávěrka registrace a pravidla pro pozdní registraci jsou stále otevřené.
  - Synchronizační komise, na kterou se dnes spoléhají lehcí klienti, je odstraněna. O její náhradě zatím nebylo rozhodnuto.
- **Bogotá (pracovní cíl: konec prvního čtvrtletí nebo začátek druhého čtvrtletí 2027)**: Rámcové transakce ([EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)) umožní účtům přejít na kvantově odolné podpisy. Účty nejsou přesunuty automaticky a peněženky musí nejprve přidat podporu. Hlavní vývojáři tento cíl ponechali na hovoru 29. prosince, ale nejde o potvrzené datum.

Některé práce zatím nejsou přiřazeny k žádnému upgradu:

- **Spojování podpisů**: Jakmile bude připraven leanVM, software, který spojuje mnoho podpisů do jednoho důkazu, je cílem, aby všichni validátoři opět hlasovali v každé epoše. Tým, který jej vytváří, odhaduje, že leanVM bude připraven do konce července 2027, po formální verifikaci a auditech. To není datum upgradu.
- **Data a podpisy uživatelů**: Výzkumníci také plánují nahradit závazky KZG datovými závazky založenými na hashi a spojit podpisy uživatelů. Ty by mohly dorazit v různých upgradech.

**Co znamená „první polovina roku 2027“?** Je to [cíl, který Ethlabs stanovili](https://pq.ethereum.org/plan/) pro postkvantový přechod Etherea. Není to záruka, že každá část sítě bude do té doby kvantově odolná, a není to termín pro uživatele peněženek. Peněženky a aplikace budou nové metody přijímat postupně, v závislosti na tom, kdy každá z nich přidá podporu.

## Co musí uživatelé udělat? {#what-users-need-to-do}

**Většina držitelů dnes nemusí nic dělat.** Pokračujte v používání své peněženky jako obvykle. Plánují se nové způsoby zabezpečení účtu, ale podpora se bude lišit podle peněženky. Sledujte oficiální oznámení vaší peněženky, abyste zjistili, co a kdy bude podporovat.

Pokud držíte významné množství ETH nebo držíte klíče pro ostatní, před změnou svého nastavení si přečtěte nejnovější pokyny níže. Buďte opatrní u čehokoli, co se prodává jako něco, co váš účet učiní kvantově bezpečným již nyní.

**Nikdy nesdílejte svou obnovovací frázi** s nikým, kdo tvrdí, že dokáže vaši peněženku učinit kvantově bezpečnou. Je to podvod. Ignorujte kohokoli, kdo vás žádá o „migraci“ nebo „registraci“ klíčů k vaší peněžence, nebo abyste někam poslali své ETH za účelem jeho upgradu.

<Card size="lg" title="Sledujte postkvantovou práci Etherea" description="pq.ethereum.org sleduje plán, pokrok a výzkum a obsahuje průvodce pro držitele, vývojáře, stakery a infrastrukturní týmy." ctaLabel="Podívejte se, co to pro vás znamená" href="https://pq.ethereum.org/for-you/" />

### Pokud provozujete validátor {#validators}

Před 7. lednem a 26. lednem 2027 je nutné nainstalovat aktualizace klientů: [zkontrolujte upozornění pro validátory](/staking/#validator-notice).

Registrace postkvantových klíčů ještě není spuštěna, takže dnes není co registrovat. Podle současného konceptu Izar by validátor potřeboval registrovaný klíč nebo platnou konsolidaci, aby zůstal aktivní. [Podívejte se, kdo registruje klíč a co je stále otevřené](/roadmap/hegota/#registration).

### Pokud stavíte na Ethereu {#developers}

- **Auditujte každé místo, kde vaše kontrakty ověřují podpisy**, včetně `ecrecover`, povolení (permits) a vlastních ověřovatelů. [EIP-8151](https://eips.ethereum.org/EIPS/eip-8151), plánovaný pro Bogotá, mění způsob, jakým `ecrecover` zachází s migrovanými účty a kolik to stojí, takže nepřeposílejte pevných 3 000 gas. Nezahrnuje vlastní ověřovatele podpisů, které musíte zkontrolovat samostatně.
- **Otestujte povolení pro tokeny (EIP-2612) a autorizace převodů (EIP-3009)** proti migrovaným účtům.
- **Pokud vaše kontrakty používají `SELFDESTRUCT`**, zkontrolujte [pravidlo plánované pro Bogotá](/roadmap/hegota/#selfdestruct). Podle konceptu EIP-8141 by si účet, který odešle rámcovou transakci a zničí se, ponechal svou nonce, kód a úložiště, zatímco jeho zůstatek by byl stále převeden. Ostatní použití by fungovala stejně jako dnes.

[Kompletní pokyny pro vývojáře a infrastrukturní týmy](https://pq.ethereum.org/for-you/)

## Časté mylné představy {#misconceptions}

- **„Kvantové počítače už dokážou ukrást krypto.“** Žádný veřejně předvedený kvantový počítač nedokáže prolomit podpisy, které chrání účty na Ethereu.
- **„Kvantové počítače prolomí celé Ethereum.“** Ohrožena je pouze část jeho kryptografie. O hashovacích funkcích, které používají nové metody Etherea, není známo, že by je kvantové počítače dokázaly prolomit.
- **„Všichni musí přejít na nové peněženky do první poloviny roku 2027.“** Ne. To je [cíl Ethlabs pro přechod sítě](https://pq.ethereum.org/plan/), nikoli termín pro přechod peněženek, aplikací nebo uživatelů. [Většina držitelů dnes nemusí nic dělat](https://pq.ethereum.org/for-you/).
- **„Musím si koupit kvantově bezpečnou peněženku nebo token.“** Není nic, co byste si museli kupovat. Buďte obezřetní vůči komukoli, kdo něco takového prodává.
- **„Budu muset přesunout všechny své tokeny na novou adresu.“** Ne nutně. Rámcové transakce mají umožnit stávajícím účtům změnit způsob jejich zabezpečení. Některé možnosti, jako například určité chytré účty, používají novou adresu, proto si zkontrolujte, co vaše peněženka podporuje.

## Často kladené otázky {#faq}

<ExpandableCard title="Co se stane s neaktivními peněženkami?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

To je stále otevřená otázka. Některé účty nebyly použity roky. Jejich majitelé možná nevědí, že musí přejít, nebo k nim ztratili přístup. Komunita Etherea se zatím nedohodla, jak s nimi naložit. Pokud stále ovládáte neaktivní účet, možná jej budete moci přepnout, jakmile budou k dispozici nové metody a vaše peněženka je bude podporovat.

</ExpandableCard>

<ExpandableCard title="Jsou některé účty ohroženější než jiné?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

Ano. Budoucí kvantový počítač by k útoku na účet potřeboval jeho veřejný klíč a ne každý účet jej odhalil.

Přijetí ETH neodhalí veřejný klíč běžného účtu na Ethereu. Viditelná je pouze jeho adresa. Odeslání transakce odhalí veřejný klíč onchain. Některé offchain podpisy, jako je přihlášení do aplikace nebo schválení povolení pro token, jej mohou také odhalit komukoli, kdo podpis uvidí, i když účet nikdy neodeslal transakci.

Tuto dodatečnou ochranu mají pouze účty, jejichž veřejné klíče nebyly nikdy odhaleny. Není to trvalé řešení, protože použití účtu klíč odhalí.

</ExpandableCard>

<ExpandableCard title="Jak poznám, kdy mám přejít?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

Sledujte oficiální oznámení vaší peněženky. Podpora se bude lišit a ne každá peněženka ji přidá ve stejnou dobu. Můžete také [sledovat pokrok a nejnovější pokyny na pq.ethereum.org](https://pq.ethereum.org/for-you/). Buďte obezřetní vůči neočekávaným zprávám, které vás nabádají k rychlému jednání.

</ExpandableCard>

<ExpandableCard title="Učiní EIP-7702 můj účet kvantově bezpečným?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

Samo o sobě ne. Delegace EIP-7702 přidá k vašemu účtu kód chytrého kontraktu, ale váš původní klíč jej stále ovládá. Kvantově bezpečný účet potřebuje nový typ podpisu a způsob, jak vyřadit starý klíč.

</ExpandableCard>

<ExpandableCard title="A co prostředky v aplikacích DeFi, mostech nebo sítích vrstvy 2?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

Přepnutí vašeho účtu chrání to, co tento účet ovládá. Aplikace, mosty a sítě vrstvy 2 mají své vlastní zabezpečení a budou jej aktualizovat samostatně. Sledujte vlastní oznámení každého projektu ohledně jeho plánů.

</ExpandableCard>

## Další čtení {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_: plány, pokrok a výzkum týkající se postkvantové práce Etherea
- [Sledování přechodu PQAI](https://forkcast.org/pqai/) - _Forkcast_: stav upgradů a návrhů
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_: proč tato práce probíhá právě teď
- [Příprava Etherea na pokročilou umělou inteligenci](/roadmap/security/ai-resilience/): jak Ethereum posiluje svůj software a kryptografii proti pokrokům v umělé inteligenci
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_: odhady kvantového počítače potřebného k prolomení dnešních podpisů
