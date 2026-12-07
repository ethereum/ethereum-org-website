---
title: "智能合约安全工具指南"
description: "三种不同测试与程序分析技术概述"
author: "Trailofbits"
lang: zh
tags: ["Solidity", "智能合约", "安全"]
skill: intermediate
breadcrumb: "安全工具"
published: 2020-09-07
source: Building secure contracts
sourceUrl: https://github.com/crytic/building-secure-contracts/tree/master/program-analysis
---

我们将使用三种不同的测试和程序分析技术：

- **使用 [Slither](/developers/tutorials/how-to-use-slither-to-find-smart-contract-bugs/) 进行静态分析。** 通过不同的程序表示（例如控制流图），同时近似并分析程序的所有路径。
- **使用 [Echidna](/developers/tutorials/how-to-use-echidna-to-test-smart-contracts/)**（或同一团队推出的较新模糊测试工具 [Medusa](https://github.com/crytic/medusa)）**进行模糊测试。** 代码通过伪随机生成的交易来执行。模糊测试工具将尝试找到一系列违反给定属性的交易。
- **使用 [hevm](https://hevm.dev/) 进行符号执行。** 一种形式化验证技术，它将每条执行路径转换为数学公式，并在此基础上检查约束条件。hevm 可以符号化地运行 Foundry 测试，而 Echidna 在其 `verification` [测试模式](https://github.com/crytic/echidna#testing-modes)中使用了它。

每种技术都有其优点和缺陷，并在[特定情况](#determining-security-properties)下非常有用：

| 技术 | 工具 | 用途 | 速度 | 遗漏的错误 | 误报 |
| ------------------ | --------- | ----------------------------- | ------- | ----------- | ------------ |
| 静态分析 | Slither | CLI 和脚本 | 几秒钟 | 中等 | 低 |
| 模糊测试 | Echidna | Solidity 属性 | 几分钟 | 低 | 无 |
| 符号执行 | hevm | Solidity 属性和测试 | 几小时 | 无\* | 无 |

\* 如果在没有超时的情况下探索了所有路径

**Slither** 在几秒钟内分析合约，然而，静态分析可能会导致误报，并且不太适合复杂的检查（例如算术检查）。通过 CLI 运行 Slither 以一键访问内置检测器，或通过 API 运行以进行用户定义的检查。

**Echidna** 需要运行几分钟，并且只会产生真阳性结果。Echidna 检查用户提供的、用 Solidity 编写的安全属性。由于它基于随机探索，因此可能会遗漏错误。

使用 hevm 的**符号执行**执行“最重量级”的分析。与 Echidna 一样，它检查用户提供的属性。它需要更多时间来运行，复杂的代码可能会使其超时或返回不确定的结果，但当它完成时，它可以证明属性的有效性，并且不会报告误报。Solidity 编译器的内置 [SMTChecker](https://docs.soliditylang.org/en/latest/smtchecker.html) 是另一个用于检查 `assert` 语句的形式化验证选项。

## 建议的工作流程 {#suggested-workflow}

从 Slither 的内置检测器开始，以确保现在不存在或以后不会引入简单的错误。使用 Slither 检查与继承、变量依赖关系和结构问题相关的属性。随着代码库的增长，使用 Echidna 测试状态机更复杂的属性。再次使用 Slither 开发自定义检查，以实现 Solidity 无法提供的保护，例如防止函数被重写。最后，使用符号执行对关键安全属性（例如算术运算）进行有针对性的验证。

- 使用 Slither 的 CLI 捕获常见问题
- 使用 Echidna 测试合约的高级安全属性
- 使用 Slither 编写自定义静态检查
- 当你需要对关键安全属性进行深入保证时，使用 hevm

**关于单元测试的注意事项**。单元测试对于构建高质量软件是必要的。然而，这些技术并不是寻找安全漏洞的最合适方法。它们通常用于测试代码的积极行为（即代码在正常上下文中按预期工作），而安全漏洞往往存在于开发人员未考虑到的边缘情况中。在我们对数十次智能合约安全审查的研究中，[单元测试覆盖率对我们在客户代码中发现的安全漏洞的数量或严重程度没有影响](https://blog.trailofbits.com/2019/08/08/246-findings-from-our-smart-contract-audits-an-executive-summary/)。

## 确定安全属性 {#determining-security-properties}

为了有效地测试和验证你的代码，你必须确定需要关注的领域。由于你在安全上投入的资源是有限的，因此确定代码库中薄弱或高价值部分的范围对于优化你的工作非常重要。威胁建模可以提供帮助。考虑查阅：

- [快速风险评估](https://infosec.mozilla.org/guidelines/risk/rapid_risk_assessment.html)（时间紧迫时我们首选的方法）
- [以数据为中心的系统威胁建模指南](https://csrc.nist.gov/pubs/sp/800/154/ipd)（即 NIST 800-154）
- [Shostack 威胁建模](https://www.amazon.com/Threat-Modeling-Designing-Adam-Shostack/dp/1118809998)
- [STRIDE](<https://wikipedia.org/wiki/STRIDE_(security)>) / [DREAD](<https://wikipedia.org/wiki/DREAD_(risk_assessment_model)>)
- [PASTA](https://wikipedia.org/wiki/Threat_model#P.A.S.T.A.)
- [断言的使用](https://blog.regehr.org/archives/1091)

### 组件 {#components}

了解你想要检查的内容也将帮助你选择合适的工具。

智能合约经常涉及的广泛领域包括：

- **状态机。** 大多数合约都可以表示为状态机。考虑检查 (1) 无法达到无效状态，(2) 如果状态有效，则可以达到该状态，以及 (3) 没有状态会困住合约。

  - Echidna（或 Medusa）是测试状态机规范的首选工具。然后 hevm 可以验证最关键的转换。

- **访问控制。** 如果你的系统有特权用户（例如所有者、控制者等），你必须确保 (1) 每个用户只能执行授权的操作，并且 (2) 没有用户可以阻止更高特权用户的操作。

  - Slither、Echidna 和 hevm 可以检查访问控制是否正确。例如，Slither 可以检查是否只有白名单函数缺少 onlyOwner 修饰符。Echidna 和 hevm 对于更复杂的访问控制很有用，例如仅当合约达到给定状态时才授予的权限。

- **算术运算。** 检查算术运算的合理性至关重要。从 Solidity 0.8.0 开始，算术运算[默认进行检查](https://docs.soliditylang.org/en/latest/control-structures.html#checked-or-unchecked-arithmetic)，并在溢出/下溢时回退，但你仍然必须审查每个 `unchecked` 区块，并考虑其他算术缺陷，包括舍入问题、精度损失和困住合约的缺陷。

  - 使用 hevm 进行符号执行是这里的最佳选择。如果算术运算超出了 SMT 求解器的范围，则可以使用 Echidna。

- **继承正确性。** Solidity 合约严重依赖多重继承。很容易引入诸如隐藏函数缺少 `super` 调用以及误解 c3 线性化顺序等错误。

  - Slither 是确保检测到这些问题的工具。

- **外部交互。** 合约相互交互，并且不应信任某些外部合约。例如，如果你的合约依赖于外部预言机，那么如果一半的可用预言机受到破坏，它还能保持安全吗？

  - Echidna 和 hevm 是测试与你的合约进行外部交互的最佳选择。使用模拟合约来代替你不信任的外部合约。

- **标准一致性。** 以太坊标准（例如 ERC-20）在设计上存在缺陷的历史。请注意你所构建的标准的局限性。
  - Slither、Echidna 和 hevm 将帮助你检测与给定标准的偏差。

### 工具选择备忘单 {#tool-selection-cheatsheet}

| 组件 | 工具 | 示例 |
| ----------------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 状态机 | Echidna, hevm | |
| 访问控制 | Slither, Echidna, hevm | [Slither 练习 2](https://github.com/crytic/slither/blob/master/docs/src/tutorials/exercise2.md), [Echidna 练习 2](https://github.com/crytic/building-secure-contracts/blob/master/program-analysis/echidna/exercises/Exercise-2.md) |
| 算术运算 | hevm, Echidna | [Echidna 练习 1](https://github.com/crytic/building-secure-contracts/blob/master/program-analysis/echidna/exercises/Exercise-1.md), [hevm Forge 测试教程](https://hevm.dev/std-test-tutorial.html) |
| 继承正确性 | Slither | [Slither 练习 1](https://github.com/crytic/slither/blob/master/docs/src/tutorials/exercise1.md) |
| 外部交互 | Echidna, hevm | |
| 标准一致性 | Slither, Echidna, hevm | [`slither-erc`](https://github.com/crytic/slither/wiki/ERC-Conformance) |

根据你的目标，还需要检查其他领域，但这些粗粒度的重点领域对于任何智能合约系统来说都是一个良好的开端。

我们的公开审计包含已验证或已测试属性的示例。考虑阅读以下报告的 `Automated Testing and Verification` 部分，以审查现实世界中的安全属性：

- [0x](https://github.com/trailofbits/publications/blob/master/reviews/0x-protocol.pdf)
- [Balancer](https://github.com/trailofbits/publications/blob/master/reviews/BalancerCore.pdf)
