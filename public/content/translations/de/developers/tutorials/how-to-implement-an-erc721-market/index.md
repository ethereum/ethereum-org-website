---
title: Wie man einen ERC-721-Markt implementiert
description: Wie man tokenisierte Artikel auf einem dezentralen Anzeigenportal zum Verkauf anbietet
author: "Alberto Cuesta Cañada"
tags: ["Smart Contracts", "erc-721", "Solidity", "Tokens"]
skill: intermediate
breadcrumb: ERC-721-Markt
lang: de
published: 2020-03-19
source: Hackernoon
sourceUrl: https://hackernoon.com/how-to-implement-an-erc721-market-1e1a32j9
---

In diesem Artikel werde ich Ihnen zeigen, wie man Craigslist für die Ethereum-Blockchain programmiert.

Vor Gumtree, Ebay und Craigslist bestanden Anzeigetafeln meist aus Kork oder Papier. Es gab Kleinanzeigen in Schulfluren, Zeitungen, an Straßenlaternen und in Schaufenstern.

All das änderte sich mit dem Internet. Die Anzahl der Menschen, die eine bestimmte Anzeigetafel sehen konnten, vervielfachte sich um viele Größenordnungen. Dadurch wurden die Märkte, die sie repräsentieren, viel effizienter und skalierten auf globale Größe. Ebay ist ein riesiges Unternehmen, dessen Ursprünge auf diese physischen Anzeigetafeln zurückgehen.

Mit der Blockchain werden sich diese Märkte erneut verändern. Lassen Sie mich Ihnen zeigen, wie.

## Monetarisierung {#monetization}

Das Geschäftsmodell eines öffentlichen Blockchain-Anzeigenportals wird sich von dem von Ebay und Co. unterscheiden müssen.

Zunächst gibt es [den Aspekt der Dezentralisierung](/developers/docs/web2-vs-web3/). Bestehende Plattformen müssen ihre eigenen Server warten. Eine dezentrale Plattform wird von ihren Nutzern gewartet, sodass die Kosten für den Betrieb der Kernplattform für den Plattformbetreiber auf null sinken.

Dann gibt es das Frontend, die Website oder Schnittstelle, die den Zugang zur Plattform ermöglicht. Hier gibt es viele Optionen. Die Plattformbetreiber können den Zugang beschränken und jeden zwingen, ihre Schnittstelle zu nutzen, wofür sie eine Gebühr erheben. Die Plattformbetreiber können sich auch entscheiden, den Zugang zu öffnen (Power to the People!) und jedem erlauben, Schnittstellen zur Plattform zu erstellen. Oder die Betreiber könnten sich für einen Ansatz in der Mitte dieser Extreme entscheiden.

_Führungskräfte mit mehr Visionen als ich werden wissen, wie man das monetarisiert. Alles, was ich sehe, ist, dass dies anders als der Status quo und wahrscheinlich profitabel ist._

Darüber hinaus gibt es den Aspekt der Automatisierung und Zahlungen. Einige Dinge können sehr [effektiv tokenisiert](https://hackernoon.com/tokenization-of-digital-assets-g0ffk3v8s) und auf einem Anzeigenportal gehandelt werden. Tokenisierte Vermögenswerte lassen sich in einer Blockchain leicht transferieren. Hochkomplexe Zahlungsmethoden können in einer Blockchain einfach implementiert werden.

Ich wittere hier einfach eine Geschäftsmöglichkeit. Ein Anzeigenportal ohne Server, die betrieben werden müssen (jeder Nutzer zahlt das Gas für seine eigenen Transaktionen), kann leicht implementiert werden, wobei komplexe Zahlungswege in jede Transaktion integriert sind. Ich bin sicher, jemand wird eine Idee haben, wofür man das nutzen kann.

Ich bin einfach froh, es zu bauen. Werfen wir einen Blick auf den Code.

## Implementierung {#implementation}

Der ursprüngliche Code für dieses Anzeigenportal befindet sich im Repository [HQ20/contracts](https://github.com/HQ20/contracts/tree/master/contracts/classifieds). Dieses Repository wird nicht mehr gepflegt: Es ist für Solidity 0.6 ausgelegt und lässt sich nicht mit aktuellen OpenZeppelin Contracts kompilieren. Verwenden Sie stattdessen die Snippets in diesem Tutorial als Referenz. Sie wurden für Solidity 0.8 und [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/5.x/) v5 aktualisiert und bilden zusammen den vollständigen Vertrag. Beachten Sie, dass der Code nicht geprüft wurde und Sie Ihre eigene Sorgfaltsprüfung durchführen müssen, bevor Sie Geld hineinfließen lassen.

Der Vertrag beginnt mit seinen Importen, einem Ereignis, um Änderungen des Handelsstatus zu loggen, und Referenzen auf die beiden Token, mit denen er arbeitet. Das Struct, das Mapping, der Konstruktor und die Funktionen im Rest dieses Tutorials gehören alle in den Vertragskörper.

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

  // Der Code aus dem Rest dieses Tutorials kommt hierhin
}
```

Die Grundlagen des Portals sind nicht komplex. Alle Anzeigen im Portal werden nur ein Struct mit ein paar Feldern sein:

```solidity
struct Trade {
  address poster;
  uint256 item;
  uint256 price;
  bytes32 status; // Offen, Ausgeführt, Abgebrochen
}
```

Es gibt also jemanden, der die Anzeige aufgibt. Einen Artikel zum Verkauf. Einen Preis für den Artikel. Den Status des Handels, der offen, ausgeführt oder abgebrochen sein kann.

All diese Handel werden in einem Mapping gespeichert. Weil in Solidity alles ein Mapping zu sein scheint. Und auch, weil es praktisch ist.

```solidity
mapping(uint256 => Trade) public trades;
```

Die Verwendung eines Mappings bedeutet lediglich, dass wir uns vor dem Aufgeben einer Anzeige eine ID für jede Anzeige ausdenken müssen, und wir müssen die ID einer Anzeige kennen, bevor wir damit arbeiten können. Es gibt mehrere Möglichkeiten, dies entweder im Smart Contract oder im Frontend zu handhaben. Bitte fragen Sie, wenn Sie ein paar Hinweise benötigen.

Als Nächstes stellt sich die Frage, was diese Artikel sind, mit denen wir handeln, und was diese Währung ist, die zur Bezahlung der Transaktion verwendet wird.

Für die Artikel werden wir einfach verlangen, dass sie die Schnittstelle [ERC-721](https://docs.openzeppelin.com/contracts/5.x/api/token/erc721) implementieren, was eigentlich nur eine Möglichkeit ist, reale Gegenstände in einer Blockchain darzustellen, obwohl es [am besten mit digitalen Vermögenswerten funktioniert](https://hackernoon.com/tokenization-of-digital-assets-g0ffk3v8s). Wir werden unseren eigenen ERC-721-Vertrag im Konstruktor spezifizieren, was bedeutet, dass alle Vermögenswerte in unserem Anzeigenportal im Vorfeld tokenisiert worden sein müssen.

Für die Zahlungen werden wir etwas Ähnliches tun. Die meisten Blockchain-Projekte definieren ihre eigene [ERC-20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20)-Kryptowährung. Einige andere bevorzugen die Verwendung einer etablierten wie DAI. In diesem Anzeigenportal müssen Sie sich bei der Erstellung nur entscheiden, was Ihre Währung sein wird. Ganz einfach.

Nicht jeder ERC-20-Token bricht ab (revert), wenn ein Transfer fehlschlägt. Einige geben stattdessen `false` zurück, und ein Vertrag, der diesen Rückgabewert ignoriert, könnte einen Artikel übergeben, ohne bezahlt zu werden. Aus diesem Grund verwendet der Vertrag den Wrapper [`SafeERC20`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) von OpenZeppelin, der bei jedem fehlgeschlagenen Transfer abbricht.

```solidity
constructor (
  address _currencyTokenAddress, address _itemTokenAddress
) {
  currencyToken = IERC20(_currencyTokenAddress);
  itemToken = IERC721(_itemTokenAddress);
  tradeCounter = 0;
}
```

Wir kommen der Sache näher. Wir haben Anzeigen, Artikel zum Handeln und eine Währung für Zahlungen. Eine Anzeige aufzugeben bedeutet, einen Artikel in Treuhand (Escrow) zu geben, um zu zeigen, dass man ihn hat und dass man ihn nicht zweimal aufgegeben hat, möglicherweise in einem anderen Portal.

Der folgende Code macht genau das. Legt den Artikel in Treuhand, erstellt die Anzeige, erledigt einige Verwaltungsaufgaben. Damit der Transfer in die Treuhand erfolgreich ist, muss der Verkäufer zunächst dem Vertrag `Classifieds` erlauben, den Artikel zu bewegen, indem er `approve(classifiedsAddress, itemId)` (oder `setApprovalForAll`) auf dem ERC-721-Vertrag aufruft.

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

Den Handel zu akzeptieren bedeutet, eine Anzeige (Handel) auszuwählen, den Preis zu zahlen und den Artikel zu erhalten. Der folgende Code ruft einen Handel ab. Überprüft, ob er verfügbar ist. Aktualisiert die Anzeige. Bezahlt den Artikel. Ruft den Artikel ab. Die Anzeige wird als ausgeführt markiert, bevor irgendwelche Token bewegt werden, sodass ein Token, der in den Vertrag zurückruft, denselben Handel nicht zweimal ausführen kann. Vor dem Aufruf von `executeTrade` muss der Käufer dem Vertrag `Classifieds` über `approve` erlauben, mindestens `price` des Währungs-Tokens auszugeben.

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

Schließlich haben wir eine Option für Verkäufer, von einem Handel zurückzutreten, bevor ein Käufer ihn akzeptiert. In einigen Modellen wären Anzeigen stattdessen für eine gewisse Zeit live, bevor sie ablaufen. Ihre Wahl, abhängig vom Design Ihres Marktes.

Der Code ist dem sehr ähnlich, der zur Ausführung eines Handels verwendet wird, nur dass keine Währung den Besitzer wechselt und der Artikel an den Ersteller der Anzeige zurückgeht.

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

Das war's. Sie haben das Ende der Implementierung erreicht. Es ist ziemlich überraschend, wie kompakt einige Geschäftskonzepte sind, wenn sie in Code ausgedrückt werden, und dies ist einer dieser Fälle. Zusammengenommen bilden die obigen Snippets den vollständigen Vertrag.

## Fazit {#conclusion}

Anzeigenportale sind eine gängige Marktkonfiguration, die mit dem Internet massiv skaliert ist und zu einem enorm beliebten Geschäftsmodell mit einigen wenigen monopolistischen Gewinnern wurde.

Anzeigenportale sind zufällig auch ein einfaches Werkzeug, das sich in einer Blockchain-Umgebung replizieren lässt, mit sehr spezifischen Funktionen, die eine Herausforderung für die bestehenden Giganten möglich machen.

In diesem Artikel habe ich versucht, eine Brücke zwischen der geschäftlichen Realität eines Anzeigenportal-Unternehmens und der technologischen Implementierung zu schlagen. Dieses Wissen sollte Ihnen helfen, eine Vision und einen Fahrplan für die Implementierung zu erstellen, wenn Sie über die entsprechenden Fähigkeiten verfügen.

Wie immer gilt: Wenn Sie etwas Spannendes bauen möchten und sich über einen Rat freuen würden, [schreiben Sie mir gerne eine Nachricht](https://github.com/alcueca)! Ich helfe immer gerne.
