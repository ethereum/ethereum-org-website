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
<AlertTitle size="lg">您的 ETH 目前很安全。大多數持有者暫時不需要採取任何行動。</AlertTitle>
<AlertDescription>

目前沒有任何公開展示的量子電腦能夠破解以太坊的密碼學。未來更強大的機器可能有一天會破解其中一部分，因此以太坊正在提前做好充分準備。

截至 2026 年 12 月，[以太坊後量子計畫的目標](https://pq.ethereum.org/plan/)是在 2027 年上半年實現後量子以太坊基礎層。這是網路的目標，而不是錢包使用者的最後期限。錢包、應用程式和使用者將隨著時間推移進行轉移。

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

一項計畫中的升級將讓錢包新增新類型的簽章，包括抗量子簽章。其目標是讓您保留現有的帳戶並切換其保護方式，而不是將每個代幣轉移到新地址。單靠新增新的簽章類型是不夠的：帳戶的原始金鑰也必須停用，這樣它就無法繞過新的金鑰。[計畫在 Hegotá 升級中進行的變更](/roadmap/hegota/#other-scheduled-changes)旨在實現這一點。某些應用程式（例如 DeFi 協定和跨鏈橋）可能也需要其自身的安全性更新。

### 保護網路 {#protecting-the-network}

驗證者將轉向使用抗量子簽章。這些簽章比現今的簽章大得多，而且驗證者需要不斷對投票進行簽章。為了保持網路順暢運行，研究人員正在開發一種方法，將許多簽章組合成一個任何人都可以驗證的小型證明。

### 保護擴容網路 {#protecting-scaling-networks}

[第二層](/layer-2/) 網路會將資料發佈到以太坊，以便任何人都可以檢查。以太坊用來驗證該資料的方法（[KZG 承諾](/roadmap/danksharding/#what-is-kzg)）可能會被量子電腦破解，因此將被替換。每個第二層網路也需要升級其自身的系統，例如跨鏈橋和管理員金鑰。

## 這些變更何時會發生？ {#timeline}

這些變更將透過幾次網路升級逐步到來。計畫中的升級在正式上線前仍可能發生變化。

截至 2026 年 12 月，[以太坊的後量子計畫](https://pq.ethereum.org/plan/)列出了以下步驟：

- **現在**：研究和客戶端團隊正在測試網路上測試新方法。
- **2027 年第一季（傾向）**：[Hegotá 網路升級](/roadmap/hegota/)預計將讓帳戶選擇加入量子安全簽章。以太坊基金會傾向於在本季發布，但核心開發者尚未設定日期。錢包將需要支援新方法，人們才能使用它們。
- **驗證者簽章（尚未決定）**：Hegotá 預計將讓驗證者在現有金鑰之外註冊抗量子金鑰（[EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)）。單獨註冊金鑰不會改變任何事情，但每個驗證者都需要在切換之前註冊一個。驗證者隨後將如何切換，以及這是否會在 Izar 或後續升級中發生，目前仍在決定中。
- **2027 年上半年（目標）**：後量子以太坊基礎層，這是 Ethlabs 在 2026 年 12 月 8 日設定的目標。
- **在此之後**：錢包、應用程式和使用者轉移到新方法。這需要時間，且沒有固定日期。

這些升級目前都還沒有確認的日期，而且對錢包使用者來說都不是最後期限。

## 使用者需要做什麼？ {#what-users-need-to-do}

**大多數持有者目前不需要採取任何行動。** 請像往常一樣繼續使用您的錢包。當新方法準備就緒時，預計錢包供應商會說明如何進行切換。

如果您持有大量 ETH，或為他人保管金鑰，請在更改設定前查看下方的最新指南。請對任何聲稱現在就能讓您的帳戶具備量子安全性的產品保持警惕。

<strong>絕對不要將您的助記詞分享</strong>給任何聲稱能讓您的錢包具備量子安全性的人。那是詐騙。請忽略任何要求您「遷移」或「註冊」錢包金鑰，或要求您將 ETH 發送到某處進行升級的人。

<Card size="lg" title="關注以太坊的後量子工作" description="pq.ethereum.org 追蹤計畫、進度和研究，並為持有者、開發者、質押者和基礎設施團隊提供指南。" ctaLabel="了解這對您意味著什麼" href="https://pq.ethereum.org/for-you/" />

## 常見誤解 {#misconceptions}

- **「量子電腦已經可以竊取加密貨幣。」** 目前沒有任何公開展示的量子電腦能夠破解保護以太坊帳戶的簽章。
- **「量子電腦將摧毀整個以太坊。」** 只有部分密碼學面臨風險。以太坊新方法所使用的雜湊函數目前已知無法被量子電腦破解。
- **「每個人都必須在 2027 年上半年之前切換錢包。」** 不是的。[以太坊的後量子計畫](https://pq.ethereum.org/plan/)為以太坊的基礎層設定了目標，而不是所有錢包、應用程式或使用者切換的最後期限。[大多數持有者目前不需要採取任何行動](https://pq.ethereum.org/for-you/)。
- **「我需要購買量子安全的錢包或代幣。」** 您不需要購買任何東西。請對任何推銷此類產品的人保持警惕。
- **「我必須將所有代幣轉移到新地址。」** 計畫是讓您保留現有帳戶並更改其保護方式。

## 常見問題 {#faq}

<ExpandableCard title="不活躍的錢包會發生什麼事？" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

這仍然是一個懸而未決的問題。有些帳戶已經多年未使用。其擁有者可能不知道他們需要切換，或者可能已經失去存取權限。以太坊社群尚未就如何處理這些帳戶達成共識。如果您有一個仍受您控制的不活躍帳戶，一旦新方法可用，您將能夠對其進行切換。

</ExpandableCard>

<ExpandableCard title="某些帳戶是否比其他帳戶面臨更大的風險？" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

是的，稍微大一點。當帳戶發送第一筆交易時，其公鑰就會在鏈上可見。未來的量子電腦將需要該公鑰來攻擊該帳戶。只接收過資金，且從未在鏈上發佈過簽章（例如代幣許可）的帳戶，只會顯示其地址，這提供了一些額外的保護。這種保護在帳戶首次發送交易時結束。一旦新方法可用，所有帳戶仍應切換到新方法。

</ExpandableCard>

<ExpandableCard title="我如何知道何時該切換？" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

一旦新方法可用，預計您的錢包供應商會通知您。您也可以[在 pq.ethereum.org 上關注進度和最新指南](https://pq.ethereum.org/for-you/)。請對敦促您迅速採取行動的意外訊息保持警惕。

</ExpandableCard>

<ExpandableCard title="EIP-7702 會讓我的帳戶具備量子安全性嗎？" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

單靠它本身是不行的。EIP-7702 委託會將智能合約程式碼新增到您的帳戶中，但您的原始金鑰仍然控制著它。量子安全的帳戶需要新的簽章類型以及停用舊金鑰的方法。

</ExpandableCard>

<ExpandableCard title="DeFi 應用程式、跨鏈橋或第二層網路中的資金怎麼辦？" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

切換您的帳戶可以保護該帳戶所控制的資產。應用程式、跨鏈橋和第二層網路有其自身的安全性，並將分別進行更新。請關注每個專案自身關於其計畫的公告。

</ExpandableCard>

## 進一步閱讀 {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_：關於以太坊後量子工作的計畫、進度和研究
- [PQAI transition tracker](https://forkcast.org/pqai/) - _Forkcast_：每項計畫升級和提案的即時狀態
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_：為什麼現在要進行這項工作
- [為以太坊應對進階 AI 做好準備](/roadmap/security/ai-resilience/)：以太坊如何強化其軟體和密碼學以應對 AI 的進步
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_：破解現今簽章所需量子電腦的估計值
