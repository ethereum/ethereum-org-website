---
title: "智能合約安全工具指南"
description: "三種不同測試與程式分析技術的概述"
author: "Trailofbits"
lang: zh-tw
tags: ["Solidity", "智能合約", "安全"]
skill: intermediate
breadcrumb: "安全工具"
published: 2020-09-07
source: Building secure contracts
sourceUrl: https://github.com/crytic/building-secure-contracts/tree/master/program-analysis
---

我們將使用三種不同的測試與程式分析技術：

- **使用 [Slither](/developers/tutorials/how-to-use-slither-to-find-smart-contract-bugs/) 進行靜態分析。** 程式的所有路徑都會透過不同的程式呈現方式（例如控制流程圖）同時進行近似與分析。
- **使用 [Echidna](/developers/tutorials/how-to-use-echidna-to-test-smart-contracts/) 進行模糊測試**（或使用同一團隊推出的較新模糊測試工具 [Medusa](https://github.com/crytic/medusa)）。程式碼會透過偽隨機生成的交易來執行。模糊測試工具會嘗試找出違反給定屬性的交易序列。
- **使用 [hevm](https://hevm.dev/) 進行符號執行。** 這是一種形式化驗證技術，將每條執行路徑轉換為數學公式，並在之上檢查約束條件。hevm 可以符號化地執行 Foundry 測試，而 Echidna 在其 `verification` [測試模式](https://github.com/crytic/echidna#testing-modes)中也使用了它。

每種技術都有其優缺點，並在[特定情況](#determining-security-properties)下非常有用：

| 技術 | 工具 | 用途 | 速度 | 遺漏的錯誤 | 誤報 |
| ------------------ | --------- | ----------------------------- | ------- | ----------- | ------------ |
| 靜態分析 | Slither | CLI 與腳本 | 幾秒鐘 | 中等 | 低 |
| 模糊測試 | Echidna | Solidity 屬性 | 幾分鐘 | 低 | 無 |
| 符號執行 | hevm | Solidity 屬性與測試 | 幾小時 | 無\* | 無 |

\* 如果在沒有超時的情況下探索了所有路徑

**Slither** 可以在幾秒鐘內分析合約，然而，靜態分析可能會導致誤報，並且較不適合複雜的檢查（例如算術檢查）。透過 CLI 執行 Slither 可以一鍵存取內建的偵測器，或者透過 API 進行使用者自訂的檢查。

**Echidna** 需要執行幾分鐘，並且只會產生真陽性結果。Echidna 會檢查使用者提供、以 Solidity 撰寫的安全屬性。由於它是基於隨機探索，因此可能會遺漏錯誤。

使用 hevm 進行的**符號執行**執行的是「最重量級」的分析。與 Echidna 一樣，它會檢查使用者提供的屬性。它需要更多的時間來執行，複雜的程式碼可能會導致它超時或回傳不確定的結果，但當它完成時，它可以證明屬性的有效性，並且不會報告誤報。Solidity 編譯器內建的 [SMTChecker](https://docs.soliditylang.org/en/latest/smtchecker.html) 是另一個用於檢查 `assert` 語句的形式化驗證選項。

## 建議的工作流程 {#suggested-workflow}

從 Slither 的內建偵測器開始，確保現在沒有簡單的錯誤，以後也不會引入。使用 Slither 檢查與繼承、變數依賴關係和結構問題相關的屬性。隨著程式碼庫的增長，使用 Echidna 來測試狀態機更複雜的屬性。再次使用 Slither 來開發 Solidity 無法提供的自訂保護檢查，例如防止函式被覆寫。最後，使用符號執行對關鍵安全屬性（例如算術運算）進行針對性的驗證。

- 使用 Slither 的 CLI 來捕捉常見問題
- 使用 Echidna 來測試合約的高階安全屬性
- 使用 Slither 來撰寫自訂的靜態檢查
- 當你需要對關鍵安全屬性進行深入保證時，請使用 hevm

**關於單元測試的注意事項**。單元測試對於建置高品質的軟體是必要的。然而，這些技術並不是尋找安全漏洞的最合適方法。它們通常用於測試程式碼的正面行為（即程式碼在正常情況下按預期運作），而安全漏洞往往存在於開發人員未考慮到的邊緣情況中。在我們對數十個智能合約安全審查的研究中，我們發現[單元測試覆蓋率對我們在客戶程式碼中發現的安全漏洞數量或嚴重程度沒有影響](https://blog.trailofbits.com/2019/08/08/246-findings-from-our-smart-contract-audits-an-executive-summary/)。

## 決定安全屬性 {#determining-security-properties}

為了有效地測試和驗證你的程式碼，你必須找出需要關注的領域。由於你在安全上投入的資源有限，界定程式碼庫中薄弱或高價值的部份對於最佳化你的工作非常重要。威脅建模可以提供幫助。考慮檢閱：

- [快速風險評估](https://infosec.mozilla.org/guidelines/risk/rapid_risk_assessment.html)（時間緊迫時我們偏好的方法）
- [以資料為中心的系統威脅建模指南](https://csrc.nist.gov/pubs/sp/800/154/ipd)（即 NIST 800-154）
- [Shostack 威脅建模](https://www.amazon.com/Threat-Modeling-Designing-Adam-Shostack/dp/1118809998)
- [STRIDE](<https://wikipedia.org/wiki/STRIDE_(security)>) / [DREAD](<https://wikipedia.org/wiki/DREAD_(risk_assessment_model)>)
- [PASTA](https://wikipedia.org/wiki/Threat_model#P.A.S.T.A.)
- [斷言的使用](https://blog.regehr.org/archives/1091)

### 元件 {#components}

了解你想要檢查的內容也有助於你選擇正確的工具。

與智能合約經常相關的廣泛領域包括：

- **狀態機。** 大多數合約都可以表示為狀態機。考慮檢查 (1) 無法達到無效狀態，(2) 如果狀態有效則可以達到，以及 (3) 沒有狀態會困住合約。

  - Echidna（或 Medusa）是測試狀態機規範的首選工具。然後 hevm 可以驗證最關鍵的轉換。

- **存取控制。** 如果你的系統有特權使用者（例如擁有者、控制器等），你必須確保 (1) 每個使用者只能執行授權的操作，以及 (2) 沒有使用者可以阻止更高特權使用者的操作。

  - Slither、Echidna 和 hevm 可以檢查存取控制是否正確。例如，Slither 可以檢查是否只有白名單中的函式缺少 onlyOwner 修飾符。Echidna 和 hevm 對於更複雜的存取控制很有用，例如只有在合約達到給定狀態時才給予權限。

- **算術運算。** 檢查算術運算的健全性至關重要。自 Solidity 0.8.0 起，算術運算[預設會進行檢查](https://docs.soliditylang.org/en/latest/control-structures.html#checked-or-unchecked-arithmetic)，並在發生溢位/下溢時還原，但你仍然必須檢閱每個 `unchecked` 區塊，並考慮其他算術缺陷，包括捨入問題、精度損失和會困住合約的缺陷。

  - 使用 hevm 進行符號執行是這裡的最佳選擇。如果算術運算超出了 SMT 求解器的範圍，則可以使用 Echidna。

- **繼承正確性。** Solidity 合約嚴重依賴多重繼承。很容易引入諸如遮蔽函式缺少 `super` 呼叫以及誤解 c3 線性化順序等錯誤。

  - Slither 是確保偵測到這些問題的工具。

- **外部互動。** 合約之間會相互互動，而某些外部合約是不應被信任的。例如，如果你的合約依賴外部預言機，如果一半的可用預言機受到損害，它還能保持安全嗎？

  - Echidna 和 hevm 是測試與你的合約進行外部互動的最佳選擇。使用模擬合約來代替你不信任的外部合約。

- **標準一致性。** 以太坊標準（例如 ERC-20）在設計上有著缺陷的歷史。請注意你所建置的標準的限制。
  - Slither、Echidna 和 hevm 將幫助你偵測是否偏離了給定標準。

### 工具選擇備忘錄 {#tool-selection-cheatsheet}

| 元件 | 工具 | 範例 |
| ----------------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 狀態機 | Echidna, hevm | |
| 存取控制 | Slither, Echidna, hevm | [Slither 練習 2](https://github.com/crytic/slither/blob/master/docs/src/tutorials/exercise2.md)、[Echidna 練習 2](https://github.com/crytic/building-secure-contracts/blob/master/program-analysis/echidna/exercises/Exercise-2.md) |
| 算術運算 | hevm, Echidna | [Echidna 練習 1](https://github.com/crytic/building-secure-contracts/blob/master/program-analysis/echidna/exercises/Exercise-1.md)、[hevm Forge 測試教學](https://hevm.dev/std-test-tutorial.html) |
| 繼承正確性 | Slither | [Slither 練習 1](https://github.com/crytic/slither/blob/master/docs/src/tutorials/exercise1.md) |
| 外部互動 | Echidna, hevm | |
| 標準一致性 | Slither, Echidna, hevm | [`slither-erc`](https://github.com/crytic/slither/wiki/ERC-Conformance) |

根據你的目標，還需要檢查其他領域，但這些粗略的重點領域對於任何智能合約系統來說都是一個好的開始。

我們的公開審計包含了已驗證或已測試屬性的範例。考慮閱讀以下報告的 `Automated Testing and Verification` 部分，以檢閱現實世界中的安全屬性：

- [0x](https://github.com/trailofbits/publications/blob/master/reviews/0x-protocol.pdf)
- [Balancer](https://github.com/trailofbits/publications/blob/master/reviews/BalancerCore.pdf)
