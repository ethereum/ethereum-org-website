---
title: Skalowanie Ethereum
description: "Rollupy grupują transakcje poza łańcuchem, zmniejszając koszty dla użytkownika. Bloby, dodane w ramach proto-dankshardingu i rozszerzone dzięki PeerDAS, sprawiają, że dane przesyłane przez rollupy do Ethereum są znacznie tańsze."
lang: pl
image: /images/roadmap/roadmap-transactions.png
alt: Mapa drogowa Ethereum
template: roadmap
---

Ethereum jest skalowane za pomocą [warstw 2](/layer-2/learn/#how-does-layer-2-work) (znanych również jako rollupy), które grupują transakcje i wysyłają ich wynik do Ethereum. Rollupy już teraz sprawiają, że transakcje są tańsze niż w sieci głównej Ethereum, a możliwe jest ich dalsze optymalizowanie w celu obniżenia kosztów dla użytkowników końcowych. Rollupy opierają się również na pewnych scentralizowanych komponentach, które deweloperzy mogą usunąć w miarę dojrzewania rollupów.

## Obniżenie kosztów danych {#making-data-cheaper}

Rollupy zbierają duże ilości transakcji, wykonują je i przesyłają wyniki do Ethereum. Generuje to mnóstwo danych, które muszą być publicznie dostępne, aby każdy mógł samodzielnie wykonać transakcje i zweryfikować, czy operator rollupa był uczciwy. Jeśli ktoś znajdzie rozbieżność, może to zakwestionować.

### Proto-danksharding {#proto-danksharding}

Dane rollupów były historycznie przechowywane w Ethereum na stałe, co jest kosztowne. Ponad 90% kosztów transakcji, które użytkownicy płacą w rollupach, wynika z przechowywania tych danych. Aby obniżyć koszty transakcji, możemy przenieść dane do nowego, tymczasowego magazynu typu „blob”. Bloby są tańsze, ponieważ nie są trwałe; są usuwane z Ethereum, gdy nie są już potrzebne. Długoterminowe przechowywanie danych rollupów staje się obowiązkiem osób, które ich potrzebują, takich jak operatorzy rollupów, giełdy, usługi indeksowania itp. Dodanie transakcji typu blob do Ethereum jest częścią aktualizacji znanej jako „proto-danksharding”.

Dzięki proto-dankshardingowi możliwe jest dodanie wielu blobów do bloków Ethereum. Umożliwia to kolejne znaczne (>100x) zwiększenie przepustowości Ethereum i obniżenie kosztów transakcji.

### Danksharding {#danksharding}

Drugi etap rozszerzania danych blobów jest skomplikowany, ponieważ wymaga nowych metod sprawdzania, czy dane rollupów są dostępne w sieci, i opiera się na [walidatorach](/glossary/#validator) oddzielających swoje obowiązki związane z budowaniem [bloku](/glossary/#block) od propozycji bloku. Wymaga to również sposobu na kryptograficzne udowodnienie, że walidatorzy zweryfikowali małe podzbiory danych blobów.

Ten drugi krok jest znany jako [„danksharding”](/roadmap/danksharding/). Pierwsza forma [próbkowania dostępności danych (DAS)](/developers/docs/data-availability), która pozwala sieci potwierdzić dostępność danych poprzez losowe próbkowanie kilku kilobajtów naraz, została uruchomiona jako [PeerDAS](/roadmap/fusaka/peerdas/) w grudniu 2025 roku. [Wbudowana separacja proponującego i budującego](/roadmap/pbs/) jest zaplanowana na aktualizację Glamsterdam. Wprowadza ona do protokołu podział, który już istnieje poza nim dzięki MEV-Boost.

<ButtonLink variant="outline-color" href="/roadmap/danksharding/">Więcej o dankshardingu</ButtonLink>

## Decentralizacja rollupów {#decentralizing-rollups}

[Rollupy](/layer-2) już teraz skalują Ethereum. [Bogaty ekosystem projektów rollupów](https://ethbeat.org/layer2s/tvs) umożliwia użytkownikom szybkie i tanie przeprowadzanie transakcji z zachowaniem szeregu gwarancji bezpieczeństwa. Jednak rollupy zostały uruchomione przy użyciu scentralizowanych sekwenserów (komputerów, które wykonują całe przetwarzanie i agregację transakcji przed przesłaniem ich do Ethereum). Jest to podatne na cenzurę, ponieważ operatorzy sekwenserów mogą zostać objęci sankcjami, przekupieni lub w inny sposób skompromitowani. Jednocześnie [rollupy różnią się](https://ethbeat.org/layer2s/summary) sposobem walidacji przychodzących danych. Najlepszym sposobem jest przesyłanie przez „dowodzących” (ang. provers) [dowodów oszustwa](/glossary/#fraud-proof) lub dowodów ważności, ale nie wszystkie rollupy już to robią. Nawet te rollupy, które używają dowodów ważności/oszustwa, korzystają z małej puli znanych dowodzących. Dlatego kolejnym kluczowym krokiem w skalowaniu Ethereum jest rozdzielenie odpowiedzialności za uruchamianie sekwenserów i dowodzących na większą liczbę osób.

<ButtonLink variant="outline-color" href="/developers/docs/scaling/">Więcej o rollupach</ButtonLink>

## Skalowanie sieci głównej Ethereum za pomocą zkEVM {#zkevm}

Rollupy to nie jedyna droga do skalowania. Obecnie każdy [walidator](/glossary/#validator) ponownie wykonuje każdą transakcję w każdym bloku, co ogranicza to, ile sieć główna Ethereum może przetworzyć bez podnoszenia wymagań sprzętowych. Dzięki zkEVM pojedynczy prover wykonuje blok i generuje [dowód z wiedzą zerową](/zero-knowledge-proofs/) potwierdzający, że wykonanie było poprawne, a walidatorzy zamiast tego sprawdzają ten dowód. Sprawdzenie dowodu jest znacznie tańsze niż ponowne wykonanie, dzięki czemu Sieć główna może przetwarzać więcej transakcji bez zmuszania walidatorów do korzystania z drogiego sprzętu.

<ButtonLink variant="outline" href="/roadmap/zkevm/">Więcej o zkEVM</ButtonLink>

## Obecny postęp {#current-progress}

Proto-danksharding został pomyślnie wdrożony jako część aktualizacji sieci Cancun-Deneb („Dencun”) w marcu 2024 roku. Od czasu jego wdrożenia rollupy zaczęły wykorzystywać przechowywanie blobów, co zaowocowało obniżeniem kosztów transakcji dla użytkowników i milionami transakcji przetwarzanych w blobach.

PeerDAS, pierwsza forma DAS (próbkowania dostępności danych), została uruchomiona wraz z aktualizacją Fusaka 3 grudnia 2025 roku. Dwa rozwidlenia typu blob-parameter-only (BPO) zwiększyły następnie pojemność blobów: BPO1 9 grudnia 2025 r. (cel 10, maks. 15) i BPO2 7 stycznia 2026 r. (cel 14, maks. 21). Prace nad pełnym dankshardingiem trwają, a wbudowana PBS (separacja proponującego i budującego) jest zaplanowana na [aktualizację Glamsterdam](/roadmap/glamsterdam/#epbs). Decentralizacja infrastruktury rollupów to stopniowy proces – istnieje wiele różnych rollupów, które budują nieco inne systemy i będą w pełni decentralizować się w różnym tempie.

[Więcej o aktualizacji sieci Dencun i jej wpływie](/roadmap/dencun/)

<QuizWidget quizKey="scaling" />
