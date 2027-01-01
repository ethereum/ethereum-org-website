---
title: "為進階 AI 準備以太坊"
description: "AI 的進步如何改變以太坊的安全性、哪些面臨風險而哪些沒有，以及協定如何因應並進行強化。"
lang: zh-tw
image: /images/roadmap/roadmap-security.png
alt: "以太坊路線圖"
template: roadmap
summaryPoints:
  - AI 工具現在發現軟體錯誤的速度比人工審查還要快，且對攻擊者和防禦者都有幫助
  - 以太坊的應對方式是透過保守的密碼學、形式化驗證以及許多獨立團隊來進行強化
  - AI 和量子運算目前不要求大多數 ETH 持有者採取任何行動
---

僅在短短幾年內，AI 模型已經從勉強寫完一行程式碼，發展到能在世界上一些經過最嚴格審查的軟體中發現真正的漏洞。對於一個旨在保護價值數十年的網路來說，這改變了安全局勢。本頁面將解釋 AI 對以太坊帶來了哪些改變、哪些沒有改變，以及協定如何因應並進行強化。

以太坊基金會正在同時為進階 AI 和[量子電腦的威脅](/roadmap/security/quantum-resistance/)做準備，因為許多相同的工作能同時應對這兩者。目標是打造一個「後量子」與「後 AI」的以太坊：旨在於同時存在這兩者的世界中保持安全。

<ExpandableCard title="以太坊目前是否面臨 AI 的風險？" eventCategory="/roadmap/security/ai-resilience" eventName="clicked is ethereum at risk from AI today?">

目前沒有任何公開已知的 AI 技術能夠破解保護以太坊帳戶的簽章，且大多數 ETH 持有者不需要因為 AI 而採取任何行動。較近期的風險在於軟體：AI 讓程式碼中的錯誤更容易被發現，這也是為什麼建立以太坊客戶端和應用程式的團隊現在正在強化他們的程式碼。研究人員也預期 AI 將加速可能最終削弱當今簽章背後數學的研究。驗證者計畫將率先轉向抗量子簽章。在此之前，針對衝突的驗證者投票的自動懲罰將從 2027 年 1 月 7 日起暫停，因為一個偽造的群體簽章可能會被用來同時懲罰許多驗證者。&#x2060;<sup>[[12]](#further-reading)</sup>

</ExpandableCard>

## AI 帶來了哪些改變 {#what-ai-changes}

AI 以兩種不同的方式影響以太坊的安全性：它加快了尋找軟體錯誤的速度，並且可能會加速對[密碼學](/glossary/#cryptography)背後數學的研究。

### 尋找軟體中的錯誤 {#finding-bugs}

AI 模型在正式環境軟體中發現錯誤的速度已經超過了人工審查的速度。以太坊基金會指出，這包括 Linux 核心中的數千個錯誤，而 Linux 核心是世界上受到最嚴格審查的程式碼庫之一。&#x2060;<sup>[[1]](#further-reading)</sup>

在以太坊上建立的一切都是軟體：執行網路的客戶端、構成應用程式的[智能合約](/glossary/#smart-contract)，以及人們使用的錢包。幫助攻擊者發現缺陷的工具，同樣也能幫助防禦者。關鍵在於誰先發現，以及缺陷修復的速度有多快。

### 削弱密碼學背後的數學 {#weakening-the-math}

密碼學依賴於被認為非常難以解決的數學問題。例如，以太坊的簽章依賴於涉及橢圓曲線的問題。AI 模型正開始改進已經存在數十年的演算法，而以太坊基金會的研究人員預計密碼學背後的數學也不會例外。&#x2060;<sup>[[1]](#further-reading)</sup>

這並不意味著 AI 會破解以太坊的密碼學。正如以太坊基金會的研究人員所說：

> 這並不直接意味著 AI 能夠或將會打破我們密碼學所依賴的難度假設。

但這增加了當今假設能維持多久的不確定性。與量子攻擊不同，更好的演算法不需要新型硬體：一旦有人發現它，它就可以在當今的非量子電腦上執行。

密碼學假設也可能突然被削弱。2026 年 12 月，以太坊基金會研究人員警告，BN254（一種被某些隱私應用程式和零知識證明系統使用的橢圓曲線）「現在應被視為不安全，包括面對經典的非量子攻擊者時也是如此。」&#x2060;<sup>[[2]](#further-reading)</sup>該警告並未說明是如何發現這個弱點的。在此警告發布的幾天前，美國安全機構表示，AI 公司已披露了影響某些使用中密碼學的發現，同時評估目前沒有立即且廣泛的威脅。&#x2060;<sup>[[3]](#further-reading)</sup>該警告不會影響以太坊共識或一般帳戶的安全性，一般錢包中的 ETH 和代幣不需要採取任何行動。使用依賴 BN254 的應用程式的使用者應遵循這些應用程式的指引。

## 以太坊如何應對 {#how-ethereum-is-responding}

以太坊對 AI 的應對方案並非單一功能。這是一種對**強化**的承諾：讓每一層都更難被攻破，即使攻擊者擁有更好的工具。

### 保守的密碼學 {#conservative-cryptography}

以太坊基金會正在提倡轉向**基於雜湊的密碼學**，這依賴於現有最保守且經過充分研究的數學。以太坊已經依賴於雜湊函數的安全性。新的簽章方案仍然需要仔細審查它們如何使用這些函數以及如何實作。以太坊基金會研究人員建議在所有這些工作中使用 Keccak 雜湊函數系列，包括 Keccak-256（以太坊自推出以來一直使用的雜湊函數），因為 Keccak 經受了多年的破解嘗試，並且仍然具有很大的安全餘裕。&#x2060;<sup>[[4]](#further-reading)</sup>

同樣的舉措也能防禦量子電腦，這就是為什麼這兩種威脅共用一個計畫。驗證者簽章、使用者帳戶以及[匯總](/glossary/#rollups)發布的資料都將進行轉換，儘管帳戶將使用哪種簽章方案仍在決定中。[以太坊如何為量子電腦做準備](/roadmap/security/quantum-resistance/#the-plan)更詳細地解釋了每個部分。

### 形式化驗證 {#formal-verification}

測試可以證明程式碼在有人想到要測試的情況下能夠運作。**形式化驗證**則更進一步：它使用數學證明來顯示程式碼的行為完全符合其規格說明，這可以排除規格和證明所涵蓋的整類錯誤。當攻擊者能以機器的速度尋找錯誤時，這一點就顯得更加重要。

以太坊的研究人員希望核心元件能經過形式化驗證。EthLib 就是一個例子：這是一個包含以太坊建構區塊的函式庫，從雜湊函數、簽章到共識規則，並帶有機器檢查的證明。&#x2060;<sup>[[5]](#further-reading)</sup> 以太坊基金會也支援 zkEVM（證明以太坊交易被正確執行的系統）及其所依賴的證明系統的形式化驗證。&#x2060;<sup>[[6]](#further-reading)</sup>

### 安全優先於功能 {#security-before-features}

以太坊基金會已將其協定安全團隊的規模擴大了一倍，並從原定計畫的 [Hegotá 升級](/roadmap/hegota/)中撤回了自己的一項提案，以騰出工程時間進行強化。&#x2060;<sup>[[1]](#further-reading)</sup> 在 2026 年 12 月，它將後量子和 AI 安全列為全體員工的首要任務，「甚至不惜犧牲其他路線圖的進度。」&#x2060;<sup>[[7]](#further-reading)</sup>

更簡單的協定也讓攻擊者可利用的漏洞變少。[簡化以太坊](/roadmap/security/#simpler-and-more-efficient-protocol)和消除技術債也是這項努力的一部分。

### 許多獨立團隊 {#independent-teams}

以太坊運行在[幾個獨立建立的客戶端](/developers/docs/nodes-and-clients/client-diversity/)上，這有助於限制其中任何一個客戶端出現錯誤時所能造成的損害。[錯誤賞金計畫](/bug-bounty/)會獎勵任何發現問題並負責任地報告的人，而 AI 工具可以幫助這些團隊中的每一個更快地發現並修復問題。

## 這對您意味著什麼 {#what-this-means-for-you}

- **如果您持有 ETH：** 由於這些威脅，大多數持有者目前不需要採取任何行動。如果後續的升級為您提供了保護帳戶的新方法，各個錢包的支援情況會有所不同，因此請關注您錢包的官方公告。**任何升級都不會要求您將 ETH 傳送給任何人或分享您的恢復詞。** 請預期詐騙者會利用關於 AI 和密碼學被破解的標題來製造恐慌。
- **如果您運行驗證者：** 請保持您的客戶端軟體為最新版本，並[查看目前的驗證者公告](/staking/#validator-notice)。
- **AI 也改變了詐騙手法。** 深度偽造影片、複製聲音以及指向假網站的 AI 聊天機器人如今都已被使用。[了解如何辨識加密貨幣詐騙](/security/scams/)。
- **如果您讓 AI 代理使用您的錢包：** 請給它們一個獨立的帳戶，裡面只放它們需要的資金，並設定支出上限。[了解如何管理核准和委託](/security/ethereum/#manage-approvals-permits-and-delegations)。
- **如果您在以太坊上進行開發：** 請假設攻擊者擁有能比任何人類更快讀取您程式碼的 AI 工具。使用稽核、形式化方法和錯誤賞金，並使用相同的 AI 工具在攻擊者之前尋找問題。如果您的應用程式、匯總或跨鏈橋依賴於 BN254 證明，請立即重新檢查其防禦措施。

## 時間表 {#timeline}

抗 AI 韌性與[轉向量子安全密碼學](/roadmap/security/quantum-resistance/#timeline)共用相同的時間表。這些是網路的目標，而不是對錢包使用者的承諾或截止日期，且可能會有所變動。

- **Heze，然後是 Izar（日期未定）：** Heze 和一個執行層的配套升級讓驗證者註冊抗量子金鑰。Izar 計畫將驗證者切換至這些金鑰&#x2060;<sup>[[11]](#further-reading)</sup>
- **波哥大（工作目標：2027 年第一季末或第二季初）：** 此升級計畫讓帳戶選擇啟用抗量子簽章。核心開發者在 2026 年 12 月 29 日維持了這個目標，但這不是一個確認的日期&#x2060;<sup>[[11]](#further-reading)</sup>
- **2027 年上半年（Ethlabs 的目標）：** Ethlabs 在 2026 年 12 月 8 日為後量子、具備抗 AI 韌性的以太坊基礎層設定的目標。這並不代表每個錢包、應用程式和第二層網路到那時都已經完成轉移&#x2060;<sup>[[8]](#further-reading)</sup>

<LinkWithArrow href="https://pq.ethereum.org/plan/">查看以太坊後量子計畫的最新資訊</LinkWithArrow>

## 常見問題 {#faq}

<ExpandableCard title="AI 能否破解以太坊的密碼學？" eventCategory="/roadmap/security/ai-resilience" eventName="clicked can AI break ethereum's cryptography?">

就目前所知並非如此。目前沒有任何公開已知的 AI 技術能夠破解保護以太坊帳戶和驗證者的簽章，許多研究人員認為突然被破解的可能性不大。儘管如此，他們仍在做準備，因為更好的演算法隨時可能出現。轉向保守的、基於雜湊的密碼學可以降低這種風險。

</ExpandableCard>

<ExpandableCard title="為什麼 AI 和量子運算被視為同一個問題？" eventCategory="/roadmap/security/ai-resilience" eventName="clicked why are AI and quantum treated as one problem?">

兩者都可能削弱當今簽章所依賴的數學，而用基於雜湊的密碼學取代橢圓曲線密碼學可以同時解決這兩個問題。將它們視為一個計畫可以避免兩次獨立的遷移。AI 威脅在軟體方面需要自己的應對方案：強化和形式化驗證。一些研究人員認為這兩個目標是獨立的而非互補的，並指出為新的密碼學重寫客戶端軟體會增加需要保護的新程式碼。&#x2060;<sup>[[9]](#further-reading)</sup>

</ExpandableCard>

<ExpandableCard title="「後 AI」是否代表以太坊能免受未來任何 AI 的威脅？" eventCategory="/roadmap/security/ai-resilience" eventName="clicked does post-AI mean safe from any future AI?">

不是。「後 AI」是一個目標，而不是保證。2027 年計畫背後的 Ethlabs 研究人員將其描述為建立在盡可能少的假設之上的密碼學，以及針對能大規模發現錯誤的 AI 模型進行強化的客戶端軟體。&#x2060;<sup>[[10]](#further-reading)</sup> 沒有任何系統可以被認證為能安全抵禦未來的所有能力。目標是讓以太坊盡可能難以被攻破，並持續改進它。

</ExpandableCard>

## 進階閱讀 {#further-reading}

1. [PQAI #0：為後量子、後 AI 世界準備以太坊](https://blog.ethereum.org/2026/11/23/pqai-0) - _以太坊基金會_
2. [關於 BN254 曲線的安全警告](https://blog.ethereum.org/2026/12/06/bn254-security-warning) - _以太坊基金會_
3. [關於密碼學和網路安全能力最新進展的聯合聲明](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) - _CISA、NSA 與 ONCD_
4. [PQAI #1：一個雜湊統治一切：以太坊後量子、後 AI 時代的 Keccak-256](https://blog.ethereum.org/2026/11/24/pqai-1) - _以太坊基金會_
5. [EthLib：經過形式化驗證的以太坊原語](https://github.com/ethereum/EthLib) - _GitHub_
6. [經過驗證的 zkEVM 專案](https://verified-zkevm.org/) - _以太坊基金會_
7. [PQAI #2：密碼學戰爭模式](https://blog.ethereum.org/2026/12/08/pqai-2) - _以太坊基金會_
8. [以太坊的後量子計畫](https://pq.ethereum.org/plan/) - _以太坊基金會_
9. [關於 pqai27 的初步想法](https://hackmd.io/@mikeneuder/thoughts-on-pqai27) - _Mike Neuder_
10. [Ethlabs 對後量子和後 AI 時間表的看法](https://ethereum-magicians.org/t/an-ethlabs-view-on-post-quantum-and-post-ai-timelines-pqai27/30351) - _Ethlabs_
11. [All Core Devs Execution 會議 #252，2026 年 12 月 29 日](https://forkcast.org/calls/acde/252/) - _Forkcast_
12. [2027 年 1 月 7 日的共識層升級：暫停自動證明人罰沒](https://blog.ethereum.org/2026/12/29/cl-upgrade-jan727) - _以太坊基金會_

- [為量子電腦準備以太坊](/roadmap/security/quantum-resistance/)
- [為什麼安全性很重要](/security/)
