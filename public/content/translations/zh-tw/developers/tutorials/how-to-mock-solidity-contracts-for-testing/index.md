---
title: "如何在測試中模擬 Solidity 智能合約"
description: "為什麼你應該在測試時「取笑」你的合約"
author: "馬庫斯·瓦斯"
lang: zh-tw
tags: ["Solidity", "智能合約", "測試", "模擬"]
skill: intermediate
breadcrumb: "模擬合約"
published: 2020-05-02
source: soliditydeveloper.com
sourceUrl: https://soliditydeveloper.com/mocking-contracts
---

[模擬物件 (Mock objects)](https://wikipedia.org/wiki/Mock_object) 是物件導向程式設計中常見的設計模式。這個詞源自古法語單字「mocquer」，意思是「取笑」，後來演變成「模仿真實事物」，這正是我們在程式設計中所做的事情。除非你真的想，否則請不要隨便取笑你的智能合約，但只要情況允許，請盡量模擬 (mock) 它們。這會讓你的生活更輕鬆。

## 使用模擬物件對合約進行單元測試 {#unit-testing-contracts-with-mocks}

模擬合約本質上意味著建立該合約的第二個版本，其行為與原始版本非常相似，但開發人員可以輕鬆控制它。你經常會遇到複雜的合約，而你只想[對合約的一小部分進行單元測試](/developers/docs/smart-contracts/testing/)。問題是，如果測試這一小部分需要一個非常特定且難以達到的合約狀態，該怎麼辦？

你可以每次都編寫複雜的測試設定邏輯，使合約進入所需的狀態，或者你可以編寫一個模擬物件。透過繼承來模擬合約非常簡單。只需建立第二個繼承自原始合約的模擬合約。現在你可以覆寫模擬物件中的函式。讓我們透過一個範例來看看。

以下範例使用 [Foundry](https://www.getfoundry.sh/introduction/installation) 和 OpenZeppelin Contracts 5.x。若要跟著做，請建立一個專案並安裝 OpenZeppelin：

```sh
forge init private-erc20
cd private-erc20
forge install OpenZeppelin/openzeppelin-contracts
```

Foundry 會自動從已安裝的函式庫中取得 ``@openzeppelin/contracts/`` 匯入重新對應。

## 範例：私有 ERC-20 {#example-private-erc20}

我們使用一個具有初始私有時間的 ERC-20 合約範例。擁有者可以管理私有使用者，一開始只有這些使用者才被允許接收代幣。一旦經過特定時間，每個人都將被允許使用代幣。如果你很好奇，我們覆寫了 OpenZeppelin Contracts 5.x 的 [``_update``](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-_update-address-address-uint256-) 函式，每次鑄造、銷毀和轉帳都會經過該函式。

將此儲存為 ``src/PrivateERC20.sol``：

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

現在讓我們來模擬它。將此儲存為 ``src/mocks/PrivateERC20Mock.sol``：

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

當你執行 ``forge build`` 時，你將會收到以下錯誤訊息：

- ``Error (9456): Overriding function is missing "override" specifier.``
- ``Error (4334): Trying to override non-virtual function. Did you forget to add "virtual"?``

從 Solidity 0.6 開始，你必須為可以被覆寫的函式加上 ``virtual`` 關鍵字，並為覆寫的函式加上 ``override``。因此，讓我們將這些關鍵字加到這兩個 ``isPublic`` 函式中：

```solidity
// 在 PrivateERC20.sol 中
function isPublic() public view virtual returns (bool) {

// 在 PrivateERC20Mock.sol 中
function isPublic() public view override returns (bool) {
```

現在在你的單元測試中，你可以改用 ``PrivateERC20Mock``。當你想要測試私有使用時間內的行為時，請使用 ``setIsPublic(false)``，同樣地，使用 ``setIsPublic(true)`` 來測試公開使用時間。該模擬物件還有一個 ``mint`` 函式，因此測試可以在沒有任何額外設定的情況下建立餘額。將此儲存為 ``test/PrivateERC20.t.sol`` 並執行 ``forge test``：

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

當然，在我們的範例中，我們也可以直接更改區塊時間，就像最後一個測試使用 Foundry 的 [``vm.warp``](https://www.getfoundry.sh/reference/cheatcodes/warp) 作弊碼一樣（在 Hardhat 中，使用 [``time`` 網路輔助工具](https://hardhat.org/docs/plugins/hardhat-network-helpers#increase)）。但現在模擬的概念應該很清楚了，你可以想像在某些情況下，事情並不像單純推進時間那麼簡單。

## 模擬多個合約 {#mocking-many-contracts}

如果你必須為每個模擬物件建立另一個合約，情況可能會變得混亂。如果這讓你感到困擾，Foundry 的 [``vm.mockCall``](https://www.getfoundry.sh/reference/cheatcodes/mock-call) 和 [``vm.mockCallRevert``](https://www.getfoundry.sh/reference/cheatcodes/mock-call-revert) 作弊碼可讓你即時更改合約的回傳值，即使是對於完全沒有程式碼的地址也是如此：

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

然而，這僅適用於模擬對另一個合約的呼叫。``PrivateERC20`` 在內部呼叫 ``isPublic()``，這永遠不會經過外部呼叫，因此它不適用於我們的範例。

## 模擬可以更強大 {#mocking-can-be-even-more-powerful}

模擬的強大之處不僅於此。

- 新增函式：不僅覆寫特定函式很有用，單純新增額外的函式也很有幫助。對於代幣來說，一個很好的例子是增加一個額外的 ``mint`` 函式，允許任何使用者免費獲得新代幣，就像上面 ``PrivateERC20Mock`` 中的那樣。
- 在測試網中的使用：當你在測試網上將合約與你的 dapp 一起部署和測試時，請考慮使用模擬版本。除非真的必要，否則請避免覆寫函式。畢竟你想要測試的是真實的邏輯。但是，例如新增一個重設函式可能會很有用，它只需將合約狀態重設為初始狀態，而不需要重新部署。顯然，你不會希望在主網合約中出現這種情況。
