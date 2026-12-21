---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá to aktualizacja Ethereum planowana po Glamsterdam. Poznaj zmiany planowane dla portfeli, walidatorów i sieci oraz śledź postępy aktualizacji."
lang: pl
template: upgrade
---

Hegotá to aktualizacja sieci [Ethereum](/), która ma nastąpić po [Glamsterdam](/roadmap/glamsterdam/). Jej nazwa łączy „Bogotá” (aktualizacja warstwy wykonawczej, nazwana na cześć poprzedniej lokalizacji Devcon) i „Heze” (aktualizacja warstwy konsensusu, nazwana na cześć gwiazdy).

Hegotá skupia się na umożliwieniu kontom przejścia na uwierzytelnianie odporne na ataki kwantowe oraz przygotowaniu walidatorów na późniejszą zmianę ich podpisów. Transakcje ramowe to główna funkcja zaplanowana w tej aktualizacji. Pierwsza wspólna sieć deweloperska warstwy wykonawczej i warstwy konsensusu (hegota-devnet-0) [została uruchomiona 14 grudnia 2026 r.](https://forkcast.org/calls/acdt/107/). Testy trwają, a niektóre części specyfikacji i zakresu są nadal ustalane.

Hegotá nie ma potwierdzonej daty aktywacji w sieci głównej. W swojej [aktualizacji z 8 grudnia 2026 r.](https://blog.ethereum.org/2026/12/08/pqai-2), Fundacja Ethereum opowiedziała się za wydaniem w pierwszym kwartale 2027 r., aby wprowadzić zabezpieczenia postkwantowe do warstwy wykonawczej. [Mapa drogowa](/roadmap/) wyświetla obecne szacunki robocze z [Forkcast](https://forkcast.org/upgrade/hegota/), które mogą różnić się od tego celu. Przejście na postkwantowe podpisy konsensusu jest projektowane oddzielnie.

## Transakcje ramowe {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Transakcje ramowe (EIP-8141) wprowadzają typ transakcji, który oddziela etapy sprawdzania autoryzacji, zatwierdzania płatności za gaz i wykonywania żądanych działań.

Większość kont Ethereum opiera się obecnie na podpisie z pojedynczego klucza prywatnego w celu przesyłania transakcji. [Abstrakcja konta](/roadmap/account-abstraction/) już teraz pozwala użytkownikom na przyjęcie bardziej elastycznych reguł portfela za pomocą inteligentnych kontraktów i innych narzędzi. Transakcje ramowe opierają się na tej pracy, pozwalając kontom na zdefiniowanie, w jaki sposób transakcje są zatwierdzane i jak opłaty są uiszczane w ramach protokołu.

Daje to deweloperom portfeli większą elastyczność w obsłudze funkcji takich jak rotacja kluczy, wielokrotne zatwierdzenia, wsadowanie działań i płacenie opłat transakcyjnych w imieniu użytkowników. Zapewnia to również ścieżkę dla kont do przyjęcia schematów podpisów zaprojektowanych tak, aby były odporne na ataki kwantowe.

Istniejące portfele i transakcje nie stają się automatycznie odporne na ataki kwantowe, gdy Hegotá zostanie aktywowana. Portfele będą musiały obsługiwać nowy typ transakcji i mechanizmy migracji, a aplikacje opierające się na oryginalnym podpisie konta mogą wymagać zmian. Aby dowiedzieć się więcej o szerszym przejściu sieci, zobacz [plan postkwantowy Ethereum](https://pq.ethereum.org/plan/).

## Inne zaplanowane zmiany {#other-scheduled-changes}

- **Rejestracja klucza postkwantowego (EIP-8483)**: Pozwala [walidatorom](/glossary/#validator) z danymi uwierzytelniającymi wypłaty w warstwie wykonawczej oraz budowniczym bloków na rejestrację materiału do uwierzytelniania postkwantowego przed przyszłą aktualizacją konsensusu. Rejestracja klucza nie zmienia sposobu, w jaki walidatorzy lub budowniczowie obecnie podpisują.
- **Brak nowych walidatorów 0x00 (EIP-8365)**: Zatrzymuje tworzenie nowych walidatorów z oryginalnymi `0x00` [danymi uwierzytelniającymi wypłaty](/staking/withdrawals/). Zgodnie z obecną specyfikacją, ETH zdeponowane w celu utworzenia takiego walidatora nie byłoby możliwe do odzyskania. Istniejący walidatorzy `0x00` mogą nadal walidować, otrzymywać doładowania i aktualizować swoje dane uwierzytelniające.
- **Oczyszczanie Beacon Chain (EIP-8015)**: Usuwa stare pola depozytów i `eth1data` z Beacon Chain, które nie są już potrzebne, odkąd depozyty zostały przeniesione do protokołu w [Pectra](/roadmap/pectra/).
- **Wycofanie oryginalnego klucza konta ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Pozwala kontu, które używa delegowanego kodu portfela, na trwałe wyłączenie możliwości wysyłania transakcji przez jego oryginalny klucz, przy jednoczesnym zachowaniu możliwości aktualizacji tego delegowania.
- **Ograniczenie odzyskiwania starych podpisów ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Zmienia sposób, w jaki funkcja odzyskiwania podpisów protokołu (`ecrecover`) traktuje zmigrowane konta, dzięki czemu ich stare klucze nie mogą nadal autoryzować działań w aplikacjach, chyba że kod konta akceptuje podpis. Niektóre aplikacje zależne od tej funkcji mogą wymagać zmian.
- **Rezerwacja instrukcji EVM ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Rezerwuje kod instrukcji dla rozszerzeń używanych przez sieci EVM poza siecią główną Ethereum. Nie dodaje to żadnego nowego zachowania do sieci głównej.

[Jak podpisy walidatorów chronią sieć](/roadmap/security/quantum-resistance/#protecting-the-network)

## Co jeszcze zawiera Hegotá {#scope}

Podczas [spotkania All Core Devs Execution 17 grudnia 2026 r.](https://forkcast.org/calls/acde/251/), główni deweloperzy zaplanowali EIP-7851, EIP-8151 i EIP-8163 oraz odrzucili większość innych kandydatów, w tym propozycję progu wymiatania walidatora (EIP-8148) i dwie zmiany EVM z przeglądu bezpieczeństwa Glamsterdam (EIP-8455 i EIP-8456). Dodatkowe weryfikatory podpisów są nadal omawiane i nie są domyślnie uwzględniane.

Pierwsza sieć deweloperska Hegotá testuje transakcje ramowe, rejestrację klucza postkwantowego, oczyszczanie Beacon Chain, zmianę walidatora `0x00`, EIP-7851 i EIP-8151.

Śledź [Hegotá na Forkcast](https://forkcast.org/upgrade/hegota/), aby uzyskać najnowsze informacje o statusie włączenia i kamieniach milowych testów. Zaplanowane funkcje to obecny plan; mogą one jeszcze ulec zmianie podczas testów przed aktywacją.

## FOCIL {#focil}

Wymuszone przez wybór rozwidlenia listy włączeń (FOCIL, EIP-7805) były wcześniej proponowane jako główna funkcja warstwy konsensusu Hegotá w celu poprawy [odporności na cenzurę](/roadmap/security/#censorship-resistance). Główni deweloperzy [odrzucili FOCIL dla Hegotá 10 grudnia 2026 r.](https://forkcast.org/calls/acdc/193/) po tym, jak jego zwolennicy wycofali poparcie dla włączenia go do tej aktualizacji.

## Dalsza lektura {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota/) — status propozycji na żywo i kamienie milowe testów
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) — zakres techniczny aktualizacji
- [Specyfikacja techniczna EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) — transakcje ramowe
- [Specyfikacja techniczna EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) — rejestracja materiału postkwantowego
- [Postkwantowe przejście Ethereum](https://pq.ethereum.org/transition/) — prace zaplanowane w ramach przyszłych aktualizacji
- [Mapa drogowa Ethereum](/roadmap/)
