---
title: "如何實作 ERC-721 市場"
description: "如何在去中心化分類廣告板上出售代幣化物品"
author: "阿爾貝托·庫埃斯塔·卡納達"
tags:
  - 智能合約
  - erc-721
  - solidity
  - 代幣
skill: intermediate
breadcrumb: "ERC-721 市場"
lang: zh-tw
published: 2020-03-19
source: Hackernoon
sourceUrl: https://hackernoon.com/how-to-implement-an-erc721-market-1e1a32j9
---

在本文中，我將向你展示如何為以太坊區塊鏈編寫一個類似 Craigslist 的程式。

在 Gumtree、Ebay 和 Craigslist 出現之前，分類廣告板大多由軟木或紙張製成。學校走廊、報紙、路燈和店面都有分類廣告板。

這一切隨著網際網路的出現而改變。能看到特定分類廣告板的人數呈指數級增長。因此，它們所代表的市場變得更加高效，並擴展到全球規模。Ebay 是一家龐大的企業，其起源可以追溯到這些實體的分類廣告板。

隨著區塊鏈的出現，這些市場將再次發生改變，讓我來告訴你如何實現。

## 營利方式 {#monetization}

公有區塊鏈分類廣告板的商業模式將需要與 Ebay 等公司不同。

首先是[去中心化角度](/developers/docs/web2-vs-web3/)。現有平台需要維護自己的伺服器。去中心化的平台由其使用者維護，因此對於平台擁有者來說，運行核心平台的成本降至零。

其次是前端，即提供平台存取權限的網站或介面。這裡有許多選擇。平台擁有者可以限制存取權限，強制每個人使用他們的介面並收取費用。平台擁有者也可以決定開放存取權限（還權於民！），讓任何人都能為平台建立介面。或者，擁有者可以決定採取介於這兩個極端之間的任何方法。

_比我更有遠見的商業領袖會知道如何將其變現。我只看到這與現狀不同，而且可能有利可圖。_

此外，還有自動化和支付的角度。有些東西可以非常[有效地代幣化](https://hackernoon.com/tokenization-of-digital-assets-g0ffk3v8s)並在分類廣告板上交易。代幣化資產在區塊鏈中很容易轉移。高度複雜的支付方式可以輕鬆地在區塊鏈中實作。

我只是在這裡嗅到了商機。一個無需運行伺服器的分類廣告板（每個使用者為自己的交易支付燃料）可以輕鬆實作，並且每筆交易中都包含複雜的支付路徑。我相信有人會想出如何利用它的好主意。

我只是很樂意建置它。讓我們來看看程式碼。

## 實作 {#implementation}

這個分類廣告板的原始程式碼位於 [HQ20/contracts](https://github.com/HQ20/contracts/tree/master/contracts/classifieds) 儲存庫中。該儲存庫已不再維護：它針對 Solidity 0.6，且無法針對目前的 OpenZeppelin Contracts 進行編譯。請改用本教學中的程式碼片段作為參考。它們已針對 Solidity 0.8 和 [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/5.x/) v5 進行了更新，將它們組合在一起就構成了完整的合約。請注意，該程式碼尚未經過稽核，在投入資金之前，你需要自行進行盡職調查。

合約從其匯入、一個用於記錄交易狀態變更日誌的事件，以及對其運作的兩個代幣的參考開始。本教學其餘部分中的結構、對映、建構函式和函式都位於合約主體內。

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

  // 本教學其餘部分的程式碼放在這裡
}
```

廣告板的基礎並不複雜。廣告板中的所有廣告都只是一個包含幾個欄位的結構：

```solidity
struct Trade {
  address poster;
  uint256 item;
  uint256 price;
  bytes32 status; // 開啟、已執行、已取消
}
```

因此，有人發布了廣告。一個待售物品。物品的價格。交易的狀態，可以是開放、已執行或已取消。

所有這些交易都將保存在一個對映中。因為 Solidity 中的一切似乎都是對映。也因為它很方便。

```solidity
mapping(uint256 => Trade) public trades;
```

使用對映只是意味著我們必須在發布每個廣告之前為其想出一個 ID，並且我們需要知道廣告的 ID 才能對其進行操作。在智能合約或前端中有多種處理此問題的方法。如果你需要一些指引，請隨時提問。

接下來的問題是，我們處理的這些物品是什麼，以及用於支付交易的這種貨幣是什麼。

對於物品，我們只要求它們實作 [ERC-721](https://docs.openzeppelin.com/contracts/5.x/api/token/erc721) 介面，這實際上只是在區塊鏈中表示現實世界物品的一種方式，儘管它[最適合數位資產](https://hackernoon.com/tokenization-of-digital-assets-g0ffk3v8s)。我們將在建構函式中指定我們自己的 ERC-721 合約，這意味著我們分類廣告板中的任何資產都需要事先代幣化。

對於支付，我們將做類似的事情。大多數區塊鏈專案都定義了自己的 [ERC-20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20) 加密貨幣。其他一些專案則更喜歡使用像 DAI 這樣的主流加密貨幣。在這個分類廣告板中，你只需要在建構時決定你的貨幣是什麼。很簡單。

並非每個 ERC-20 代幣在轉帳失敗時都會還原。有些代幣會傳回 `false`，而忽略該傳回值的合約可能會在沒有收到付款的情況下交出物品。這就是為什麼合約使用 OpenZeppelin 的 [`SafeERC20`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) 包裝器，它會在任何轉帳失敗時還原。

```solidity
constructor (
  address _currencyTokenAddress, address _itemTokenAddress
) {
  currencyToken = IERC20(_currencyTokenAddress);
  itemToken = IERC721(_itemTokenAddress);
  tradeCounter = 0;
}
```

我們快完成了。我們有了廣告、交易物品和支付貨幣。製作廣告意味著將物品放入託管中，以表明你擁有它，並且你沒有將其發布兩次（可能在不同的廣告板上）。

下面的程式碼正是這樣做的。將物品放入託管中，建立廣告，並進行一些清理工作。為了成功轉移到託管中，賣家必須首先透過在 ERC-721 合約上呼叫 `approve(classifiedsAddress, itemId)`（或 `setApprovalForAll`），允許 `Classifieds` 合約移動物品。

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

接受交易意味著選擇一個廣告（交易），支付價格，接收物品。下面的程式碼擷取一筆交易。檢查它是否可用。更新廣告。支付物品。擷取物品。在任何代幣移動之前，廣告會被標記為已執行，因此回呼合約的代幣無法執行同一筆交易兩次。在呼叫 `executeTrade` 之前，買家必須 `approve` `Classifieds` 合約，以花費至少 `price` 的貨幣代幣。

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

最後，我們為賣家提供了一個選項，讓他們可以在買家接受交易之前退出交易。在某些模型中，廣告會在到期前存活一段時間。這取決於你的市場設計。

該程式碼與用於執行交易的程式碼非常相似，只是沒有貨幣易手，並且物品會退還給廣告發布者。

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

就是這樣。你已經完成了實作的最後部分。令人驚訝的是，某些商業概念在用程式碼表達時是如此簡潔，這就是其中一個例子。將上面的程式碼片段組合在一起，就是完整的合約。

## 結論 {#conclusion}

分類廣告板是一種常見的市場配置，隨著網際網路的發展而大規模擴展，成為一種非常受歡迎的商業模式，並產生了少數壟斷性的贏家。

分類廣告板碰巧也是一種很容易在區塊鏈環境中複製的工具，其非常具體的特徵將使挑戰現有巨頭成為可能。

在本文中，我嘗試將分類廣告板業務的商業現實與技術實作橋接起來。如果你具備合適的技能，這些知識應該能幫助你建立願景和實作路線圖。

一如既往，如果你打算建置任何有趣的東西並希望獲得一些建議，請[留言給我](https://github.com/alcueca)！我總是很樂意提供幫助。
