---
title: "用於第一層 (L1) 區塊驗證的 zkEVM"
description: "了解零知識證明如何驗證以太坊區塊執行，從而實現更高的吞吐量並降低驗證者硬體需求。"
lang: zh-tw
template: roadmap
---

zkEVM 是一種使用[零知識證明](/zero-knowledge-proofs/)來驗證以太坊區塊執行的技術。它不需要每個[驗證者](/glossary/#validator)重新執行區塊中的所有交易，而是由一個專門的參與者（稱為「證明者」）執行區塊，並產生一個密碼學證明來確認執行是正確的。然後，任何節點都可以驗證這個證明——這個過程比重新執行所有交易要便宜好幾個數量級。

<Alert variant="info">
<AlertEmoji text="💡" />
<AlertContent>
<AlertTitle>請勿與 zkEVM 匯總混淆</AlertTitle>
<AlertDescription>
本頁面討論的是使用 zkEVM 來驗證以太坊第一層 (L1) 區塊執行。關於使用 ZK 證明作為第二層 (L2) 解決方案來擴展以太坊的 zkEVM 匯總，請參閱[零知識匯總](/developers/docs/scaling/zk-rollups/)。
</AlertDescription>
</AlertContent>
</Alert>

## 重新執行的問題 {#reexecution-problem}

目前，以太坊使用「N 分之 N」的驗證模型：每個驗證者必須獨立重新執行每個區塊中的每筆交易，以驗證提議的狀態變更是否正確。雖然這種方法最大程度地實現了無須信任，但它也造成了根本性的瓶頸。

問題在於，以太坊的吞吐量受限於一般驗證者所能處理的極限。提高 [Gas 限制](/glossary/#gas-limit)將允許每個區塊包含更多交易，但這也會提高驗證者的硬體需求。這威脅到了去中心化——如果運行驗證者需要昂貴的硬體，能參與保護網路的人就會變少。

zkEVM 為這種權衡提供了解決之道。透過從「每個人都重新執行」轉變為「一人證明，所有人驗證」，以太坊可以安全地提高 Gas 限制，而無需提高驗證者的硬體需求。

## zkEVM 第一層 (L1) 驗證如何運作 {#how-it-works}

zkEVM 驗證將區塊驗證轉變為「N 分之 1」模型：

1. **執行**：證明者執行區塊中的所有交易，追蹤每一個狀態變更
2. **證明**：證明者產生一個密碼學證明（[SNARK 或 STARK](/zero-knowledge-proofs/#types-of-zero-knowledge-proofs)），以證明執行的正確性
3. **驗證**：驗證者最終將驗證該證明，而不是重新執行交易——這比完全重新執行要便宜得多

安全保證保持不變：如果執行不正確，就無法產生有效的證明。不再是每個節點都進行昂貴的運算，而是只有證明者會這麼做——而且驗證的成本夠低，不會對 Gas 限制造成約束。

### 類型 1 zkEVM {#type-1-zkevm}

zkEVM 根據其與以太坊的相容性分為不同類型：

- **類型 1**：完全等同於以太坊。不對 EVM 進行任何修改，因此任何以太坊區塊都可以原封不動地被證明
- **類型 2-4**：做出各種權衡，修改 EVM 行為以使證明變得更容易

對於第一層 (L1) 驗證來說，類型 1 是不可或缺的。zkEVM 必須能夠證明任何有效的以太坊區塊，包括邊緣情況和歷史區塊。任何偏離以太坊確切行為的情況都會引發共識問題。

以太坊基金會的 zkEVM 研究專注於與現有以太坊執行完全相容的類型 1 實作。

## 對以太坊的益處 {#benefits}

### 更高的吞吐量 {#higher-throughput}

當驗證成本很低時，Gas 限制就可以安全地提高。這擴展了網路容量，並有助於在高需求期間穩定費用。目前的 Gas 限制部分受限於驗證者硬體——zkEVM 消除了這個限制。

### 更強的去中心化 {#stronger-decentralization}

透過 zkEVM 驗證，驗證者只需要驗證證明，而不需要執行交易。這大幅降低了運行驗證者的硬體需求，使更多人能夠參與保護網路。更高的驗證者多樣性增強了以太坊的抗審查性和韌性。

請注意，證明本身需要大量的運算資源，大於目前驗證者硬體的需求。然而，與驗證不同的是，證明不需要以同樣的方式去中心化：每個區塊只需要一個正確的證明，而且任何人都可以快速驗證它。對證明者市場、證明聚合和硬體加速的研究，旨在確保證明過程保持競爭力和可及性，而不是集中在少數大型營運商手中。

### 可預測的最終性 {#predictable-finality}

無論區塊複雜度如何，證明驗證都在恆定時間內運作。這使得證明時間更具可預測性，並減少了當驗證者難以及時處理複雜區塊時可能發生的錯失證明情況。

## 即時證明的挑戰 {#realtime-proving}

zkEVM 第一層 (L1) 驗證的主要挑戰是速度。以太坊區塊每 12 秒產生一次，這意味著證明需要在相似的時間範圍內產生，才能對共識有用。

證明速度已經變得快許多：在 [Ethproofs](https://ethproofs.org/) 上追蹤的幾個 zkVM 證明者已經展示了在 10 秒內證明主網（Mainnet）區塊的能力。然而，證明時間並不等同於已準備好用於共識。為了讓證明對共識產生作用，它們還必須可靠地為每個區塊產生、在網路上共享並及時驗證。現在的研究重點是透過以下方式縮小這個差距，並使即時證明在運行成本上變得可負擔：

- **平行化**：將證明工作分配到多台機器上
- **專用硬體**：設計針對 ZK 證明最佳化的電路和硬體
- **演算法改進**：更有效率的證明系統和電路設計
- **增量證明**：在交易執行時產生證明，而不是在執行之後

## 目前的研究與實作 {#current-research}

以太坊基金會的 [zkEVM 團隊](https://zkevm.ethereum.foundation/)主導這項工作。主要的研究方向包括：

- **即時證明**：在 12 秒的時槽內產生完整的區塊證明
- **客戶端整合**：標準化執行客戶端與證明者之間的介面
- **經濟誘因**：設計永續的證明者市場和費用結構

### 選擇性執行證明 {#optional-execution-proofs}

zkEVM 團隊提出了 [EIP-8025](https://eips.ethereum.org/EIPS/eip-8025)（選擇性執行證明），作為用證明取代重新執行的第一步。選擇參與的證明者會產生每個區塊執行的證明，並在網路上共享。選擇驗證這些證明的節點可以在沒有執行層狀態的情況下檢查證明，但在這個選擇性階段，它們[仍然會重新執行每個區塊](https://eips.ethereum.org/EIPS/eip-8025#consensus-layer)。經過驗證的證明只是一個額外的訊號：它不決定分叉選擇，且驗證者絕不能為了等待證明而延遲區塊驗證或驗證者投票。EIP-8025 不會改變共識有效性規則。讓證明取代重新執行將是後續的步驟，需要另外的提案。

EIP-8025 曾被提議納入 Hegotá 升級，但被拒絕納入，這記錄在 Hegotá 規劃 EIP（[EIP-8081](https://eips.ethereum.org/EIPS/eip-8081)）中。它目前仍是草案，並未包含在任何已排定的升級中。

### 實作狀態 {#implementations}

[以太坊基金會的 zkVM 追蹤器](https://zkevm.ethereum.foundation/track)列出了符合其準備就緒標準的 zkVM，這些標準包括開源以及是通過其 ISA 合規性測試的 64 位元 RISC-V 機器。截至 2026 年 12 月，它列出了：

| 實作 | 架構 |
|----------------|--------------|
| [LambdaVM](https://github.com/yetanotherco/lambda_vm) | RV64IM_Zicclsm |
| [OpenVM](https://github.com/openvm-org/openvm) | RV64IM_Zicclsm |
| [ZisK](https://github.com/0xPolygonHermez/zisk) | RV64IMFDAC_Zicclsm |

這些實作使用基於 RISC-V 的虛擬機來執行 EVM 位元組碼，然後產生正確執行的 ZK 證明。最新的測試結果可在追蹤器上查看，而這些及其他 zkVM 的證明效能則在 [Ethproofs](https://ethproofs.org/) 上進行追蹤。

## zkEVM 如何與其他升級配合 {#related-upgrades}

zkEVM 第一層 (L1) 驗證與其他幾個以太坊路線圖項目相關聯：

- **新狀態樹**：分區二元樹（[EIP-8297](https://eips.ethereum.org/EIPS/eip-8297)）被提議用來取代早期的 [Verkle 樹](/roadmap/verkle-trees/)設計，這將為無狀態驗證提供更小的見證資料，並且在設計上更容易證明
- **[無狀態性](/roadmap/statelessness/)**：zkEVM 是一個關鍵的推動因素——有了執行的 ZK 證明，節點不需要完整的狀態就能驗證區塊
- **[PBS](/roadmap/pbs/)**：包含在格蘭斯特丹（Glamsterdam）升級中的內建 PBS（[ePBS](/roadmap/glamsterdam/#epbs)）重構了時槽，讓證明者在區塊可用與驗證者投票截止時間之間獲得更多時間。區塊構建者也可能會整合證明產生過程，或者可能會出現一個獨立的證明者市場
- **[更快的最終性](/roadmap/single-slot-finality/)**：更快的證明產生可以透過密碼學保證支援更快的最終性

<Alert variant="warning">
<AlertEmoji text="🧪" />
<AlertContent>
<AlertDescription>
zkEVM 第一層 (L1) 驗證正處於積極研究階段，尚未整合到正式環境的以太坊客戶端中。選擇性執行證明（EIP-8025）已被提議作為第一步，但尚未排定於網路升級中。
</AlertDescription>
</AlertContent>
</Alert>

## 延伸閱讀 {#further-reading}

- [zkEVM Foundation](https://zkevm.ethereum.foundation) - 官方以太坊基金會 zkEVM 研究中心
- [Ethproofs](https://ethproofs.org/) - 追蹤即時證明以太坊的競賽
- [EIP-8025：選擇性執行證明](https://eips.ethereum.org/EIPS/eip-8025) - 技術規範
- [EIP-8025：將選擇性執行證明引入 Hegotá](https://zkevm.ethereum.foundation/blog/eip-8025-optional-execution-proofs-hegota) - 以太坊基金會 zkEVM 團隊
- [zkevm.fyi](https://zkevm.fyi) - 關於第一層 (L1) zkEVM 的技術書籍
- [PSE zkEVM 規範](https://github.com/privacy-scaling-explorations/zkevm-specs) - 技術規範
- [The Verge](https://vitalik.eth.limo/general/2024/10/23/futures4.html) - Vitalik 對驗證改進的概述
- [EF zkEVM 部落格](https://zkevm.ethereum.foundation/blog) - 來自以太坊基金會 (EF) 團隊的效能分析
