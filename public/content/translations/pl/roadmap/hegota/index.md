---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá to aktualizacja Ethereum planowana po Glamsterdam. Dowiedz się o transakcjach ramowych, które pozwalają kontom na przyjmowanie nowych typów podpisów, oraz o innych zaplanowanych do tej pory zmianach."
lang: pl
template: upgrade
---

Hegotá to aktualizacja sieci [Ethereum](/), która ma nastąpić po [Glamsterdam](/roadmap/glamsterdam/). Jej nazwa pochodzi z połączenia słów „Bogotá” (aktualizacja warstwy wykonawczej, nazwana na cześć poprzedniej lokalizacji Devcon) oraz „Heze” (aktualizacja warstwy konsensusu, nazwana na cześć gwiazdy).

Hegotá jest na wczesnym etapie planowania. Jak dotąd zaplanowano włączenie czterech zmian, na czele z transakcjami ramowymi, ale pełny zakres i daty aktywacji nie zostały jeszcze ustalone.

W [aktualizacji z 8 grudnia](https://blog.ethereum.org/2026/12/08/pqai-2) Fundacja Ethereum stwierdziła, że opowiada się za wyznaczeniem pierwszego kwartału 2027 roku jako celu dla Hegotá w Sieci głównej, aby wprowadzić zabezpieczenia postkwantowe do warstwy wykonawczej Ethereum. Oddzielna propozycja dotycząca ochrony postkwantowej w warstwie konsensusu w tym samym kwartale jest nadal opracowywana. Są to cele, a nie potwierdzone daty aktywacji.

## Transakcje ramowe {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Transakcje ramowe (EIP-8141) pozwalają [kontu](/glossary/#account) samodzielnie decydować, co liczy się jako ważna transakcja, zamiast narzucania przez protokół jednego stałego schematu podpisu.

Obecnie każda transakcja jest autoryzowana w ten sam sposób: jeden podpis, z jednego klucza. [Konta inteligentnych kontraktów](/roadmap/account-abstraction/) omijają to, kierując transakcje przez dodatkową infrastrukturę, co kosztuje gaz i dodaje ruchome elementy, które mogą ulec awarii.

Transakcja ramowa przenosi to sprawdzenie do samego konta. Konto uruchamia własną logikę weryfikacji, więc możliwości, które obecnie wymagają tej dodatkowej infrastruktury — odzyskiwanie społecznościowe, limity wydatków, wymóg kilku zatwierdzeń, pozwolenie komuś innemu na opłacenie gazu — stają się funkcjami bezpośrednio wspieranymi przez protokół.

Ponieważ konto wybiera własne zasady, może również wybrać schemat podpisu, którego komputer kwantowy nie byłby w stanie złamać. Czyni to z tego krok w stronę [odporności kwantowej](/roadmap/security/#quantum-resistance), a także lepszych portfeli.

## Inne zaplanowane zmiany {#other-scheduled-changes}

- **Rejestracja kluczy postkwantowych (EIP-8483)**: Pozwala [walidatorom](/glossary/#validator) i budowniczym bloków zarejestrować klucz publiczny odporny na ataki kwantowe przed przyszłym przejściem na podpisy postkwantowe. Sama rejestracja klucza niczego nie aktywuje.
- **Brak nowych walidatorów 0x00 (EIP-8365)**: Zatrzymuje tworzenie nowych walidatorów z oryginalnymi `0x00` [danymi uwierzytelniającymi wypłaty](/staking/withdrawals/). Po aktualizacji depozyt, który by go utworzył, nie tworzy walidatora, a główni programiści [zgodzili się, że jego ETH zostanie spalone](https://forkcast.org/calls/acdc/193/). Istniejące walidatory `0x00` nadal działają i wciąż mogą aktualizować swoje dane uwierzytelniające.
- **Porządkowanie Beacon Chain (EIP-8015)**: Usuwa stare pola depozytów i `eth1data` z Beacon Chain, które nie są już potrzebne, odkąd depozyty zostały przeniesione do protokołu w [Pectra](/roadmap/pectra/).

## Co jeszcze zawiera Hegotá {#scope}

Pełny zakres nie został jeszcze ustalony. Główni programiści [zamierzają sfinalizować go w grudniu 2026 r.](https://forkcast.org/calls/acde/250/). Zobacz poniższe zasoby, aby sprawdzić status każdej propozycji.

Propozycje obecnie rozważane do włączenia to EIP-3298, EIP-4758, EIP-5920, EIP-7668, EIP-7709, EIP-7906, EIP-7979, EIP-8077, EIP-8116, EIP-8131, EIP-8148, EIP-8151, EIP-8163, EIP-8250, EIP-8253, EIP-8272, EIP-8279, EIP-8298 i EIP-8360. Rozważanie oznacza, że zespoły klientów oceniają propozycję, a nie, że zostanie ona wprowadzona w Hegotá.

## Główny element: FOCIL {#focil}

Listy włączeń wymuszane przez wybór rozwidlenia (FOCIL lub EIP-7805) zostały zaproponowane jako główny punkt warstwy konsensusu w Hegotá. Główni programiści [odrzucili FOCIL dla Hegotá 10 grudnia 2026 r.](https://forkcast.org/calls/acdc/193/) po tym, jak jego zwolennicy wycofali swoje poparcie, więc nie jest to już część tej aktualizacji.

FOCIL dotyczy [odporności na cenzurę](/roadmap/security/#censorship-resistance): upewnienia się, że ważna transakcja trafi do bloku, nawet jeśli osoby budujące bloki wolałyby ją pominąć. Rozłożyłoby to tę decyzję na wielu walidatorów. Każdy komitet proponowałby listę transakcji, które powinny zostać włączone, a zasady protokołu zobowiązywałyby budowniczego bloków do honorowania tych list.

## Dalsza lektura {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota) — status każdej propozycji na żywo
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081)
- [Specyfikacja techniczna EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)
- [Specyfikacja techniczna EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)
- [Specyfikacja techniczna EIP-7805](https://eips.ethereum.org/EIPS/eip-7805)
- [Mapa drogowa Ethereum](/roadmap/)
