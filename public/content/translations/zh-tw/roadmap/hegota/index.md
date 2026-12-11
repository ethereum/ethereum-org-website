---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá 是計畫在格蘭斯特丹之後進行的以太坊升級。了解框架交易（讓帳戶採用新的簽章類型）以及目前已排定的其他變更。"
lang: zh-tw
template: upgrade
---

Hegotá 是預計在 [格蘭斯特丹](/roadmap/glamsterdam/) 之後進行的 [以太坊](/) 網路升級。它的命名結合了「Bogotá」（執行層升級，以先前的 Devcon 舉辦地命名）和「Heze」（共識層升級，以一顆恆星命名）。

Hegotá 正處於早期規劃階段。目前已排定納入四項變更，以框架交易為主，但完整的範圍和啟用日期尚未決定。

在 [12 月 8 日的更新](https://blog.ethereum.org/2026/12/08/pqai-2)中，以太坊基金會表示傾向將主網上的 Hegotá 目標定在 2027 年第一季，為以太坊的執行層帶來後量子保護。另一個針對同一季度在共識層提供後量子保護的提案仍在開發中。這些是目標，而非確認的啟用日期。

## 框架交易 {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

框架交易 (EIP-8141) 讓 [帳戶](/glossary/#account) 自行決定什麼才算是有效的交易，而不是由協定堅持使用一種固定的簽章方案。

如今，每筆交易的授權方式都相同：來自一把金鑰的一個簽章。[智能合約帳戶](/roadmap/account-abstraction/) 透過將交易路由至額外的基礎設施來解決這個問題，但這會消耗燃料並增加可能發生故障的活動組件。

框架交易將檢查工作移至帳戶本身。帳戶執行自己的驗證邏輯，因此目前需要額外基礎設施才能實現的功能（社交恢復、支出限制、需要多次批准、讓其他人支付燃料費用）將成為協定直接支援的功能。

由於帳戶可以選擇自己的規則，它也可以選擇量子電腦無法破解的簽章方案。這使其成為邁向 [抗量子性](/roadmap/security/#quantum-resistance) 以及打造更好錢包的一步。

## 其他已排定的變更 {#other-scheduled-changes}

- **後量子金鑰註冊 (EIP-8483)**：讓[驗證者](/glossary/#validator)和區塊建構者在未來轉換為後量子簽章之前，註冊抗量子公鑰。註冊金鑰本身不會啟用任何功能。
- **不再新增 0x00 驗證者 (EIP-8365)**：停止使用原始的 `0x00` [提款憑證](/staking/withdrawals/)建立新的驗證者。升級後，原本會建立驗證者的存款將不會建立驗證者，且核心開發者[同意其 ETH 將被銷毀](https://forkcast.org/calls/acdc/193/)。現有的 `0x00` 驗證者將繼續運作，並仍可更新其憑證。
- **信標鏈清理 (EIP-8015)**：從信標鏈中移除舊的存款和 `eth1data` 欄位，因為自[佩克特拉](/roadmap/pectra/)升級將存款移入協定後，這些欄位已不再需要。

## Hegotá 中還有什麼 {#scope}

完整的範圍尚未決定。核心開發者[目標在 2026 年 12 月定案](https://forkcast.org/calls/acde/250/)。請參閱下方資源以了解各提案的狀態。

目前考慮納入的提案包括 EIP-3298、EIP-4758、EIP-5920、EIP-7668、EIP-7709、EIP-7906、EIP-7979、EIP-8077、EIP-8116、EIP-8131、EIP-8148、EIP-8151、EIP-8163、EIP-8250、EIP-8253、EIP-8272、EIP-8279、EIP-8298 和 EIP-8360。被考慮意味著客戶端團隊正在評估一項提案，並不代表它一定會在 Hegotá 中發布。

## FOCIL {#focil}

分叉選擇強制包含清單（FOCIL，或 EIP-7805）曾被提議作為 Hegotá 共識層的重頭戲。在其支持者撤回支持後，核心開發者[於 2026 年 12 月 10 日拒絕將 FOCIL 納入 Hegotá](https://forkcast.org/calls/acdc/193/)，因此它不再是此次升級的一部分。

FOCIL 關乎[抗審查性](/roadmap/security/#censorship-resistance)：確保有效的交易能夠進入區塊，即使構建區塊的人寧願將其排除在外。它會將該決定分散給許多驗證者。委員會將各自提出一份應包含的交易清單，而協定的規則將強制區塊建構者遵守這些清單。

## 進一步閱讀 {#further-reading}

- [Forkcast：Hegotá](https://forkcast.org/upgrade/hegota) — 每項提案的即時狀態
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081)
- [EIP-8141 技術規範](https://eips.ethereum.org/EIPS/eip-8141)
- [EIP-8483 技術規範](https://eips.ethereum.org/EIPS/eip-8483)
- [EIP-7805 技術規範](https://eips.ethereum.org/EIPS/eip-7805)
- [以太坊路線圖](/roadmap/)
