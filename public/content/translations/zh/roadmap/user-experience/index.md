---
title: "改善用户体验"
description: "对大多数人来说，使用以太坊仍然过于复杂。为了鼓励大规模采用，以太坊必须大幅降低其入门门槛——用户必须获得去中心化、无需许可和抗审查访问以太坊的好处，但它必须像使用传统的 Web2 应用程序一样顺畅。"
lang: zh
image: /images/roadmap/roadmap-ux.png
alt: "以太坊路线图"
template: roadmap
---

**使用以太坊的过程需要简化**；从管理[密钥](/glossary/#key)和[钱包](/glossary/#wallet)到发起交易。为了促进大规模采用，以太坊必须大幅提高易用性，让用户在体验无需许可和抗审查地访问以太坊的同时，获得像使用 [Web2](/glossary/#web2) 应用程序一样顺畅的体验。

## 超越助记词 {#no-more-seed-phrases}

以太坊账户由一对用于识别账户（公钥）和签署消息（私钥）的密钥保护。私钥就像一个主密码；它允许完全访问以太坊账户。对于更熟悉由银行和 Web2 应用程序代为管理账户的人来说，这是一种不同的操作方式。为了让以太坊在不依赖中心化第三方的情况下实现大规模采用，必须有一种简单、顺畅的方式，让用户能够托管自己的资产并保持对数据的控制，而无需了解公私钥密码学和密钥管理。

解决这个问题的方案是使用[智能合约](/glossary/#smart-contract)钱包与以太坊进行交互。智能合约钱包创造了在密钥丢失或被盗时保护账户的方法，提供了更好的欺诈检测和防御机会，并允许钱包获得新功能。尽管目前已经存在智能合约钱包，但它们的构建过程很笨拙，因为以太坊协议需要更好地支持它们。这种额外的支持被称为账户抽象。

<ButtonLink variant="outline-color" href="/roadmap/account-abstraction/">更多关于账户抽象的信息</ButtonLink>

改变钱包签署交易的方式也提出了一个设计问题。在升级之后，人们如何检查哪些密钥仍然控制着他们的账户？当钱包添加对[抗量子签名](/roadmap/security/quantum-resistance/#protecting-accounts)的支持时，这一点很重要。

## 适合所有人的节点 {#nodes-for-everyone}

运行[节点](/glossary/#node)的用户不必信任第三方为他们提供数据，并且他们可以快速、私密且无需许可地与以太坊[区块链](/glossary/#blockchain)进行交互。 然而，目前运行节点需要技术知识和大量的磁盘空间，这意味着许多人必须转而信任中介机构。

有几项升级将使运行节点变得更加容易，并且大大降低资源消耗。以太坊的状态预计将转移到一种新的树结构，目前在 [EIP-8297](https://eips.ethereum.org/EIPS/eip-8297) 中提议为分区二叉树，它能生成小得多的证明。此外，通过[无状态](/roadmap/statelessness)或[数据过期](/roadmap/statelessness/#data-expiry)，以太坊节点将不需要存储整个以太坊状态数据的副本，从而大幅降低硬盘空间要求。[轻节点](/developers/docs/nodes-and-clients/light-clients/)将提供运行全节点的许多好处，但可以轻松地在手机或简单的浏览器应用程序中运行。

<ButtonLink variant="outline" href="/roadmap/statelessness/">更多关于无状态的信息</ButtonLink>

有了这些升级，运行节点的门槛实际上降到了零。 用户将受益于安全、无需许可地访问以太坊，而不必牺牲其计算机或手机上明显的磁盘空间或 CPU，并且在使用应用程序时不必依赖第三方获取数据或网络访问。

## 当前进展 {#current-progress}

智能合约钱包已经可用，但需要更多升级才能使其尽可能去中心化和无需许可。EIP-4337 是一个成熟的提案，不需要对以太坊协议进行任何更改。EIP-4337 所需的主要智能合约已于 **2023 年 3 月部署**。[EIP-7702](/roadmap/pectra/7702/) 允许现有的 EOA 使用智能合约代码，已于 2025 年 5 月 7 日随佩克特拉升级上线。[框架交易](/roadmap/hegota/#frame-transactions)（[EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)）允许账户自行决定什么算作有效交易，目前定于计划中的 Bogotá 升级中进行。

**完全无状态仍处于研究阶段**，可能还需要几年时间才能实现。在实现完全无状态的道路上有几个里程碑，包括数据过期，可能会更早实现。其他路线图项目，例如新的状态树（目前在 [EIP-8297](https://eips.ethereum.org/EIPS/eip-8297) 中提议为分区二叉树）和[提议者-构建者分离](/roadmap/pbs/) 需要首先完成。

[沃克尔树](/roadmap/verkle-trees/)曾被探索用于此角色，但沃克尔树提案（[EIP-6800](https://eips.ethereum.org/EIPS/eip-6800)）目前处于停滞状态。EIP-8297 仍是草案，尚未安排进行网络升级。
