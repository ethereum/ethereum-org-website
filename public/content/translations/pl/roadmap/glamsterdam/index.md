---
title: Glamsterdam
description: "Glamsterdam to kolejna aktualizacja Ethereum po Fusaka. Dowiedz się, jak planuje skalować warstwę 1 dzięki przetwarzaniu równoległemu, ePBS i sprawiedliwszemu wycenianiu stanu."
lang: pl
template: upgrade
---

<Alert variant="update">
<AlertContent>
<AlertDescription>
Aktualizacja Glamsterdam to tylko jeden krok w długoterminowych celach rozwojowych Ethereum. Dowiedz się więcej o [mapie drogowej protokołu](/roadmap/) i [poprzednich aktualizacjach](/ethereum-forks/).
</AlertDescription>
</AlertContent>
</Alert>

Nadchodząca aktualizacja Glamsterdam w sieci [Ethereum](/) ma na celu utorowanie drogi dla następnej generacji skalowania. Nazwa Glamsterdam pochodzi z połączenia słów „Amsterdam” (aktualizacja warstwy wykonawczej, nazwana na cześć poprzedniej lokalizacji Devconnect) i „Gloas” (aktualizacja warstwy konsensusu, nazwana na cześć gwiazdy).

W ślad za postępami poczynionymi w aktualizacji [Fusaka](/roadmap/fusaka/), Glamsterdam skupia się na skalowaniu warstwy 1 (L1) poprzez reorganizację sposobu, w jaki sieć przetwarza transakcje i zarządza swoją rosnącą bazą danych, fundamentalnie aktualizując sposób, w jaki Ethereum tworzy i weryfikuje bloki.

Podczas gdy Fusaka skupiała się na fundamentalnych ulepszeniach, Glamsterdam posuwa naprzód cele „Skalowania L1” i „Skalowania blobów” poprzez włączenie do protokołu podziału obowiązków między różnymi uczestnikami sieci oraz wprowadzenie bardziej wydajnych sposobów obsługi danych, aby przygotować [stan](/glossary/#state) na równoległość o wysokiej przepustowości.

Te ulepszenia zapewniają, że Ethereum pozostanie szybkie, przystępne cenowo i zdecentralizowane w miarę obsługiwania większej aktywności, przy jednoczesnym utrzymaniu wymagań sprzętowych na rozsądnym poziomie dla osób uruchamiających [węzły](/glossary/#node) w domu.

<VideoWatch slug="ethereum-evolution-glamsterdam" />

## Ulepszenia w Glamsterdam {#improvements-in-glamsterdam}

<Alert variant="info">
<AlertContent>
<AlertDescription>
Uwaga: Ten artykuł wyróżnia wybrane Propozycje Ulepszenia Ethereum (EIP) zaplanowane do włączenia w aktualizacji Glamsterdam. Dodatkowe zaplanowane propozycje testowane w sieciach deweloperskich (devnetach) obejmują EIP-7688, EIP-7778, EIP-7843, EIP-7976, EIP-7981, EIP-8024, eth/72 (EIP-8070), EIP-8136, snap/2 (EIP-8189), EIP-8246 i EIP-8282. Zakres jest zamrożony, ale nadal może ulec zmianie przed wdrożeniem w sieci głównej, ponieważ meta EIP pozostaje w fazie roboczej. Aby uzyskać najnowsze informacje o statusie, zobacz [aktualizację Glamsterdam na Forkcast](https://forkcast.org/upgrade/glamsterdam).

Jeśli chcesz dodać EIP, które jest rozważane dla Glamsterdam, ale nie zostało jeszcze dodane do tej strony, [dowiedz się, jak współtworzyć ethereum.org tutaj](/contributing/).
</AlertDescription>
</AlertContent>
</Alert>

Aktualizacja Glamsterdam koncentruje się na trzech głównych celach:

- Przyspieszenie przetwarzania (równoległość): Reorganizacja sposobu, w jaki sieć rejestruje zależności danych, aby mogła bezpiecznie przetwarzać wiele transakcji w tym samym czasie, zamiast w powolnej sekwencji jedna po drugiej.
- Zwiększenie pojemności: Podział ciężkiej pracy związanej z tworzeniem i weryfikacją bloków, co daje sieci więcej czasu na propagację większych ilości danych bez spowalniania.
- Zapobieganie rozrostowi bazy danych (zrównoważony rozwój): Dostosowanie opłat sieciowych, aby dokładnie odzwierciedlały długoterminowe koszty sprzętowe przechowywania nowych danych, odblokowując przyszłe wzrosty limitu gazu przy jednoczesnym zapobieganiu spadkowi wydajności sprzętu.

Krótko mówiąc, Glamsterdam wprowadzi zmiany strukturalne, aby zapewnić, że w miarę zwiększania pojemności sieci, pozostanie ona zrównoważona, a wydajność utrzyma się na wysokim poziomie.

## Skalowanie L1 i przetwarzanie równoległe {#scale-l1}

Znaczące skalowanie warstwy 1 (L1) wymaga odejścia od założeń dotyczących zaufania poza protokołem i ograniczeń wykonywania szeregowego. Glamsterdam rozwiązuje ten problem poprzez włączenie do protokołu separacji niektórych obowiązków związanych z budowaniem bloków i wprowadzenie nowych struktur danych, które pozwalają sieci przygotować się do przetwarzania równoległego.

### Główne wydarzenie: Wbudowana w protokół separacja proponującego i budującego (ePBS) {#epbs}

<EipTag upgrade="glamsterdam" id={7732} />

- Usuwa założenia dotyczące zaufania poza protokołem i poleganie na przekaźnikach (relays) stron trzecich
- Wspiera skalowanie L1, umożliwiając znacznie większe ładunki wykonawcze dzięki wydłużonym oknom propagacji
- Wprowadza niewymagające zaufania płatności dla budowniczych bezpośrednio do protokołu 
- Wymaga aktualizacji architektonicznych dla pul stakingowych, aby umożliwić niewymagające zaufania monitorowanie, chociaż ogólne doświadczenie użytkownika związane ze stakingiem ulega poprawie dzięki udoskonalonemu procesowi wyboru budowniczego

Obecnie proces proponowania i budowania bloków obejmuje przekazanie zadań między proponującymi bloki a budowniczymi bloków. Relacja między proponującymi a budowniczymi nie jest częścią głównego protokołu Ethereum, więc opiera się na zaufanym oprogramowaniu pośredniczącym stron trzecich, oprogramowaniu (przekaźnikach) i zaufaniu poza protokołem między podmiotami.

Relacja poza protokołem między proponującymi a budowniczymi tworzy również „gorącą ścieżkę” podczas walidacji bloku, która zmusza [walidatorów](/glossary/#validator) do pośpiesznego rozgłaszania i wykonywania transakcji w wąskim, 2-sekundowym oknie, ograniczając ilość danych, z którymi sieć może sobie poradzić.

**Wbudowana w protokół separacja proponującego i budującego (ePBS, czyli EIP-7732)** formalnie oddziela pracę proponującego (który wybiera blok konsensusu) od budowniczego (który składa ładunek wykonawczy), włączając to przekazanie bezpośrednio do protokołu. 

Wbudowanie niewymagającej zaufania wymiany ładunku bloku na płatność bezpośrednio w protokół eliminuje potrzebę stosowania oprogramowania pośredniczącego stron trzecich (takiego jak MEV-Boost). Jednak budowniczowie i proponujący mogą nadal decydować się na korzystanie z przekaźników lub oprogramowania pośredniczącego poza protokołem w przypadku złożonych funkcji, które nie są jeszcze częścią głównego protokołu. 

Aby rozwiązać problem wąskiego gardła „gorącej ścieżki”, ePBS wprowadza również Komitet Terminowości Ładunku (Payload Timeliness Committee - PTC) i logikę podwójnego terminu, umożliwiając walidatorom oddzielne poświadczanie bloku konsensusu i terminowości ładunku wykonawczego w celu maksymalizacji przepustowości.

<VideoWatch slug="proposer-builder-separation" />

Oddzielenie ról proponującego i budowniczego na poziomie protokołu rozszerza okno propagacji (czyli czas dostępny na rozpowszechnienie danych w sieci) z 2 sekund do około 9 sekund.

Zastępując oprogramowanie pośredniczące i przekaźniki poza protokołem mechaniką wewnątrz protokołu, ePBS zmniejsza zależności od zaufania i pozwala Ethereum bezpiecznie przetwarzać znacznie większe ilości danych (takie jak więcej blobów dla [warstw 2 (L2)](/glossary/#layer-2)) bez obciążania sieci.

**Zasoby**: [Specyfikacja techniczna EIP-7732](https://eips.ethereum.org/EIPS/eip-7732)

### Główne wydarzenie: Listy dostępu na poziomie bloku (BAL) {#bals}

<EipTag upgrade="glamsterdam" id={7928} />

- Eliminuje wąskie gardła przetwarzania sekwencyjnego, dostarczając z góry mapę wszystkich zależności transakcji, przygotowując grunt dla walidatorów do przetwarzania wielu transakcji równolegle zamiast jednej po drugiej
- Pozwala węzłom na aktualizację swoich rekordów poprzez odczytanie końcowych wyników bez konieczności ponownego odtwarzania każdej transakcji (synchronizacja bez wykonywania), co znacznie przyspiesza synchronizację węzła z siecią
- Eliminuje zgadywanie, pozwalając walidatorom na wstępne załadowanie wszystkich niezbędnych danych na raz, zamiast odkrywania ich krok po kroku, co znacznie przyspiesza walidację

Dzisiejsze Ethereum jest jak droga jednopasmowa; ponieważ sieć nie wie, jakich danych będzie potrzebować lub jakie zmieni transakcja (np. jakich kont dotknie transakcja), dopóki transakcja nie zostanie uruchomiona, walidatorzy muszą przetwarzać transakcje jedna po drugiej w ścisłej, sekwencyjnej linii. Gdyby spróbowali przetworzyć transakcje wszystkie na raz, nie znając tych zależności, dwie transakcje mogłyby przypadkowo spróbować zmienić dokładnie te same dane w tym samym czasie, powodując błędy.

**Listy dostępu na poziomie bloku (BAL, czyli EIP-7928)** działają jak mapa dla sieci, wyszczególniając, do których części bazy danych nastąpi dostęp przed rozpoczęciem pracy. Warstwa wykonawcza przechowuje pełną Listę Dostępu Bloku, w tym każdą zmianę konta, której dotkną transakcje, wraz z końcowymi wynikami tych zmian (wszystkie dostępy do stanu i wartości po wykonaniu). Aby utrzymać lekkość bloków, nagłówek bloku zawiera nowe pole z unikalnym cyfrowym odciskiem palca (rekord hash) tej listy.

Ponieważ dają one natychmiastowy wgląd w to, które transakcje się nie nakładają, listy BAL pozwalają węzłom na wykonywanie równoległych odczytów z dysku, pobierając informacje dla wielu transakcji jednocześnie. Sieć może bezpiecznie grupować niepowiązane transakcje i przetwarzać je równolegle.

Ponieważ BAL zawiera końcowe wyniki transakcji (wartości po wykonaniu), gdy węzły sieci muszą zsynchronizować się z bieżącym stanem sieci, mogą skopiować te końcowe wyniki, aby zaktualizować swoje rekordy. Walidatorzy nie muszą już odtwarzać wszystkich skomplikowanych transakcji od zera, aby wiedzieć, co się stało, co sprawia, że dołączanie nowych węzłów do sieci jest szybsze i łatwiejsze.

Równoległe odczyty z dysku umożliwione przez BAL będą znaczącym krokiem w kierunku przyszłości, w której Ethereum będzie mogło przetwarzać wiele transakcji na raz, znacznie zwiększając prędkość sieci.

#### Wymiana listy dostępu bloku eth/71 {#bale}

<EipTag upgrade="glamsterdam" id={8159} />

Wymiana listy dostępu bloku (eth/71 lub EIP-8159) jest bezpośrednim sieciowym towarzyszem list dostępu na poziomie bloku. Podczas gdy BAL odblokowują równoległe wykonywanie, eth/71 aktualizuje protokół peer-to-peer, aby umożliwić węzłom faktyczne udostępnianie tych list w sieci. Wymiana listy dostępu bloku, wymagana teraz dla wszystkich klientów warstwy wykonawczej, umożliwi szybszą synchronizację i pozwoli węzłom na wykonywanie aktualizacji stanu bez wykonywania.

**Zasoby**:

- [Specyfikacja techniczna EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)
- [Specyfikacja techniczna EIP-8159](https://eips.ethereum.org/EIPS/eip-8159)

## Zrównoważony rozwój sieci {#network-sustainability}

W miarę jak sieć Ethereum staje się coraz szybsza, ważne jest, aby upewnić się, że koszt korzystania z niej odpowiada zużyciu sprzętu, na którym działa Ethereum. Sieć musi zwiększyć swoje ogólne limity pojemności, aby bezpiecznie się skalować i przetwarzać więcej transakcji.

### Wzrost kosztu gazu za tworzenie stanu {#state-creation-gas-cost-increase}

<EipTag upgrade="glamsterdam" id={8037} />

- Zapewnia, że opłaty za tworzenie nowych kont lub inteligentnych kontraktów dokładnie odzwierciedlają długoterminowe obciążenie, jakie nakładają one na bazę danych Ethereum
- Ustala stały **koszt za bajt stanu (CPSB)**, celując w bezpieczne i przewidywalne tempo wzrostu na poziomie 120 GiB/rok, zapewniając, że standardowy sprzęt fizyczny może nadal obsługiwać sieć
- Oddziela rozliczanie tych konkretnych opłat do nowego rezerwuaru, usuwając stare limity transakcji i pozwalając deweloperom na wdrażanie większych, bardziej złożonych aplikacji

Dodawanie nowych kont, tokenów i [inteligentnych kontraktów](/glossary/#smart-contract) tworzy stałe dane (znane jako „stan”), które każdy komputer obsługujący sieć musi przechowywać w nieskończoność. Obecne opłaty za dodawanie lub odczytywanie tych danych są niespójne i niekoniecznie odzwierciedlają rzeczywiste, długoterminowe obciążenie pamięci masowej, jakie nakładają one na sprzęt sieciowy.

Niektóre działania, które tworzą stan w Ethereum, takie jak tworzenie nowych kont lub wdrażanie dużych inteligentnych kontraktów, były stosunkowo tanie w porównaniu do stałej przestrzeni dyskowej, którą zajmują w węzłach sieci, na przykład wdrożenie kontraktu jest znacznie tańsze w przeliczeniu na bajt niż tworzenie slotów pamięci masowej.

Bez dostosowania, wzrost stanu Ethereum stałby się niezrównoważony w miarę skalowania sieci w kierunku dolnego limitu gazu wynoszącego 200 mln, umożliwionego przez Glamsterdam (przy czym deweloperzy obecnie testują przy referencyjnym limicie gazu bloku wynoszącym 150 mln, aby uzyskać dokładną wycenę stanu).

**Wzrost kosztu gazu za tworzenie stanu (czyli EIP-8037)** harmonizuje koszty, wiążąc je z rzeczywistym rozmiarem tworzonych danych, aktualizując opłaty tak, aby były proporcjonalne do ilości stałych danych, które operacja tworzy lub do których uzyskuje dostęp.

EIP-8037 wprowadza również model rezerwuaru, aby zarządzać tymi kosztami w sposób bardziej przewidywalny; opłaty za gaz stanu są pobierane w pierwszej kolejności z `state_gas_reservoir`, a kod operacji `GAS` zwraca tylko `gas_left`, zapobiegając błędnemu obliczaniu dostępnego gazu przez ramki wykonawcze. Aby to wesprzeć, niezbędne zadania w tle otrzymują dodatkowy przydział paliwa, który trafia prosto do tej dedykowanej rezerwy, zapewniając, że krytyczne operacje sieciowe nie zawiodą tylko dlatego, że przechowywanie stałych danych wymaga więcej zasobów.

Przed EIP-8037 zarówno praca obliczeniowa (aktywne przetwarzanie), jak i stałe przechowywanie danych (zapisywanie inteligentnego kontraktu w bazie danych sieci) dzieliły ten sam limit gazu. Model rezerwuaru dzieli rozliczanie: limit gazu na rzeczywistą pracę obliczeniową transakcji (przetwarzanie) i na długoterminowe przechowywanie danych (gaz stanu). Oddzielenie tych dwóch elementów pomaga zapobiec sytuacji, w której sam rozmiar danych aplikacji wyczerpuje limit gazu; dopóki deweloperzy zapewniają wystarczające środki na wypełnienie rezerwuaru na przechowywanie danych, mogą wdrażać znacznie większe i bardziej złożone inteligentne kontrakty.

Dokładniejsze i bardziej przewidywalne wycenianie przechowywania danych pomoże Ethereum bezpiecznie zwiększyć swoją prędkość i pojemność bez rozrostu bazy danych. Ten zrównoważony rozwój pozwoli operatorom węzłów na dalsze korzystanie ze (stosunkowo) przystępnego cenowo sprzętu przez nadchodzące lata, utrzymując dostępność domowego stakingu w celu zachowania decentralizacji sieci.

**Zasoby**: [Specyfikacja techniczna EIP-8037](https://eips.ethereum.org/EIPS/eip-8037)

### Aktualizacja kosztu gazu za dostęp do stanu {#state-access-gas-cost-update}

<EipTag upgrade="glamsterdam" id={8038} />

- Zwiększa koszty gazu, gdy aplikacje odczytują lub aktualizują informacje na stałe przechowywane w Ethereum (kody operacji dostępu do stanu), aby dokładnie dopasować je do pracy obliczeniowej wymaganej przez te polecenia
- Wzmacnia odporność sieci, zapobiegając atakom typu odmowa usługi (denial-of-service), które wykorzystują sztucznie tanie operacje odczytu danych

W miarę jak stan Ethereum rósł, czynność wyszukiwania i odczytywania starych danych („dostęp do stanu”) stała się cięższa i wolniejsza do przetworzenia dla węzłów. Opłaty za te działania pozostały takie same, mimo że wyszukiwanie informacji jest teraz nieco droższe (pod względem mocy obliczeniowej).

W rezultacie niektóre konkretne polecenia są obecnie niedoszacowane w stosunku do pracy, do której zmuszają węzeł. Na przykład `EXTCODESIZE` i `EXTCODECOPY` są niedoszacowane, ponieważ wymagają dwóch oddzielnych odczytów z bazy danych — jednego dla obiektu konta, a drugiego dla rzeczywistego rozmiaru kodu lub kodu bajtowego.

**Aktualizacja kosztu gazu za dostęp do stanu (czyli EIP-8038)** zwiększa stałe gazu dla kodów operacji dostępu do stanu, takich jak wyszukiwanie danych konta i kontraktu, aby dostosować je do wydajności nowoczesnego sprzętu i rozmiaru stanu.

Dostosowanie kosztu dostępu do stanu pomaga również uczynić Ethereum bardziej odpornym. Ponieważ te ciężkie działania polegające na odczytywaniu danych są sztucznie tanie, złośliwy atakujący mógłby spamować sieć tysiącami złożonych żądań danych w jednym bloku przed osiągnięciem limitu opłat sieciowych, potencjalnie powodując zatrzymanie lub awarię sieci (atak typu odmowa usługi). Nawet bez złośliwych intencji, deweloperzy nie są ekonomicznie zachęcani do budowania wydajnych aplikacji, jeśli odczytywanie danych sieciowych jest zbyt tanie.

Dzięki dokładniejszemu wycenianiu działań związanych z dostępem do stanu, Ethereum może być bardziej odporne na przypadkowe lub celowe spowolnienia, podczas gdy dostosowanie kosztów sieciowych do obciążenia sprzętu stanowi bardziej zrównoważoną podstawę dla przyszłych wzrostów limitu gazu.

**Zasoby**: [Specyfikacja techniczna EIP-8038](https://eips.ethereum.org/EIPS/eip-8038)

## Odporność sieci {#network-resilience}

Udoskonalenia obowiązków walidatorów i procesów wyjścia zapewniają stabilność sieci podczas masowych zdarzeń cięcia (slashing) i przyspieszają to, jak szybko stakujący mogą przenosić swoją stawkę. Te ulepszenia sprawiają, że sieć jest bardziej stabilna i zapewniają, że wszyscy uczestnicy, duzi i mali, są traktowani sprawiedliwie.

### Wykluczenie ukaranych cięciem walidatorów z proponowania {#exclude-slashed-validators}

<EipTag upgrade="glamsterdam" id={8045} />

- Powstrzymuje ukaranych (poddanych cięciu) walidatorów przed byciem wybieranymi do proponowania przyszłych bloków, eliminując gwarantowane pominięte sloty
- Utrzymuje płynne i niezawodne działanie Ethereum, zapobiegając poważnym przestojom w przypadku masowego zdarzenia cięcia

Obecnie, nawet jeśli walidator zostanie ukarany cięciem (ukarany za złamanie zasad lub niedziałanie zgodnie z oczekiwaniami), system może nadal wybrać go do poprowadzenia bloku w niedalekiej przyszłości, gdy generuje przyszłe prognozy proponujących.

Ponieważ bloki od ukaranych cięciem proponujących są automatycznie odrzucane jako nieważne, powoduje to, że sieć omija sloty i opóźnia odzyskiwanie sieci podczas masowych zdarzeń cięcia.

**Wykluczenie ukaranych cięciem walidatorów z proponowania (czyli EIP-8045)** po prostu odfiltrowuje ukaranych cięciem walidatorów z wyboru do przyszłych obowiązków. Poprawia to odporność łańcucha, zapewniając, że tylko zdrowi walidatorzy są wybierani do proponowania bloków, utrzymując jakość usług podczas zakłóceń w sieci.

**Zasoby**: [Specyfikacja techniczna EIP-8045](https://eips.ethereum.org/EIPS/eip-8045)

### Zwiększenie limitu rotacji dla wyjść i konsolidacji {#increase-exit-and-consolidation-churn}

<EipTag upgrade="glamsterdam" id={8061} />

- Znacznie skraca czas wypłat ze stakingu, pozwalając na skalowanie pojemności wyjść wraz z całkowitą ilością stakowanego ETH, zamiast ograniczania jej do stałej wartości
- Daje konsolidacjom walidatorów ich własną dedykowaną pojemność kolejki, przyspieszając przejście na większych, bardziej wydajnych walidatorów
- Utrzymuje bezpieczeństwo sieci poprzez starannie przeanalizowane parametry bezpieczeństwa

Limit rotacji Ethereum to limit bezpieczeństwa dotyczący tempa, w jakim walidatorzy mogą wchodzić, wychodzić lub łączyć (konsolidować) swoje stakowane ETH, aby zapewnić, że bezpieczeństwo sieci nigdy nie zostanie zdestabilizowane. Obecnie wyjścia i aktywacje dzielą jeden ograniczony limit, więc w okresach wysokiego popytu stakujący mogą napotkać długie oczekiwanie na wypłatę swojego ETH. Konsolidacje, w których walidatorzy łączą się w większych z maksymalnie 2048 ETH (umożliwione przez [aktualizację Pectra](/roadmap/pectra)), również konkurują o tę ograniczoną pojemność, co oznacza, że skonsolidowanie pełnego zestawu walidatorów zajęłoby lata przy obecnym tempie.

**Zwiększenie limitu rotacji dla wyjść i konsolidacji (czyli EIP-8061)** reorganizuje te limity w oddzielne pasy:

- Aktywacje walidatorów zachowują swój dotychczasowy ograniczony limit, bez zmian
- Wyjścia nie są już ograniczone i zamiast tego skalują się z całkowitą ilością stakowanego ETH
- Konsolidacje otrzymują własną dedykowaną pojemność, mniej więcej o połowę mniejszą od połączonego limitu aktywacji i wyjść

Przy obecnych poziomach stakingu zwiększa to pojemność wyjść około 4-krotnie, a pojemność konsolidacji około 2-krotnie, co oznacza, że stakujący mogą wypłacać swoje ETH znacznie szybciej w okresach wysokiego popytu, a sieć szybciej przechodzi na mniejszy, bardziej wydajny zestaw walidatorów.

Ponieważ stawka może szybciej wchodzić i wychodzić z sieci, zmiana ta w przybliżeniu o połowę skraca czas, przez jaki węzeł może pozostać offline, zanim będzie potrzebował niedawnego zaufanego punktu kontrolnego, aby bezpiecznie ponownie dołączyć do sieci (okres słabej subiektywności, z około 15,7 dnia do około 7 dni). Ten kompromis został starannie przeanalizowany, aby zapewnić utrzymanie bezpieczeństwa sieci.

**Zasoby**: [Specyfikacja techniczna EIP-8061](https://eips.ethereum.org/EIPS/eip-8061)

## Poprawa doświadczenia użytkowników i deweloperów {#improve-user-developer-experience}

Aktualizacja Glamsterdam w Ethereum ma na celu poprawę doświadczenia użytkownika, zwiększenie wykrywalności danych i obsługę rosnących rozmiarów wiadomości, aby zapobiec awariom synchronizacji. Ułatwia to śledzenie tego, co dzieje się onchain, jednocześnie zapobiegając problemom technicznym w miarę skalowania sieci.

### Wewnętrzny gaz transakcyjny oparty na zasobach {#reduce-intrinsic-transaction-gas-costs}

<EipTag upgrade="glamsterdam" id={2780} />

- Dzieli stały koszt bazowy każdej transakcji na oddzielne opłaty za pracę, którą transakcja faktycznie powoduje
- Utrzymuje standardowy transfer ETH między istniejącymi kontami na poziomie 21 000 gazu
- Sprawia, że transfer tworzący nowe konto płaci za to konto, podnosząc jego koszt do około 204 600 gazu

Obecnie każda transakcja Ethereum płaci ten sam stały koszt bazowy wynoszący 21 000 gazu, niezależnie od tego, czy jest to prosta płatność, czy tworzy nowe konto, które każdy węzeł musi przechowywać na zawsze. **Wewnętrzny gaz transakcyjny oparty na zasobach (czyli EIP-2780)** dzieli ten stały koszt na części składowe: weryfikację podpisu nadawcy i aktualizację jego konta, interakcję z odbiorcą oraz zapisanie nowego salda odbiorcy. W przypadku transferu ETH na istniejące konto nadal sumuje się to do 21 000 gazu, więc codzienne płatności kosztują tyle samo, co wcześniej.

Różnica polega na transferach, które tworzą nowe konto. Wysłanie ETH na adres, który nigdy niczego nie posiadał, dodaje nowy, stały rekord do stanu Ethereum. Zgodnie z EIP-2780, taki transfer opłaca również [opłatę za utworzenie stanu](#state-creation-gas-cost-increase) ustaloną przez EIP-8037, wynoszącą obecnie 183 600 gazu, co daje łącznie około 204 600 gazu, czyli mniej więcej dziesięciokrotność standardowego transferu. Opłata ta jest zgodna z kosztem za bajt stanu według EIP-8037, więc może ulec zmianie, jeśli ta cena zostanie zaktualizowana.

**Co to oznacza dla portfeli i aplikacji**: opłata za nowe konto jest naliczana po zaakceptowaniu transakcji, a nie podczas sprawdzania, które decyduje o jej ważności. Transfer na nowy adres wysłany ze zbyt małą ilością gazu nadal jest włączany do bloku, ale żadne ETH nie zostaje przeniesione, a nadawca traci opłatę. Portfele, giełdy i aplikacje, które używają stałego limitu gazu, takiego jak 21 000, lub zakładają, że wydobyty transfer zawsze kończy się sukcesem, muszą zamiast tego szacować gaz dla każdego transferu.

**Zasoby**: [Specyfikacja techniczna EIP-2780](https://eips.ethereum.org/EIPS/eip-2780)

### Deterministyczne wstępne wdrożenie fabryki {#deterministic-factory-predeploy}

<EipTag upgrade="glamsterdam" id={7997} />

- Daje deweloperom natywny sposób na wdrażanie aplikacji i portfeli inteligentnych kontraktów pod dokładnie tym samym adresem w wielu łańcuchach
- Pozwala użytkownikom na posiadanie tego samego adresu inteligentnego portfela w wielu sieciach warstwy 2 (L2), zmniejszając obciążenie poznawcze, zmniejszając zamieszanie i zmniejszając ryzyko przypadkowej utraty środków
- Zastępuje obejścia, których deweloperzy obecnie używają do osiągnięcia tego parytetu, ułatwiając i czyniąc bezpieczniejszym budowanie wielołańcuchowych portfeli i aplikacji

Jeśli użytkownik posiada dziś portfel inteligentnego kontraktu z kontami w wielu łańcuchach kompatybilnych z Maszyną Wirtualną Ethereum (EVM), często kończy z zupełnie innym adresem w różnych sieciach. Jest to nie tylko mylące, ale może prowadzić do przypadkowej utraty środków.

**Deterministyczne wstępne wdrożenie fabryki (czyli EIP-7997)** daje deweloperom natywny, wbudowany sposób na wdrażanie ich zdecentralizowanych aplikacji i portfeli inteligentnych kontraktów pod dokładnie tym samym adresem w wielu łańcuchach EVM, w tym w sieci głównej Ethereum, sieciach warstwy 2 (L2) i innych. Jeśli zostanie przyjęte, pozwoliłoby to użytkownikowi na posiadanie dokładnie tego samego adresu w każdym uczestniczącym łańcuchu, znacznie zmniejszając obciążenie poznawcze i potencjał błędu użytkownika.

Deterministyczne wstępne wdrożenie fabryki działa poprzez stałe umieszczenie minimalnego, wyspecjalizowanego programu fabryki w identycznej lokalizacji (konkretnie pod adresem 0x12) w każdym uczestniczącym łańcuchu kompatybilnym z EVM. Jego celem jest zapewnienie uniwersalnego, standardowego kontraktu fabryki, który może zostać przyjęty przez dowolną sieć kompatybilną z EVM; dopóki łańcuch EVM uczestniczy i przyjmuje ten standard, deweloperzy będą mogli go używać do wdrażania swoich inteligentnych kontraktów pod dokładnie tym samym adresem w tej sieci.

Ta standaryzacja upraszcza budowanie i zarządzanie aplikacjami międzyłańcuchowymi dla deweloperów i szerszego ekosystemu. Deweloperzy nie muszą już pisać niestandardowego, specyficznego dla łańcucha kodu, aby połączyć swoje oprogramowanie w różnych sieciach, zamiast tego używając tej uniwersalnej fabryki do wygenerowania dokładnie tego samego adresu dla swojej aplikacji wszędzie. Ponadto eksploratory bloków, usługi śledzenia i portfele mogą łatwiej identyfikować i łączyć te aplikacje i konta w różnych łańcuchach, tworząc bardziej zunifikowane i płynne środowisko wielołańcuchowe dla wszystkich uczestników opartych na Ethereum.

**Zasoby**: [Specyfikacja techniczna EIP-7997](https://eips.ethereum.org/EIPS/eip-7997)

### Transfery i spalanie ETH emitują log {#eth-transfers-and-burns-emit-a-log}

<EipTag upgrade="glamsterdam" id={7708} />

- Automatycznie generuje stały rekord (log) za każdym razem, gdy ETH jest transferowane lub spalane
- Naprawia historyczny martwy punkt, co pozwala aplikacjom, giełdom i mostom na niezawodne wykrywanie depozytów użytkowników bez narzędzi do śledzenia ad-hoc

W przeciwieństwie do tokenów (ERC-20), zwykłe transfery ETH między inteligentnymi kontraktami nie emitują wyraźnego pokwitowania (standardowego logu), co utrudnia giełdom i aplikacjom ich śledzenie.

Transfery i spalanie ETH emitują log (czyli EIP-7708) sprawia, że sieć ma obowiązek wyemitować standardowe zdarzenie logu za każdym razem, gdy niezerowa ilość ETH zostanie przeniesiona lub spalona.

Sprawi to, że dokładne śledzenie depozytów i ruchów bez niestandardowych narzędzi będzie znacznie łatwiejsze i bardziej niezawodne dla portfeli, giełd i operatorów mostów.

**Zasoby**: [Specyfikacja techniczna EIP-7708](https://eips.ethereum.org/EIPS/eip-7708)

### Częściowe listy pokwitowań bloku eth/70 {#eth-70-partial-block-receipt-lists}

<EipTag upgrade="glamsterdam" id={7975} />

W miarę jak zwiększamy ilość pracy, którą może wykonać Ethereum, listy pokwitowań dla tych działań (rekordy danych tych transakcji) stają się tak duże, że mogłyby potencjalnie spowodować awarię węzłów sieci podczas próby synchronizacji danych ze sobą.

Częściowe listy pokwitowań bloku eth/70 (czyli EIP-7975), będące teraz wymogiem dla wszystkich klientów warstwy wykonawczej, wprowadzają nowy sposób komunikacji węzłów ze sobą (eth/70), który pozwala na podzielenie tych dużych list na mniejsze, łatwiejsze do zarządzania części. eth/70 wprowadza system paginacji dla protokołu komunikacyjnego sieci, który pozwala węzłom na rozbicie list pokwitowań bloku i bezpieczne żądanie danych w mniejszych, łatwiejszych do zarządzania fragmentach.

Ta zmiana zapobiegłaby awariom synchronizacji sieci w okresach dużej aktywności. Ostatecznie toruje to drogę dla Ethereum do zwiększenia pojemności bloku i przetwarzania większej liczby transakcji na blok w przyszłości, bez przytłaczania fizycznego sprzętu synchronizującego łańcuch.

**Zasoby**: [Specyfikacja techniczna EIP-7975](https://eips.ethereum.org/EIPS/eip-7975)

## Dalsza lektura {#further-reading}

- [Mapa drogowa Ethereum](/roadmap/)
- [Forkcast: Glamsterdam](https://forkcast.org/upgrade/glamsterdam)
- [Meta EIP Glamsterdam](https://eips.ethereum.org/EIPS/eip-7773)
- [Ogłoszenie na blogu o aktualizacji priorytetów protokołu na 2026 rok](https://blog.ethereum.org/2026/02/18/protocol-priorities-update-2026)
- [Podcast The Daily Gwei Refuel - Postkwantowe Ethereum, nadchodzi Glamsterdam](https://www.youtube.com/watch?v=qx9sd50uQjQ)

## Często zadawane pytania (FAQ) {#faq}

### Jak można przekonwertować ETH po twardym rozwidleniu Glamsterdam? {#how-can-eth-be-converted-after-the-hardfork}

- **Twoje ETH nie wymaga żadnych działań**: Nie ma potrzeby konwertowania ani aktualizowania Twojego ETH po aktualizacji Glamsterdam. Salda Twoich kont pozostaną takie same, a ETH, które obecnie posiadasz, pozostanie dostępne w swojej dotychczasowej formie po twardym rozwidleniu.
- **Uważaj na oszustwa!** <Emoji text="⚠️" /> każdy, kto instruuje Cię, aby „zaktualizować” Twoje ETH, próbuje Cię oszukać. Nie musisz nic robić w związku z tą aktualizacją. Twoje aktywa pozostaną całkowicie nienaruszone. Pamiętaj, że bycie poinformowanym to najlepsza obrona przed oszustwami.

[Więcej o rozpoznawaniu i unikaniu oszustw](/security/)

### Czy aktualizacja Glamsterdam wpływa na wszystkie węzły i walidatory Ethereum? {#does-the-glamsterdam-upgrade-affect-all-ethereum-nodes-and-validators}

Tak, aktualizacja Glamsterdam wymaga aktualizacji zarówno [klientów warstwy wykonawczej, jak i klientów konsensusu](/developers/docs/nodes-and-clients/). Ponieważ ta aktualizacja wprowadza wbudowaną w protokół separację proponującego i budującego (ePBS), operatorzy węzłów będą musieli upewnić się, że ich klienci są zaktualizowani, aby obsługiwać nowe sposoby budowania, walidacji i poświadczania bloków przez sieć.

Wszyscy główni klienci Ethereum wydadzą wersje obsługujące twarde rozwidlenie oznaczone jako wysoki priorytet. Możesz śledzić, kiedy te wydania będą dostępne w repozytoriach GitHub klientów, na ich [kanałach Discord](https://ethstaker.org/support), na [Discordzie EthStaker](https://dsc.gg/ethstaker) lub subskrybując blog Ethereum, aby otrzymywać aktualizacje protokołu.

Aby utrzymać synchronizację z siecią Ethereum po aktualizacji, operatorzy węzłów muszą upewnić się, że używają obsługiwanej wersji klienta. Należy pamiętać, że informacje o wydaniach klientów są wrażliwe na czas, a użytkownicy powinni odnosić się do najnowszych aktualizacji, aby uzyskać najbardziej aktualne szczegóły.

### Jako stakujący, co muszę zrobić w związku z aktualizacją Glamsterdam? {#as-a-staker-what-do-i-need-to-do-for-the-glamsterdam-upgrade}

Podobnie jak w przypadku każdej aktualizacji sieci, upewnij się, że zaktualizowałeś swoich klientów do najnowszych wersji oznaczonych jako obsługujące Glamsterdam. Śledź aktualizacje na liście mailingowej i [Ogłoszenia o protokole na blogu EF](https://blog.ethereum.org/category/protocol), aby być na bieżąco z wydaniami.

Aby zweryfikować swoją konfigurację przed aktywacją Glamsterdam w sieci głównej, możesz uruchomić walidator w sieciach testowych. Rozwidlenia sieci testowych są również ogłaszane na liście mailingowej i blogu.

### Jakie ulepszenia dla skalowania L1 będzie zawierać Glamsterdam? {#what-improvements-will-glamsterdam-include-for-l1-scaling}

Główną funkcją jest ePBS (EIP-7732), która oddziela ciężkie zadanie walidacji transakcji sieciowych od zadania osiągnięcia konsensusu. Rozszerza to okno propagacji danych z 2 sekund do około 9 sekund, odblokowując zdolność Ethereum do bezpiecznej obsługi znacznie wyższej przepustowości transakcji i pomieszczenia większej liczby blobów danych dla sieci warstwy 2 (L2).

### Czy Glamsterdam obniży opłaty w Ethereum (warstwa 1)? {#will-glamsterdam-lower-fees-on-ethereum-layer-1}

Nie bezpośrednio. W ramach [wewnętrznego gazu transakcyjnego opartego na zasobach (EIP-2780)](#reduce-intrinsic-transaction-gas-costs), standardowy transfer ETH między istniejącymi kontami nadal kosztuje 21 000 gazu. Działania, które tworzą nowy stan, takie jak wysłanie ETH na zupełnie nowy adres, stają się droższe, ponieważ teraz płacą za stałe dane, które dodają.

W dłuższej perspektywie Glamsterdam wprowadza listy dostępu na poziomie bloku (BALs). Umożliwia to przetwarzanie równoległe i przygotowuje L1 do bezpiecznej obsługi wyższych ogólnych limitów gazu w przyszłości, co prawdopodobnie obniży koszty gazu na transakcję w miarę wzrostu przepustowości.

### Czy po Glamsterdam nastąpią jakieś zmiany w moich istniejących inteligentnych kontraktach? {#will-my-smart-contracts-change}

Istniejące kontrakty będą nadal działać normalnie po Glamsterdam. Deweloperzy prawdopodobnie otrzymają kilka nowych narzędzi i powinni przejrzeć swoje zużycie gazu:

- Zwiększenie maksymalnego rozmiaru kontraktu (czyli EIP-7954) pozwala deweloperom na wdrażanie większych aplikacji, podnosząc limit maksymalnego rozmiaru kontraktu z około 24 KiB do 64 KiB.
- Deterministyczne wstępne wdrożenie fabryki (czyli EIP-7997) wprowadza uniwersalny, wbudowany kontrakt fabryki. Pozwala on deweloperom na wdrażanie ich aplikacji i portfeli inteligentnych kontraktów pod dokładnie tym samym adresem we wszystkich uczestniczących łańcuchach EVM.
- Jeśli Twoja aplikacja opiera się na złożonym śledzeniu w celu znalezienia transferów ETH, Transfery i spalanie ETH emitują log (czyli EIP-7708) pozwoli Ci przejść na korzystanie z logów w celu prostszego i bardziej niezawodnego rozliczania.
- Wzrost kosztu gazu za tworzenie stanu (czyli EIP-8037) i aktualizacja kosztu gazu za dostęp do stanu (czyli EIP-8038) wprowadzają nowe modele zrównoważonego rozwoju, które zmienią niektóre koszty wdrożenia kontraktu, ponieważ tworzenie nowych kont lub stałej pamięci masowej będzie miało nową ustandaryzowaną stałą opłatę opartą na rozmiarze tworzonych danych.

### Jak Glamsterdam wpłynie na pamięć masową węzła i wymagania sprzętowe? {#how-will-glamsterdam-affect-node-storage-and-hardware-requirements}

Wiele EIP rozważanych dla Glamsterdam rozwiązuje problem spadku wydajności związanego ze wzrostem stanu:

- Wzrost kosztu gazu za tworzenie stanu (czyli EIP-8037) wprowadza ramy stałych kosztów (CPSB), aby celować w tempo wzrostu bazy danych stanu na poziomie 120 GiB/rok, zapewniając, że standardowy sprzęt fizyczny może nadal wydajnie obsługiwać sieć.
- Częściowe listy pokwitowań bloku eth/70 (czyli EIP-7975) pozwalają węzłom na żądanie paginowanych pokwitowań bloku, co dzieli ciężkie pod względem danych listy pokwitowań bloku na mniejsze fragmenty, aby zapobiec awariom i problemom z synchronizacją w miarę skalowania Ethereum.
