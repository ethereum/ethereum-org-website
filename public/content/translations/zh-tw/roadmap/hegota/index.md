---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá 是計畫在格蘭斯特丹之後進行的以太坊升級。探索為錢包、驗證者和網路計畫的變更，並追蹤升級的進度。"
lang: zh-tw
template: upgrade
---

Hegotá 是預計在[格蘭斯特丹](/roadmap/glamsterdam/)之後進行的[以太坊](/)網路升級。它的名稱結合了「Bogotá」（執行層升級，以先前的 Devcon 舉辦地點命名）和「Heze」（共識層升級，以一顆恆星命名）。

Hegotá 專注於讓帳戶能夠轉移到抗量子身分驗證，並為驗證者日後更改其簽章做好準備。框架交易（Frame transactions）是計畫在此次升級中推出的主要功能。第一個聯合執行層與共識層開發網（hegota-devnet-0）[已於 2026 年 12 月 14 日啟動](https://forkcast.org/calls/acdt/107/)。測試正在進行中，部分規格和範圍仍在確定中。

Hegotá 尚未有確認的主網啟用日期。在 [2026 年 12 月 8 日的更新](https://blog.ethereum.org/2026/12/08/pqai-2)中，以太坊基金會提倡在 2027 年第一季發布，以為執行層帶來後量子保護。[路線圖](/roadmap/)顯示了來自 [Forkcast](https://forkcast.org/upgrade/hegota/) 的目前工作預估，這可能與該目標有所不同。轉換為後量子共識簽章的設計正在獨立進行。

## 框架交易 {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

框架交易（EIP-8141）引入了一種交易類型，將檢查授權、核准 Gas 支付和執行請求操作的步驟分開。

現今大多數的以太坊帳戶依賴單一私鑰的簽章來提交交易。[帳戶抽象化](/roadmap/account-abstraction/)已經讓使用者能透過智能合約和其他工具採用更具彈性的錢包規則。框架交易建立在該工作的基礎上，允許帳戶在協定內定義如何核准交易以及如何支付費用。

這為錢包開發人員提供了更多彈性，以支援金鑰輪替、多重核准、批次處理操作以及代使用者支付交易手續費等功能。它也為帳戶採用旨在抵禦量子攻擊的簽章方案提供了一條途徑。

當 Hegotá 啟用時，現有的錢包和交易並不會自動變得抗量子。錢包將需要支援新的交易類型和遷移機制，而依賴原始帳戶簽章的應用程式可能需要進行變更。有關更廣泛的網路過渡，請參閱[以太坊的後量子計畫](https://pq.ethereum.org/plan/)。

## 其他已排定的變更 {#other-scheduled-changes}

- **後量子金鑰註冊（EIP-8483）**：讓具有執行層提款憑證的[驗證者](/glossary/#validator)和區塊構建者在未來的共識升級之前，註冊用於後量子身分驗證的資料。註冊金鑰不會改變驗證者或構建者目前的簽署方式。
- **不再有新的 0x00 驗證者（EIP-8365）**：停止使用原始的 `0x00` [提款憑證](/staking/withdrawals/)建立新的驗證者。在目前的規格下，為建立此類驗證者而存入的 ETH 將無法收回。現有的 `0x00` 驗證者可以繼續驗證、接收充值並更新其憑證。
- **信標鏈清理（EIP-8015）**：從信標鏈中移除舊的存款和 `eth1data` 欄位，因為自從在[佩克特拉](/roadmap/pectra/)中將存款移入協定後，這些欄位已不再需要。
- **停用帳戶的原始金鑰（[EIP-7851](https://eips.ethereum.org/EIPS/eip-7851)）**：讓使用委託錢包程式碼的帳戶永久關閉其原始金鑰發送交易的權限，同時仍能更新該委託。
- **限制舊簽章復原（[EIP-8151](https://eips.ethereum.org/EIPS/eip-8151)）**：變更協定的簽章復原函數（`ecrecover`）處理已遷移帳戶的方式，因此除非帳戶的程式碼接受該簽章，否則其舊金鑰無法繼續在應用程式中授權操作。某些依賴此函數的應用程式可能需要進行變更。
- **保留 EVM 指令（[EIP-8163](https://eips.ethereum.org/EIPS/eip-8163)）**：為以太坊主網以外的 EVM 網路所使用的擴充功能保留一個指令碼。它不會為主網新增任何新行為。

[驗證者簽章如何保護網路](/roadmap/security/quantum-resistance/#protecting-the-network)

## Hegotá 中還有什麼 {#scope}

在 [2026 年 12 月 17 日的核心開發者執行層會議](https://forkcast.org/calls/acde/251/)上，核心開發者排定了 EIP-7851、EIP-8151 和 EIP-8163，並拒絕了大多數其他候選提案，包括驗證者掃描閾值提案（EIP-8148）以及來自格蘭斯特丹安全性審查的兩項 EVM 變更（EIP-8455 和 EIP-8456）。額外的簽章驗證者仍在討論中，預設並未包含在內。

第一個 Hegotá 開發網測試了框架交易、後量子金鑰註冊、信標鏈清理、`0x00` 驗證者變更、EIP-7851 和 EIP-8151。

在 [Forkcast 上追蹤 Hegotá](https://forkcast.org/upgrade/hegota/) 以獲取最新的納入狀態和測試里程碑。排定的功能是目前的計畫；在啟用前的測試期間，它們仍可能發生變化。

## FOCIL {#focil}

分叉選擇強制包含清單（FOCIL，EIP-7805）先前被提議作為 Hegotá 的共識層主打功能，以改善[抗審查性](/roadmap/security/#censorship-resistance)。在其支持者撤回對將其納入此次升級的支援後，核心開發者[於 2026 年 12 月 10 日拒絕將 FOCIL 納入 Hegotá](https://forkcast.org/calls/acdc/193/)。

## 進一步閱讀 {#further-reading}

- [Forkcast：Hegotá](https://forkcast.org/upgrade/hegota/) — 提案和測試里程碑的即時狀態
- [Hegotá Meta EIP（EIP-8081）](https://eips.ethereum.org/EIPS/eip-8081) — 升級的技術範圍
- [EIP-8141 技術規格](https://eips.ethereum.org/EIPS/eip-8141) — 框架交易
- [EIP-8483 技術規格](https://eips.ethereum.org/EIPS/eip-8483) — 後量子資料註冊
- [以太坊的後量子過渡](https://pq.ethereum.org/transition/) — 計畫在未來升級中進行的工作
- [以太坊路線圖](/roadmap/)
