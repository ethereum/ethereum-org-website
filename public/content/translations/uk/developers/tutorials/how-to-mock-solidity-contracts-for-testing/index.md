---
title: "Як створювати моки смарт-контрактів Solidity для тестування"
description: "Чому варто створювати моки ваших контрактів під час тестування"
author: "Маркус Ваас"
lang: uk
tags: ["Solidity", "смарт-контракти", "тестування", "моки"]
skill: intermediate
breadcrumb: "Створення моків контрактів"
published: 2020-05-02
source: soliditydeveloper.com
sourceUrl: https://soliditydeveloper.com/mocking-contracts
---

[Мок-об'єкти (Mock objects)](https://wikipedia.org/wiki/Mock_object) — це поширений шаблон проєктування в об'єктно-орієнтованому програмуванні. Походячи від старофранцузького слова «mocquer», що означає «насміхатися», воно еволюціонувало до «імітації чогось справжнього», що ми, власне, і робимо в програмуванні. Будь ласка, насміхайтеся зі своїх смарт-контрактів лише за власним бажанням, але створюйте їхні моки (імітації) за будь-якої нагоди. Це полегшить вам життя.

## Модульне тестування контрактів за допомогою моків {#unit-testing-contracts-with-mocks}

Створення моку контракту по суті означає створення другої версії цього контракту, яка поводиться дуже подібно до оригіналу, але в спосіб, який розробник може легко контролювати. Часто виникають складні контракти, де ви хочете лише [провести модульне тестування невеликих частин контракту](/developers/docs/smart-contracts/testing/). Проблема полягає в тому, що робити, якщо тестування цієї невеликої частини вимагає дуже специфічного стану контракту, якого важко досягти?

Ви можете щоразу писати складну логіку налаштування тесту, яка приводить контракт у потрібний стан, або ж написати мок. Створити мок контракту легко за допомогою успадкування. Просто створіть другий мок-контракт, який успадковується від оригінального. Тепер ви можете перевизначити функції у вашому моку. Розгляньмо це на прикладі.

У наведених нижче прикладах використовуються [Foundry](https://www.getfoundry.sh/introduction/installation) та OpenZeppelin Contracts 5.x. Щоб повторити ці кроки, створіть проєкт і встановіть OpenZeppelin:

```sh
forge init private-erc20
cd private-erc20
forge install OpenZeppelin/openzeppelin-contracts
```

Foundry автоматично підхоплює перепризначення імпорту `@openzeppelin/contracts/` зі встановленої бібліотеки.

## Приклад: приватний ERC-20 {#example-private-erc20}

Ми використовуємо приклад контракту ERC-20, який має початковий приватний час. Власник може керувати приватними користувачами, і лише їм буде дозволено отримувати токени на початку. Після того, як мине певний час, усім буде дозволено використовувати токени. Якщо вам цікаво, ми перевизначаємо функцію [`_update`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-_update-address-address-uint256-) з OpenZeppelin Contracts 5.x, через яку проходить кожне карбування, спалювання та переказ.

Збережіть це як `src/PrivateERC20.sol`:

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

А тепер створімо його мок. Збережіть це як `src/mocks/PrivateERC20Mock.sol`:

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

Коли ви запустите `forge build`, ви отримаєте такі повідомлення про помилки:

- `Error (9456): Overriding function is missing "override" specifier.`
- `Error (4334): Trying to override non-virtual function. Did you forget to add "virtual"?`

Починаючи з Solidity 0.6, ви повинні додавати ключове слово `virtual` для функцій, які можна перевизначити, і `override` для функції, яка перевизначає. Тож додамо їх до обох функцій `isPublic`:

```solidity
// У PrivateERC20.sol
function isPublic() public view virtual returns (bool) {

// У PrivateERC20Mock.sol
function isPublic() public view override returns (bool) {
```

Тепер у ваших модульних тестах ви можете використовувати `PrivateERC20Mock` замість нього. Коли ви хочете протестувати поведінку під час приватного використання, використовуйте `setIsPublic(false)`, і так само `setIsPublic(true)` для тестування часу публічного використання. Мок також має функцію `mint`, тому тести можуть створювати баланси без будь-якого додаткового налаштування. Збережіть це як `test/PrivateERC20.t.sol` і запустіть `forge test`:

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

Звісно, у нашому прикладі ми могли б просто змінити час блоку, як це робить останній тест за допомогою чит-коду [`vm.warp`](https://www.getfoundry.sh/reference/cheatcodes/warp) у Foundry (у Hardhat використовуйте [допоміжні функції мережі `time`](https://hardhat.org/docs/plugins/hardhat-network-helpers#increase)). Але ідея створення моків тепер має бути зрозумілою, і ви можете уявити сценарії, де це не так просто, як звичайне перемотування часу.

## Створення моків для багатьох контрактів {#mocking-many-contracts}

Може виникнути плутанина, якщо вам доведеться створювати окремий контракт для кожного моку. Якщо це вас турбує, чит-коди [`vm.mockCall`](https://www.getfoundry.sh/reference/cheatcodes/mock-call) та [`vm.mockCallRevert`](https://www.getfoundry.sh/reference/cheatcodes/mock-call-revert) у Foundry дозволяють вам змінювати те, що повертає контракт на льоту, навіть для адреси, яка взагалі не має коду:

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

Однак це працює лише для створення моків викликів до іншого контракту. `PrivateERC20` викликає `isPublic()` внутрішньо, що ніколи не проходить через зовнішній виклик, тому це не спрацювало б для нашого прикладу.

## Моки можуть бути ще потужнішими {#mocking-can-be-even-more-powerful}

Можливості моків на цьому не закінчуються.

- Додавання функцій: корисним є не лише перевизначення певної функції, але й просто додавання додаткових функцій. Хорошим прикладом для токенів є наявність додаткової функції `mint`, яка дозволяє будь-якому користувачеві безкоштовно отримувати нові токени, як у `PrivateERC20Mock` вище.
- Використання в тестових мережах: коли ви розгортаєте та тестуєте свої контракти в тестових мережах разом із вашим dapp, розгляньте можливість використання мок-версії. Уникайте перевизначення функцій, якщо це не є абсолютно необхідним. Зрештою, ви хочете протестувати реальну логіку. Але додавання, наприклад, функції скидання може бути корисним, оскільки вона просто скидає стан контракту до початкового, і нове розгортання не потрібне. Очевидно, ви б не хотіли мати таке в контракті в Головній мережі.
