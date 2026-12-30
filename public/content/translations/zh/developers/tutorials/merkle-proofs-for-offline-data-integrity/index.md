---
title: "离线数据完整性的默克尔证明"
description: "确保主要存储在链下的数据的链上数据完整性"
author: "奥里·波梅兰茨"
tags:
  - 存储
skill: advanced
breadcrumb: "默克尔证明"
lang: zh
published: 2021-12-30
---

## 简介 {#introduction}

理想情况下，我们希望将所有内容存储在以太坊存储中，这些存储分布在数千台计算机上，具有极高的可用性（数据无法被审查）和完整性（数据无法以未经授权的方式被修改），但存储一个 32 字节的字通常需要花费 20,000 Gas。每字节超过 600 Gas 的成本对于许多用途来说太昂贵了。

为了解决这个问题，以太坊生态系统开发了[许多以去中心化的方式存储数据的替代方法](/developers/docs/storage/)。通常，它们涉及可用性和价格之间的权衡。然而，完整性通常是有保证的。

在本文中，你将学习**如何**使用[默克尔证明](https://en.wikipedia.org/wiki/Merkle_tree)在不将数据存储在区块链上的情况下确保数据完整性。

## 它是如何工作的？ {#how-does-it-work}

理论上，我们可以只在链上存储数据的哈希，并在需要它的交易中发送所有数据。然而，这仍然太昂贵了。交易中的一个字节数据大约需要 16 Gas，或者每千字节大约 16,000 Gas。在每兆字节大约 1600 万 Gas 的情况下，对于许多用途来说这仍然太昂贵了，即使没有对数据进行哈希处理的额外成本。

解决方案是重复对数据的不同子集进行哈希处理，因此对于你不需要发送的数据，你只需发送一个哈希即可。你可以使用默克尔树来实现这一点，这是一种树形数据结构，其中每个节点都是其下方节点的哈希：

<MerkleProofDiagram />

根哈希是唯一需要存储在链上的部分。为了证明某个值，你需要提供所有需要与其结合以获得根的哈希。例如，为了证明 `C`，你需要提供 `D`、`H(A-B)` 和 `H(E-H)`。

## 实现 {#implementation}

[此处提供了示例代码](https://github.com/qbzzt/merkle-proofs-for-offline-data-integrity)。请注意，示例存储库使用的是较旧的工具链（Hardhat 2、Waffle 和 ethers v5）。本文中的代码已针对 [ethers v6](https://docs.ethers.org/v6/getting-started/) 进行了更新，这也是如今 `npm install ethers` 安装的版本。

### 链下代码 {#offchain-code}

在本文中，我们使用 JavaScript 进行链下计算。大多数去中心化应用程序的链下组件都是用 JavaScript 编写的。

#### 创建默克尔根 {#creating-the-merkle-root}

首先，我们需要向链提供默克尔根。

```javascript
const ethers = require("ethers")
```

[我们使用 ethers 包中的哈希函数](https://docs.ethers.org/v6/api/crypto/#keccak256)。

```javascript
// 我们必须验证其完整性的原始数据。前两个字节
// 是用户标识符，最后两个字节是代币的数量，
// 用户目前拥有的。
const dataArray = [
  0x0bad0010, 0x60a70020, 0xbeef0030, 0xdead0040, 0xca110050, 0x0e660060,
  0xface0070, 0xbad00080, 0x060d0091,
]
```

例如，将每个条目编码为单个 256 位整数会导致代码的可读性低于使用 JSON。然而，这意味着在合约中检索数据的处理量显著减少，因此 Gas 成本要低得多。[你可以在链上读取 JSON](https://github.com/chrisdotn/jsmnSol)，但如果可以避免的话，这只是一个糟糕的主意。

```javascript
// 哈希值数组，作为 BigInts
const hashArray = dataArray
```

在这种情况下，我们的数据一开始就是 256 位的值，因此不需要处理。如果我们使用更复杂的数据结构（例如字符串），我们需要确保首先对数据进行哈希处理以获得哈希数组。请注意，这也是因为我们不关心用户是否知道其他用户的信息。否则，我们将不得不进行哈希处理，以便用户 1 不会知道用户 0 的值，用户 2 不会知道用户 3 的值，等等。

```javascript
// 在哈希函数期望的字符串和
// 我们在其他地方使用的 BigInt 之间进行转换。
const hash = (x) =>
  BigInt(ethers.keccak256("0x" + x.toString(16).padStart(64, 0)))
```

ethers 哈希函数期望获得一个带有十六进制数字的 JavaScript 字符串，例如 `0x60A7`，并响应另一个具有相同结构的字符串。然而，对于其余的代码，使用 `BigInt` 更容易，因此我们将其转换为十六进制字符串，然后再转换回来。

```javascript
// 一对值的对称哈希，因此我们不会在意顺序是否颠倒。
const pairHash = (a, b) => hash(hash(a) ^ hash(b))
```

此函数是对称的（a [异或](https://en.wikipedia.org/wiki/Exclusive_or) b 的哈希）。这意味着当我们检查默克尔证明时，我们不需要担心是将证明中的值放在计算值之前还是之后。默克尔证明检查是在链上完成的，因此我们在那里需要做的事情越少越好。

警告：
密码学比看起来更难。
本文的初始版本具有哈希函数 `hash(a^b)`。
这是一个**糟糕**的主意，因为这意味着如果你知道 `a` 和 `b` 的合法值，你可以使用 `b' = a^b^a'` 来证明任何所需的 `a'` 值。
使用此函数，你必须计算 `b'` 使得 `hash(a') ^ hash(b')` 等于一个已知值（通向根的下一个分支），这要困难得多。

```javascript
// 用于表示某个分支为空、没有
// 值的数值
const empty = 0n
```

当值的数量不是 2 的整数次幂时，我们需要处理空分支。该程序处理它的方式是将零作为占位符。

![缺少分支的默克尔树](merkle-empty-hash.png)

```javascript
// 通过计算以下内容的哈希，在哈希数组的树中向上计算一层：
// 按顺序的每一对
const oneLevelUp = (inputArray) => {
  var result = []
  var inp = [...inputArray] // 为了避免覆盖输入

  // 如有必要，添加一个空值（我们需要所有的叶子节点都
  // 配对）

  if (inp.length % 2 === 1) inp.push(empty)

  for (var i = 0; i < inp.length; i += 2)
    result.push(pairHash(inp[i], inp[i + 1]))

  return result
} // oneLevelUp
```

此函数通过对当前层的值对进行哈希处理，在默克尔树中“爬升”一层。请注意，这不是最有效的实现，我们本可以避免复制输入，只需在循环中适当时添加 `empty`，但此代码针对可读性进行了优化。

```javascript
const getMerkleRoot = (inputArray) => {
  var result

  result = [...inputArray]

  // 在树中向上爬升，直到只有一个值，那就是
  // 根节点。
  //
  // 如果某一层有奇数个条目，
  // oneLevelUp 中的代码会添加一个空值，因此如果我们有，例如，
  // 10 个叶子节点，我们在第二层将有 5 个分支，在第三层有 3 个
  // 分支，在第四层有 2 个，而根节点是第五层

  while (result.length > 1) result = oneLevelUp(result)

  return result[0]
}
```

要获得根，请一直爬升，直到只剩下一个值。

#### 创建默克尔证明 {#creating-a-merkle-proof}

默克尔证明是将要与被证明的值一起进行哈希处理以重新获得默克尔根的那些值。要证明的值通常可以从其他数据中获得，因此我更喜欢单独提供它，而不是作为代码的一部分。

```javascript
// 默克尔证明由要进行
// 哈希处理的条目列表的值组成。因为我们使用对称的哈希函数，所以我们不
// 需要项目的位置来验证证明，仅在创建证明时需要
const getMerkleProof = (inputArray, n) => {
    var result = [], currentLayer = [...inputArray], currentN = n

    // 直到我们到达顶部
    while (currentLayer.length > 1) {
        // 没有奇数长度的层
        if (currentLayer.length % 2)
            currentLayer.push(empty)

        result.push(currentN % 2
               // 如果 currentN 是奇数，则将其前面的值添加到证明中
            ? currentLayer[currentN-1]
               // 如果它是偶数，则添加它后面的值
            : currentLayer[currentN+1])

```

我们对 `(v[0],v[1])`、`(v[2],v[3])` 等进行哈希处理。因此，对于偶数值，我们需要下一个值，对于奇数值，我们需要上一个值。

```javascript
        // 移动到上一层
        currentN = Math.floor(currentN/2)
        currentLayer = oneLevelUp(currentLayer)
    } // while currentLayer.length > 1

    return result
} // getMerkleProof
```

### 链上代码 {#onchain-code}

最后，我们有检查证明的代码。链上代码是用 [Solidity](https://docs.soliditylang.org/en/latest/) 编写的。这里的优化要重要得多，因为 Gas 相对昂贵。

```solidity
//SPDX-License-Identifier: Public Domain
pragma solidity ^0.8.0;
```

我是使用 [Hardhat 开发环境](https://hardhat.org/)编写的，它允许我们在开发时获得 [Solidity 的控制台输出](https://hardhat.org/docs/cookbook/debug-logs)。合约本身不依赖于 Hardhat，因此你可以使用任何 Solidity 工具链对其进行编译。

```solidity
contract MerkleProof {
    uint merkleRoot;

    function getRoot() public view returns (uint) {
      return merkleRoot;
    }

    // 极其不安全，在生产代码中对
    // 此函数的访问必须受到严格限制，可能仅限于
    // 所有者
    function setRoot(uint _merkleRoot) external {
      merkleRoot = _merkleRoot;
    }   // setRoot
```

默克尔根的设置和获取函数。在生产系统中让每个人都更新默克尔根是一个<em>极其糟糕的主意</em>。我在这里这样做是为了示例代码的简单性。**不要在数据完整性真正重要的系统上这样做**。

```solidity
    function hash(uint _a) internal pure returns(uint) {
      return uint(keccak256(abi.encode(_a)));
    }

    function pairHash(uint _a, uint _b) internal pure returns(uint) {
      return hash(hash(_a) ^ hash(_b));
    }
```

此函数生成一个对哈希。它只是 `hash` 和 `pairHash` 的 JavaScript 代码的 Solidity 翻译。

**注意：** 这是另一个为了可读性而优化的案例。根据[函数定义](https://docs.soliditylang.org/en/latest/units-and-global-variables.html#mathematical-and-cryptographic-functions)，可能可以将数据存储为 [`bytes32`](https://docs.soliditylang.org/en/latest/types.html#fixed-size-byte-arrays) 值并避免转换。

```solidity
    // 验证默克尔证明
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

在数学符号中，默克尔证明验证如下所示：`H(proof_n, H(proof_n-1, H(proof_n-2, ... H(proof_1, H(proof_0, value))...)))`。此代码实现了它。

## 默克尔证明和汇总不能混用 {#merkle-proofs-and-rollups}

默克尔证明与[汇总](/developers/docs/scaling/#rollups)配合得不好。原因是汇总将所有交易数据写入 L1，但在 L2 上进行处理。默克尔证明的每一层都会向交易数据添加一个 32 字节的哈希。如果我们有 1024 个字的数据，默克尔证明需要十层，即 320 字节。哈希看起来是随机的，因此 Rollup 压缩几乎无法缩小它们。

自 [EIP-4844](https://eips.ethereum.org/EIPS/eip-4844)（[Proto-Danksharding](/roadmap/danksharding/)）于 2024 年 3 月上线以来，汇总将其交易数据以斑点的形式发布到 L1，斑点有自己的费用市场，并且比调用数据便宜得多。即便如此，将数据发布到 L1 通常是 Rollup 交易成本的主要部分，而 L2 处理和存储则很便宜。这意味着在 Rollup 上，直接将数据写入 L2 存储（假设它一开始就可以在链上计算，而不是在交易中提供）通常比在每个使用它的交易中发送默克尔证明更便宜。确切的权衡取决于斑点空间和 L2 Gas 的当前价格，你可以在 [ETHBEAT](https://ethbeat.org/layer2s/costs) 等网站上进行比较。

## 结论 {#conclusion}

在现实生活中，你可能永远不会自己实现默克尔树。你可以使用众所周知且经过审计的库，例如 OpenZeppelin 的 [`MerkleProof`](https://docs.openzeppelin.com/contracts/5.x/api/utils/cryptography#MerkleProof) 合约及其配套的 JavaScript 库 [`@openzeppelin/merkle-tree`](https://github.com/OpenZeppelin/merkle-tree)，一般来说，最好不要自己实现密码学原语。但我希望现在你能更好地理解默克尔证明，并能决定何时值得使用它们。

请注意，虽然默克尔证明保留了<em>完整性</em>，但它们并不保留<em>可用性</em>。如果数据存储决定不允许访问，并且你也无法构建默克尔树来访问它们，那么知道没有其他人可以拿走你的资产也只是微小的安慰。因此，默克尔树最好与某种去中心化的存储（例如 IPFS）一起使用。

[点击此处查看我的更多作品](https://cryptodocguy.pro/)。
