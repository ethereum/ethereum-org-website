---
title: "Hegotá：从一次升级到多次升级"
metaTitle: "Hegotá：修订后的 Heze、Izar 和 Bogotá 计划"
description: "Hegotá 最初是结合 Heze 和 Bogotá 的单次以太坊升级计划。了解核心开发者为何将这项工作分开，以及 Heze、Izar 和 Bogotá 各自计划带来的变化。"
lang: zh
template: upgrade
---

Hegotá 最初计划为结合 Heze 和 Bogotá 的单次[以太坊](/)网络升级。2026 年 12 月 29 日，核心开发者[同意将验证者密钥注册与框架交易（frame transactions）分开](https://forkcast.org/calls/acde/252/)，以便验证者可以率先过渡。修订后的计划包括 Heze 及其执行层配套升级，随后是 Izar，最后是 Bogotá。

“Hegotá”这个名字结合了“Heze”（共识层升级，以一颗恒星命名）和“Bogotá”（执行层升级，以之前的 Devcon 举办地命名）。它现在描述的是最初的计划，而不是即将到来的网络激活。所有这些升级都将在[格拉姆斯特丹](/roadmap/glamsterdam/)之后进行，格拉姆斯特丹计划于 2027 年 1 月 26 日在主网激活。

## 修订后的计划 {#stages}

1. **Heze 及其执行层配套升级**：允许验证者和区块构建者[注册后量子密钥](#heze)。配套分叉尚未命名。尚未确定主网日期：[Forkcast](https://forkcast.org/upgrade/heze/) 预计 2027 年第一季度为工作预估，而非最终决定。
2. **Izar**：通过名为 PQ Orbit 的过渡设计[将验证者过渡到后量子签名](/roadmap/security/quantum-resistance/#timeline)。它可能仅更改共识层。尚未确定主网日期：[Forkcast](https://forkcast.org/upgrade/izar/) 同样预计在 Heze 之后的 2027 年第一季度为工作预估。
3. **Bogotá**：为执行层带来[框架交易](#frame-transactions)及相关的账户更改。在 12 月 29 日的会议上，核心开发者将 2027 年第一季度末或第二季度初作为工作目标。这不是一个确定的日期。预计会有相应的共识层升级，但其名称和内容尚未确定。

## 计划对 Heze 及其配套升级进行的更改 {#heze}

后量子密钥注册（EIP-8483）需要在两层都进行更改，并且是计划用于执行层配套升级的唯一 EIP。其他更改都在共识层上。

- **后量子密钥注册（[EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)）**：为[验证者](/glossary/#validator)和区块构建者提供一种在需要之前注册后量子密钥的方法。这是准备工作，而不是转换本身：注册密钥不会改变任何人当前的签名方式。
- **不再有新的 0x00 验证者（[EIP-8365](https://eips.ethereum.org/EIPS/eip-8365)）**：停止存款使用原始的 `0x00` [提款凭证](/developers/docs/consensus-mechanisms/pos/withdrawal-credentials/)创建新的验证者。该规则在处理存款时适用，因此它也涵盖了升级激活时仍在等待的存款。在当前的规范下，被拒绝存款中的 ETH 将无法恢复。现有的 `0x00` 验证者不受影响：他们可以继续验证、接收充值并切换到执行层提款凭证。
- **信标链清理（[EIP-8015](https://eips.ethereum.org/EIPS/eip-8015)）**：从信标链中移除旧的存款和 `eth1data` 字段，因为在[佩克特拉](/roadmap/pectra/)中存款已移入协议，这些字段不再需要。

### 谁来注册密钥 {#registration}

涉及两个角色，他们可以是不同的人：

- <strong>运营者</strong>运行验证者，并准备新的后量子密钥。
- <strong>提款地址控制者</strong>授权注册。它必须从验证者提款凭证中的地址发送。

具有 `0x01` 或 `0x02` 提款凭证的验证者可以注册。仍然具有 `0x00` 凭证的验证者必须首先切换到执行层提款凭证。

未注册的验证者会发生什么由 Izar 决定，而不是 Heze。[当前的 Izar 草案（EIP-8558）](https://eips.ethereum.org/EIPS/eip-8558)仅在验证者具有已最终确定的注册或有效合并到另一个验证者时，才保持其活跃状态。其他验证者将被退出。具有 `0x00` 凭证的已退出验证者没有提款地址，因此其资金将保持锁定状态。注册截止日期和延迟注册的规则仍在讨论中。

注册尚未上线。[查看验证者通知](/staking/#validator-notice)。

## 计划纳入 Bogotá 的框架交易 {#frame-transactions}

<EipTag upgrade="bogota" id={8141} />

框架交易（EIP-8141）引入了一种交易类型，将检查授权、批准 Gas 支付和执行请求操作的步骤分离开来。

如今，大多数以太坊账户依赖于单个私钥的签名来提交交易。[账户抽象](/roadmap/account-abstraction/)已经允许用户通过智能合约和其他工具采用更灵活的钱包规则。框架交易建立在这一工作基础之上，允许账户在协议内定义如何批准交易以及如何支付费用。

这为钱包开发者提供了更大的灵活性，以支持密钥轮换、多重批准、批量处理操作以及代用户支付交易费等功能。它还为账户采用旨在抵御量子攻击的签名方案提供了一条途径。

当 Bogotá 激活时，现有的钱包和交易不会自动变得抗量子。账户必须选择加入，钱包需要支持新的交易类型和迁移机制，而依赖原始账户签名的应用程序可能需要进行更改。有关更广泛的网络过渡，请参阅[以太坊的后量子计划](https://pq.ethereum.org/plan/)。

## 计划纳入 Bogotá 的其他变更 {#other-scheduled-changes}

采用新的签名类型和停用旧密钥是分开的步骤。账户的原始密钥可用于交易和检查签名的合约中，每条路径都有自己的提案。

- **停用账户的原始密钥（[EIP-7851](https://eips.ethereum.org/EIPS/eip-7851)）**：允许使用委托钱包代码的账户永久关闭其原始密钥发送交易的权限，同时仍然能够更新该委托。
- **限制旧签名恢复（[EIP-8151](https://eips.ethereum.org/EIPS/eip-8151)）**：更改协议的签名恢复功能（`ecrecover`）处理已迁移账户的方式，因此它们的旧密钥无法继续在依赖它的应用程序中授权操作。具有自己签名验证代码的合约不包括在内，需要单独注意。
- **保留 EVM 指令（[EIP-8163](https://eips.ethereum.org/EIPS/eip-8163)）**：为以太坊主网之外的 EVM 网络使用的扩展保留一个指令代码。它不会为主网添加任何新行为。

另一项提案 VOUCH（[EIP-8565](https://eips.ethereum.org/EIPS/eip-8565)）将允许已迁移的账户为仅接受 `ecrecover` 的合约授权单一签名。它正在开发网上进行测试，但尚未确认用于升级。

### SELFDESTRUCT 会发生什么 {#selfdestruct}

此更改不会移除 `SELFDESTRUCT`。核心开发者[放弃了在此次升级中停用它](https://forkcast.org/calls/acde/252/)（EIP-4758）的计划。相反，[EIP-8141 草案](https://eips.ethereum.org/EIPS/eip-8141)添加了一条更窄的规则，该规则尚未生效：如果发送框架交易的账户调用 `SELFDESTRUCT`，它将保留其随机数、代码和存储，而其余额仍将流向受益人。其他所有账户的行为将与今天一样。

## 范围决定与测试 {#scope}

较旧的来源仍然将 Hegotá 描述为一次升级，包括在 12 月 29 日决定之前的 [Hegotá 元 EIP（EIP-8081）](https://eips.ethereum.org/EIPS/eip-8081)。如果它们与[修订后的计划](#stages)有所不同，则以核心开发者会议的最新内容为准。Forkcast 现在将 [Heze](https://forkcast.org/upgrade/heze/)、[Izar](https://forkcast.org/upgrade/izar/) 和 [Bogotá](https://forkcast.org/upgrade/bogota/) 作为单独的升级进行跟踪。

在 [2026 年 12 月 17 日的核心开发者执行层会议](https://forkcast.org/calls/acde/251/)上，核心开发者安排了 EIP-7851、EIP-8151 和 EIP-8163，并拒绝了大多数其他候选提案，包括验证者清扫阈值提案（EIP-8148）以及来自格拉姆斯特丹安全审查的两个 EVM 更改（EIP-8455 和 EIP-8456）。其他签名验证者仍在讨论中，默认情况下不包括在内。核心开发者提议在 2027 年 1 月 16 日至 18 日的研讨会前后冻结 Bogotá 规范。

首个联合执行层和共识层开发网（hegota-devnet-0）[于 2026 年 12 月 14 日启动](https://forkcast.org/calls/acdt/107/)。它测试了框架交易、后量子密钥注册、信标链清理、`0x00` 验证者更改、EIP-7851 和 EIP-8151。第二个开发网 [hegota-devnet-1](https://dora.hegota-devnet-1.ethpandaops.io/) 于 2026 年 12 月 29 日启动。两者都是在计划更改之前命名的。

计划的功能是当前的计划。在激活之前的测试期间，它们仍可能发生变化。

## FOCIL {#focil}

分叉选择强制包含列表（FOCIL，EIP-7805）此前曾被提议作为 Hegotá 的共识层主要功能，以提高[抗审查性](/roadmap/security/#censorship-resistance)。在其支持者撤回对将其纳入此次升级的支持后，核心开发者[于 2026 年 12 月 10 日拒绝将 FOCIL 纳入 Hegotá](https://forkcast.org/calls/acdc/193/)。

## 延伸阅读 {#further-reading}

- [核心开发者执行层会议 #252](https://forkcast.org/calls/acde/252/) — 2026 年 12 月 29 日关于分离升级的决定
- [EIP-8483 技术规范](https://eips.ethereum.org/EIPS/eip-8483) — 后量子材料注册
- [EIP-8558 技术规范](https://eips.ethereum.org/EIPS/eip-8558) — PQ Orbit，Izar 的草案设计
- [EIP-8141 技术规范](https://eips.ethereum.org/EIPS/eip-8141) — 框架交易
- Forkcast：[Heze](https://forkcast.org/upgrade/heze/)、[Izar](https://forkcast.org/upgrade/izar/) 和 [Bogotá](https://forkcast.org/upgrade/bogota/) — 每次升级的提案和测试里程碑
- [Hegotá 元 EIP（EIP-8081）](https://eips.ethereum.org/EIPS/eip-8081) — 最初合并升级的范围
- [以太坊的后量子过渡](https://pq.ethereum.org/transition/) — 计划在未来升级中进行的工作
- [以太坊路线图](/roadmap/)
