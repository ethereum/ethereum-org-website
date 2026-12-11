---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá 是计划在格拉姆斯特丹之后进行的以太坊升级。了解框架交易（它允许账户采用新的签名类型）以及目前已安排的其他变更。"
lang: zh
template: upgrade
---

Hegotá 是预计在[格拉姆斯特丹](/roadmap/glamsterdam/)之后进行的[以太坊](/)网络升级。它的名字由“Bogotá”（执行层升级，以之前的一届 Devcon 举办地命名）和“Heze”（共识层升级，以一颗恒星命名）组合而成。

Hegotá 处于早期规划阶段。目前已安排包含四项变更，以框架交易为主，但完整范围和激活日期尚未决定。

在 [12 月 8 日的更新](https://blog.ethereum.org/2026/12/08/pqai-2)中，以太坊基金会表示倾向于将 2027 年第一季度定为 Hegotá 在主网的目标，从而为以太坊的执行层带来后量子保护。一项关于在同一季度为共识层提供后量子保护的独立提案仍在开发中。这些都是目标，而非已确认的激活日期。

## 框架交易 {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

框架交易（EIP-8141）允许 [账户](/glossary/#account) 自行决定什么才算作有效的交易，而不是由协议坚持使用一种固定的签名方案。

如今，每笔交易的授权方式都是相同的：来自一个密钥的一个签名。[智能合约账户](/roadmap/account-abstraction/) 通过将交易路由到额外的基础设施来绕过这一限制，但这会消耗 Gas，并增加可能发生故障的活动部件。

框架交易将检查过程转移到账户本身。账户运行自己的验证逻辑，因此目前需要额外基础设施才能实现的功能——社交恢复、支出限制、需要多次批准、让其他人代付 Gas——都变成了协议直接支持的功能。

因为账户可以选择自己的规则，它也可以选择一种量子计算机无法破解的签名方案。这使其成为迈向 [抗量子计算](/roadmap/security/#quantum-resistance) 以及更好钱包的一步。

## 其他已安排的变更 {#other-scheduled-changes}

- **后量子密钥注册（EIP-8483）**：允许[验证者](/glossary/#validator)和区块构建者在未来切换到后量子签名之前注册一个抗量子公钥。注册密钥本身不会激活任何内容。
- **不再新增 0x00 验证者（EIP-8365）**：停止使用原始的 `0x00` [提款凭证](/staking/withdrawals/)创建新的验证者。升级后，原本会创建此类验证者的存款将不再创建验证者，核心开发者[同意其 ETH 将被销毁](https://forkcast.org/calls/acdc/193/)。现有的 `0x00` 验证者继续工作，并且仍然可以更新其凭证。
- **信标链清理（EIP-8015）**：从信标链中移除旧的存款和 `eth1data` 字段，因为自[佩克特拉](/roadmap/pectra/)升级中存款移入协议后，这些字段已不再需要。

## Hegotá 中还有什么 {#scope}

完整范围尚未决定。核心开发者[目标是在 2026 年 12 月最终确定](https://forkcast.org/calls/acde/250/)。有关各项提案的状态，请参阅以下资源。

目前考虑包含的提案包括 EIP-3298、EIP-4758、EIP-5920、EIP-7668、EIP-7709、EIP-7906、EIP-7979、EIP-8077、EIP-8116、EIP-8131、EIP-8148、EIP-8151、EIP-8163、EIP-8250、EIP-8253、EIP-8272、EIP-8279、EIP-8298 和 EIP-8360。被考虑意味着客户端团队正在评估一项提案，并不代表它一定会在 Hegotá 中发布。

## 核心提案：FOCIL {#focil}

分叉选择强制包含列表（FOCIL，或 EIP-7805）曾被提议作为 Hegotá 共识层的重头戏。在其支持者撤回支持后，核心开发者[于 2026 年 12 月 10 日拒绝在 Hegotá 中加入 FOCIL](https://forkcast.org/calls/acdc/193/)，因此它不再是本次升级的一部分。

FOCIL 关乎[抗审查性](/roadmap/security/#censorship-resistance)：确保有效的交易能够进入区块，即使构建区块的人更愿意将其排除在外。它将把这个决定分散给许多验证者。委员会将各自提出一个应该包含的交易列表，而协议的规则将迫使区块构建者遵守这些列表。

## 延伸阅读 {#further-reading}

- [Forkcast：Hegotá](https://forkcast.org/upgrade/hegota) — 每项提案的实时状态
- [Hegotá 元 EIP（EIP-8081）](https://eips.ethereum.org/EIPS/eip-8081)
- [EIP-8141 技术规范](https://eips.ethereum.org/EIPS/eip-8141)
- [EIP-8483 技术规范](https://eips.ethereum.org/EIPS/eip-8483)
- [EIP-7805 技术规范](https://eips.ethereum.org/EIPS/eip-7805)
- [以太坊路线图](/roadmap/)
