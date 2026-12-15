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
<AlertTitle size="lg">Twoje ETH jest dziś bezpieczne. Większość posiadaczy nie musi jeszcze nic robić.</AlertTitle>
<AlertDescription>

Żaden publicznie zaprezentowany komputer kwantowy nie jest w stanie złamać kryptografii Ethereum. Potężniejsze maszyny mogą pewnego dnia złamać jej część, dlatego Ethereum przygotowuje się z dużym wyprzedzeniem.

Według stanu na grudzień 2026 r., [celem na mapie drogowej Ethereum po epoce kwantowej](https://pq.ethereum.org/plan/) jest pierwsza połowa 2027 r. dla transakcji odpornych na komputery kwantowe w Sieci głównej. Jest to cel, a nie sztywna data. Portfele, aplikacje i użytkownicy przejdą na nowe metody po tym terminie.

</AlertDescription>
</AlertContent>
</Alert>

## Dlaczego odporność na komputery kwantowe ma znaczenie? {#why-quantum-resistance-matters}

Ethereum wykorzystuje kryptografię, aby udowodnić, kto jest właścicielem czego. Kiedy wysyłasz transakcję, Twój portfel podpisuje ją tajnym kluczem. Każdy może sprawdzić podpis, ale tylko właściciel klucza może go utworzyć. [Walidatorzy](/glossary/#validator), czyli komputery zabezpieczające Ethereum, w ten sam sposób podpisują swoje głosy na nowe bloki.

Wystarczająco potężny komputer kwantowy mógłby wyliczyć tajny klucz z publicznych informacji i sfałszować te podpisy. Dzisiejsze komputery kwantowe są na to zdecydowanie zbyt małe i popełniają zbyt wiele błędów. Nikt nie wie, kiedy powstanie odpowiednia maszyna, ale [szacunki badawcze dotyczące maszyny potrzebnej do złamania dzisiejszych podpisów](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) są coraz mniejsze.

Wczesna aktualizacja jest jak wymiana zamków, zanim ktokolwiek będzie miał pasujący klucz. Daje to Ethereum czas na staranne zaprojektowanie, przetestowanie i wdrożenie nowych metod bezpieczeństwa, zamiast pośpiesznego wprowadzania zmian pod presją.

## Jak przygotowuje się Ethereum? {#the-plan}

Ethereum planuje zastąpić zagrożone części metodami opartymi na funkcjach hash. Jest to rodzaj kryptografii, z którego Ethereum już korzysta, a o którym nie wiadomo, by komputery kwantowe mogły go złamać. Prace obejmują trzy obszary.

### Ochrona kont {#protecting-accounts}

Planowana aktualizacja pozwoli portfelom na dodawanie nowych typów podpisów, w tym tych odpornych na komputery kwantowe. Celem jest zachowanie istniejącego konta i zmiana sposobu jego zabezpieczenia, zamiast przenoszenia każdego tokena na nowy adres. Niektóre aplikacje, takie jak protokoły DeFi i mosty, mogą również wymagać własnych aktualizacji bezpieczeństwa.

### Ochrona sieci {#protecting-the-network}

Walidatorzy przejdą na podpisy odporne na komputery kwantowe. Są one znacznie większe niż dzisiejsze, a walidatorzy nieustannie podpisują głosy. Aby utrzymać płynne działanie sieci, badacze opracowują sposób na połączenie wielu podpisów w jeden mały dowód, który każdy może sprawdzić.

### Ochrona sieci skalujących {#protecting-scaling-networks}

Sieci [warstwy 2](/layer-2/) publikują dane w Ethereum, aby każdy mógł je sprawdzić. Metoda, której Ethereum używa do weryfikacji tych danych, mogłaby zostać złamana przez komputer kwantowy, więc zostanie zastąpiona. Każda sieć warstwy 2 będzie również musiała zaktualizować własne systemy, takie jak mosty i klucze administratora.

## Kiedy nastąpią zmiany? {#timeline}

Zmiany będą wprowadzane krok po kroku, poprzez kilka aktualizacji sieci. Planowane aktualizacje mogą jeszcze ulec zmianie przed ich wdrożeniem.

Według stanu na grudzień 2026 r., [mapa drogowa Ethereum po epoce kwantowej](https://pq.ethereum.org/plan/) określa następujące kroki:

- **Teraz**: Badacze i kilka niezależnych zespołów budują i testują nowe metody w sieciach testowych.
- **Pierwszy kwartał 2027 r. (planowany)**: Pierwszy krok, pozwalający portfelom na przyjęcie nowych typów podpisów, jest zaplanowany w ramach [aktualizacji sieci Hegotá](/roadmap/hegota/).
- **Pierwsza połowa 2027 r. (cel)**: Transakcje odporne na komputery kwantowe w Sieci głównej, z gotową do wdrożenia aktualizacją dla walidatorów.
- **Po tym terminie**: Portfele, aplikacje i użytkownicy przechodzą na nowe metody. Zajmie to trochę czasu i nie ma ustalonej daty.

Żadna z tych aktualizacji nie ma jeszcze potwierdzonej daty. Sprawdź mapę drogową, aby uzyskać najnowsze informacje.

## Co muszą zrobić użytkownicy? {#what-users-need-to-do}

**Większość posiadaczy nie musi dziś nic robić.** Korzystaj ze swojego portfela jak zwykle. Oczekuje się, że gdy nowe metody będą gotowe, dostawcy portfeli wyjaśnią, jak się na nie przełączyć.

Jeśli posiadasz znaczną ilość ETH lub przechowujesz klucze dla innych, przed zmianą konfiguracji zapoznaj się z najnowszymi wskazówkami poniżej. Bądź ostrożny ze wszystkim, co jest sprzedawane jako coś, co już teraz czyni Twoje konto bezpiecznym przed komputerami kwantowymi.

**Nigdy nie udostępniaj swojej frazy odzyskiwania** nikomu, kto twierdzi, że może zabezpieczyć Twój portfel przed komputerami kwantowymi. To oszustwo. Ignoruj każdego, kto prosi Cię o „migrację” lub „rejestrację” kluczy do portfela, albo o wysłanie ETH gdzieś w celu jego aktualizacji.

<Card size="lg" title="Śledź prace Ethereum po epoce kwantowej" description="pq.ethereum.org śledzi plan, postępy i badania, oferując przewodniki dla posiadaczy, deweloperów, stakerów i zespołów infrastrukturalnych." ctaLabel="Zobacz, co to oznacza dla Ciebie" href="https://pq.ethereum.org/for-you/" />

## Powszechne błędne przekonania {#misconceptions}

- **„Komputery kwantowe mogą już kraść krypto”.** Żaden publicznie zaprezentowany komputer kwantowy nie jest w stanie złamać podpisów chroniących konta Ethereum.
- **„Komputery kwantowe złamią całe Ethereum”.** Tylko część jego kryptografii jest zagrożona. Nie wiadomo, by funkcje hash, z których korzystają nowe metody Ethereum, mogły zostać złamane przez komputery kwantowe.
- **„Ethereum będzie w pełni odporne na komputery kwantowe w pierwszej połowie 2027 r.”.** Jest to obecny cel dla aktualizacji sieci, a nie sztywna data. Portfele, aplikacje i użytkownicy przełączą się po tym terminie.
- **„Muszę kupić portfel lub token bezpieczny przed komputerami kwantowymi”.** Nie musisz niczego kupować. Uważaj na każdego, kto to sprzedaje.
- **„Będę musiał przenieść wszystkie moje tokeny na nowy adres”.** Plan zakłada, że zachowasz swoje konto i zmienisz sposób jego zabezpieczenia.

## Często zadawane pytania {#faq}

<ExpandableCard title="Co stanie się z nieaktywnymi portfelami?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

To wciąż otwarte pytanie. Niektóre konta nie były używane od lat. Ich właściciele mogą nie wiedzieć, że muszą się przełączyć, lub mogli stracić do nich dostęp. Społeczność Ethereum nie uzgodniła jeszcze, jak sobie z nimi poradzić. Jeśli masz nieaktywne konto, które nadal kontrolujesz, będziesz mógł je przełączyć, gdy tylko nowe metody będą dostępne.

</ExpandableCard>

<ExpandableCard title="Czy niektóre konta są bardziej narażone niż inne?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

Tak, nieznacznie. Kiedy konto wysyła swoją pierwszą transakcję, jego klucz publiczny staje się widoczny onchain. Przyszły komputer kwantowy potrzebowałby tego klucza publicznego, aby zaatakować konto. Konta, które tylko otrzymywały środki i nigdy nie miały opublikowanego podpisu onchain (takiego jak pozwolenie na token), pokazują tylko swój adres, co daje pewną dodatkową ochronę. Ta ochrona kończy się w momencie, gdy konto po raz pierwszy wysyła transakcję. Wszystkie konta powinny jednak przejść na nowe metody, gdy tylko będą one dostępne.

</ExpandableCard>

<ExpandableCard title="Skąd będę wiedzieć, kiedy się przełączyć?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

Oczekuje się, że dostawca Twojego portfela poinformuje Cię, gdy nowe metody będą dostępne. Możesz również [śledzić postępy i najnowsze wskazówki na stronie pq.ethereum.org](https://pq.ethereum.org/for-you/). Uważaj na nieoczekiwane wiadomości, które nakłaniają Cię do szybkiego działania.

</ExpandableCard>

<ExpandableCard title="Czy EIP-7702 sprawia, że moje konto jest bezpieczne przed komputerami kwantowymi?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

Nie samo w sobie. Delegowanie EIP-7702 dodaje kod inteligentnego kontraktu do Twojego konta, ale Twój oryginalny klucz nadal je kontroluje. Konto bezpieczne przed komputerami kwantowymi potrzebuje nowego typu podpisu i sposobu na wycofanie starego klucza.

</ExpandableCard>

<ExpandableCard title="Co ze środkami w aplikacjach DeFi, mostach lub sieciach warstwy 2?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

Przełączenie konta chroni to, co to konto kontroluje. Aplikacje, mosty i sieci warstwy 2 mają własne zabezpieczenia i będą je aktualizować oddzielnie. Śledź ogłoszenia każdego projektu, aby poznać jego plany.

</ExpandableCard>

## Dalsza lektura {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_: plany, postępy i badania nad pracami Ethereum po epoce kwantowej
- [Narzędzie do śledzenia przejścia PQAI](https://forkcast.org/pqai/) - _Forkcast_: status na żywo każdej planowanej aktualizacji i propozycji
- [PQAI #0: Przygotowanie Ethereum na świat po epoce kwantowej i po epoce sztucznej inteligencji](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_: dlaczego te prace odbywają się właśnie teraz
- [Przygotowanie Ethereum na zaawansowaną sztuczną inteligencję](/roadmap/security/ai-resilience/): jak Ethereum wzmacnia swoje oprogramowanie i kryptografię przed postępami w dziedzinie sztucznej inteligencji
- [Ochrona kryptowalut poprzez odpowiedzialne ujawnianie luk kwantowych](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_: szacunki dotyczące komputera kwantowego potrzebnego do złamania dzisiejszych podpisów
