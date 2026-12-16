---
title: "Transfery i zatwierdzanie tokenów ERC-20 z inteligentnego kontraktu w Solidity"
description: "Zbuduj inteligentny kontrakt DEX, który obsługuje transfery i zatwierdzanie tokenów ERC-20 przy użyciu Solidity."
author: "jdourlens"
tags: ["inteligentne kontrakty", "tokeny", "Solidity", "erc-20"]
skill: intermediate
breadcrumb: Transfery ERC-20
lang: pl
published: 2020-04-07
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

W poprzednim samouczku badaliśmy [anatomię tokena ERC-20 w Solidity](/developers/tutorials/erc20-annotated-code/) na blockchainie Ethereum. W tym artykule zobaczymy, jak możemy użyć inteligentnego kontraktu do interakcji z tokenem za pomocą języka Solidity.

Dla tego inteligentnego kontraktu stworzymy prawdziwą, testową zdecentralizowaną giełdę (DEX), na której użytkownik może wymieniać ether na nasz nowo wdrożony [token ERC-20](/developers/docs/standards/tokens/erc-20/).

W tym samouczku użyjemy minimalnej implementacji ERC-20 jako bazy. Nasz DEX utworzy instancję kontraktu w swoim konstruktorze i wykona operacje:

- wymiany tokenów na ether
- wymiany etheru na tokeny

Rozpoczniemy kod naszej zdecentralizowanej giełdy od dodania naszej prostej bazy kodu ERC20:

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

Nasz nowy inteligentny kontrakt DEX wdroży ERC-20 i uzyska całą podaż:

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

Mamy więc teraz nasz DEX i ma on dostępną całą rezerwę tokenów. Kontrakt ma dwie funkcje:

- `buy`: Użytkownik może wysłać ether i otrzymać w zamian tokeny
- `sell`: Użytkownik może zdecydować się na wysłanie tokenów, aby odzyskać ether

## Funkcja kupna {#the-buy-function}

Napiszmy kod funkcji kupna. Najpierw będziemy musieli sprawdzić ilość etheru, jaką zawiera wiadomość, i zweryfikować, czy kontrakt posiada wystarczającą liczbę tokenów oraz czy wiadomość zawiera trochę etheru. Jeśli kontrakt posiada wystarczającą liczbę tokenów, wyśle tę liczbę tokenów do użytkownika i wyemituje zdarzenie `Bought`.

Zauważ, że jeśli wywołamy instrukcję require w przypadku błędu, wysłany ether zostanie bezpośrednio cofnięty i zwrócony użytkownikowi.

Aby uprościć sprawę, wymieniamy 1 jednostkę bazową tokena na 1 wei. Ponieważ token ma 18 miejsc po przecinku, podobnie jak ether, wysłanie 1 etheru kupuje dokładnie 1 token.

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

W przypadku, gdy zakup zakończy się sukcesem, powinniśmy zobaczyć dwa zdarzenia w transakcji: `Transfer` tokena oraz zdarzenie `Bought`.

![Dwa zdarzenia w transakcji: Transfer i Bought](./transfer-and-bought-events.png)

## Funkcja sprzedaży {#the-sell-function}

Funkcja odpowiedzialna za sprzedaż najpierw będzie wymagać od użytkownika zatwierdzenia kwoty poprzez wcześniejsze wywołanie funkcji approve. Zatwierdzenie transferu wymaga, aby token ERC20Basic, którego instancję utworzył DEX, został wywołany przez użytkownika. Można to osiągnąć, wywołując najpierw funkcję `token()` kontraktu DEX, aby pobrać adres, pod którym DEX wdrożył kontrakt ERC20Basic o nazwie `token`. Następnie wywołujemy jego funkcję `approve`. Wtedy jesteśmy w stanie wywołać funkcję `sell` DEX-a i wymienić nasze tokeny z powrotem na ether.

W Remix skopiuj adres zwrócony przez `token()`, wybierz `ERC20Basic` na liście kontraktów w panelu Deploy & Run, wklej adres w **At Address** i stamtąd wywołaj `approve`. Z wiersza poleceń możesz zrobić to samo za pomocą [Foundry](https://getfoundry.sh/introduction/installation): zapisz kompletny kod z końca tego samouczka jako `src/DEX.sol` w nowym projekcie (`forge init dex`), a następnie uruchom lokalny łańcuch deweloperski w osobnym terminalu:

```sh
anvil
```

Anvil drukuje listę zasilonych kont testowych i ich kluczy prywatnych. Użyj dwóch z nich, aby wdrożyć DEX, kupić tokeny i zatwierdzić DEX do ich wydawania:

```sh
export RPC_URL=http://127.0.0.1:8545
export ACCOUNT1_KEY=<private key (0) printed by anvil>
export ACCOUNT2_KEY=<private key (1) printed by anvil>

# wdroż DEX
forge create src/DEX.sol:DEX --rpc-url $RPC_URL --private-key $ACCOUNT1_KEY --broadcast

# skopiuj adres "Deployed to" z powyższego wyniku
export DEX=<DEX contract address>

# wywołaj funkcję buy w celu wymiany ether na tokeny
# 1ether to 10^18 wei, więc kupuje to 1 pełny token
cast send $DEX "buy()" --value 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# pobierz adres wdrożenia dla tokena ERC20
# który został wdrożony podczas tworzenia kontraktu DEX
export TOKEN=$(cast call $DEX "token()(address)" --rpc-url $RPC_URL)

# wywołaj funkcję approve tokena
# zatwierdź adres dex jako wydającego
# oraz ile twoich tokenów może on wydać
cast send $TOKEN "approve(address,uint256)" $DEX 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY
```

Następnie, gdy wywoływana jest funkcja sprzedaży, sprawdzimy, czy transfer z adresu wywołującego na adres kontraktu zakończył się pomyślnie, a następnie odeślemy ether z powrotem na adres wywołującego. Ether jest wysyłany na końcu, po wszystkich sprawdzeniach i zmianach stanu, zgodnie ze [wzorcem checks-effects-interactions](https://docs.soliditylang.org/en/latest/security-considerations.html#use-the-checks-effects-interactions-pattern). Wysyłamy go za pomocą niskopoziomowego `call` i sprawdzamy, czy się powiodło, ponieważ `transfer` jest przestarzałe w nowszych wersjach Solidity.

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

Z Foundry wymiana zwrotna wygląda tak:

```sh
cast send $DEX "sell(uint256)" 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# sprawdź salda drugiego konta
export ACCOUNT2=$(cast wallet address --private-key $ACCOUNT2_KEY)
cast call $TOKEN "balanceOf(address)(uint256)" $ACCOUNT2 --rpc-url $RPC_URL
cast balance $ACCOUNT2 --ether --rpc-url $RPC_URL
```

Jeśli wszystko działa, powinieneś zobaczyć 2 zdarzenia (`Transfer` i `Sold`) w transakcji oraz zaktualizowane saldo tokenów i saldo etheru.

![Dwa zdarzenia w transakcji: Transfer i Sold](./transfer-and-sold-events.png)

<Divider />

Z tego samouczka dowiedzieliśmy się, jak sprawdzić saldo i limit wydatków tokena ERC-20, a także jak wywołać `Transfer` i `TransferFrom` inteligentnego kontraktu ERC20 za pomocą interfejsu.

Zauważ, że DEX sprawdza `bool` zwracane przez `transfer` i `transferFrom`. Niektóre tokeny w praktyce nie podążają dokładnie za standardem i nie zwracają niczego; gdy twój kontrakt musi współpracować z dowolnymi tokenami ERC-20, użyj wrappera, takiego jak [SafeERC20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) od OpenZeppelin.

Po wykonaniu transakcji możesz użyć biblioteki JavaScript, takiej jak Viem, aby [poczekać na włączenie transakcji do bloku](https://viem.sh/docs/actions/public/waitForTransactionReceipt) i [zdekodować zdarzenia](https://viem.sh/docs/contract/parseEventLogs) wygenerowane przez transfery tokenów lub jakiekolwiek inne zdarzenia, o ile posiadasz ABI. Zobacz także [rejestrowanie danych z inteligentnych kontraktów za pomocą zdarzeń](/developers/tutorials/logging-events-smart-contracts/).

Oto kompletny kod dla tego samouczka:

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
