---
title: "更安全的以太坊"
description: "以太坊的路线图在今天强化了区块生产和抗审查性，同时为协议应对量子计算机、人工智能的进步以及未来几十年的可靠运行做好准备。"
lang: zh
image: /images/roadmap/roadmap-security.png
alt: "以太坊路线图"
template: roadmap
summaryPoints:
  - 诸如协议内提议者-构建者分离和包含列表等近期强化升级正在积极开发中
  - 研究人员正在为以太坊的密码学和软件应对量子计算机和人工智能的进步做准备
  - 协议简化消除了复杂性，并缩小了以太坊的攻击面
---

以太坊已经是一个非常安全、去中心化的[智能合约](/glossary/#smart-contract)平台。路线图旨在通过**在今天强化网络，同时为可能在数年后才会出现的威胁做好准备**，使其在未来几十年内保持这种状态。近期升级在 [forkcast.org](https://forkcast.org) 上进行跟踪，而更长远的路线图草案则发布在 [strawmap.org](https://strawmap.org) 上。

<ExpandableCard title="以太坊今天安全吗？" eventCategory="/roadmap/security" eventName="clicked is ethereum secure today?">

是的。以太坊自 2015 年以来一直持续运行，从未停机。本页介绍的改进使这个本已安全的网络更难被攻击、审查或破坏。

</ExpandableCard>

## 无须信任的区块构建 {#trustless-block-building}

如今，大多数以太坊区块都是通过分工组装的：专业的构建者尽可能构建最有价值的区块，而轮到其出块的[验证者](/glossary/#validator)则提出最佳报价。这防止了专业的区块构建将[质押](/glossary/#staking)集中在最大的运营商手中，但自 2022 年以来，它一直依赖于网络无法验证的协议外软件。

**协议内提议者-构建者分离 (ePBS，或 EIP-7732)** 将这种分工移入协议中，消除了对中继（目前在构建者和验证者之间传递区块的第三方中间人）的信任需求。ePBS 是[格拉姆斯特丹](/roadmap/glamsterdam/)升级的一部分，该升级自 2026 年 10 月 6 日起已在 Sepolia 测试网上线，并自 2026 年 12 月 15 日起在 [Hoodi 测试网](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule)上线。[主网激活计划于 2027 年 1 月 26 日进行](https://forkcast.org/upgrade/glamsterdam)。

<ButtonLink variant="outline" href="/roadmap/pbs/">更多关于提议者-构建者分离 (PBS) 的信息</ButtonLink>

## 抗审查性 {#censorship-resistance}

抗审查的网络意味着没有人可以阻止有效的交易上链。**分叉选择强制包含列表 (FOCIL，或 EIP-7805)** 赋予许多验证者对区块必须包含的内容的发言权：他们发布待处理交易的列表，区块构建者被要求包含这些交易。没有任何单一参与者可以悄悄地将你的交易排除在外。

FOCIL 曾被提议用于 [Hegotá](/roadmap/hegota/#focil)（最初计划在格拉姆斯特丹之后的合并升级），但核心开发者[在 2026 年 12 月 10 日拒绝将其纳入 Hegotá](https://forkcast.org/calls/acdc/193/)。对加密内存池的研究仍在继续，该技术将隐藏等待中交易的内容，直到它们被安全地包含在区块中。

## 更快的最终性 {#faster-finality}

对用户而言，[最终性](/glossary/#finality)是交易变得永久不可逆的时刻，此时若要撤销交易，将要求攻击者控制巨额的质押 ETH。如今，最终性大约需要 15 分钟，而**研究人员希望大幅缩短这一时间**。研究已经探索了多种设计，包括单时隙最终性、三时隙最终性和 Minimmit（一种在单轮投票后即可将区块最终确定的协议）。2026 年 9 月，以太坊基金会协议团队将分离最终性与区块生产的[“解耦共识” (decoupled consensus)](https://blog.ethereum.org/2026/09/07/protocol-priorities#fast-finality) 定为实现更快最终性的设计方向。此后，后量子安全成为了优先事项：2026 年 12 月，核心开发者[排除了近期采用解耦共识的可能性](https://forkcast.org/calls/acdc/193/)，并[选择对验证者投票方式进行过渡性的后量子更改](https://forkcast.org/calls/acdc/194/)，作为即将到来的 Izar 升级的主要功能。秒级最终性仍然是 [strawmap](https://strawmap.org/) 上的一个长期目标，目前尚未安排任何旨在加速最终性的升级。

作为防范伪造验证者签名的预防措施，针对签署冲突投票的验证者的自动惩罚（罚没）计划于 2027 年 1 月 7 日起在主网上暂停，直到 [Izar 升级](/roadmap/security/quantum-resistance/#timeline)将验证者迁移至量子安全签名（[EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)）。最终确定冲突区块所需的质押 ETH 数量不会改变。验证者如果为同一时隙提议两个不同的区块，仍然可能会损失质押，并且如果社区达成一致，仍然可以通过协调升级来惩罚攻击者。[验证者需要在 2027 年 1 月 7 日之前更新其客户端](/staking/#validator-notice)。

<ButtonLink variant="outline" href="/roadmap/single-slot-finality/">更多关于更快最终性研究的信息</ButtonLink>

## 弹性验证者 {#resilient-validators}

验证者通常是一台持有一个签名密钥的机器。**分布式验证者技术 (DVT)** 用一个共享密钥并共同签名的机器委员会取代了那台单一的机器，因此一台计算机发生故障或一个密钥被盗不会导致验证者宕机。DVT 已在生产环境中上线，并被质押运营商大规模使用。2026 年 1 月，维塔利克·布特林提出了一个简化的协议级变体，称为 DVT-lite；这是一项早期提案，尚未安排在任何分叉中。

网络还通过[客户端多样性](/developers/docs/nodes-and-clients/client-diversity/)来保护自身：以太坊运行在几个独立构建的软件实现上，因此一个客户端中的错误不会影响网络其余部分的正常运行。

两个早期的研究想法，视图合并 (view-merge) 和[秘密领导者选举](/roadmap/secret-leader-election/)，已不再是活跃的路线图项目。

<ButtonLink variant="outline" href="/staking/dvt/">更多关于分布式验证者技术的信息</ButtonLink>

## 抗量子性 {#quantum-resistance}

以太坊使用[密码学](/glossary/#cryptography)来保持网络安全并保护用户资金。最终，其中一些密码学方法将**容易受到量子计算机的攻击**，量子计算机解决特定数学问题的速度比经典机器快呈指数级。

<strong>如今没有任何量子计算机能够破解以太坊的密码学。</strong>所需的硬件尚未大规模存在。但最近的研究表明，这一差距缩小的速度比之前预期的要快。2026 年 3 月，Google Quantum AI 发表了一篇论文，估计破解 256 位椭圆曲线密码学（以太坊用于账户签名的类型）可能需要大约 1,200 个逻辑量子比特，比早期的估计少了约 20 倍。

密码学过渡需要数年时间来安全地规划和执行，因此准备工作现在正在进行中，远在硬件出现之前。已确定有四个领域需要进行后量子升级：验证者共识签名 (BLS)、用于数据可用性的承诺方案 (KZG)、账户签名 (ECDSA) 以及[汇总](/glossary/#rollups)使用的零知识证明 (ZK-proof) 系统。

以太坊基金会于 2026 年 1 月成立了一个专门的**后量子安全团队**，其工作在 [pq.ethereum.org](https://pq.ethereum.org) 上公开跟踪。活跃的工作包括基于哈希的验证者签名 (leanXMSS) 搭配一个最小化的 zkVM (leanVM)，以高效地聚合较大的量子安全签名，并且截至 2026 年 12 月，已有几个后量子测试网。

[框架交易 (EIP-8141)](https://eips.ethereum.org/EIPS/eip-8141) 已[计划包含在规划的波哥大升级中](/roadmap/hegota/#frame-transactions)。它们将允许账户通过原生的[账户抽象](/roadmap/account-abstraction/)选择如何验证交易，从而为钱包采用量子安全签名提供途径。这只是一个步骤，而不是全网范围的迁移。

计划让验证者先行。通过 Heze 和一个执行层配套升级，他们可以注册新密钥。在 Izar 升级中，他们将切换到抗量子签名。这两次升级都没有确认的日期。账户的可选更改将在波哥大升级中进行，核心开发者正努力在 2027 年第一季度末或第二季度初实现这一目标。这也不是一个确认的日期。[查看完整的后量子时间表](/roadmap/security/quantum-resistance/#timeline)。

Ethlabs 已将更广泛过渡的[目标定为 2027 年上半年](https://pq.ethereum.org/plan/)。这不是钱包用户的截止日期，钱包、应用程序和[二层网络](/layer-2/) 将按照自己的节奏采用新方法。

<ExpandableCard title="量子计算机今天能窃取我的 ETH 吗？" eventCategory="/roadmap/security" eventName="clicked can quantum computers steal my ETH today?">

不能。如今没有任何量子计算机能够破解以太坊的密码学。没有人知道何时会出现具备这种能力的机器，因此以太坊正在提前做好充分准备。目前，大多数 ETH 持有者不需要因为量子计算而做任何事情。保护账户的新方法正在计划中，但支持情况因钱包而异，因此请关注你所用钱包的官方公告。如果你持有大量 ETH 或为他人持有密钥，请[查看最新的后量子指南以了解现在该怎么做](https://pq.ethereum.org/for-you/)。

</ExpandableCard>

<ButtonLink variant="outline" href="/roadmap/security/quantum-resistance/">更多关于抗量子性的信息</ButtonLink>

## AI 韧性 {#ai-resilience}

现在，AI 模型在生产软件中发现错误的速度比人们审查它们的速度还要快，并且它们开始改进已有数十年历史的算法。这给以太坊的软件及其密码学背后的数学原理都带来了压力。与量子攻击不同，更好的算法不需要任何新型硬件。

**今天没有任何公开已知的 AI 技术能够破解以太坊的签名。** 但以太坊基金会现在将 AI 视为这两个威胁中更紧迫的一个，并在 2026 年 12 月将后量子和 AI 安全作为其全体员工的首要任务。应对措施是强化：转向保守的、基于哈希的密码学，对核心组件进行形式化验证，以及组建许多独立的客户端团队，以便一个客户端中的错误不会导致整个网络瘫痪。

<ButtonLink variant="outline" href="/roadmap/security/ai-resilience/">更多关于 AI 韧性的信息</ButtonLink>

## 更简单、更高效的协议 {#simpler-and-more-efficient-protocol}

复杂性会为错误和漏洞创造机会。路线图的一部分侧重于**简化以太坊并消除技术债务**，以便协议更容易维护、审计和推理。更简单的协议也减少了攻击者可以探测的攻击面。

迄今已交付：

- **[佩克特拉 (2025 年 5 月)](/roadmap/pectra/)**：引入了 EIP-7702，允许外部拥有账户委托给智能合约代码，这是迈向完全账户抽象的垫脚石。
- **[弗萨卡 (2025 年 12 月)](/roadmap/fusaka/)**：部署了 PeerDAS (EIP-7594)，将数据可用性工作负载分布到整个网络。还增加了斑点参数，扩大了汇总的数据吞吐量。
- **[Dencun (2024 年 3 月)](/roadmap/dencun/)**：引入了斑点交易 (EIP-4844) 以降低 Rollup 数据成本，并限制了 `SELFDESTRUCT` (EIP-6780) 以消除一个长期存在的复杂性来源。
- **[沙佩拉 (2023 年 4 月)](/staking/withdrawals/)**：允许验证者提取质押的 ETH (EIP-4895)，消除了[权益证明 (PoS)](/glossary/#pos) 质押的早期限制。
- **伦敦 (2021 年 8 月)**：通过 EIP-1559 彻底改革了 Gas 定价，引入了基础费用和销毁机制，以实现更可预测的交易成本。

进行中：

- **[格拉姆斯特丹](/roadmap/glamsterdam/) (已在 Sepolia 和 Hoodi 上线)**：该升级包括 ePBS (EIP-7732)、区块级访问列表 (EIP-7928) 以及对 Gas 定价的更改。主网激活计划于 2027 年 1 月 26 日进行。
- **[Heze、Izar 和波哥大](/roadmap/hegota/#stages) (计划中)**：Heze 和一个执行层配套升级带来了后量子密钥注册 (EIP-8483)。Izar 将验证者迁移到后量子签名。框架交易 (EIP-8141) 随后在波哥大升级中进行。这项工作最初被计划为一次名为 Hegotá 的升级。FOCIL (EIP-7805) 于 2026 年 12 月被拒绝纳入 Hegotá。
- **持续进行**：各个客户端团队继续致力于简化 [EVM](/developers/docs/evm/)、协调客户端实现以及逐步淘汰已弃用的功能。关于[无状态](/roadmap/statelessness/)（让参与者在不存储所有数据的情况下验证链）的工作正在围绕量子安全的二叉哈希树进行重新设计，这将取代早期的 [Verkle 树](/roadmap/verkle-trees/)设计。最终方案尚未确定。

## 当前进展 {#current-progress}

截至 2026 年 12 月：

- **区块构建与抗审查性**：作为格拉姆斯特丹的一部分，ePBS 和区块级访问列表已在 Sepolia 和 Hoodi 测试网上线。FOCIL 于 2026 年 12 月被拒绝纳入 Hegotá。
- **最终性**：更快的最终性现在被排在后量子工作之后。核心开发者在 2026 年 12 月排除了近期采用解耦共识的可能性，目前尚未安排任何旨在加速最终性的升级。
- **抗量子性**：关于后量子验证者签名和共识证明的工作仍在继续。请参阅[预计后量子变更何时到来](/roadmap/security/quantum-resistance/#timeline)。
- **简化**：佩克特拉和弗萨卡已发布；格拉姆斯特丹和 Heze 将进行下一轮清理。

这项工作的任何部分都尚未完成，所有时间表都是可能会发生变化的估计值。

## 延伸阅读 {#further-reading}

- [量子计算和 AI 将如何改变数字安全](/pqai/)
- [Forkcast：以太坊网络升级跟踪器](https://forkcast.org)
- [Strawmap：以太坊一层网络 (L1) 路线图草案](https://strawmap.org) - _以太坊基金会架构团队 (EF Architecture)_
- [后量子以太坊](https://pq.ethereum.org) - _以太坊基金会_
- [精简以太坊 (Lean Ethereum) 路线图跟踪器](https://leanroadmap.org) - _ReamLabs_
- [权益证明 (PoS) 与最终性](/developers/docs/consensus-mechanisms/pos/#finality)
- [EVM](/developers/docs/evm/)
