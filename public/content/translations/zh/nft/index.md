---
title: "非同质化代币 (NFT)"
metaTitle: "什么是 NFT？含义、示例以及 NFT 是如何工作的"
description: "了解非同质化代币 (NFT) 在以太坊上是如何工作的，拥有 NFT 意味着什么，以及如何检查代币、其元数据和随之而来的权利。"
lang: zh
template: use-cases
sidebarDepth: 2
image: /images/infrastructure_transparent.png
alt: "通过全息图显示的以太坊徽标。"
summaryPoints:
  - "NFT 是一种独特的代币，可以代表门票或收藏品等物品。"
  - "你可以检查谁在以太坊上持有某个代币。"
  - "代币附带的权利取决于项目的条款。"
---

## 什么是 NFT？ {#what-are-nfts}

NFT（非同质化代币）是一种你可以将其与其他代币区分开来的数字代币。想象一下同一场演出的两张音乐会门票。一张是 A1 座位，另一张是 B4 座位。即使它们的价格相同，交换它们也会改变你的座位。

相比之下，一个 [ETH](/glossary/#ether) 可以与另一个 ETH 互换。这种属性被称为**同质化**。

<VideoWatch slug="learn-nfts-and-defi" />

## 当你购买 NFT 时，你拥有什么？ {#internet-of-assets}

在以太坊上，你可以检查哪个地址持有某个代币。对于门票，组织者决定哪些代币可以入场。对于艺术品，拥有代币并不自动赋予你版权或出售印刷品的许可。在使用作品之前，请检查许可证。

### 你可以验证什么？ {#nft-comparison}

| 问题 | 在哪里检查 |
| --- | --- |
| 这是哪个 ERC-721 代币？ | 检查网络、合约地址和代币 ID。不同的合约可以使用相同的 ID。 |
| 谁发行了它？ | 将合约地址与创作者或组织者发布的地址进行比较。任何人都可以复制收藏品名称。 |
| 艺术品在哪里？ | 代币元数据可能包含图像或指向存储在其他地方的文件。即使代币保留在以太坊上，文件也可能变得不可用。 |
| 我可以转账它吗？ | 检查合约规则以及发行人对使用该物品施加的任何限制。 |

## NFT 有什么用途？ {#nft-use-cases}

NFT 可用于许多事物，包括：

- 证明你参加了某个活动
- 证明你完成了一门课程
- 游戏中的可拥有物品
- 数字艺术
- 将[现实世界资产](/real-world-assets/)代币化
- 证明你的在线身份
- 限制对内容的访问
- 票务
- 去中心化的互联网域名
- [去中心化金融 (DeFi)](/glossary/#defi)中的抵押品

也许你是一位艺术家，希望使用 NFT 分享自己的作品，而不想失去控制权并将利润牺牲给中间商。你可以创建一个新合约，并指定 NFT 的数量、它们的属性以及指向某个特定艺术品的链接。作为艺术家，**你可以将你应该获得的版税编程到智能合约中**（例如，每次转账 NFT 时，将销售价格的 5% 转账给合约所有者）。你还可以随时证明是你创建了这些 NFT，因为你拥有部署该合约的[钱包](/glossary/#wallet)。你的买家可以轻松证明他们拥有你收藏中的**正版 NFT**，因为他们的钱包[地址](/glossary/#address)与你智能合约中的代币相关联。他们可以在整个以太坊生态系统中使用它，并对其真实性充满信心。

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
  <div>探索、购买或创建你自己的 NFT 艺术品/收藏品……</div>
  <ButtonLink href="/apps/categories/collectibles">
    探索 NFT 艺术品
  </ButtonLink>
</AlertContent>
</Alert>

或者考虑一张体育赛事的门票。正如**活动组织者可以选择出售多少张门票**一样，NFT 的创建者也可以决定存在多少个副本。有时这些是完全相同的副本，例如 5000 张普通门票。有时会铸造几个非常相似但每个都略有不同的副本，例如带有指定座位的门票。这些门票可以点对点买卖，无需向票务代理商付费，并且买家始终可以通过检查合约地址来确保门票的真实性。

在 ethereum.org 上，**NFT 用于证明人们对我们的 GitHub 存储库做出了有意义的贡献**（对网站进行编程、编写或修改文章……）、翻译了我们的内容或参加了我们的社区电话会议，我们甚至拥有自己的 NFT 域名。如果你对 ethereum.org 做出贡献，你可以申领一个 [POAP](/glossary/#poap) NFT。一些加密货币聚会已将 POAP 用作门票。[了解有关贡献的更多信息](/contributing/#poap)。你还可以探索我们的 [ethereum.org 收藏品](/collectibles/)页面，查看社区成就 NFT。

![ethereum.org POAP](./poap.png)

本网站还有一个由 NFT 提供支持的备用域名：**ethereum.eth**。我们的 `.org` 地址由域名系统 (DNS) 提供商集中管理，而 ethereum`.eth` 则是通过以太坊域名服务 (ENS) 在以太坊上注册的。并且它由我们拥有和管理。[查看我们的 ENS 记录](https://app.ens.domains/name/ethereum.eth)

[了解有关 ENS 的更多信息](https://app.ens.domains)

<Divider />

## NFT 是如何工作的？ {#how-nfts-work}

与以太坊区块链上的任何数字物品一样，NFT 是通过一种称为“智能合约”的基于以太坊的特殊计算机程序创建的。这些合约遵循某些规则，例如 [ERC-721](/glossary/#erc-721) 或 [ERC-1155](/glossary/#erc-1155) 标准，这些标准决定了合约可以做什么。

NFT 智能合约可以做几件关键的事情：

- **创建 NFT：** 它可以制作新的 NFT。
- **分配所有权：** 它通过将 NFT 链接到特定的以太坊地址来跟踪谁拥有哪些 NFT。
- **为每个 NFT 分配一个 ID：** 每个 NFT 都有一个使其独一无二的编号。此外，通常还会附加一些信息（元数据），描述该 NFT 代表什么。

当有人“创建”或“铸造”一个 NFT 时，他们基本上是在告诉智能合约赋予他们特定 NFT 的所有权。这些信息安全且公开地存储在区块链中。

此外，合约的创建者可以添加额外的规则。他们可能会限制某种 NFT 的制作数量，或者决定每当 NFT 易手时，他们应该获得一小笔版税。

### NFT 安全性 {#nft-security}

以太坊的安全性来自[权益证明 (PoS)](/glossary/#pos)。该系统旨在从经济上抑制恶意行为，使以太坊具有防篡改性。这就是 NFT 成为可能的原因。一旦包含你的 NFT 交易的[区块](/glossary/#block)[已最终确定](/glossary/#finality)，攻击者将需要花费数百万 ETH 才能更改它。任何运行以太坊软件的人都能立即检测到对 NFT 的不诚实篡改，而作恶者将受到经济惩罚并被驱逐。

与 NFT 相关的安全问题通常与网络钓鱼诈骗、智能合约漏洞或用户错误（例如无意中暴露私钥）有关，因此良好的钱包安全性对 NFT 所有者至关重要。

<ButtonLink href="/security/ethereum/">
  了解有关安全性的更多信息
</ButtonLink>

## 延伸阅读 {#further-reading}

- [NFT 初学者指南](https://linda.mirror.xyz/df649d61efb92c910464a4e74ae213c4cab150b9cbcc4b7fb6090fc77881a95d) – _Linda Xie，2020 年 1 月_
- [Etherscan NFT 追踪器](https://etherscan.io/nft-top-contracts)
- [Blockscout NFT 追踪器](https://eth.blockscout.com/tokens?type=ERC-721,ERC-1155,ERC-404)
- [ERC-721 代币标准](/developers/docs/standards/tokens/erc-721/)
- [ERC-1155 代币标准](/developers/docs/standards/tokens/erc-1155/)
- [NFT 标准维基](https://nft-standards.gitbook.io/nft-standards-wiki)
## 其他资源 {#other-resources}

- [NFTScan](https://nftscan.com/)

<Divider />

<QuizWidget quizKey="nfts" />
