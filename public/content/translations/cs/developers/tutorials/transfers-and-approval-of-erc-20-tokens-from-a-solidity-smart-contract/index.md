---
title: "Převody a schvalování tokenů ERC-20 z chytrého kontraktu v Solidity"
description: "Vytvořte chytrý kontrakt pro DEX, který zpracovává převody a schvalování tokenů ERC-20 pomocí Solidity."
author: "jdourlens"
tags: ["chytré kontrakty", "tokeny", "Solidity", "erc-20"]
skill: intermediate
breadcrumb: "Převody ERC-20"
lang: cs
published: 2020-04-07
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

V předchozím tutoriálu jsme studovali [anatomii tokenu ERC-20 v Solidity](/developers/tutorials/erc20-annotated-code/) na blockchainu Ethereum. V tomto článku se podíváme, jak můžeme použít chytrý kontrakt k interakci s tokenem pomocí jazyka Solidity.

Pro tento chytrý kontrakt vytvoříme skutečnou ukázkovou decentralizovanou burzu (DEX), kde uživatel může obchodovat ether za náš nově nasazený [token ERC-20](/developers/docs/standards/tokens/erc-20/).

Pro tento tutoriál použijeme jako základ minimální implementaci ERC-20. Naše DEX vytvoří instanci kontraktu ve svém konstruktoru a bude provádět tyto operace:

- směna tokenů za ether
- směna etheru za tokeny

Kód naší decentralizované burzy začneme přidáním naší jednoduché kódové základny ERC20:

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

Náš nový chytrý kontrakt DEX nasadí ERC-20 a získá celou zásobu:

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

Nyní tedy máme naši DEX a ta má k dispozici celou rezervu tokenů. Kontrakt má dvě funkce:

- `buy`: Uživatel může poslat ether a získat výměnou tokeny
- `sell`: Uživatel se může rozhodnout poslat tokeny a získat zpět ether

## Funkce buy {#the-buy-function}

Pojďme naprogramovat funkci nákupu. Nejprve budeme muset zkontrolovat množství etheru, které zpráva obsahuje, a ověřit, že kontrakt vlastní dostatek tokenů a že zpráva obsahuje nějaký ether. Pokud kontrakt vlastní dostatek tokenů, pošle uživateli daný počet tokenů a vyvolá událost `Bought`.

Všimněte si, že pokud v případě chyby zavoláme funkci require, odeslaný ether bude přímo vrácen a předán zpět uživateli.

Aby to bylo jednoduché, směníme 1 základní jednotku tokenu za 1 Wei. Vzhledem k tomu, že token má 18 desetinných míst, stejně jako ether, odesláním 1 etheru se koupí přesně 1 token.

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

V případě, že je nákup úspěšný, měli bychom v transakci vidět dvě události: událost tokenu `Transfer` a událost `Bought`.

![Dvě události v transakci: Transfer a Bought](./transfer-and-bought-events.png)

## Funkce sell {#the-sell-function}

Funkce zodpovědná za prodej bude nejprve vyžadovat, aby uživatel předem schválil částku zavoláním funkce approve. Schválení převodu vyžaduje, aby uživatel zavolal token ERC20Basic, jehož instanci vytvořila DEX. Toho lze dosáhnout tak, že nejprve zavoláme funkci `token()` kontraktu DEX, abychom získali adresu, na které DEX nasadila kontrakt ERC20Basic s názvem `token`. Poté zavoláme jeho funkci `approve`. Následně jsme schopni zavolat funkci `sell` naší DEX a provést swap našich tokenů zpět za ether.

V Remix zkopírujte adresu vrácenou pomocí `token()`, vyberte `ERC20Basic` v seznamu kontraktů na panelu Deploy & Run, vložte adresu do **At Address** a odtud zavolejte `approve`. Z příkazové řádky můžete udělat totéž pomocí [Foundry](https://getfoundry.sh/introduction/installation): uložte kompletní kód na konci tohoto tutoriálu jako `src/DEX.sol` v novém projektu (`forge init dex`), a poté spusťte lokální vývojový řetězec v samostatném terminálu:

```sh
anvil
```

Anvil vypíše seznam testovacích účtů s prostředky a jejich soukromé klíče. Použijte dva z nich k nasazení DEX, nákupu tokenů a schválení DEX k jejich útratě:

```sh
export RPC_URL=http://127.0.0.1:8545
export ACCOUNT1_KEY=<private key (0) printed by anvil>
export ACCOUNT2_KEY=<private key (1) printed by anvil>

# nasadit DEX
forge create src/DEX.sol:DEX --rpc-url $RPC_URL --private-key $ACCOUNT1_KEY --broadcast

# zkopírovat adresu "Deployed to" z výstupu výše
export DEX=<DEX contract address>

# zavolat funkci buy pro swap etheru za tokeny
# 1ether je 10^18 Wei, takže toto koupí 1 celý token
cast send $DEX "buy()" --value 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# získat adresu nasazení pro ERC20 token
# který byl nasazen během vytváření DEX kontraktu
export TOKEN=$(cast call $DEX "token()(address)" --rpc-url $RPC_URL)

# zavolat funkci approve tokenu
# schválit adresu dex jako utrácejícího
# a kolik vašich tokenů má povoleno utratit
cast send $TOKEN "approve(address,uint256)" $DEX 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY
```

Když je pak zavolána funkce prodeje, zkontrolujeme, zda byl převod z adresy volajícího na adresu kontraktu úspěšný, a poté pošleme ether zpět na adresu volajícího. Ether se odesílá jako poslední, po všech kontrolách a změnách stavu, podle [vzoru checks-effects-interactions](https://docs.soliditylang.org/en/latest/security-considerations.html#use-the-checks-effects-interactions-pattern). Odesíláme jej pomocí nízkoúrovňového `call` a kontrolujeme, zda byl úspěšný, protože `transfer` je v nedávných verzích Solidity zastaralý.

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

S Foundry vypadá zpětný swap takto:

```sh
cast send $DEX "sell(uint256)" 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# zkontrolovat zůstatky druhého účtu
export ACCOUNT2=$(cast wallet address --private-key $ACCOUNT2_KEY)
cast call $TOKEN "balanceOf(address)(uint256)" $ACCOUNT2 --rpc-url $RPC_URL
cast balance $ACCOUNT2 --ether --rpc-url $RPC_URL
```

Pokud vše funguje, měli byste v transakci vidět 2 události (`Transfer` a `Sold`) a váš zůstatek tokenů a etheru by se měl aktualizovat.

![Dvě události v transakci: Transfer a Sold](./transfer-and-sold-events.png)

<Divider />

V tomto tutoriálu jsme viděli, jak zkontrolovat zůstatek a povolený limit tokenu ERC-20 a také jak zavolat `Transfer` a `TransferFrom` chytrého kontraktu ERC20 pomocí rozhraní.

Všimněte si, že DEX kontroluje `bool` vrácený pomocí `transfer` a `transferFrom`. Některé tokeny v praxi přesně nedodržují standard a nevracejí nic; pokud váš kontrakt musí pracovat s libovolnými tokeny ERC-20, použijte wrapper, jako je [SafeERC20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) od OpenZeppelin.

Jakmile provedete transakci, můžete použít knihovnu JavaScript, jako je Viem, k [vyčkání na zahrnutí transakce do bloku](https://viem.sh/docs/actions/public/waitForTransactionReceipt) a k [dekódování událostí](https://viem.sh/docs/contract/parseEventLogs) generovaných převody tokenů nebo jakýmikoli jinými událostmi, pokud máte ABI. Viz také [logování dat z chytrých kontraktů pomocí událostí](/developers/tutorials/logging-events-smart-contracts/).

Zde je kompletní kód pro tento tutoriál:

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
