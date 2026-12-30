---
title: "為以太坊應對量子電腦做好準備"
description: "量子電腦對以太坊意味著什麼、以太坊如何透過後量子安全措施進行準備、這些變更何時會發生，以及您是否需要採取任何行動。"
lang: zh-tw
image: /images/roadmap/roadmap-future.png
alt: "Ethereum roadmap"
template: roadmap
---

<Alert variant="update">
<AlertContent>
<AlertTitle size="lg">大多數 ETH 持有者目前不需要因為量子運算而轉移他們的 ETH</AlertTitle>
<AlertDescription>

目前沒有任何公開展示的量子電腦能夠破解以太坊的密碼學。未來更強大的機器可能有一天會破解其中一部分，因此以太坊正在提前做好充分準備。

驗證者計畫將率先轉移，而帳戶稍後將能夠選擇加入。[查看計畫的順序和日期](#timeline)。這些升級對錢包使用者來說都不是最後期限。

這僅與量子電腦有關。現今詐騙和恢復詞被盜仍是風險，因此請[繼續保護您的錢包](/security/ethereum/)。

</AlertDescription>
</AlertContent>
</Alert>

## 為什麼抗量子性很重要？ {#why-quantum-resistance-matters}

以太坊使用密碼學來證明資產的歸屬。當您發送交易時，您的錢包會使用私鑰對其進行簽章。任何人都可以驗證該簽章，但只有金鑰的擁有者才能建立它。[驗證者](/glossary/#validator)（保護以太坊的電腦）也以相同的方式對新區塊的投票進行簽章。

足夠強大的量子電腦可以從公開資訊中推算出私鑰並偽造這些簽章。現今的量子電腦規模太小且錯誤率過高，無法做到這一點。沒有人知道何時會出現具備此能力的機器，但[破解現今簽章所需機器的研究估計值](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/)正不斷縮小。

及早升級就像在有人拿到合適的鑰匙之前更換門鎖。這讓以太坊有時間仔細設計、測試並推出新的安全方法，而不是在壓力下倉促進行變更。

## 以太坊如何準備？ {#the-plan}

以太坊計畫使用基於雜湊函數的方法來替換面臨風險的部分。這是以太坊已經在使用的一種密碼學，當使用足夠大的參數時，預計它能保持安全以抵禦量子電腦。這項工作涵蓋三個領域。

### 保護帳戶 {#protecting-accounts}

一項計畫中的升級將讓錢包新增新類型的簽章，包括抗量子簽章。其中一個目標是讓人們保留現有帳戶並更改其保護方式，而不是將每個代幣轉移到新地址。支援情況將因錢包和帳戶類型而異。單靠新增新的簽章類型是不夠的：帳戶的原始金鑰也必須停用，這樣它就無法繞過新的金鑰。[計畫在 Bogotá 升級中進行的變更](/roadmap/hegota/#other-scheduled-changes)旨在實現這一點。某些應用程式（例如 DeFi 協定和跨鏈橋）可能也需要其自身的安全性更新。

### 保護網路 {#protecting-the-network}

驗證者將轉向使用抗量子簽章。這些簽章比現今的簽章大得多，而且驗證者需要不斷對投票進行簽章。為了保持網路順暢運行，研究人員正在開發一種方法，將許多簽章組合成一個任何人都可以驗證的小型證明。在此準備就緒之前，計畫是[每次讓較少的驗證者進行投票](#timeline)。

### 保護擴容網路 {#protecting-scaling-networks}

[第二層](/layer-2/) 網路將資料發佈到以太坊，以便任何人都可以驗證。以太坊用來驗證該資料的方法，即 [KZG 承諾](/roadmap/danksharding/#what-is-kzg)，可能會被量子電腦破解，因此計畫將其替換。每個第二層網路也需要升級其自身的系統，例如跨鏈橋和管理員金鑰。

## 這些變更何時會發生？ {#timeline}

這些變更將透過幾次網路升級逐步到來。計畫中的升級在正式上線前仍可能發生變化。

已排定兩個日期：

- **2027 年 1 月 7 日**：暫停證明人罰沒（[EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)）將於世界協調時間 (UTC) 06:27:35 在主網生效。這是一項預防措施，可防止偽造的驗證者簽章被用來同時懲罰許多驗證者。節點營運者和驗證者需要在此之前[更新其客戶端](/staking/#validator-notice)。
- **2027 年 1 月 26 日**：[格蘭斯特丹升級](/roadmap/glamsterdam/)計畫在主網進行。

格蘭斯特丹之後的升級尚未確認日期。Forkcast 預測 Heze 和 Izar 將在 2027 年第一季進行，但這只是一個工作估計，而非最終決定。截至 [2026 年 12 月 29 日的核心開發者會議](https://forkcast.org/calls/acde/252/)，計畫的順序為：

- **Heze，伴隨執行層升級（日期未定）**：驗證者和區塊構建者可以註冊抗量子金鑰，稱為 leanXMSS 金鑰（[EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)）。這為切換做好了準備，但不會改變任何人的簽署方式。伴隨的分叉目前還沒有名稱。
- **Izar（日期未定）**：驗證者切換到抗量子簽章。核心開發者在 2026 年 12 月 22 日[將 PQ Orbit 排定在 Izar 進行](https://forkcast.org/calls/acdc/194/)。PQ Orbit（[EIP-8558](https://eips.ethereum.org/EIPS/eip-8558)）是一個過渡設計，目前仍是草案。根據該草案：
  - 驗證者使用基於雜湊的 leanXMSS 簽章進行簽署，這些簽章不會組合成單一證明。為了保持區塊易於管理，在每個[紀元](/glossary/#epoch)中，只有最大的驗證者和其餘驗證者的輪換樣本進行投票。
  - 現今的驗證者金鑰 (BLS) 將被關閉。為了保持活躍，驗證者需要已定案的金鑰註冊或有效合併到另一個驗證者中。其他驗證者將被退出。註冊截止日期和延遲註冊的規則仍未確定。
  - 現今輕客戶端所依賴的同步委員會將被移除。其替代方案尚未決定。
- **Bogotá（工作目標：2027 年第一季末或第二季初）**：框架交易（[EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)）讓帳戶選擇加入抗量子簽章。帳戶不會自動轉移，錢包必須先新增支援。核心開發者在 12 月 29 日的會議上保留了這個目標，但這不是一個確認的日期。

有些工作尚未分配到升級中：

- **組合簽章**：一旦將許多簽章組合成一個證明的軟體 leanVM 準備就緒，目標是讓所有驗證者再次在每個紀元中投票。開發團隊估計，在經過形式化驗證和稽核後，leanVM 將在 2027 年 7 月底前準備就緒。這不是升級日期。
- **資料和使用者簽章**：研究人員還計畫用基於雜湊的資料承諾替換 KZG 承諾，並組合使用者簽章。這些可能會在不同的升級中到來。

**「2027 年上半年」是什麼意思？** 這是 [Ethlabs 為以太坊後量子過渡設定的目標](https://pq.ethereum.org/plan/)。這並不保證網路的每個部分到那時都具備抗量子性，也不是錢包使用者的最後期限。錢包和應用程式將根據各自新增支援的時間，逐步採用新方法。

## 使用者需要做什麼？ {#what-users-need-to-do}

**大多數持有者目前不需要採取任何行動。** 請像往常一樣繼續使用您的錢包。目前已計畫保護帳戶的新方法，但支援情況將因錢包而異。請關注您錢包的官方公告，以了解其將支援的內容和時間。

如果您持有大量 ETH，或為他人保管金鑰，請在更改設定前查看下方的最新指南。請對任何聲稱現在就能讓您的帳戶具備量子安全性的產品保持警惕。

<strong>絕對不要將您的助記詞分享</strong>給任何聲稱能讓您的錢包具備量子安全性的人。那是詐騙。請忽略任何要求您「遷移」或「註冊」錢包金鑰，或要求您將 ETH 發送到某處進行升級的人。

<Card size="lg" title="關注以太坊的後量子工作" description="pq.ethereum.org 追蹤計畫、進度和研究，並為持有者、開發者、質押者和基礎設施團隊提供指南。" ctaLabel="了解這對您意味著什麼" href="https://pq.ethereum.org/for-you/" />

### If you run a validator {#validators}

在 2027 年 1 月 7 日和 1 月 26 日之前需要安裝客戶端更新：[查看驗證者注意事項](/staking/#validator-notice)。

後量子金鑰註冊尚未上線，因此目前沒有任何內容需要註冊。根據目前的 Izar 草案，驗證者需要註冊的金鑰或有效的合併才能保持活躍。[查看誰註冊了金鑰以及哪些內容仍未確定](/roadmap/hegota/#registration)。

### If you build on Ethereum {#developers}

- **稽核您的合約驗證簽章的每個地方**，包括 `ecrecover`、許可和自訂驗證者。計畫在 Bogotá 進行的 [EIP-8151](https://eips.ethereum.org/EIPS/eip-8151) 改變了 `ecrecover` 處理已遷移帳戶的方式及其成本，因此請勿轉發固定的 3,000 Gas。它不涵蓋自訂簽章驗證者，您需要單獨審查這些驗證者。
- **針對已遷移帳戶測試代幣許可 (EIP-2612) 和轉帳授權 (EIP-3009)**。
- **如果您的合約使用 `SELFDESTRUCT`**，請查看[計畫在 Bogotá 實施的規則](/roadmap/hegota/#selfdestruct)。根據 EIP-8141 草案，發送框架交易並銷毀自身的帳戶將保留其隨機數、程式碼和儲存空間，而其餘額仍會被轉移。其他用途將繼續像現今一樣運作。

[針對開發者和基礎設施團隊的完整指南](https://pq.ethereum.org/for-you/)

## 常見誤解 {#misconceptions}

- **「量子電腦已經可以竊取加密貨幣。」** 目前沒有任何公開展示的量子電腦能夠破解保護以太坊帳戶的簽章。
- **「量子電腦將摧毀整個以太坊。」** 只有部分密碼學面臨風險。以太坊新方法所使用的雜湊函數目前已知無法被量子電腦破解。
- **「每個人都必須在 2027 年上半年之前切換錢包。」** 不是的。這是 [Ethlabs 為網路過渡設定的目標](https://pq.ethereum.org/plan/)，而不是錢包、應用程式或使用者切換的最後期限。[大多數持有者目前不需要採取任何行動](https://pq.ethereum.org/for-you/)。
- **「我需要購買量子安全的錢包或代幣。」** 您不需要購買任何東西。請對任何推銷此類產品的人保持警惕。
- **「我必須將所有代幣轉移到新地址。」** 不一定。框架交易旨在讓現有帳戶更改其保護方式。某些選項（例如某些智能帳戶）會使用新地址，因此請檢查您的錢包支援哪些功能。

## 常見問題 {#faq}

<ExpandableCard title="不活躍的錢包會發生什麼事？" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

這仍然是一個懸而未決的問題。有些帳戶已經多年未使用。其擁有者可能不知道他們需要切換，或者可能已經失去存取權限。以太坊社群尚未就如何處理這些帳戶達成共識。如果您仍控制一個不活躍帳戶，一旦新方法可用且您的錢包支援它們，您可能就能夠對其進行切換。

</ExpandableCard>

<ExpandableCard title="某些帳戶是否比其他帳戶面臨更大的風險？" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

是的。未來的量子電腦將需要帳戶的公鑰來攻擊它，而並非每個帳戶都已揭露公鑰。

接收 ETH 不會揭露普通以太坊帳戶的公鑰。只有其地址是可見的。發送交易會在鏈上揭露公鑰。某些鏈下簽章（例如登入應用程式或核准代幣許可）也可能向看到簽章的任何人揭露公鑰，即使該帳戶從未發送過交易。

只有公鑰從未被揭露的帳戶才享有這種額外的保護。這不是一個永久的解決方案，因為使用該帳戶就會揭露金鑰。

</ExpandableCard>

<ExpandableCard title="我如何知道何時該切換？" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

請關注您錢包的官方公告。支援情況將有所不同，並非每個錢包都會同時新增支援。您也可以[在 pq.ethereum.org 上關注進度和最新指南](https://pq.ethereum.org/for-you/)。請對敦促您迅速採取行動的意外訊息保持警惕。

</ExpandableCard>

<ExpandableCard title="EIP-7702 會讓我的帳戶具備量子安全性嗎？" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

單靠它本身是不行的。EIP-7702 委託會將智能合約程式碼新增到您的帳戶中，但您的原始金鑰仍然控制著它。量子安全的帳戶需要新的簽章類型以及停用舊金鑰的方法。

</ExpandableCard>

<ExpandableCard title="那 DeFi 應用程式、跨鏈橋或第二層網路中的資金呢？" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

切換您的帳戶可以保護該帳戶所控制的內容。應用程式、跨鏈橋和第二層網路有其自身的安全性，並將單獨進行更新。請關注每個專案自身的公告以了解其計畫。

</ExpandableCard>

## 進一步閱讀 {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_：關於以太坊後量子工作的計畫、進度和研究
- [PQAI transition tracker](https://forkcast.org/pqai/) - _Forkcast_：升級和提案的狀態
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_：為什麼現在要進行這項工作
- [為以太坊應對進階 AI 做好準備](/roadmap/security/ai-resilience/)：以太坊如何強化其軟體和密碼學以應對 AI 的進步
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_：破解現今簽章所需量子電腦的估計值
