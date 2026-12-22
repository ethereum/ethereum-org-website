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
<AlertTitle size="lg">你的 ETH 目前是安全的。大多数持有者暂时不需要采取任何行动。</AlertTitle>
<AlertDescription>

目前没有任何公开展示的量子计算机能够破解以太坊的密码学。未来更强大的机器可能会破解其中的一部分，因此以太坊正在提前做好充分准备。

截至 2026 年 12 月，[以太坊后量子计划的目标](https://pq.ethereum.org/plan/)是在 2027 年上半年实现后量子以太坊基础层。这是网络的目标，而不是钱包用户的截止日期。钱包、应用程序和用户将随着时间的推移进行迁移。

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

一项计划中的升级将允许钱包添加新类型的签名，包括抗量子签名。其目标是让你保留现有账户并切换其保护方式，而不是将每个代币转移到新地址。仅仅添加新的签名类型是不够的：账户的原始密钥也必须停用，这样它就无法绕过新密钥。[计划在 Hegotá 升级中进行的更改](/roadmap/hegota/#other-scheduled-changes)旨在实现这一点。一些应用程序（例如 DeFi 协议和跨链桥）可能也需要进行自身的安全更新。

### 保护网络 {#protecting-the-network}

验证者将转向抗量子签名。这些签名比现在的要大得多，而且验证者需要不断地对投票进行签名。为了保持网络平稳运行，研究人员正在构建一种方法，将许多签名组合成一个任何人都可以验证的小型证明。

### 保护扩容网络 {#protecting-scaling-networks}

[二层网络](/layer-2/) 将数据发布到以太坊，以便任何人都可以检查。以太坊用于验证该数据的方法（[KZG 承诺](/roadmap/danksharding/#what-is-kzg)）可能会被量子计算机破解，因此它将被替换。每个二层网络也需要升级其自身的系统，例如跨链桥和管理员密钥。

## 这些变化何时发生？ {#timeline}

这些变化将通过几次网络升级逐步实现。计划中的升级在上线前仍可能发生变化。

截至 2026 年 12 月，[以太坊后量子计划](https://pq.ethereum.org/plan/)设定了以下步骤：

- **现在**：研究和客户端团队正在测试网络上测试新方法。
- **2027 年第一季度（倾向）**：[Hegotá 网络升级](/roadmap/hegota/)旨在让账户选择加入量子安全签名。以太坊基金会倾向于在本季度发布它，但核心开发者尚未设定日期。钱包需要支持新方法，人们才能使用它们。
- **验证者签名（尚未确定）**：Hegotá 旨在让验证者在当前密钥之外注册抗量子密钥（[EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)）。注册密钥本身不会改变任何事情，但每个验证者都需要在切换之前注册一个。验证者随后如何切换，以及这是否发生在 Izar 或以后的升级中，仍在决定中。
- **2027 年上半年（目标）**：后量子以太坊基础层，这是 Ethlabs 在 2026 年 12 月 8 日设定的目标。
- **在此之后**：钱包、应用程序和用户转向新方法。这将需要时间，并且没有固定的日期。

这些升级目前都没有确认的日期，也没有一个是钱包用户的截止日期。

## 用户需要做什么？ {#what-users-need-to-do}

**大多数持有者目前不需要采取任何行动。** 请像往常一样继续使用你的钱包。当新方法准备就绪时，预计钱包提供商会解释如何进行切换。

如果你持有大量 ETH，或者为他人保管密钥，请在更改设置之前查看下方的最新指南。对于任何现在宣称能让你的账户实现量子安全的产品，请保持警惕。

<strong>切勿将你的恢复短语分享</strong>给任何声称能让你的钱包实现量子安全的人。那是骗局。请忽略任何要求你“迁移”或“注册”钱包密钥，或者要求你将 ETH 发送到某处进行升级的人。

<Card size="lg" title="关注以太坊的后量子工作" description="pq.ethereum.org 跟踪计划、进展和研究，并为持有者、开发者、质押者和基础设施团队提供指南。" ctaLabel="了解这对你意味着什么" href="https://pq.ethereum.org/for-you/" />

## 常见误解 {#misconceptions}

- **“量子计算机已经可以窃取加密货币。”** 目前没有任何公开展示的量子计算机能够破解保护以太坊账户的签名。
- **“量子计算机将摧毁整个以太坊。”** 只有部分密码学面临风险。以太坊新方法使用的哈希函数目前尚未发现能被量子计算机破解。
- **“每个人都必须在 2027 年上半年之前切换钱包。”** 并非如此。[以太坊后量子计划](https://pq.ethereum.org/plan/)为以太坊基础层设定了目标，而不是所有钱包、应用程序或用户切换的截止日期。[大多数持有者目前不需要采取任何行动](https://pq.ethereum.org/for-you/)。
- **“我需要购买一个量子安全的钱包或代币。”** 你不需要购买任何东西。对任何推销此类产品的人保持警惕。
- **“我必须将所有代币转移到一个新地址。”** 计划是让你保留现有账户并更改其保护方式。

## 常见问题解答 {#faq}

<ExpandableCard title="不活跃的钱包会怎样？" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

这仍然是一个悬而未决的问题。有些账户已经多年未使用。它们的所有者可能不知道需要切换，或者可能已经失去了访问权限。以太坊社区尚未就如何处理它们达成一致。如果你有一个仍然受你控制的不活跃账户，一旦新方法可用，你将能够对其进行切换。

</ExpandableCard>

<ExpandableCard title="有些账户比其他账户面临更大的风险吗？" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

是的，稍微大一点。当一个账户发送其第一笔交易时，其公钥就会在链上可见。未来的量子计算机将需要该公钥来攻击该账户。只接收过资金，且从未在链上发布过签名（例如代币许可）的账户，只显示其地址，这提供了一些额外的保护。这种保护在账户首次发送交易时结束。一旦新方法可用，所有账户仍应切换到新方法。

</ExpandableCard>

<ExpandableCard title="我怎么知道何时切换？" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

一旦新方法可用，预计你的钱包提供商会通知你。你也可以[在 pq.ethereum.org 上关注进展和最新指南](https://pq.ethereum.org/for-you/)。对敦促你迅速采取行动的意外消息保持警惕。

</ExpandableCard>

<ExpandableCard title="EIP-7702 会让我的账户实现量子安全吗？" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

单靠它本身不行。EIP-7702 委托会将智能合约代码添加到你的账户中，但你的原始密钥仍然控制着它。一个量子安全的账户需要一种新的签名类型以及一种停用旧密钥的方法。

</ExpandableCard>

<ExpandableCard title="DeFi 应用程序、跨链桥或二层网络中的资金怎么办？" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

切换你的账户可以保护该账户所控制的资产。应用程序、跨链桥和二层网络拥有自身的安全性，并将分别进行更新。请关注每个项目自己发布的计划公告。

</ExpandableCard>

## 延伸阅读 {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_：关于以太坊后量子工作的计划、进展和研究
- [PQAI transition tracker](https://forkcast.org/pqai/) - _Forkcast_：每项计划升级和提案的实时状态
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_：为什么现在要进行这项工作
- [为以太坊应对高级 AI 做准备](/roadmap/security/ai-resilience/)：以太坊如何强化其软件和密码学以抵御 AI 的进步
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_：对破解当今签名所需量子计算机的估计
