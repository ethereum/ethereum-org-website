---
title: "如何实现一个 ERC-721 市场"
description: "如何在去中心化分类广告板上出售代币化物品"
author: "阿尔贝托·奎斯塔·卡尼亚达"
tags: ["智能合约", "erc-721", "Solidity", "代币"]
skill: intermediate
breadcrumb: "ERC-721 市场"
lang: zh
published: 2020-03-19
source: Hackernoon
sourceUrl: https://hackernoon.com/how-to-implement-an-erc721-market-1e1a32j9
---

在本文中，我将向你展示如何为以太坊区块链编写一个类似 Craigslist 的程序。

在 Gumtree、Ebay 和 Craigslist 出现之前，分类广告板大多由软木或纸制成。学校走廊、报纸、路灯和店面里都有分类广告板。

互联网改变了这一切。能够看到特定分类广告板的人数呈指数级增长。随之而来的是，它们所代表的市场变得更加高效，并扩展到了全球规模。Ebay 是一家庞大的企业，其起源就可以追溯到这些实体分类广告板。

随着区块链的出现，这些市场将再次发生改变，让我来告诉你如何实现。

## 变现 {#monetization}

公共区块链分类广告板的商业模式将需要与 Ebay 等公司不同。

首先是[去中心化角度](/developers/docs/web2-vs-web3/)。现有平台需要维护自己的服务器。而去中心化的平台由其用户维护，因此对于平台所有者来说，运行核心平台的成本降至零。

其次是前端，即提供平台访问权限的网站或界面。这里有很多选择。平台所有者可以限制访问并强制每个人使用他们的界面，从而收取费用。平台所有者也可以决定开放访问权限（将权力交还给人民！），让任何人都能为该平台构建界面。或者，所有者可以决定在这些极端之间采取任何折中方案。

_比我更有远见的商业领袖会知道如何将其变现。我只看到这与现状不同，并且可能有利可图。_

此外，还有自动化和支付的角度。有些东西可以非常[有效地代币化](https://hackernoon.com/tokenization-of-digital-assets-g0ffk3v8s)并在分类广告板上进行交易。代币化资产在区块链中很容易转移。高度复杂的支付方式也可以在区块链中轻松实现。

我只是在这里嗅到了商机。一个无需运行服务器的分类广告板（每个用户为自己的交易支付 Gas）可以轻松实现，并且每笔交易中都可以包含复杂的支付路径。我相信有人会想出如何利用它的好主意。

我只是很乐意构建它。让我们来看看代码。

## 实现 {#implementation}

这个分类广告板的原始代码位于 [HQ20/contracts](https://github.com/HQ20/contracts/tree/master/contracts/classifieds) 仓库中。该仓库已不再维护：它针对的是 Solidity 0.6，并且无法使用当前的 OpenZeppelin 合约进行编译。请改用本教程中的代码片段作为参考。它们已针对 Solidity 0.8 和 [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/5.x/) v5 进行了更新，将它们组合在一起就构成了一个完整的合约。请注意，该代码尚未经过审计，在投入资金之前，你需要自己做好尽职调查。

合约从其导入、一个用于记录交易状态变化的事件以及对其使用的两种代币的引用开始。本教程其余部分中的结构体、映射、构造函数和函数都位于合约主体内部。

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

  // 本教程其余部分的代码放在这里
}
```

广告板的基础并不复杂。广告板中的所有广告都只是一个包含几个字段的结构体：

```solidity
struct Trade {
  address poster;
  uint256 item;
  uint256 price;
  bytes32 status; // 开启、已执行、已取消
}
```

因此，有人发布了广告。一个待售物品。物品的价格。交易的状态（可以是开放、已执行或已取消）。

所有这些交易都将保存在一个映射中。因为在 Solidity 中，似乎一切都是映射。也因为这很方便。

```solidity
mapping(uint256 => Trade) public trades;
```

使用映射只是意味着我们必须在发布广告之前为每个广告想出一个 ID，并且在对其进行操作之前，我们需要知道广告的 ID。在智能合约或前端中，有多种方法可以处理这个问题。如果你需要一些指导，请随时提问。

接下来是我们要处理的物品是什么，以及用于支付交易的货币是什么的问题。

对于物品，我们只要求它们实现 [ERC-721](https://docs.openzeppelin.com/contracts/5.x/api/token/erc721) 接口，这实际上只是在区块链中表示现实世界物品的一种方式，尽管它[最适合数字资产](https://hackernoon.com/tokenization-of-digital-assets-g0ffk3v8s)。我们将在构造函数中指定我们自己的 ERC-721 合约，这意味着我们分类广告板中的任何资产都需要事先进行代币化。

对于支付，我们将采取类似的做法。大多数区块链项目都定义了自己的 [ERC-20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20) 加密货币。其他一些项目则更喜欢使用像 DAI 这样的主流加密货币。在这个分类广告板中，你只需要在构造时决定你的货币是什么。很简单。

并非每个 ERC-20 代币在转账失败时都会回退（revert）。有些代币会返回 `false`，而忽略该返回值的合约可能会在没有收到付款的情况下交出物品。这就是为什么该合约使用 OpenZeppelin 的 [`SafeERC20`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) 包装器，它会在任何转账失败时回退。

```solidity
constructor (
  address _currencyTokenAddress, address _itemTokenAddress
) {
  currencyToken = IERC20(_currencyTokenAddress);
  itemToken = IERC721(_itemTokenAddress);
  tradeCounter = 0;
}
```

我们快完成了。我们有了广告、用于交易的物品和用于支付的货币。制作广告意味着将物品放入托管中，以表明你拥有该物品，并且你没有将其发布两次（可能在不同的广告板上）。

下面的代码正是这样做的。将物品放入托管，创建广告，并进行一些清理工作。为了成功转账到托管中，卖家必须首先通过在 ERC-721 合约上调用 `approve(classifiedsAddress, itemId)`（或 `setApprovalForAll`），允许 `Classifieds` 合约移动该物品。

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

接受交易意味着选择一个广告（交易），支付价格，接收物品。下面的代码检索一笔交易。检查它是否可用。更新广告。为物品付款。检索物品。在任何代币移动之前，广告被标记为已执行，因此回调到合约的代币无法执行同一笔交易两次。在调用 `executeTrade` 之前，买家必须通过 `approve` 授权 `Classifieds` 合约花费至少 `price` 的货币代币。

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

最后，我们为卖家提供了一个选项，可以在买家接受交易之前退出交易。在某些模型中，广告会在过期前存活一段时间。这取决于你的市场设计，由你来选择。

该代码与用于执行交易的代码非常相似，只是没有货币易手，并且物品会退还给广告发布者。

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

就是这样。你已经看完了实现的最后部分。令人惊讶的是，一些商业概念在用代码表达时是如此紧凑，这就是其中一个例子。将上面的代码片段组合在一起，就是完整的合约。

## 结论 {#conclusion}

分类广告板是一种常见的市场配置，随着互联网的发展而大规模扩展，成为一种非常受欢迎的商业模式，并产生了一些垄断性的赢家。

分类广告板碰巧也是一种很容易在区块链环境中复制的工具，其非常具体的特性将使挑战现有巨头成为可能。

在本文中，我尝试将分类广告板业务的商业现实与技术实现联系起来。如果你具备相应的技能，这些知识应该能帮助你制定愿景和实施路线图。

一如既往，如果你打算构建任何有趣的东西并希望得到一些建议，请[给我留言](https://github.com/alcueca)！我总是很乐意提供帮助。
