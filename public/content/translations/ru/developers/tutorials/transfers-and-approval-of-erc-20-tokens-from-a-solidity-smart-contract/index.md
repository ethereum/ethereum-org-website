---
title: "Переводы и одобрение токенов ERC-20 из смарт-контракта на Solidity"
description: "Создание смарт-контракта DEX, который обрабатывает переводы и одобрения токенов ERC-20 с использованием Solidity."
author: jdourlens
tags:
  - смарт-контракты
  - токены
  - solidity
  - erc-20
skill: intermediate
breadcrumb: "Переводы ERC-20"
lang: ru
published: 2020-04-07
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

В предыдущем руководстве мы изучили [анатомию токена ERC-20 на Solidity](/developers/tutorials/erc20-annotated-code/) в блокчейне Эфириума. В этой статье мы увидим, как можно использовать смарт-контракт для взаимодействия с токеном с помощью языка Solidity.

Для этого смарт-контракта мы создадим настоящую тестовую децентрализованную биржу (DEX), где пользователь сможет обменивать эфир на наш недавно развернутый [токен ERC-20](/developers/docs/standards/tokens/erc-20/).

В этом руководстве мы будем использовать минимальную реализацию ERC-20 в качестве основы. Наша DEX создаст экземпляр контракта в своем конструкторе и будет выполнять следующие операции:

- обмен токенов на эфир
- обмен эфира на токены

Мы начнем писать код нашей децентрализованной биржи с добавления простой кодовой базы ERC-20:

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

Наш новый смарт-контракт DEX развернет ERC-20 и получит всю эмиссию:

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

Итак, теперь у нас есть наша DEX, и ей доступен весь резерв токенов. Контракт имеет две функции:

- `buy`: Пользователь может отправить эфир и получить токены взамен
- `sell`: Пользователь может решить отправить токены, чтобы получить эфир обратно

## Функция покупки (buy) {#the-buy-function}

Давайте напишем код функции покупки. Сначала нам нужно будет проверить количество эфира, которое содержит сообщение, и убедиться, что контракты владеют достаточным количеством токенов, а в сообщении есть немного эфира. Если контракт владеет достаточным количеством токенов, он отправит количество токенов пользователю и вызовет событие `Bought`.

Обратите внимание, что если мы вызовем оператор require в случае ошибки, отправленный эфир будет напрямую возвращен пользователю.

Для простоты мы обмениваем 1 базовую единицу токена на 1 Wei. Поскольку токен имеет 18 десятичных знаков, как и эфир, отправка 1 эфира покупает ровно 1 токен.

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

В случае успешной покупки мы должны увидеть два события в транзакции: `Transfer` токена и событие `Bought`.

![Два события в транзакции: Transfer и Bought](./transfer-and-bought-events.png)

## Функция продажи (sell) {#the-sell-function}

Функция, отвечающая за продажу, сначала потребует от пользователя одобрить сумму, предварительно вызвав функцию approve. Одобрение перевода требует, чтобы пользователь вызвал токен ERC20Basic, экземпляр которого создан DEX. Этого можно достичь, сначала вызвав функцию `token()` контракта DEX, чтобы получить адрес, по которому DEX развернула контракт ERC20Basic под названием `token`. Затем мы вызываем его функцию `approve`. После этого мы сможем вызвать функцию `sell` DEX и обменять наши токены обратно на эфир.

В Remix скопируйте адрес, возвращенный `token()`, выберите `ERC20Basic` в списке контрактов на панели Deploy & Run, вставьте адрес в **At Address** и вызовите `approve` оттуда. Из командной строки вы можете сделать то же самое с помощью [Foundry](https://getfoundry.sh/introduction/installation): сохраните полный код в конце этого руководства как `src/DEX.sol` в новом проекте (`forge init dex`), затем запустите локальную цепь разработки в отдельном терминале:

```sh
anvil
```

Anvil выводит список пополненных тестовых аккаунтов и их закрытых ключей. Используйте два из них, чтобы развернуть DEX, купить токены и одобрить DEX на их трату:

```sh
export RPC_URL=http://127.0.0.1:8545
export ACCOUNT1_KEY=<private key (0) printed by anvil>
export ACCOUNT2_KEY=<private key (1) printed by anvil>

# развернуть DEX
forge create src/DEX.sol:DEX --rpc-url $RPC_URL --private-key $ACCOUNT1_KEY --broadcast

# скопировать адрес "Deployed to" из вывода выше
export DEX=<DEX contract address>

# вызвать функцию buy для свопа эфира на токены
# 1ether — это 10^18 Wei, поэтому на это покупается 1 целый токен
cast send $DEX "buy()" --value 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# получить адрес развертывания для токена ERC20
# который был развернут во время создания контракта DEX
export TOKEN=$(cast call $DEX "token()(address)" --rpc-url $RPC_URL)

# вызвать функцию approve токена
# одобрить адрес DEX в качестве spender
# и сколько ваших токенов ему разрешено тратить
cast send $TOKEN "approve(address,uint256)" $DEX 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY
```

Затем, когда вызывается функция продажи, мы проверим, был ли перевод с адреса вызывающего на адрес контракта успешным, а затем отправим эфир обратно на адрес вызывающего. Эфир отправляется в последнюю очередь, после всех проверок и изменений состояния, следуя [шаблону проверок, эффектов и взаимодействий (checks-effects-interactions)](https://docs.soliditylang.org/en/latest/security-considerations.html#use-the-checks-effects-interactions-pattern). Мы отправляем его с помощью низкоуровневого `call` и проверяем, что он выполнен успешно, так как `transfer` устарел в последних версиях Solidity.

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

С Foundry обратный своп выглядит так:

```sh
cast send $DEX "sell(uint256)" 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# проверить балансы второго аккаунта
export ACCOUNT2=$(cast wallet address --private-key $ACCOUNT2_KEY)
cast call $TOKEN "balanceOf(address)(uint256)" $ACCOUNT2 --rpc-url $RPC_URL
cast balance $ACCOUNT2 --ether --rpc-url $RPC_URL
```

Если все работает, вы должны увидеть 2 события (`Transfer` и `Sold`) в транзакции, а ваш баланс токенов и баланс эфира обновятся.

![Два события в транзакции: Transfer и Sold](./transfer-and-sold-events.png)

<Divider />

Из этого руководства мы узнали, как проверить баланс и разрешение токена ERC-20, а также как вызывать `Transfer` и `TransferFrom` смарт-контракта ERC-20 с использованием интерфейса.

Обратите внимание, что DEX проверяет `bool`, возвращаемое `transfer` и `transferFrom`. Некоторые токены на практике не следуют стандарту в точности и ничего не возвращают; когда ваш контракт должен работать с произвольными токенами ERC-20, используйте обертку, такую как [SafeERC20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) от OpenZeppelin.

После совершения транзакции вы можете использовать библиотеку JavaScript, такую как viem, чтобы [дождаться включения транзакции в блок](https://viem.sh/docs/actions/public/waitForTransactionReceipt) и [декодировать события](https://viem.sh/docs/contract/parseEventLogs), сгенерированные переводами токенов или любыми другими событиями, при условии, что у вас есть ABI. См. также [регистрация данных из смарт-контрактов с помощью событий](/developers/tutorials/logging-events-smart-contracts/).

Вот полный код для этого руководства:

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
