---
title: "Jak sprawdzić i usunąć delegowanie EIP-7702"
description: "Przewodnik krok po kroku po delegowaniu EIP-7702: sprawdź, czy Twoje konto Ethereum uruchamia kod inteligentnego kontraktu, zdecyduj, czy jest to bezpieczne, i usuń je."
lang: pl
---

Od czasu [aktualizacji Pectra](/roadmap/pectra/) w maju 2025 r., zwykłe konto Ethereum może przekazać swoje zachowanie do [inteligentnego kontraktu](/glossary/#smart-contract). Nazywa się to **delegowaniem EIP-7702**. Portfele używają tego do przydatnych funkcji, takich jak wsadowanie kilku akcji w jedną transakcję lub pozwalanie komuś innemu na opłacenie Twojego [gazu](/glossary/#gas). Jednak jeden podpis może również dać kontraktowi kontrolę nad wszystkim na Twoim koncie.

Ten przewodnik pokazuje, jak sprawdzić, czy Twoje konto ma delegowanie, jak zdecydować, czy jest to to, którego oczekujesz, oraz jak je usunąć.

## Czym właściwie jest delegowanie {#what-a-delegation-is}

Pomyśl o tym jak o pełnomocnictwie. Twoje konto zachowuje swój adres, saldo i klucz prywatny, ale za każdym razem, gdy jest wywoływane lub otrzymuje ETH, uruchamia kod kontraktu, do którego zostało delegowane.

Warto wiedzieć o trzech rzeczach na samym początku:

- **Pozostaje w mocy.** Delegowanie nie wygasa. Pozostaje, dopóki go nie zastąpisz lub nie wyczyścisz.
- **Może dotyczyć więcej niż jednej sieci.** Niektóre delegowania są podpisywane tak, aby działały w każdej sieci obsługującej EIP-7702, a nie tylko w tej, z której korzystałeś.
- **Twój klucz prywatny nadal działa.** Delegowanie nie blokuje Ci dostępu. Twój klucz nadal może zastąpić lub wyczyścić delegowanie, o ile nikt inny go nie posiada.

## Krok 1: Sprawdź swoje konto {#step-1-check-your-account}

1. Wyszukaj swój adres w eksploratorze bloków, takim jak [Blockscout](https://eth.blockscout.com/) lub [Etherscan](https://etherscan.io/). [Revoke.cash](https://revoke.cash/) również wyświetla delegowania w wielu sieciach w zakładce „Delegations”, ale nie może ich usunąć.
2. Na stronie adresu poszukaj wiersza pokazującego delegowany adres lub „EIP-7702”. Jeśli tam jest, Twoje konto jest delegowane, a wyświetlana nazwa lub adres to kontrakt, który Twoje konto teraz uruchamia.
3. **Powtórz to w każdej sieci, z której korzystasz**, w tym w tych, w których Twoje saldo jest obecnie puste. Delegowanie tam może przejąć wszystko, co wyślesz w przyszłości. Delegowanie w jednej sieci nie pojawi się w eksploratorze innej sieci.

Jeśli nie ma delegowania, nie ma nic do usunięcia w tej sieci.

Jeśli wolisz nie polegać na etykietach eksploratora: kod delegowanego konta ma długość 23 bajtów, `0xef0100`, po których następuje 20-bajtowy adres kontraktu, do którego deleguje. Zwykłe konto bez delegowania w ogóle nie ma kodu. Deweloperzy mogą odczytać ten kod bezpośrednio za pomocą metody JSON-RPC [`eth_getCode`](/developers/docs/apis/json-rpc/#eth-getcode).

## Krok 2: Zdecyduj, czy tego oczekujesz {#step-2-decide-whether-you-expect-it}

Zadaj sobie pytanie:

- **Czy świadomie włączyłeś funkcję „inteligentnego konta” w swoim portfelu?** Jeśli tak, Twój portfel powinien rozpoznać kontrakt, który skonfigurował.
- **Czy eksplorator nazywa go tak samo jak Twój portfel?** Eksploratory oznaczają popularne kontrakty portfeli po nazwie. Nazwa pasująca do Twojego portfela to dobry znak. Nienazwany lub niezweryfikowany kontrakt nim nie jest. ethereum.org prowadzi również krótką listę [znanych implementacji](/roadmap/pectra/7702/#known-implementations), które zostały poddane audytowi.
- **Czy strona internetowa poprosiła Cię o jego podpisanie?** Zgodnie ze standardem EIP-7702 aplikacje nie powinny prosić Cię o podpisanie delegowania, a portfele nie powinny im na to pozwalać. Strona internetowa, która o to prosi, to czerwona flaga.

Każde delegowanie wymaga podpisu Twojego klucza prywatnego. Jeśli nie rozpoznajesz kontraktu i nie skonfigurowałeś go przez swój portfel, to albo podpisałeś coś, nie zdając sobie sprawy, co to było, albo ktoś inny ma Twój klucz. **Jeśli nie możesz wykluczyć tej drugiej opcji, przejdź od razu do Kroku 4.** Usunięcie delegowania nie pomoże, dopóki atakujący nadal ma Twój klucz.

## Krok 3: Usuń delegowanie {#step-3-remove-the-delegation}

Usuwasz delegowanie, podpisując nowe, które wskazuje na **adres zerowy** (`0x0000000000000000000000000000000000000000`). To czyści kod Twojego konta i sprawia, że znów staje się ono zwykłym kontem.

1. **Użyj opcji w swoim portfelu.** Niektóre portfele nazywają to „usuń delegowanie”, „odwołaj” lub „przełącz na konto standardowe”. Jeśli Twój tego nie oferuje, zapytaj dostawcę portfela. Usuwaj delegowanie tylko z poziomu swojego portfela: strona internetowa, która oferuje to zrobić, prosząc o podpis, to oszustwo.
2. **Nie doładowuj skompromitowanego konta, aby opłacić prowizję.** Złośliwy kontrakt delegata uruchamia się za każdym razem, gdy Twoje konto otrzymuje ETH, więc może być napisany tak, aby od razu zabrać to ETH. Jeśli konto nie ma ETH na opłatę i nie możesz bezpiecznie go dodać, potraktuj je jako utracone i przejdź do Kroku 4.
3. **Potwierdź, że zadziałało.** Ponownie sprawdź swój adres. Delegowany adres powinien zniknąć.
4. **Powtórz w każdej sieci, której to dotyczy.**

## Krok 4: Kiedy usunięcie nie wystarczy {#step-4-when-removing-it-isnt-enough}

Usunięcie delegowania naprawia tylko delegowanie. Przenieś swoje środki do **nowego portfela z nową frazą odzyskiwania**, jeśli:

- nie pamiętasz, abyś podpisywał cokolwiek, co skonfigurowałoby to delegowanie,
- wpisałeś swoją frazę odzyskiwania lub klucz prywatny na jakiejkolwiek stronie internetowej lub w aplikacji,
- środki nadal znikają z Twojego konta po usunięciu delegowania, lub
- nie możesz usunąć delegowania.

Następnie sprawdź również swoje stare konto pod kątem zatwierdzeń tokenów, korzystając z naszego przewodnika o tym, [jak cofnąć dostęp do inteligentnego kontraktu](/guides/how-to-revoke-token-access/).

## Jak tego uniknąć w przyszłości {#how-to-avoid-this}

- **Nigdy nie podpisuj delegowania, o które prosi strona internetowa.** Zamiast tego korzystaj z własnych funkcji inteligentnego konta w swoim portfelu.
- **Czytaj każdą prośbę o podpis.** Jeśli Twój portfel pokazuje kontrakt, którego nie rozpoznajesz, lub informuje, że zmieniasz kod swojego konta, zatrzymaj się.
- **Używaj portfela sprzętowego do wszystkiego o większej wartości.** [Wytyczne dotyczące portfeli sprzętowych](/roadmap/pectra/7702/#hardware-wallet-guidelines) na ethereum.org mówią, że portfele sprzętowe nie powinny udostępniać arbitralnego delegowania i powinny korzystać z listy zaufanych kontraktów delegujących.

<br />

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
<div>Chcesz dowiedzieć się więcej?</div>
<ButtonLink href="/guides/">
Zobacz nasze inne przewodniki
</ButtonLink>
</AlertContent>
</Alert>

## Często zadawane pytania {#frequently-asked-questions}

### Czy usunięcie delegowania kosztuje? {#does-removing-a-delegation-cost-money}

Tak, to niewielka opłata sieciowa, jak w przypadku każdej transakcji. Płaci ją ten, kto wysyła transakcję.

### Czy usunięcie delegowania wpłynie na moje tokeny lub NFT? {#will-removing-a-delegation-affect-my-assets}

Nie. Twoje aktywa pozostają na Twoim koncie. Tracisz tylko funkcje, które zapewniał delegowany kontrakt.

### Usunąłem delegowanie. Czy nadal muszę cofnąć zatwierdzenia tokenów? {#do-i-still-need-to-revoke-approvals}

Możliwe. Delegowanie i zatwierdzenie tokena to dwie różne rzeczy, więc sprawdź obie.

### Czy ktoś może delegować moje konto bez mojego podpisu? {#can-someone-delegate-without-my-signature}

Nie. Każde delegowanie musi być podpisane kluczem prywatnym Twojego konta. Jeśli znajdziesz takie, którego się nie spodziewałeś, to albo podpisałeś coś, nie zdając sobie sprawy, co to było, albo Twój klucz został ujawniony.
