---
title: "擴容以太坊"
description: "Rollup 在鏈下將交易批次處理，從而降低使用者的成本。透過原始 Danksharding 新增並透過 PeerDAS 擴展的資料塊，使得 Rollup 發佈到以太坊的資料變得便宜許多。"
lang: zh-tw
image: /images/roadmap/roadmap-transactions.png
alt: "以太坊路線圖"
template: roadmap
---

以太坊使用 [layer 2](/layer-2/learn/#how-does-layer-2-work)（也稱為 Rollup）進行擴容，它將交易批次處理並將結果發送到以太坊。Rollup 已經讓交易比在以太坊主網上更便宜，而且還可以進一步最佳化以降低終端使用者的成本。Rollup 也依賴一些中心化元件，開發人員可以在 Rollup 成熟時將其移除。

## 降低資料成本 {#making-data-cheaper}

匯總收集大量交易，執行它們並將結果提交給以太坊。這會產生大量需要公開可用的資料，以便任何人都可以自行執行交易並驗證匯總營運商是否誠實。如果有人發現差異，他們可以提出挑戰。

### 原始 Danksharding {#proto-danksharding}

過去，匯總資料一直永久儲存在以太坊上，這非常昂貴。使用者在匯總上支付的交易成本中，超過 90% 是由於這種資料儲存造成的。為了降低交易成本，我們可以將資料移至新的暫時性「資料塊」儲存中。資料塊比較便宜，因為它們不是永久性的；一旦不再需要，它們就會從以太坊中刪除。長期儲存匯總資料成為需要它的人的責任，例如匯總營運商、交易所、索引服務等。將資料塊交易新增至以太坊是稱為「原始 Danksharding」升級的一部分。

透過原始 Danksharding，可以將許多資料塊新增至以太坊區塊中。這使得以太坊的吞吐量能夠再次大幅提升（超過 100 倍），並大幅降低交易成本。

### 丹克分片 {#danksharding}

擴展資料塊資料的第二階段很複雜，因為它需要新的方法來檢查匯總資料在網路上是否可用，並且依賴[驗證者](/glossary/#validator)分離其[區塊](/glossary/#block)建構和區塊提案的職責。它還需要一種方法來透過密碼學證明驗證者已經驗證了資料塊資料的一小部分。

這第二個步驟被稱為「[丹克分片](/roadmap/danksharding/)」。[資料可用性抽樣 (DAS)](/developers/docs/data-availability) 的第一種形式已於 2025 年 12 月作為 [PeerDAS](/roadmap/fusaka/peerdas/) 上線，它讓網路能夠透過每次隨機抽樣幾千位元組來確認資料的可用性。[內建的提案者與建構者分離](/roadmap/pbs/)計畫於格蘭斯特丹升級中進行。它將目前透過 MEV-Boost 在協定外已存在的分離機制引入協定內。

<ButtonLink variant="outline-color" href="/roadmap/danksharding/">更多關於丹克分片的資訊</ButtonLink>

## 去中心化匯總 {#decentralizing-rollups}

[匯總](/layer-2)已經在為以太坊擴容。一個[豐富的匯總專案生態系統](https://ethbeat.org/layer2s/tvs)正讓使用者能夠快速且廉價地進行交易，並提供一系列的安全保證。然而，匯總在初始階段使用了中心化的定序器（在將交易提交給以太坊之前，負責所有交易處理和聚合的電腦）。這容易受到審查，因為定序器營運商可能會受到制裁、賄賂或以其他方式被妥協。同時，[匯總在驗證傳入資料的方式上各有不同](https://ethbeat.org/layer2s/summary)。最好的方法是由「證明者」提交[詐欺證明](/glossary/#fraud-proof)或有效性證明，但並非所有匯總都已達到這個階段。即使是那些確實使用有效性/詐欺證明的匯總，也只使用一小群已知的證明者。因此，擴容以太坊的下一個關鍵步驟是將執行定序器和證明者的責任分配給更多人。

<ButtonLink variant="outline-color" href="/developers/docs/scaling/">更多關於匯總的資訊</ButtonLink>

## 使用 zkEVM 擴容以太坊主網 {#zkevm}

匯總並非唯一的擴容途徑。如今，每個[驗證者](/glossary/#validator)都會重新執行每個區塊中的每筆交易，這限制了以太坊主網在不提高硬體要求的情況下所能處理的交易量。有了 zkEVM，單一證明者會執行區塊並產生一個[零知識證明](/zero-knowledge-proofs/)來證明執行正確，而驗證者則改為檢查該證明。檢查證明的成本遠低於重新執行，因此主網可以處理更多交易，而無需迫使驗證者使用昂貴的硬體。

<ButtonLink variant="outline" href="/roadmap/zkevm/">更多關於 zkEVM 的資訊</ButtonLink>

## 目前進展 {#current-progress}

原始 Danksharding 已於 2024 年 3 月作為 Cancun-Deneb (「Dencun」) 網路升級的一部分成功實作。自實作以來，匯總已開始利用資料塊儲存，從而降低了使用者的交易成本，並在資料塊中處理了數百萬筆交易。

PeerDAS 作為 DAS（資料可用性抽樣）的第一種形式，已於 2025 年 12 月 3 日隨富薩卡升級上線。隨後，兩次僅限資料塊參數 (BPO) 的分叉提高了資料塊容量：2025 年 12 月 9 日的 BPO1（目標 10，最大 15）和 2026 年 1 月 7 日的 BPO2（目標 14，最大 21）。完整丹克分片的工作仍在繼續，而內建的 PBS（提案者與建構者分離）計畫於[格蘭斯特丹升級](/roadmap/glamsterdam/#epbs)中進行。去中心化 Rollup 基礎設施是一個漸進的過程——有許多不同的 Rollup 正在建構略有不同的系統，並將以不同的速度完全去中心化。

[更多關於 Dencun 網路升級及其影響的資訊](/roadmap/dencun/)

<QuizWidget quizKey="scaling" />
