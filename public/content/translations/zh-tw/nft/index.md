---
title: "非同質化代幣 (NFT)"
metaTitle: "什麼是 NFT？含義、範例以及 NFT 的運作方式"
description: "了解非同質化代幣 (NFT) 在以太坊上如何運作、擁有 NFT 意味著什麼，以及如何檢查代幣、其中繼資料和隨之而來的權利。"
lang: zh-tw
template: use-cases
sidebarDepth: 2
image: /images/infrastructure_transparent.png
alt: "透過全息投影顯示的以太坊標誌。"
summaryPoints:
  - "NFT 是一種獨特的代幣，可以代表門票或收藏品等物品。"
  - "你可以在以太坊上檢查誰持有某個代幣。"
  - "代幣附帶的權利取決於專案的條款。"
---

## 什麼是 NFT？ {#what-are-nfts}

NFT（非同質化代幣）是一種你可以與其他代幣區分開來的數位代幣。想像兩張同一場演出的演唱會門票。一張是 A1 座位，另一張是 B4 座位。即使它們的價格相同，交換它們也會改變你的座位。

相比之下，一個 [ETH](/glossary/#ether) 可以與另一個 ETH 互換。這種屬性被稱為**同質化**。

<VideoWatch slug="learn-nfts-and-defi" />

## 當你購買 NFT 時，你擁有了什麼？ {#internet-of-assets}

在以太坊上，你可以檢查哪個地址持有某個代幣。對於門票，主辦單位決定哪些代幣可以入場。對於藝術品，擁有代幣並不自動賦予你版權或出售印刷品的許可。在使用作品之前，請檢查授權條款。

### 你可以驗證什麼？ {#nft-comparison}

| 問題 | 去哪裡檢查 |
| --- | --- |
| 這是哪個 ERC-721 代幣？ | 檢查網路、合約地址和代幣 ID。不同的合約可以使用相同的 ID。 |
| 誰發行的？ | 將合約地址與創作者或主辦單位發布的地址進行比較。任何人都可以複製收藏品名稱。 |
| 藝術品在哪裡？ | 代幣中繼資料可能包含圖像或指向儲存在其他地方的檔案。即使代幣仍保留在以太坊上，檔案也可能變得無法存取。 |
| 我可以轉帳它嗎？ | 檢查合約規則以及發行者對使用該物品施加的任何限制。 |

## NFT 有什麼用途？ {#nft-use-cases}

NFT 有許多用途，包括：

- 證明你參加過某個活動
- 證明你完成了一門課程
- 遊戲中可擁有的物品
- 數位藝術
- 將[現實世界資產](/real-world-assets/)代幣化
- 證明你的線上身分
- 限制內容的存取權限
- 票務
- 去中心化的網際網路網域名稱
- [去中心化金融 (DeFi)](/glossary/#defi)中的抵押品

也許你是一位藝術家，希望使用 NFT 分享自己的作品，而不想失去控制權並將利潤犧牲給仲介機構。你可以建立一個新的合約，並指定 NFT 的數量、屬性以及指向某個特定藝術品的連結。身為藝術家，**你可以將你應得的版稅編寫進智能合約中**（例如，每次轉帳 NFT 時，將銷售價格的 5% 轉帳給合約擁有者）。你也可以隨時證明是你創造了這些 NFT，因為你擁有部署該合約的[錢包](/glossary/#wallet)。你的買家可以輕鬆證明他們擁有來自你收藏的**正版 NFT**，因為他們的錢包[地址](/glossary/#address)與你智能合約中的代幣相關聯。他們可以在整個以太坊生態系統中使用它，並對其真實性充滿信心。

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
  <div>探索、購買或創造你自己的 NFT 藝術品/收藏品...</div>
  <ButtonLink href="/apps/categories/collectibles">
    探索 NFT 藝術品
  </ButtonLink>
</AlertContent>
</Alert>

或者考慮一張體育賽事的門票。就像**活動主辦單位可以選擇出售多少張門票**一樣，NFT 的創作者也可以決定存在多少個複製品。有時這些是完全相同的複製品，例如 5000 張普通門票。有時會鑄造幾個非常相似但每個都略有不同的 NFT，例如帶有指定座位的門票。這些門票可以點對點買賣，無需支付票務代理費用，而且買家始終可以透過檢查合約地址來確保門票的真實性。

在 ethereum.org 上，**NFT 被用來證明人們對我們的 GitHub 儲存庫做出了有意義的貢獻**（編寫網站程式碼、撰寫或修改文章...）、翻譯了我們的內容，或參加了我們的社群電話會議，我們甚至擁有自己的 NFT 網域名稱。如果你對 ethereum.org 做出貢獻，你可以申領一個 [POAP](/glossary/#poap) NFT。一些加密貨幣聚會已經使用 POAP 作為門票。[更多關於貢獻的資訊](/contributing/#poap)。你也可以探索我們的 [ethereum.org 收藏品](/collectibles/)頁面，查看社群成就 NFT。

![ethereum.org POAP](./poap.png)

本網站還有一個由 NFT 驅動的替代網域名稱：**ethereum.eth**。我們的 `.org` 地址由網域名稱系統 (DNS) 供應商集中管理，而 ethereum`.eth` 則是透過以太坊域名服務 (ENS) 在以太坊上註冊的。並且由我們擁有和管理。[查看我們的 ENS 記錄](https://app.ens.domains/name/ethereum.eth)

[更多關於 ENS 的資訊](https://app.ens.domains)

<Divider />

## NFT 是如何運作的？ {#how-nfts-work}

與以太坊區塊鏈上的任何數位物品一樣，NFT 是透過一種稱為「智能合約」的特殊以太坊電腦程式建立的。這些合約遵循某些規則，例如 [ERC-721](/glossary/#erc-721) 或 [ERC-1155](/glossary/#erc-1155) 標準，這些標準決定了合約可以做什麼。

NFT 智能合約可以執行幾個關鍵操作：

- **建立 NFT：** 它可以製作新的 NFT。
- **分配所有權：** 它透過將 NFT 連結到特定的以太坊地址來追蹤誰擁有哪個 NFT。
- **為每個 NFT 提供一個 ID：** 每個 NFT 都有一個使其獨一無二的編號。此外，通常還會附加一些資訊（中繼資料），描述該 NFT 代表什麼。

當有人「建立」或「鑄造」一個 NFT 時，他們基本上是在告訴智能合約賦予他們特定 NFT 的所有權。這些資訊安全且公開地儲存在區塊鏈中。

此外，合約的建立者可以新增額外的規則。他們可能會限制某種 NFT 的製作數量，或者決定每當 NFT 易手時，他們應該獲得一小筆版稅。

### NFT 安全性 {#nft-security}

以太坊的安全性來自於[權益證明 (PoS)](/glossary/#pos)。該系統的設計旨在從經濟上抑制惡意行為，使以太坊具有防篡改性。這正是 NFT 得以實現的原因。一旦包含你 NFT 交易的[區塊](/glossary/#block)變成[已定案](/glossary/#finality)，攻擊者將需要花費數百萬 ETH 才能更改它。任何執行以太坊軟體的人都能立即偵測到對 NFT 的不誠實篡改，而惡意行為者將受到經濟懲罰並被驅逐。

與 NFT 相關的安全問題通常與網路釣魚詐騙、智能合約漏洞或使用者錯誤（例如不慎暴露私鑰）有關，因此良好的錢包安全性對 NFT 擁有者來說至關重要。

<ButtonLink href="/security/ethereum/">
  更多關於安全性的資訊
</ButtonLink>

## 延伸閱讀 {#further-reading}

- [NFT 初學者指南](https://linda.mirror.xyz/df649d61efb92c910464a4e74ae213c4cab150b9cbcc4b7fb6090fc77881a95d) – _Linda Xie，2020 年 1 月_
- [Etherscan NFT 追蹤器](https://etherscan.io/nft-top-contracts)
- [Blockscout NFT 追蹤器](https://eth.blockscout.com/tokens?type=ERC-721,ERC-1155,ERC-404)
- [ERC-721 代幣標準](/developers/docs/standards/tokens/erc-721/)
- [ERC-1155 代幣標準](/developers/docs/standards/tokens/erc-1155/)
- [NFT 標準維基](https://nft-standards.gitbook.io/nft-standards-wiki)
## 其他資源 {#other-resources}

- [NFTScan](https://nftscan.com/)

<Divider />

<QuizWidget quizKey="nfts" />
