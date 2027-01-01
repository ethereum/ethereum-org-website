---
title: "Hegotá: od jednej aktualizacji do kilku"
metaTitle: "Hegotá: zrewidowany plan Heze, Izar i Bogoty"
description: "Hegotá była pierwotnym planem pojedynczej aktualizacji Ethereum łączącej Heze i Bogotę. Zobacz, dlaczego główni deweloperzy rozdzielili prace i co mają przynieść Heze, Izar i Bogota."
lang: pl
template: upgrade
---

Hegotá była pierwotnie planowana jako pojedyncza aktualizacja sieci [Ethereum](/), łącząca Heze i Bogotę. 29 grudnia 2026 r. główni deweloperzy [zgodzili się oddzielić rejestrację kluczy walidatorów od transakcji ramowych](https://forkcast.org/calls/acde/252/), aby walidatorzy mogli przejść jako pierwsi. Zrewidowany plan składa się z Heze i towarzyszącej jej aktualizacji warstwy wykonawczej, po których nastąpi Izar, a później Bogota.

Nazwa „Hegotá” łączyła „Heze” (aktualizacja warstwy konsensusu, nazwana na cześć gwiazdy) i „Bogota” (aktualizacja warstwy wykonawczej, nazwana na cześć poprzedniej lokalizacji Devcon). Obecnie opisuje ona pierwotny plan, a nie nadchodzącą aktywację w sieci. Wszystkie te aktualizacje nastąpią po [Glamsterdam](/roadmap/glamsterdam/), która jest zaplanowana dla sieci głównej na 26 stycznia 2027 r.

## Zrewidowany plan {#stages}

1. **Heze, z towarzyszącą aktualizacją warstwy wykonawczej**: pozwala walidatorom i budowniczym bloków [zarejestrować klucze postkwantowe](#heze). Towarzyszące rozwidlenie nie ma jeszcze nazwy. Nie ustalono daty dla sieci głównej: [Forkcast](https://forkcast.org/upgrade/heze/) przewiduje pierwszy kwartał 2027 r. jako szacunek roboczy, a nie decyzję.
2. **Izar**: [przenosi walidatorów na podpisy postkwantowe](/roadmap/security/quantum-resistance/#timeline) za pomocą tymczasowego projektu o nazwie PQ Orbit. Prawdopodobnie zmieni tylko warstwę konsensusu. Nie ustalono daty dla sieci głównej: [Forkcast](https://forkcast.org/upgrade/izar/) również przewiduje pierwszy kwartał 2027 r., po Heze, jako szacunek roboczy.
3. **Bogota**: wprowadza [transakcje ramowe](#frame-transactions) i powiązane zmiany kont do warstwy wykonawczej. Podczas spotkania 29 grudnia główni deweloperzy utrzymali roboczy cel na koniec pierwszego lub początek drugiego kwartału 2027 r. Nie jest to potwierdzona data. Oczekuje się pasującej aktualizacji warstwy konsensusu, ale jej nazwa i zawartość nie są jeszcze ustalone.

## Zmiany planowane dla Heze i jej towarzysza {#heze}

Rejestracja klucza postkwantowego (EIP-8483) wymaga zmian w obu warstwach i jest jedynym EIP zaplanowanym dla towarzyszącej aktualizacji warstwy wykonawczej. Pozostałe zmiany dotyczą warstwy konsensusu.

- **Rejestracja klucza postkwantowego ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483))**: Daje [walidatorom](/glossary/#validator) i budowniczym bloków sposób na rejestrację kluczy postkwantowych, zanim będą one potrzebne. To przygotowanie, a nie samo przejście: rejestracja klucza nie zmienia sposobu, w jaki ktokolwiek obecnie podpisuje.
- **Brak nowych walidatorów 0x00 ([EIP-8365](https://eips.ethereum.org/EIPS/eip-8365))**: Zatrzymuje tworzenie nowych walidatorów z depozytów z oryginalnymi `0x00` [danymi uwierzytelniającymi wypłaty](/developers/docs/consensus-mechanisms/pos/withdrawal-credentials/). Reguła ma zastosowanie podczas przetwarzania depozytu, więc obejmuje również depozyty wciąż oczekujące w momencie aktywacji aktualizacji. Zgodnie z obecną specyfikacją, ETH w odrzuconym depozycie nie jest możliwe do odzyskania. Istniejący walidatorzy `0x00` nie są dotknięci: mogą nadal walidować, otrzymywać doładowania i przejść na dane uwierzytelniające wypłaty w warstwie wykonawczej.
- **Oczyszczanie Beacon Chain ([EIP-8015](https://eips.ethereum.org/EIPS/eip-8015))**: Usuwa stare pola depozytów i `eth1data` z Beacon Chain, które nie są już potrzebne, odkąd depozyty zostały przeniesione do protokołu w [Pectra](/roadmap/pectra/).

### Kto rejestruje klucz {#registration}

Zaangażowane są dwie role, które mogą należeć do różnych osób:

- **Operator** uruchamia walidatora i przygotowuje nowy klucz postkwantowy.
- **Kontroler adresu wypłaty** autoryzuje rejestrację. Musi ona zostać wysłana z adresu podanego w danych uwierzytelniających wypłaty walidatora.

Walidatorzy z danymi uwierzytelniającymi wypłaty `0x01` lub `0x02` mogą się zarejestrować. Walidatorzy, którzy nadal mają dane uwierzytelniające `0x00`, muszą najpierw przejść na dane uwierzytelniające wypłaty w warstwie wykonawczej.

O tym, co stanie się z walidatorami, którzy się nie zarejestrują, decyduje Izar, a nie Heze. [Obecny projekt Izar (EIP-8558)](https://eips.ethereum.org/EIPS/eip-8558) utrzymałby walidatora jako aktywnego tylko wtedy, gdy ma sfinalizowaną rejestrację lub ważną konsolidację z innym walidatorem. Pozostali zostaliby wyłączeni. Wyłączony walidator z danymi uwierzytelniającymi `0x00` nie ma adresu wypłaty, więc jego środki pozostałyby zablokowane. Termin rejestracji i zasady późnej rejestracji są nadal otwarte.

Rejestracja nie jest jeszcze aktywna. [Sprawdź powiadomienie dla walidatorów](/staking/#validator-notice).

## Transakcje ramowe, planowane w aktualizacji Bogota {#frame-transactions}

<EipTag upgrade="bogota" id={8141} />

Transakcje ramowe (EIP-8141) wprowadzają typ transakcji, który oddziela etapy sprawdzania autoryzacji, zatwierdzania płatności za gaz i wykonywania żądanych działań.

Większość kont Ethereum opiera się obecnie na podpisie z pojedynczego klucza prywatnego w celu przesyłania transakcji. [Abstrakcja konta](/roadmap/account-abstraction/) już teraz pozwala użytkownikom na przyjęcie bardziej elastycznych reguł portfela za pomocą inteligentnych kontraktów i innych narzędzi. Transakcje ramowe opierają się na tej pracy, pozwalając kontom na zdefiniowanie, w jaki sposób transakcje są zatwierdzane i jak opłaty są uiszczane w ramach protokołu.

Daje to deweloperom portfeli większą elastyczność w obsłudze funkcji takich jak rotacja kluczy, wielokrotne zatwierdzenia, wsadowanie działań i płacenie opłat transakcyjnych w imieniu użytkowników. Zapewnia to również ścieżkę dla kont do przyjęcia schematów podpisów zaprojektowanych tak, aby były odporne na ataki kwantowe.

Istniejące portfele i transakcje nie stają się automatycznie odporne na ataki kwantowe, gdy Bogota zostanie aktywowana. Konta muszą wyrazić na to zgodę, portfele będą musiały obsługiwać nowy typ transakcji i mechanizmy migracji, a aplikacje opierające się na oryginalnym podpisie konta mogą wymagać zmian. Aby dowiedzieć się więcej o szerszym przejściu sieci, zobacz [plan postkwantowy Ethereum](https://pq.ethereum.org/plan/).

## Inne zmiany planowane w aktualizacji Bogota {#other-scheduled-changes}

Przyjęcie nowego typu podpisu i wycofanie starego klucza to osobne kroki. Oryginalny klucz konta może być używany w transakcjach i w kontraktach sprawdzających podpisy, a każda z tych ścieżek ma własną propozycję.

- **Wycofanie oryginalnego klucza konta ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Pozwala kontu, które używa delegowanego kodu portfela, na trwałe wyłączenie możliwości wysyłania transakcji przez jego oryginalny klucz, przy jednoczesnym zachowaniu możliwości aktualizacji tego delegowania.
- **Ograniczenie odzyskiwania starych podpisów ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Zmienia sposób, w jaki funkcja odzyskiwania podpisów protokołu (`ecrecover`) traktuje zmigrowane konta, dzięki czemu ich stare klucze nie mogą nadal autoryzować działań w aplikacjach, które na niej polegają. Kontrakty z własnym kodem weryfikacji podpisu nie są objęte tą zmianą i wymagają osobnej uwagi.
- **Rezerwacja instrukcji EVM ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Rezerwuje kod instrukcji dla rozszerzeń używanych przez sieci EVM poza siecią główną Ethereum. Nie dodaje to żadnego nowego zachowania do sieci głównej.

Kolejna propozycja, VOUCH ([EIP-8565](https://eips.ethereum.org/EIPS/eip-8565)), pozwoliłaby zmigrowanemu kontu zatwierdzić pojedyncze podpisy dla kontraktów, które akceptują tylko `ecrecover`. Jest ona testowana w sieci deweloperskiej, ale nie została potwierdzona dla aktualizacji.

### Co się stanie z SELFDESTRUCT {#selfdestruct}

Ta zmiana nie usuwa `SELFDESTRUCT`. Główni deweloperzy [porzucili plan jego dezaktywacji](https://forkcast.org/calls/acde/252/) (EIP-4758) w tej aktualizacji. Zamiast tego [projekt EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) dodaje jedną węższą regułę, która nie jest aktywna: jeśli konto wysyłające transakcję ramową wywoła `SELFDESTRUCT`, zachowa swoje nonce, kod i pamięć, podczas gdy jego saldo nadal trafi do beneficjenta. Każde inne konto zachowywałoby się tak, jak dzisiaj.

## Decyzje dotyczące zakresu i testy {#scope}

Starsze źródła nadal opisują Hegotá jako jedną aktualizację, w tym [Hegotá meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081), który poprzedza decyzję z 29 grudnia. Tam, gdzie różnią się one od [zrewidowanego planu](#stages), spotkanie głównych deweloperów jest nowsze. Forkcast śledzi teraz [Heze](https://forkcast.org/upgrade/heze/), [Izar](https://forkcast.org/upgrade/izar/) i [Bogotę](https://forkcast.org/upgrade/bogota/) jako osobne aktualizacje.

Podczas [spotkania All Core Devs Execution 17 grudnia 2026 r.](https://forkcast.org/calls/acde/251/), główni deweloperzy zaplanowali EIP-7851, EIP-8151 i EIP-8163 oraz odrzucili większość innych kandydatów, w tym propozycję progu wymiatania walidatora (EIP-8148) i dwie zmiany EVM z przeglądu bezpieczeństwa Glamsterdam (EIP-8455 i EIP-8456). Dodatkowe weryfikatory podpisów są nadal omawiane i nie są domyślnie uwzględniane. Główni deweloperzy zaproponowali zamrożenie specyfikacji Bogoty w okolicach warsztatów w dniach 16–18 stycznia 2027 r.

Pierwsza wspólna sieć deweloperska warstwy wykonawczej i warstwy konsensusu (hegota-devnet-0) [została uruchomiona 14 grudnia 2026 r.](https://forkcast.org/calls/acdt/107/). Testuje ona transakcje ramowe, rejestrację klucza postkwantowego, oczyszczanie Beacon Chain, zmianę walidatora `0x00`, EIP-7851 i EIP-8151. Druga, [hegota-devnet-1](https://dora.hegota-devnet-1.ethpandaops.io/), została uruchomiona 29 grudnia 2026 r. Obie zostały nazwane przed zmianą planu.

Zaplanowane funkcje to obecny plan. Mogą one jeszcze ulec zmianie podczas testów przed aktywacją.

## FOCIL {#focil}

Wymuszone przez wybór rozwidlenia listy włączeń (FOCIL, EIP-7805) były wcześniej proponowane jako główna funkcja warstwy konsensusu Hegotá w celu poprawy [odporności na cenzurę](/roadmap/security/#censorship-resistance). Główni deweloperzy [odrzucili FOCIL dla Hegotá 10 grudnia 2026 r.](https://forkcast.org/calls/acdc/193/) po tym, jak jego zwolennicy wycofali poparcie dla włączenia go do tej aktualizacji.

## Dalsza lektura {#further-reading}

- [Spotkanie All Core Devs Execution #252](https://forkcast.org/calls/acde/252/) — decyzja z 29 grudnia 2026 r. o rozdzieleniu aktualizacji
- [Specyfikacja techniczna EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) — rejestracja materiału postkwantowego
- [Specyfikacja techniczna EIP-8558](https://eips.ethereum.org/EIPS/eip-8558) — PQ Orbit, projekt dla Izar
- [Specyfikacja techniczna EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) — transakcje ramowe
- Forkcast: [Heze](https://forkcast.org/upgrade/heze/), [Izar](https://forkcast.org/upgrade/izar/) i [Bogota](https://forkcast.org/upgrade/bogota/) — propozycje i kamienie milowe testów dla każdej aktualizacji
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) — zakres pierwotnej połączonej aktualizacji
- [Postkwantowe przejście Ethereum](https://pq.ethereum.org/transition/) — prace zaplanowane w ramach przyszłych aktualizacji
- [Mapa drogowa Ethereum](/roadmap/)
