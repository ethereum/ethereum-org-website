---
title: "Škálování Etherea"
description: "Rollupy shromažďují transakce mimo řetězec, čímž snižují náklady pro uživatele. Bloby, přidané pomocí proto-dankshardingu a rozšířené pomocí PeerDAS, výrazně zlevňují data, která rollupy odesílají do Etherea."
lang: cs
image: /images/roadmap/roadmap-transactions.png
alt: "Plán vývoje Etherea"
template: roadmap
---

Ethereum se škáluje pomocí [vrstev 2](/layer-2/learn/#how-does-layer-2-work) (známých také jako rollupy), které shromažďují transakce a odesílají výsledek do Etherea. Rollupy již nyní zlevňují transakce ve srovnání s Ethereum Mainnetem a je možné je dále optimalizovat, aby se snížily náklady pro koncové uživatele. Rollupy také spoléhají na některé centralizované komponenty, které mohou vývojáři s tím, jak rollupy dospívají, odstranit.

## Zlevnění dat {#making-data-cheaper}

Rollupy shromažďují velké množství transakcí, provádějí je a odesílají výsledky do Etherea. Tím vzniká spousta dat, která musí být veřejně dostupná, aby si kdokoli mohl transakce sám provést a ověřit, že operátor rollupu byl poctivý. Pokud někdo najde nesrovnalost, může vznést námitku.

### Proto-danksharding {#proto-danksharding}

Data rollupů se historicky ukládala na Ethereu trvale, což je drahé. Více než 90 % transakčních nákladů, které uživatelé na rollupech platí, je způsobeno tímto ukládáním dat. Abychom snížili transakční náklady, můžeme data přesunout do nového dočasného úložiště „blobů“. Bloby jsou levnější, protože nejsou trvalé; jakmile již nejsou potřeba, jsou z Etherea smazány. Dlouhodobé ukládání dat rollupů se stává odpovědností těch, kteří je potřebují, jako jsou operátoři rollupů, burzy, indexovací služby atd. Přidání blobových transakcí do Etherea je součástí aktualizace známé jako „proto-danksharding“.

Díky proto-dankshardingu je možné do bloků Etherea přidat mnoho blobů. To umožňuje další podstatné (>100x) zvýšení propustnosti Etherea a snížení transakčních nákladů.

### Danksharding {#danksharding}

Druhá fáze rozšiřování blobových dat je komplikovaná, protože vyžaduje nové metody pro kontrolu dostupnosti dat rollupů v síti a spoléhá na to, že [validátoři](/glossary/#validator) oddělí své povinnosti při tvorbě [bloku](/glossary/#block) a návrhu bloku. Vyžaduje také způsob, jak kryptograficky dokázat, že validátoři ověřili malé podmnožiny blobových dat.

Tento druhý krok je známý jako [„danksharding“](/roadmap/danksharding/). První forma [vzorkování dostupnosti dat (DAS)](/developers/docs/data-availability), která umožňuje síti potvrdit dostupnost dat náhodným vzorkováním několika kilobajtů najednou, byla spuštěna jako [PeerDAS](/roadmap/fusaka/peerdas/) v prosinci 2025. [Zabudované oddělení navrhovatele a tvůrce](/roadmap/pbs/) je naplánováno pro Glamsterdam. Přináší do protokolu oddělení, které již existuje mimo něj prostřednictvím MEV-Boost.

<ButtonLink variant="outline-color" href="/roadmap/danksharding/">Více o dankshardingu</ButtonLink>

## Decentralizace rollupů {#decentralizing-rollups}

[Rollupy](/layer-2) již Ethereum škálují. [Bohatý ekosystém rollupových projektů](https://ethbeat.org/layer2s/tvs) umožňuje uživatelům provádět transakce rychle a levně s řadou bezpečnostních záruk. Rollupy však byly spuštěny pomocí centralizovaných sekvencerů (počítačů, které provádějí veškeré zpracování a agregaci transakcí před jejich odesláním do Etherea). To je zranitelné vůči cenzuře, protože operátoři sekvencerů mohou být sankcionováni, podplaceni nebo jinak kompromitováni. Zároveň se [rollupy liší](https://ethbeat.org/layer2s/summary) ve způsobu, jakým ověřují příchozí data. Nejlepším způsobem je, aby „dokazovatelé“ (provers) předkládali [důkazy o podvodu](/glossary/#fraud-proof) nebo důkazy o platnosti, ale ne všechny rollupy už jsou tak daleko. Dokonce i ty rollupy, které používají důkazy o platnosti/podvodu, využívají malou skupinu známých dokazovatelů. Proto je dalším kritickým krokem ve škálování Etherea rozdělení odpovědnosti za provoz sekvencerů a dokazovatelů mezi více lidí.

<ButtonLink variant="outline-color" href="/developers/docs/scaling/">Více o rollupech</ButtonLink>

## Škálování Etherea Mainnet pomocí zkEVM {#zkevm}

Rollupy nejsou jedinou cestou ke škálování. Dnes každý [validátor](/glossary/#validator) znovu provádí každou transakci v každém bloku, což omezuje, kolik toho může Ethereum Mainnet zpracovat bez zvýšení hardwarových požadavků. Pomocí zkEVM provede jeden dokazovatel blok a vygeneruje [důkaz s nulovou znalostí](/zero-knowledge-proofs/), že provedení bylo správné, a validátoři místo toho zkontrolují tento důkaz. Kontrola důkazu je mnohem levnější než opětovné provádění, takže Mainnet může zpracovat více transakcí, aniž by nutil validátory k přechodu na drahý hardware.

<ButtonLink variant="outline" href="/roadmap/zkevm/">Více o zkEVM</ButtonLink>

## Současný pokrok {#current-progress}

Proto-danksharding byl úspěšně implementován jako součást aktualizace sítě Cancun-Deneb („Dencun“) v březnu 2024. Od jeho implementace začaly rollupy využívat úložiště blobů, což vedlo ke snížení transakčních nákladů pro uživatele a milionům transakcí zpracovaných v blobech.

PeerDAS, první forma DAS (vzorkování dostupnosti dat), byla spuštěna s aktualizací Fusaka 3. prosince 2025. Dva forky zaměřené pouze na parametry blobů (BPO) poté zvýšily kapacitu blobů: BPO1 9. prosince 2025 (cíl 10, maximum 15) a BPO2 7. ledna 2026 (cíl 14, maximum 21). Práce na plném dankshardingu pokračují a zabudované PBS (oddělení navrhovatele a tvůrce) je naplánováno pro [aktualizaci Glamsterdam](/roadmap/glamsterdam/#epbs). Decentralizace infrastruktury rollupů je postupný proces – existuje mnoho různých rollupů, které budují mírně odlišné systémy a budou se plně decentralizovat různým tempem.

[Více o aktualizaci sítě Dencun a jejím dopadu](/roadmap/dencun/)

<QuizWidget quizKey="scaling" />
