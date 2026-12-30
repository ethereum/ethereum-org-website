---
title: Przygotowanie Ethereum na komputery kwantowe
description: "Co komputery kwantowe mogą oznaczać dla Ethereum, jak Ethereum przygotowuje się na bezpieczeństwo postkwantowe, kiedy nastąpią zmiany i czy musisz coś zrobić."
lang: pl
image: /images/roadmap/roadmap-future.png
alt: "Ethereum roadmap"
template: roadmap
---

<Alert variant="update">
<AlertContent>
<AlertTitle size="lg">Większość posiadaczy ETH nie musi dziś przenosić swoich ETH z powodu komputerów kwantowych</AlertTitle>
<AlertDescription>

Żaden publicznie zaprezentowany komputer kwantowy nie jest w stanie złamać kryptografii Ethereum. Potężniejsze maszyny mogą pewnego dnia złamać jej część, dlatego Ethereum przygotowuje się z dużym wyprzedzeniem.

Planuje się, że walidatorzy przejdą jako pierwsi, a konta będą mogły dołączyć później. [Zobacz planowaną kolejność i daty](#timeline). Żadna z tych aktualizacji nie jest ostatecznym terminem dla użytkowników portfeli.

Dotyczy to tylko komputerów kwantowych. Oszustwa i skradzione frazy odzyskiwania stanowią dziś ryzyko, więc [nadal chroń swój portfel](/security/ethereum/).

</AlertDescription>
</AlertContent>
</Alert>

## Dlaczego odporność na komputery kwantowe ma znaczenie? {#why-quantum-resistance-matters}

Ethereum wykorzystuje kryptografię, aby udowodnić, kto jest właścicielem czego. Kiedy wysyłasz transakcję, Twój portfel podpisuje ją tajnym kluczem. Każdy może sprawdzić podpis, ale tylko właściciel klucza może go utworzyć. [Walidatorzy](/glossary/#validator), czyli komputery zabezpieczające Ethereum, w ten sam sposób podpisują swoje głosy na nowe bloki.

Wystarczająco potężny komputer kwantowy mógłby wyliczyć tajny klucz z publicznych informacji i sfałszować te podpisy. Dzisiejsze komputery kwantowe są na to zdecydowanie zbyt małe i popełniają zbyt wiele błędów. Nikt nie wie, kiedy powstanie odpowiednia maszyna, ale [szacunki badawcze dotyczące maszyny potrzebnej do złamania dzisiejszych podpisów](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) są coraz mniejsze.

Wczesna aktualizacja jest jak wymiana zamków, zanim ktokolwiek będzie miał pasujący klucz. Daje to Ethereum czas na staranne zaprojektowanie, przetestowanie i wdrożenie nowych metod bezpieczeństwa, zamiast pośpiesznego wprowadzania zmian pod presją.

## Jak przygotowuje się Ethereum? {#the-plan}

Ethereum planuje zastąpić zagrożone części metodami opartymi na funkcjach hash. Jest to rodzaj kryptografii, którego Ethereum już używa i oczekuje się, że pozostanie bezpieczny przed komputerami kwantowymi, jeśli zostanie użyty z wystarczająco dużymi parametrami. Prace obejmują trzy obszary.

### Ochrona kont {#protecting-accounts}

Planowana aktualizacja pozwoli portfelom na dodawanie nowych typów podpisów, w tym tych odpornych na ataki kwantowe. Jednym z celów jest umożliwienie ludziom zachowania istniejącego konta i zmiany sposobu jego zabezpieczenia, zamiast przenoszenia każdego tokena na nowy adres. Obsługa będzie się różnić w zależności od portfela i typu konta. Dodanie nowego typu podpisu to jednak za mało: oryginalny klucz konta również musi zostać wycofany, aby nie mógł ominąć nowego. Zmiany [zaplanowane w aktualizacji Bogota](/roadmap/hegota/#other-scheduled-changes) mają to umożliwić. Niektóre aplikacje, takie jak protokoły DeFi i mosty, mogą również wymagać własnych aktualizacji bezpieczeństwa.

### Ochrona sieci {#protecting-the-network}

Walidatorzy przejdą na podpisy odporne na komputery kwantowe. Są one znacznie większe niż dzisiejsze, a walidatorzy nieustannie podpisują głosy. Aby utrzymać płynne działanie sieci, badacze opracowują sposób na połączenie wielu podpisów w jeden mały dowód, który każdy może sprawdzić. Zanim to będzie gotowe, plan zakłada, że [jednocześnie będzie głosować mniej walidatorów](#timeline).

### Ochrona sieci skalujących {#protecting-scaling-networks}

Sieci [warstwy 2](/layer-2/) publikują dane w Ethereum, aby każdy mógł je sprawdzić. Metoda, której Ethereum używa do weryfikacji tych danych, [zobowiązania KZG](/roadmap/danksharding/#what-is-kzg), mogłaby zostać złamana przez komputer kwantowy, więc planuje się jej zastąpienie. Każda sieć warstwy 2 będzie również musiała zaktualizować własne systemy, takie jak mosty i klucze administratora.

## Kiedy nastąpią zmiany? {#timeline}

Zmiany będą wprowadzane krok po kroku, poprzez kilka aktualizacji sieci. Planowane aktualizacje mogą jeszcze ulec zmianie przed ich wdrożeniem.

Zaplanowano dwie daty:

- **7 stycznia 2027 r.**: Tymczasowe wstrzymanie cięć (slashings) poświadczających ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)) wchodzi w życie w Sieci głównej o 06:27:35 UTC. Jest to środek ostrożności, który zapobiega wykorzystaniu sfałszowanych podpisów walidatorów do karania wielu walidatorów naraz. Operatorzy węzłów i walidatorzy muszą do tego czasu [zaktualizować swoich klientów](/staking/#validator-notice).
- **26 stycznia 2027 r.**: Aktualizacja [Glamsterdam](/roadmap/glamsterdam/) jest zaplanowana dla Sieci głównej.

Aktualizacje po Glamsterdam nie mają potwierdzonych dat. Forkcast przewiduje pierwszy kwartał 2027 r. dla Heze i Izar, ale jest to szacunek roboczy, a nie decyzja. Według stanu z [rozmowy głównych deweloperów z 29 grudnia 2026 r.](https://forkcast.org/calls/acde/252/), planowana kolejność to:

- **Heze, z towarzyszącą aktualizacją warstwy wykonawczej (data otwarta)**: Walidatorzy i budowniczowie bloków mogą rejestrować klucze odporne na ataki kwantowe, znane jako klucze leanXMSS ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)). Przygotowuje to do przełączenia, ale nie zmienia sposobu, w jaki ktokolwiek podpisuje. Towarzyszące rozwidlenie nie ma jeszcze nazwy.
- **Izar (data otwarta)**: Walidatorzy przechodzą na podpisy odporne na ataki kwantowe. Główni deweloperzy 22 grudnia 2026 r. [włączyli PQ Orbit do planu aktualizacji Izar](https://forkcast.org/calls/acdc/194/). PQ Orbit ([EIP-8558](https://eips.ethereum.org/EIPS/eip-8558)) to projekt tymczasowy i nadal jest to wersja robocza. Zgodnie z tą wersją roboczą:
  - Walidatorzy podpisują za pomocą opartych na hashach podpisów leanXMSS, które nie są łączone w jeden dowód. Aby utrzymać bloki w rozsądnych rozmiarach, w każdej [epoce](/glossary/#epoch) głosują tylko najwięksi walidatorzy i rotacyjna próba pozostałych.
  - Dzisiejsze klucze walidatorów (BLS) zostają wyłączone. Aby pozostać aktywnym, walidator potrzebuje sfinalizowanej rejestracji klucza lub ważnej konsolidacji z innym walidatorem. Pozostali są wyłączani. Termin rejestracji i zasady późnej rejestracji są nadal otwarte.
  - Komitet synchronizacyjny, na którym dziś polegają lekkie klienty, zostaje usunięty. Jego zastępstwo nie zostało jeszcze ustalone.
- **Bogota (cel roboczy: późny pierwszy kwartał lub wczesny drugi kwartał 2027 r.)**: Transakcje ramowe (frame transactions) ([EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)) pozwalają kontom na dobrowolne korzystanie z podpisów odpornych na ataki kwantowe. Konta nie są przenoszone automatycznie, a portfele muszą najpierw dodać obsługę. Główni deweloperzy utrzymali ten cel podczas rozmowy 29 grudnia, ale nie jest to potwierdzona data.

Niektóre prace nie są jeszcze przypisane do żadnej aktualizacji:

- **Łączenie podpisów**: Gdy leanVM, oprogramowanie łączące wiele podpisów w jeden dowód, będzie gotowe, celem jest, aby wszyscy walidatorzy ponownie głosowali w każdej epoce. Zespół, który je buduje, szacuje, że leanVM będzie gotowe do końca lipca 2027 r., po weryfikacji formalnej i audytach. Nie jest to data aktualizacji.
- **Dane i podpisy użytkowników**: Badacze planują również zastąpić zobowiązania KZG opartymi na hashach zobowiązaniami danych oraz połączyć podpisy użytkowników. Mogą one pojawić się w różnych aktualizacjach.

**Co oznacza „pierwsza połowa 2027 r.”?** Jest to [cel wyznaczony przez Ethlabs](https://pq.ethereum.org/plan/) dla postkwantowego przejścia Ethereum. Nie jest to gwarancja, że każda część sieci będzie do tego czasu odporna na ataki kwantowe, i nie jest to ostateczny termin dla użytkowników portfeli. Portfele i aplikacje będą stopniowo przyjmować nowe metody, w zależności od tego, kiedy każdy z nich doda obsługę.

## Co muszą zrobić użytkownicy? {#what-users-need-to-do}

**Większość posiadaczy nie musi dziś nic robić.** Korzystaj ze swojego portfela jak zwykle. Planowane są nowe sposoby zabezpieczania konta, ale obsługa będzie się różnić w zależności od portfela. Śledź oficjalne ogłoszenia swojego portfela, aby dowiedzieć się, co i kiedy będzie obsługiwał.

Jeśli posiadasz znaczną ilość ETH lub przechowujesz klucze dla innych, przed zmianą konfiguracji zapoznaj się z najnowszymi wskazówkami poniżej. Bądź ostrożny ze wszystkim, co jest sprzedawane jako coś, co już teraz czyni Twoje konto bezpiecznym przed komputerami kwantowymi.

**Nigdy nie udostępniaj swojej frazy odzyskiwania** nikomu, kto twierdzi, że może zabezpieczyć Twój portfel przed komputerami kwantowymi. To oszustwo. Ignoruj każdego, kto prosi Cię o „migrację” lub „rejestrację” kluczy do portfela, albo o wysłanie ETH gdzieś w celu jego aktualizacji.

<Card size="lg" title="Śledź prace Ethereum po epoce kwantowej" description="pq.ethereum.org śledzi plan, postępy i badania, oferując przewodniki dla posiadaczy, deweloperów, stakerów i zespołów infrastrukturalnych." ctaLabel="Zobacz, co to oznacza dla Ciebie" href="https://pq.ethereum.org/for-you/" />

### Jeśli prowadzisz walidatora {#validators}

Przed 7 stycznia i 26 stycznia 2027 r. należy zainstalować aktualizacje klientów: [sprawdź powiadomienie dla walidatorów](/staking/#validator-notice).

Rejestracja kluczy postkwantowych nie jest jeszcze aktywna, więc dziś nie ma nic do zarejestrowania. Zgodnie z obecną wersją roboczą Izar, walidator potrzebowałby zarejestrowanego klucza lub ważnej konsolidacji, aby pozostać aktywnym. [Zobacz, kto rejestruje klucz i co jest nadal otwarte](/roadmap/hegota/#registration).

### Jeśli budujesz na Ethereum {#developers}

- **Przeprowadź audyt każdego miejsca, w którym Twoje kontrakty weryfikują podpisy**, w tym `ecrecover`, pozwoleń (permits) i niestandardowych weryfikatorów. [EIP-8151](https://eips.ethereum.org/EIPS/eip-8151), zaplanowany dla Bogoty, zmienia sposób, w jaki `ecrecover` traktuje zmigrowane konta i ile to kosztuje, więc nie przekazuj stałej wartości 3000 gazu. Nie obejmuje to niestandardowych weryfikatorów podpisów, które musisz przejrzeć osobno.
- **Przetestuj pozwolenia na tokeny (EIP-2612) i autoryzacje transferów (EIP-3009)** na zmigrowanych kontach.
- **Jeśli Twoje kontrakty używają `SELFDESTRUCT`**, sprawdź [zasadę zaplanowaną dla Bogoty](/roadmap/hegota/#selfdestruct). Zgodnie z wersją roboczą EIP-8141, konto, które wysyła transakcję ramową i niszczy samo siebie, zachowałoby swoje nonce, kod i pamięć, podczas gdy jego saldo nadal jest transferowane. Inne zastosowania nadal działałyby tak jak dzisiaj.

[Pełne wskazówki dla deweloperów i zespołów infrastrukturalnych](https://pq.ethereum.org/for-you/)

## Powszechne błędne przekonania {#misconceptions}

- **„Komputery kwantowe mogą już kraść krypto”.** Żaden publicznie zaprezentowany komputer kwantowy nie jest w stanie złamać podpisów chroniących konta Ethereum.
- **„Komputery kwantowe złamią całe Ethereum”.** Tylko część jego kryptografii jest zagrożona. Nie wiadomo, by funkcje hash, z których korzystają nowe metody Ethereum, mogły zostać złamane przez komputery kwantowe.
- **„Każdy musi zmienić portfel do pierwszej połowy 2027 r.”** Nie. Jest to [cel Ethlabs dla przejścia sieci](https://pq.ethereum.org/plan/), a nie ostateczny termin na zmianę dla portfeli, aplikacji czy użytkowników. [Większość posiadaczy nie musi dziś nic robić](https://pq.ethereum.org/for-you/).
- **„Muszę kupić portfel lub token bezpieczny przed komputerami kwantowymi”.** Nie musisz niczego kupować. Uważaj na każdego, kto to sprzedaje.
- **„Będę musiał przenieść wszystkie moje tokeny na nowy adres”.** Niekoniecznie. Transakcje ramowe mają na celu umożliwienie istniejącym kontom zmiany sposobu ich zabezpieczenia. Niektóre opcje, takie jak pewne inteligentne konta, używają nowego adresu, więc sprawdź, co obsługuje Twój portfel.

## Często zadawane pytania {#faq}

<ExpandableCard title="Co stanie się z nieaktywnymi portfelami?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

To wciąż otwarte pytanie. Niektóre konta nie były używane od lat. Ich właściciele mogą nie wiedzieć, że muszą się przełączyć, lub mogli stracić do nich dostęp. Społeczność Ethereum nie uzgodniła jeszcze, jak sobie z nimi poradzić. Jeśli nadal kontrolujesz nieaktywne konto, możesz być w stanie je przełączyć, gdy tylko nowe metody będą dostępne, a Twój portfel będzie je obsługiwał.

</ExpandableCard>

<ExpandableCard title="Czy niektóre konta są bardziej narażone niż inne?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

Tak. Przyszły komputer kwantowy potrzebowałby klucza publicznego konta, aby je zaatakować, a nie każde konto go ujawniło.

Otrzymywanie ETH nie ujawnia klucza publicznego zwykłego konta Ethereum. Widoczny jest tylko jego adres. Wysłanie transakcji ujawnia klucz publiczny onchain. Niektóre podpisy pozałańcuchowe, takie jak logowanie do aplikacji lub zatwierdzanie pozwolenia na token, mogą również ujawnić go każdemu, kto widzi podpis, nawet jeśli konto nigdy nie wysłało transakcji.

Tylko konta, których klucze publiczne nigdy nie zostały ujawnione, mają tę dodatkową ochronę. Nie jest to trwałe rozwiązanie, ponieważ użycie konta ujawnia klucz.

</ExpandableCard>

<ExpandableCard title="Skąd będę wiedzieć, kiedy się przełączyć?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

Śledź oficjalne ogłoszenia swojego portfela. Obsługa będzie się różnić i nie każdy portfel doda ją w tym samym czasie. Możesz również [śledzić postępy i najnowsze wskazówki na stronie pq.ethereum.org](https://pq.ethereum.org/for-you/). Uważaj na nieoczekiwane wiadomości, które nakłaniają Cię do szybkiego działania.

</ExpandableCard>

<ExpandableCard title="Czy EIP-7702 sprawia, że moje konto jest bezpieczne przed komputerami kwantowymi?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

Nie samo w sobie. Delegowanie EIP-7702 dodaje kod inteligentnego kontraktu do Twojego konta, ale Twój oryginalny klucz nadal je kontroluje. Konto bezpieczne przed komputerami kwantowymi potrzebuje nowego typu podpisu i sposobu na wycofanie starego klucza.

</ExpandableCard>

<ExpandableCard title="Co ze środkami w aplikacjach DeFi, mostach lub sieciach warstwy 2?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

Przełączenie konta chroni to, co to konto kontroluje. Aplikacje, mosty i sieci warstwy 2 mają własne zabezpieczenia i będą je aktualizować oddzielnie. Śledź ogłoszenia każdego projektu, aby poznać jego plany.

</ExpandableCard>

## Dalsza lektura {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_: plany, postępy i badania nad pracami Ethereum po epoce kwantowej
- [Narzędzie do śledzenia przejścia PQAI](https://forkcast.org/pqai/) - _Forkcast_: status aktualizacji i propozycji
- [PQAI #0: Przygotowanie Ethereum na świat po epoce kwantowej i po epoce sztucznej inteligencji](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_: dlaczego te prace odbywają się właśnie teraz
- [Przygotowanie Ethereum na zaawansowaną sztuczną inteligencję](/roadmap/security/ai-resilience/): jak Ethereum wzmacnia swoje oprogramowanie i kryptografię przed postępami w dziedzinie sztucznej inteligencji
- [Ochrona kryptowalut poprzez odpowiedzialne ujawnianie luk kwantowych](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_: szacunki dotyczące komputera kwantowego potrzebnego do złamania dzisiejszych podpisów
