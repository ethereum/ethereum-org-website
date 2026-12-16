---
title: "테스트를 위해 Solidity 스마트 컨트랙트를 모킹하는 방법"
description: "테스트할 때 컨트랙트를 모킹해야 하는 이유"
author: "마르쿠스 바스"
lang: ko
tags:
  - solidity
  - 스마트 컨트랙트
  - 테스트
  - 모킹
skill: intermediate
breadcrumb: "컨트랙트 모킹"
published: 2020-05-02
source: soliditydeveloper.com
sourceUrl: https://soliditydeveloper.com/mocking-contracts
---

[모의 객체(Mock objects)](https://wikipedia.org/wiki/Mock_object)는 객체 지향 프로그래밍에서 흔히 사용되는 디자인 패턴입니다. '놀리다(making fun of)'라는 의미의 고대 프랑스어 'mocquer'에서 유래하여 '진짜를 모방하다'라는 의미로 발전했으며, 이는 실제로 우리가 프로그래밍에서 하고 있는 일입니다. 원한다면 스마트 컨트랙트를 놀려도(make fun of) 좋지만, 가능하면 항상 모킹(mock)하세요. 그러면 개발이 훨씬 수월해집니다.

## 모의 객체(mock)를 사용한 컨트랙트 단위 테스트 {#unit-testing-contracts-with-mocks}

컨트랙트를 모킹한다는 것은 본질적으로 원본과 매우 유사하게 동작하지만 개발자가 쉽게 제어할 수 있는 두 번째 버전의 컨트랙트를 만드는 것을 의미합니다. 종종 [컨트랙트의 작은 부분만 단위 테스트](/developers/docs/smart-contracts/testing/)하고 싶은 복잡한 컨트랙트를 다루게 됩니다. 문제는 이 작은 부분을 테스트하기 위해 도달하기 어려운 매우 특정한 컨트랙트 상태가 필요한 경우 어떻게 해야 할까요?

매번 컨트랙트를 필요한 상태로 만드는 복잡한 테스트 설정 로직을 작성하거나, 모의 객체(mock)를 작성할 수 있습니다. 상속을 사용하면 컨트랙트를 쉽게 모킹할 수 있습니다. 원본 컨트랙트를 상속받는 두 번째 모의 컨트랙트를 만들기만 하면 됩니다. 이제 모의 객체에서 함수를 오버라이드할 수 있습니다. 예제를 통해 살펴보겠습니다.

아래 예제는 [Foundry](https://www.getfoundry.sh/introduction/installation)와 OpenZeppelin Contracts 5.x를 사용합니다. 따라 하려면 프로젝트를 생성하고 OpenZeppelin을 설치하세요.

```sh
forge init private-erc20
cd private-erc20
forge install OpenZeppelin/openzeppelin-contracts
```

Foundry는 설치된 라이브러리에서 `@openzeppelin/contracts/` 가져오기 리매핑을 자동으로 인식합니다.

## 예제: 프라이빗 ERC-20 {#example-private-erc20}

초기 프라이빗 시간이 있는 예제 ERC-20 컨트랙트를 사용합니다. 소유자는 프라이빗 사용자를 관리할 수 있으며, 처음에는 이들만 토큰을 받을 수 있습니다. 일정 시간이 지나면 누구나 토큰을 사용할 수 있게 됩니다. 참고로, 모든 발행, 소각, 전송이 거쳐가는 OpenZeppelin Contracts 5.x의 [`_update`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-_update-address-address-uint256-) 함수를 오버라이드하고 있습니다.

이것을 `src/PrivateERC20.sol`로 저장하세요.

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

이제 모킹해 보겠습니다. 이것을 `src/mocks/PrivateERC20Mock.sol`로 저장하세요.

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

`forge build`를 실행하면 다음과 같은 오류 메시지가 나타납니다.

- `Error (9456): Overriding function is missing "override" specifier.`
- `Error (4334): Trying to override non-virtual function. Did you forget to add "virtual"?`

Solidity 0.6부터는 오버라이드할 수 있는 함수에 `virtual` 키워드를 추가하고, 오버라이드하는 함수에는 `override` 키워드를 추가해야 합니다. 따라서 두 `isPublic` 함수에 이를 추가해 보겠습니다.

```solidity
// PrivateERC20.sol에서
function isPublic() public view virtual returns (bool) {

// PrivateERC20Mock.sol에서
function isPublic() public view override returns (bool) {
```

이제 단위 테스트에서 대신 `PrivateERC20Mock`를 사용할 수 있습니다. 프라이빗 사용 시간 동안의 동작을 테스트하려면 `setIsPublic(false)`을 사용하고, 퍼블릭 사용 시간을 테스트하려면 마찬가지로 `setIsPublic(true)`을 사용하세요. 모의 객체에는 `mint` 함수도 있으므로, 테스트에서 추가 설정 없이 잔액을 생성할 수 있습니다. 이것을 `test/PrivateERC20.t.sol`로 저장하고 `forge test`를 실행하세요.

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

물론 이 예제에서는 마지막 테스트가 Foundry의 [`vm.warp`](https://www.getfoundry.sh/reference/cheatcodes/warp) 치트코드(Hardhat에서는 [`time` 네트워크 헬퍼](https://hardhat.org/docs/plugins/hardhat-network-helpers#increase) 사용)로 수행하는 것처럼 블록 타임을 변경할 수도 있습니다. 하지만 이제 모킹의 개념이 명확해졌을 것이며, 단순히 시간을 앞당기는 것만큼 쉽지 않은 시나리오를 상상할 수 있을 것입니다.

## 여러 컨트랙트 모킹하기 {#mocking-many-contracts}

모든 모의 객체마다 다른 컨트랙트를 생성해야 한다면 코드가 지저분해질 수 있습니다. 이것이 번거롭다면, Foundry의 [`vm.mockCall`](https://www.getfoundry.sh/reference/cheatcodes/mock-call) 및 [`vm.mockCallRevert`](https://www.getfoundry.sh/reference/cheatcodes/mock-call-revert) 치트코드를 사용하여 코드가 전혀 없는 주소에 대해서도 컨트랙트가 반환하는 값을 즉석에서 변경할 수 있습니다.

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

하지만 이는 다른 컨트랙트에 대한 호출을 모킹할 때만 작동합니다. `PrivateERC20`는 내부적으로 `isPublic()`를 호출하며 외부 호출을 거치지 않으므로, 우리 예제에서는 작동하지 않습니다.

## 모킹의 더 강력한 활용 {#mocking-can-be-even-more-powerful}

모킹의 강력함은 여기서 끝나지 않습니다.

- 함수 추가: 특정 함수를 오버라이드하는 것뿐만 아니라 추가 함수를 더하는 것도 유용합니다. 토큰의 좋은 예는 위의 `PrivateERC20Mock`에 있는 것처럼 모든 사용자가 무료로 새 토큰을 얻을 수 있도록 추가적인 `mint` 함수를 갖는 것입니다.
- 테스트넷에서의 사용: dapp과 함께 테스트넷에 컨트랙트를 배포하고 테스트할 때 모킹된 버전을 사용하는 것을 고려해 보세요. 정말 필요한 경우가 아니라면 함수 오버라이드는 피하세요. 결국 실제 로직을 테스트해야 하기 때문입니다. 하지만 예를 들어 새로운 배포 없이 컨트랙트 상태를 처음으로 초기화하는 리셋 함수를 추가하는 것은 유용할 수 있습니다. 당연히 메인넷 컨트랙트에는 이러한 기능이 포함되기를 원하지 않을 것입니다.
