---
title: 提案者與建構者分離
description: "了解以太坊驗證者為何以及如何將區塊構建與區塊提案分開，以及協議內建的提案者與建構者分離 (ePBS) 如何將其引入協定中。"
lang: zh-tw
template: roadmap
---

在[以太坊](/)中，每個時槽都會選出一個驗證者來提案區塊。提案者可以在本地構建區塊，也可以從專門的建構者那裡獲取區塊。這種分離被稱為**提案者與建構者分離 (PBS)**。在今天的主網上，驗證者可以使用 [MEV-Boost](https://github.com/flashbots/mev-boost) 透過以太坊協定之外的中繼接收出價。

將 PBS 引入協定 (ePBS) 有幾個重要原因。首先，它可以與包含列表協同工作，在協定層面抵抗交易審查。其次，它防止了業餘驗證者被能夠更好地優化其區塊構建盈利能力的機構參與者淘汰。第三，它透過啟用丹克分片升級來幫助擴展以太坊。

## PBS 與抗審查性 {#pbs-and-censorship-resistance}

將區塊構建與區塊提案分開本身並不能防止審查。包含列表是讓建構者更難以遺漏有效交易的一種方法。

在分叉選擇強制包含列表（[FOCIL](/roadmap/hegota/#focil)、[EIP-7805](https://eips.ethereum.org/EIPS/eip-7805)）下，一個驗證者委員會會從其本地交易池中發布交易列表。進行證明的驗證者會檢查區塊是否包含了他們及時收到的列表中的合格交易。FOCIL 曾被提議用於 Hegotá 升級，但核心開發者在 2026 年 12 月拒絕將其納入 Hegotá。

[加密記憶體池](https://www.youtube.com/watch?v=fHDjgFcha0M&list=PLpktWkixc1gUqkyc1-iE6TT0RWQTBJELe&index=3)也可能使建構者和提案者在區塊廣播之前無法知道他們在區塊中包含了哪些交易。

<ExpandableCard title="PBS 解決了哪些類型的審查問題？" eventCategory="/roadmap/pbs" eventName="clicked what kinds of censorship does PBS solve?">

強大的組織可以向驗證者施壓，要求審查發往或來自某些地址的交易。驗證者透過在他們的交易池中偵測黑名單地址，並在他們提案的區塊中省略這些地址來屈服於這種壓力。在 PBS 之後，這將不再可能，因為區塊提案者將不知道他們在區塊中廣播了哪些交易。對於某些個人或應用程式來說，遵守審查規則可能很重要，例如當這在他們所在的地區成為法律時。在這些情況下，合規性發生在應用程式層面，而協定仍然保持無需許可且無審查。

</ExpandableCard>

## PBS 與 MEV {#pbs-and-mev}

**最大可提取價值 (MEV)** 是指驗證者透過有利地排序交易來最大化其利潤。常見的例子包括在去中心化交易所進行套利交換（例如，搶先交易大額賣出或買入），或尋找清算去中心化金融 (DeFi) 倉位的機會。最大化 MEV 需要複雜的技術知識和附加到一般驗證者的自訂軟體，這使得機構營運商在 MEV 提取方面更有可能勝過個人和業餘驗證者。這意味著中心化營運商的質押回報可能會更高，從而產生一種中心化力量，抑制了家庭質押的意願。

PBS 透過重新配置 MEV 的經濟學來解決這個問題。區塊提案者不再自己進行 MEV 搜尋，而是簡單地從區塊構建者提供給他們的眾多區塊中挑選一個。區塊構建者可能已經進行了複雜的 MEV 提取，但其獎勵歸區塊提案者所有。這意味著即使一小部分專門的區塊構建者主導了 MEV 提取，其獎勵也可能流向網路上的任何驗證者，包括個人家庭質押者。

<ExpandableCard title="為什麼區塊構建中心化是可以接受的？" eventCategory="/roadmap/pbs" eventName="clicked why is it OK to centralize block building?">

由於複雜的 MEV 策略提供了更高的獎勵，個人可能會被激勵去參與質押池，而不是自己進行質押。將區塊構建與區塊提案分開意味著提取的 MEV 將分配給更多的驗證者，而不是集中在最有效的 MEV 搜尋者手中。同時，允許專門的區塊構建者存在，減輕了個人構建區塊的負擔，也防止了個人為自己竊取 MEV，同時最大化了能夠檢查區塊是否誠實的獨立個人驗證者的數量。重要的概念是「證明者與驗證者不對稱性 (prover-verifier asymmetry)」，這指的是只要有一個強大且最大程度去中心化的驗證者網路能夠證明區塊是誠實的，中心化的區塊生產是可以接受的。去中心化是一種手段，而不是最終目標——我們想要的是誠實的區塊。
</ExpandableCard>

## PBS 與丹克分片 {#pbs-and-danksharding}

丹克分片是以太坊擴展到每秒超過 100,000 筆交易並為 Rollup 使用者將費用降至最低的方法。它依賴於 PBS，因為它增加了區塊構建者的工作量，他們必須在每個時槽中處理更大量的資料塊資料。這可能需要專門的建構者，他們可以為這項任務投入相當可觀的硬體。然而，在目前的情況下，由於 MEV 提取，區塊構建無論如何都可能變得越來越集中在更複雜和強大的營運商周圍。提案者與建構者分離是一種接受這種現實的方法，並防止它對區塊驗證（重要的部分）或質押獎勵的分配產生中心化力量。一個很大的附帶好處是，專門的區塊構建者也願意且能夠承擔丹克分片所要求的額外資料工作。

## 目前進展 {#current-progress}

協議內建的提案者與建構者分離 (ePBS，[EIP-7732](https://eips.ethereum.org/EIPS/eip-7732)) 將這種分離引入協定中。它是[格蘭斯特丹升級](/roadmap/glamsterdam/#epbs)的主打功能。請參閱[格蘭斯特丹頁面](/roadmap/glamsterdam/)以了解目前的測試網和主網時程表。

## 進一步閱讀 {#further-reading}

- [研究狀態：PBS 下的抗審查性](https://notes.ethereum.org/@vbuterin/pbs_censorship_resistance)
- [對 PBS 友善的費用市場設計](https://ethresear.ch/t/proposer-block-builder-separation-friendly-fee-market-designs/9725)
- [PBS 與抗審查性](https://notes.ethereum.org/@fradamt/H1TsYRfJc#Secondary-auctions)
- [包含清單](https://notes.ethereum.org/@fradamt/forward-inclusion-lists)
- [EIP-7732：協議內建的提案者與建構者分離](https://eips.ethereum.org/EIPS/eip-7732)
- [EIP-7805：分叉選擇強制包含列表 (FOCIL)](https://eips.ethereum.org/EIPS/eip-7805)
