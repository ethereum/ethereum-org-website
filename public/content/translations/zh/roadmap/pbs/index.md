---
title: 提议者-构建者分离
description: "了解以太坊验证者为何以及如何将区块构建与区块提议分离开来，以及协议内 PBS (ePBS) 如何将其引入协议。"
lang: zh
template: roadmap
---

在[以太坊](/)中，每个时隙都会选择一名验证者来提议区块。提议者可以在本地构建区块，也可以从专门的构建者那里获取区块。这种分离被称为**提议者-构建者分离 (PBS)**。在今天的主网上，验证者可以使用 [MEV-Boost](https://github.com/flashbots/mev-boost) 通过以太坊协议之外的中继接收出价。

将 PBS 引入协议 (ePBS) 具有重要意义，原因有几个。首先，它可以与包含列表协同工作，在协议层面上抵制交易审查。其次，它防止了业余验证者在竞争中输给能够更好地优化其区块构建盈利能力的机构参与者。第三，它通过启用丹克分片升级来帮助扩展以太坊。

## PBS 与抗审查性 {#pbs-and-censorship-resistance}

将区块构建与区块提议分离开来本身并不能防止审查。包含列表是使构建者更难遗漏有效交易的一种方法。

在分叉选择强制包含列表（[FOCIL](/roadmap/hegota/#focil)、[EIP-7805](https://eips.ethereum.org/EIPS/eip-7805)）下，一个验证者委员会从其本地交易池中发布交易列表。进行证明的验证者会检查区块是否包含了他们及时收到的列表中的合格交易。FOCIL 曾被提议用于 Hegotá 升级，但核心开发者在 2026 年 12 月拒绝将其纳入 Hegotá。

[加密内存池](https://www.youtube.com/watch?v=fHDjgFcha0M&list=PLpktWkixc1gUqkyc1-iE6TT0RWQTBJELe&index=3)还可以使构建者和提议者在区块广播之前无法知道他们正在将哪些交易包含在区块中。

<ExpandableCard title="PBS 解决了哪些类型的审查问题？" eventCategory="/roadmap/pbs" eventName="clicked what kinds of censorship does PBS solve?">

强大的组织可以向验证者施压，要求其审查发往或来自某些地址的交易。验证者通过在其交易池中检测黑名单地址并将其从他们提议的区块中省略来屈服于这种压力。在 PBS 之后，这将不再可能，因为区块提议者将不知道他们在区块中广播了哪些交易。对于某些个人或应用程序来说，遵守审查规则可能很重要，例如当其所在地区将其制定为法律时。在这些情况下，合规性发生在应用程序层面，而协议仍然是无需许可且无审查的。

</ExpandableCard>

## PBS 与 MEV {#pbs-and-mev}

**最大可提取价值 (MEV)** 是指验证者通过有利地对交易进行排序来最大化其盈利能力。常见的例子包括在去中心化交易所进行套利交换（例如，抢先交易大额买卖）或寻找清算去中心化金融 (DeFi) 头寸的机会。最大化 MEV 需要复杂的专业技术知识和附加到普通验证者的定制软件，这使得机构运营商在 MEV 提取方面更有可能胜过个人和业余验证者。这意味着中心化运营商的质押回报可能会更高，从而产生一种中心化力量，抑制了家庭质押的积极性。

PBS 通过重新配置 MEV 的经济学来解决这个问题。区块提议者不再自己进行 MEV 搜索，而是简单地从区块构建者提供给他们的众多区块中挑选一个。区块构建者可能已经进行了复杂的 MEV 提取，但其奖励归区块提议者所有。这意味着，即使一小部分专业的区块构建者主导了 MEV 提取，其奖励也可以归网络上的任何验证者所有，包括个人家庭质押者。

<ExpandableCard title="为什么中心化区块构建是可以接受的？" eventCategory="/roadmap/pbs" eventName="clicked why is it OK to centralize block building?">

由于复杂的 MEV 策略提供了更高的奖励，个人可能会被激励去参与矿池质押，而不是自己单独质押。将区块构建与区块提议分离开来意味着提取的 MEV 将分配给更多的验证者，而不是集中在最有效的 MEV 搜索者手中。同时，允许专业的区块构建者存在，减轻了个人的区块构建负担，也防止了个人为自己窃取 MEV，同时最大化了能够检查区块是否诚实的独立个人验证者的数量。重要的概念是“证明者-验证者不对称性”，它指的是只要有一个强大且最大程度去中心化的验证者网络能够证明区块是诚实的，中心化的区块生产就是可以接受的。去中心化是一种手段，而不是最终目标——我们想要的是诚实的区块。
</ExpandableCard>

## PBS 与丹克分片 {#pbs-and-danksharding}

丹克分片是以太坊扩展到每秒超过 100,000 笔交易并为 Rollup 用户最小化费用的方式。它依赖于 PBS，因为它增加了区块构建者的工作量，他们必须在每个时隙处理大量的斑点数据。这可能要求专门的构建者能够为该任务投入相当可观的硬件。然而，在目前的情况下，由于 MEV 提取，区块构建无论如何都可能越来越集中在更复杂和更强大的运营商周围。提议者-构建者分离是一种接受这一现实的方法，并防止其对区块验证（重要部分）或质押奖励的分配产生中心化力量。一个巨大的附带好处是，专门的区块构建者也愿意并且能够承担丹克分片所需的额外数据工作。

## 当前进展 {#current-progress}

协议内提议者-构建者分离（ePBS，[EIP-7732](https://eips.ethereum.org/EIPS/eip-7732)）将这种分离引入了协议。它是[格拉姆斯特丹升级](/roadmap/glamsterdam/#epbs)的一项主打功能。有关当前的测试网和主网时间表，请参阅[格拉姆斯特丹页面](/roadmap/glamsterdam/)。

## 延伸阅读 {#further-reading}

- [研究状态：PBS 下的抗审查性](https://notes.ethereum.org/@vbuterin/pbs_censorship_resistance)
- [对 PBS 友好的费用市场设计](https://ethresear.ch/t/proposer-block-builder-separation-friendly-fee-market-designs/9725)
- [PBS 与抗审查性](https://notes.ethereum.org/@fradamt/H1TsYRfJc#Secondary-auctions)
- [包含列表](https://notes.ethereum.org/@fradamt/forward-inclusion-lists)
- [EIP-7732：协议内提议者-构建者分离](https://eips.ethereum.org/EIPS/eip-7732)
- [EIP-7805：分叉选择强制包含列表 (FOCIL)](https://eips.ethereum.org/EIPS/eip-7805)
