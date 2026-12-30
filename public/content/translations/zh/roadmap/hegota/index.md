---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá 是计划在格拉姆斯特丹之后进行的以太坊升级。探索计划对钱包、验证者和网络进行的更改，并跟踪升级的进度。"
lang: zh
template: upgrade
---

Hegotá 是预计在[格拉姆斯特丹](/roadmap/glamsterdam/)之后进行的[以太坊](/)网络升级。它的名字结合了“Bogotá”（执行层升级，以之前的 Devcon 举办地命名）和“Heze”（共识层升级，以一颗恒星命名）。

Hegotá 的重点是使账户能够过渡到抗量子身份验证，并为验证者以后更改其签名做好准备。框架交易（Frame transactions）是计划在此次升级中推出的主要功能。首个联合执行层和共识层开发网（hegota-devnet-0）[于 2026 年 12 月 14 日启动](https://forkcast.org/calls/acdt/107/)。测试正在进行中，规范和范围的某些部分仍在确定中。

Hegotá 尚未确定主网激活日期。在 [2026 年 12 月 8 日的更新](https://blog.ethereum.org/2026/12/08/pqai-2)中，以太坊基金会主张在 2027 年第一季度发布，以便为执行层带来后量子保护。[路线图](/roadmap/)显示了来自 [Forkcast](https://forkcast.org/upgrade/hegota/) 的当前工作预估，这可能与该目标有所不同。向后量子共识签名的转换正在单独设计。

## 框架交易 {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

框架交易（EIP-8141）引入了一种交易类型，将检查授权、批准 Gas 支付和执行请求操作的步骤分离开来。

如今，大多数以太坊账户依赖于单个私钥的签名来提交交易。[账户抽象](/roadmap/account-abstraction/)已经允许用户通过智能合约和其他工具采用更灵活的钱包规则。框架交易建立在这一工作基础之上，允许账户在协议内定义如何批准交易以及如何支付费用。

这为钱包开发者提供了更大的灵活性，以支持密钥轮换、多重批准、批量处理操作以及代用户支付交易费等功能。它还为账户采用旨在抵御量子攻击的签名方案提供了一条途径。

当 Hegotá 激活时，现有的钱包和交易不会自动变得抗量子。钱包将需要支持新的交易类型和迁移机制，而依赖原始账户签名的应用程序可能需要进行更改。有关更广泛的网络过渡，请参阅[以太坊的后量子计划](https://pq.ethereum.org/plan/)。

## 其他已安排的变更 {#other-scheduled-changes}

- **后量子密钥注册（EIP-8483）**：允许具有执行层提款凭证的[验证者](/glossary/#validator)和区块构建者在未来的共识升级之前注册用于后量子身份验证的材料。注册密钥不会改变验证者或构建者当前的签名方式。
- **不再有新的 0x00 验证者（EIP-8365）**：停止使用原始的 `0x00` [提款凭证](/staking/withdrawals/)创建新的验证者。在当前的规范下，为创建此类验证者而存入的 ETH 将无法恢复。现有的 `0x00` 验证者可以继续验证、接收充值并更新其凭证。
- **信标链清理（EIP-8015）**：从信标链中移除旧的存款和 `eth1data` 字段，因为在[佩克特拉](/roadmap/pectra/)中存款已移入协议，这些字段不再需要。
- **停用账户的原始密钥（[EIP-7851](https://eips.ethereum.org/EIPS/eip-7851)）**：允许使用委托钱包代码的账户永久关闭其原始密钥发送交易的权限，同时仍然能够更新该委托。
- **限制旧签名恢复（[EIP-8151](https://eips.ethereum.org/EIPS/eip-8151)）**：更改协议的签名恢复功能（`ecrecover`）处理已迁移账户的方式，因此它们的旧密钥无法继续在应用程序中授权操作，除非该账户的代码接受该签名。某些依赖此功能的应用程序可能需要进行更改。
- **保留 EVM 指令（[EIP-8163](https://eips.ethereum.org/EIPS/eip-8163)）**：为以太坊主网之外的 EVM 网络使用的扩展保留一个指令代码。它不会为主网添加任何新行为。

[验证者签名如何保护网络](/roadmap/security/quantum-resistance/#protecting-the-network)

## Hegotá 中还有什么 {#scope}

在 [2026 年 12 月 17 日的核心开发者执行层会议](https://forkcast.org/calls/acde/251/)上，核心开发者安排了 EIP-7851、EIP-8151 和 EIP-8163，并拒绝了大多数其他候选提案，包括验证者清扫阈值提案（EIP-8148）以及来自格拉姆斯特丹安全审查的两个 EVM 更改（EIP-8455 和 EIP-8456）。其他签名验证者仍在讨论中，默认情况下不包括在内。

首个 Hegotá 开发网测试了框架交易、后量子密钥注册、信标链清理、`0x00` 验证者更改、EIP-7851 和 EIP-8151。

在 [Forkcast 上关注 Hegotá](https://forkcast.org/upgrade/hegota/)，了解最新的纳入状态和测试里程碑。计划的功能是当前的计划；在激活之前的测试期间，它们仍可能发生变化。

## FOCIL {#focil}

分叉选择强制包含列表（FOCIL，EIP-7805）此前曾被提议作为 Hegotá 的共识层主要功能，以提高[抗审查性](/roadmap/security/#censorship-resistance)。在其支持者撤回对将其纳入此次升级的支持后，核心开发者[于 2026 年 12 月 10 日拒绝将 FOCIL 纳入 Hegotá](https://forkcast.org/calls/acdc/193/)。

## 延伸阅读 {#further-reading}

- [Forkcast：Hegotá](https://forkcast.org/upgrade/hegota/) — 提案和测试里程碑的实时状态
- [Hegotá 元 EIP（EIP-8081）](https://eips.ethereum.org/EIPS/eip-8081) — 升级的技术范围
- [EIP-8141 技术规范](https://eips.ethereum.org/EIPS/eip-8141) — 框架交易
- [EIP-8483 技术规范](https://eips.ethereum.org/EIPS/eip-8483) — 后量子材料注册
- [以太坊的后量子过渡](https://pq.ethereum.org/transition/) — 计划在未来升级中进行的工作
- [以太坊路线图](/roadmap/)
