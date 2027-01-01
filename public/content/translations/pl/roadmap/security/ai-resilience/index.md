---
title: "Przygotowanie Ethereum na zaawansowaną sztuczną inteligencję"
description: "Jak postępy w dziedzinie sztucznej inteligencji zmieniają bezpieczeństwo Ethereum, co jest, a co nie jest zagrożone, oraz jak protokół jest wzmacniany w odpowiedzi na te zmiany."
lang: pl
image: /images/roadmap/roadmap-security.png
alt: Mapa drogowa Ethereum
template: roadmap
summaryPoints:
  - Narzędzia AI znajdują teraz błędy w oprogramowaniu szybciej, niż ludzie są w stanie je przeanalizować, i pomagają zarówno atakującym, jak i obrońcom
  - Odpowiedzią Ethereum jest wzmacnianie zabezpieczeń poprzez konserwatywną kryptografię, weryfikację formalną i wiele niezależnych zespołów
  - Sztuczna inteligencja i obliczenia kwantowe nie wymagają dziś od większości posiadaczy ETH żadnych działań
---

W ciągu zaledwie kilku lat modele AI przeszły od ledwie kończenia linii kodu do znajdowania rzeczywistych luk w niektórych z najdokładniej sprawdzanych programów na świecie. Dla sieci zbudowanej w celu ochrony wartości przez dziesięciolecia zmienia to obraz bezpieczeństwa. Ta strona wyjaśnia, co sztuczna inteligencja zmienia dla Ethereum, czego nie zmienia, oraz jak protokół jest wzmacniany w odpowiedzi na te zmiany.

Fundacja Ethereum przygotowuje się na zaawansowaną sztuczną inteligencję i [zagrożenie ze strony komputerów kwantowych](/roadmap/security/quantum-resistance/) jednocześnie, ponieważ znaczna część tych samych prac dotyczy obu tych kwestii. Celem jest Ethereum „postkwantowe” i „post-AI”: zbudowane tak, aby pozostać bezpiecznym w świecie, w którym istnieją oba te zjawiska.

<ExpandableCard title="Czy Ethereum jest dziś zagrożone przez AI?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked is ethereum at risk from AI today?">

Żadna publicznie znana technika AI nie jest w stanie złamać podpisów chroniących konta Ethereum, a większość posiadaczy ETH nie musi nic robić w związku ze sztuczną inteligencją. Bliższe zagrożenie dotyczy oprogramowania: sztuczna inteligencja ułatwia znajdowanie błędów w kodzie, dlatego zespoły tworzące klienty i aplikacje Ethereum już teraz wzmacniają swój kod. Badacze spodziewają się również, że sztuczna inteligencja przyspieszy badania, które mogą ostatecznie osłabić matematykę stojącą za dzisiejszymi podpisami. Planuje się, że walidatorzy jako pierwsi przejdą na podpisy odporne na ataki kwantowe. Zanim to nastąpi, automatyczne kary za sprzeczne głosy walidatorów zostają wstrzymane od 7 stycznia 2027 r., ponieważ jeden sfałszowany podpis grupowy mógłby zostać użyty do ukarania wielu walidatorów jednocześnie.&#x2060;<sup>[[12]](#further-reading)</sup>

</ExpandableCard>

## Co zmienia sztuczna inteligencja {#what-ai-changes}

Sztuczna inteligencja wpływa na bezpieczeństwo Ethereum na dwa różne sposoby: przyspiesza poszukiwanie błędów w oprogramowaniu i może przyspieszyć badania nad matematyką stojącą za [kryptografią](/glossary/#cryptography).

### Znajdowanie błędów w oprogramowaniu {#finding-bugs}

Modele AI już teraz znajdują błędy w oprogramowaniu produkcyjnym szybciej, niż ludzie są w stanie je przeanalizować. Fundacja Ethereum zauważa, że obejmuje to tysiące błędów w jądrze Linux, jednej z najdokładniej badanych baz kodu na świecie.&#x2060;<sup>[[1]](#further-reading)</sup>

Wszystko, co zbudowano na Ethereum, to oprogramowanie: klienty obsługujące sieć, [inteligentne kontrakty](/glossary/#smart-contract), z których budowane są aplikacje, oraz portfele, z których korzystają ludzie. Te same narzędzia, które pomagają atakującym znaleźć lukę, pomagają również obrońcom. Liczy się to, kto dotrze tam pierwszy i jak szybko luka zostanie naprawiona.

### Osłabienie matematyki stojącej za kryptografią {#weakening-the-math}

Kryptografia opiera się na problemach matematycznych, które uważa się za bardzo trudne do rozwiązania. Podpisy Ethereum opierają się na przykład na problemach związanych z krzywymi eliptycznymi. Modele AI zaczynają ulepszać algorytmy, które przetrwały dziesięciolecia, a badacze z Fundacji Ethereum nie spodziewają się, że matematyka stojąca za kryptografią będzie wyjątkiem.&#x2060;<sup>[[1]](#further-reading)</sup>

Nie oznacza to, że sztuczna inteligencja złamie kryptografię Ethereum. Jak ujęli to badacze z Fundacji Ethereum:

> Nie oznacza to od razu, że sztuczna inteligencja może złamać lub złamie założenia dotyczące trudności, na których opiera się nasza kryptografia.

Dodaje to jednak niepewności co do tego, jak długo dzisiejsze założenia pozostaną aktualne. W przeciwieństwie do ataku kwantowego, lepszy algorytm nie wymagałby nowych rodzajów sprzętu: mógłby działać na dzisiejszych niekwantowych komputerach, gdyby tylko ktoś go odkrył.

Założenia kryptograficzne mogą również nagle ulec osłabieniu. W grudniu 2026 r. badacze z Fundacji Ethereum ostrzegli, że BN254, krzywa eliptyczna używana przez niektóre aplikacje chroniące prywatność i systemy dowodów z wiedzą zerową, „powinna być teraz traktowana jako niezabezpieczona, w tym przed klasycznymi, niekwantowymi atakującymi”.&#x2060;<sup>[[2]](#further-reading)</sup> Ostrzeżenie nie precyzowało, w jaki sposób wykryto tę słabość. Pojawiło się ono kilka dni po tym, jak amerykańskie agencje bezpieczeństwa poinformowały, że firmy zajmujące się sztuczną inteligencją ujawniły odkrycia wpływające na część używanej kryptografii, oceniając jednocześnie, że nie ma bezpośredniego, powszechnego zagrożenia.&#x2060;<sup>[[3]](#further-reading)</sup> Ostrzeżenie to nie wpływa na bezpieczeństwo konsensusu Ethereum ani zwykłych kont, a ETH i tokeny w zwykłych portfelach nie wymagają żadnych działań. Osoby korzystające z aplikacji opartych na BN254 powinny postępować zgodnie z wytycznymi tych aplikacji.

## Jak reaguje Ethereum {#how-ethereum-is-responding}

Odpowiedzią Ethereum na sztuczną inteligencję nie jest pojedyncza funkcja. To zobowiązanie do **wzmacniania zabezpieczeń**: sprawienia, by każda warstwa była trudniejsza do złamania, nawet dla atakującego dysponującego znacznie lepszymi narzędziami.

### Konserwatywna kryptografia {#conservative-cryptography}

Fundacja Ethereum opowiada się za przejściem na **kryptografię opartą na funkcjach skrótu**, która polega na jednych z najbardziej konserwatywnych i najlepiej zbadanych dostępnych dziedzin matematyki. Ethereum już teraz zależy od bezpieczeństwa funkcji skrótu. Nowe schematy podpisów wciąż wymagają dokładnego przeglądu pod kątem tego, jak wykorzystują te funkcje i jak są zaimplementowane. Badacze z Fundacji Ethereum zalecają do wszystkich tych prac rodzinę funkcji skrótu Keccak, w tym Keccak-256, funkcję skrótu, której Ethereum używa od momentu uruchomienia, ponieważ Keccak przetrwał lata prób jego złamania i nadal ma duży margines bezpieczeństwa.&#x2060;<sup>[[4]](#further-reading)</sup>

Ten sam ruch chroni przed komputerami kwantowymi, dlatego oba te zagrożenia mają wspólny plan. Podpisy walidatorów, konta użytkowników i dane, które publikują [rollupy](/glossary/#rollups), zostałyby przeniesione, chociaż wciąż trwają ustalenia, jakiego schematu podpisów będą używać konta. Artykuł [Jak Ethereum przygotowuje się na komputery kwantowe](/roadmap/security/quantum-resistance/#the-plan) wyjaśnia każdą część bardziej szczegółowo.

### Weryfikacja formalna {#formal-verification}

Testowanie może wykazać, że kod działa w przypadkach, które ktoś postanowił przetestować. **Weryfikacja formalna** idzie o krok dalej: wykorzystuje dowód matematyczny, aby wykazać, że kod zachowuje się dokładnie tak, jak mówi jego specyfikacja, co może wykluczyć całe klasy błędów, które obejmuje specyfikacja i dowód. Ma to większe znaczenie, gdy atakujący mogą szukać błędów z prędkością maszynową.

Badacze Ethereum chcą, aby kluczowe komponenty przeszły weryfikację formalną. Jednym z przykładów jest EthLib: biblioteka bloków konstrukcyjnych Ethereum, od funkcji skrótu i podpisów po zasady konsensusu, z dowodami sprawdzanymi maszynowo.&#x2060;<sup>[[5]](#further-reading)</sup> Fundacja Ethereum wspiera również weryfikację formalną zkEVM, systemów, które dowodzą, że transakcje Ethereum zostały wykonane poprawnie, wraz z systemami dowodów, na których się opierają.&#x2060;<sup>[[6]](#further-reading)</sup>

### Bezpieczeństwo przed nowymi funkcjami {#security-before-features}

Fundacja Ethereum podwoiła wielkość swojego zespołu ds. bezpieczeństwa protokołu i wycofała jedną z własnych propozycji z pierwotnie planowanej [aktualizacji Hegotá](/roadmap/hegota/), aby zwolnić czas inżynierów na wzmacnianie zabezpieczeń.&#x2060;<sup>[[1]](#further-reading)</sup> W grudniu 2026 r. uczyniła bezpieczeństwo postkwantowe i związane ze sztuczną inteligencją najwyższym priorytetem dla wszystkich swoich pracowników, „nawet kosztem postępów w innych mapach drogowych”.&#x2060;<sup>[[7]](#further-reading)</sup>

Prostszy protokół daje również atakującym mniejsze pole manewru. [Upraszczanie Ethereum](/roadmap/security/#simpler-and-more-efficient-protocol) i usuwanie długu technicznego jest częścią tego samego wysiłku.

### Wiele niezależnych zespołów {#independent-teams}

Ethereum działa na [kilku niezależnie zbudowanych klientach](/developers/docs/nodes-and-clients/client-diversity/), co pomaga ograniczyć szkody, jakie może wyrządzić błąd w którymkolwiek z nich. [Program nagród za znalezienie błędów (bug bounty)](/bug-bounty/) nagradza każdego, kto znajdzie problem i odpowiedzialnie go zgłosi, a narzędzia AI mogą pomóc każdemu z tych zespołów szybciej znajdować i naprawiać problemy.

## Co to oznacza dla Ciebie {#what-this-means-for-you}

- **Jeśli posiadasz ETH:** większość posiadaczy nie musi dzisiaj nic robić w związku z tymi zagrożeniami. Jeśli późniejsza aktualizacja zapewni nowe sposoby zabezpieczenia konta, wsparcie będzie się różnić w zależności od portfela, dlatego śledź oficjalne ogłoszenia swojego portfela. **Żadna aktualizacja nigdy nie będzie wymagała od Ciebie wysłania ETH do kogokolwiek ani udostępnienia frazy odzyskiwania.** Spodziewaj się, że oszuści będą używać nagłówków o sztucznej inteligencji i złamanej kryptografii do wywoływania paniki.
- **Jeśli uruchamiasz walidatora:** aktualizuj oprogramowanie swojego klienta i [sprawdź aktualne powiadomienie dla walidatorów](/staking/#validator-notice).
- **Sztuczna inteligencja zmieniła również oszustwa.** Filmy deepfake, sklonowane głosy i chatboty AI, które kierują na fałszywe strony internetowe, są dziś w powszechnym użyciu. [Dowiedz się, jak rozpoznawać oszustwa krypto](/security/scams/).
- **Jeśli pozwalasz agentom AI korzystać ze swojego portfela:** daj im oddzielne konto tylko ze środkami, których potrzebują, i ustal limity wydatków. [Dowiedz się, jak zarządzać zatwierdzeniami i delegacjami](/security/ethereum/#manage-approvals-permits-and-delegations).
- **Jeśli budujesz na Ethereum:** załóż, że atakujący mają narzędzia AI, które potrafią czytać Twój kod szybciej niż jakikolwiek człowiek. Korzystaj z audytów, metod formalnych i programów bug bounty, a także używaj tych samych narzędzi AI do szukania problemów, zanim zrobią to atakujący. Jeśli Twoja aplikacja, rollup lub most opiera się na dowodach BN254, już teraz ponownie przeanalizuj ich zabezpieczenia.

## Oś czasu {#timeline}

Odporność na sztuczną inteligencję dzieli swoją oś czasu z [przejściem na kryptografię odporną na komputery kwantowe](/roadmap/security/quantum-resistance/#timeline). Są to cele dla sieci, a nie zobowiązania czy terminy dla użytkowników portfeli, i mogą one ulec zmianie.

- **Heze, a następnie Izar (daty otwarte):** Heze i towarzysząca mu aktualizacja warstwy wykonawczej pozwalają walidatorom na rejestrację kluczy odpornych na ataki kwantowe. Planuje się, że Izar przełączy na nie walidatorów&#x2060;<sup>[[11]](#further-reading)</sup>
- **Bogota (cel roboczy: późny pierwszy kwartał lub wczesny drugi kwartał 2027 r.):** planuje się, że ta aktualizacja pozwoli kontom na dobrowolne przejście na podpisy odporne na ataki kwantowe. Główni programiści utrzymali ten cel 29 grudnia 2026 r., ale nie jest to potwierdzona data&#x2060;<sup>[[11]](#further-reading)</sup>
- **Pierwsza połowa 2027 r. (cel Ethlabs):** cel wyznaczony przez Ethlabs 8 grudnia 2026 r. dla postkwantowej, odpornej na AI warstwy bazowej Ethereum. Nie oznacza to, że do tego czasu każdy portfel, aplikacja i sieć warstwy 2 przejdą na ten standard&#x2060;<sup>[[8]](#further-reading)</sup>

<LinkWithArrow href="https://pq.ethereum.org/plan/">Zobacz najnowsze informacje o planie postkwantowym Ethereum</LinkWithArrow>

## Często zadawane pytania {#faq}

<ExpandableCard title="Czy AI może złamać kryptografię Ethereum?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked can AI break ethereum's cryptography?">

Nie, o ile komukolwiek wiadomo. Żadna publicznie znana technika AI nie łamie podpisów chroniących konta i walidatory Ethereum, a wielu badaczy uważa nagłe złamanie za mało prawdopodobne. Mimo to przygotowują się, ponieważ lepszy algorytm może pojawić się w każdej chwili. Przejście na konserwatywną kryptografię opartą na funkcjach skrótu zmniejsza to ryzyko.

</ExpandableCard>

<ExpandableCard title="Dlaczego AI i obliczenia kwantowe są traktowane jako jeden problem?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked why are AI and quantum treated as one problem?">

Oba te zjawiska mogą osłabić matematykę, na której opierają się dzisiejsze podpisy, a zastąpienie kryptografii krzywych eliptycznych kryptografią opartą na funkcjach skrótu rozwiązuje ten problem w obu przypadkach. Traktowanie ich jako jednego programu pozwala uniknąć dwóch oddzielnych migracji. Strona oprogramowania związana z zagrożeniem ze strony AI wymaga własnej odpowiedzi: wzmacniania zabezpieczeń i weryfikacji formalnej. Niektórzy badacze postrzegają te dwa cele jako oddzielne, a nie uzupełniające się, i zwracają uwagę, że przepisywanie oprogramowania klienckiego pod kątem nowej kryptografii dodaje nowy kod, który trzeba zabezpieczyć.&#x2060;<sup>[[9]](#further-reading)</sup>

</ExpandableCard>

<ExpandableCard title="Czy 'post-AI' oznacza, że Ethereum jest bezpieczne przed każdym przyszłym AI?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked does post-AI mean safe from any future AI?">

Nie. „Post-AI” to cel, a nie gwarancja. Badacze z Ethlabs stojący za planem na 2027 r. opisują to jako kryptografię, która opiera się na jak najmniejszej liczbie założeń, oraz oprogramowanie klienckie wzmocnione przed modelami AI, które znajdują błędy na dużą skalę.&#x2060;<sup>[[10]](#further-reading)</sup> Żaden system nie może uzyskać certyfikatu bezpieczeństwa przed każdą przyszłą możliwością. Celem jest uczynienie Ethereum tak trudnym do złamania, jak to tylko możliwe, i ciągłe jego ulepszanie.

</ExpandableCard>

## Dalsza lektura {#further-reading}

1. [PQAI #0: Przygotowanie Ethereum na świat postkwantowy i post-AI](https://blog.ethereum.org/2026/11/23/pqai-0) – _Fundacja Ethereum_
2. [Ostrzeżenie o bezpieczeństwie dotyczące krzywej BN254](https://blog.ethereum.org/2026/12/06/bn254-security-warning) – _Fundacja Ethereum_
3. [Wspólne oświadczenie w sprawie ostatnich postępów w zakresie możliwości kryptograficznych i cyberbezpieczeństwa](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) – _CISA, NSA i ONCD_
4. [PQAI #1: Jeden hash, by wszystkimi rządzić: Keccak-256 dla postkwantowej i post-AI ery Ethereum](https://blog.ethereum.org/2026/11/24/pqai-1) – _Fundacja Ethereum_
5. [EthLib: formalnie zweryfikowane prymitywy Ethereum](https://github.com/ethereum/EthLib) – _GitHub_
6. [Projekt zweryfikowanego zkEVM](https://verified-zkevm.org/) – _Fundacja Ethereum_
7. [PQAI #2: Kryptograficzny tryb wojny](https://blog.ethereum.org/2026/12/08/pqai-2) – _Fundacja Ethereum_
8. [Plan postkwantowy Ethereum](https://pq.ethereum.org/plan/) – _Fundacja Ethereum_
9. [Początkowe przemyślenia na temat pqai27](https://hackmd.io/@mikeneuder/thoughts-on-pqai27) – _Mike Neuder_
10. [Spojrzenie Ethlabs na osie czasu postkwantowe i post-AI](https://ethereum-magicians.org/t/an-ethlabs-view-on-post-quantum-and-post-ai-timelines-pqai27/30351) – _Ethlabs_
11. [Spotkanie All Core Devs Execution #252, 29 grudnia 2026 r.](https://forkcast.org/calls/acde/252/) - _Forkcast_
12. [Aktualizacja warstwy konsensusu na 7 stycznia 2027 r.: tymczasowe wstrzymanie automatycznych kar dla poświadczających](https://blog.ethereum.org/2026/12/29/cl-upgrade-jan727) - _Fundacja Ethereum_

- [Przygotowanie Ethereum na komputery kwantowe](/roadmap/security/quantum-resistance/)
- [Dlaczego bezpieczeństwo ma znaczenie](/security/)
