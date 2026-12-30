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
<AlertTitle size="lg">Vaše ETH je dnes v bezpečí. Většina držitelů zatím nemusí nic dělat.</AlertTitle>
<AlertDescription>

Žádný veřejně předvedený kvantový počítač nedokáže prolomit kryptografii Etherea. Výkonnější stroje by ji však jednoho dne mohly částečně prolomit, a proto se Ethereum připravuje s velkým předstihem.

K prosinci 2026 je [cílem v postkvantovém plánu Etherea](https://pq.ethereum.org/plan/) první polovina roku 2027 pro postkvantovou základní vrstvu Etherea. Toto je cíl pro síť, nikoli termín pro uživatele peněženek. Peněženky, aplikace a uživatelé budou přecházet postupně.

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

Plánovaný upgrade umožní peněženkám přidat nové typy podpisů, včetně těch kvantově odolných. Cílem je, abyste si ponechali svůj stávající účet a změnili způsob jeho zabezpečení, místo abyste přesouvali každý token na novou adresu. Přidání nového typu podpisu samo o sobě nestačí: původní klíč účtu musí být také vyřazen, aby nemohl obejít ten nový. Změny [naplánované pro upgrade Hegotá](/roadmap/hegota/#other-scheduled-changes) jsou navrženy tak, aby to umožnily. Některé aplikace, jako jsou protokoly DeFi a mosty, mohou také potřebovat své vlastní bezpečnostní aktualizace.

### Ochrana sítě {#protecting-the-network}

Validátoři přejdou na podpisy odolné vůči kvantovým počítačům. Ty jsou mnohem větší než ty dnešní a validátoři podepisují hlasy neustále. Aby síť běžela hladce, výzkumníci vytvářejí způsob, jak spojit mnoho podpisů do jednoho malého důkazu, který může kdokoli zkontrolovat.

### Ochrana škálovacích sítí {#protecting-scaling-networks}

Sítě [vrstvy 2](/layer-2/) publikují data na Ethereum, aby je mohl kdokoli zkontrolovat. Metoda, kterou Ethereum používá k ověření těchto dat, [závazky KZG](/roadmap/danksharding/#what-is-kzg), by mohla být prolomena kvantovým počítačem, takže bude nahrazena. Každá síť vrstvy 2 bude také muset upgradovat své vlastní systémy, jako jsou mosty a administrátorské klíče.

## Kdy ke změnám dojde? {#timeline}

Změny budou přicházet krok za krokem prostřednictvím několika upgradů sítě. Plánované upgrady se mohou před svým spuštěním ještě změnit.

K prosinci 2026 stanovuje [postkvantový plán Etherea](https://pq.ethereum.org/plan/) tyto kroky:

- **Nyní**: Výzkumné a klientské týmy testují nové metody na testovacích sítích.
- **První čtvrtletí 2027 (preferováno)**: Upgrade sítě [Hegotá](/roadmap/hegota/) má umožnit účtům přejít na kvantově bezpečné podpisy. Nadace Ethereum preferuje jeho spuštění v tomto čtvrtletí, ale hlavní vývojáři zatím nestanovili datum. Peněženky budou muset nové metody podporovat, než je lidé budou moci používat.
- **Podpisy validátorů (zatím nevybráno)**: Hegotá má umožnit validátorům zaregistrovat kvantově odolné klíče vedle jejich současných ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)). Samotná registrace klíče nic nemění, ale každý validátor si jej bude muset před přechodem zaregistrovat. Jak pak validátoři přejdou a zda se tak stane v Izaru nebo v pozdějším upgradu, se stále rozhoduje.
- **První polovina 2027 (cíl)**: Postkvantová základní vrstva Etherea, cíl, který Ethlabs stanovili 8. prosince 2026.
- **Poté**: Peněženky, aplikace a uživatelé přejdou na nové metody. To zabere čas a neexistuje žádné pevně stanovené datum.

Žádný z těchto upgradů zatím nemá potvrzené datum a žádný z nich není termínem pro uživatele peněženek.

## Co musí uživatelé udělat? {#what-users-need-to-do}

**Většina držitelů dnes nemusí nic dělat.** Pokračujte v používání své peněženky jako obvykle. Očekává se, že jakmile budou nové metody připraveny, poskytovatelé peněženek vysvětlí, jak na ně přejít.

Pokud držíte významné množství ETH nebo držíte klíče pro ostatní, před změnou svého nastavení si přečtěte nejnovější pokyny níže. Buďte opatrní u čehokoli, co se prodává jako něco, co váš účet učiní kvantově bezpečným již nyní.

**Nikdy nesdílejte svou obnovovací frázi** s nikým, kdo tvrdí, že dokáže vaši peněženku učinit kvantově bezpečnou. Je to podvod. Ignorujte kohokoli, kdo vás žádá o „migraci“ nebo „registraci“ klíčů k vaší peněžence, nebo abyste někam poslali své ETH za účelem jeho upgradu.

<Card size="lg" title="Sledujte postkvantovou práci Etherea" description="pq.ethereum.org sleduje plán, pokrok a výzkum a obsahuje průvodce pro držitele, vývojáře, stakery a infrastrukturní týmy." ctaLabel="Podívejte se, co to pro vás znamená" href="https://pq.ethereum.org/for-you/" />

## Časté mylné představy {#misconceptions}

- **„Kvantové počítače už dokážou ukrást krypto.“** Žádný veřejně předvedený kvantový počítač nedokáže prolomit podpisy, které chrání účty na Ethereu.
- **„Kvantové počítače prolomí celé Ethereum.“** Ohrožena je pouze část jeho kryptografie. O hashovacích funkcích, které používají nové metody Etherea, není známo, že by je kvantové počítače dokázaly prolomit.
- **„Všichni musí přejít na nové peněženky do první poloviny roku 2027.“** Ne. [Postkvantový plán Etherea](https://pq.ethereum.org/plan/) stanovuje cíl pro základní vrstvu Etherea, nikoli termín pro přechod všech peněženek, aplikací nebo uživatelů. [Většina držitelů dnes nemusí nic dělat](https://pq.ethereum.org/for-you/).
- **„Musím si koupit kvantově bezpečnou peněženku nebo token.“** Není nic, co byste si museli kupovat. Buďte obezřetní vůči komukoli, kdo něco takového prodává.
- **„Budu muset přesunout všechny své tokeny na novou adresu.“** Plán je takový, že si budete moci ponechat svůj účet a změnit způsob jeho zabezpečení.

## Často kladené otázky {#faq}

<ExpandableCard title="Co se stane s neaktivními peněženkami?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

To je stále otevřená otázka. Některé účty nebyly použity roky. Jejich majitelé možná nevědí, že musí přejít, nebo k nim ztratili přístup. Komunita Etherea se zatím nedohodla, jak s nimi naložit. Pokud máte neaktivní účet, který stále ovládáte, budete jej moci přepnout, jakmile budou k dispozici nové metody.

</ExpandableCard>

<ExpandableCard title="Jsou některé účty ohroženější než jiné?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

Ano, mírně. Když účet odešle svou první transakci, jeho veřejný klíč se stane viditelným onchain. Budoucí kvantový počítač by tento veřejný klíč potřeboval k útoku na účet. Účty, které pouze přijímaly prostředky a nikdy neměly onchain publikovaný podpis (jako je povolení pro token), ukazují pouze svou adresu, což poskytuje určitou dodatečnou ochranu. Tato ochrana končí ve chvíli, kdy účet odešle první transakci. Všechny účty by však měly přejít na nové metody, jakmile budou k dispozici.

</ExpandableCard>

<ExpandableCard title="Jak poznám, kdy mám přejít?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

Očekává se, že vám poskytovatel vaší peněženky dá vědět, jakmile budou nové metody k dispozici. Můžete také [sledovat pokrok a nejnovější pokyny na pq.ethereum.org](https://pq.ethereum.org/for-you/). Buďte obezřetní vůči neočekávaným zprávám, které vás nabádají k rychlému jednání.

</ExpandableCard>

<ExpandableCard title="Učiní EIP-7702 můj účet kvantově bezpečným?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

Samo o sobě ne. Delegace EIP-7702 přidá k vašemu účtu kód chytrého kontraktu, ale váš původní klíč jej stále ovládá. Kvantově bezpečný účet potřebuje nový typ podpisu a způsob, jak vyřadit starý klíč.

</ExpandableCard>

<ExpandableCard title="A co prostředky v aplikacích DeFi, mostech nebo sítích vrstvy 2?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

Přepnutí vašeho účtu chrání to, co tento účet ovládá. Aplikace, mosty a sítě vrstvy 2 mají své vlastní zabezpečení a budou jej aktualizovat samostatně. Sledujte vlastní oznámení každého projektu ohledně jeho plánů.

</ExpandableCard>

## Další čtení {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_: plány, pokrok a výzkum týkající se postkvantové práce Etherea
- [Sledování přechodu PQAI](https://forkcast.org/pqai/) - _Forkcast_: aktuální stav každého plánovaného upgradu a návrhu
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_: proč tato práce probíhá právě teď
- [Příprava Etherea na pokročilou umělou inteligenci](/roadmap/security/ai-resilience/): jak Ethereum posiluje svůj software a kryptografii proti pokrokům v umělé inteligenci
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_: odhady kvantového počítače potřebného k prolomení dnešních podpisů
