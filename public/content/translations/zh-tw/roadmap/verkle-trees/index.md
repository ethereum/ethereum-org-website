---
title: "沃克爾樹"
description: "關於沃克爾樹的高階描述，以及為什麼以太坊的狀態樹計畫轉向二元樹"
lang: zh-tw
template: roadmap
summaryPoints:
  - 了解什麼是沃克爾樹
  - 閱讀為什麼沃克爾樹被擱置而轉向二元樹
---

沃克爾樹（Verkle trees，由「向量承諾 (Vector commitment)」和「默克爾樹 (Merkle Trees)」組合而成的混成詞）是一種資料結構，可用於升級[以太坊](/)節點，使它們能夠停止儲存大量的狀態資料，而不會失去驗證區塊的能力。

沃克爾樹曾在 [EIP-6800](https://eips.ethereum.org/EIPS/eip-6800) 中被提議作為以太坊的下一個狀態樹，但該提案目前已停滯，並被擱置以轉向二元樹。目前的提案是分區二元樹（[EIP-8297](https://eips.ethereum.org/EIPS/eip-8297)），它建立在早期的二元樹草案（[EIP-7864](https://eips.ethereum.org/EIPS/eip-7864)）之上。二元樹追求相同的目標，即為無狀態客戶端提供較小的見證。本頁面解釋了沃克爾樹的運作方式，以及為什麼研究轉向了二元樹。

## 無狀態性 {#statelessness}

沃克爾樹被設計為邁向無狀態以太坊客戶端的一步。無狀態客戶端是指不需要儲存整個狀態資料庫即可驗證傳入區塊的客戶端。無狀態客戶端不使用其本地的以太坊狀態副本來驗證區塊，而是使用隨區塊到達的狀態資料「見證」。見證是執行特定一組交易所必需的各個狀態資料片段的集合，以及證明該見證確實是完整資料一部分的密碼學證明。見證被用來<em>取代</em>狀態資料庫。為了使其發揮作用，見證必須非常小，以便它們可以安全地在網路上廣播，讓驗證者有足夠的時間在 12 秒的時槽內處理它們。目前的狀態資料結構並不適合，因為見證太大了。沃克爾樹旨在透過實現小型見證來解決這個問題，從而消除無狀態客戶端的主要障礙之一。

<ExpandableCard title="為什麼我們需要無狀態用戶端？" eventCategory="/roadmap/verkle-trees" eventName="clicked why do we want stateless clients?">

以太坊客戶端目前使用一種稱為[默克爾帕特里夏樹](/developers/docs/data-structures-and-encoding/patricia-merkle-trie/)的資料結構來儲存其狀態資料。有關個別帳戶的資訊儲存在樹的葉節點中，每個分支節點（最多可有 16 個子節點）與其子節點的雜湊值逐層一起進行雜湊處理，直到只剩下一個雜湊值。這最後的雜湊值被稱為「根」。為了驗證區塊，以太坊客戶端會執行區塊中的所有交易並更新其本地狀態樹。如果本地樹的根與區塊提案者提供的根相同，則該區塊被視為有效，因為區塊提案者和驗證節點所做計算的任何差異都會導致根雜湊值完全不同。這帶來的問題是，驗證區塊鏈需要每個全節點維護以太坊的整個狀態，以及最近更改的記錄，以便它可以處理區塊鏈重組。這需要客戶端存取大量的磁碟空間，這是在廉價、低功耗硬體上運行全節點的障礙。解決這個問題的方法是將狀態樹更新為更有效率的結構（例如沃克爾樹或二元樹），該結構可以使用資料的小型「見證」進行總結，並可以共享以取代完整的狀態資料。將狀態資料重新格式化為新的樹狀結構是邁向無狀態客戶端的墊腳石。

</ExpandableCard>

## 什麼是見證，為什麼我們需要它們？ {#what-is-a-witness}

驗證區塊意味著重新執行區塊中包含的交易，將更改應用於以太坊的狀態樹，並計算新的根雜湊值。已驗證的區塊是指其計算出的狀態根雜湊值與區塊提供的雜湊值相同的區塊（因為這意味著區塊提案者確實執行了他們聲稱的計算）。在現今的以太坊客戶端中，更新狀態需要存取整個狀態樹，這是一個必須儲存在本地的大型資料結構。見證僅包含執行區塊中交易所需的狀態資料片段。然後，驗證者只能使用這些片段來驗證區塊提案者是否已執行區塊交易並正確更新了狀態。然而，這意味著見證需要在以太坊網路上的對等節點之間足夠快速地傳輸，以便每個節點在 12 秒的時槽內安全地接收和處理。如果見證太大，某些節點可能需要太長時間才能下載它並跟上鏈的進度。這是一種中心化的力量，因為這意味著只有擁有快速網際網路連線的節點才能參與驗證區塊。有了足夠小的見證（例如沃克爾樹旨在產生的見證），無狀態客戶端就不需要在其硬碟上保留完整的狀態資料庫。它可以使用區塊、隨附的狀態見證以及先前驗證過的狀態根來驗證區塊。不幸的是，從現今的十六進位默克爾帕特里夏樹產生的見證太大，無法支援無狀態客戶端。

## 為什麼沃克爾樹能實現更小的見證？ {#why-do-verkle-trees-enable-smaller-witnesses}

現今十六進位默克爾帕特里夏樹的結構使得見證大小非常大——大到無法在 12 秒的時槽內安全地在對等節點之間廣播。這是因為見證是一條將保存在葉節點中的資料連接到根雜湊值的路徑。為了驗證資料，不僅需要擁有連接每個葉節點到根的所有中間雜湊值，還需要所有「兄弟」節點。證明中的每個節點都有一個兄弟節點，它與該兄弟節點一起進行雜湊處理，以在樹中向上建立下一個雜湊值。這是大量的資料。沃克爾樹旨在透過縮短樹的葉節點與其根之間的距離，並消除提供兄弟節點以驗證根雜湊值的需求，來減小見證大小。它們透過將默克爾樹中的雜湊值替換為[向量承諾](https://blog.ethereum.org/2021/12/02/verkle-tree-structure)來實現這一點，這使得更寬的節點變得有效率。[EIP-6800](https://eips.ethereum.org/EIPS/eip-6800) 中提出的設計使用了基於橢圓曲線的 Pedersen 承諾，並且單一緊湊的[多重證明](https://dankradfeist.de/ethereum/2021/06/18/pcs-multiproofs.html)可以一次涵蓋許多存取的值。

開啟證明只是見證的一部分。見證還包含存取的值本身以及沿著它們到根的路徑的承諾，因此其大小仍然會隨著區塊存取的狀態量而增長。EIP-6800 估計在平均情況下，每個存取的帳戶約為 200 位元組，而現今的十六進位默克爾帕特里夏樹則接近 3 kB，這將使無狀態客戶端見證小到可以接受。

<ExpandableCard title="沃克爾樹究竟能將見證大小減少多少？" eventCategory="/roadmap/verkle-trees" eventName="clicked exactly how much can Verkle trees reduce witness size?">

見證大小會根據其包含的葉節點數量而有所不同。假設見證涵蓋 1000 個葉節點，現今十六進位默克爾帕特里夏樹的見證約為 3.5MB（假設樹有 7 層）。沃克爾樹中相同資料的見證（假設樹有 4 層）約為 150 kB——**小了約 23 倍**。見證大小的這種縮減將使無狀態客戶端見證小到可以接受。

</ExpandableCard>

## 沃克爾樹的結構是什麼？ {#what-is-the-structure-of-a-verkle-tree}

沃克爾樹是 `(key,value)` 對，其中金鑰是由 31 位元組的<em>主幹 (stem)</em> 和單一位元組的<em>後綴 (suffix)</em> 組成的 32 位元組元素。這些金鑰被組織成<em>擴展 (extension)</em> 節點和<em>內部 (inner)</em> 節點。擴展節點代表具有不同後綴的 256 個子節點的單一主幹。內部節點也有 256 個子節點，但它們可以是其他擴展節點。沃克爾樹和默克爾帕特里夏樹結構之間的主要區別在於沃克爾樹要平坦得多，這意味著連接葉節點到根的中間節點更少，因此產生證明所需的資料也更少。

<VerkleTreeDiagram />

[閱讀更多關於沃克爾樹結構的資訊](https://blog.ethereum.org/2021/12/02/verkle-tree-structure)

## 目前進度 {#current-progress}

[EIP-6800](https://eips.ethereum.org/EIPS/eip-6800)（將以太坊的狀態轉移到統一沃克爾樹的提案）目前已停滯。目前的狀態樹提案是分區二元樹，在 [EIP-8297](https://eips.ethereum.org/EIPS/eip-8297) 中指定。它建立在 [EIP-7864](https://eips.ethereum.org/EIPS/eip-7864)（早期的統一二元樹草案）之上。這兩個 EIP 都是草案。

二元樹提案給出了放棄沃克爾樹的兩個主要原因。沃克爾樹依賴於對量子電腦不安全的橢圓曲線密碼學，因此它們最終需要被替換，而二元樹僅依賴於雜湊函數。證明系統的進步也減少了對小型、快速產生證明的需求，而這正是沃克爾樹的主要優勢。因為二元樹中的每個節點只有兩個子節點，所以它的證明也比現今十六進位默克爾帕特里夏樹的證明小得多。

在分區二元樹中，帳戶資料、儲存和合約程式碼都存在於一個二元樹中。金鑰空間被劃分為帳戶標頭、合約程式碼和儲存的區域，並且合約程式碼被分解成儲存在樹中的小區塊。與 [EIP-4762](https://eips.ethereum.org/EIPS/eip-4762) 中提出的沃克爾時代見證 Gas 更改不同，EIP-8297 不會更改 Gas 費用表。

客戶端團隊已經跟進了這項變更。Geth 已經移除了其沃克爾時代的程式碼，包括早期的統一二元樹和來自 [EIP-4762](https://eips.ethereum.org/EIPS/eip-4762) 的見證 Gas 更改，現在擁有分區二元樹的實驗性實作。Erigon 的實驗性實作正在開發中。

轉向新的樹意味著轉換以太坊所有現有的狀態。[EIP-8347](https://eips.ethereum.org/EIPS/eip-8347) 提出了一種離線遷移：客戶端將已定案錨點區塊處的狀態轉換為新樹，然後透過重播記錄在區塊級存取清單（[EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)）中的更改來趕上進度。隨後的網路升級將把狀態根從目前的樹切換到二元樹。

目前尚未安排進行此切換的網路升級。狀態樹提案未列在 [Hegotá meta EIP](https://eips.ethereum.org/EIPS/eip-8081) 中。

## 進一步閱讀 {#further-reading}

- [EIP-8297：分區二元樹](https://eips.ethereum.org/EIPS/eip-8297)
- [EIP-8347：離線狀態遷移至 PBT](https://eips.ethereum.org/EIPS/eip-8347)
- [EIP-7864：使用統一二元樹的以太坊狀態](https://eips.ethereum.org/EIPS/eip-7864)
- [Hegotá 如何影響狀態路線圖](https://ethresear.ch/t/how-hegota-can-influence-the-state-roadmap/25895)
- [以太坊狀態的未來](https://blog.ethereum.org/2025/12/16/future-of-state)
- [Guillaume Ballet 在 EthCC[8] 上的「完成循環：在以太坊中從沃克爾樹過渡到二元樹」](https://ethcc.io/archives/completing-the-circle-transitioning-from-verkle-to-binary-trees-in-ethereum)

沃克爾（歷史）：

- [用於無狀態性的沃克爾樹](https://verkle.info/)
- [Dankrad Feist 在 PEEPanEIP 上解釋沃克爾樹](https://www.youtube.com/watch?v=RGJOQHzg3UQ)
- [給我們一般人的沃克爾樹介紹](https://web.archive.org/web/20250124132255/https://research.2077.xyz/verkle-trees)
- [沃克爾證明剖析](https://ihagopian.com/posts/anatomy-of-a-verkle-proof)
- [Guillaume Ballet 在 ETHGlobal 上解釋沃克爾樹](https://www.youtube.com/watch?v=f7bEtX3Z57o)
- [Guillaume Ballet 在 Devcon 6 上的演講：「沃克爾樹如何讓以太坊變得精簡強悍」](https://www.youtube.com/watch?v=Q7rStTKwuYs)
- [Piper Merriam 在 ETHDenver 2020 上談論無狀態用戶端](https://www.youtube.com/watch?v=0yiZJNciIJ4)
- [Dankrad Fiest 在 Zero Knowledge Podcast 上解釋沃克爾樹與無狀態性](https://zeroknowledge.fm/podcast/202/)
- [維塔利克·布特林談沃克爾樹](https://vitalik.eth.limo/general/2021/06/18/verkle.html)
- [Dankrad Feist 談沃克爾樹](https://dankradfeist.de/ethereum/2021/06/18/verkle-trie-for-eth1.html)
- [沃克爾樹 EIP 文件](https://notes.ethereum.org/@vbuterin/verkle_tree_eip#Illustration)
- [EIP-6800：使用統一沃克爾樹的以太坊狀態](https://eips.ethereum.org/EIPS/eip-6800)
