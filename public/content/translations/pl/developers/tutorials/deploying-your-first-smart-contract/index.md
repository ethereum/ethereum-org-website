---
title: "Wdrażanie pierwszego inteligentnego kontraktu"
description: "Wprowadzenie do wdrażania pierwszego inteligentnego kontraktu na symulowanym blockchainie Ethereum w Remix"
author: "jdourlens"
tags: ["inteligentne kontrakty", "Remix", "Solidity", "wdrażanie"]
skill: beginner
breadcrumb: "Wdróż pierwszy kontrakt"
lang: pl
published: 2020-04-03
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

Zapewne jesteś równie podekscytowany jak my, aby [wdrożyć](/developers/docs/smart-contracts/deploying/) i wejść w interakcję ze swoim pierwszym [inteligentnym kontraktem](/developers/docs/smart-contracts/) na blockchainie Ethereum.

Nie martw się, ponieważ jest to nasz pierwszy inteligentny kontrakt, wdrożymy go na symulowanym blockchainie, który działa w Twojej przeglądarce, więc wdrożenie nic nie kosztuje i możesz się nim bawić do woli. To nie jest prawdziwa [sieć](/developers/docs/networks/): nic, co tam robisz, nie jest udostępniane nikomu innemu.

## Pisanie naszego kontraktu {#writing-our-contract}

Pierwszym krokiem jest [odwiedzenie Remix](https://remix.ethereum.org/) i utworzenie nowego pliku. W lewej górnej części interfejsu Remix dodaj nowy plik i wprowadź wybraną nazwę pliku.

![Dodawanie nowego pliku w interfejsie Remix](./remix.png)

W nowym pliku wkleimy następujący kod.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Counter {

    // Publiczna zmienna typu unsigned int do przechowywania liczby zliczeń
    uint256 public count = 0;

    // Funkcja inkrementująca nasz licznik
    function increment() public {
        count += 1;
    }

    // Niepotrzebny getter do pobrania wartości licznika
    function getCount() public view returns (uint256) {
        return count;
    }

}
```

Jeśli jesteś przyzwyczajony do programowania, możesz łatwo odgadnąć, co robi ten program. Oto wyjaśnienie linijka po linijce:

- Linia 4: Definiujemy kontrakt o nazwie `Counter`.
- Linia 7: Nasz kontrakt przechowuje jedną liczbę całkowitą bez znaku o nazwie `count` zaczynającą się od 0.
- Linia 10: Pierwsza funkcja zmodyfikuje stan kontraktu i `increment()` naszą zmienną `count`.
- Linia 15: Druga funkcja to tylko getter, aby móc odczytać wartość zmiennej `count` poza inteligentnym kontraktem. Zauważ, że ponieważ zdefiniowaliśmy naszą zmienną `count` jako publiczną, nie jest to konieczne, ale zostało pokazane jako przykład.

To wszystko, jeśli chodzi o nasz pierwszy prosty inteligentny kontrakt. Jak być może wiesz, wygląda on jak klasa z języków programowania obiektowego (OOP), takich jak Java lub C++. Nadszedł czas, aby pobawić się naszym kontraktem.

## Wdrażanie naszego kontraktu {#deploying-our-contract}

Skoro napisaliśmy nasz pierwszy inteligentny kontrakt, wdrożymy go teraz na blockchainie, aby móc się nim pobawić.

[Wdrażanie inteligentnego kontraktu na blockchainie](/developers/docs/smart-contracts/deploying/) to w rzeczywistości po prostu wysłanie transakcji zawierającej kod skompilowanego inteligentnego kontraktu bez określania żadnych odbiorców.

Najpierw [skompilujemy kontrakt](/developers/docs/smart-contracts/compiling/), klikając ikonę kompilacji po lewej stronie:

![Ikona kompilacji na pasku narzędzi Remix](./remix-compile-button.png)

Następnie kliknij przycisk kompilacji:

![Przycisk kompilacji w kompilatorze Solidity Remix](./remix-compile.png)

Możesz wybrać opcję „Auto compile”, aby kontrakt był zawsze kompilowany po zapisaniu zawartości w edytorze tekstu.

Następnie przejdź do ekranu „deploy and run transactions”:

![Ikona wdrażania na pasku narzędzi Remix](./remix-deploy.png)

Gdy znajdziesz się na ekranie „deploy and run transactions”, upewnij się, że pojawia się nazwa Twojego kontraktu i kliknij Deploy. Jak widać na górze panelu, obecne środowisko to „Remix VM” (po którym następuje nazwa aktualizacji sieci, na przykład „Remix VM (Fusaka)”). Oznacza to, że wdrożymy i będziemy wchodzić w interakcje z naszym inteligentnym kontraktem na blockchainie symulowanym w Twojej przeglądarce, aby móc testować szybciej i bez żadnych opłat. Aby wdrożyć w prawdziwej sieci, takiej jak sieć testowa, należy wybrać inne środowisko, na przykład portfel w przeglądarce.

![Przycisk wdrażania w kompilatorze Solidity Remix](./remix-deploy-button.png)

Po kliknięciu przycisku „Deploy” zobaczysz swój kontrakt na dole. Kliknij strzałkę po lewej stronie, aby go rozwinąć, dzięki czemu zobaczymy zawartość naszego kontraktu. To jest nasza zmienna `count`, nasza funkcja `increment()` i getter `getCount()`.

Jeśli klikniesz przycisk `count` lub `getCount`, w rzeczywistości pobierze on zawartość zmiennej `count` kontraktu i ją wyświetli. Ponieważ nie wywołaliśmy jeszcze funkcji `increment`, powinno wyświetlić się 0.

![Przycisk funkcji w kompilatorze Solidity Remix](./remix-function-button.png)

Wywołajmy teraz funkcję `increment`, klikając przycisk. Zobaczysz logi wykonanych transakcji pojawiające się na dole okna. Zauważysz, że logi są inne, gdy naciskasz przycisk w celu pobrania danych zamiast przycisku `increment`. Dzieje się tak, ponieważ odczytywanie danych na blockchainie nie wymaga żadnych transakcji (zapisywania) ani opłat. Ponieważ tylko modyfikacja stanu blockchaina wymaga wykonania transakcji:

![Log transakcji](./transaction-log.png)

Po naciśnięciu przycisku inkrementacji, który wygeneruje transakcję w celu wywołania naszej funkcji `increment()`, jeśli klikniemy z powrotem na przyciski count lub getCount, odczytamy nowo zaktualizowany stan naszego inteligentnego kontraktu ze zmienną count większą niż 0.

![Nowo zaktualizowany stan inteligentnego kontraktu](./updated-state.png)

W następnym samouczku omówimy, [jak możesz dodawać zdarzenia do swoich inteligentnych kontraktów](/developers/tutorials/logging-events-smart-contracts/). Logowanie zdarzeń to wygodny sposób na debugowanie inteligentnego kontraktu i zrozumienie, co się dzieje podczas wywoływania funkcji.
