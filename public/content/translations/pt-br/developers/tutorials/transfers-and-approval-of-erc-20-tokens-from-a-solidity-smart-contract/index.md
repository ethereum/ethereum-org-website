---
title: "Transferências e aprovação de tokens ERC-20 a partir de um contrato inteligente em Solidity"
description: "Crie um contrato inteligente de DEX que lida com transferências e aprovações de tokens ERC-20 usando Solidity."
author: "jdourlens"
tags: ["contratos inteligentes", "tokens", "Solidity", "erc-20"]
skill: intermediate
breadcrumb: "Transferências ERC-20"
lang: pt-br
published: 2020-04-07
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

No tutorial anterior, estudamos [a anatomia de um token ERC-20 em Solidity](/developers/tutorials/erc20-annotated-code/) na blockchain Ethereum. Neste artigo, veremos como podemos usar um contrato inteligente para interagir com um token usando a linguagem Solidity.

Para este contrato inteligente, criaremos uma corretora descentralizada (DEX) fictícia real onde um usuário pode trocar ether pelo nosso [token ERC-20](/developers/docs/standards/tokens/erc-20/) recém-implantado.

Para este tutorial, usaremos uma implementação mínima de ERC-20 como base. Nossa DEX instanciará uma instância do contrato em seu construtor e executará as operações de:

- trocar tokens por ether
- trocar ether por tokens

Começaremos o código da nossa corretora descentralizada adicionando nossa base de código ERC20 simples:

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

Nosso novo contrato inteligente de DEX fará o deploy do ERC-20 e obterá todo o suprimento:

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

Então agora temos nossa DEX e ela tem toda a reserva de tokens disponível. O contrato tem duas funções:

- `buy`: O usuário pode enviar ether e obter tokens em troca
- `sell`: O usuário pode decidir enviar tokens para receber ether de volta

## A função de compra {#the-buy-function}

Vamos codificar a função de compra. Primeiro, precisaremos verificar a quantidade de ether que a mensagem contém e verificar se os contratos possuem tokens suficientes e se a mensagem tem algum ether nela. Se o contrato possuir tokens suficientes, ele enviará o número de tokens ao usuário e emitirá o evento `Bought`.

Observe que, se chamarmos a função require no caso de um erro, o ether enviado será diretamente revertido e devolvido ao usuário.

Para manter as coisas simples, trocamos 1 unidade base de token por 1 Wei. Como o token tem 18 casas decimais, assim como o ether, enviar 1 ether compra exatamente 1 token.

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

No caso em que a compra for bem-sucedida, devemos ver dois eventos na transação: O `Transfer` do token e o evento `Bought`.

![Dois eventos na transação: Transfer e Bought](./transfer-and-bought-events.png)

## A função de venda {#the-sell-function}

A função responsável pela venda primeiro exigirá que o usuário tenha aprovado o valor chamando a função approve antecipadamente. Aprovar a transferência exige que o token ERC20Basic instanciado pela DEX seja chamado pelo usuário. Isso pode ser alcançado chamando primeiro a função `token()` do contrato da DEX para recuperar o endereço onde a DEX fez o deploy do contrato ERC20Basic chamado `token`. Em seguida, chamamos sua função `approve`. Depois, podemos chamar a função `sell` da DEX e trocar nossos tokens de volta por ether.

No Remix, copie o endereço retornado por `token()`, selecione `ERC20Basic` na lista de contratos do painel Deploy & Run, cole o endereço em **At Address** e chame `approve` a partir de lá. Na linha de comando, você pode fazer o mesmo com o [Foundry](https://getfoundry.sh/introduction/installation): salve o código completo no final deste tutorial como `src/DEX.sol` em um novo projeto (`forge init dex`), depois inicie uma cadeia de desenvolvimento local em um terminal separado:

```sh
anvil
```

O Anvil imprime uma lista de contas de teste com fundos e suas chaves privadas. Use duas delas para fazer o deploy da DEX, comprar tokens e aprovar a DEX para gastá-los:

```sh
export RPC_URL=http://127.0.0.1:8545
export ACCOUNT1_KEY=<private key (0) printed by anvil>
export ACCOUNT2_KEY=<private key (1) printed by anvil>

# implantar a DEX
forge create src/DEX.sol:DEX --rpc-url $RPC_URL --private-key $ACCOUNT1_KEY --broadcast

# copie o endereço "Deployed to" da saída acima
export DEX=<DEX contract address>

# chame a função buy para trocar ether por tokens
# 1ether é 10^18 Wei, então isso compra 1 token inteiro
cast send $DEX "buy()" --value 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# obtenha o endereço de implantação do token ERC20
# que foi implantado durante a criação do contrato da DEX
export TOKEN=$(cast call $DEX "token()(address)" --rpc-url $RPC_URL)

# chame a função approve do token
# aprove o endereço da dex como gastador
# e quantos dos seus tokens ele tem permissão para gastar
cast send $TOKEN "approve(address,uint256)" $DEX 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY
```

Então, quando a função de venda for chamada, verificaremos se a transferência do endereço do chamador para o endereço do contrato foi bem-sucedida e, em seguida, enviaremos os ethers de volta para o endereço do chamador. O ether é enviado por último, após todas as verificações e mudanças de estado, seguindo o [padrão de verificações-efeitos-interações (checks-effects-interactions)](https://docs.soliditylang.org/en/latest/security-considerations.html#use-the-checks-effects-interactions-pattern). Nós o enviamos com um `call` de baixo nível e verificamos se foi bem-sucedido, já que `transfer` está obsoleto em versões recentes do Solidity.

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

Com o Foundry, a troca de volta fica assim:

```sh
cast send $DEX "sell(uint256)" 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# verifique os saldos da segunda conta
export ACCOUNT2=$(cast wallet address --private-key $ACCOUNT2_KEY)
cast call $TOKEN "balanceOf(address)(uint256)" $ACCOUNT2 --rpc-url $RPC_URL
cast balance $ACCOUNT2 --ether --rpc-url $RPC_URL
```

Se tudo funcionar, você deverá ver 2 eventos (um `Transfer` e `Sold`) na transação e seu saldo de tokens e saldo de ether atualizados.

![Dois eventos na transação: Transfer e Sold](./transfer-and-sold-events.png)

<Divider />

A partir deste tutorial, vimos como verificar o saldo e a permissão de um token ERC-20 e também como chamar `Transfer` e `TransferFrom` de um contrato inteligente ERC20 usando a interface.

Observe que a DEX verifica o `bool` retornado por `transfer` e `transferFrom`. Alguns tokens na prática não seguem o padrão exatamente e não retornam nada; quando seu contrato precisar funcionar com tokens ERC-20 arbitrários, use um wrapper como o [SafeERC20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) da OpenZeppelin.

Depois de fazer uma transação, você pode usar uma biblioteca JavaScript como a Viem para [esperar que a transação seja incluída em um bloco](https://viem.sh/docs/actions/public/waitForTransactionReceipt) e para [decodificar os eventos](https://viem.sh/docs/contract/parseEventLogs) gerados por transferências de tokens ou quaisquer outros eventos, desde que você tenha a ABI. Veja também [registrando dados de contratos inteligentes com eventos](/developers/tutorials/logging-events-smart-contracts/).

Aqui está o código completo para o tutorial:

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
