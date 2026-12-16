---
title: Jak implementovat trh s ERC-721
description: "Jak nabídnout tokenizované položky k prodeji na decentralizovaném inzertním portálu"
author: "Alberto Cuesta Cañada"
tags: ["chytré kontrakty", "erc-721", "Solidity", "tokeny"]
skill: intermediate
breadcrumb: Trh s ERC-721
lang: cs
published: 2020-03-19
source: Hackernoon
sourceUrl: https://hackernoon.com/how-to-implement-an-erc721-market-1e1a32j9
---

V tomto článku vám ukážu, jak naprogramovat Craigslist pro blockchain Etherea.

Před Gumtree, Ebay a Craigslistem byly inzertní tabule většinou z korku nebo papíru. Inzertní tabule byly na školních chodbách, v novinách, na pouličních lampách a ve výlohách.

To vše se změnilo s internetem. Počet lidí, kteří mohli vidět konkrétní inzertní tabuli, se znásobil o mnoho řádů. Díky tomu se trhy, které představují, staly mnohem efektivnějšími a rozšířily se do globálních rozměrů. Ebay je obrovský byznys, který má své kořeny právě v těchto fyzických inzertních tabulích.

S blockchainem se tyto trhy opět změní, dovolte mi ukázat vám jak.

## Monetizace {#monetization}

Obchodní model veřejné blockchainové inzertní tabule se bude muset lišit od modelu Ebay a podobných společností.

Zaprvé je tu [hledisko decentralizace](/developers/docs/web2-vs-web3/). Stávající platformy musí udržovat své vlastní servery. Decentralizovaná platforma je udržována svými uživateli, takže náklady na provoz samotné platformy klesají pro jejího vlastníka na nulu.

Pak je tu front-end, webová stránka nebo rozhraní, které poskytuje přístup k platformě. Zde existuje mnoho možností. Vlastníci platformy mohou omezit přístup a donutit všechny používat jejich rozhraní za poplatek. Vlastníci platformy se také mohou rozhodnout otevřít přístup (moc lidem!) a nechat kohokoli vytvářet rozhraní k platformě. Nebo by se vlastníci mohli rozhodnout pro jakýkoli přístup někde mezi těmito extrémy.

_Obchodní lídři s větší vizí než já budou vědět, jak to monetizovat. Já vidím jen to, že se to liší od současného stavu a pravděpodobně to bude ziskové._

Dále je tu hledisko automatizace a plateb. Některé věci lze velmi [efektivně tokenizovat](https://hackernoon.com/tokenization-of-digital-assets-g0ffk3v8s) a obchodovat s nimi na inzertní tabuli. Tokenizovaná aktiva se na blockchainu snadno převádějí. V blockchainu lze snadno implementovat vysoce komplexní platební metody.

Cítím tu prostě obchodní příležitost. Inzertní tabuli bez nutnosti provozovat servery (každý uživatel platí gas za své vlastní transakce) lze snadno implementovat, přičemž do každé transakce lze zahrnout komplexní platební cesty. Jsem si jistý, že někdo přijde s nápadem, k čemu to využít.

Já jsem prostě rád, že to mohu postavit. Pojďme se podívat na kód.

## Implementace {#implementation}

Původní kód pro tuto inzertní tabuli se nachází v repozitáři [HQ20/contracts](https://github.com/HQ20/contracts/tree/master/contracts/classifieds). Tento repozitář již není udržován: je určen pro Solidity 0.6 a nelze jej zkompilovat s aktuálními kontrakty OpenZeppelin. Místo toho použijte jako referenci úryvky v tomto tutoriálu. Byly aktualizovány pro Solidity 0.8 a [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/5.x/) v5 a dohromady tvoří kompletní kontrakt. Mějte na paměti, že kód neprošel auditem a předtím, než do něj vložíte peníze, musíte provést vlastní hloubkovou kontrolu.

Kontrakt začíná svými importy, událostí pro logování změn stavu obchodu a odkazy na dva tokeny, se kterými pracuje. Struktura (struct), mapování (mapping), konstruktor a funkce ve zbytku tohoto tutoriálu patří do těla kontraktu.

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

  // Sem přijde kód ze zbytku tohoto tutoriálu
}
```

Základy inzertní tabule nejsou složité. Všechny inzeráty na tabuli budou jen struktura s několika poli:

```solidity
struct Trade {
  address poster;
  uint256 item;
  uint256 price;
  bytes32 status; // Otevřeno, Provedeno, Zrušeno
}
```

Takže je tu někdo, kdo inzerát zveřejňuje. Položka na prodej. Cena položky. Stav obchodu, který může být otevřený (open), provedený (executed) nebo zrušený (cancelled).

Všechny tyto obchody budou uchovávány v mapování. Protože všechno v Solidity se zdá být mapováním. A také proto, že je to pohodlné.

```solidity
mapping(uint256 => Trade) public trades;
```

Použití mapování jen znamená, že musíme vymyslet ID pro každý inzerát před jeho zveřejněním a budeme muset znát ID inzerátu, než s ním budeme moci pracovat. Existuje několik způsobů, jak se s tím vypořádat, ať už v chytrém kontraktu, nebo ve front-endu. Pokud potřebujete nějaké tipy, zeptejte se.

Dále přichází otázka, co jsou ty položky, se kterými pracujeme, a co je to za měnu, která se používá k platbě za transakci.

U položek budeme jen požadovat, aby implementovaly rozhraní [ERC-721](https://docs.openzeppelin.com/contracts/5.x/api/token/erc721), což je ve skutečnosti jen způsob reprezentace položek reálného světa na blockchainu, ačkoli to [funguje nejlépe s digitálními aktivy](https://hackernoon.com/tokenization-of-digital-assets-g0ffk3v8s). V konstruktoru specifikujeme náš vlastní kontrakt ERC-721, což znamená, že jakákoli aktiva na naší inzertní tabuli musí být předem tokenizována.

U plateb uděláme něco podobného. Většina blockchainových projektů definuje svou vlastní [ERC-20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20) kryptoměnu. Některé jiné raději používají nějakou mainstreamovou, jako je DAI. U této inzertní tabule se stačí při vytváření rozhodnout, jaká bude vaše měna. Jednoduché.

Ne každý ERC-20 token vrátí chybu (revert), když převod selže. Některé místo toho vrátí `false` a kontrakt, který tuto návratovou hodnotu ignoruje, by mohl předat položku, aniž by dostal zaplaceno. Proto kontrakt používá wrapper [`SafeERC20`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) od OpenZeppelin, který vrátí chybu při jakémkoli neúspěšném převodu.

```solidity
constructor (
  address _currencyTokenAddress, address _itemTokenAddress
) {
  currencyToken = IERC20(_currencyTokenAddress);
  itemToken = IERC721(_itemTokenAddress);
  tradeCounter = 0;
}
```

Už se k tomu blížíme. Máme inzeráty, položky k obchodu a měnu pro platby. Vytvořit inzerát znamená vložit položku do úschovy (escrow), abyste ukázali, že ji máte a že jste ji nezveřejnili dvakrát, případně na jiné tabuli.

Níže uvedený kód dělá přesně to. Vloží položku do úschovy, vytvoří inzerát a provede nějakou údržbu. Aby byl převod do úschovy úspěšný, musí prodejce nejprve povolit kontraktu `Classifieds` přesunout položku zavoláním `approve(classifiedsAddress, itemId)` (nebo `setApprovalForAll`) na kontraktu ERC-721.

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

Přijmout obchod znamená vybrat inzerát (obchod), zaplatit cenu a obdržet položku. Níže uvedený kód načte obchod. Zkontroluje, zda je k dispozici. Aktualizuje inzerát. Zaplatí za položku. Vyzvedne položku. Inzerát je označen jako provedený předtím, než se přesunou jakékoli tokeny, takže token, který zavolá zpět do kontraktu, nemůže provést stejný obchod dvakrát. Před zavoláním `executeTrade` musí kupující pomocí `approve` povolit kontraktu `Classifieds` utratit alespoň `price` tokenu měny.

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

Nakonec tu máme možnost pro prodejce odstoupit od obchodu předtím, než jej kupující přijme. V některých modelech by inzeráty byly místo toho aktivní po určitou dobu, než vyprší. Je to vaše volba, v závislosti na návrhu vašeho trhu.

Kód je velmi podobný tomu, který se používá k provedení obchodu, jen s tím rozdílem, že nedochází k výměně měny a položka se vrací zpět zadavateli inzerátu.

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

To je vše. Dostali jste se na konec implementace. Je docela překvapivé, jak kompaktní jsou některé obchodní koncepty, když jsou vyjádřeny v kódu, a toto je jeden z těch případů. Výše uvedené úryvky dohromady tvoří kompletní kontrakt.

## Závěr {#conclusion}

Inzertní tabule jsou běžnou konfigurací trhu, která se s internetem masivně rozšířila a stala se nesmírně populárním obchodním modelem s několika monopolními vítězi.

Inzertní tabule jsou také snadným nástrojem k replikaci v blockchainovém prostředí, s velmi specifickými funkcemi, které umožní vyzvat stávající giganty.

V tomto článku jsem se pokusil propojit obchodní realitu byznysu inzertních tabulí s technologickou implementací. Tyto znalosti by vám měly pomoci vytvořit vizi a plán implementace, pokud máte ty správné dovednosti.

Jako vždy, pokud se chystáte postavit něco zábavného a uvítali byste nějakou radu, prosím, [napište mi](https://github.com/alcueca)! Vždy rád pomohu.
