---
title: "Cómo crear mocks de contratos inteligentes de Solidity para pruebas"
description: "Por qué deberías burlarte de tus contratos al hacer pruebas"
author: Markus Waas
lang: es
tags: ["Solidity", "contratos inteligentes", "pruebas", "mocking"]
skill: intermediate
breadcrumb: "Creación de mocks de contratos"
published: 2020-05-02
source: soliditydeveloper.com
sourceUrl: https://soliditydeveloper.com/mocking-contracts
---

[Los objetos simulados (mock)](https://wikipedia.org/wiki/Mock_object) son un patrón de diseño común en la programación orientada a objetos. Proveniente de la antigua palabra francesa 'mocquer' con el significado de 'burlarse de', evolucionó a 'imitar algo real', que es exactamente lo que hacemos en programación. Por favor, búrlate de tus contratos inteligentes solo si quieres, pero crea mocks de ellos siempre que puedas. Te hará la vida más fácil.

## Pruebas unitarias de contratos con mocks {#unit-testing-contracts-with-mocks}

Crear un mock de un contrato significa esencialmente crear una segunda versión de ese contrato que se comporta de manera muy similar al original, pero de una forma que el desarrollador puede controlar fácilmente. A menudo terminas con contratos complejos en los que solo quieres [hacer pruebas unitarias de pequeñas partes del contrato](/developers/docs/smart-contracts/testing/). El problema es: ¿qué pasa si probar esta pequeña parte requiere un estado del contrato muy específico al que es difícil llegar?

Podrías escribir una lógica de configuración de pruebas compleja cada vez que lleve al contrato al estado requerido, o puedes escribir un mock. Crear un mock de un contrato es fácil con la herencia. Simplemente crea un segundo contrato mock que herede del original. Ahora puedes sobrescribir funciones en tu mock. Veámoslo con un ejemplo.

Los siguientes ejemplos usan [Foundry](https://www.getfoundry.sh/introduction/installation) y OpenZeppelin Contracts 5.x. Para seguir el tutorial, crea un proyecto e instala OpenZeppelin:

```sh
forge init private-erc20
cd private-erc20
forge install OpenZeppelin/openzeppelin-contracts
```

Foundry detecta automáticamente el remapeo de importación `@openzeppelin/contracts/` de la biblioteca instalada.

## Ejemplo: ERC20 privado {#example-private-erc20}

Usamos un contrato ERC-20 de ejemplo que tiene un tiempo privado inicial. El propietario puede gestionar usuarios privados y solo a ellos se les permitirá recibir tokens al principio. Una vez que haya pasado cierto tiempo, a todos se les permitirá usar los tokens. Si tienes curiosidad, estamos sobrescribiendo la función [`_update`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-_update-address-address-uint256-) de OpenZeppelin Contracts 5.x, por la que pasa cada acuñación, quema y transferencia.

Guarda esto como `src/PrivateERC20.sol`:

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

Y ahora vamos a crear un mock. Guarda esto como `src/mocks/PrivateERC20Mock.sol`:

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

Cuando ejecutes `forge build`, obtendrás los siguientes mensajes de error:

- `Error (9456): Overriding function is missing "override" specifier.`
- `Error (4334): Trying to override non-virtual function. Did you forget to add "virtual"?`

Desde Solidity 0.6, tienes que añadir la palabra clave `virtual` para las funciones que pueden ser sobrescritas y `override` para la función que sobrescribe. Así que vamos a añadirlas a ambas funciones `isPublic`:

```solidity
// En PrivateERC20.sol
function isPublic() public view virtual returns (bool) {

// En PrivateERC20Mock.sol
function isPublic() public view override returns (bool) {
```

Ahora en tus pruebas unitarias, puedes usar `PrivateERC20Mock` en su lugar. Cuando quieras probar el comportamiento durante el tiempo de uso privado, usa `setIsPublic(false)` y de la misma manera `setIsPublic(true)` para probar el tiempo de uso público. El mock también tiene una función `mint`, por lo que las pruebas pueden crear saldos sin ninguna configuración adicional. Guarda esto como `test/PrivateERC20.t.sol` y ejecuta `forge test`:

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

Por supuesto, en nuestro ejemplo, podríamos simplemente cambiar el tiempo de bloque en su lugar, como hace la última prueba con el cheatcode [`vm.warp`](https://www.getfoundry.sh/reference/cheatcodes/warp) de Foundry (en Hardhat, usa los [ayudantes de red `time`](https://hardhat.org/docs/plugins/hardhat-network-helpers#increase)). Pero la idea de crear mocks debería estar clara ahora y puedes imaginar escenarios donde no es tan fácil como simplemente avanzar el tiempo.

## Crear mocks de muchos contratos {#mocking-many-contracts}

Puede volverse un desastre si tienes que crear otro contrato para cada mock individual. Si esto te molesta, los cheatcodes [`vm.mockCall`](https://www.getfoundry.sh/reference/cheatcodes/mock-call) y [`vm.mockCallRevert`](https://www.getfoundry.sh/reference/cheatcodes/mock-call-revert) de Foundry te permiten cambiar lo que devuelve un contrato sobre la marcha, incluso para una dirección que no tiene ningún código:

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

Sin embargo, solo funciona para crear mocks de llamadas a otro contrato. `PrivateERC20` llama a `isPublic()` internamente, lo cual nunca pasa por una llamada externa, por lo que no funcionaría para nuestro ejemplo.

## Los mocks pueden ser aún más poderosos {#mocking-can-be-even-more-powerful}

Los poderes de los mocks no terminan ahí.

- Añadir funciones: No solo es útil sobrescribir una función específica, sino también simplemente añadir funciones adicionales. Un buen ejemplo para los tokens es tener una función `mint` adicional para permitir a cualquier usuario obtener nuevos tokens gratis, como la de `PrivateERC20Mock` de arriba.
- Uso en redes de prueba: Cuando despliegas y pruebas tus contratos en redes de prueba junto con tu dapp, considera usar una versión mock. Evita sobrescribir funciones a menos que realmente tengas que hacerlo. Después de todo, quieres probar la lógica real. Pero añadir, por ejemplo, una función de reinicio puede ser útil para simplemente restablecer el estado del contrato al principio, sin requerir un nuevo despliegue. Obviamente, no querrías tener eso en un contrato de la Red principal.
