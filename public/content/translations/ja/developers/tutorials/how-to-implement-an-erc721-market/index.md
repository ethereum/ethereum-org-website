---
title: "ERC-721マーケットの実装方法"
description: "分散型クラシファイド掲示板でトークン化されたアイテムを販売する方法"
author: "アルベルト・クエスタ・カニャーダ"
tags:
  - スマート・コントラクト
  - ERC-721
  - Solidity
  - トークン
skill: intermediate
breadcrumb: "ERC-721マーケット"
lang: ja
published: 2020-03-19
source: Hackernoon
sourceUrl: https://hackernoon.com/how-to-implement-an-erc721-market-1e1a32j9
---

この記事では、イーサリアムブロックチェーン向けにCraigslistをコーディングする方法を紹介します。

Gumtree、Ebay、Craigslistが登場する前、クラシファイド（案内掲示板）は主にコルクや紙で作られていました。学校の廊下、新聞、街灯、店頭などにクラシファイド掲示板がありました。

インターネットの登場により、すべてが変わりました。特定のクラシファイド掲示板を見ることができる人の数は、何桁も増えました。それに伴い、それらが代表する市場ははるかに効率的になり、世界規模に拡大しました。Ebayは、これらの物理的なクラシファイド掲示板を起源とする巨大なビジネスです。

ブロックチェーンにより、これらの市場は再び変化しようとしています。その方法を紹介しましょう。

## 収益化 {#monetization}

パブリックなブロックチェーンのクラシファイド掲示板のビジネスモデルは、Ebayなどの企業のものとは異なる必要があります。

まず、[分散化の観点](/developers/docs/web2-vs-web3/)があります。既存のプラットフォームは独自のサーバーを維持する必要があります。分散型プラットフォームはユーザーによって維持されるため、プラットフォームの所有者にとってコアプラットフォームの運用コストはゼロになります。

次に、プラットフォームへのアクセスを提供するウェブサイトやインターフェースであるフロントエンドがあります。ここには多くの選択肢があります。プラットフォームの所有者はアクセスを制限し、全員に自社のインターフェースの使用を強制して手数料を請求することができます。また、アクセスを開放し（人々に力を！）、誰でもプラットフォームへのインターフェースを構築できるようにすることもできます。あるいは、これらの極端なアプローチの中間を選択することもできます。

_私よりも先見の明があるビジネスリーダーなら、これを収益化する方法を知っているでしょう。私にわかるのは、これが現状とは異なり、おそらく利益を生むだろうということだけです。_

さらに、自動化と支払いの観点もあります。一部のものは非常に[効果的にトークン化](https://hackernoon.com/tokenization-of-digital-assets-g0ffk3v8s)され、クラシファイド掲示板で取引される可能性があります。トークン化された資産は、ブロックチェーン上で簡単に送金できます。非常に複雑な支払い方法も、ブロックチェーン上で簡単に実装できます。

私はここにビジネスチャンスの匂いを感じているだけです。運用するサーバーがない（各ユーザーが自身のトランザクションのガスを支払う）クラシファイド掲示板は、各トランザクションに複雑な支払い経路を含めて簡単に実装できます。これを何に使うかについて、きっと誰かがアイデアを思いつくでしょう。

私はただ構築することを楽しんでいます。それでは、コードを見てみましょう。

## 実装 {#implementation}

このクラシファイド掲示板の元のコードは、[HQ20/contracts](https://github.com/HQ20/contracts/tree/master/contracts/classifieds)リポジトリにあります。そのリポジトリはもはやメンテナンスされていません。Solidity 0.6を対象としており、現在のOpenZeppelinのコントラクトではコンパイルできません。代わりに、このチュートリアルのスニペットを参考にしてください。これらはSolidity 0.8および[OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/5.x/) v5向けに更新されており、すべてを組み合わせることで完全なコントラクトになります。コードは監査されていないため、資金を投入する前に独自のデューデリジェンスを行う必要があることに注意してください。

コントラクトは、インポート、取引ステータスの変更をログに記録するイベント、および連携する2つのトークンへの参照から始まります。このチュートリアルの残りの部分にある構造体、マッピング、コンストラクタ、および関数はすべて、コントラクトの本体内に記述されます。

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

  // このチュートリアルの残りのコードはここに入ります
}
```

掲示板の基本は複雑ではありません。掲示板のすべての広告は、いくつかのフィールドを持つ単なる構造体になります。

```solidity
struct Trade {
  address poster;
  uint256 item;
  uint256 price;
  bytes32 status; // オープン、実行済み、キャンセル済み
}
```

つまり、広告を投稿する人がいます。販売するアイテム。アイテムの価格。取引のステータス（オープン、実行済み、またはキャンセル済み）です。

これらの取引はすべてマッピングに保持されます。Solidityではすべてがマッピングであるように思えるからです。また、それが便利だからです。

```solidity
mapping(uint256 => Trade) public trades;
```

マッピングを使用するということは、投稿する前に各広告のIDを決定する必要があり、操作する前に広告のIDを知る必要があることを意味します。スマート・コントラクトまたはフロントエンドのいずれかでこれに対処する複数の方法があります。ヒントが必要な場合はお尋ねください。

次に、私たちが扱うこれらのアイテムとは何か、そしてトランザクションの支払いに使用されるこの通貨とは何かという疑問が生じます。

アイテムについては、[ERC-721](https://docs.openzeppelin.com/contracts/5.x/api/token/erc721)インターフェースを実装することだけを求めます。これは、[デジタル資産で最もよく機能します](https://hackernoon.com/tokenization-of-digital-assets-g0ffk3v8s)が、実際には現実世界のアイテムをブロックチェーン上で表現するための単なる方法です。コンストラクタで独自のERC-721コントラクトを指定します。つまり、クラシファイド掲示板のすべての資産は事前にトークン化されている必要があります。

支払いについても、同様のことを行います。ほとんどのブロックチェーンプロジェクトは、独自の[ERC-20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20)暗号資産を定義しています。DAIのような主流のものを使用することを好むプロジェクトもあります。このクラシファイド掲示板では、構築時に通貨を何にするかを決定するだけです。簡単です。

すべてのERC-20トークンが、送金に失敗したときにリバートするわけではありません。代わりに`false`を返すものもあり、その戻り値を無視するコントラクトは、支払いを受け取らずにアイテムを引き渡してしまう可能性があります。そのため、このコントラクトでは、送金に失敗した際にリバートするOpenZeppelinの[`SafeERC20`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20)ラッパーを使用しています。

```solidity
constructor (
  address _currencyTokenAddress, address _itemTokenAddress
) {
  currencyToken = IERC20(_currencyTokenAddress);
  itemToken = IERC721(_itemTokenAddress);
  tradeCounter = 0;
}
```

目標に近づいてきました。広告、取引するアイテム、そして支払い用の通貨が揃いました。広告を作成するということは、アイテムをエスクローに入れ、あなたがそれを所有していること、そしておそらく別の掲示板で二重に投稿していないことの両方を示すことを意味します。

以下のコードはまさにそれを行います。アイテムをエスクローに入れ、広告を作成し、いくつかの管理作業を行います。エスクローへの送金を成功させるには、売り手はまずERC-721コントラクトで`approve(classifiedsAddress, itemId)`（または`setApprovalForAll`）を呼び出して、`Classifieds`コントラクトがアイテムを移動できるように許可する必要があります。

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

取引を受け入れるということは、広告（取引）を選択し、価格を支払い、アイテムを受け取ることを意味します。以下のコードは取引を取得します。利用可能かどうかを確認します。広告を更新します。アイテムの支払いをします。アイテムを取得します。トークンが移動する前に広告は実行済みとしてマークされるため、コントラクトにコールバックするトークンが同じ取引を2回実行することはできません。`executeTrade`を呼び出す前に、買い手は`Classifieds`コントラクトが少なくとも`price`の通貨トークンを消費できるように`approve`する必要があります。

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

最後に、買い手が受け入れる前に売り手が取引から手を引くオプションがあります。一部のモデルでは、代わりに広告が一定期間有効になった後に期限切れになります。市場の設計に応じて、どちらを選択するかはあなた次第です。

コードは取引を実行するために使用されるものと非常に似ていますが、通貨のやり取りがなく、アイテムが広告の投稿者に戻る点だけが異なります。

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

これで終わりです。実装の最後までたどり着きました。一部のビジネスコンセプトがコードで表現されるとどれほどコンパクトになるかには驚かされますが、これもその1つです。上記のスニペットを組み合わせると、完全なコントラクトになります。

## 結論 {#conclusion}

クラシファイド掲示板は、インターネットとともに大規模に拡大した一般的な市場構成であり、少数の独占的な勝者を持つ非常に人気のあるビジネスモデルになりました。

クラシファイド掲示板は、ブロックチェーン環境で簡単に複製できるツールでもあり、既存の巨大企業への挑戦を可能にする非常に具体的な機能を備えています。

この記事では、クラシファイド掲示板ビジネスのビジネスの現実と技術的な実装の橋渡しを試みました。この知識は、適切なスキルを持っている場合、ビジョンと実装のロードマップを作成するのに役立つはずです。

いつものように、何か楽しいものを構築しようとしていてアドバイスが欲しい場合は、ぜひ[ご連絡ください](https://github.com/alcueca)！いつでも喜んでお手伝いします。
