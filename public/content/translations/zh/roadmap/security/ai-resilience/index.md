---
title: "让以太坊为高级 AI 做好准备"
description: "AI 的进步如何改变以太坊的安全性，哪些面临风险、哪些没有，以及协议如何通过加固来应对。"
lang: zh
image: /images/roadmap/roadmap-security.png
alt: "以太坊路线图"
template: roadmap
summaryPoints:
  - AI 工具现在发现软件漏洞的速度比人工审查还要快，它们对攻击者和防御者都有帮助
  - 以太坊的应对措施是通过保守的密码学、形式化验证和许多独立团队来进行加固
  - AI 和量子计算目前不需要大多数 ETH 持有者采取任何行动
---

仅仅几年时间，AI 模型已经从勉强写完一行代码，发展到能在世界上审查最严格的一些软件中发现真正的漏洞。对于一个旨在保护价值数十年的网络来说，这改变了安全格局。本页面解释了 AI 对以太坊改变了什么、没有改变什么，以及协议如何通过加固来应对。

以太坊基金会正在同时为高级 AI 和[量子计算机的威胁](/roadmap/security/quantum-resistance/)做准备，因为许多相同的工作可以同时应对这两者。目标是打造一个“后量子”和“后 AI”的以太坊：旨在在同时存在这两者的世界中保持安全。

<ExpandableCard title="如今以太坊面临 AI 的风险吗？" eventCategory="/roadmap/security/ai-resilience" eventName="clicked is ethereum at risk from AI today?">

目前没有公开已知的 AI 技术能够破解保护以太坊账户的签名，大多数 ETH 持有者不需要因为 AI 采取任何行动。更近的风险在于软件：AI 使得代码中的漏洞更容易被发现，这就是为什么构建以太坊客户端和应用程序的团队现在正在加固他们的代码。研究人员还预计，AI 将加速可能最终削弱当今签名背后数学原理的研究。验证者计划首先转向抗量子签名。在此之前，针对冲突的验证者投票的自动惩罚将从 2027 年 1 月 7 日起暂停，因为一个伪造的群签名可能会被用来同时惩罚许多验证者。&#x2060;<sup>[[12]](#further-reading)</sup>

</ExpandableCard>

## AI 改变了什么 {#what-ai-changes}

AI 以两种不同的方式影响以太坊的安全性：它加快了在软件中寻找漏洞的速度，并且可能会加速对[密码学](/glossary/#cryptography)背后数学原理的研究。

### 发现软件中的漏洞 {#finding-bugs}

AI 模型在生产软件中发现漏洞的速度已经超过了人工审查的速度。以太坊基金会指出，这包括 Linux 内核中的数千个漏洞，而 Linux 内核是世界上审查最严格的代码库之一。&#x2060;<sup>[[1]](#further-reading)</sup>

在以太坊上构建的一切都是软件：运行网络的客户端、构建应用程序的[智能合约](/glossary/#smart-contract)，以及人们使用的钱包。帮助攻击者发现缺陷的工具同样也能帮助防御者。关键在于谁先发现，以及缺陷修复的速度有多快。

### 削弱密码学背后的数学原理 {#weakening-the-math}

密码学依赖于被认为极难解决的数学问题。例如，以太坊的签名依赖于涉及椭圆曲线的问题。AI 模型正开始改进已经存在数十年的算法，以太坊基金会的研究人员预计密码学背后的数学原理也不会例外。&#x2060;<sup>[[1]](#further-reading)</sup>

这并不意味着 AI 会破解以太坊的密码学。正如以太坊基金会的研究人员所说：

> 这并不直接意味着 AI 能够或将会打破我们密码学所依赖的难度假设。

但这增加了当今假设能维持多久的不确定性。与量子攻击不同，更好的算法不需要新型硬件：一旦有人发现它，它就可以在当今的非量子计算机上运行。

密码学假设也可能突然变弱。2026 年 12 月，以太坊基金会研究人员警告称，一些隐私应用程序和零知识证明系统使用的椭圆曲线 BN254“现在应被视为不安全，包括面对经典的非量子攻击者时也是如此。”&#x2060;<sup>[[2]](#further-reading)</sup> 该警告没有说明是如何发现这个弱点的。就在几天前，美国安全机构表示，AI 公司披露了影响某些正在使用的密码学的发现，同时评估认为没有直接的、广泛的威胁。&#x2060;<sup>[[3]](#further-reading)</sup> 该警告不影响以太坊共识或普通账户的安全性，普通钱包中的 ETH 和代币不需要采取任何行动。使用依赖 BN254 的应用程序的人应遵循这些应用程序的指导。

## 以太坊如何应对 {#how-ethereum-is-responding}

以太坊对 AI 的回应不是单一的功能。它是对**加固**的承诺：让每一层都更难被攻破，即使攻击者拥有更好的工具。

### 保守的密码学 {#conservative-cryptography}

以太坊基金会正在倡导转向**基于哈希的密码学**，它依赖于一些最保守、研究最充分的数学原理。以太坊已经依赖于哈希函数的安全性。新的签名方案仍然需要仔细审查它们如何使用这些函数以及它们是如何实现的。以太坊基金会研究人员建议在所有这些工作中使用 Keccak 系列哈希函数，包括 Keccak-256（以太坊自发布以来一直使用的哈希函数），因为 Keccak 经受住了多年试图破解它的尝试，并且仍然具有很大的安全裕度。&#x2060;<sup>[[4]](#further-reading)</sup>

同样的举措也能防范量子计算机，这就是为什么这两种威胁共用一个计划。验证者签名、用户账户以及[汇总](/glossary/#rollups)发布的数据都将进行切换，尽管账户将使用哪种签名方案仍在决定中。[以太坊如何为量子计算机做准备](/roadmap/security/quantum-resistance/#the-plan)更详细地解释了每个部分。

### 形式化验证 {#formal-verification}

测试可以表明代码在人们想到的测试用例中能够正常工作。**形式化验证**则更进一步：它使用数学证明来表明代码的行为完全符合其规范，这可以排除规范和证明所涵盖的整类漏洞。当攻击者能够以机器速度搜索漏洞时，这一点尤为重要。

以太坊的研究人员希望核心组件能够经过形式化验证。EthLib 就是一个例子：它是一个包含以太坊构建模块的库，从哈希函数和签名到共识规则，并带有机器检查的证明。&#x2060;<sup>[[5]](#further-reading)</sup> 以太坊基金会还支持对 zkEVM（证明以太坊交易被正确执行的系统）及其依赖的证明系统进行形式化验证。&#x2060;<sup>[[6]](#further-reading)</sup>

### 安全优先于功能 {#security-before-features}

以太坊基金会已将其协议安全团队的规模扩大了一倍，并从原计划的 [Hegotá 升级](/roadmap/hegota/)中撤回了自己的一项提案，以腾出工程时间进行加固。&#x2060;<sup>[[1]](#further-reading)</sup> 2026 年 12 月，它将后量子和 AI 安全作为所有员工的首要任务，“甚至不惜牺牲其他路线图的进度。”&#x2060;<sup>[[7]](#further-reading)</sup>

更简单的协议也让攻击者无从下手。[简化以太坊](/roadmap/security/#simpler-and-more-efficient-protocol)和消除技术债务也是这项工作的一部分。

### 许多独立团队 {#independent-teams}

以太坊运行在[几个独立构建的客户端](/developers/docs/nodes-and-clients/client-diversity/)上，这有助于限制其中任何一个客户端出现漏洞所造成的损害。[漏洞赏金计划](/bug-bounty/)奖励任何发现问题并负责任地报告问题的人，而 AI 工具可以帮助这些团队中的每一个更快地发现和修复问题。

## 这对你意味着什么 {#what-this-means-for-you}

- **如果你持有 ETH：** 因为这些威胁，大多数持有者目前不需要采取任何行动。如果以后的升级为你提供了保护账户的新方法，不同钱包的支持情况会有所不同，因此请关注你所用钱包的官方公告。**任何升级都不会要求你将 ETH 发送给任何人或分享你的恢复短语。** 预计诈骗者会利用关于 AI 和密码学被破解的头条新闻来制造恐慌。
- **如果你运行验证者：** 请保持你的客户端软件为最新版本，并[查看当前的验证者通知](/staking/#validator-notice)。
- **AI 也改变了诈骗手段。** 深度伪造视频、克隆声音以及指向虚假网站的 AI 聊天机器人如今都在被使用。[了解如何识别加密货币诈骗](/security/scams/)。
- **如果你让 AI 代理使用你的钱包：** 请给它们一个单独的账户，只存入它们需要的资金，并设置支出限额。[了解如何管理授权和委托](/security/ethereum/#manage-approvals-permits-and-delegations)。
- **如果你在以太坊上进行构建：** 假设攻击者拥有能够比任何人类更快阅读你代码的 AI 工具。使用审计、形式化方法和漏洞赏金，并使用相同的 AI 工具在攻击者之前寻找问题。如果你的应用程序、汇总或跨链桥依赖于 BN254 证明，请立即重新检查其防御措施。

## 时间线 {#timeline}

抗 AI 韧性与[向抗量子密码学过渡](/roadmap/security/quantum-resistance/#timeline)共享其时间线。这些是网络的目标，而不是对钱包用户的承诺或截止日期，并且它们可能会发生变化。

- **Heze，然后是 Izar（日期未定）：** Heze 和一个执行层配套升级允许验证者注册抗量子密钥。Izar 计划将验证者切换到这些密钥&#x2060;<sup>[[11]](#further-reading)</sup>
- **波哥大（暂定目标：2027 年第一季度末或第二季度初）：** 此升级计划允许账户选择使用抗量子签名。核心开发者在 2026 年 12 月 29 日保留了这一目标，但这并非确认的日期&#x2060;<sup>[[11]](#further-reading)</sup>
- **2027 年上半年（Ethlabs 的目标）：** Ethlabs 在 2026 年 12 月 8 日为后量子、具备抗 AI 韧性的以太坊基础层设定的目标。这并不意味着每个钱包、应用程序和二层网络到那时都会完成迁移&#x2060;<sup>[[8]](#further-reading)</sup>

<LinkWithArrow href="https://pq.ethereum.org/plan/">查看以太坊后量子计划的最新动态</LinkWithArrow>

## 常见问题解答 {#faq}

<ExpandableCard title="AI 能破解以太坊的密码学吗？" eventCategory="/roadmap/security/ai-resilience" eventName="clicked can AI break ethereum's cryptography?">

就目前所知，还没有。目前没有公开已知的 AI 技术能够破解保护以太坊账户和验证者的签名，许多研究人员认为突然被破解的可能性不大。尽管如此，他们仍在做准备，因为更好的算法随时可能出现。转向保守的、基于哈希的密码学可以降低这种风险。

</ExpandableCard>

<ExpandableCard title="为什么 AI 和量子计算被视为同一个问题？" eventCategory="/roadmap/security/ai-resilience" eventName="clicked why are AI and quantum treated as one problem?">

两者都可能削弱当今签名所依赖的数学原理，而用基于哈希的密码学取代椭圆曲线密码学可以同时解决这两个问题。将它们作为一个项目来处理可以避免两次单独的迁移。AI 威胁的软件方面需要自己的应对方案：加固和形式化验证。一些研究人员认为这两个目标是独立的而不是互补的，并指出为新的密码学重写客户端软件会增加需要保护的新代码。&#x2060;<sup>[[9]](#further-reading)</sup>

</ExpandableCard>

<ExpandableCard title="“后 AI”是否意味着以太坊对未来任何 AI 都是安全的？" eventCategory="/roadmap/security/ai-resilience" eventName="clicked does post-AI mean safe from any future AI?">

不是。“后 AI”是一个目标，而不是保证。2027 年计划背后的 Ethlabs 研究人员将其描述为建立在尽可能少的假设基础上的密码学，以及针对大规模发现漏洞的 AI 模型进行加固的客户端软件。&#x2060;<sup>[[10]](#further-reading)</sup> 没有任何系统可以被证明对未来的每一种能力都是安全的。目标是让以太坊尽可能难以被攻破，并不断对其进行改进。

</ExpandableCard>

## 延伸阅读 {#further-reading}

1. [PQAI #0：让以太坊为后量子、后 AI 世界做好准备](https://blog.ethereum.org/2026/11/23/pqai-0) - _以太坊基金会_
2. [关于 BN254 曲线的安全警告](https://blog.ethereum.org/2026/12/06/bn254-security-warning) - _以太坊基金会_
3. [关于密码学和网络安全能力最新进展的联合声明](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) - _CISA、NSA 和 ONCD_
4. [PQAI #1：一个哈希统领一切：以太坊后量子、后 AI 时代的 Keccak-256](https://blog.ethereum.org/2026/11/24/pqai-1) - _以太坊基金会_
5. [EthLib：经过形式化验证的以太坊原语](https://github.com/ethereum/EthLib) - _GitHub_
6. [经过验证的 zkEVM 项目](https://verified-zkevm.org/) - _以太坊基金会_
7. [PQAI #2：密码学战争模式](https://blog.ethereum.org/2026/12/08/pqai-2) - _以太坊基金会_
8. [以太坊的后量子计划](https://pq.ethereum.org/plan/) - _以太坊基金会_
9. [关于 pqai27 的初步想法](https://hackmd.io/@mikeneuder/thoughts-on-pqai27) - _Mike Neuder_
10. [Ethlabs 对后量子和后 AI 时间线的看法](https://ethereum-magicians.org/t/an-ethlabs-view-on-post-quantum-and-post-ai-timelines-pqai27/30351) - _Ethlabs_
11. [All Core Devs Execution call #252，2026 年 12 月 29 日](https://forkcast.org/calls/acde/252/) - _Forkcast_
12. [2027 年 1 月 7 日的共识层升级：暂时停止自动证明人罚没](https://blog.ethereum.org/2026/12/29/cl-upgrade-jan727) - _以太坊基金会_

- [让以太坊为量子计算机做好准备](/roadmap/security/quantum-resistance/)
- [为什么安全性很重要](/security/)
