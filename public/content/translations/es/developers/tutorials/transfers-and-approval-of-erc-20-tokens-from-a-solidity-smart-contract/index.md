---
title: "Transferencias y aprobación de tokens ERC-20 desde un contrato inteligente en Solidity"
description: Crea un contrato inteligente de DEX que maneje transferencias y aprobaciones de tokens ERC-20 usando Solidity.
author: "jdourlens"
tags: ["contratos inteligentes", "tokens", "Solidity", "erc-20"]
skill: intermediate
breadcrumb: Transferencias ERC-20
lang: es
published: 2020-04-07
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

En el tutorial anterior estudiamos [la anatomía de un token ERC-20 en Solidity](/developers/tutorials/erc20-annotated-code/) en la cadena de bloques de Ethereum. En este artículo veremos cómo podemos usar un contrato inteligente para interactuar con un token usando el lenguaje Solidity.

Para este contrato inteligente, crearemos un exchange descentralizado (DEX) de prueba donde un usuario puede intercambiar ether por nuestro [token ERC-20](/developers/docs/standards/tokens/erc-20/) recién desplegado.

Para este tutorial usaremos una implementación mínima de ERC-20 como base. Nuestro DEX instanciará una instancia del contrato en su constructor y realizará las operaciones de:

- intercambiar tokens por ether
- intercambiar ether por tokens

Comenzaremos el código de nuestro exchange descentralizado agregando nuestra base de código simple de ERC20:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface IERC20 {

    function totalSupply() external view returns (uint256);
    function balanceOf(address account) external view returns (uint256);
    function allowance(address owner, address spender) external view returns (uint256);

    function transfer(address recipient, uint256 amount) external returns (bool);
    function approve(address spender, uint256 amount) external returns (bool);
    function transferFrom(address sender, address recipient, uint256 amount) external returns (bool);


    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);
}


contract ERC20Basic is IERC20 {

    string public constant name = "ERC20Basic";
    string public constant symbol = "ERC";
    uint8 public constant decimals = 18;


    mapping(address => uint256) balances;

    mapping(address => mapping (address => uint256)) allowed;

    uint256 totalSupply_ = 10 ether;


    constructor() {
        balances[msg.sender] = totalSupply_;
    }

    function totalSupply() public override view returns (uint256) {
        return totalSupply_;
    }

    function balanceOf(address tokenOwner) public override view returns (uint256) {
        return balances[tokenOwner];
    }

    function transfer(address receiver, uint256 numTokens) public override returns (bool) {
        require(numTokens <= balances[msg.sender]);
        balances[msg.sender] = balances[msg.sender]-numTokens;
        balances[receiver] = balances[receiver]+numTokens;
        emit Transfer(msg.sender, receiver, numTokens);
        return true;
    }

    function approve(address delegate, uint256 numTokens) public override returns (bool) {
        allowed[msg.sender][delegate] = numTokens;
        emit Approval(msg.sender, delegate, numTokens);
        return true;
    }

    function allowance(address owner, address delegate) public override view returns (uint) {
        return allowed[owner][delegate];
    }

    function transferFrom(address owner, address buyer, uint256 numTokens) public override returns (bool) {
        require(numTokens <= balances[owner]);
        require(numTokens <= allowed[owner][msg.sender]);

        balances[owner] = balances[owner]-numTokens;
        allowed[owner][msg.sender] = allowed[owner][msg.sender]-numTokens;
        balances[buyer] = balances[buyer]+numTokens;
        emit Transfer(owner, buyer, numTokens);
        return true;
    }
}


```

Nuestro nuevo contrato inteligente de DEX desplegará el ERC-20 y obtendrá todo el suministro:

```solidity
contract DEX {

    IERC20 public token;

    event Bought(uint256 amount);
    event Sold(uint256 amount);

    constructor() {
        token = new ERC20Basic();
    }

    function buy() payable public {
        // TODO
    }

    function sell(uint256 amount) public {
        // TODO
    }

}
```

Así que ahora tenemos nuestro DEX y tiene toda la reserva de tokens disponible. El contrato tiene dos funciones:

- `buy`: El usuario puede enviar ether y obtener tokens a cambio
- `sell`: El usuario puede decidir enviar tokens para recuperar ether

## La función de compra {#the-buy-function}

Codifiquemos la función de compra. Primero necesitaremos comprobar la cantidad de ether que contiene el mensaje y verificar que el contrato posea suficientes tokens y que el mensaje tenga algo de ether. Si el contrato posee suficientes tokens, enviará la cantidad de tokens al usuario y emitirá el evento `Bought`.

Ten en cuenta que si llamamos a la función require en caso de error, el ether enviado se revertirá directamente y se devolverá al usuario.

Para mantener las cosas simples, intercambiamos 1 unidad base de token por 1 Wei. Como el token tiene 18 decimales, al igual que el ether, enviar 1 ether compra exactamente 1 token.

```solidity
function buy() payable public {
    uint256 amountTobuy = msg.value;
    uint256 dexBalance = token.balanceOf(address(this));
    require(amountTobuy > 0, "You need to send some ether");
    require(amountTobuy <= dexBalance, "Not enough tokens in the reserve");
    require(token.transfer(msg.sender, amountTobuy), "Token transfer failed");
    emit Bought(amountTobuy);
}
```

En el caso de que la compra sea exitosa, deberíamos ver dos eventos en la transacción: el evento `Transfer` del token y el evento `Bought`.

![Dos eventos en la transacción: Transfer y Bought](./transfer-and-bought-events.png)

## La función de venta {#the-sell-function}

La función responsable de la venta primero requerirá que el usuario haya aprobado la cantidad llamando a la función approve de antemano. Aprobar la transferencia requiere que el usuario llame al token ERC20Basic instanciado por el DEX. Esto se puede lograr llamando primero a la función `token()` del contrato DEX para recuperar la dirección donde el DEX desplegó el contrato ERC20Basic llamado `token`. Luego llamamos a su función `approve`. Después podremos llamar a la función `sell` del DEX e intercambiar nuestros tokens de vuelta por ether.

En Remix, copia la dirección devuelta por `token()`, selecciona `ERC20Basic` en la lista de contratos del panel Deploy & Run, pega la dirección en **At Address** y llama a `approve` desde allí. Desde la línea de comandos, puedes hacer lo mismo con [Foundry](https://getfoundry.sh/introduction/installation): guarda el código completo al final de este tutorial como `src/DEX.sol` en un nuevo proyecto (`forge init dex`), luego inicia una cadena de desarrollo local en una terminal separada:

```sh
anvil
```

Anvil imprime una lista de cuentas de prueba con fondos y sus claves privadas. Usa dos de ellas para desplegar el DEX, comprar tokens y aprobar al DEX para gastarlos:

```sh
export RPC_URL=http://127.0.0.1:8545
export ACCOUNT1_KEY=<private key (0) printed by anvil>
export ACCOUNT2_KEY=<private key (1) printed by anvil>

# desplegar el DEX
forge create src/DEX.sol:DEX --rpc-url $RPC_URL --private-key $ACCOUNT1_KEY --broadcast

# copia la dirección "Deployed to" de la salida anterior
export DEX=<DEX contract address>

# llama a la función buy para intercambiar ether por tokens
# 1ether es 10^18 Wei, así que esto compra 1 token completo
cast send $DEX "buy()" --value 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# obtén la dirección de despliegue para el token ERC20
# que fue desplegado durante la creación del contrato DEX
export TOKEN=$(cast call $DEX "token()(address)" --rpc-url $RPC_URL)

# llama a la función approve del token
# aprueba la dirección del DEX como gastador
# y cuántos de tus tokens tiene permitido gastar
cast send $TOKEN "approve(address,uint256)" $DEX 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY
```

Luego, cuando se llama a la función de venta, comprobaremos si la transferencia desde la dirección de la persona que llama a la dirección del contrato fue exitosa y luego enviaremos los ethers de vuelta a la dirección de la persona que llama. El ether se envía al final, después de todas las comprobaciones y cambios de estado, siguiendo el [patrón de comprobaciones-efectos-interacciones](https://docs.soliditylang.org/en/latest/security-considerations.html#use-the-checks-effects-interactions-pattern). Lo enviamos con un `call` de bajo nivel y comprobamos que tuvo éxito, ya que `transfer` está obsoleto en versiones recientes de Solidity.

```solidity
function sell(uint256 amount) public {
    require(amount > 0, "You need to sell at least some tokens");
    uint256 allowance = token.allowance(msg.sender, address(this));
    require(allowance >= amount, "Check the token allowance");
    require(token.transferFrom(msg.sender, address(this), amount), "Token transfer failed");
    emit Sold(amount);
    (bool sent, ) = payable(msg.sender).call{value: amount}("");
    require(sent, "Failed to send ether");
}
```

Con Foundry, el intercambio de vuelta se ve así:

```sh
cast send $DEX "sell(uint256)" 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# verifica los saldos de la segunda cuenta
export ACCOUNT2=$(cast wallet address --private-key $ACCOUNT2_KEY)
cast call $TOKEN "balanceOf(address)(uint256)" $ACCOUNT2 --rpc-url $RPC_URL
cast balance $ACCOUNT2 --ether --rpc-url $RPC_URL
```

Si todo funciona, deberías ver 2 eventos (un `Transfer` y un `Sold`) en la transacción y tu saldo de tokens y saldo de ether actualizados.

![Dos eventos en la transacción: Transfer y Sold](./transfer-and-sold-events.png)

<Divider />

En este tutorial vimos cómo comprobar el saldo y la asignación de un token ERC-20 y también cómo llamar a `Transfer` y `TransferFrom` de un contrato inteligente ERC20 usando la interfaz.

Ten en cuenta que el DEX comprueba el `bool` devuelto por `transfer` y `transferFrom`. Algunos tokens en la práctica no siguen el estándar exactamente y no devuelven nada; cuando tu contrato deba funcionar con tokens ERC-20 arbitrarios, usa un envoltorio como [SafeERC20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) de OpenZeppelin.

Una vez que realizas una transacción, puedes usar una biblioteca de JavaScript como Viem para [esperar a que la transacción se incluya en un bloque](https://viem.sh/docs/actions/public/waitForTransactionReceipt) y para [decodificar los eventos](https://viem.sh/docs/contract/parseEventLogs) generados por transferencias de tokens o cualquier otro evento, siempre y cuando tengas la ABI. Consulta también [registro de datos de contratos inteligentes con eventos](/developers/tutorials/logging-events-smart-contracts/).

Aquí está el código completo del tutorial:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface IERC20 {

    function totalSupply() external view returns (uint256);
    function balanceOf(address account) external view returns (uint256);
    function allowance(address owner, address spender) external view returns (uint256);

    function transfer(address recipient, uint256 amount) external returns (bool);
    function approve(address spender, uint256 amount) external returns (bool);
    function transferFrom(address sender, address recipient, uint256 amount) external returns (bool);


    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);
}


contract ERC20Basic is IERC20 {

    string public constant name = "ERC20Basic";
    string public constant symbol = "ERC";
    uint8 public constant decimals = 18;


    mapping(address => uint256) balances;

    mapping(address => mapping (address => uint256)) allowed;

    uint256 totalSupply_ = 10 ether;


    constructor() {
        balances[msg.sender] = totalSupply_;
    }

    function totalSupply() public override view returns (uint256) {
        return totalSupply_;
    }

    function balanceOf(address tokenOwner) public override view returns (uint256) {
        return balances[tokenOwner];
    }

    function transfer(address receiver, uint256 numTokens) public override returns (bool) {
        require(numTokens <= balances[msg.sender]);
        balances[msg.sender] = balances[msg.sender]-numTokens;
        balances[receiver] = balances[receiver]+numTokens;
        emit Transfer(msg.sender, receiver, numTokens);
        return true;
    }

    function approve(address delegate, uint256 numTokens) public override returns (bool) {
        allowed[msg.sender][delegate] = numTokens;
        emit Approval(msg.sender, delegate, numTokens);
        return true;
    }

    function allowance(address owner, address delegate) public override view returns (uint) {
        return allowed[owner][delegate];
    }

    function transferFrom(address owner, address buyer, uint256 numTokens) public override returns (bool) {
        require(numTokens <= balances[owner]);
        require(numTokens <= allowed[owner][msg.sender]);

        balances[owner] = balances[owner]-numTokens;
        allowed[owner][msg.sender] = allowed[owner][msg.sender]-numTokens;
        balances[buyer] = balances[buyer]+numTokens;
        emit Transfer(owner, buyer, numTokens);
        return true;
    }
}


contract DEX {

    event Bought(uint256 amount);
    event Sold(uint256 amount);


    IERC20 public token;

    constructor() {
        token = new ERC20Basic();
    }

    function buy() payable public {
        uint256 amountTobuy = msg.value;
        uint256 dexBalance = token.balanceOf(address(this));
        require(amountTobuy > 0, "You need to send some ether");
        require(amountTobuy <= dexBalance, "Not enough tokens in the reserve");
        require(token.transfer(msg.sender, amountTobuy), "Token transfer failed");
        emit Bought(amountTobuy);
    }

    function sell(uint256 amount) public {
        require(amount > 0, "You need to sell at least some tokens");
        uint256 allowance = token.allowance(msg.sender, address(this));
        require(allowance >= amount, "Check the token allowance");
        require(token.transferFrom(msg.sender, address(this), amount), "Token transfer failed");
        emit Sold(amount);
        (bool sent, ) = payable(msg.sender).call{value: amount}("");
        require(sent, "Failed to send ether");
    }

}
```
