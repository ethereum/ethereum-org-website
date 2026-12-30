---
title: "Hegotá：從單一升級到多個升級"
metaTitle: "Hegotá：修訂後的 Heze、Izar 和 Bogotá 計畫"
description: "Hegotá 是最初計畫將 Heze 和 Bogotá 結合為單一以太坊升級的方案。了解核心開發者為何將工作分開，以及 Heze、Izar 和 Bogotá 各自計畫帶來的變更。"
lang: zh-tw
template: upgrade
---

Hegotá 原本計畫為結合 Heze 和 Bogotá 的單一[以太坊](/)網路升級。在 2026 年 12 月 29 日，核心開發者[同意將驗證者金鑰註冊與框架交易分開](https://forkcast.org/calls/acde/252/)，以便驗證者可以率先過渡。修訂後的計畫包含 Heze 及其執行層配套升級，隨後是 Izar，最後是 Bogotá。

「Hegotá」這個名稱結合了「Heze」（共識層升級，以一顆恆星命名）和「Bogotá」（執行層升級，以先前的 Devcon 舉辦地點命名）。它現在描述的是原始計畫，而非即將到來的網路啟用。所有這些升級都將在[格蘭斯特丹](/roadmap/glamsterdam/)之後進行，該升級預定於 2027 年 1 月 26 日在主網上線。

## 修訂後的計畫 {#stages}

1. **Heze 及其執行層配套升級**：讓驗證者和區塊構建者[註冊後量子金鑰](#heze)。該配套分叉尚未命名。尚未設定主網日期：[Forkcast](https://forkcast.org/upgrade/heze/) 預估 2027 年第一季為工作預估時間，而非最終決定。
2. **Izar**：透過名為 PQ Orbit 的過渡設計，[將驗證者轉移到後量子簽章](/roadmap/security/quantum-resistance/#timeline)。它可能只會更改共識層。尚未設定主網日期：[Forkcast](https://forkcast.org/upgrade/izar/) 同樣預估在 Heze 之後的 2027 年第一季為工作預估時間。
3. **Bogotá**：為執行層帶來[框架交易](#frame-transactions)及相關的帳戶變更。在 12 月 29 日的會議上，核心開發者將工作目標維持在 2027 年第一季末或第二季初。這並非確認的日期。預計會有相應的共識層升級，但其名稱和內容尚未確定。

## 為 Heze 及其配套升級計畫的變更 {#heze}

後量子金鑰註冊（EIP-8483）需要在兩個層級上進行變更，並且是執行層配套升級中唯一計畫的 EIP。其他變更則在共識層上。

- **後量子金鑰註冊（[EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)）**：讓[驗證者](/glossary/#validator)和區塊構建者在需要之前，有一種方法可以註冊後量子金鑰。這是準備工作，而非轉換本身：註冊金鑰不會改變任何人目前的簽署方式。
- **不再有新的 0x00 驗證者（[EIP-8365](https://eips.ethereum.org/EIPS/eip-8365)）**：停止存款使用原始的 `0x00` [提款憑證](/developers/docs/consensus-mechanisms/pos/withdrawal-credentials/)建立新的驗證者。該規則在處理存款時適用，因此也涵蓋了升級啟用時仍在等待的存款。在目前的規格下，被拒絕存款中的 ETH 將無法收回。現有的 `0x00` 驗證者不受影響：他們可以繼續驗證、接收充值並切換為執行層提款憑證。
- **信標鏈清理（[EIP-8015](https://eips.ethereum.org/EIPS/eip-8015)）**：從信標鏈中移除舊的存款和 `eth1data` 欄位，因為自從在[佩克特拉](/roadmap/pectra/)中將存款移入協定後，這些欄位已不再需要。

### 誰來註冊金鑰 {#registration}

涉及兩個角色，且他們可以是不同的人：

- <strong>營運者</strong>負責運行驗證者，並準備新的後量子金鑰。
- <strong>提款地址控制者</strong>授權註冊。它必須從驗證者提款憑證中的地址發送。

具有 `0x01` 或 `0x02` 提款憑證的驗證者可以註冊。仍然具有 `0x00` 憑證的驗證者必須先切換為執行層提款憑證。

未註冊的驗證者會發生什麼事是由 Izar 決定的，而不是 Heze。[目前的 Izar 草案（EIP-8558）](https://eips.ethereum.org/EIPS/eip-8558)將僅在驗證者具有已定案的註冊或有效合併到另一個驗證者時，才保持其活躍狀態。其他驗證者將被退出。具有 `0x00` 憑證的已退出驗證者沒有提款地址，因此其資金將保持鎖定狀態。註冊截止日期和延遲註冊的規則仍在討論中。

註冊尚未上線。[查看驗證者注意事項](/staking/#validator-notice)。

## 計畫納入 Bogotá 的框架交易 {#frame-transactions}

<EipTag upgrade="bogota" id={8141} />

框架交易（EIP-8141）引入了一種交易類型，將檢查授權、核准 Gas 支付和執行請求操作的步驟分開。

現今大多數的以太坊帳戶依賴單一私鑰的簽章來提交交易。[帳戶抽象化](/roadmap/account-abstraction/)已經讓使用者能透過智能合約和其他工具採用更具彈性的錢包規則。框架交易建立在該工作的基礎上，允許帳戶在協定內定義如何核准交易以及如何支付費用。

這為錢包開發人員提供了更多彈性，以支援金鑰輪替、多重核准、批次處理操作以及代使用者支付交易手續費等功能。它也為帳戶採用旨在抵禦量子攻擊的簽章方案提供了一條途徑。

當 Bogotá 啟用時，現有的錢包和交易並不會自動變得抗量子。帳戶必須選擇加入，錢包需要支援新的交易類型和遷移機制，而依賴原始帳戶簽章的應用程式可能需要進行變更。有關更廣泛的網路過渡，請參閱[以太坊的後量子計畫](https://pq.ethereum.org/plan/)。

## 計畫納入 Bogotá 的其他變更 {#other-scheduled-changes}

採用新的簽章類型和停用舊金鑰是分開的步驟。帳戶的原始金鑰可用於交易和檢查簽章的合約中，且每種途徑都有其專屬的提案。

- **停用帳戶的原始金鑰（[EIP-7851](https://eips.ethereum.org/EIPS/eip-7851)）**：讓使用委託錢包程式碼的帳戶永久關閉其原始金鑰發送交易的權限，同時仍能更新該委託。
- **限制舊簽章復原（[EIP-8151](https://eips.ethereum.org/EIPS/eip-8151)）**：變更協定的簽章復原函數（`ecrecover`）處理已遷移帳戶的方式，因此其舊金鑰無法繼續在依賴該函數的應用程式中授權操作。具有自身簽章驗證程式碼的合約不在此限，需要另外注意。
- **保留 EVM 指令（[EIP-8163](https://eips.ethereum.org/EIPS/eip-8163)）**：為以太坊主網以外的 EVM 網路所使用的擴充功能保留一個指令碼。它不會為主網新增任何新行為。

進一步的提案 VOUCH（[EIP-8565](https://eips.ethereum.org/EIPS/eip-8565)）將允許已遷移的帳戶為僅接受 `ecrecover` 的合約授權單一簽章。它正在開發網上進行測試，但尚未確認納入升級。

### SELFDESTRUCT 會發生什麼事 {#selfdestruct}

此變更不會移除 `SELFDESTRUCT`。核心開發者[放棄了在此次升級中停用它](https://forkcast.org/calls/acde/252/)（EIP-4758）的計畫。相反地，[EIP-8141 草案](https://eips.ethereum.org/EIPS/eip-8141)新增了一項尚未上線的範圍更窄的規則：如果發送框架交易的帳戶呼叫 `SELFDESTRUCT`，它將保留其隨機數、程式碼和儲存空間，而其餘額仍將轉給受益人。其他所有帳戶的行為將與目前相同。

## 範圍決定與測試 {#scope}

較舊的資料來源仍將 Hegotá 描述為單一升級，包括早於 12 月 29 日決定的 [Hegotá meta EIP（EIP-8081）](https://eips.ethereum.org/EIPS/eip-8081)。當它們與[修訂後的計畫](#stages)有所不同時，以核心開發者會議的最新內容為準。Forkcast 現在將 [Heze](https://forkcast.org/upgrade/heze/)、[Izar](https://forkcast.org/upgrade/izar/) 和 [Bogotá](https://forkcast.org/upgrade/bogota/) 作為獨立的升級進行追蹤。

在 [2026 年 12 月 17 日的核心開發者執行層會議](https://forkcast.org/calls/acde/251/)上，核心開發者排定了 EIP-7851、EIP-8151 和 EIP-8163，並拒絕了大多數其他候選提案，包括驗證者掃描閾值提案（EIP-8148）以及來自格蘭斯特丹安全性審查的兩項 EVM 變更（EIP-8455 和 EIP-8456）。額外的簽章驗證者仍在討論中，預設並未包含在內。核心開發者已提議在 2027 年 1 月 16 日至 18 日的工作坊前後凍結 Bogotá 規格。

第一個聯合執行層與共識層開發網（hegota-devnet-0）[已於 2026 年 12 月 14 日啟動](https://forkcast.org/calls/acdt/107/)。它測試了框架交易、後量子金鑰註冊、信標鏈清理、`0x00` 驗證者變更、EIP-7851 和 EIP-8151。第二個開發網 [hegota-devnet-1](https://dora.hegota-devnet-1.ethpandaops.io/) 於 2026 年 12 月 29 日啟動。兩者都是在計畫變更前命名的。

排定的功能是目前的計畫。在啟用前的測試期間，它們仍可能發生變化。

## FOCIL {#focil}

分叉選擇強制包含清單（FOCIL，EIP-7805）先前被提議作為 Hegotá 的共識層主打功能，以改善[抗審查性](/roadmap/security/#censorship-resistance)。在其支持者撤回對將其納入此次升級的支援後，核心開發者[於 2026 年 12 月 10 日拒絕將 FOCIL 納入 Hegotá](https://forkcast.org/calls/acdc/193/)。

## 進一步閱讀 {#further-reading}

- [核心開發者執行層會議 #252](https://forkcast.org/calls/acde/252/) — 2026 年 12 月 29 日關於分開升級的決定
- [EIP-8483 技術規格](https://eips.ethereum.org/EIPS/eip-8483) — 後量子資料註冊
- [EIP-8558 技術規格](https://eips.ethereum.org/EIPS/eip-8558) — PQ Orbit，Izar 的草案設計
- [EIP-8141 技術規格](https://eips.ethereum.org/EIPS/eip-8141) — 框架交易
- Forkcast：[Heze](https://forkcast.org/upgrade/heze/)、[Izar](https://forkcast.org/upgrade/izar/) 和 [Bogotá](https://forkcast.org/upgrade/bogota/) — 每次升級的提案和測試里程碑
- [Hegotá Meta EIP（EIP-8081）](https://eips.ethereum.org/EIPS/eip-8081) — 最初合併升級的範圍
- [以太坊的後量子過渡](https://pq.ethereum.org/transition/) — 計畫在未來升級中進行的工作
- [以太坊路線圖](/roadmap/)
