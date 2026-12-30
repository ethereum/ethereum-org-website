---
title: "縮減合約以應對合約大小限制"
description: "你可以做些什麼來防止智能合約變得過大？"
author: "馬庫斯·瓦斯"
lang: zh-tw
tags: ["Solidity", "智能合約", "儲存"]
skill: intermediate
breadcrumb: "縮減合約"
published: 2020-06-26
source: soliditydeveloper.com
sourceUrl: https://soliditydeveloper.com/max-contract-size
---

## 為什麼會有限制？ {#why-is-there-a-limit}

在 [2016 年 11 月 22 日](https://blog.ethereum.org/2016/11/18/hard-fork-no-4-spurious-dragon)，Spurious Dragon 硬分叉引入了 [EIP-170](https://eips.ethereum.org/EIPS/eip-170)，增加了一個 24,576 位元組（24 KiB）的智能合約大小限制。對於身為 Solidity 開發者的你來說，這意味著當你為合約加入越來越多功能時，在某個時間點你會達到這個限制，編譯器將會警告你：

`Warning: Contract code size is 25000 bytes and exceeds 24576 bytes (a limit introduced in Spurious Dragon). This contract may not be deployable on Mainnet. Consider enabling the optimizer (with a low "runs" value!), turning off revert strings, or using libraries.`

對於部署程式碼（initcode）也有類似的警告，[EIP-3860](https://eips.ethereum.org/EIPS/eip-3860) 在上海升級中將其限制為 49,152 位元組。

這個限制並非永久的。[EIP-7954](https://eips.ethereum.org/EIPS/eip-7954) 將其提高到 65,536 位元組（64 KiB），並將 initcode 限制提高到 131,072 位元組，這預計在[格蘭斯特丹升級](/roadmap/glamsterdam/)中進行。在該升級於你部署的網路上啟動之前，24,576 位元組仍然是那裡的限制，而且即使在升級之後，較小的合約在部署上仍然更便宜，也更容易進行稽核。

引入這個限制是為了防止阻斷服務（DOS）攻擊。對合約的任何呼叫在燃料方面都相對便宜。然而，合約呼叫對以太坊節點的影響會根據被呼叫合約程式碼的大小而不成比例地增加（從磁碟讀取程式碼、預處理程式碼、將資料加入默克爾證明）。每當你遇到這種攻擊者只需要很少資源就能讓其他人做大量工作的情況時，就會產生 DOS 攻擊的潛在風險。

最初這不是什麼大問題，因為一個自然的合約大小限制是區塊 Gas 限制。顯然，合約必須在包含合約所有位元組碼的交易中部署。如果你在一個區塊中只包含那一筆交易，你可以用光所有的燃料，但它不是無限的。如今，區塊 Gas 限制達到數千萬燃料，並且已被驗證者提高過幾次，因此單憑它本身將允許非常大的合約。自從[富薩卡升級](/roadmap/fusaka/)以來，單筆交易的上限也被限制在 16,777,216 燃料（[EIP-7825](https://eips.ethereum.org/EIPS/eip-7825)），但這仍然遠高於部署一個 24 KiB 合約的成本，這就是為什麼需要明確的大小限制。

在接下來的內容中，我們將探討一些方法，並根據它們的潛在影響進行排序。你可以用減重的角度來思考。對於想要達到目標體重（在我們的例子中是 24kb）的人來說，最好的策略是首先專注於影響最大的方法。在大多數情況下，只要調整飲食就能達到目標，但有時你需要多做一點。然後你可能會增加一些運動（中等影響），甚至補充品（小影響）。

## 大影響 {#big-impact}

### 分離你的合約 {#separate-your-contracts}

這應該永遠是你的首要方法。你如何將合約分離成多個較小的合約？這通常會迫使你為合約設計出良好的架構。從程式碼可讀性的角度來看，較小的合約總是更受歡迎。為了拆分合約，請問自己：

- 哪些函式屬於同一類？每組函式可能最好放在各自的合約中。
- 哪些函式不需要讀取合約狀態，或者只需要讀取狀態的特定子集？
- 你能將儲存和功能分開嗎？

### 函式庫 {#libraries}

將功能程式碼從儲存中移出的一個簡單方法是使用 [函式庫](https://docs.soliditylang.org/en/latest/contracts.html#libraries)。不要將函式庫的函式宣告為 internal，因為這些函式會在編譯期間直接 [加入到合約中](https://ethereum.stackexchange.com/questions/12975/are-internal-functions-in-libraries-not-covered-by-linking)。但如果你使用 public 函式，那麼這些函式實際上會存在於一個獨立的函式庫合約中。考慮 [using for](https://docs.soliditylang.org/en/latest/contracts.html#using-for) 語法，讓函式庫的使用更加方便。

### 代理 {#proxies}

一個更進階的策略是代理系統。函式庫在底層使用 `DELEGATECALL`，它只是使用呼叫合約的狀態來執行另一個合約的函式。查看[升級智能合約](/developers/docs/smart-contracts/upgrading/)以了解更多關於代理系統的資訊。它們為你提供更多功能，例如，它們啟用了可升級性，但它們也增加了許多複雜性。除非出於某種原因這是你唯一的選擇，否則我不會僅僅為了減少合約大小而加入它們。

## 中等影響 {#medium-impact}

### 移除函式 {#remove-functions}

這點應該很明顯。函式會相當程度地增加合約大小。

- **外部（External）**：通常為了方便起見，我們會加入許多 view 函式。這完全沒問題，直到你達到大小限制。那時你可能需要認真考慮移除除了絕對必要之外的所有函式。
- **內部（Internal）**：只要函式只被呼叫一次，你也可以移除 internal/private 函式，並直接將程式碼內聯（inline）。

### 避免額外的變數 {#avoid-additional-variables}

```solidity
struct MyStruct {
    address addr1;
    address addr2;
}

mapping(uint => MyStruct) myStructs;

function get(uint id) public view returns (address, address) {
    MyStruct memory myStruct = myStructs[id];
    return (myStruct.addr1, myStruct.addr2);
}
```

```solidity
function get(uint id) public view returns (address, address) {
    return (myStructs[id].addr1, myStructs[id].addr2);
}
```

在撰寫本文時，像這樣簡單的改變產生了 **0.28kb** 的差異。確切的節省量取決於你的編譯器版本和設定（在 Solidity 0.8.37 中，不使用最佳化器時大約是 0.1kb，使用時則少得多），因此請務必進行測量。你很有可能在你的合約中找到許多類似的情況，而這些情況確實可以累積成可觀的數量。

### 縮短錯誤訊息 {#shorten-error-message}

冗長的回滾訊息，特別是許多不同的回滾訊息，會使合約變得臃腫。取而代之的是使用簡短的錯誤代碼，並在你的合約中對其進行解碼。一個長訊息可以變得短得多：

```solidity
require(msg.sender == owner, "Only the owner of this contract can call this function");
```

```solidity
require(msg.sender == owner, "OW1");
```

### 使用自訂錯誤代替錯誤訊息 {#use-custom-errors-instead-of-error-messages}

自訂錯誤已在 [Solidity 0.8.4](https://blog.soliditylang.org/2021/04/21/custom-errors/) 中引入。它們是減少合約大小的絕佳方式，因為它們被 ABI 編碼為選擇器（就像函式一樣）。

```solidity
error Unauthorized();

function doSomething() public view {
    if (msg.sender != owner) {
        revert Unauthorized();
    }
}
```

### 考慮在最佳化器中使用較低的 run 值 {#consider-a-low-run-value-in-the-optimizer}

你也可以更改最佳化器設定。預設值 200 意味著它試圖最佳化位元組碼，就好像一個函式被呼叫了 200 次一樣。如果你將其更改為 1，你基本上是告訴最佳化器針對每個函式只執行一次的情況進行最佳化。針對只執行一次而最佳化的函式，意味著它是針對部署本身進行最佳化的。請注意，**這會增加執行函式的[燃料成本](/developers/docs/gas/)**，因此你可能不想這麼做。如果你在啟用 `viaIR` 的情況下進行編譯，請檢查啟用和未啟用時的大小，因為基於 IR 的程式碼產生器可能會產生明顯不同的位元組碼大小。有關詳細資訊，請參閱[最佳化器選項](https://docs.soliditylang.org/en/latest/using-the-compiler.html#optimizer-options)。

## 小影響 {#small-impact}

### 避免將結構傳遞給函式 {#avoid-passing-structs-to-functions}

如果你使用的是 [ABI coder v2](https://docs.soliditylang.org/en/latest/layout-of-source-files.html#abi-coder-pragma)（自 Solidity 0.8.0 起的預設值），不將結構傳遞給函式會有所幫助。與其將參數作為結構傳遞，不如直接傳遞所需的參數。在這個例子中，我們又節省了 **0.1kb**。

```solidity
function get(uint id) public view returns (address, address) {
    return _get(myStructs[id]);
}

function _get(MyStruct memory myStruct) private pure returns (address, address) {
    return (myStruct.addr1, myStruct.addr2);
}
```

```solidity
function get(uint id) public view returns (address, address) {
    return _get(myStructs[id].addr1, myStructs[id].addr2);
}

function _get(address addr1, address addr2) private pure returns (address, address) {
    return (addr1, addr2);
}
```

### 為函式和變數宣告正確的可見性 {#declare-correct-visibility-for-functions-and-variables}

- 僅從外部呼叫的函式或變數？將它們宣告為 `external` 而不是 `public`。
- 僅從合約內部呼叫的函式或變數？將它們宣告為 `private` 或 `internal` 而不是 `public`。

### 移除修飾符 {#remove-modifiers}

修飾符，特別是在大量使用時，可能會對合約大小產生重大影響。考慮移除它們並改用函式。

```solidity
modifier checkStuff() {
    require(msg.sender == owner, "OW1");
    _;
}

function doSomething() public checkStuff {}
```

```solidity
function checkStuff() private view {
    require(msg.sender == owner, "OW1");
}

function doSomething() public view {
    checkStuff();
}
```

這些提示應該能幫助你顯著減少合約大小。再次強調，如果可能的話，始終專注於拆分合約以獲得最大的影響。
