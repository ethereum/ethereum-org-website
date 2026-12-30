---
title: "Wie man Solidity-Smart-Contracts für Tests mockt"
description: "Warum Sie sich beim Testen über Ihre Verträge lustig machen sollten"
author: Markus Waas
lang: de
tags: ["Solidity", "Smart Contracts", "Testen", "Mocking"]
skill: intermediate
breadcrumb: "Verträge mocken"
published: 2020-05-02
source: soliditydeveloper.com
sourceUrl: https://soliditydeveloper.com/mocking-contracts
---

[Mock-Objekte](https://wikipedia.org/wiki/Mock_object) sind ein gängiges Entwurfsmuster in der objektorientierten Programmierung. Abgeleitet vom altfranzösischen Wort „mocquer“ mit der Bedeutung „sich über etwas lustig machen“, entwickelte es sich zu „etwas Reales imitieren“, was genau das ist, was wir in der Programmierung tun. Bitte machen Sie sich nur über Ihre Verträge lustig, wenn Sie möchten, aber mocken Sie sie, wann immer Sie können. Es macht Ihr Leben einfacher.

## Unit-Tests von Verträgen mit Mocks {#unit-testing-contracts-with-mocks}

Einen Vertrag zu mocken bedeutet im Wesentlichen, eine zweite Version dieses Vertrags zu erstellen, die sich sehr ähnlich wie das Original verhält, aber auf eine Weise, die vom Entwickler leicht kontrolliert werden kann. Oft hat man komplexe Verträge, bei denen man nur [kleine Teile des Vertrags mit Unit-Tests testen](/developers/docs/smart-contracts/testing/) möchte. Das Problem ist: Was ist, wenn das Testen dieses kleinen Teils einen sehr spezifischen Vertragszustand erfordert, der schwer zu erreichen ist?

Sie könnten jedes Mal eine komplexe Test-Setup-Logik schreiben, die den Vertrag in den erforderlichen Zustand bringt, oder Sie schreiben einen Mock. Das Mocken eines Vertrags ist mit Vererbung einfach. Erstellen Sie einfach einen zweiten Mock-Vertrag, der vom ursprünglichen erbt. Jetzt können Sie Funktionen für Ihren Mock überschreiben. Sehen wir uns das an einem Beispiel an.

Die folgenden Beispiele verwenden [Foundry](https://www.getfoundry.sh/introduction/installation) und OpenZeppelin Contracts 5.x. Um mitzumachen, erstellen Sie ein Projekt und installieren Sie OpenZeppelin:

```sh
forge init private-erc20
cd private-erc20
forge install OpenZeppelin/openzeppelin-contracts
```

Foundry übernimmt das Import-Remapping `@openzeppelin/contracts/` automatisch aus der installierten Bibliothek.

## Beispiel: Privater ERC-20 {#example-private-erc20}

Wir verwenden einen beispielhaften ERC-20-Vertrag, der eine anfängliche private Zeit hat. Der Eigentümer kann private Benutzer verwalten und nur diese dürfen zu Beginn Token erhalten. Sobald eine bestimmte Zeit vergangen ist, darf jeder die Token verwenden. Falls Sie neugierig sind: Wir überschreiben die Funktion [`_update`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-_update-address-address-uint256-) von OpenZeppelin Contracts 5.x, die jede Prägung, jedes Verbrennen und jeder Transfer durchläuft.

Speichern Sie dies als `src/PrivateERC20.sol`:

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

Und nun lassen Sie uns ihn mocken. Speichern Sie dies als `src/mocks/PrivateERC20Mock.sol`:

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

Wenn Sie `forge build` ausführen, erhalten Sie die folgenden Fehlermeldungen:

- `Error (9456): Overriding function is missing "override" specifier.`
- `Error (4334): Trying to override non-virtual function. Did you forget to add "virtual"?`

Seit Solidity 0.6 müssen Sie das Schlüsselwort `virtual` für Funktionen hinzufügen, die überschrieben werden können, und `override` für die überschreibende Funktion. Fügen wir diese also zu beiden `isPublic`-Funktionen hinzu:

```solidity
// In PrivateERC20.sol
function isPublic() public view virtual returns (bool) {

// In PrivateERC20Mock.sol
function isPublic() public view override returns (bool) {
```

Jetzt können Sie in Ihren Unit-Tests stattdessen `PrivateERC20Mock` verwenden. Wenn Sie das Verhalten während der privaten Nutzungszeit testen möchten, verwenden Sie `setIsPublic(false)` und ebenso `setIsPublic(true)` zum Testen der öffentlichen Nutzungszeit. Der Mock hat auch eine `mint`-Funktion, sodass Tests ohne zusätzliches Setup Guthaben erstellen können. Speichern Sie dies als `test/PrivateERC20.t.sol` und führen Sie `forge test` aus:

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

Natürlich könnten wir in unserem Beispiel stattdessen einfach die Blockzeit ändern, wie es der letzte Test mit dem Cheatcode [`vm.warp`](https://www.getfoundry.sh/reference/cheatcodes/warp) von Foundry tut (in Hardhat verwenden Sie die [`time` Netzwerk-Helfer](https://hardhat.org/docs/plugins/hardhat-network-helpers#increase)). Aber die Idee des Mockings sollte jetzt klar sein und Sie können sich Szenarien vorstellen, in denen es nicht so einfach ist, wie nur die Zeit vorzudrehen.

## Viele Verträge mocken {#mocking-many-contracts}

Es kann unübersichtlich werden, wenn Sie für jeden einzelnen Mock einen weiteren Vertrag erstellen müssen. Wenn Sie das stört, können Sie mit den Cheatcodes [`vm.mockCall`](https://www.getfoundry.sh/reference/cheatcodes/mock-call) und [`vm.mockCallRevert`](https://www.getfoundry.sh/reference/cheatcodes/mock-call-revert) von Foundry spontan ändern, was ein Vertrag zurückgibt, selbst für eine Adresse, die überhaupt keinen Code hat:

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

Dies funktioniert jedoch nur für das Mocken von Aufrufen an einen anderen Vertrag. `PrivateERC20` ruft `isPublic()` intern auf, was niemals über einen externen Aufruf läuft, daher würde es für unser Beispiel nicht funktionieren.

## Mocking kann noch mächtiger sein {#mocking-can-be-even-more-powerful}

Die Möglichkeiten des Mockings enden hier nicht.

- Funktionen hinzufügen: Nicht nur das Überschreiben einer bestimmten Funktion ist nützlich, sondern auch das einfache Hinzufügen zusätzlicher Funktionen. Ein gutes Beispiel für Token ist eine zusätzliche `mint`-Funktion, die es jedem Benutzer ermöglicht, kostenlos neue Token zu erhalten, wie die in `PrivateERC20Mock` oben.
- Verwendung in Testnets: Wenn Sie Ihre Verträge zusammen mit Ihrer dapp in Testnets bereitstellen und testen, sollten Sie die Verwendung einer gemockten Version in Betracht ziehen. Vermeiden Sie das Überschreiben von Funktionen, es sei denn, Sie müssen es wirklich tun. Schließlich möchten Sie die echte Logik testen. Aber das Hinzufügen einer Reset-Funktion kann beispielsweise nützlich sein, um den Vertragszustand einfach auf den Anfang zurückzusetzen, ohne dass eine neue Bereitstellung erforderlich ist. Offensichtlich würden Sie das nicht in einem Mainnet-Vertrag haben wollen.
