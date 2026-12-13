---
title: "Как создавать моки смарт-контрактов Solidity для тестирования"
description: "Почему стоит «насмехаться» над своими контрактами при тестировании"
author: "Маркус Ваас"
lang: ru
tags: ["Solidity", "смарт-контракты", "тестирование", "мокирование"]
skill: intermediate
breadcrumb: "Мокирование контрактов"
published: 2020-05-02
source: soliditydeveloper.com
sourceUrl: https://soliditydeveloper.com/mocking-contracts
---

[Мок-объекты](https://wikipedia.org/wiki/Mock_object) — это распространенный шаблон проектирования в объектно-ориентированном программировании. Происходя от старофранцузского слова «mocquer», означающего «насмехаться», этот термин эволюционировал до «имитации чего-то реального», что мы, собственно, и делаем в программировании. Пожалуйста, насмехайтесь над своими смарт-контрактами только если вам этого хочется, но создавайте их моки при любой возможности. Это упростит вам жизнь.

## Модульное тестирование контрактов с помощью моков {#unit-testing-contracts-with-mocks}

Мокирование контракта по сути означает создание второй версии этого контракта, которая ведет себя очень похоже на оригинал, но таким образом, чтобы разработчик мог легко ею управлять. Часто вы сталкиваетесь со сложными контрактами, где вам нужно лишь [провести модульное тестирование небольших частей контракта](/developers/docs/smart-contracts/testing/). Проблема в том, что если для тестирования этой небольшой части требуется очень специфическое состояние контракта, которого трудно достичь?

Вы можете каждый раз писать сложную логику настройки тестов, которая приводит контракт в нужное состояние, или же написать мок. Мокировать контракт легко с помощью наследования. Просто создайте второй мок-контракт, который наследуется от оригинального. Теперь вы можете переопределять функции в вашем моке. Давайте рассмотрим это на примере.

В примерах ниже используются [Foundry](https://www.getfoundry.sh/introduction/installation) и OpenZeppelin Contracts 5.x. Чтобы повторить эти шаги, создайте проект и установите OpenZeppelin:

```sh
forge init private-erc20
cd private-erc20
forge install OpenZeppelin/openzeppelin-contracts
```

Foundry автоматически подхватывает переназначение импорта `@openzeppelin/contracts/` из установленной библиотеки.

## Пример: приватный ERC20 {#example-private-erc20}

Мы используем пример контракта ERC-20, у которого есть начальный приватный период. Владелец может управлять приватными пользователями, и только им будет разрешено получать токены в начале. По прошествии определенного времени всем будет разрешено использовать токены. Если вам интересно, мы переопределяем функцию [`_update`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-_update-address-address-uint256-) из OpenZeppelin Contracts 5.x, через которую проходит каждый перевод, а также каждый вызов, чтобы чеканить или сжигать токены.

Сохраните это как `src/PrivateERC20.sol`:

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

А теперь давайте создадим для него мок. Сохраните это как `src/mocks/PrivateERC20Mock.sol`:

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

При запуске `forge build` вы получите следующие сообщения об ошибках:

- `Error (9456): Overriding function is missing "override" specifier.`
- `Error (4334): Trying to override non-virtual function. Did you forget to add "virtual"?`

Начиная с Solidity 0.6, вам нужно добавлять ключевое слово `virtual` для функций, которые могут быть переопределены, и `override` для переопределяющей функции. Поэтому давайте добавим их к обеим функциям `isPublic`:

```solidity
// В PrivateERC20.sol
function isPublic() public view virtual returns (bool) {

// В PrivateERC20Mock.sol
function isPublic() public view override returns (bool) {
```

Теперь в ваших модульных тестах вы можете использовать `PrivateERC20Mock`. Когда вы хотите протестировать поведение во время приватного периода использования, используйте `setIsPublic(false)`, и аналогично `setIsPublic(true)` для тестирования публичного периода использования. В моке также есть функция `mint`, поэтому тесты могут создавать балансы без какой-либо дополнительной настройки. Сохраните это как `test/PrivateERC20.t.sol` и запустите `forge test`:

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

Конечно, в нашем примере мы могли бы просто изменить время блока, как это делает последний тест с помощью чит-кода [`vm.warp`](https://www.getfoundry.sh/reference/cheatcodes/warp) в Foundry (в Hardhat используйте [сетевые помощники `time`](https://hardhat.org/docs/plugins/hardhat-network-helpers#increase)). Но идея мокирования теперь должна быть ясна, и вы можете представить сценарии, где все не так просто, как обычный перевод времени вперед.

## Мокирование множества контрактов {#mocking-many-contracts}

Все может запутаться, если вам придется создавать отдельный контракт для каждого мока. Если вас это беспокоит, чит-коды [`vm.mockCall`](https://www.getfoundry.sh/reference/cheatcodes/mock-call) и [`vm.mockCallRevert`](https://www.getfoundry.sh/reference/cheatcodes/mock-call-revert) в Foundry позволяют вам на лету изменять то, что возвращает контракт, даже для адреса, у которого вообще нет кода:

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

Однако это работает только для мокирования вызовов к другому контракту. `PrivateERC20` вызывает `isPublic()` внутренне, что никогда не проходит через внешний вызов, поэтому для нашего примера это не сработает.

## Мокирование может быть еще более мощным {#mocking-can-be-even-more-powerful}

Возможности мокирования на этом не заканчиваются.

- Добавление функций: полезно не только переопределение конкретной функции, но и просто добавление дополнительных функций. Хорошим примером для токенов является наличие дополнительной функции `mint`, позволяющей любому пользователю бесплатно получать новые токены, как в `PrivateERC20Mock` выше.
- Использование в тестовых сетях: когда вы развертываете и тестируете свои контракты в тестовых сетях вместе с вашим dapp, рассмотрите возможность использования мок-версии. Избегайте переопределения функций, если в этом нет крайней необходимости. В конце концов, вы хотите протестировать реальную логику. Но добавление, например, функции сброса может быть полезным, так как она просто сбрасывает состояние контракта к начальному, и новое развертывание не требуется. Очевидно, вы бы не хотели иметь такую функцию в контракте для Мейннета.
