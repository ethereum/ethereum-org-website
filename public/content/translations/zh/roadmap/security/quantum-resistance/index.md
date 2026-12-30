---
title: "为以太坊应对量子计算机做准备"
description: "量子计算机对以太坊意味着什么，以太坊如何通过后量子安全进行准备，这些变化何时发生，以及你是否需要采取任何行动。"
lang: zh
image: /images/roadmap/roadmap-future.png
alt: "以太坊路线图"
template: roadmap
---

<Alert variant="update">
<AlertContent>
<AlertTitle size="lg">大多数 ETH 持有者目前不需要因为量子计算而转移他们的 ETH</AlertTitle>
<AlertDescription>

目前没有任何公开展示的量子计算机能够破解以太坊的密码学。未来更强大的机器可能会破解其中的一部分，因此以太坊正在提前做好充分准备。

计划验证者将首先进行迁移，账户稍后可以选择加入。[查看计划的顺序和日期](#timeline)。这些升级都不是钱包用户的截止日期。

这仅与量子计算机有关。如今，诈骗和被盗的恢复短语仍是风险，因此请[继续保护你的钱包](/security/ethereum/)。

</AlertDescription>
</AlertContent>
</Alert>

## 为什么抗量子性很重要？ {#why-quantum-resistance-matters}

以太坊使用密码学来证明资产的所有权。当你发送一笔交易时，你的钱包会使用密钥对其进行签名。任何人都可以验证该签名，但只有密钥的所有者才能创建它。[验证者](/glossary/#validator)（保护以太坊安全的计算机）也以同样的方式对新区块的投票进行签名。

一台足够强大的量子计算机可以从公开信息中推算出密钥并伪造这些签名。今天的量子计算机规模太小且错误率太高，无法做到这一点。没有人知道何时会出现具备这种能力的机器，但[关于破解当今签名所需机器的研究估计](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/)正在不断缩小。

尽早升级就像在有人拿到合适的钥匙之前更换门锁。这让以太坊有时间仔细设计、测试和推出新的安全方法，而不是在压力下仓促进行更改。

## 以太坊是如何准备的？ {#the-plan}

以太坊计划用基于哈希函数的方法替换面临风险的部分。这是以太坊已经在使用的一种密码学，当使用足够大的参数时，预计它能够保持安全，抵御量子计算机的攻击。这项工作涵盖三个领域。

### 保护账户 {#protecting-accounts}

一项计划中的升级将允许钱包添加新类型的签名，包括抗量子签名。其中一个目标是让人们保留现有账户并更改其保护方式，而不是将每个代币转移到新地址。不同钱包和账户类型的支持情况会有所不同。仅仅添加新的签名类型是不够的：账户的原始密钥也必须停用，这样它就无法绕过新密钥。[计划在 Bogotá 升级中进行的更改](/roadmap/hegota/#other-scheduled-changes)旨在实现这一点。一些应用程序（例如 DeFi 协议和跨链桥）可能也需要进行自身的安全更新。

### 保护网络 {#protecting-the-network}

验证者将转向抗量子签名。这些签名比现在的要大得多，而且验证者需要不断地对投票进行签名。为了保持网络平稳运行，研究人员正在构建一种方法，将许多签名组合成一个任何人都可以验证的小型证明。在此准备就绪之前，计划是[每次由较少的验证者进行投票](#timeline)。

### 保护扩容网络 {#protecting-scaling-networks}

[二层网络](/layer-2/) 将数据发布到以太坊，以便任何人都可以验证。以太坊用于验证该数据的方法，即 [KZG 承诺](/roadmap/danksharding/#what-is-kzg)，可能会被量子计算机破解，因此计划将其替换。每个二层网络也需要升级其自身的系统，例如跨链桥和管理员密钥。

## 这些变化何时发生？ {#timeline}

这些变化将通过几次网络升级逐步实现。计划中的升级在上线前仍可能发生变化。

已安排两个日期：

- **2027 年 1 月 7 日**：暂停证明人罚没（[EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)）将于 UTC 时间 06:27:35 在主网生效。这是一项预防措施，可防止伪造的验证者签名被用于同时惩罚许多验证者。节点运营商和验证者需要在此之前[更新其客户端](/staking/#validator-notice)。
- **2027 年 1 月 26 日**：[格拉姆斯特丹升级](/roadmap/glamsterdam/)计划在主网进行。

格拉姆斯特丹之后的升级尚未确认日期。Forkcast 预计 Heze 和 Izar 将在 2027 年第一季度进行，但这只是一个工作估计，并非最终决定。截至 [2026 年 12 月 29 日的核心开发者电话会议](https://forkcast.org/calls/acde/252/)，计划的顺序为：

- **Heze，伴随执行层分叉（日期未定）**：验证者和区块构建者可以注册抗量子密钥，称为 leanXMSS 密钥（[EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)）。这为切换做好了准备，但不会改变任何人的签名方式。伴随的分叉目前还没有名称。
- **Izar（日期未定）**：验证者切换到抗量子签名。核心开发者在 2026 年 12 月 22 日[将 PQ Orbit 安排在 Izar 中](https://forkcast.org/calls/acdc/194/)。PQ Orbit（[EIP-8558](https://eips.ethereum.org/EIPS/eip-8558)）是一个过渡设计，目前仍是草案。根据该草案：
  - 验证者使用基于哈希的 leanXMSS 签名进行签名，这些签名不会组合成单个证明。为了保持区块易于管理，在每个[时段](/glossary/#epoch)中，只有最大的验证者和其余验证者的轮换样本进行投票。
  - 今天的验证者密钥（BLS）将被关闭。为了保持活跃，验证者需要已最终确定的密钥注册或有效合并到另一个验证者中。其他验证者将被退出。注册截止日期和延迟注册的规则仍未确定。
  - 如今轻客户端依赖的同步委员会将被移除。其替代方案尚未决定。
- **Bogotá（工作目标：2027 年第一季度末或第二季度初）**：Frame 交易（[EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)）允许账户选择加入抗量子签名。账户不会自动迁移，钱包必须首先添加支持。核心开发者在 12 月 29 日的电话会议上保留了这一目标，但这并非确认的日期。

一些工作尚未分配给特定的升级：

- **组合签名**：一旦将许多签名组合成一个证明的软件 leanVM 准备就绪，目标是让所有验证者再次在每个时段进行投票。构建它的团队估计，在经过形式化验证和审计后，leanVM 将在 2027 年 7 月底准备就绪。这不是升级日期。
- **数据和用户签名**：研究人员还计划用基于哈希的数据承诺替换 KZG 承诺，并组合用户签名。这些可能会在不同的升级中到来。

**“2027 年上半年”是什么意思？** 这是 [Ethlabs 为以太坊后量子过渡设定的目标](https://pq.ethereum.org/plan/)。这并不能保证届时网络的每个部分都将具备抗量子性，也不是钱包用户的截止日期。钱包和应用程序将逐步采用新方法，具体取决于它们各自添加支持的时间。

## 用户需要做什么？ {#what-users-need-to-do}

**大多数持有者目前不需要采取任何行动。** 请像往常一样继续使用你的钱包。计划推出保护账户的新方法，但不同钱包的支持情况会有所不同。请关注你钱包的官方公告，以了解它将支持什么以及何时支持。

如果你持有大量 ETH，或者为他人保管密钥，请在更改设置之前查看下方的最新指南。对于任何现在宣称能让你的账户实现量子安全的产品，请保持警惕。

<strong>切勿将你的恢复短语分享</strong>给任何声称能让你的钱包实现量子安全的人。那是骗局。请忽略任何要求你“迁移”或“注册”钱包密钥，或者要求你将 ETH 发送到某处进行升级的人。

<Card size="lg" title="关注以太坊的后量子工作" description="pq.ethereum.org 跟踪计划、进展和研究，并为持有者、开发者、质押者和基础设施团队提供指南。" ctaLabel="了解这对你意味着什么" href="https://pq.ethereum.org/for-you/" />

### 如果你运行验证者 {#validators}

在 2027 年 1 月 7 日和 1 月 26 日之前需要安装客户端更新：[查看验证者通知](/staking/#validator-notice)。

后量子密钥注册尚未上线，因此目前没有任何内容需要注册。根据当前的 Izar 草案，验证者需要注册的密钥或有效的合并才能保持活跃。[查看谁注册了密钥以及哪些内容仍未确定](/roadmap/hegota/#registration)。

### 如果你在以太坊上进行构建 {#developers}

- **审计你的合约验证签名的每个地方**，包括 `ecrecover`、许可和自定义验证者。计划在 Bogotá 中进行的 [EIP-8151](https://eips.ethereum.org/EIPS/eip-8151) 改变了 `ecrecover` 处理已迁移账户的方式及其成本，因此不要转发固定的 3,000 Gas。它不涵盖自定义签名验证者，你需要单独审查这些验证者。
- **针对已迁移账户测试代币许可（EIP-2612）和转账授权（EIP-3009）**。
- **如果你的合约使用 `SELFDESTRUCT`**，请查看[计划在 Bogotá 中实施的规则](/roadmap/hegota/#selfdestruct)。根据 EIP-8141 草案，发送 Frame 交易并销毁自身的账户将保留其随机数、代码和存储，而其余额仍会被转账。其他用途将继续像今天一样工作。

[面向开发者和基础设施团队的完整指南](https://pq.ethereum.org/for-you/)

## 常见误解 {#misconceptions}

- **“量子计算机已经可以窃取加密货币。”** 目前没有任何公开展示的量子计算机能够破解保护以太坊账户的签名。
- **“量子计算机将摧毁整个以太坊。”** 只有部分密码学面临风险。以太坊新方法使用的哈希函数目前尚未发现能被量子计算机破解。
- **“每个人都必须在 2027 年上半年之前切换钱包。”** 并非如此。这是 [Ethlabs 为网络过渡设定的目标](https://pq.ethereum.org/plan/)，而不是钱包、应用程序或用户切换的截止日期。[大多数持有者目前不需要采取任何行动](https://pq.ethereum.org/for-you/)。
- **“我需要购买一个量子安全的钱包或代币。”** 你不需要购买任何东西。对任何推销此类产品的人保持警惕。
- **“我必须将所有代币转移到一个新地址。”** 不一定。Frame 交易旨在让现有账户更改其保护方式。某些选项（例如某些智能账户）使用新地址，因此请检查你的钱包支持什么。

## 常见问题解答 {#faq}

<ExpandableCard title="不活跃的钱包会怎样？" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

这仍然是一个悬而未决的问题。有些账户已经多年未使用。它们的所有者可能不知道需要切换，或者可能已经失去了访问权限。以太坊社区尚未就如何处理它们达成一致。如果你仍然控制着一个不活跃账户，一旦新方法可用且你的钱包支持它们，你可能能够对其进行切换。

</ExpandableCard>

<ExpandableCard title="有些账户比其他账户面临更大的风险吗？" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

是的。未来的量子计算机将需要账户的公钥来攻击它，而并非每个账户都已泄露公钥。

接收 ETH 不会泄露普通以太坊账户的公钥。只有其地址是可见的。发送交易会在链上泄露公钥。一些链下签名（例如登录应用程序或批准代币许可）也可能将其泄露给看到签名的任何人，即使该账户从未发送过交易。

只有公钥从未被泄露的账户才具有这种额外的保护。这不是一个永久的解决方案，因为使用该账户就会泄露密钥。

</ExpandableCard>

<ExpandableCard title="我怎么知道何时切换？" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

请关注你钱包的官方公告。支持情况会有所不同，并非每个钱包都会同时添加支持。你也可以[在 pq.ethereum.org 上关注进展和最新指南](https://pq.ethereum.org/for-you/)。对敦促你迅速采取行动的意外消息保持警惕。

</ExpandableCard>

<ExpandableCard title="EIP-7702 会让我的账户实现量子安全吗？" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

单靠它本身不行。EIP-7702 委托会将智能合约代码添加到你的账户中，但你的原始密钥仍然控制着它。一个量子安全的账户需要一种新的签名类型以及一种停用旧密钥的方法。

</ExpandableCard>

<ExpandableCard title="DeFi 应用、跨链桥或二层网络中的资金怎么办？" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

切换你的账户可以保护该账户控制的内容。应用程序、跨链桥和二层网络具有自身的安全性，并将单独进行更新。请关注每个项目关于其计划的官方公告。

</ExpandableCard>

## 延伸阅读 {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_：关于以太坊后量子工作的计划、进展和研究
- [PQAI transition tracker](https://forkcast.org/pqai/) - _Forkcast_：升级和提案的状态
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_：为什么现在要进行这项工作
- [为以太坊应对高级 AI 做准备](/roadmap/security/ai-resilience/)：以太坊如何强化其软件和密码学以抵御 AI 的进步
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_：对破解当今签名所需量子计算机的估计
