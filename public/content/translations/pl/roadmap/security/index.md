---
title: Bezpieczniejsze Ethereum
description: "Mapa drogowa Ethereum wzmacnia dziś produkcję bloków i odporność na cenzurę, jednocześnie przygotowując protokół na komputery kwantowe, postępy w sztucznej inteligencji i dziesięciolecia niezawodnego działania."
lang: pl
image: /images/roadmap/roadmap-security.png
alt: Mapa drogowa Ethereum
template: roadmap
summaryPoints:
  - Krótkoterminowe aktualizacje wzmacniające, takie jak wbudowana separacja proponującego i budującego (PBS) oraz listy włączeń, są w fazie aktywnego rozwoju
  - Badacze przygotowują kryptografię i oprogramowanie Ethereum na komputery kwantowe oraz postępy w sztucznej inteligencji
  - Uproszczenie protokołu usuwa złożoność i zmniejsza powierzchnię ataku na Ethereum
---

Ethereum jest już bardzo bezpieczną, zdecentralizowaną platformą [inteligentnych kontraktów](/glossary/#smart-contract). Mapa drogowa ma na celu utrzymanie tego stanu przez dziesięciolecia poprzez **wzmocnienie sieci już dziś, przy jednoczesnym przygotowaniu na zagrożenia, które mogą pojawić się dopiero za wiele lat**. Krótkoterminowe aktualizacje można śledzić na stronie [forkcast.org](https://forkcast.org), a długoterminowy projekt mapy drogowej jest publikowany na stronie [strawmap.org](https://strawmap.org).

<ExpandableCard title="Czy Ethereum jest dzisiaj bezpieczne?" eventCategory="/roadmap/security" eventName="clicked is ethereum secure today?">

Tak. Ethereum działa nieprzerwanie od 2015 roku bez żadnych przestojów. Ulepszenia opisane na tej stronie sprawiają, że i tak już bezpieczna sieć jest trudniejsza do zaatakowania, cenzurowania lub zakłócenia.

</ExpandableCard>

## Niewymagające zaufania budowanie bloków {#trustless-block-building}

Większość bloków Ethereum jest dziś tworzona dzięki podziałowi pracy: wyspecjalizowani budowniczowie bloków konstruują najbardziej wartościowy blok, jaki potrafią, a [walidator](/glossary/#validator), na którego przypada kolej, proponuje najlepszą ofertę. Zapobiega to koncentracji [stawki](/glossary/#staking) wśród największych operatorów w wyniku profesjonalnego budowania bloków, ale od 2022 roku opiera się to na oprogramowaniu spoza protokołu, którego sieć nie może zweryfikować.

**Wbudowana separacja proponującego i budującego (ePBS lub EIP-7732)** przenosi ten podział do protokołu, usuwając potrzebę ufania przekaźnikom (relays), czyli zewnętrznym pośrednikom, którzy obecnie przekazują bloki między budującymi a walidatorami. ePBS jest częścią aktualizacji [Glamsterdam](/roadmap/glamsterdam/), która działa w sieci testowej Sepolia od 6 października 2026 roku oraz w [sieci testowej Hoodi](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule) od 15 grudnia 2026 roku. [Aktywacja w Sieci głównej jest zaplanowana na 26 stycznia 2027 r.](https://forkcast.org/upgrade/glamsterdam)

<ButtonLink variant="outline" href="/roadmap/pbs/">Więcej o separacji proponującego i budującego</ButtonLink>

## Odporność na cenzurę {#censorship-resistance}

Sieć odporna na cenzurę oznacza, że nikt nie może powstrzymać prawidłowej transakcji przed dotarciem do łańcucha. **Listy włączeń wymuszane przez wybór rozwidlenia (FOCIL, lub EIP-7805)** dają wielu walidatorom głos w sprawie tego, co musi zawierać blok: publikują oni listy oczekujących transakcji, które budowniczy bloków ma obowiązek uwzględnić. Żaden pojedynczy podmiot nie może po cichu pominąć Twojej transakcji.

FOCIL został zaproponowany dla [Hegotá](/roadmap/hegota/#focil), połączonej aktualizacji pierwotnie planowanej po Glamsterdam, ale główni programiści [odrzucili go dla Hegotá 10 grudnia 2026 r.](https://forkcast.org/calls/acdc/193/). Badania nad zaszyfrowanymi mempoolami, które ukrywałyby zawartość oczekujących transakcji, dopóki nie zostaną one bezpiecznie włączone do bloku, są kontynuowane.

## Szybsza ostateczność {#faster-finality}

Dla użytkowników [ostateczność](/glossary/#finality) to moment, w którym transakcja staje się trwała, a jej odwrócenie wymagałoby od atakującego kontrolowania ogromnej ilości stakowanego ETH. Obecnie ostateczność zajmuje około 15 minut, a **badacze chcą to drastycznie skrócić**. Badania objęły kilka projektów, w tym ostateczność w jednym slocie, ostateczność w trzech slotach oraz Minimmit, protokół, w którym blok może zostać sfinalizowany po pojedynczej rundzie głosowania. We wrześniu 2026 r. klaster EF Protocol wskazał [„oddzielony konsensus” (decoupled consensus)](https://blog.ethereum.org/2026/09/07/protocol-priorities#fast-finality), który oddziela ostateczność od produkcji bloków, jako kierunek projektowania dla szybszej ostateczności. Od tego czasu priorytetem stało się bezpieczeństwo postkwantowe: w grudniu 2026 r. główni programiści [wykluczyli oddzielony konsensus w najbliższej przyszłości](https://forkcast.org/calls/acdc/193/) i [wybrali tymczasową zmianę postkwantową w sposobie głosowania walidatorów](https://forkcast.org/calls/acdc/194/) jako główną funkcję nadchodzącej aktualizacji Izar. Ostateczność liczona w sekundach pozostaje długoterminowym celem na [strawmap](https://strawmap.org/) i żadna aktualizacja mająca na celu przyspieszenie ostateczności nie została jeszcze zaplanowana.

Jako środek ostrożności przed sfałszowanymi podpisami walidatorów, automatyczne kary (cięcie) dla walidatorów, którzy podpisują sprzeczne głosy, mają zostać wstrzymane w Sieci głównej od 7 stycznia 2027 r. do czasu, aż [aktualizacja Izar](/roadmap/security/quantum-resistance/#timeline) przeniesie walidatorów na podpisy bezpieczne kwantowo ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)). Ilość stakowanego ETH potrzebna do sfinalizowania sprzecznych bloków nie ulega zmianie. Walidatorzy nadal mogą stracić stawkę za zaproponowanie dwóch różnych bloków dla tego samego slotu, a społeczność nadal może ukarać atakującego poprzez skoordynowaną aktualizację, jeśli wyrazi na to zgodę. [Walidatorzy muszą zaktualizować swoje klienty](/staking/#validator-notice) przed 7 stycznia 2027 r.

<ButtonLink variant="outline" href="/roadmap/single-slot-finality/">Więcej o badaniach nad szybszą ostatecznością</ButtonLink>

## Odporne walidatory {#resilient-validators}

Walidator to zazwyczaj jedna maszyna przechowująca jeden klucz do podpisywania. **Technologia rozproszonych walidatorów (DVT)** zastępuje tę pojedynczą maszynę komitetem maszyn, które współdzielą klucz i podpisują wspólnie, dzięki czemu awaria jednego komputera lub kradzież jednego klucza nie powoduje wyłączenia walidatora. DVT działa w środowisku produkcyjnym i jest używana przez operatorów stakingu na dużą skalę. W styczniu 2026 roku Vitalik Buterin zaproponował uproszczony wariant na poziomie protokołu o nazwie DVT-lite; jest to wczesna propozycja bez zaplanowanego rozwidlenia.

Sieć chroni się również poprzez [różnorodność klientów](/developers/docs/nodes-and-clients/client-diversity/): Ethereum działa na kilku niezależnie zbudowanych implementacjach oprogramowania, więc błąd w jednym kliencie nie wpływa na działanie reszty sieci.

Dwa wcześniejsze pomysły badawcze, view-merge i [tajny wybór lidera](/roadmap/secret-leader-election/), nie są już aktywnymi elementami mapy drogowej.

<ButtonLink variant="outline" href="/staking/dvt/">Więcej o technologii rozproszonych walidatorów</ButtonLink>

## Odporność kwantowa {#quantum-resistance}

Ethereum wykorzystuje [kryptografię](/glossary/#cryptography), aby zapewnić bezpieczeństwo sieci i chronić środki użytkowników. Z czasem niektóre z tych metod kryptograficznych staną się **podatne na ataki komputerów kwantowych**, które potrafią rozwiązywać określone problemy matematyczne wykładniczo szybciej niż klasyczne maszyny.

**Obecnie żaden komputer kwantowy nie jest w stanie złamać kryptografii Ethereum.** Wymagany do tego sprzęt jeszcze nie istnieje na odpowiednią skalę. Jednak najnowsze badania sugerują, że ta luka zmniejsza się szybciej, niż wcześniej oczekiwano. W marcu 2026 roku Google Quantum AI opublikowało artykuł, w którym oszacowano, że złamanie 256-bitowej kryptografii opartej na krzywych eliptycznych (typu używanego przez Ethereum do podpisów kont) może wymagać około 1200 logicznych kubitów, czyli około 20 razy mniej niż we wcześniejszych szacunkach.

Przejścia kryptograficzne wymagają lat planowania i bezpiecznego wykonania, dlatego przygotowania trwają już teraz, na długo przed powstaniem odpowiedniego sprzętu. Zidentyfikowano cztery obszary wymagające aktualizacji postkwantowych: podpisy konsensusu walidatorów (BLS), schematy zobowiązań używane do dostępności danych (KZG), podpisy kont (ECDSA) oraz systemy dowodów z wiedzą zerową używane przez [rollupy](/glossary/#rollups).

Fundacja Ethereum utworzyła dedykowany **zespół ds. bezpieczeństwa postkwantowego** w styczniu 2026 r., a jego prace można śledzić publicznie na stronie [pq.ethereum.org](https://pq.ethereum.org). Aktywne prace obejmują oparte na hashu podpisy walidatorów (leanXMSS) w połączeniu z minimalną maszyną zkVM (leanVM), która wydajnie agreguje większe podpisy bezpieczne kwantowo, a od grudnia 2026 r. także kilka postkwantowych sieci testowych.

[Transakcje ramowe (EIP-8141)](https://eips.ethereum.org/EIPS/eip-8141) są [zaplanowane dla planowanej aktualizacji Bogota](/roadmap/hegota/#frame-transactions). Pozwoliłyby one kontom na wybór sposobu weryfikacji transakcji poprzez natywną [abstrakcję konta](/roadmap/account-abstraction/), dając portfelom ścieżkę do przyjęcia podpisów bezpiecznych kwantowo. To tylko jeden krok, a nie migracja całej sieci.

Planuje się, że walidatorzy będą pierwsi. Wraz z Heze i towarzyszącą aktualizacją warstwy wykonawczej będą mogli rejestrować nowe klucze. W Izar przeszliby na podpisy odporne na ataki kwantowe. Żadna z tych aktualizacji nie ma potwierdzonej daty. Opcjonalne zmiany dla kont pojawią się w Bogocie, nad którą główni programiści pracują z myślą o końcu pierwszego lub początku drugiego kwartału 2027 r. To również nie jest potwierdzona data. [Zobacz pełny harmonogram postkwantowy](/roadmap/security/quantum-resistance/#timeline).

Ethlabs wyznaczyło [cel na pierwszą połowę 2027 r.](https://pq.ethereum.org/plan/) dla szerszego przejścia. Nie jest to ostateczny termin dla użytkowników portfeli, a portfele, aplikacje i sieci [warstwy 2](/layer-2/) będą wdrażać nowe metody we własnym tempie.

<ExpandableCard title="Czy komputery kwantowe mogą dzisiaj ukraść moje ETH?" eventCategory="/roadmap/security" eventName="clicked can quantum computers steal my ETH today?">

Nie. Żaden komputer kwantowy nie jest dziś w stanie złamać kryptografii Ethereum. Nikt nie wie, kiedy powstanie odpowiednia maszyna, dlatego Ethereum przygotowuje się z dużym wyprzedzeniem. Na razie większość posiadaczy ETH nie musi nic robić z powodu obliczeń kwantowych. Planowane są nowe sposoby zabezpieczania kont, ale wsparcie będzie się różnić w zależności od portfela, dlatego śledź oficjalne ogłoszenia swojego portfela. Jeśli posiadasz znaczną ilość ETH lub przechowujesz klucze dla innych, [sprawdź najnowsze wytyczne postkwantowe, aby dowiedzieć się, co zrobić teraz](https://pq.ethereum.org/for-you/).

</ExpandableCard>

<ButtonLink variant="outline" href="/roadmap/security/quantum-resistance/">Więcej o odporności kwantowej</ButtonLink>

## Odporność na sztuczną inteligencję {#ai-resilience}

Modele sztucznej inteligencji znajdują obecnie błędy w oprogramowaniu produkcyjnym szybciej, niż ludzie są w stanie je zweryfikować, i zaczynają ulepszać algorytmy sprzed kilkudziesięciu lat. Wywiera to presję zarówno na oprogramowanie Ethereum, jak i na matematykę stojącą za jego kryptografią. W przeciwieństwie do ataku kwantowego, lepszy algorytm nie wymagałby nowych rodzajów sprzętu.

**Żadna publicznie znana technika sztucznej inteligencji nie jest dziś w stanie złamać podpisów Ethereum.** Jednak Fundacja Ethereum traktuje obecnie sztuczną inteligencję jako pilniejsze z tych dwóch zagrożeń, a w grudniu 2026 roku uczyniła bezpieczeństwo postkwantowe i związane ze sztuczną inteligencją najwyższym priorytetem dla całego swojego personelu. Odpowiedzią jest wzmacnianie: przejście na konserwatywną kryptografię opartą na hashach, weryfikacja formalna kluczowych komponentów oraz wiele niezależnych zespołów klientów, aby błąd w jednym z nich nie doprowadził do awarii sieci.

<ButtonLink variant="outline" href="/roadmap/security/ai-resilience/">Więcej o odporności na sztuczną inteligencję</ButtonLink>

## Prostszy i bardziej wydajny protokół {#simpler-and-more-efficient-protocol}

Złożoność stwarza okazje do powstawania błędów i luk w zabezpieczeniach. Część mapy drogowej skupia się na **upraszczaniu Ethereum i usuwaniu długu technologicznego**, aby protokół był łatwiejszy w utrzymaniu, audytowaniu i zrozumieniu. Prostszy protokół daje również atakującym mniejszą powierzchnię do badania.

Dostarczone do tej pory:

- **[Pectra (maj 2025)](/roadmap/pectra/)**: Wprowadzono EIP-7702, który pozwala kontom zewnętrznym na delegowanie do kodu inteligentnego kontraktu, co jest krokiem w kierunku pełnej abstrakcji konta.
- **[Fusaka (grudzień 2025)](/roadmap/fusaka/)**: Wdrożono PeerDAS (EIP-7594), który rozkłada obciążenie związane z dostępnością danych w całej sieci. Zwiększono również parametry blobów, zwiększając przepustowość danych dla rollupów.
- **[Dencun (marzec 2024)](/roadmap/dencun/)**: Wprowadzono transakcje z blobami (EIP-4844) w celu obniżenia kosztów danych rollupów oraz ograniczono `SELFDESTRUCT` (EIP-6780), aby usunąć długotrwałe źródło złożoności.
- **[Shapella (kwiecień 2023)](/staking/withdrawals/)**: Umożliwiono walidatorom wypłacanie stakowanego ETH (EIP-4895), usuwając wczesne ograniczenie stakingu w [dowodzie stawki (PoS)](/glossary/#pos).
- **London (sierpień 2021)**: Przebudowano wycenę gazu za pomocą EIP-1559, wprowadzając opłatę podstawową i mechanizm spalania w celu uzyskania bardziej przewidywalnych kosztów transakcji.

W toku:

- **[Glamsterdam](/roadmap/glamsterdam/) (działa w Sepolia i Hoodi)**: Aktualizacja obejmuje ePBS (EIP-7732), listy dostępu na poziomie bloku (EIP-7928) oraz zmiany w wycenie gazu. Aktywacja w Sieci głównej jest zaplanowana na 26 stycznia 2027 r.
- **[Heze, Izar i Bogota](/roadmap/hegota/#stages) (w planach)**: Heze i towarzysząca aktualizacja warstwy wykonawczej wprowadzają rejestrację kluczy postkwantowych (EIP-8483). Izar przenosi walidatorów na podpisy postkwantowe. Transakcje ramowe (EIP-8141) pojawią się w Bogocie. Prace te były pierwotnie planowane jako jedna aktualizacja o nazwie Hegotá. FOCIL (EIP-7805) został odrzucony dla Hegotá w grudniu 2026 r.
- **Bieżące**: Wysiłki mające na celu uproszczenie [EVM](/developers/docs/evm/), harmonizację implementacji klientów i wycofywanie przestarzałych funkcji są kontynuowane przez zespoły klientów. Prace nad [bezstanowością](/roadmap/statelessness/) (pozwalającą uczestnikom na weryfikację łańcucha bez przechowywania wszystkich jego danych) są przeprojektowywane w oparciu o bezpieczne kwantowo binarne drzewa hashów, które zastąpiłyby wcześniejszy projekt [drzewa Verkle](/roadmap/verkle-trees/). Ostateczne podejście nie zostało jeszcze potwierdzone.

## Obecny postęp {#current-progress}

Stan na grudzień 2026 roku:

- **Budowanie bloków i odporność na cenzurę**: ePBS i listy dostępu na poziomie bloku działają w sieciach testowych Sepolia i Hoodi jako część Glamsterdam. FOCIL został odrzucony dla Hegotá w grudniu 2026 r.
- **Ostateczność**: Szybsza ostateczność nastąpi teraz po pracach postkwantowych. Główni programiści wykluczyli oddzielony konsensus w najbliższej przyszłości w grudniu 2026 r. i żadna aktualizacja mająca na celu przyspieszenie ostateczności nie została zaplanowana.
- **Odporność kwantowa**: Trwają prace nad postkwantowymi podpisami walidatorów i dowodami konsensusu. Zobacz, [kiedy spodziewane jest wprowadzenie zmian postkwantowych](/roadmap/security/quantum-resistance/#timeline).
- **Uproszczenie**: Pectra i Fusaka zostały wdrożone; Glamsterdam i Heze przyniosą kolejną rundę porządków.

Żadna część tych prac nie jest jeszcze zakończona, a wszystkie ramy czasowe są szacunkowe i mogą ulec zmianie.

## Dalsza lektura {#further-reading}

- [Jak obliczenia kwantowe i sztuczna inteligencja mogą zmienić bezpieczeństwo cyfrowe](/pqai/)
- [Forkcast: narzędzie do śledzenia aktualizacji sieci Ethereum](https://forkcast.org)
- [Strawmap: projekt mapy drogowej warstwy 1 (L1) Ethereum](https://strawmap.org) – _EF Architecture_
- [Postkwantowe Ethereum](https://pq.ethereum.org) – _Fundacja Ethereum_
- [Narzędzie do śledzenia mapy drogowej Lean Ethereum](https://leanroadmap.org) – _ReamLabs_
- [Dowód stawki (PoS) i ostateczność](/developers/docs/consensus-mechanisms/pos/#finality)
- [EVM](/developers/docs/evm/)
