---
title: "用於去中心化使用者介面的 IPFS"
description: "本教學教導讀者如何使用 IPFS 儲存去中心化應用程式 (dapp) 的使用者介面。雖然應用程式的資料和業務邏輯是去中心化的，但如果沒有抗審查的使用者介面，使用者可能還是會失去存取權限。"
author: "奧里·波梅蘭茨"
tags:
  - ipfs
  - 去中心化應用程式 (dapp)
  - 前端
skill: beginner
breadcrumb: "用於 dapp 使用者介面的 IPFS"
lang: zh-tw
published: 2024-06-29
---

你寫了一個超棒的新 dapp。你甚至為它寫了一個[使用者介面](/developers/tutorials/creating-a-wagmi-ui-for-your-contract/)。但現在你擔心有人會試圖審查它，方法是關閉你的使用者介面，因為它只不過是雲端中的一台伺服器。在本教學中，你將學習如何透過將使用者介面放上<strong>[星際檔案系統 (IPFS)](https://docs.ipfs.tech/)</strong> 來避免審查，這樣任何有興趣的人都能將其釘選在伺服器上，以便未來存取。

你可以使用第三方託管服務來完成所有工作。本教學是為那些想要親自動手以了解其運作原理的人所準備的，即使這需要花費更多心力。

## 在本機開始 {#getting-started-locally}

有許多[第三方 IPFS 供應商](https://docs.ipfs.tech/how-to/work-with-pinning-services/#use-a-third-party-pinning-service)，但最好從在本地端執行 IPFS 進行測試開始。

1. 安裝 [IPFS 使用者介面](https://docs.ipfs.tech/install/ipfs-desktop/#install-instructions)。

2. 建立一個包含你網站的目錄。如果你使用 [Vite](https://vite.dev/)，請使用相對資產路徑來建置網站。閘道器會在 `/ipfs/<CID>/` 下提供你的網站，因此預設的絕對路徑 (`/assets/...`) 將無法載入。在你的 Vite 專案中執行此命令：

   ```sh
   pnpm vite build --base=./
   ```

   輸出結果位於 `dist` 目錄中。或者，在 `vite.config.ts` 中設定 `base: './'`。

3. 在 IPFS Desktop 中，點擊 **Import > Folder** 並選擇你在上一個步驟中建立的目錄。

4. 選擇你剛上傳的資料夾並點擊 **Rename**。給它一個更有意義的名稱。

5. 再次選擇它並點擊 **Share link**。將 URL 複製到剪貼簿。該連結會類似於 `https://ipfs.io/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`。公共閘道器（例如 `ipfs.io`）有速率限制，且可能會封鎖某些內容，因此請使用你的本地閘道器進行測試。

6. 點擊 **Status**。展開 **Advanced** 索引標籤以查看閘道器地址。例如，在我的系統上，地址是 `http://127.0.0.1:8080`。

7. 將連結步驟中的路徑與閘道器地址結合，以找出你的地址。例如，對於上述範例，URL 為 `http://127.0.0.1:8080/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`。在瀏覽器中開啟該 URL 以查看你的網站。

## 上傳 {#uploading}

現在你可以使用 IPFS 在本地端提供檔案，但這並不是非常令人興奮。下一步是讓這些檔案在你離線時也能供全世界存取。

有許多知名的[釘選服務](https://docs.ipfs.tech/concepts/persistence/#pinning-services)。選擇其中一個。無論你使用哪種服務，你都需要建立一個帳戶，並在你的 IPFS Desktop 中提供**內容識別碼 (CID)**。

就個人而言，我發現 [4EVERLAND](https://docs.4everland.org/storage/4ever-pin/guides) 最容易使用。以下是它的使用說明：

1. 瀏覽至[儀表板](https://dashboard.4everland.org/overview)並使用你的錢包登入。

2. 在左側側邊欄點擊 **Storage > 4EVER Pin**。

3. 點擊 **Upload > Selected CID**。為你的內容命名，並提供來自 IPFS Desktop 的 CID。CID 可能是版本 0 的 CID，以 `Qm` 開頭（例如 `QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`），或者是[版本 1 的 CID](https://docs.ipfs.tech/concepts/content-addressing/#version-1-v1)，通常以 `bafy` 開頭（例如 `bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im`）。

4. 初始狀態為 **Queued**。重新載入直到它變為 **Pinned**。

5. 點擊你的 CID 以取得連結。你可以[在此](https://bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im.ipfs.dweb.link/)查看我的應用程式。

6. 免費帳戶的儲存空間和釘選時間有限。請查看 [4EVERLAND 定價](https://docs.4everland.org/get-started/billing-and-pricing)以了解目前的條款。

## 從 IPFS 使用 {#using-from-ipfs}

此時，你有一個連結指向提供你 IPFS 內容的中心化閘道器。簡而言之，你的使用者介面可能稍微安全一些，但它仍然不具備抗審查能力。為了實現真正的抗審查，使用者需要[直接從瀏覽器](https://docs.ipfs.tech/install/ipfs-companion/#prerequisites)使用 IPFS。

一旦你安裝了它（並且桌面版 IPFS 正在運作），你可以前往任何閘道器上的 `/ipfs/<CID>`（例如 `http://127.0.0.1:8080/ipfs/<CID>`），你將以去中心化的方式取得該內容。

## 缺點 {#drawbacks}

你無法可靠地刪除 IPFS 檔案，因此只要你還在修改使用者介面，最好還是讓它保持中心化，或者使用[星際名稱系統 (IPNS)](https://docs.ipfs.tech/concepts/ipns/#mutability-in-ipfs)，這是一個在 IPFS 之上提供可變性的系統。當然，任何可變的東西都可能被審查，在 IPNS 的情況下，可以透過對持有對應私鑰的人施壓來達成。

此外，某些套件在 IPFS 上會有問題，因此如果你的網站非常複雜，這可能不是一個好解決方案。當然，任何依賴伺服器整合的東西，都無法僅僅透過將用戶端放在 IPFS 上來實現去中心化。

## 透過 ENS 的可發現性 {#discoverability}

你可以將 ENS 名稱（如 vitalik.eth）的[內容雜湊](https://docs.ens.domains/ensip/7)設定為你的 IPFS CID。然後，使用者可以透過支援 ENS 的閘道器（例如 [eth.limo](https://eth.limo/)，例如 `https://vitalik.eth.limo`），或直接在解析 ENS 名稱的瀏覽器中造訪你的網站。請記住，更新內容雜湊是一筆鏈上交易，因此你的使用者介面的每個新版本都需要進行一次交易。

## 結論 {#conclusion}

就像以太坊讓你能夠將 dapp 的資料庫和業務邏輯方面去中心化一樣，IPFS 讓你能夠將使用者介面去中心化。這讓你能夠關閉另一個針對你 dapp 的攻擊向量。

[點此查看更多我的作品](https://cryptodocguy.pro/)。
