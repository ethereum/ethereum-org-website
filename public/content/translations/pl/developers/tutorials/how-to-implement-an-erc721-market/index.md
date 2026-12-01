---
title: "Jak zaimplementować rynek ERC-721"
description: "Jak wystawić stokenizowane przedmioty na sprzedaż na zdecentralizowanej tablicy ogłoszeń"
author: "Alberto Cuesta Cañada"
tags: ["inteligentne kontrakty", "erc-721", "Solidity", "tokeny"]
skill: intermediate
breadcrumb: Rynek ERC-721
lang: pl
published: 2020-03-19
source: Hackernoon
sourceUrl: https://hackernoon.com/how-to-implement-an-erc721-market-1e1a32j9
---

W tym artykule pokażę Ci, jak zaprogramować odpowiednik Craigslist dla blockchaina Ethereum.

Przed powstaniem Gumtree, Ebay i Craigslist, tablice ogłoszeń były w większości zrobione z korka lub papieru. Tablice ogłoszeniowe znajdowały się na szkolnych korytarzach, w gazetach, na latarniach ulicznych i w witrynach sklepowowych.

Wszystko to zmieniło się wraz z nadejściem internetu. Liczba osób, które mogły zobaczyć konkretną tablicę ogłoszeń, wzrosła o wiele rzędów wielkości. Dzięki temu rynki, które one reprezentują, stały się znacznie bardziej wydajne i urosły do globalnych rozmiarów. Ebay to ogromny biznes, który wywodzi się z tych fizycznych tablic ogłoszeniowych.

Dzięki technologii blockchain rynki te znów ulegną zmianie, pozwól, że pokażę Ci jak.

## Monetyzacja {#monetization}

Model biznesowy publicznej tablicy ogłoszeń opartej na blockchainie będzie musiał różnić się od modelu Ebaya i podobnych firm.

Po pierwsze, istnieje [kwestia decentralizacji](/developers/docs/web2-vs-web3/). Istniejące platformy muszą utrzymywać własne serwery. Zdecentralizowana platforma jest utrzymywana przez swoich użytkowników, więc koszt prowadzenia głównej platformy spada do zera dla jej właściciela.

Następnie mamy front-end, czyli stronę internetową lub interfejs dający dostęp do platformy. Tutaj istnieje wiele opcji. Właściciele platformy mogą ograniczyć dostęp i zmusić wszystkich do korzystania z ich interfejsu, pobierając za to opłatę. Mogą również zdecydować się na otwarcie dostępu (władza w ręce ludu!) i pozwolić każdemu na tworzenie interfejsów do platformy. Właściciele mogą też zdecydować się na dowolne podejście pomiędzy tymi skrajnościami.

_Liderzy biznesu z większą wizją niż moja będą wiedzieli, jak to zmonetyzować. Ja widzę tylko, że różni się to od status quo i prawdopodobnie jest opłacalne._

Ponadto istnieje kwestia automatyzacji i płatności. Niektóre rzeczy mogą być bardzo [skutecznie stokenizowane](https://hackernoon.com/tokenization-of-digital-assets-g0ffk3v8s) i przedmiotem handlu na tablicy ogłoszeń. Stokenizowane aktywa są łatwo transferowane w blockchainie. Wysoce skomplikowane metody płatności mogą być łatwo zaimplementowane w blockchainie.

Wyczuwam tu po prostu okazję biznesową. Tablica ogłoszeń bez serwerów do utrzymania (każdy użytkownik płaci za gaz dla swoich własnych transakcji) może być łatwo zaimplementowana, ze skomplikowanymi ścieżkami płatności zawartymi w każdej transakcji. Jestem pewien, że ktoś wpadnie na pomysł, do czego to wykorzystać.

Ja po prostu cieszę się z jej budowania. Spójrzmy na kod.

## Implementacja {#implementation}

Oryginalny kod tej tablicy ogłoszeń znajduje się w repozytorium [HQ20/contracts](https://github.com/HQ20/contracts/tree/master/contracts/classifieds). To repozytorium nie jest już utrzymywane: jest przeznaczone dla Solidity 0.6 i nie kompiluje się z obecnymi kontraktami OpenZeppelin. Zamiast tego użyj fragmentów kodu z tego samouczka jako odniesienia. Zostały one zaktualizowane dla Solidity 0.8 i [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/5.x/) v5, a połączone razem tworzą kompletny kontrakt. Pamiętaj, że kod nie był audytowany i musisz przeprowadzić własną analizę (due diligence), zanim powierzysz mu jakiekolwiek pieniądze.

Kontrakt zaczyna się od importów, zdarzenia do logowania zmian statusu transakcji oraz odniesień do dwóch tokenów, z którymi współpracuje. Struktura, mapowanie, konstruktor i funkcje w pozostałej części tego samouczka znajdują się wewnątrz ciała kontraktu.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {IERC721} from "@openzeppelin/contracts/token/ERC721/IERC721.sol";

contract Classifieds {
  using SafeERC20 for IERC20;

  event TradeStatusChange(uint256 ad, bytes32 status);

  IERC20 currencyToken;
  IERC721 itemToken;
  uint256 tradeCounter;

  // Tutaj znajduje się kod z pozostałej części tego samouczka
}
```

Podstawy działania tablicy nie są skomplikowane. Wszystkie ogłoszenia na tablicy będą po prostu strukturą z kilkoma polami:

```solidity
struct Trade {
  address poster;
  uint256 item;
  uint256 price;
  bytes32 status; // Otwarte, Wykonane, Anulowane
}
```

Mamy więc kogoś, kto publikuje ogłoszenie. Przedmiot na sprzedaż. Cenę przedmiotu. Status transakcji, który może być otwarty (open), zrealizowany (executed) lub anulowany (cancelled).

Wszystkie te transakcje będą przechowywane w mapowaniu. Ponieważ wszystko w Solidity wydaje się być mapowaniem. A także dlatego, że jest to wygodne.

```solidity
mapping(uint256 => Trade) public trades;
```

Użycie mapowania oznacza po prostu, że musimy wymyślić identyfikator (id) dla każdego ogłoszenia przed jego opublikowaniem, i będziemy musieli znać id ogłoszenia, zanim będziemy mogli na nim operować. Istnieje wiele sposobów radzenia sobie z tym, zarówno w inteligentnym kontrakcie, jak i we front-endzie. Daj znać, jeśli potrzebujesz wskazówek.

Następnie pojawia się pytanie, czym są te przedmioty, z którymi mamy do czynienia, i jaka jest waluta używana do zapłaty za transakcję.

W przypadku przedmiotów będziemy po prostu wymagać, aby implementowały interfejs [ERC-721](https://docs.openzeppelin.com/contracts/5.x/api/token/erc721), który w rzeczywistości jest tylko sposobem reprezentowania przedmiotów ze świata rzeczywistego w blockchainie, chociaż [najlepiej sprawdza się w przypadku aktywów cyfrowych](https://hackernoon.com/tokenization-of-digital-assets-g0ffk3v8s). W konstruktorze określimy nasz własny kontrakt ERC-721, co oznacza, że wszelkie aktywa na naszej tablicy ogłoszeń muszą zostać wcześniej stokenizowane.

W przypadku płatności zrobimy coś podobnego. Większość projektów blockchain definiuje własną kryptowalutę [ERC-20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20). Inne wolą używać popularnej, takiej jak DAI. Na tej tablicy ogłoszeń musisz po prostu zdecydować podczas tworzenia, jaka będzie Twoja waluta. Proste.

Nie każdy token ERC-20 cofa transakcję (revert), gdy transfer się nie powiedzie. Niektóre zwracają zamiast tego `false`, a kontrakt, który ignoruje tę zwracaną wartość, mógłby przekazać przedmiot bez otrzymania zapłaty. Dlatego kontrakt używa wrappera [`SafeERC20`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) od OpenZeppelin, który cofa każdą nieudaną transakcję transferu.

```solidity
constructor (
  address _currencyTokenAddress, address _itemTokenAddress
) {
  currencyToken = IERC20(_currencyTokenAddress);
  itemToken = IERC721(_itemTokenAddress);
  tradeCounter = 0;
}
```

Zbliżamy się do celu. Mamy ogłoszenia, przedmioty na wymianę i walutę do płatności. Stworzenie ogłoszenia oznacza umieszczenie przedmiotu w depozycie (escrow), aby pokazać zarówno, że go posiadasz, jak i że nie opublikowałeś go dwukrotnie, być może na innej tablicy.

Poniższy kod robi dokładnie to. Umieszcza przedmiot w depozycie, tworzy ogłoszenie i wykonuje pewne prace porządkowe. Aby transfer do depozytu się powiódł, sprzedawca musi najpierw zezwolić kontraktowi `Classifieds` na przeniesienie przedmiotu, wywołując `approve(classifiedsAddress, itemId)` (lub `setApprovalForAll`) w kontrakcie ERC-721.

```solidity
function openTrade(uint256 _item, uint256 _price)
  public
{
  itemToken.transferFrom(msg.sender, address(this), _item);
  trades[tradeCounter] = Trade({
    poster: msg.sender,
    item: _item,
    price: _price,
    status: "Open"
  });
  tradeCounter += 1;
  emit TradeStatusChange(tradeCounter - 1, "Open");
}
```

Zaakceptowanie transakcji oznacza wybranie ogłoszenia (transakcji), zapłacenie ceny i otrzymanie przedmiotu. Poniższy kod pobiera transakcję. Sprawdza, czy jest dostępna. Aktualizuje ogłoszenie. Płaci za przedmiot. Pobiera przedmiot. Ogłoszenie jest oznaczane jako zrealizowane przed jakimkolwiek ruchem tokenów, więc token, który wywołuje z powrotem kontrakt, nie może wykonać tej samej transakcji dwukrotnie. Przed wywołaniem `executeTrade`, kupujący musi użyć `approve` dla kontraktu `Classifieds`, aby wydać co najmniej `price` tokena waluty.

```solidity
function executeTrade(uint256 _trade)
  public
{
  Trade memory trade = trades[_trade];
  require(trade.status == "Open", "Trade is not Open.");
  trades[_trade].status = "Executed";
  currencyToken.safeTransferFrom(msg.sender, trade.poster, trade.price);
  itemToken.transferFrom(address(this), msg.sender, trade.item);
  emit TradeStatusChange(_trade, "Executed");
}
```

Na koniec mamy opcję dla sprzedawców, aby wycofać się z transakcji, zanim kupujący ją zaakceptuje. W niektórych modelach ogłoszenia byłyby aktywne przez pewien czas, zanim wygasną. Wybór należy do Ciebie, w zależności od projektu Twojego rynku.

Kod jest bardzo podobny do tego używanego do realizacji transakcji, z tą różnicą, że żadna waluta nie zmienia właściciela, a przedmiot wraca do osoby publikującej ogłoszenie.

```solidity
function cancelTrade(uint256 _trade)
  public
{
  Trade memory trade = trades[_trade];
  require(
    msg.sender == trade.poster,
    "Trade can be cancelled only by poster."
  );
  require(trade.status == "Open", "Trade is not Open.");
  trades[_trade].status = "Cancelled";
  itemToken.transferFrom(address(this), trade.poster, trade.item);
  emit TradeStatusChange(_trade, "Cancelled");
}
```

To wszystko. Dotarłeś do końca implementacji. To dość zaskakujące, jak zwięzłe są niektóre koncepcje biznesowe, gdy wyrazi się je w kodzie, i to jest jeden z takich przypadków. Połączone razem, powyższe fragmenty kodu stanowią kompletny kontrakt.

## Wnioski {#conclusion}

Tablice ogłoszeń to powszechna konfiguracja rynku, która masowo się przeskalowała wraz z internetem, stając się niezwykle popularnym modelem biznesowym z kilkoma monopolistycznymi zwycięzcami.

Tablice ogłoszeń są również łatwym narzędziem do zreplikowania w środowisku blockchain, z bardzo specyficznymi funkcjami, które umożliwią rzucenie wyzwania istniejącym gigantom.

W tym artykule podjąłem próbę połączenia rzeczywistości biznesowej tablicy ogłoszeń z implementacją technologiczną. Ta wiedza powinna pomóc Ci stworzyć wizję i plan wdrożenia, jeśli posiadasz odpowiednie umiejętności.

Jak zawsze, jeśli zamierzasz zbudować coś fajnego i przydałaby Ci się porada, [daj mi znać](https://github.com/alcueca)! Zawsze chętnie pomogę.
