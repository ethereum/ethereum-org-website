---
title: "Příprava Etherea na pokročilou umělou inteligenci"
description: "Jak pokroky v umělé inteligenci mění bezpečnost Etherea, co je a co není v ohrožení a jak se v reakci na to protokol posiluje."
lang: cs
image: /images/roadmap/roadmap-security.png
alt: "Plán Etherea"
template: roadmap
summaryPoints:
  - Nástroje umělé inteligence nyní nacházejí softwarové chyby rychleji, než je lidé stíhají kontrolovat, a pomáhají útočníkům i obráncům
  - Odpovědí Etherea je posilování bezpečnosti prostřednictvím konzervativní kryptografie, formální verifikace a mnoha nezávislých týmů
  - Umělá inteligence a kvantové výpočty dnes nevyžadují, aby většina držitelů ETH něco dělala
---

Během pouhých několika let se modely umělé inteligence posunuly od stěží dokončeného řádku kódu k nacházení skutečných zranitelností v některých z nejvíce kontrolovaných softwarů na světě. Pro síť vybudovanou k ochraně hodnot na celá desetiletí to mění pohled na bezpečnost. Tato stránka vysvětluje, co umělá inteligence mění pro Ethereum, co nemění a jak se v reakci na to protokol posiluje.

Nadace Ethereum se připravuje na pokročilou umělou inteligenci a [hrozbu ze strany kvantových počítačů](/roadmap/security/quantum-resistance/) současně, protože velká část stejné práce řeší obojí. Cílem je Ethereum, které je „postkvantové“ a „post-AI“: postavené tak, aby zůstalo bezpečné ve světě s oběma těmito technologiemi.

<ExpandableCard title="Je dnes Ethereum ohroženo AI?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked is ethereum at risk from AI today?">

Žádná veřejně známá technika umělé inteligence nedokáže prolomit podpisy, které chrání účty na Ethereu, a většina držitelů ETH nemusí kvůli umělé inteligenci nic dělat. Bližší riziko spočívá v softwaru: umělá inteligence usnadňuje hledání chyb v kódu, a proto týmy, které budují klienty a aplikace Etherea, nyní svůj kód posilují. Výzkumníci také očekávají, že umělá inteligence urychlí výzkum, který by mohl nakonec oslabit matematiku za dnešními podpisy. Plánuje se, že validátoři přejdou na kvantově bezpečné podpisy jako první. Dokud tak neučiní, automatické penalizace za konfliktní hlasy validátorů jsou od 7. ledna 2027 pozastaveny, protože jeden zfalšovaný skupinový podpis by mohl být použit k penalizaci mnoha validátorů najednou.&#x2060;<sup>[[12]](#further-reading)</sup>

</ExpandableCard>

## Co umělá inteligence mění {#what-ai-changes}

Umělá inteligence ovlivňuje bezpečnost Etherea dvěma různými způsoby: urychluje hledání chyb v softwaru a může urychlit výzkum matematiky, na které stojí [kryptografie](/glossary/#cryptography).

### Hledání chyb v softwaru {#finding-bugs}

Modely umělé inteligence již nacházejí chyby v produkčním softwaru rychleji, než je lidé stíhají kontrolovat. Nadace Ethereum poznamenává, že to zahrnuje tisíce chyb v jádře Linux, jedné z nejvíce zkoumaných kódových bází na světě.&#x2060;<sup>[[1]](#further-reading)</sup>

Vše, co je postaveno na Ethereu, je software: klienti, kteří provozují síť, [chytré kontrakty](/glossary/#smart-contract), ze kterých jsou aplikace vytvořeny, a peněženky, které lidé používají. Stejné nástroje, které pomáhají útočníkům najít chybu, pomáhají i obráncům. Záleží na tom, kdo tam bude první a jak rychle bude chyba opravena.

### Oslabování matematiky v pozadí kryptografie {#weakening-the-math}

Kryptografie spoléhá na matematické problémy, o kterých se předpokládá, že jsou velmi těžko řešitelné. Podpisy Etherea například spoléhají na problémy zahrnující eliptické křivky. Modely umělé inteligence začínají vylepšovat algoritmy, které obstály po desetiletí, a výzkumníci z Nadace Ethereum neočekávají, že by matematika v pozadí kryptografie byla výjimkou.&#x2060;<sup>[[1]](#further-reading)</sup>

To neznamená, že umělá inteligence prolomí kryptografii Etherea. Jak říkají výzkumníci z Nadace Ethereum:

> To bezprostředně neznamená, že umělá inteligence může nebo dokáže prolomit předpoklady složitosti, na kterých naše kryptografie spoléhá.

Přidává to však nejistotu ohledně toho, jak dlouho budou dnešní předpoklady platit. Na rozdíl od kvantového útoku by lepší algoritmus nepotřeboval nové druhy hardwaru: mohl by běžet na dnešních nekvantových počítačích, jakmile by ho někdo objevil.

Kryptografické předpoklady mohou také náhle oslabit. V prosinci 2026 výzkumníci z Nadace Ethereum varovali, že BN254, eliptická křivka používaná některými aplikacemi pro soukromí a systémy důkazů s nulovou znalostí, „by nyní měla být považována za nezabezpečenou, a to i proti klasickým, nekvantovým útočníkům.“&#x2060;<sup>[[2]](#further-reading)</sup> Varování neuvádělo, jak byla slabina nalezena. Přišlo několik dní poté, co americké bezpečnostní agentury uvedly, že společnosti zabývající se umělou inteligencí zveřejnily objevy ovlivňující některou používanou kryptografii, přičemž nevyhodnotily žádnou bezprostřední, rozsáhlou hrozbu.&#x2060;<sup>[[3]](#further-reading)</sup> Varování neovlivňuje bezpečnost konsensu Etherea ani běžných účtů a ETH a tokeny v běžných peněženkách nevyžadují žádnou akci. Lidé, kteří používají aplikace spoléhající na BN254, by se měli řídit pokyny těchto aplikací.

## Jak Ethereum reaguje {#how-ethereum-is-responding}

Odpovědí Etherea na umělou inteligenci není jediná funkce. Je to závazek k **posilování bezpečnosti**: učinit každou vrstvu těžší k prolomení, a to i pro útočníka s mnohem lepšími nástroji.

### Konzervativní kryptografie {#conservative-cryptography}

Nadace Ethereum prosazuje přechod na **kryptografii založenou na hashi**, která spoléhá na jedny z nejkonzervativnějších a nejlépe prostudovaných dostupných matematických postupů. Ethereum již závisí na bezpečnosti hashovacích funkcí. Nová schémata podpisů stále vyžadují pečlivé přezkoumání toho, jak tyto funkce používají a jak jsou implementována. Výzkumníci z Nadace Ethereum doporučují pro veškerou tuto práci rodinu hashovacích funkcí Keccak, včetně Keccak-256, hashovací funkce, kterou Ethereum používá od svého spuštění, protože Keccak odolal letům pokusů o jeho prolomení a stále má širokou bezpečnostní rezervu.&#x2060;<sup>[[4]](#further-reading)</sup>

Stejný krok chrání před kvantovými počítači, a proto obě hrozby sdílejí jeden plán. Podpisy validátorů, uživatelské účty a data, která publikují [rollupy](/glossary/#rollups), by všechny přešly na nový systém, ačkoli o tom, jaké schéma podpisu budou účty používat, se stále rozhoduje. [Jak se Ethereum připravuje na kvantové počítače](/roadmap/security/quantum-resistance/#the-plan) vysvětluje každou část podrobněji.

### Formální verifikace {#formal-verification}

Testování může ukázat, že kód funguje v případech, které někoho napadlo otestovat. **Formální verifikace** jde ještě dál: používá matematický důkaz k tomu, aby ukázala, že se kód chová přesně tak, jak říká jeho specifikace, což může vyloučit celé třídy chyb, které specifikace a důkaz pokrývají. Na tom záleží více, když útočníci mohou hledat chyby strojovou rychlostí.

Výzkumníci Etherea chtějí, aby byly základní komponenty formálně verifikovány. Jedním z příkladů je EthLib: knihovna stavebních bloků Etherea, od hashovacích funkcí a podpisů až po pravidla konsenzu, se strojově kontrolovanými důkazy.&#x2060;<sup>[[5]](#further-reading)</sup> Nadace Ethereum také podporuje formální verifikaci zkEVM, systémů, které dokazují, že transakce na Ethereu byly provedeny správně, spolu se systémy důkazů, na které spoléhají.&#x2060;<sup>[[6]](#further-reading)</sup>

### Bezpečnost před funkcemi {#security-before-features}

Nadace Ethereum zdvojnásobila velikost svého týmu pro bezpečnost protokolu a stáhla jeden ze svých vlastních návrhů z původně plánovaného [upgradu Hegotá](/roadmap/hegota/), aby uvolnila inženýrský čas na posílení bezpečnosti.&#x2060;<sup>[[1]](#further-reading)</sup> V prosinci 2026 učinila z postkvantové bezpečnosti a bezpečnosti proti umělé inteligenci nejvyšší prioritu pro všechny své zaměstnance, „a to i na úkor pokroku v jiných plánech.“&#x2060;<sup>[[7]](#further-reading)</sup>

Jednodušší protokol také dává útočníkům méně prostoru k manipulaci. [Zjednodušení Etherea](/roadmap/security/#simpler-and-more-efficient-protocol) a odstranění technického dluhu je součástí stejného úsilí.

### Mnoho nezávislých týmů {#independent-teams}

Ethereum běží na [několika nezávisle vytvořených klientech](/developers/docs/nodes-and-clients/client-diversity/), což pomáhá omezit škody, které může způsobit chyba v kterémkoli z nich. [Program odměn za nalezení chyb](/bug-bounty/) odměňuje každého, kdo najde problém a zodpovědně ho nahlásí, a nástroje umělé inteligence mohou pomoci každému z těchto týmů nacházet a opravovat problémy rychleji.

## Co to znamená pro vás {#what-this-means-for-you}

- **Pokud držíte ETH:** většina držitelů dnes nemusí kvůli těmto hrozbám nic dělat. Pokud vám pozdější upgrade poskytne nové způsoby zabezpečení vašeho účtu, podpora se bude lišit podle peněženky, proto sledujte oficiální oznámení vaší peněženky. **Žádný upgrade po vás nikdy nebude vyžadovat, abyste někomu poslali své ETH nebo sdíleli svou obnovovací frázi.** Očekávejte, že podvodníci využijí titulky o umělé inteligenci a prolomené kryptografii k vyvolání paniky.
- **Pokud provozujete validátor:** udržujte svůj klientský software aktuální a [zkontrolujte aktuální upozornění pro validátory](/staking/#validator-notice).
- **Umělá inteligence také změnila podvody.** Deepfake videa, klonované hlasy a chatboti s umělou inteligencí, kteří odkazují na falešné webové stránky, se dnes běžně používají. [Naučte se, jak rozpoznat krypto podvody](/security/scams/).
- **Pokud necháte agenty umělé inteligence používat vaši peněženku:** dejte jim samostatný účet pouze s prostředky, které potřebují, a nastavte limity útraty. [Naučte se, jak spravovat schválení a delegování](/security/ethereum/#manage-approvals-permits-and-delegations).
- **Pokud stavíte na Ethereu:** předpokládejte, že útočníci mají nástroje umělé inteligence, které dokážou číst váš kód rychleji než jakýkoli člověk. Používejte audity, formální metody a programy odměn za nalezení chyb a používejte stejné nástroje umělé inteligence k hledání problémů dříve, než to udělají útočníci. Pokud vaše aplikace, rollup nebo most spoléhá na důkazy BN254, přezkoumejte nyní její obranu.

## Časová osa {#timeline}

Odolnost vůči AI sdílí svou časovou osu s [přechodem na kvantově bezpečnou kryptografii](/roadmap/security/quantum-resistance/#timeline). Jedná se o cíle pro síť, nikoli o závazky nebo termíny pro uživatele peněženek, a mohou se posunout.

- **Heze, poté Izar (termíny nejsou stanoveny):** Heze a doprovodný upgrade na exekuční vrstvě umožní validátorům registrovat kvantově odolné klíče. Plánuje se, že Izar na ně validátory přepne&#x2060;<sup>[[11]](#further-reading)</sup>
- **Bogota (pracovní cíl: konec prvního čtvrtletí nebo začátek druhého čtvrtletí 2027):** plánuje se, že tento upgrade umožní účtům přihlásit se ke kvantově odolným podpisům. Hlavní vývojáři tento cíl ponechali 29. prosince 2026, ale nejedná se o potvrzené datum&#x2060;<sup>[[11]](#further-reading)</sup>
- **První polovina 2027 (cíl Ethlabs):** cíl, který společnost Ethlabs stanovila 8. prosince 2026 pro postkvantovou základní vrstvu Etherea s odolností vůči AI. Neznamená to, že do té doby přejde každá peněženka, aplikace a síť vrstvy 2&#x2060;<sup>[[8]](#further-reading)</sup>

<LinkWithArrow href="https://pq.ethereum.org/plan/">Podívejte se na nejnovější informace o postkvantovém plánu Etherea</LinkWithArrow>

## Často kladené dotazy {#faq}

<ExpandableCard title="Může AI prolomit kryptografii Etherea?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked can AI break ethereum's cryptography?">

Zatím ne, pokud je známo. Není veřejně známa žádná technika umělé inteligence, která by prolomila podpisy chránící účty a validátory na Ethereu, a mnoho výzkumníků považuje náhlé prolomení za nepravděpodobné. Přesto se připravují, protože lepší algoritmus se může objevit kdykoli. Přechod na konzervativní kryptografii založenou na hashi toto riziko snižuje.

</ExpandableCard>

<ExpandableCard title="Proč jsou AI a kvantové výpočty považovány za jeden problém?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked why are AI and quantum treated as one problem?">

Obojí by mohlo oslabit matematiku, na kterou dnešní podpisy spoléhají, a nahrazení kryptografie eliptických křivek kryptografií založenou na hashi to řeší pro obojí. Považovat je za jeden program zabraňuje dvěma samostatným migracím. Softwarová stránka hrozby umělé inteligence potřebuje svou vlastní odpověď: posílení bezpečnosti a formální verifikaci. Někteří výzkumníci vidí tyto dva cíle spíše jako oddělené než doplňující se a poukazují na to, že přepisování klientského softwaru pro novou kryptografii přidává nový kód, který je třeba zabezpečit.&#x2060;<sup>[[9]](#further-reading)</sup>

</ExpandableCard>

<ExpandableCard title="Znamená 'post-AI', že je Ethereum v bezpečí před jakoukoli budoucí AI?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked does post-AI mean safe from any future AI?">

Ne. „Post-AI“ je cíl, nikoli záruka. Výzkumníci z Ethlabs, kteří stojí za plánem pro rok 2027, to popisují jako kryptografii, která spočívá na co nejmenším počtu předpokladů, a klientský software posílený proti modelům umělé inteligence, které nacházejí chyby ve velkém měřítku.&#x2060;<sup>[[10]](#further-reading)</sup> Žádný systém nelze certifikovat jako bezpečný proti všem budoucím schopnostem. Cílem je učinit Ethereum co nejtěžším k prolomení a neustále ho vylepšovat.

</ExpandableCard>

## Další čtení {#further-reading}

1. [PQAI #0: Příprava Etherea na postkvantový a post-AI svět](https://blog.ethereum.org/2026/11/23/pqai-0) - _Nadace Ethereum_
2. [Bezpečnostní varování ohledně křivky BN254](https://blog.ethereum.org/2026/12/06/bn254-security-warning) - _Nadace Ethereum_
3. [Společné prohlášení o nedávném pokroku v kryptografických schopnostech a schopnostech kybernetické bezpečnosti](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) - _CISA, NSA a ONCD_
4. [PQAI #1: Jeden hash vládne všem: Keccak-256 pro postkvantovou a post-AI éru Etherea](https://blog.ethereum.org/2026/11/24/pqai-1) - _Nadace Ethereum_
5. [EthLib: formálně verifikovaná primitiva Etherea](https://github.com/ethereum/EthLib) - _GitHub_
6. [Projekt verifikovaného zkEVM](https://verified-zkevm.org/) - _Nadace Ethereum_
7. [PQAI #2: Kryptografický válečný režim](https://blog.ethereum.org/2026/12/08/pqai-2) - _Nadace Ethereum_
8. [Postkvantový plán Etherea](https://pq.ethereum.org/plan/) - _Nadace Ethereum_
9. [Prvotní myšlenky o pqai27](https://hackmd.io/@mikeneuder/thoughts-on-pqai27) - _Mike Neuder_
10. [Pohled Ethlabs na postkvantové a post-AI časové osy](https://ethereum-magicians.org/t/an-ethlabs-view-on-post-quantum-and-post-ai-timelines-pqai27/30351) - _Ethlabs_
11. [Hovor All Core Devs Execution #252, 29. prosince 2026](https://forkcast.org/calls/acde/252/) - _Forkcast_
12. [Upgrade vrstvy konsensu na 7. ledna 2027: dočasné pozastavení automatických penalizací atestátorů](https://blog.ethereum.org/2026/12/29/cl-upgrade-jan727) - _Nadace Ethereum_

- [Příprava Etherea na kvantové počítače](/roadmap/security/quantum-resistance/)
- [Proč záleží na bezpečnosti](/security/)
