---
title: "Перекази та схвалення токенів ERC-20 зі смарт-контракту на Solidity"
description: "Створіть смарт-контракт DEX, який обробляє перекази та схвалення токенів ERC-20 за допомогою Solidity."
author: jdourlens
tags:
  - смарт-контракти
  - токени
  - solidity
  - erc-20
skill: intermediate
breadcrumb: "Перекази ERC-20"
lang: uk
published: 2020-04-07
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

У попередньому посібнику ми вивчали [анатомію токена ERC-20 у Solidity](/developers/tutorials/erc20-annotated-code/) у блокчейні Етеріум. У цій статті ми побачимо, як можна використовувати смарт-контракт для взаємодії з токеном за допомогою мови Solidity.

Для цього смарт-контракту ми створимо справжню тестову децентралізовану біржу (DEX), де користувач зможе обмінювати етер на наш щойно розгорнутий [токен ERC-20](/developers/docs/standards/tokens/erc-20/).

Для цього посібника ми використаємо мінімальну реалізацію ERC-20 як основу. Наша DEX створить екземпляр контракту у своєму конструкторі та виконуватиме такі операції:

- обмін токенів на етер
- обмін етеру на токени

Ми почнемо код нашої децентралізованої біржі з додавання нашої простої кодової бази ERC20:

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

Наш новий смарт-контракт DEX розгорне ERC-20 та отримає всю пропозицію:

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

Отже, тепер у нас є наша DEX, і їй доступний увесь резерв токенів. Контракт має дві функції:

- `buy`: Користувач може надіслати етер і отримати токени в обмін
- `sell`: Користувач може вирішити надіслати токени, щоб отримати етер назад

## Функція buy {#the-buy-function}

Давайте напишемо код функції купівлі. Спочатку нам потрібно буде перевірити кількість етеру, яку містить повідомлення, і переконатися, що контракти володіють достатньою кількістю токенів, а також що повідомлення містить трохи етеру. Якщо контракт володіє достатньою кількістю токенів, він надішле кількість токенів користувачеві та викличе подію `Bought`.

Зверніть увагу, що якщо ми викличемо функцію require у разі помилки, надісланий етер буде безпосередньо скасовано та повернено користувачеві.

Щоб усе було просто, ми обмінюємо 1 базову одиницю токена на 1 Wei. Оскільки токен має 18 десяткових знаків, як і етер, надсилання 1 етеру купує рівно 1 токен.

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

У разі успішної купівлі ми повинні побачити дві події в транзакції: `Transfer` токена та подію `Bought`.

![Дві події в транзакції: Transfer та Bought](./transfer-and-bought-events.png)

## Функція sell {#the-sell-function}

Функція, відповідальна за продаж, спочатку вимагатиме від користувача схвалити суму, заздалегідь викликавши функцію approve. Схвалення переказу вимагає, щоб користувач викликав токен ERC20Basic, екземпляр якого створено DEX. Цього можна досягти, спочатку викликавши функцію `token()` контракту DEX, щоб отримати адресу, за якою DEX розгорнула контракт ERC20Basic під назвою `token`. Потім ми викликаємо його функцію `approve`. Після цього ми можемо викликати функцію `sell` DEX і обміняти наші токени назад на етер.

У Remix скопіюйте адресу, яку повертає `token()`, виберіть `ERC20Basic` у списку контрактів на панелі Deploy & Run, вставте адресу в **At Address** і викличте `approve` звідти. З командного рядка ви можете зробити те саме за допомогою [Foundry](https://getfoundry.sh/introduction/installation): збережіть повний код у кінці цього посібника як `src/DEX.sol` у новому проєкті (`forge init dex`), а потім запустіть локальний ланцюг розробки в окремому терміналі:

```sh
anvil
```

Anvil виводить список тестових акаунтів із коштами та їхні приватні ключі. Використайте два з них, щоб розгорнути DEX, купити токени та надати дозвіл DEX витрачати їх:

```sh
export RPC_URL=http://127.0.0.1:8545
export ACCOUNT1_KEY=<private key (0) printed by anvil>
export ACCOUNT2_KEY=<private key (1) printed by anvil>

# розгорнути DEX
forge create src/DEX.sol:DEX --rpc-url $RPC_URL --private-key $ACCOUNT1_KEY --broadcast

# скопіюйте адресу "Deployed to" з виводу вище
export DEX=<DEX contract address>

# викличте функцію buy, щоб обміняти етер на токени
# 1 етер — це 10^18 Wei, тому це купує 1 цілий токен
cast send $DEX "buy()" --value 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# отримайте адресу розгортання для токена ERC20
# який був розгорнутий під час створення контракту DEX
export TOKEN=$(cast call $DEX "token()(address)" --rpc-url $RPC_URL)

# викличте функцію approve токена
# схваліть адресу DEX як spender
# і скільки ваших токенів йому дозволено витрачати
cast send $TOKEN "approve(address,uint256)" $DEX 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY
```

Потім, коли викликається функція продажу, ми перевіримо, чи був успішним переказ з адреси ініціатора виклику на адресу контракту, а потім надішлемо етер назад на адресу ініціатора виклику. Етер надсилається останнім, після всіх перевірок і змін стану, дотримуючись [патерну checks-effects-interactions](https://docs.soliditylang.org/en/latest/security-considerations.html#use-the-checks-effects-interactions-pattern). Ми надсилаємо його за допомогою низькорівневого `call` і перевіряємо, чи він був успішним, оскільки `transfer` застарів в останніх версіях Solidity.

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

З Foundry зворотний обмін виглядає так:

```sh
cast send $DEX "sell(uint256)" 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# перевірте баланси другого акаунта
export ACCOUNT2=$(cast wallet address --private-key $ACCOUNT2_KEY)
cast call $TOKEN "balanceOf(address)(uint256)" $ACCOUNT2 --rpc-url $RPC_URL
cast balance $ACCOUNT2 --ether --rpc-url $RPC_URL
```

Якщо все працює, ви повинні побачити 2 події (`Transfer` та `Sold`) у транзакції, а ваш баланс токенів і баланс етеру оновляться.

![Дві події в транзакції: Transfer та Sold](./transfer-and-sold-events.png)

<Divider />

З цього посібника ми дізналися, як перевірити баланс і дозвіл токена ERC-20, а також як викликати `Transfer` та `TransferFrom` смарт-контракту ERC20 за допомогою інтерфейсу.

Зверніть увагу, що DEX перевіряє `bool`, який повертають `transfer` та `transferFrom`. Деякі токени на практиці не дотримуються стандарту точно і нічого не повертають; коли ваш контракт повинен працювати з довільними токенами ERC-20, використовуйте обгортку, таку як [SafeERC20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) від OpenZeppelin.

Після здійснення транзакції ви можете використовувати бібліотеку JavaScript, таку як Viem, щоб [дочекатися включення транзакції в блок](https://viem.sh/docs/actions/public/waitForTransactionReceipt) і [декодувати події](https://viem.sh/docs/contract/parseEventLogs), згенеровані переказами токенів або будь-якими іншими подіями, за умови, що у вас є ABI. Дивіться також [логування даних зі смарт-контрактів за допомогою подій](/developers/tutorials/logging-events-smart-contracts/).

Ось повний код для посібника:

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
