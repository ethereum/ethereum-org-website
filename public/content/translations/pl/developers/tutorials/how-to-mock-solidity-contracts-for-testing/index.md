---
title: "Jak mockować inteligentne kontrakty w Solidity do testowania"
description: "Dlaczego warto naśmiewać się ze swoich kontraktów podczas testowania"
author: Markus Waas
lang: pl
tags: ["Solidity", "inteligentne kontrakty", "testowanie", "mockowanie"]
skill: intermediate
breadcrumb: "Mockowanie kontraktów"
published: 2020-05-02
source: soliditydeveloper.com
sourceUrl: https://soliditydeveloper.com/mocking-contracts
---

[Obiekty mock (makiety)](https://wikipedia.org/wiki/Mock_object) to popularny wzorzec projektowy w programowaniu obiektowym. Pochodzące od starofrancuskiego słowa „mocquer”, oznaczającego „naśmiewać się”, ewoluowało do „imitowania czegoś prawdziwego”, co w rzeczywistości robimy w programowaniu. Naśmiewaj się ze swoich inteligentnych kontraktów tylko wtedy, gdy masz na to ochotę, ale mockuj je, kiedy tylko możesz. To ułatwia życie.

## Testowanie jednostkowe kontraktów za pomocą mocków {#unit-testing-contracts-with-mocks}

Mockowanie kontraktu w zasadzie oznacza stworzenie drugiej wersji tego kontraktu, która zachowuje się bardzo podobnie do oryginału, ale w sposób, który może być łatwo kontrolowany przez dewelopera. Często kończy się to na skomplikowanych kontraktach, w których chcesz tylko [przetestować jednostkowo małe części kontraktu](/developers/docs/smart-contracts/testing/). Problem polega na tym, co jeśli testowanie tej małej części wymaga bardzo specyficznego stanu kontraktu, w którym trudno się znaleźć?

Możesz za każdym razem pisać skomplikowaną logikę konfiguracji testów, która doprowadza kontrakt do wymaganego stanu, albo napisać mocka. Mockowanie kontraktu jest łatwe dzięki dziedziczeniu. Po prostu utwórz drugi kontrakt mocka, który dziedziczy po oryginalnym. Teraz możesz nadpisywać funkcje w swoim mocku. Zobaczmy to na przykładzie.

Poniższe przykłady używają [Foundry](https://www.getfoundry.sh/introduction/installation) i OpenZeppelin Contracts 5.x. Aby podążać za instrukcjami, utwórz projekt i zainstaluj OpenZeppelin:

```sh
forge init private-erc20
cd private-erc20
forge install OpenZeppelin/openzeppelin-contracts
```

Foundry automatycznie wychwytuje mapowanie importu `@openzeppelin/contracts/` z zainstalowanej biblioteki.

## Przykład: Prywatny ERC-20 {#example-private-erc20}

Używamy przykładowego kontraktu ERC-20, który ma początkowy czas prywatny. Właściciel może zarządzać prywatnymi użytkownikami i tylko oni będą mogli otrzymywać tokeny na początku. Po upływie określonego czasu wszyscy będą mogli korzystać z tokenów. Jeśli jesteś ciekaw, nadpisujemy funkcję [`_update`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-_update-address-address-uint256-) z OpenZeppelin Contracts 5.x, przez którą przechodzi każde wybijanie, spalanie i transfer.

Zapisz to jako `src/PrivateERC20.sol`:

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

A teraz zróbmy z tego mocka. Zapisz to jako `src/mocks/PrivateERC20Mock.sol`:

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

Kiedy uruchomisz `forge build`, otrzymasz następujące komunikaty o błędach:

- `Error (9456): Overriding function is missing "override" specifier.`
- `Error (4334): Trying to override non-virtual function. Did you forget to add "virtual"?`

Od wersji Solidity 0.6 musisz dodać słowo kluczowe `virtual` dla funkcji, które mogą zostać nadpisane, oraz `override` dla funkcji nadpisującej. Dodajmy je więc do obu funkcji `isPublic`:

```solidity
// W PrivateERC20.sol
function isPublic() public view virtual returns (bool) {

// W PrivateERC20Mock.sol
function isPublic() public view override returns (bool) {
```

Teraz w swoich testach jednostkowych możesz zamiast tego użyć `PrivateERC20Mock`. Kiedy chcesz przetestować zachowanie w czasie prywatnego użytkowania, użyj `setIsPublic(false)`, a podobnie `setIsPublic(true)` do testowania czasu publicznego użytkowania. Mock ma również funkcję `mint`, więc testy mogą tworzyć salda bez żadnej dodatkowej konfiguracji. Zapisz to jako `test/PrivateERC20.t.sol` i uruchom `forge test`:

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

Oczywiście w naszym przykładzie moglibyśmy po prostu zmienić czas bloku, tak jak robi to ostatni test za pomocą cheatcode'u [`vm.warp`](https://www.getfoundry.sh/reference/cheatcodes/warp) w Foundry (w Hardhat użyj [pomocników sieci `time`](https://hardhat.org/docs/plugins/hardhat-network-helpers#increase)). Ale idea mockowania powinna być teraz jasna i możesz wyobrazić sobie scenariusze, w których nie jest to tak proste, jak zwykłe przesunięcie czasu.

## Mockowanie wielu kontraktów {#mocking-many-contracts}

Może to stać się uciążliwe, jeśli musisz tworzyć kolejny kontrakt dla każdego pojedynczego mocka. Jeśli ci to przeszkadza, cheatcode'y [`vm.mockCall`](https://www.getfoundry.sh/reference/cheatcodes/mock-call) i [`vm.mockCallRevert`](https://www.getfoundry.sh/reference/cheatcodes/mock-call-revert) w Foundry pozwalają na zmianę tego, co kontrakt zwraca w locie, nawet dla adresu, który w ogóle nie ma kodu:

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

Działa to jednak tylko w przypadku mockowania wywołań do innego kontraktu. `PrivateERC20` wywołuje `isPublic()` wewnętrznie, co nigdy nie przechodzi przez wywołanie zewnętrzne, więc nie zadziałałoby to w naszym przykładzie.

## Mockowanie może być jeszcze potężniejsze {#mocking-can-be-even-more-powerful}

Możliwości mockowania na tym się nie kończą.

- Dodawanie funkcji: Przydatne jest nie tylko nadpisywanie konkretnej funkcji, ale także po prostu dodawanie dodatkowych funkcji. Dobrym przykładem dla tokenów jest posiadanie dodatkowej funkcji `mint`, która pozwala każdemu użytkownikowi na darmowe zdobycie nowych tokenów, tak jak ta w `PrivateERC20Mock` powyżej.
- Użycie w sieciach testowych: Kiedy wdrażasz i testujesz swoje kontrakty w sieciach testowych razem ze swoim dappem, rozważ użycie zmockowanej wersji. Unikaj nadpisywania funkcji, chyba że naprawdę musisz. W końcu chcesz przetestować prawdziwą logikę. Ale dodanie na przykład funkcji resetowania może być przydatne, ponieważ po prostu resetuje stan kontraktu do początku, bez konieczności nowego wdrożenia. Oczywiście nie chciałbyś mieć tego w kontrakcie w Sieci głównej.
