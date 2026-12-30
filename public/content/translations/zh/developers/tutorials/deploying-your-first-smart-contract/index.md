---
title: "部署你的第一个智能合约"
description: "介绍如何在 Remix 中的模拟以太坊区块链上部署你的第一个智能合约"
author: "jdourlens"
tags: ["智能合约", "Remix", "Solidity", "部署"]
skill: beginner
breadcrumb: "部署第一个合约"
lang: zh
published: 2020-04-03
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

我想你和我们一样，对在以太坊区块链上[部署](/developers/docs/smart-contracts/deploying/)并与你的第一个[智能合约](/developers/docs/smart-contracts/)进行交互感到兴奋。

别担心，因为这是我们的第一个智能合约，我们将把它部署在浏览器中运行的模拟区块链上，因此你可以免费部署并尽情尝试。它不是一个真实的[网络](/developers/docs/networks/)：你在那里所做的一切都不会与任何人共享。

## 编写我们的合约 {#writing-our-contract}

第一步是[访问 Remix](https://remix.ethereum.org/) 并创建一个新文件。在 Remix 界面的左上角添加一个新文件，并输入你想要的文件名。

![在 Remix 界面中添加新文件](./remix.png)

在新文件中，我们将粘贴以下代码。

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Counter {

    // 类型为 unsigned int 的公共变量，用于保存计数数量
    uint256 public count = 0;

    // 递增我们计数器的函数
    function increment() public {
        count += 1;
    }

    // 用于获取计数值的不必要的 getter
    function getCount() public view returns (uint256) {
        return count;
    }

}
```

如果你习惯于编程，你可以很容易地猜出这个程序是做什么的。以下是逐行解释：

- 第 4 行：我们定义了一个名为 `Counter` 的合约。
- 第 7 行：我们的合约存储了一个名为 `count` 的无符号整数，初始值为 0。
- 第 10 行：第一个函数将修改合约的状态并 `increment()` 我们的变量 `count`。
- 第 15 行：第二个函数只是一个 getter（获取器），以便能够在智能合约外部读取 `count` 变量的值。请注意，由于我们将 `count` 变量定义为 public，这其实不是必需的，但作为示例展示。

这就是我们第一个简单的智能合约的全部内容。如你所知，它看起来像 Java 或 C++ 等面向对象编程 (OOP) 语言中的类。现在是时候来玩一下我们的合约了。

## 部署我们的合约 {#deploying-our-contract}

既然我们已经编写了第一个智能合约，现在我们将把它部署到区块链上，以便能够与它进行交互。

[在区块链上部署智能合约](/developers/docs/smart-contracts/deploying/)实际上只是发送一笔包含已编译智能合约代码的交易，而不指定任何接收者。

我们将首先通过点击左侧的编译图标来[编译合约](/developers/docs/smart-contracts/compiling/)：

![Remix 工具栏中的编译图标](./remix-compile-button.png)

然后点击编译按钮：

![Remix Solidity 编译器中的编译按钮](./remix-compile.png)

你可以选择勾选“Auto compile”（自动编译）选项，这样当你保存文本编辑器中的内容时，合约将始终自动编译。

然后导航到“deploy and run transactions”（部署并运行交易）屏幕：

![Remix 工具栏中的部署图标](./remix-deploy.png)

进入“deploy and run transactions”屏幕后，仔细检查你的合约名称是否出现，然后点击 Deploy（部署）。正如你在面板顶部看到的，当前环境是“Remix VM”（后跟网络升级的名称，例如“Remix VM (Fusaka)”）。这意味着我们将在浏览器中模拟的区块链上部署并与我们的智能合约进行交互，以便能够更快地进行测试且无需任何费用。要部署到真实网络（例如测试网），你需要选择不同的环境，例如浏览器钱包。

![Remix Solidity 编译器中的部署按钮](./remix-deploy-button.png)

点击“Deploy”按钮后，你将看到你的合约出现在底部。点击左侧的箭头将其展开，这样我们就能看到合约的内容。这是我们的变量 `count`、我们的 `increment()` 函数和 getter `getCount()`。

如果你点击 `count` 或 `getCount` 按钮，它实际上会检索合约的 `count` 变量的内容并将其显示出来。由于我们还没有调用 `increment` 函数，它应该显示 0。

![Remix Solidity 编译器中的函数按钮](./remix-function-button.png)

现在让我们通过点击按钮来调用 `increment` 函数。你将看到所进行交易的日志出现在窗口底部。你会发现，当你按下按钮检索数据时，日志与按下 `increment` 按钮时的日志不同。这是因为在区块链上读取数据不需要任何交易（写入）或费用。因为只有修改区块链的状态才需要进行交易：

![交易日志](./transaction-log.png)

按下 increment 按钮将生成一笔交易来调用我们的 `increment()` 函数，之后如果我们再次点击 count 或 getCount 按钮，我们将读取到智能合约最新更新的状态，此时 count 变量将大于 0。

![智能合约最新更新的状态](./updated-state.png)

在下一个教程中，我们将介绍[如何向智能合约添加事件](/developers/tutorials/logging-events-smart-contracts/)。记录事件日志是调试智能合约并了解调用函数时发生情况的便捷方法。
