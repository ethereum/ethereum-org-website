---
title: "如何在测试中模拟 Solidity 智能合约"
description: "为什么在测试时应该模拟（mock）你的合约"
author: "马库斯·瓦斯"
lang: zh
tags: ["Solidity", "智能合约", "测试", "模拟"]
skill: intermediate
breadcrumb: "模拟合约"
published: 2020-05-02
source: soliditydeveloper.com
sourceUrl: https://soliditydeveloper.com/mocking-contracts
---

[模拟对象（Mock objects）](https://wikipedia.org/wiki/Mock_object)是面向对象编程中常见的设计模式。它源于古法语单词“mocquer”，意为“取笑”，后来演变为“模仿真实事物”，这实际上就是我们在编程中所做的事情。请只在你想取笑你的智能合约时才去取笑它们，但只要可能，就尽量模拟（mock）它们。这会让你的生活更轻松。

## 使用模拟对象对合约进行单元测试 {#unit-testing-contracts-with-mocks}

模拟（mocking）合约本质上意味着创建该合约的第二个版本，其行为与原始合约非常相似，但开发者可以轻松控制它。你经常会遇到复杂的合约，而你只想[对合约的一小部分进行单元测试](/developers/docs/smart-contracts/testing/)。问题是，如果测试这一小部分需要一个很难达到的非常特定的合约状态，该怎么办？

你可以每次都编写复杂的测试设置逻辑，使合约达到所需的状态，或者你可以编写一个模拟对象。通过继承来模拟合约很容易。只需创建第二个继承自原始合约的模拟合约。现在你可以在模拟对象中重写（override）函数。让我们通过一个例子来看看。

下面的例子使用 [Foundry](https://www.getfoundry.sh/introduction/installation) 和 OpenZeppelin Contracts 5.x。要跟着做，请创建一个项目并安装 OpenZeppelin：

```sh
forge init private-erc20
cd private-erc20
forge install OpenZeppelin/openzeppelin-contracts
```

Foundry 会自动从已安装的库中获取 `@openzeppelin/contracts/` 导入重映射。

## 示例：私有 ERC-20 {#example-private-erc20}

我们使用一个具有初始私有时间的示例 ERC-20 合约。所有者可以管理私有用户，并且一开始只有这些用户才被允许接收代币。一旦经过特定时间，每个人都将被允许使用这些代币。如果你很好奇，我们重写了 OpenZeppelin Contracts 5.x 的 [`_update`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-_update-address-address-uint256-) 函数，每次铸造、销毁和转账都会经过该函数。

将其保存为 `src/PrivateERC20.sol`：

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

contract PrivateERC20 is ERC20, Ownable {
    mapping (address => bool) public isPrivateUser;
    uint256 private publicAfterTime;

    constructor(uint256 privateERC20timeInSec) ERC20("PrivateERC20", "PRIV") Ownable(msg.sender) {
        publicAfterTime = block.timestamp + privateERC20timeInSec;
    }

    function addUser(address user) external onlyOwner {
        isPrivateUser[user] = true;
    }

    function isPublic() public view returns (bool) {
        return block.timestamp >= publicAfterTime;
    }

    function _update(address from, address to, uint256 value) internal virtual override {
        require(_validRecipient(to), "PrivateERC20: invalid recipient");

        super._update(from, to, value);
    }

    function _validRecipient(address to) private view returns (bool) {
        if (isPublic()) {
            return true;
        }

        return isPrivateUser[to];
    }
}
```

现在让我们来模拟它。将其保存为 `src/mocks/PrivateERC20Mock.sol`：

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {PrivateERC20} from "../PrivateERC20.sol";

contract PrivateERC20Mock is PrivateERC20 {
    bool isPublicConfig;

    constructor() PrivateERC20(0) {}

    function setIsPublic(bool isPublic_) external {
        isPublicConfig = isPublic_;
    }

    function isPublic() public view returns (bool) {
        return isPublicConfig;
    }

    function mint(address to, uint256 amount) external {
        _mint(to, amount);
    }
}
```

当你运行 `forge build` 时，你会收到以下错误消息：

- `Error (9456): Overriding function is missing "override" specifier.`
- `Error (4334): Trying to override non-virtual function. Did you forget to add "virtual"?`

从 Solidity 0.6 开始，你必须为可以被重写的函数添加 `virtual` 关键字，并为重写函数添加 `override` 关键字。因此，让我们将它们添加到这两个 `isPublic` 函数中：

```solidity
// 在 PrivateERC20.sol 中
function isPublic() public view virtual returns (bool) {

// 在 PrivateERC20Mock.sol 中
function isPublic() public view override returns (bool) {
```

现在在你的单元测试中，你可以改用 `PrivateERC20Mock`。当你想测试私有使用时间内的行为时，请使用 `setIsPublic(false)`，同样地，使用 `setIsPublic(true)` 来测试公开使用时间。该模拟对象还有一个 `mint` 函数，因此测试可以在没有任何额外设置的情况下创建余额。将其保存为 `test/PrivateERC20.t.sol` 并运行 `forge test`：

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Test} from "forge-std/Test.sol";
import {PrivateERC20} from "../src/PrivateERC20.sol";
import {PrivateERC20Mock} from "../src/mocks/PrivateERC20Mock.sol";

contract PrivateERC20Test is Test {
    PrivateERC20Mock token;
    address alice = makeAddr("alice");

    function setUp() public {
        token = new PrivateERC20Mock();
    }

    function test_PrivatePhaseRejectsUnknownRecipient() public {
        token.setIsPublic(false);

        vm.expectRevert("PrivateERC20: invalid recipient");
        token.mint(alice, 1 ether);
    }

    function test_PrivatePhaseAcceptsPrivateUser() public {
        token.setIsPublic(false);
        token.addUser(alice);

        token.mint(alice, 1 ether);
        assertEq(token.balanceOf(alice), 1 ether);
    }

    function test_PublicPhaseAcceptsAnyRecipient() public {
        token.setIsPublic(true);

        token.mint(alice, 1 ether);
        assertEq(token.balanceOf(alice), 1 ether);
    }

    function test_BecomesPublicAfterTime() public {
        PrivateERC20 realToken = new PrivateERC20(1 days);
        assertFalse(realToken.isPublic());

        vm.warp(block.timestamp + 1 days);
        assertTrue(realToken.isPublic());
    }
}
```

当然，在我们的例子中，我们也可以直接更改出块时间，就像最后一个测试使用 Foundry 的 [`vm.warp`](https://www.getfoundry.sh/reference/cheatcodes/warp) 作弊码（cheatcode）所做的那样（在 Hardhat 中，使用 [`time` 网络辅助工具](https://hardhat.org/docs/plugins/hardhat-network-helpers#increase)）。但是现在模拟的想法应该很清楚了，你可以想象在某些场景下，事情并不像简单地推进时间那么容易。

## 模拟多个合约 {#mocking-many-contracts}

如果你必须为每一个模拟对象创建另一个合约，事情可能会变得一团糟。如果这让你感到困扰，Foundry 的 [`vm.mockCall`](https://www.getfoundry.sh/reference/cheatcodes/mock-call) 和 [`vm.mockCallRevert`](https://www.getfoundry.sh/reference/cheatcodes/mock-call-revert) 作弊码允许你动态更改合约的返回值，即使对于完全没有代码的地址也是如此：

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Test} from "forge-std/Test.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract MockCallTest is Test {
    function test_MockedBalance() public {
        address someToken = makeAddr("someToken");
        address alice = makeAddr("alice");

        vm.mockCall(
            someToken,
            abi.encodeCall(IERC20.balanceOf, (alice)),
            abi.encode(100 ether)
        );

        assertEq(IERC20(someToken).balanceOf(alice), 100 ether);
    }
}
```

然而，它仅适用于模拟对另一个合约的调用。`PrivateERC20` 在内部调用 `isPublic()`，这永远不会经过外部调用，因此它不适用于我们的示例。

## 模拟可以更加强大 {#mocking-can-be-even-more-powerful}

模拟的威力不止于此。

- 添加函数：不仅重写特定函数很有用，仅仅添加额外的函数也很有用。对于代币来说，一个很好的例子就是拥有一个额外的 `mint` 函数，允许任何用户免费获取新代币，就像上面 `PrivateERC20Mock` 中的那样。
- 在测试网中的使用：当你在测试网上与你的 dapp 一起部署和测试合约时，考虑使用模拟版本。除非万不得已，否则避免重写函数。毕竟你想测试真实的逻辑。但是，例如添加一个重置函数可能会很有用，它只需将合约状态重置为初始状态，而无需重新部署。显然，你不会希望在主网合约中包含该函数。
