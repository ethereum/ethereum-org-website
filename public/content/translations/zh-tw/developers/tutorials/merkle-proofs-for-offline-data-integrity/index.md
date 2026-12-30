---
title: "離線資料完整性的默克爾證明"
description: "確保主要儲存於鏈下的資料在鏈上的完整性"
author: "奧里·波梅蘭茨"
tags:
  - 儲存
skill: advanced
breadcrumb: "默克爾證明"
lang: zh-tw
published: 2021-12-30
---

## 簡介 {#introduction}

理想情況下，我們希望將所有內容儲存在以太坊儲存空間中，這些資料儲存在數千台電腦上，具有極高的可用性（資料無法被審查）和完整性（資料無法以未經授權的方式修改），但儲存一個 32 位元組的字組通常需要花費 20,000 燃料。每位元組超過 600 燃料的成本對於許多用途來說太昂貴了。

為了解決這個問題，以太坊生態系統開發了[許多以去中心化的方式儲存資料的替代方法](/developers/docs/storage/)。通常它們涉及可用性和價格之間的權衡。然而，完整性通常是有保證的。

在本文中，你將學習**如何**使用[默克爾證明](https://en.wikipedia.org/wiki/Merkle_tree)在不將資料儲存在區塊鏈上的情況下確保資料完整性。

## 它是如何運作的？ {#how-does-it-work}

理論上，我們可以只將資料的雜湊儲存在鏈上，並在需要它的交易中發送所有資料。然而，這仍然太昂貴了。交易中的一個位元組資料大約需要 16 燃料，或者每千位元組大約 16,000 燃料。在每百萬位元組大約 1,600 萬燃料的情況下，這對於許多用途來說仍然太昂貴，即使沒有加上對資料進行雜湊運算的額外成本。

解決方案是重複對資料的不同子集進行雜湊運算，因此對於你不需要發送的資料，你只需發送一個雜湊即可。你可以使用默克爾樹來執行此操作，這是一種樹狀資料結構，其中每個節點都是其下方節點的雜湊：

<MerkleProofDiagram />

根雜湊是唯一需要儲存在鏈上的部分。為了證明某個值，你提供所有需要與其結合以獲得根的雜湊。例如，為了證明 `C`，你提供 `D`、`H(A-B)` 和 `H(E-H)`。

## 實作 {#implementation}

[此處提供了範例程式碼](https://github.com/qbzzt/merkle-proofs-for-offline-data-integrity)。請注意，範例儲存庫使用較舊的工具鏈（Hardhat 2、Waffle 和 ethers v5）。本文中的程式碼已針對 [ethers v6](https://docs.ethers.org/v6/getting-started/) 進行了更新，這也是現今 `npm install ethers` 所安裝的版本。

### 鏈下程式碼 {#offchain-code}

在本文中，我們使用 JavaScript 進行鏈下計算。大多數去中心化應用程式 (dapp) 的鏈下元件都是用 JavaScript 編寫的。

#### 建立默克爾根 {#creating-the-merkle-root}

首先，我們需要將默克爾根提供給鏈。

```javascript
const ethers = require("ethers")
```

[我們使用 ethers 套件中的雜湊函數](https://docs.ethers.org/v6/api/crypto/#keccak256)。

```javascript
// 我們必須驗證其完整性的原始資料。前兩個位元組
// 是一個使用者識別碼，而最後兩個位元組是代幣數量，即
// 使用者目前所擁有的。
const dataArray = [
  0x0bad0010, 0x60a70020, 0xbeef0030, 0xdead0040, 0xca110050, 0x0e660060,
  0xface0070, 0xbad00080, 0x060d0091,
]
```

例如，將每個條目編碼為單個 256 位元整數會導致程式碼的可讀性低於使用 JSON。然而，這意味著在合約中檢索資料的處理量顯著減少，因此燃料成本要低得多。[你可以在鏈上讀取 JSON](https://github.com/chrisdotn/jsmnSol)，但如果可以避免的話，這只是一個壞主意。

```javascript
// 雜湊值的陣列，以 BigInts 表示
const hashArray = dataArray
```

在這種情況下，我們的資料一開始就是 256 位元的值，因此不需要處理。如果我們使用更複雜的資料結構（例如字串），我們需要確保首先對資料進行雜湊運算以獲得雜湊陣列。請注意，這也是因為我們不在乎使用者是否知道其他使用者的資訊。否則我們將不得不進行雜湊運算，這樣使用者 1 就不會知道使用者 0 的值，使用者 2 就不會知道使用者 3 的值，等等。

```javascript
// 在雜湊函數預期的字串與
// 我們在其他地方使用的 BigInt 之間進行轉換。
const hash = (x) =>
  BigInt(ethers.keccak256("0x" + x.toString(16).padStart(64, 0)))
```

ethers 雜湊函數預期獲得一個帶有十六進位數字的 JavaScript 字串，例如 `0x60A7`，並以具有相同結構的另一個字串進行回應。然而，對於其餘的程式碼，使用 `BigInt` 會更容易，因此我們轉換為十六進位字串，然後再轉換回來。

```javascript
// 一對值的對稱雜湊，因此我們不會在意順序是否顛倒。
const pairHash = (a, b) => hash(hash(a) ^ hash(b))
```

此函數是對稱的（a [互斥或 (xor)](https://en.wikipedia.org/wiki/Exclusive_or) b 的雜湊）。這意味著當我們檢查默克爾證明時，我們不需要擔心是將證明中的值放在計算值之前還是之後。默克爾證明檢查是在鏈上完成的，因此我們在那裡需要做的事情越少越好。

警告：
密碼學比看起來更難。
本文的初始版本具有雜湊函數 `hash(a^b)`。
這是一個**糟糕**的主意，因為這意味著如果你知道 `a` 和 `b` 的合法值，你可以使用 `b' = a^b^a'` 來證明任何所需的 `a'` 值。
使用此函數，你必須計算 `b'` 使得 `hash(a') ^ hash(b')` 等於一個已知值（通往根的下一個分支），這要困難得多。

```javascript
// 用來表示某個分支為空、沒有
// 值的數值
const empty = 0n
```

當值的數量不是二的整數次方時，我們需要處理空分支。這個程式的做法是將零作為佔位符。

![缺少分支的默克爾樹](merkle-empty-hash.png)

```javascript
// 透過取得下列項目的雜湊，來計算雜湊陣列在樹狀結構中的上一層：
// 依序的每一對
const oneLevelUp = (inputArray) => {
  var result = []
  var inp = [...inputArray] // 為了避免覆寫輸入

  // 必要時加入一個空值（我們需要所有的葉節點都
  // 成對）

  if (inp.length % 2 === 1) inp.push(empty)

  for (var i = 0; i < inp.length; i += 2)
    result.push(pairHash(inp[i], inp[i + 1]))

  return result
} // oneLevelUp
```

此函數透過對目前層的值對進行雜湊運算，在默克爾樹中「攀升」一層。請注意，這不是最有效率的實作，我們本可以避免複製輸入，只需在迴圈中適當的時候加上 `empty`，但此程式碼是為了可讀性而最佳化的。

```javascript
const getMerkleRoot = (inputArray) => {
  var result

  result = [...inputArray]

  // 向上攀爬樹狀結構，直到只有一個值，那就是
  // 根節點。
  //
  // 如果某一層有奇數個項目，
  // oneLevelUp 中的程式碼會加入一個空值，因此舉例來說，如果我們有
  // 10 個葉節點，我們在第二層會有 5 個分支，在第三層會有 3 個
  // 分支，在第四層會有 2 個，而根節點是第五層

  while (result.length > 1) result = oneLevelUp(result)

  return result[0]
}
```

要獲得根，請攀升直到只剩下一個值。

#### 建立默克爾證明 {#creating-a-merkle-proof}

默克爾證明是將要證明的值與其他值一起進行雜湊運算，以重新獲得默克爾根。要證明的值通常可以從其他資料中取得，因此我傾向於單獨提供它，而不是作為程式碼的一部分。

```javascript
// 默克爾證明包含要與之進行
// 雜湊的項目清單值。因為我們使用對稱的雜湊函數，所以我們不
// 需要項目的位置來驗證證明，只有在建立證明時才需要
const getMerkleProof = (inputArray, n) => {
    var result = [], currentLayer = [...inputArray], currentN = n

    // 直到我們到達頂部
    while (currentLayer.length > 1) {
        // 沒有奇數長度的層
        if (currentLayer.length % 2)
            currentLayer.push(empty)

        result.push(currentN % 2
               // 如果 currentN 是奇數，則將其前面的值加入到證明中
            ? currentLayer[currentN-1]
               // 如果是偶數，則加入其後面的值
            : currentLayer[currentN+1])

```

我們對 `(v[0],v[1])`、`(v[2],v[3])` 等進行雜湊運算。因此，對於偶數值，我們需要下一個值；對於奇數值，我們需要前一個值。

```javascript
        // 移動到上一層
        currentN = Math.floor(currentN/2)
        currentLayer = oneLevelUp(currentLayer)
    } // while currentLayer.length > 1

    return result
} // getMerkleProof
```

### 鏈上程式碼 {#onchain-code}

最後，我們有檢查證明的程式碼。鏈上程式碼是用 [Solidity](https://docs.soliditylang.org/en/latest/) 編寫的。最佳化在這裡重要得多，因為燃料相對昂貴。

```solidity
//SPDX-License-Identifier: Public Domain
pragma solidity ^0.8.0;
```

我使用 [Hardhat 開發環境](https://hardhat.org/)編寫了這個程式碼，這允許我們在開發時擁有 [Solidity 的主控台輸出](https://hardhat.org/docs/cookbook/debug-logs)。合約本身不依賴於 Hardhat，因此你可以使用任何 Solidity 工具鏈來編譯它。

```solidity
contract MerkleProof {
    uint merkleRoot;

    function getRoot() public view returns (uint) {
      return merkleRoot;
    }

    // 極度不安全，在正式環境的程式碼中，對
    // 此函數的存取必須受到嚴格限制，可能僅限於
    // 擁有者
    function setRoot(uint _merkleRoot) external {
      merkleRoot = _merkleRoot;
    }   // setRoot
```

默克爾根的設定和取得函數。在生產系統中讓每個人都能更新默克爾根是一個<em>極其糟糕的主意</em>。為了範例程式碼的簡單起見，我在這裡這樣做。**不要在資料完整性真正重要的系統上這樣做**。

```solidity
    function hash(uint _a) internal pure returns(uint) {
      return uint(keccak256(abi.encode(_a)));
    }

    function pairHash(uint _a, uint _b) internal pure returns(uint) {
      return hash(hash(_a) ^ hash(_b));
    }
```

此函數產生一個配對雜湊。它只是 `hash` 和 `pairHash` 的 JavaScript 程式碼的 Solidity 翻譯。

**注意：** 這是另一個為了可讀性而最佳化的案例。根據[函數定義](https://docs.soliditylang.org/en/latest/units-and-global-variables.html#mathematical-and-cryptographic-functions)，可能可以將資料儲存為 [`bytes32`](https://docs.soliditylang.org/en/latest/types.html#fixed-size-byte-arrays) 值並避免轉換。

```solidity
    // 驗證默克爾證明
    function verifyProof(uint _value, uint[] calldata _proof)
        public view returns (bool) {
      uint temp = _value;
      uint i;

      for(i=0; i<_proof.length; i++) {
        temp = pairHash(temp, _proof[i]);
      }

      return temp == merkleRoot;
    }

}  // MarkleProof
```

在數學符號中，默克爾證明驗證看起來像這樣：`H(proof_n, H(proof_n-1, H(proof_n-2, ... H(proof_1, H(proof_0, value))...)))`。此程式碼實作了它。

## 默克爾證明與匯總無法混用 {#merkle-proofs-and-rollups}

默克爾證明與[匯總](/developers/docs/scaling/#rollups)的搭配效果不佳。原因是匯總將所有交易資料寫入 L1，但在 L2 上進行處理。默克爾證明的每一層都會在交易資料中增加一個 32 位元組的雜湊。如果我們有 1024 個字組的資料，默克爾證明需要十層，即 320 個位元組。雜湊看起來是隨機的，因此匯總壓縮幾乎無法縮小它們。

自從 [EIP-4844](https://eips.ethereum.org/EIPS/eip-4844)（[原始 Danksharding](/roadmap/danksharding/)）於 2024 年 3 月上線以來，匯總將其交易資料以資料塊的形式發佈到 L1，資料塊有自己的費用市場，並且比呼叫資料便宜得多。即使如此，將資料發佈到 L1 通常是匯總交易成本的主要部分，而 L2 處理和儲存則很便宜。這意味著在匯總上，直接將資料寫入 L2 儲存空間（假設它一開始就可以在鏈上計算，而不是在交易中提供）通常比在每個使用它的交易中發送默克爾證明更便宜。確切的權衡取決於資料塊空間和 L2 燃料的當前價格，你可以在 [ETHBEAT](https://ethbeat.org/layer2s/costs) 等網站上進行比較。

## 結論 {#conclusion}

在現實生活中，你可能永遠不會自己實作默克爾樹。你可以使用眾所周知且經過稽核的函式庫，例如 OpenZeppelin 的 [`MerkleProof`](https://docs.openzeppelin.com/contracts/5.x/api/utils/cryptography#MerkleProof) 合約及其配套的 JavaScript 函式庫 [`@openzeppelin/merkle-tree`](https://github.com/OpenZeppelin/merkle-tree)，一般來說，最好不要自己實作密碼學原語。但我希望現在你能更了解默克爾證明，並能決定何時值得使用它們。

請注意，雖然默克爾證明保留了<em>完整性</em>，但它們並不保留<em>可用性</em>。如果資料儲存決定不允許存取，而你也無法建構默克爾樹來存取它們，那麼知道沒有其他人可以拿走你的資產也只是微小的安慰。因此，默克爾樹最好與某種去中心化的儲存空間（例如 IPFS）一起使用。

[點擊此處查看我的更多作品](https://cryptodocguy.pro/)。
