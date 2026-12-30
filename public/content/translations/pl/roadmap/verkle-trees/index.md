---
title: Drzewa Verkle
description: "Ogólny opis drzew Verkle i powodów, dla których plany dotyczące drzewa stanu Ethereum zmieniły się na drzewo binarne"
lang: pl
template: roadmap
summaryPoints:
  - Dowiedz się, czym są drzewa Verkle
  - Przeczytaj, dlaczego drzewa Verkle zostały odłożone na bok na rzecz drzewa binarnego
---

Drzewa Verkle (zbitka wyrazowa od „Vector commitment” i „Merkle Trees”) to struktura danych, która może zostać użyta do aktualizacji węzłów [Ethereum](/), aby mogły przestać przechowywać duże ilości danych stanu bez utraty zdolności do walidacji bloków.

Drzewa Verkle zostały zaproponowane jako kolejne drzewo stanu Ethereum w [EIP-6800](https://eips.ethereum.org/EIPS/eip-6800), ale ta propozycja jest obecnie w stagnacji i została odłożona na bok na rzecz drzewa binarnego. Obecna propozycja to partycjonowane drzewo binarne ([EIP-8297](https://eips.ethereum.org/EIPS/eip-8297)), które opiera się na wcześniejszym szkicu drzewa binarnego ([EIP-7864](https://eips.ethereum.org/EIPS/eip-7864)). Drzewo binarne dąży do tego samego celu, jakim są mali świadkowie dla klientów bezstanowych. Ta strona wyjaśnia, jak działają drzewa Verkle i dlaczego badania przeniosły się na drzewo binarne.

## Bezstanowość {#statelessness}

Drzewa Verkle zostały zaprojektowane jako krok na drodze do bezstanowych klientów Ethereum. Klienci bezstanowi to tacy, którzy nie muszą przechowywać całej bazy danych stanu, aby walidować przychodzące bloki. Zamiast używać własnej lokalnej kopii stanu Ethereum do weryfikacji bloków, klienci bezstanowi używają „świadka” danych stanu, który przybywa wraz z blokiem. Świadek to zbiór pojedynczych fragmentów danych stanu, które są wymagane do wykonania określonego zestawu transakcji, oraz dowód kryptograficzny, że świadek jest w rzeczywistości częścią pełnych danych. Świadek jest używany _zamiast_ bazy danych stanu. Aby to zadziałało, świadkowie muszą być bardzo mali, aby mogli być bezpiecznie rozgłaszani w sieci na czas, by walidatorzy mogli ich przetworzyć w ciągu 12-sekundowego slotu. Obecna struktura danych stanu nie jest odpowiednia, ponieważ świadkowie są zbyt duzi. Drzewa Verkle zostały zaprojektowane, aby rozwiązać ten problem, umożliwiając małych świadków, usuwając jedną z głównych barier dla klientów bezstanowych.

<ExpandableCard title="Dlaczego chcemy klientów bezstanowych?" eventCategory="/roadmap/verkle-trees" eventName="clicked why do we want stateless clients?">

Klienci Ethereum używają obecnie struktury danych znanej jako [drzewo Merkle Patricia](/developers/docs/data-structures-and-encoding/patricia-merkle-trie/) do przechowywania danych stanu. Informacje o poszczególnych kontach są przechowywane w liściach drzewa, a każdy węzeł gałęzi, który może mieć do 16 dzieci, jest hashowany razem z hashami swoich dzieci, poziom po poziomie, aż pozostanie tylko jeden hash. Ten końcowy hash jest znany jako „korzeń”. Aby zweryfikować bloki, klienci Ethereum wykonują wszystkie transakcje w bloku i aktualizują swoje lokalne drzewo stanu. Blok jest uważany za ważny, jeśli korzeń lokalnego drzewa jest identyczny z tym dostarczonym przez proponującego blok, ponieważ wszelkie różnice w obliczeniach wykonanych przez proponującego blok i węzeł walidujący spowodowałyby, że hash korzenia byłby całkowicie inny. Problem polega na tym, że weryfikacja blockchaina wymaga, aby każdy pełny węzeł utrzymywał cały stan Ethereum, wraz z zapisem ostatnich zmian, aby mógł obsługiwać reorganizacje łańcucha. Wymaga to od klientów dostępu do dużej ilości miejsca na dysku, co stanowi barierę dla uruchamiania pełnych węzłów na tanim sprzęcie o niskim poborze mocy. Rozwiązaniem tego problemu jest aktualizacja drzewa stanu do bardziej wydajnej struktury (takiej jak drzewo Verkle lub drzewo binarne), którą można podsumować za pomocą małego „świadka” danych, który może być udostępniany zamiast pełnych danych stanu. Przeformatowanie danych stanu w nową strukturę drzewa jest odskocznią do przejścia na klientów bezstanowych.

</ExpandableCard>

## Czym jest świadek i dlaczego go potrzebujemy? {#what-is-a-witness}

Weryfikacja bloku oznacza ponowne wykonanie transakcji zawartych w bloku, zastosowanie zmian w drzewie stanu Ethereum i obliczenie nowego hasha korzenia. Zweryfikowany blok to taki, którego obliczony hash korzenia stanu jest taki sam jak ten dostarczony z blokiem (ponieważ oznacza to, że proponujący blok naprawdę wykonał obliczenia, o których mówi). W dzisiejszych klientach Ethereum aktualizacja stanu wymaga dostępu do całego drzewa stanu, które jest dużą strukturą danych, która musi być przechowywana lokalnie. Świadek zawiera tylko te fragmenty danych stanu, które są wymagane do wykonania transakcji w bloku. Walidator może wtedy użyć tylko tych fragmentów, aby zweryfikować, czy proponujący blok wykonał transakcje bloku i poprawnie zaktualizował stan. Oznacza to jednak, że świadek musi być przesyłany między węzłami równorzędnymi w sieci Ethereum wystarczająco szybko, aby został odebrany i przetworzony przez każdy węzeł bezpiecznie w ciągu 12-sekundowego slotu. Jeśli świadek jest zbyt duży, pobranie go i nadążenie za łańcuchem może zająć niektórym węzłom zbyt dużo czasu. Jest to siła centralizująca, ponieważ oznacza to, że tylko węzły z szybkim połączeniem internetowym mogą uczestniczyć w walidacji bloków. Przy wystarczająco małych świadkach, takich jak ci, do których tworzenia zaprojektowano drzewa Verkle, klient bezstanowy nie musiałby przechowywać pełnej bazy danych stanu na swoim dysku twardym. Mógłby zweryfikować blok, używając bloku, świadka stanu, który mu towarzyszy, oraz wcześniej zweryfikowanego korzenia stanu. Niestety, świadkowie, których można wygenerować z dzisiejszego szesnastkowego drzewa Merkle Patricia, są zbyt duzi, aby obsługiwać klientów bezstanowych.

## Dlaczego drzewa Verkle umożliwiają tworzenie mniejszych świadków? {#why-do-verkle-trees-enable-smaller-witnesses}

Struktura dzisiejszego szesnastkowego drzewa Merkle Patricia sprawia, że rozmiary świadków są bardzo duże – zbyt duże, aby bezpiecznie rozgłaszać je między węzłami równorzędnymi w ciągu 12-sekundowego slotu. Dzieje się tak, ponieważ świadek jest ścieżką łączącą dane, które są przechowywane w liściach, z hashem korzenia. Aby zweryfikować dane, konieczne jest posiadanie nie tylko wszystkich pośrednich hashy, które łączą każdy liść z korzeniem, ale także wszystkich węzłów „rodzeństwa”. Każdy węzeł w dowodzie ma rodzeństwo, z którym jest hashowany, aby utworzyć następny hash w górę drzewa. To dużo danych. Drzewa Verkle zostały zaprojektowane w celu zmniejszenia rozmiaru świadka poprzez skrócenie odległości między liśćmi drzewa a jego korzeniem oraz poprzez usunięcie potrzeby dostarczania węzłów rodzeństwa do weryfikacji hasha korzenia. Zrobiono to, zastępując hashe w drzewie Merklego [zobowiązaniami wektorowymi](https://blog.ethereum.org/2021/12/02/verkle-tree-structure), które sprawiają, że znacznie szersze węzły są wydajne. Projekt zaproponowany w [EIP-6800](https://eips.ethereum.org/EIPS/eip-6800) wykorzystywał zobowiązania Pedersena, które opierają się na krzywych eliptycznych, a pojedynczy kompaktowy [wielodowód (multiproof)](https://dankradfeist.de/ethereum/2021/06/18/pcs-multiproofs.html) mógł obejmować wiele wartości, do których uzyskiwano dostęp jednocześnie.

Dowód otwarcia to tylko jedna część świadka. Świadek zawiera również same wartości, do których uzyskano dostęp, oraz zobowiązania wzdłuż ich ścieżek do korzenia, więc jego rozmiar nadal rośnie wraz z ilością stanu, do którego blok uzyskuje dostęp. EIP-6800 szacował około 200 bajtów na konto, do którego uzyskano dostęp w przeciętnym przypadku, w porównaniu z blisko 3 kB dla dzisiejszego szesnastkowego drzewa Merkle Patricia, co sprawiłoby, że świadkowie klientów bezstanowych byliby akceptowalnie mali.

<ExpandableCard title="O ile dokładnie drzewa Verkle mogą zmniejszyć rozmiar świadka?" eventCategory="/roadmap/verkle-trees" eventName="clicked exactly how much can Verkle trees reduce witness size?">

Rozmiar świadka różni się w zależności od liczby liści, które zawiera. Zakładając, że świadek obejmuje 1000 liści, świadek dla dzisiejszego szesnastkowego drzewa Merkle Patricia miałby około 3,5 MB (zakładając 7 poziomów drzewa). Świadek dla tych samych danych w drzewie Verkle (zakładając 4 poziomy drzewa) miałby około 150 kB – **około 23 razy mniej**. To zmniejszenie rozmiaru świadka sprawiłoby, że świadkowie klientów bezstanowych byliby akceptowalnie mali.

</ExpandableCard>

## Jaka jest struktura drzewa Verkle? {#what-is-the-structure-of-a-verkle-tree}

Drzewa Verkle to pary `(key,value)`, w których klucze są 32-bajtowymi elementami złożonymi z 31-bajtowego _rdzenia_ (stem) i jednobajtowego _sufiksu_. Klucze te są zorganizowane w węzły _rozszerzeń_ (extension nodes) i węzły _wewnętrzne_ (inner nodes). Węzły rozszerzeń reprezentują pojedynczy rdzeń dla 256 dzieci z różnymi sufiksami. Węzły wewnętrzne również mają 256 dzieci, ale mogą to być inne węzły rozszerzeń. Główną różnicą między drzewem Verkle a strukturą drzewa Merkle Patricia jest to, że drzewo Verkle jest znacznie bardziej płaskie, co oznacza, że istnieje mniej węzłów pośrednich łączących liść z korzeniem, a zatem potrzeba mniej danych do wygenerowania dowodu.

<VerkleTreeDiagram />

[Przeczytaj więcej o strukturze drzew Verkle](https://blog.ethereum.org/2021/12/02/verkle-tree-structure)

## Obecny postęp {#current-progress}

[EIP-6800](https://eips.ethereum.org/EIPS/eip-6800), propozycja przeniesienia stanu Ethereum do ujednoliconego drzewa Verkle, jest obecnie w stagnacji. Obecna propozycja drzewa stanu to partycjonowane drzewo binarne, określone w [EIP-8297](https://eips.ethereum.org/EIPS/eip-8297). Opiera się ona na [EIP-7864](https://eips.ethereum.org/EIPS/eip-7864), wcześniejszym szkicu ujednoliconego drzewa binarnego. Oba EIP są szkicami.

Propozycje drzewa binarnego podają dwa główne powody odejścia od drzew Verkle. Drzewa Verkle opierają się na kryptografii krzywych eliptycznych, która nie jest bezpieczna przed komputerami kwantowymi, więc ostatecznie musiałyby zostać zastąpione, podczas gdy drzewo binarne opiera się tylko na funkcjach skrótu. Postęp w systemach dowodzenia zmniejsza również potrzebę małych, szybkich do wygenerowania dowodów, które były główną zaletą drzew Verkle. Ponieważ każdy węzeł w drzewie binarnym ma tylko dwoje dzieci, jego dowody są również znacznie mniejsze niż dowody z dzisiejszego szesnastkowego drzewa Merkle Patricia.

W partycjonowanym drzewie binarnym dane konta, pamięć masowa i kod kontraktu znajdują się w jednym drzewie binarnym. Przestrzeń kluczy jest podzielona na strefy dla nagłówków kont, kodu kontraktu i pamięci masowej, a kod kontraktu jest podzielony na małe fragmenty przechowywane w drzewie. W przeciwieństwie do zmian gazu świadka z ery Verkle zaproponowanych w [EIP-4762](https://eips.ethereum.org/EIPS/eip-4762), EIP-8297 nie zmienia harmonogramu gazu.

Zespoły klientów podążyły za tą zmianą. Geth usunął swój kod z ery Verkle, w tym wcześniejsze ujednolicone drzewo binarne i zmiany gazu świadka z [EIP-4762](https://eips.ethereum.org/EIPS/eip-4762), i ma teraz eksperymentalną implementację partycjonowanego drzewa binarnego. Eksperymentalna implementacja dla Erigon jest w fazie rozwoju.

Przejście na nowe drzewo oznacza konwersję całego istniejącego stanu Ethereum. [EIP-8347](https://eips.ethereum.org/EIPS/eip-8347) proponuje migrację offline: klienci konwertują stan w sfinalizowanym bloku kotwiczącym na nowe drzewo, a następnie nadrabiają zaległości, odtwarzając zmiany zapisane w listach dostępu na poziomie bloku ([EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)). Późniejsza aktualizacja sieci przełączyłaby następnie korzeń stanu z obecnego drzewa na drzewo binarne.

Nie zaplanowano żadnej aktualizacji sieci dla tego przełączenia. Propozycja drzewa stanu nie jest wymieniona w [meta EIP Hegotá](https://eips.ethereum.org/EIPS/eip-8081).

## Dalsza lektura {#further-reading}

- [EIP-8297: Partycjonowane drzewo binarne](https://eips.ethereum.org/EIPS/eip-8297)
- [EIP-8347: Migracja stanu offline do PBT](https://eips.ethereum.org/EIPS/eip-8347)
- [EIP-7864: Stan Ethereum przy użyciu ujednoliconego drzewa binarnego](https://eips.ethereum.org/EIPS/eip-7864)
- [Jak Hegotá może wpłynąć na mapę drogową stanu](https://ethresear.ch/t/how-hegota-can-influence-the-state-roadmap/25895)
- [Przyszłość stanu Ethereum](https://blog.ethereum.org/2025/12/16/future-of-state)
- [„Completing the Circle: Transitioning from Verkle to Binary Trees in Ethereum” autorstwa Guillaume'a Balleta na EthCC[8]](https://ethcc.io/archives/completing-the-circle-transitioning-from-verkle-to-binary-trees-in-ethereum)

Verkle (historyczne):

- [Drzewa Verkle dla bezstanowości](https://verkle.info/)
- [Dankrad Feist wyjaśnia drzewa Verkle w PEEPanEIP](https://www.youtube.com/watch?v=RGJOQHzg3UQ)
- [Drzewa Verkle dla reszty z nas](https://web.archive.org/web/20250124132255/https://research.2077.xyz/verkle-trees)
- [Anatomia dowodu Verkle](https://ihagopian.com/posts/anatomy-of-a-verkle-proof)
- [Guillaume Ballet wyjaśnia drzewa Verkle na ETHGlobal](https://www.youtube.com/watch?v=f7bEtX3Z57o)
- [„Jak drzewa Verkle sprawiają, że Ethereum jest lekkie i wydajne” autorstwa Guillaume'a Balleta na Devcon 6](https://www.youtube.com/watch?v=Q7rStTKwuYs)
- [Piper Merriam o klientach bezstanowych z ETHDenver 2020](https://www.youtube.com/watch?v=0yiZJNciIJ4)
- [Dankrad Feist wyjaśnia drzewa Verkle i bezstanowość w podcaście Zero Knowledge](https://zeroknowledge.fm/podcast/202/)
- [Vitalik Buterin o drzewach Verkle](https://vitalik.eth.limo/general/2021/06/18/verkle.html)
- [Dankrad Feist o drzewach Verkle](https://dankradfeist.de/ethereum/2021/06/18/verkle-trie-for-eth1.html)
- [Dokumentacja EIP drzewa Verkle](https://notes.ethereum.org/@vbuterin/verkle_tree_eip#Illustration)
- [EIP-6800: Stan Ethereum przy użyciu zunifikowanego drzewa Verkle](https://eips.ethereum.org/EIPS/eip-6800)
