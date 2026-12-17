---
title: Glamsterdam
description: "Glamsterdam je další upgrade Etherea po Fusaka. Zjistěte, jak plánuje škálovat vrstvu 1 pomocí paralelního zpracování, ePBS a spravedlivějšího oceňování stavu."
lang: cs
template: upgrade
---

<Alert variant="update">
<AlertContent>
<AlertDescription>
Upgrade Glamsterdam je pouze jedním krokem v dlouhodobých cílech vývoje Etherea. Přečtěte si více o [plánu vývoje protokolu](/roadmap/) a [předchozích upgradech](/ethereum-forks/).
</AlertDescription>
</AlertContent>
</Alert>

Nadcházející upgrade Glamsterdam sítě [Ethereum](/) je navržen tak, aby uvolnil cestu pro další generaci škálování. Název Glamsterdam vznikl spojením slov „Amsterdam“ (upgrade exekuční vrstvy, pojmenovaný podle předchozího místa konání Devconnectu) a „Gloas“ (upgrade vrstvy konsensu, pojmenovaný podle hvězdy).

Glamsterdam běží na testnetu Sepolia od 6. října 2026. [Oznámení Nadace Ethereum](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule#glamsterdam-activation) potvrzuje aktivaci Hoodi na **15. prosince 2026 v 19:12:24 UTC** (epocha 143 616). Limit plynu bloku Hoodi se má ve stejné epoše zvýšit na 200 milionů, čímž se vyrovná síti Sepolia. Hlavní vývojáři **předběžně stanovili aktivaci na Mainnetu na 26. ledna 2027**, pokud upgrade Hoodi proběhne hladce. Sledujte postup na [časové ose Glamsterdamu na Forkcastu](https://forkcast.org/upgrade/glamsterdam).

V návaznosti na pokrok dosažený v upgradu [Fusaka](/roadmap/fusaka/) se Glamsterdam zaměřuje na škálování vrstvy 1 (L1) reorganizací způsobu, jakým síť zpracovává transakce a spravuje svou rostoucí databázi, čímž zásadně aktualizuje způsob, jakým Ethereum vytváří a ověřuje bloky.

Zatímco Fusaka se zaměřila na základní vylepšení, Glamsterdam posouvá cíle „Škálování L1“ a „Škálování blobů“ tím, že zakotvuje rozdělení povinností mezi různé účastníky sítě a zavádí efektivnější způsoby nakládání s daty, aby připravil [stav](/glossary/#state) na vysokou propustnost a paralelizaci.

Tato vylepšení zajišťují, že Ethereum zůstane rychlé, cenově dostupné a decentralizované i při zvládání větší aktivity, a zároveň udrží hardwarové požadavky zvládnutelné pro lidi provozující [uzly](/glossary/#node) doma.

<VideoWatch slug="ethereum-evolution-glamsterdam" />

## Vylepšení v Glamsterdamu {#improvements-in-glamsterdam}

<Alert variant="info">
<AlertContent>
<AlertDescription>
Tato stránka pokrývá vybrané změny v rámci Glamsterdamu, včetně plánovaného [zvýšení maximální velikosti kontraktu (EIP-7954)](https://eips.ethereum.org/EIPS/eip-7954). Úplný soubor plánovaných změn a podpůrných návrhů najdete v [meta EIP pro Glamsterdam](https://eips.ethereum.org/EIPS/eip-7773) a ve [sledovači EIP na Forkcastu](https://forkcast.org/upgrade/glamsterdam).
</AlertDescription>
</AlertContent>
</Alert>

Upgrade Glamsterdam se zaměřuje na tři hlavní cíle:

- Zrychlení zpracování (paralelizace): Reorganizace způsobu, jakým síť zaznamenává datové závislosti, aby mohla bezpečně zpracovávat mnoho transakcí současně namísto pomalé sekvence jedné po druhé.
- Rozšíření kapacity: Rozdělení náročné práce při vytváření a ověřování bloků, což síti poskytne více času na šíření většího množství dat bez zpomalení.
- Prevence bobtnání databáze (udržitelnost): Úprava síťových poplatků tak, aby přesně odrážely dlouhodobé hardwarové náklady na ukládání nových dat, odblokování budoucího zvyšování limitu plynu a zároveň zabránění degradaci výkonu hardwaru.

Stručně řečeno, Glamsterdam zavede strukturální změny, které zajistí, že s rostoucí kapacitou sítě zůstane udržitelná a její výkon zůstane vysoký.

## Škálování vrstvy 1 (L1) a paralelní zpracování {#scale-l1}

Smysluplné škálování vrstvy 1 (L1) vyžaduje odklon od předpokladů důvěry mimo protokol a omezení sériového provádění. Glamsterdam to řeší zakotvením oddělení určitých povinností při vytváření bloků a zavedením nových datových struktur, které síti umožňují připravit se na paralelní zpracování.

### Hlavní bod: Zakotvené oddělení navrhovatele a tvůrce (ePBS) {#epbs}

<EipTag upgrade="glamsterdam" id={7732} />

- Odstraňuje předpoklady důvěry mimo protokol a závislost na relé třetích stran
- Podporuje škálování vrstvy 1 (L1) tím, že umožňuje mnohem větší exekuční payloady díky prodlouženým oknům pro šíření
- Zavádí platby tvůrcům nevyžadující důvěru přímo do protokolu 
- Vyžaduje architektonické aktualizace pro staking pooly, aby bylo umožněno monitorování nevyžadující důvěru, ačkoli celkový uživatelský zážitek ze stakingu se zlepšuje díky vylepšenému procesu výběru tvůrce

V současné době proces navrhování a vytváření bloků zahrnuje předání mezi navrhovateli bloků a tvůrci bloků. Vztah mezi navrhovateli a tvůrci není součástí základního protokolu Etherea, takže se spoléhá na důvěryhodný middleware třetích stran, software (relé) a důvěru mezi subjekty mimo protokol.

Vztah mezi navrhovateli a tvůrci mimo protokol také vytváří „horkou cestu“ během validace bloku, která nutí [validátory](/glossary/#validator) spěchat s vysíláním a prováděním transakcí v těsném dvousekundovém okně, což omezuje množství dat, které síť dokáže zpracovat.

**Zakotvené oddělení navrhovatele a tvůrce (ePBS, neboli EIP-7732)** formálně odděluje práci navrhovatele (který vybírá blok konsensu) od tvůrce (který sestavuje exekuční payload), čímž toto předání zakotvuje přímo do protokolu. 

Zabudování výměny payloadu bloku za platbu nevyžadující důvěru přímo do protokolu odstraňuje potřebu middlewaru třetích stran (jako je MEV-Boost). Tvůrci a navrhovatelé se však stále mohou rozhodnout používat relé nebo middleware mimo protokol pro komplexní funkce, které ještě nejsou součástí základního protokolu. 

K vyřešení úzkého hrdla „horké cesty“ zavádí ePBS také Výbor pro včasnost payloadu (PTC) a logiku dvojího termínu, což validátorům umožňuje samostatně potvrzovat blok konsensu a včasnost exekučního payloadu pro maximalizaci propustnosti.

<VideoWatch slug="proposer-builder-separation" />

Oddělení rolí navrhovatele a tvůrce na úrovni protokolu rozšiřuje okno pro šíření (neboli čas dostupný pro šíření dat po síti) ze 2 sekund na přibližně 9 sekund.

Nahrazením middlewaru a relé mimo protokol mechanismy uvnitř protokolu snižuje ePBS závislosti na důvěře a umožňuje Ethereu bezpečně zpracovávat mnohem větší množství dat (jako je více blobů pro [vrstvy 2 (L2)](/glossary/#layer-2)) bez zatěžování sítě.

**Zdroje**: [Technická specifikace EIP-7732](https://eips.ethereum.org/EIPS/eip-7732)

### Hlavní bod: Seznamy přístupů na úrovni bloku (BAL) {#bals}

<EipTag upgrade="glamsterdam" id={7928} />

- Eliminuje úzká hrdla sekvenčního zpracování poskytnutím předběžné mapy všech transakčních závislostí, čímž připravuje půdu pro to, aby validátory mohly zpracovávat mnoho transakcí paralelně namísto jedné po druhé
- Umožňuje uzlům aktualizovat své záznamy čtením konečných výsledků bez nutnosti přehrávat každou transakci (synchronizace bez exekuce), což výrazně zrychluje synchronizaci uzlu se sítí
- Eliminuje dohady a umožňuje validátorům předem načíst všechna potřebná data najednou namísto jejich postupného objevování, což výrazně zrychluje validaci

Dnešní Ethereum je jako jednoproudá silnice; protože síť neví, jaká data bude transakce potřebovat nebo měnit (například kterých účtů se transakce dotkne), dokud není transakce spuštěna, validátory musí zpracovávat transakce jednu po druhé v přísné sekvenční řadě. Kdyby se pokusily zpracovat transakce všechny najednou, aniž by znaly tyto závislosti, dvě transakce by se mohly náhodně pokusit změnit přesně stejná data ve stejnou dobu, což by způsobilo chyby.

**Seznamy přístupů na úrovni bloku (BAL, neboli EIP-7928)** fungují jako mapa pro síť, která podrobně popisuje, ke kterým částem databáze se bude přistupovat před zahájením práce. Exekuční vrstva ukládá úplný seznam přístupů k bloku, včetně každé změny účtu, které se transakce dotknou, spolu s konečnými výsledky těchto změn (všechny přístupy ke stavu a hodnoty po exekuci). Aby byly bloky lehké, hlavička bloku obsahuje nové pole s jedinečným digitálním otiskem (záznam hash) tohoto seznamu.

Protože poskytují okamžitý přehled o tom, které transakce se nepřekrývají, umožňují BAL uzlům provádět paralelní čtení z disku a načítat informace pro mnoho transakcí současně. Síť může bezpečně seskupovat nesouvisející transakce a zpracovávat je paralelně.

Vzhledem k tomu, že BAL obsahuje konečné výsledky transakcí (hodnoty po exekuci), když se uzly sítě potřebují synchronizovat s aktuálním stavem sítě, mohou tyto konečné výsledky zkopírovat a aktualizovat své záznamy. Validátory již nemusí přehrávat všechny složité transakce od začátku, aby věděly, co se stalo, což zrychluje a usnadňuje připojení nových uzlů k síti.

Paralelní čtení z disku umožněné pomocí BAL bude významným krokem k budoucnosti, kdy Ethereum bude moci zpracovávat mnoho transakcí najednou, což výrazně zvýší rychlost sítě.

#### eth/71 Výměna seznamu přístupů k bloku {#bale}

<EipTag upgrade="glamsterdam" id={8159} />

Výměna seznamu přístupů k bloku (eth/71 neboli EIP-8159) je přímým síťovým doplňkem k seznamům přístupů na úrovni bloku. Zatímco BAL odemykají paralelní provádění, eth/71 upgraduje peer-to-peer protokol tak, aby uzlům umožnil tyto seznamy skutečně sdílet po síti. Výměna seznamu přístupů k bloku, která je nyní vyžadována pro všechny klienty exekuční vrstvy, umožní rychlejší synchronizaci a umožní uzlům provádět aktualizace stavu bez exekuce.

**Zdroje**:

- [Technická specifikace EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)
- [Technická specifikace EIP-8159](https://eips.ethereum.org/EIPS/eip-8159)

## Udržitelnost sítě {#network-sustainability}

S tím, jak síť Ethereum roste rychleji, je důležité zajistit, aby náklady na její používání odpovídaly opotřebení hardwaru, na kterém Ethereum běží. Síť musí zvýšit své celkové kapacitní limity, aby mohla bezpečně škálovat a zpracovávat více transakcí.

### Zvýšení nákladů na gas za vytvoření stavu {#state-creation-gas-cost-increase}

<EipTag upgrade="glamsterdam" id={8037} />

- Zajišťuje, že poplatky za vytvoření nových účtů nebo chytrých kontraktů přesně odrážejí dlouhodobou zátěž, kterou představují pro databázi Etherea
- Stanovuje pevnou **cenu za bajt stavu (CPSB)** pomocí modelu, který cílí na růst stavu o 120 GiB ročně při limitu plynu bloku 150 milionů a očekávaném využití.
- Měří vytváření stavu odděleně od exekuce v rámci jednoho limitu plynu transakce.

Přidávání nových účtů, tokenů a [chytrých kontraktů](/glossary/#smart-contract) vytváří trvalá data (známá jako „stav“), která musí každý počítač provozující síť uchovávat donekonečna. Současné poplatky za přidávání nebo čtení těchto dat jsou nekonzistentní a nemusí nutně odrážet skutečnou dlouhodobou zátěž úložiště, kterou představují pro hardware sítě.

Některé akce, které vytvářejí stav na Ethereu, jako je vytváření nových účtů nebo nasazení velkých chytrých kontraktů, byly relativně levné ve srovnání s trvalým úložným prostorem, který zabírají na uzlech sítě, například nasazení kontraktu je na bajt výrazně levnější než vytváření úložných slotů.

Vzhledem k tomu, že Ethereum zvyšuje limit plynu bloku, podhodnocené vytváření stavu by mohlo způsobit, že databáze poroste rychleji, než s čím dokážou provozovatelé uzlů držet krok.

**Zvýšení nákladů na gas za vytvoření stavu (EIP-8037)** zajišťuje, že náklady na vytvoření trvalých dat budou více odpovídat tomu, kolik dat daná operace přidá. Modelovaný cíl růstu není limitem úložiště ani předpovědí pro každý limit plynu. Limit 200 milionů oznámený pro Hoodi je nastavení testnetu, nikoli minimum pro Mainnet. Po přezkoumání toho, jak změna cen ovlivní stávající kontrakty, se hlavní vývojáři rozhodli pokračovat bez změny pravidel protokolu.

Transakce má stále jeden limit plynu. EIP-8037 účtuje exekuci a nový stav odděleně: vytváření stavu čerpá nejprve z vyhrazené části gasu transakce, zatímco exekuce má svůj vlastní limit. Zvýšení maximální velikosti kontraktu vychází z [EIP-7954](https://eips.ethereum.org/EIPS/eip-7954), nikoli z rezervy gasu.

Přesnější a předvídatelnější oceňování ukládání dat pomůže Ethereu bezpečně zvýšit jeho rychlost a kapacitu bez bobtnání databáze. Tato udržitelnost umožní provozovatelům uzlů nadále používat (relativně) cenově dostupný hardware po mnoho let, čímž udrží domácí staking přístupný pro zachování decentralizace sítě.

**Zdroje**: [Technická specifikace EIP-8037](https://eips.ethereum.org/EIPS/eip-8037)

### Aktualizace nákladů na gas za přístup ke stavu {#state-access-gas-cost-update}

<EipTag upgrade="glamsterdam" id={8038} />

- Zvyšuje náklady na gas, když aplikace čtou nebo aktualizují informace trvale uložené na Ethereu (operační kódy pro přístup ke stavu), aby přesně odpovídaly výpočetní práci, kterou tyto příkazy vyžadují
- Posiluje odolnost sítě tím, že zabraňuje útokům typu odepření služby (denial-of-service), které zneužívají uměle levné operace čtení dat

S tím, jak rostl stav Etherea, se vyhledávání a čtení starých dat („přístup ke stavu“) stalo pro uzly náročnějším a pomalejším na zpracování. Poplatky za tyto akce zůstaly stejné, i když je nyní vyhledávání informací o něco dražší (z hlediska výpočetního výkonu).

V důsledku toho jsou některé specifické příkazy v současné době podhodnocené vzhledem k práci, kterou nutí uzel vykonat. Například `EXTCODESIZE` a `EXTCODECOPY` jsou podhodnocené, protože vyžadují dvě samostatná čtení z databáze – jedno pro objekt účtu a druhé pro skutečnou velikost kódu nebo bajtkód.

**Aktualizace nákladů na gas za přístup ke stavu (neboli EIP-8038)** zvyšuje konstanty gasu pro operační kódy pro přístup ke stavu, jako je vyhledávání dat účtů a kontraktů, aby odpovídaly výkonu moderního hardwaru a velikosti stavu.

Sladění nákladů na přístup ke stavu také pomáhá učinit Ethereum odolnějším. Protože tyto náročné akce čtení dat jsou uměle levné, mohl by škodlivý útočník zahltit síť tisíci složitých datových požadavků v jediném bloku, než by dosáhl limitu poplatků sítě, což by mohlo způsobit zastavení nebo pád sítě (útok typu odepření služby). I bez zlých úmyslů nejsou vývojáři ekonomicky motivováni k vytváření efektivních aplikací, pokud je čtení síťových dat příliš levné.

Díky přesnějšímu oceňování akcí přístupu ke stavu může být Ethereum odolnější vůči náhodným nebo úmyslným zpomalením, zatímco sladění síťových nákladů s hardwarovou zátěží se ukazuje jako udržitelnější základ pro budoucí zvyšování limitu plynu.

**Zdroje**: [Technická specifikace EIP-8038](https://eips.ethereum.org/EIPS/eip-8038)

## Odolnost sítě {#network-resilience}

Vylepšení povinností validátorů a procesů výstupu zajišťují stabilitu sítě během událostí hromadné penalizace a urychlují to, jak rychle mohou stakeři přesouvat svůj stake. Tato vylepšení činí síť stabilnější a zajišťují, že se všemi účastníky, velkými i malými, je zacházeno spravedlivě.

### Vyloučení penalizovaných validátorů z navrhování {#exclude-slashed-validators}

<EipTag upgrade="glamsterdam" id={8045} />

- Zabraňuje tomu, aby byli penalizovaní validátoři vybráni k navrhování budoucích bloků, čímž se eliminují zaručeně zmeškané sloty
- Udržuje Ethereum v hladkém a spolehlivém chodu a zabraňuje vážným výpadkům v případě události hromadné penalizace

V současné době, i když je validátor penalizován (potrestán za porušení pravidel nebo za to, že nefunguje podle očekávání), systém jej může stále vybrat, aby vedl blok v blízké budoucnosti, když generuje budoucí výhledy navrhovatelů.

Protože bloky od penalizovaných navrhovatelů jsou automaticky odmítnuty jako neplatné, způsobuje to, že síť zmešká sloty a zpožďuje obnovu sítě během událostí hromadné penalizace.

**Vyloučení penalizovaných validátorů z navrhování (neboli EIP-8045)** jednoduše odfiltruje penalizované validátory z výběru pro budoucí povinnosti. To zlepšuje odolnost řetězce tím, že zajišťuje, aby byli k navrhování bloků vybráni pouze zdraví validátoři, čímž se udržuje kvalita služeb během výpadků sítě.

**Zdroje**: [Technická specifikace EIP-8045](https://eips.ethereum.org/EIPS/eip-8045)

### Zvýšení limitu fluktuace pro výstup a konsolidaci {#increase-exit-and-consolidation-churn}

<EipTag upgrade="glamsterdam" id={8061} />

- Výrazně zkracuje dobu výběru ze stakingu tím, že umožňuje škálovat kapacitu výstupu s celkovým množstvím stakovaného ETH, namísto toho, aby byla omezena pevnou sazbou
- Poskytuje konsolidacím validátorů jejich vlastní vyhrazenou kapacitu fronty, čímž urychluje přechod na větší a efektivnější validátory
- Udržuje bezpečnost sítě prostřednictvím pečlivě analyzovaných bezpečnostních parametrů

Limit fluktuace Etherea je bezpečnostní limit rychlosti, jakou mohou validátoři vstupovat, vystupovat nebo slučovat (konsolidovat) své stakované ETH, aby se zajistilo, že bezpečnost sítě nebude nikdy destabilizována. Dnes výstupy a aktivace sdílejí jeden zastropovaný limit, takže v obdobích vysoké poptávky mohou stakeři čelit dlouhému čekání na výběr svého ETH. Konsolidace, při kterých se validátoři slučují do větších s až 2 048 ETH (umožněno [upgradem Pectra](/roadmap/pectra)), také soutěží o tuto omezenou kapacitu, což znamená, že konsolidace celé sady validátorů by při současném tempu trvala roky.

**Zvýšení limitu fluktuace pro výstup a konsolidaci (neboli EIP-8061)** reorganizuje tyto limity do samostatných pruhů:

- Aktivace validátorů si zachovávají svůj stávající zastropovaný limit, beze změny
- Výstupy již nejsou zastropovány a místo toho se škálují s celkovým množstvím stakovaného ETH
- Konsolidace získávají svou vlastní vyhrazenou kapacitu, zhruba poloviční oproti kombinovanému limitu aktivace a výstupu

Při současných úrovních stakingu to zvyšuje kapacitu výstupu zhruba 4x a kapacitu konsolidace zhruba 2x, což znamená, že stakeři mohou vybírat své ETH mnohem rychleji v obdobích vysoké poptávky a síť rychleji přechází na menší a efektivnější sadu validátorů.

Protože se stake může pohybovat do sítě a ze sítě rychleji, změna zhruba na polovinu zkracuje dobu, po kterou může uzel zůstat offline, než bude potřebovat nedávný důvěryhodný kontrolní bod, aby se mohl bezpečně znovu připojit k síti (období slabé subjektivity, z přibližně 15,7 dne na přibližně 7 dní). Tento kompromis byl pečlivě analyzován, aby se zajistilo zachování bezpečnosti sítě.

**Zdroje**: [Technická specifikace EIP-8061](https://eips.ethereum.org/EIPS/eip-8061)

## Zlepšení uživatelského a vývojářského zážitku {#improve-user-developer-experience}

Upgrade Glamsterdam sítě Ethereum si klade za cíl zlepšit uživatelský zážitek, vylepšit objevitelnost dat a zvládnout rostoucí velikosti zpráv, aby se zabránilo selháním synchronizace. To usnadňuje sledování toho, co se děje onchain, a zároveň zabraňuje technickým zádrhelům při škálování sítě.

### Vnitřní gas transakce založený na zdrojích {#reduce-intrinsic-transaction-gas-costs}

<EipTag upgrade="glamsterdam" id={2780} />

- Rozděluje paušální základní cenu každé transakce na samostatné poplatky za práci, kterou transakce skutečně způsobuje
- Udržuje standardní převod ETH mezi existujícími účty na 21 000 gas
- Způsobuje, že převod, který vytvoří nový účet, za tento účet zaplatí, čímž se jeho cena zvýší na přibližně 204 600 gas

Dnes každá transakce na Ethereu platí stejnou paušální základní cenu 21 000 gas, ať už se jedná o jednoduchou platbu, nebo o vytvoření nového účtu, který musí každý uzel navždy uchovávat. **Vnitřní gas transakce založený na zdrojích (neboli EIP-2780)** rozděluje tuto paušální cenu na její části: ověření podpisu odesílatele a aktualizaci jeho účtu, kontaktování příjemce a zápis nového zůstatku příjemce. U převodu ETH na existující účet se tyto položky stále sčítají na 21 000 gas, takže každodenní platby stojí stejně jako dříve.

Rozdíl je u převodů, které vytvářejí nový účet. Odeslání ETH na adresu, která nikdy nic nedržela, přidává trvalý nový záznam do stavu Etherea. Podle EIP-2780 tento převod také platí [poplatek za vytvoření stavu](#state-creation-gas-cost-increase) stanovený v EIP-8037, v současnosti 183 600 gas, což celkem činí přibližně 204 600 gas, tedy zhruba desetinásobek standardního převodu. Poplatek se řídí cenou za bajt stavu podle EIP-8037, takže se může změnit, pokud bude tato cena aktualizována.

**Co to znamená pro peněženky a aplikace**: poplatek za nový účet se uplatňuje po přijetí transakce, nikoli při kontrole, která rozhoduje o její platnosti. Převod na novou adresu odeslaný s příliš malým množstvím gasu je stále zahrnut do bloku, ale žádné ETH se nepřesunou a odesílatel přijde o poplatek. Peněženky, burzy a aplikace, které používají pevný limit plynu, jako je 21 000, nebo předpokládají, že vytěžený převod byl vždy úspěšný, musí místo toho odhadovat gas pro každý převod.

**Zdroje**: [Technická specifikace EIP-2780](https://eips.ethereum.org/EIPS/eip-2780)

### Deterministické předběžné nasazení továrny {#deterministic-factory-predeploy}

<EipTag upgrade="glamsterdam" id={7997} />

- Poskytuje vývojářům nativní způsob, jak nasadit aplikace a peněženky s chytrými kontrakty na přesně stejnou adresu napříč více řetězci
- Umožňuje uživatelům mít stejnou adresu chytré peněženky na více sítích vrstvy 2 (L2), což snižuje kognitivní zátěž, zmatek a riziko náhodné ztráty prostředků
- Nahrazuje zástupná řešení, která vývojáři v současnosti používají k dosažení této parity, což usnadňuje a činí bezpečnějším vytváření meziřetězcových peněženek a aplikací

Pokud má dnes uživatel peněženku s chytrým kontraktem s účty napříč více řetězci kompatibilními s virtuálním strojem Etherea (EVM), často skončí se zcela odlišnou adresou na různých sítích. To je nejen matoucí, ale může to vést k náhodné ztrátě prostředků.

**Deterministické předběžné nasazení továrny (neboli EIP-7997)** poskytuje vývojářům nativní, vestavěný způsob, jak nasadit své decentralizované aplikace a peněženky s chytrými kontrakty na přesně stejnou adresu napříč více EVM řetězci, včetně sítě Ethereum Mainnet, sítí vrstvy 2 (L2) a dalších. Pokud by byl přijat, umožnil by uživateli mít přesně stejnou adresu na každém zúčastněném řetězci, což by výrazně snížilo kognitivní zátěž a potenciál pro chybu uživatele.

Deterministické předběžné nasazení továrny funguje tak, že trvale umístí minimální, specializovaný tovární program na identické místo (konkrétně na adresu 0x12) na každém zúčastněném řetězci kompatibilním s EVM. Jeho cílem je poskytnout univerzální, standardní tovární kontrakt, který může přijmout jakákoli síť kompatibilní s EVM; dokud se EVM řetězec účastní a přijme tento standard, vývojáři jej budou moci použít k nasazení svých chytrých kontraktů na přesně stejnou adresu v této síti.

Tato standardizace zjednodušuje vytváření a správu meziřetězcových aplikací pro vývojáře a širší ekosystém. Vývojáři již nemusí vytvářet vlastní kód specifický pro daný řetězec, aby propojili svůj software napříč různými sítěmi, místo toho používají tuto univerzální továrnu k vygenerování přesně stejné adresy pro svou aplikaci všude. Kromě toho mohou průzkumníci bloků, sledovací služby a peněženky snadněji identifikovat a propojit tyto aplikace a účty napříč různými řetězci, čímž se vytvoří jednotnější a plynulejší meziřetězcové prostředí pro všechny účastníky na bázi Etherea.

**Zdroje**: [Technická specifikace EIP-7997](https://eips.ethereum.org/EIPS/eip-7997)

### Převody a spalování ETH emitují log {#eth-transfers-and-burns-emit-a-log}

<EipTag upgrade="glamsterdam" id={7708} />

- Automaticky generuje trvalý záznam (log) pokaždé, když je ETH převedeno nebo spáleno
- Opravuje historické slepé místo, které umožňuje aplikacím, burzám a mostům spolehlivě detekovat vklady uživatelů bez ad-hoc sledovacích nástrojů

Na rozdíl od tokenů (ERC-20) běžné převody ETH mezi chytrými kontrakty neemitují jasnou stvrzenku (standardní log), což ztěžuje jejich sledování burzami a aplikacemi.

Převody a spalování ETH emitují log (neboli EIP-7708) činí pro síť povinným emitovat standardní událost logu pokaždé, když je přesunuto nebo spáleno nenulové množství ETH.

To peněženkám, burzám a provozovatelům mostů mnohem usnadní a zpolehliví přesné sledování vkladů a pohybů bez vlastních nástrojů.

**Zdroje**: [Technická specifikace EIP-7708](https://eips.ethereum.org/EIPS/eip-7708)

### eth/70 částečné seznamy stvrzenek bloku {#eth-70-partial-block-receipt-lists}

<EipTag upgrade="glamsterdam" id={7975} />

S tím, jak zvyšujeme množství práce, kterou může Ethereum vykonat, se seznamy stvrzenek za tyto akce (datové záznamy těchto transakcí) stávají tak velkými, že by mohly potenciálně způsobit selhání uzlů sítě při pokusu o vzájemnou synchronizaci dat.

Částečné seznamy stvrzenek bloku eth/70 (neboli EIP-7975), které jsou nyní požadavkem pro všechny klienty exekuční vrstvy, zavádějí nový způsob vzájemné komunikace uzlů (eth/70), který umožňuje rozdělit tyto velké seznamy na menší, lépe zvládnutelné části. eth/70 zavádí systém stránkování pro komunikační protokol sítě, který umožňuje uzlům rozdělit seznamy stvrzenek bloku a bezpečně požadovat data v menších, lépe zvládnutelných částech.

Tato změna by zabránila selháním synchronizace sítě v obdobích silné aktivity. V konečném důsledku to připravuje půdu pro to, aby Ethereum v budoucnu zvýšilo kapacitu svých bloků a zpracovávalo více transakcí na blok, aniž by došlo k přetížení fyzického hardwaru synchronizujícího řetězec.

**Zdroje**: [Technická specifikace EIP-7975](https://eips.ethereum.org/EIPS/eip-7975)

## Další čtení {#further-reading}

- [Plán vývoje Etherea](/roadmap/)
- [Forkcast: Glamsterdam](https://forkcast.org/upgrade/glamsterdam)
- [Meta EIP pro Glamsterdam](https://eips.ethereum.org/EIPS/eip-7773)
- [Oznámení na blogu o aktualizaci priorit protokolu pro rok 2026](https://blog.ethereum.org/2026/02/18/protocol-priorities-update-2026)
- [Podcast The Daily Gwei Refuel - Postkvantové Ethereum, Glamsterdam se blíží](https://www.youtube.com/watch?v=qx9sd50uQjQ)

## Často kladené dotazy {#faq}

### Jak lze převést ETH po hard forku Glamsterdam? {#how-can-eth-be-converted-after-the-hardfork}

- **Pro vaše ETH není vyžadována žádná akce**: Po upgradu Glamsterdam není nutné vaše ETH převádět ani upgradovat. Zůstatky na vašich účtech zůstanou stejné a ETH, které aktuálně držíte, zůstane po hard forku přístupné ve své stávající podobě.
- **Pozor na podvody!** <Emoji text="⚠️" /> **kdokoli, kdo vám dává pokyn k „upgradu“ vašeho ETH, se vás snaží podvést.** V souvislosti s tímto upgradem nemusíte dělat vůbec nic. Vaše aktiva zůstanou zcela nedotčena. Pamatujte, že být informován je nejlepší obranou proti podvodům.

[Více o rozpoznávání a vyhýbání se podvodům](/security/scams/)

### Ovlivní upgrade Glamsterdam všechny uzly a validátory Etherea? {#does-the-glamsterdam-upgrade-affect-all-ethereum-nodes-and-validators}

Ano, upgrade Glamsterdam vyžaduje aktualizace jak [exekučních klientů, tak klientů konsensu](/developers/docs/nodes-and-clients/). Protože tento upgrade zavádí zakotvené oddělení navrhovatele a tvůrce (ePBS), provozovatelé uzlů budou muset zajistit, aby byli jejich klienti aktualizováni tak, aby zvládali nové způsoby, jakými jsou bloky vytvářeny, validovány a potvrzovány sítí.

Všichni hlavní klienti Etherea vydají verze podporující hard fork označené jako vysoká priorita. O tom, kdy budou tyto verze k dispozici, se můžete informovat v repozitářích klientů na GitHubu, na jejich [kanálech na Discordu](https://ethstaker.org/support), na [Discordu EthStaker](https://dsc.gg/ethstaker) nebo přihlášením k odběru blogu Etherea pro aktualizace protokolu.

Pro udržení synchronizace se sítí Ethereum po upgradu musí provozovatelé uzlů zajistit, že používají podporovanou verzi klienta. Upozorňujeme, že informace o vydáních klientů jsou časově citlivé a uživatelé by se měli řídit nejnovějšími aktualizacemi pro nejaktuálnější podrobnosti.

### Co musím jako staker udělat pro upgrade Glamsterdam? {#as-a-staker-what-do-i-need-to-do-for-the-glamsterdam-upgrade}

Pokud provádíte staking na Hoodi, aktualizujte před aktivací své exekuční klienty i klienty konsensu. Použijte [verze kompatibilní s Hoodi a pokyny pro provozovatele](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule#client-releases). Toto oznámení týkající se testnetu nevyžaduje žádnou akci od stakerů na Mainnetu. Sledujte [Oznámení o protokolu na blogu EF](https://blog.ethereum.org/category/protocol), kde najdete samostatné oznámení pro Mainnet.

Chcete-li ověřit své nastavení předtím, než bude Glamsterdam aktivován na Mainnetu, můžete spustit validátor na testnetech. Forky testnetů jsou také oznamovány v e-mailové konferenci a na blogu.

### Jaká vylepšení bude Glamsterdam zahrnovat pro škálování vrstvy 1 (L1)? {#what-improvements-will-glamsterdam-include-for-l1-scaling}

Hlavní funkcí je ePBS (EIP-7732), která odděluje náročný úkol validace síťových transakcí od úkolu dosažení konsensu. To rozšiřuje okno pro šíření dat ze 2 sekund na zhruba 9 sekund, čímž se odblokovává schopnost Etherea bezpečně zvládat mnohem vyšší propustnost transakcí a pojmout více datových blobů pro sítě vrstvy 2 (L2).

### Sníží Glamsterdam poplatky na Ethereu (vrstva 1)? {#will-glamsterdam-lower-fees-on-ethereum-layer-1}

Ne přímo. Podle [vnitřního gasu transakce založeného na zdrojích (EIP-2780)](#reduce-intrinsic-transaction-gas-costs) stojí standardní převod ETH mezi existujícími účty stále 21 000 gas. Akce, které vytvářejí nový stav, jako je odeslání ETH na zcela novou adresu, se prodraží, protože nyní platí za trvalá data, která přidávají.

V delším horizontu Glamsterdam zavádí seznamy přístupů na úrovni bloku (BAL). To umožňuje paralelní zpracování a připravuje L1 na to, aby v budoucnu bezpečně zvládala vyšší celkové limity plynu, což pravděpodobně sníží náklady na gas za transakci s tím, jak poroste kapacita.

### Dojde po Glamsterdamu k nějakým změnám v mých stávajících chytrých kontraktech? {#will-my-smart-contracts-change}

Glamsterdam mění náklady na gas u některých operací. Kontrakty a nástroje, které spoléhají na pevné příděly gasu, pevně zakódované limity nebo předpoklady o zbývajícím gasu, mohou vyžadovat změny. Otestujte kritické cesty a odhady gasu na síti Sepolia nebo na Hoodi po aktivaci. [Průvodce dopady změny cen v Glamsterdamu](https://blog.ethereum.org/2026/08/24/glamsterdam-repricing-testing#impact) vysvětluje, co je třeba zkontrolovat.

Upgrade také zahrnuje změny pro vývojáře kontraktů:

- [EIP-7954](https://eips.ethereum.org/EIPS/eip-7954) zvyšuje maximální velikost kódu nasazeného kontraktu z 24 KiB na 64 KiB.
- Deterministické předběžné nasazení továrny (neboli EIP-7997) zavádí univerzální, vestavěný tovární kontrakt. Umožňuje vývojářům nasadit své aplikace a peněženky s chytrými kontrakty na přesně stejnou adresu napříč všemi zúčastněnými EVM řetězci.
- Pokud vaše aplikace spoléhá na složité sledování při hledání převodů ETH, Převody a spalování ETH emitují log (neboli EIP-7708) vám umožní přejít na používání logů pro jednodušší a spolehlivější účtování.
- Zvýšení nákladů na gas za vytvoření stavu (neboli EIP-8037) a aktualizace nákladů na gas za přístup ke stavu (neboli EIP-8038) zavádějí nové modely udržitelnosti, které změní určité náklady na nasazení kontraktu, protože vytváření nových účtů nebo trvalého úložiště bude mít nový standardizovaný pevný poplatek založený na velikosti vytvořených dat.

### Jak Glamsterdam ovlivní úložiště uzlů a hardwarové požadavky? {#how-will-glamsterdam-affect-node-storage-and-hardware-requirements}

Plánované změny v Glamsterdamu řeší růst stavu a usnadňují uzlům zpracování větších bloků:

- [EIP-8037](#state-creation-gas-cost-increase) zvyšuje náklady na přidávání trvalých dat. Jeho oceňování je modelováno na růst stavu o 120 GiB ročně při limitu plynu bloku 150 milionů a očekávaném využití; skutečný růst závisí na limitu plynu a aktivitě sítě.
- Částečné seznamy stvrzenek bloku eth/70 (neboli EIP-7975) umožňují uzlům požadovat stránkované stvrzenky bloku, což rozděluje datově náročné seznamy stvrzenek bloku na menší části, aby se zabránilo pádům a problémům se synchronizací při škálování Etherea.
