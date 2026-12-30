---
title: "Jak mockovat chytré kontrakty v Solidity pro testování"
description: "Proč byste si při testování měli dělat legraci ze svých kontraktů"
author: Markus Waas
lang: cs
tags:
  - solidity
  - chytré kontrakty
  - testování
  - mockování
skill: intermediate
breadcrumb: "Mockování kontraktů"
published: 2020-05-02
source: soliditydeveloper.com
sourceUrl: https://soliditydeveloper.com/mocking-contracts
---

[Mock objekty](https://wikipedia.org/wiki/Mock_object) jsou běžným návrhovým vzorem v objektově orientovaném programování. Slovo pochází ze starofrancouzského „mocquer“, což znamená „dělat si legraci“, a postupně se vyvinulo ve význam „napodobovat něco skutečného“, což je přesně to, co děláme v programování. Dělejte si ze svých chytrých kontraktů legraci jen tehdy, když opravdu chcete, ale mockujte je, kdykoli můžete. Usnadní vám to život.

## Unit testování kontraktů pomocí mocků {#unit-testing-contracts-with-mocks}

Mockování kontraktu v podstatě znamená vytvoření druhé verze tohoto kontraktu, která se chová velmi podobně jako ta původní, ale způsobem, který může vývojář snadno ovládat. Často skončíte u složitých kontraktů, kde chcete pouze [unit testovat malé části kontraktu](/developers/docs/smart-contracts/testing/). Problém je, co když testování této malé části vyžaduje velmi specifický stav kontraktu, do kterého je obtížné se dostat?

Pokaždé byste mohli psát složitou logiku nastavení testu, která uvede kontrakt do požadovaného stavu, nebo napíšete mock. Mockování kontraktu je snadné díky dědičnosti. Jednoduše vytvořte druhý mock kontrakt, který dědí z toho původního. Nyní můžete ve svém mocku přepsat funkce. Pojďme si to ukázat na příkladu.

Níže uvedené příklady používají [Foundry](https://www.getfoundry.sh/introduction/installation) a OpenZeppelin Contracts 5.x. Abyste mohli postupovat s námi, vytvořte projekt a nainstalujte OpenZeppelin:

```sh
forge init private-erc20
cd private-erc20
forge install OpenZeppelin/openzeppelin-contracts
```

Foundry automaticky převezme přemapování importu `@openzeppelin/contracts/` z nainstalované knihovny.

## Příklad: Soukromý ERC-20 {#example-private-erc20}

Použijeme ukázkový kontrakt ERC-20, který má počáteční soukromé období. Vlastník může spravovat soukromé uživatele a pouze ti budou moci na začátku přijímat tokeny. Jakmile uplyne určitý čas, budou moci tokeny používat všichni. Pokud vás to zajímá, přepisujeme funkci [`_update`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-_update-address-address-uint256-) z OpenZeppelin Contracts 5.x, kterou prochází každé ražení, spálení a převod.

Uložte to jako `src/PrivateERC20.sol`:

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

A teď to pojďme namockovat. Uložte to jako `src/mocks/PrivateERC20Mock.sol`:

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

Když spustíte `forge build`, zobrazí se následující chybové zprávy:

- `Error (9456): Overriding function is missing "override" specifier.`
- `Error (4334): Trying to override non-virtual function. Did you forget to add "virtual"?`

Od verze Solidity 0.6 musíte přidat klíčové slovo `virtual` pro funkce, které lze přepsat, a `override` pro přepisující funkci. Pojďme je tedy přidat do obou funkcí `isPublic`:

```solidity
// V PrivateERC20.sol
function isPublic() public view virtual returns (bool) {

// V PrivateERC20Mock.sol
function isPublic() public view override returns (bool) {
```

Nyní můžete ve svých unit testech místo toho použít `PrivateERC20Mock`. Když chcete testovat chování během doby soukromého používání, použijte `setIsPublic(false)` a podobně `setIsPublic(true)` pro testování doby veřejného používání. Mock má také funkci `mint`, takže testy mohou vytvářet zůstatky bez jakéhokoli dalšího nastavování. Uložte to jako `test/PrivateERC20.t.sol` a spusťte `forge test`:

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

Samozřejmě v našem příkladu bychom mohli místo toho jednoduše změnit čas bloku, jak to dělá poslední test pomocí cheatcodu [`vm.warp`](https://www.getfoundry.sh/reference/cheatcodes/warp) ve Foundry (v Hardhat použijte [síťové pomocníky `time`](https://hardhat.org/docs/plugins/hardhat-network-helpers#increase)). Ale myšlenka mockování by už měla být jasná a dokážete si představit scénáře, kde to není tak snadné jako pouhé posunutí času.

## Mockování mnoha kontraktů {#mocking-many-contracts}

Může to začít být nepřehledné, pokud musíte pro každý jednotlivý mock vytvářet další kontrakt. Pokud vám to vadí, cheatcody [`vm.mockCall`](https://www.getfoundry.sh/reference/cheatcodes/mock-call) a [`vm.mockCallRevert`](https://www.getfoundry.sh/reference/cheatcodes/mock-call-revert) ve Foundry vám umožní za běhu změnit to, co kontrakt vrací, a to i pro adresu, která vůbec žádný kód nemá:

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

Funguje to však pouze pro mockování volání jiného kontraktu. `PrivateERC20` volá `isPublic()` interně, což nikdy neprochází externím voláním, takže by to pro náš příklad nefungovalo.

## Mockování může být ještě mocnější {#mocking-can-be-even-more-powerful}

Možnosti mockování tím nekončí.

- Přidávání funkcí: Užitečné je nejen přepsání konkrétní funkce, ale také pouhé přidání dalších funkcí. Dobrým příkladem u tokenů je mít další funkci `mint`, která umožní jakémukoli uživateli získat nové tokeny zdarma, jako je ta v `PrivateERC20Mock` výše.
- Použití v testovacích sítích: Když nasazujete a testujete své kontrakty v testovacích sítích společně se svou dapp, zvažte použití namockované verze. Vyhněte se přepisování funkcí, pokud opravdu nemusíte. Koneckonců chcete testovat skutečnou logiku. Ale přidání například funkce reset může být užitečné, protože jednoduše resetuje stav kontraktu na začátek, aniž by bylo nutné nové nasazení. Je zřejmé, že byste to nechtěli mít v kontraktu na Mainnetu.
