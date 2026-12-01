---
title: "テスト用にSolidityスマートコントラクトをモックする方法"
description: "テスト時にコントラクトをモック（からかう）すべき理由"
author: "マーカス・ワース"
lang: ja
tags: ["Solidity", "スマートコントラクト", "テスト", "モック"]
skill: intermediate
breadcrumb: "コントラクトのモック"
published: 2020-05-02
source: soliditydeveloper.com
sourceUrl: https://soliditydeveloper.com/mocking-contracts
---

[モックオブジェクト](https://wikipedia.org/wiki/Mock_object)は、オブジェクト指向プログラミングにおける一般的なデザインパターンです。「からかう」という意味の古いフランス語「mocquer」に由来し、「本物を模倣する」という意味に進化しました。これはまさに私たちがプログラミングで行っていることです。スマートコントラクトをからかうのは気が向いたときだけにしてほしいですが、可能な限りモックを作成してください。そうすることで、開発が楽になります。

## モックを使用したコントラクトのユニットテスト {#unit-testing-contracts-with-mocks}

コントラクトをモックするとは、基本的には元のコントラクトと非常によく似た動作をするものの、開発者が簡単に制御できる2つ目のバージョンのコントラクトを作成することを意味します。コントラクトの[小さな部分だけをユニットテスト](/developers/docs/smart-contracts/testing/)したい複雑なコントラクトに行き着くことがよくあります。問題は、この小さな部分をテストするために、到達するのが難しい非常に特殊なコントラクトの状態が必要な場合はどうなるかということです。

コントラクトを必要な状態にする複雑なテストセットアップロジックを毎回記述するか、モックを記述するかのどちらかになります。継承を使用すれば、コントラクトのモックは簡単です。元のコントラクトを継承する2つ目のモックコントラクトを作成するだけです。これで、モックの関数をオーバーライドできるようになります。例を見てみましょう。

以下の例では、[Foundry](https://www.getfoundry.sh/introduction/installation)とOpenZeppelin Contracts 5.xを使用しています。一緒に進めるには、プロジェクトを作成し、OpenZeppelinをインストールします。

```sh
forge init private-erc20
cd private-erc20
forge install OpenZeppelin/openzeppelin-contracts
```

Foundryは、インストールされたライブラリから`@openzeppelin/contracts/`のインポートリマッピングを自動的に取得します。

## 例: プライベートERC-20 {#example-private-erc20}

初期のプライベートな時間が設定されたERC-20コントラクトの例を使用します。オーナーはプライベートユーザーを管理でき、最初はそれらのユーザーのみがトークンを受け取ることができます。一定の時間が経過すると、誰でもトークンを使用できるようになります。興味がある方のために説明すると、ここではOpenZeppelin Contracts 5.xの[`_update`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-_update-address-address-uint256-)関数をオーバーライドしています。すべてのミント、バーン、送金はこの関数を経由します。

これを`src/PrivateERC20.sol`として保存します。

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

次に、これをモックします。これを`src/mocks/PrivateERC20Mock.sol`として保存します。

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

`forge build`を実行すると、以下のエラーメッセージが表示されます。

- `Error (9456): Overriding function is missing "override" specifier.`
- `Error (4334): Trying to override non-virtual function. Did you forget to add "virtual"?`

Solidity 0.6以降、オーバーライド可能な関数には`virtual`キーワードを、オーバーライドする関数には`override`キーワードを追加する必要があります。したがって、両方の`isPublic`関数にこれらを追加しましょう。

```solidity
// PrivateERC20.sol内
function isPublic() public view virtual returns (bool) {

// PrivateERC20Mock.sol内
function isPublic() public view override returns (bool) {
```

これで、ユニットテストで代わりに`PrivateERC20Mock`を使用できるようになります。プライベートな使用期間中の動作をテストしたい場合は`setIsPublic(false)`を使用し、同様にパブリックな使用期間をテストする場合は`setIsPublic(true)`を使用します。モックには`mint`関数もあるため、テストでは追加のセットアップなしで残高を作成できます。これを`test/PrivateERC20.t.sol`として保存し、`forge test`を実行します。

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

もちろん、この例では、最後のテストでFoundryの[`vm.warp`](https://www.getfoundry.sh/reference/cheatcodes/warp)チートコードを使用して行っているように、代わりにブロックタイムを変更するだけでもかまいません（Hardhatでは、[`time`ネットワークヘルパー](https://hardhat.org/docs/plugins/hardhat-network-helpers#increase)を使用します）。しかし、これでモックの概念は明確になったはずです。単に時間を進めるだけでは済まないようなシナリオも想像できるでしょう。

## 複数のコントラクトのモック {#mocking-many-contracts}

すべてのモックに対して別のコントラクトを作成しなければならない場合、コードが煩雑になる可能性があります。これが気になる場合は、Foundryの[`vm.mockCall`](https://www.getfoundry.sh/reference/cheatcodes/mock-call)および[`vm.mockCallRevert`](https://www.getfoundry.sh/reference/cheatcodes/mock-call-revert)チートコードを使用すると、コードがまったくないアドレスであっても、コントラクトが返す値をその場で変更できます。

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

ただし、これは別のコントラクトへの呼び出しをモックする場合にのみ機能します。`PrivateERC20`は内部的に`isPublic()`を呼び出しますが、これは外部呼び出しを経由しないため、今回の例では機能しません。

## モックのさらなる可能性 {#mocking-can-be-even-more-powerful}

モックの力はそれだけにとどまりません。

- 関数の追加: 特定の関数をオーバーライドするだけでなく、単に追加の関数を加えることも有用です。トークンの良い例としては、上記の`PrivateERC20Mock`のように、任意のユーザーが無料で新しいトークンを取得できるようにする追加の`mint`関数を用意することです。
- テストネットでの使用: dappと一緒にテストネットにコントラクトをデプロイしてテストする場合は、モックバージョンの使用を検討してください。本当に必要な場合を除き、関数のオーバーライドは避けてください。結局のところ、実際のロジックをテストしたいはずです。しかし、たとえば、新しいデプロイを必要とせずにコントラクトの状態を初期状態にリセットするだけのリセット関数を追加することは有用です。当然ながら、メインネットのコントラクトにはそのような関数を含めたくないでしょう。
