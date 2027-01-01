---
title: "更安全的以太坊"
description: "以太坊的路線圖在今日強化了區塊生產與抗審查性，同時為量子電腦、AI 的進步以及未來數十年的可靠運作做好協定上的準備。"
lang: zh-tw
image: /images/roadmap/roadmap-security.png
alt: "以太坊路線圖"
template: roadmap
summaryPoints:
  - 諸如協議內建提案者與建構者分離及包含清單等近期強化升級正在積極開發中
  - 研究人員正為量子電腦與 AI 的進步準備以太坊的密碼學與軟體
  - 協定簡化消除了複雜性並縮小了以太坊的攻擊面
---

以太坊已經是一個非常安全、去中心化的[智能合約](/glossary/#smart-contract)平台。路線圖旨在透過**在今日強化網路，同時為可能在數年後才會出現的威脅做好準備**，使其在未來數十年保持這種狀態。近期升級可在 [forkcast.org](https://forkcast.org) 追蹤，而較長期的路線圖草案則發布於 [strawmap.org](https://strawmap.org)。

<ExpandableCard title="以太坊今天安全嗎？" eventCategory="/roadmap/security" eventName="clicked is ethereum secure today?">

是的。以太坊自 2015 年以來持續運作，從未停機。本頁面上的改進使一個已經很安全的網路更難以被攻擊、審查或破壞。

</ExpandableCard>

## 無須信任的區塊建構 {#trustless-block-building}

現今大多數的以太坊區塊是透過分工來組裝的：專業的建構者盡可能建構出最有價值的區塊，而輪到提議的[驗證者](/glossary/#validator)則提出最佳報價。這防止了專業的區塊建構將[質押](/glossary/#staking)集中在最大的營運商手中，但自 2022 年以來，它一直依賴網路無法驗證的協定外軟體。

**協議內建提案者與建構者分離 (ePBS，或 EIP-7732)** 將這種分工移入協定中，消除了對中繼器（目前在建構者和驗證者之間傳遞區塊的第三方中間人）的信任需求。ePBS 是[格蘭斯特丹](/roadmap/glamsterdam/)升級的一部分，該升級自 2026 年 10 月 6 日起已在 Sepolia 測試網上線，並自 2026 年 12 月 15 日起在 [Hoodi 測試網](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule)上線。[主網啟用預定於 2027 年 1 月 26 日](https://forkcast.org/upgrade/glamsterdam)。

<ButtonLink variant="outline" href="/roadmap/pbs/">更多關於提案者與建構者分離的資訊</ButtonLink>

## 抗審查性 {#censorship-resistance}

具備抗審查性的網路意味著沒有人可以阻止有效的交易上鏈。**分叉選擇強制包含清單 (FOCIL，或 EIP-7805)** 讓許多驗證者對區塊必須包含的內容有發言權：他們發布待處理交易的清單，並要求區塊構建者必須包含這些交易。沒有任何單一參與者可以悄悄地將你的交易排除在外。

FOCIL 被提議用於 [Hegotá](/roadmap/hegota/#focil)（原先計畫在格蘭斯特丹之後進行的合併升級），但核心開發者[在 2026 年 12 月 10 日拒絕將其納入 Hegotá](https://forkcast.org/calls/acdc/193/)。對加密記憶體池 (mempool) 的研究仍在繼續，這將隱藏等待中交易的內容，直到它們安全地包含在區塊中。

## 更快的最終性 {#faster-finality}

對使用者而言，[最終性](/glossary/#finality)是交易成為永久性記錄的時刻，此時若要撤銷該交易，將要求攻擊者控制巨額的質押 ETH。現今最終性大約需要 15 分鐘，而**研究人員希望大幅縮短這個時間**。研究已經探索了幾種設計，包括單時槽最終性、三時槽最終性以及 Minimmit（一種在單輪投票後即可將區塊定案的協定）。2026 年 9 月，以太坊基金會協定團隊將分離最終性與區塊生產的[「解耦共識」(decoupled consensus)](https://blog.ethereum.org/2026/09/07/protocol-priorities#fast-finality) 命名為其實現更快最終性的設計方向。此後，後量子安全成為了優先事項：2026 年 12 月，核心開發者[排除了短期內採用解耦共識的可能性](https://forkcast.org/calls/acdc/193/)，並[選擇了一項針對驗證者投票方式的過渡性後量子變更](https://forkcast.org/calls/acdc/194/)，作為即將到來的 Izar 升級的主要功能。幾秒鐘內的最終性仍然是 [strawmap](https://strawmap.org/) 上的一個長期目標，目前尚未安排任何加速最終性的升級。

作為防範偽造驗證者簽章的預防措施，針對簽署衝突投票的驗證者的自動懲罰（罰沒）預定於 2027 年 1 月 7 日起在主網上暫停，直到 [Izar 升級](/roadmap/security/quantum-resistance/#timeline)將驗證者轉移至量子安全簽章（[EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)）為止。將衝突區塊定案所需的質押 ETH 數量不會改變。驗證者如果為同一個時槽提案兩個不同的區塊，仍然會損失質押，且如果社群同意，仍然可以透過協調升級來懲罰攻擊者。[驗證者需要在 2027 年 1 月 7 日之前更新其客戶端](/staking/#validator-notice)。

<ButtonLink variant="outline" href="/roadmap/single-slot-finality/">更多關於更快最終性研究的資訊</ButtonLink>

## 具備韌性的驗證者 {#resilient-validators}

驗證者通常是一台持有一把簽署金鑰的機器。**分散式驗證者技術 (DVT)** 將該單一機器替換為一個共享金鑰並共同簽署的機器委員會，因此一台電腦故障或一把金鑰被盜不會導致驗證者停機。DVT 已在正式環境中上線，並被質押營運商大規模使用。2026 年 1 月，維塔利克·布特林提出了一個簡化的協定層級變體，稱為 DVT-lite；這是一個早期提案，尚未安排分叉。

網路也透過[客戶端多樣性](/developers/docs/nodes-and-clients/client-diversity/)來保護自己：以太坊運行在幾個獨立建構的軟體實作上，因此一個客戶端中的錯誤不會影響網路的其餘部分。

兩個早期的研究想法：view-merge 和[秘密領袖選舉](/roadmap/secret-leader-election/)，已不再是活躍的路線圖項目。

<ButtonLink variant="outline" href="/staking/dvt/">更多關於分散式驗證者技術的資訊</ButtonLink>

## 抗量子性 {#quantum-resistance}

以太坊使用[密碼學](/glossary/#cryptography)來保持網路安全並保護使用者資金。最終，其中一些密碼學方法將**容易受到量子電腦的攻擊**，量子電腦解決特定數學問題的速度比傳統機器快上指數倍。

<strong>現今沒有任何量子電腦可以破解以太坊的密碼學。</strong>所需的硬體尚未大規模存在。但最近的研究表明，這個差距縮小的速度比先前預期的要快。2026 年 3 月，Google Quantum AI 發表了一篇論文，估計破解 256 位元橢圓曲線密碼學（以太坊用於帳戶簽章的類型）大約需要 1,200 個邏輯量子位元，比早期的估計少了約 20 倍。

密碼學轉換需要數年的時間來安全地規劃和執行，因此準備工作現在就已經開始，遠在硬體出現之前。已確定有四個領域需要後量子升級：驗證者共識簽章 (BLS)、用於資料可用性的承諾方案 (KZG)、帳戶簽章 (ECDSA)，以及[匯總](/glossary/#rollups)所使用的零知識證明 (ZK-proof) 系統。

以太坊基金會於 2026 年 1 月成立了專門的**後量子安全團隊**，其工作在 [pq.ethereum.org](https://pq.ethereum.org) 上公開追蹤。活躍的工作包括基於雜湊的驗證者簽章 (leanXMSS) 搭配一個最小化的 zkVM (leanVM)，以有效地聚合較大的量子安全簽章，以及截至 2026 年 12 月，已有數個後量子測試網。

[框架交易 (EIP-8141)](https://eips.ethereum.org/EIPS/eip-8141) 已[排定納入計畫中的波哥大升級](/roadmap/hegota/#frame-transactions)。它們將允許帳戶透過原生的[帳戶抽象化](/roadmap/account-abstraction/)來選擇如何驗證交易，為錢包提供採用量子安全簽署的途徑。這只是一個步驟，而非全網路的遷移。

計畫將由驗證者率先進行。透過 Heze 與一個執行層的配套升級，他們可以註冊新的金鑰。在 Izar 升級中，他們將切換至抗量子簽章。這兩次升級目前都沒有確認的日期。帳戶的可選擇加入變更將在波哥大升級中接續進行，核心開發者正努力在 2027 年第一季末或第二季初實現此目標。這同樣不是確認的日期。[查看完整的後量子時間表](/roadmap/security/quantum-resistance/#timeline)。

Ethlabs 已將更廣泛過渡的[目標設定在 2027 年上半年](https://pq.ethereum.org/plan/)。這並非錢包使用者的最後期限，且錢包、應用程式與[第二層](/layer-2/) 網路將按照各自的步調採用新方法。

<ExpandableCard title="量子電腦今天能竊取我的 ETH 嗎？" eventCategory="/roadmap/security" eventName="clicked can quantum computers steal my ETH today?">

不。現今沒有任何量子電腦可以破解以太坊的密碼學。沒有人知道何時會出現具備這種能力的機器，因此以太坊正在提前做好充分準備。目前，大多數 ETH 持有者不需要因為量子運算而做任何事情。雖然已計畫推出保護帳戶的新方法，但各個錢包的支援情況會有所不同，因此請關注您錢包的官方公告。如果您持有大量的 ETH 或為他人持有金鑰，請[查看最新的後量子指南以了解現在該做什麼](https://pq.ethereum.org/for-you/)。

</ExpandableCard>

<ButtonLink variant="outline" href="/roadmap/security/quantum-resistance/">更多關於抗量子性的資訊</ButtonLink>

## AI 韌性 {#ai-resilience}

AI 模型現在在正式環境軟體中發現錯誤的速度比人類審查的速度還要快，而且它們開始改進已有數十年歷史的演算法。這對以太坊的軟體及其密碼學背後的數學都帶來了壓力。與量子攻擊不同，更好的演算法不需要任何新型硬體。

**現今沒有任何公開已知的 AI 技術能破解以太坊的簽署。** 但以太坊基金會現在將 AI 視為這兩個威脅中較為急迫的一個，並在 2026 年 12 月將後量子與 AI 安全列為全體員工的首要任務。應對措施是強化：轉向保守的、基於雜湊的密碼學，對核心元件進行形式化驗證，以及擁有多個獨立的客戶端團隊，這樣一個客戶端中的錯誤就不會導致整個網路癱瘓。

<ButtonLink variant="outline" href="/roadmap/security/ai-resilience/">更多關於 AI 韌性的資訊</ButtonLink>

## 更簡單且更有效率的協定 {#simpler-and-more-efficient-protocol}

複雜性會為錯誤和漏洞創造機會。路線圖的一部分著重於**簡化以太坊並消除技術債**，使協定更容易維護、稽核和推論。更簡單的協定也讓攻擊者有較少的攻擊面可以探測。

目前已交付：

- **[佩克特拉 (2025 年 5 月)](/roadmap/pectra/)**：引入了 EIP-7702，允許外部擁有帳戶委託給智能合約程式碼，這是邁向完全帳戶抽象化的墊腳石。
- **[富薩卡 (2025 年 12 月)](/roadmap/fusaka/)**：部署了 PeerDAS (EIP-7594)，將資料可用性工作負載分散到整個網路。同時增加了資料塊參數，擴展了匯總的資料吞吐量。
- **[Dencun (2024 年 3 月)](/roadmap/dencun/)**：引入了資料塊交易 (EIP-4844) 以提供更便宜的匯總資料，並限制了 `SELFDESTRUCT` (EIP-6780) 以消除一個長期的複雜性來源。
- **[沙佩拉 (2023 年 4 月)](/staking/withdrawals/)**：允許驗證者提取已質押的 ETH (EIP-4895)，消除了[權益證明](/glossary/#pos) 質押的早期限制。
- **倫敦 (2021 年 8 月)**：透過 EIP-1559 徹底改革了燃料定價，引入了基礎費用和銷毀機制，以實現更可預測的交易成本。

進行中：

- **[格蘭斯特丹](/roadmap/glamsterdam/) (已在 Sepolia 和 Hoodi 上線)**：該升級包含 ePBS (EIP-7732)、區塊層級存取清單 (EIP-7928) 以及燃料定價的變更。主網啟用預定於 2027 年 1 月 26 日。
- **[Heze、Izar 與波哥大](/roadmap/hegota/#stages) (計畫中)**：Heze 與一個執行層的配套升級帶來了後量子金鑰註冊 (EIP-8483)。Izar 將驗證者轉移至後量子簽章。框架交易 (EIP-8141) 則在波哥大中接續進行。這項工作原先計畫作為名為 Hegotá 的單一升級。FOCIL (EIP-7805) 在 2026 年 12 月被拒絕納入 Hegotá。
- **持續進行中**：簡化 [EVM](/developers/docs/evm/)、協調客戶端實作以及逐步淘汰已棄用功能的努力在各個客戶端團隊中持續進行。關於[無狀態性](/roadmap/statelessness/)（讓參與者在不儲存所有資料的情況下驗證鏈）的工作正在圍繞量子安全的二元雜湊樹進行重新設計，這將取代早期的 [Verkle 樹](/roadmap/verkle-trees/)設計。最終的方法仍有待確認。

## 目前進度 {#current-progress}

截至 2026 年 12 月：

- **區塊建構與抗審查性**：ePBS 和區塊層級存取清單已作為格蘭斯特丹的一部分在 Sepolia 和 Hoodi 測試網上線。FOCIL 在 2026 年 12 月被拒絕納入 Hegotá。
- **最終性**：更快的最終性現在排在後量子工作之後。核心開發者在 2026 年 12 月排除了短期內採用解耦共識的可能性，目前尚未安排任何加速最終性的升級。
- **抗量子性**：關於後量子驗證者簽署與共識證明的工作仍在繼續。請參閱[預計後量子變更何時到來](/roadmap/security/quantum-resistance/#timeline)。
- **簡化**：佩克特拉和富薩卡已發布；格蘭斯特丹和 Heze 將進行下一輪的清理工作。

這項工作的任何部分都尚未完成，所有時間表都是估計值，可能會有所變動。

## 延伸閱讀 {#further-reading}

- [量子運算與 AI 將如何改變數位安全](/pqai/)
- [Forkcast：以太坊網路升級追蹤器](https://forkcast.org)
- [Strawmap：以太坊第一層 (L1) 路線圖草案](https://strawmap.org) - _以太坊基金會架構團隊 (EF Architecture)_
- [後量子以太坊](https://pq.ethereum.org) - _以太坊基金會_
- [精簡以太坊路線圖追蹤器](https://leanroadmap.org) - _ReamLabs_
- [權益證明 (PoS) 與最終性](/developers/docs/consensus-mechanisms/pos/#finality)
- [EVM](/developers/docs/evm/)
