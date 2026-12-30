---
title: Transfers und Genehmigung von ERC-20-Token aus einem Solidity-Smart-Contract
description: Erstellen Sie einen DEX-Smart-Contract, der ERC-20-Token-Transfers und -Genehmigungen mit Solidity abwickelt.
author: "jdourlens"
tags: ["Smart Contracts", "Token", "Solidity", "erc-20"]
skill: intermediate
breadcrumb: ERC-20-Transfers
lang: de
published: 2020-04-07
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

Im vorherigen Tutorial haben wir [die Anatomie eines ERC-20-Tokens in Solidity](/developers/tutorials/erc20-annotated-code/) auf der Ethereum-Blockchain untersucht. In diesem Artikel werden wir sehen, wie wir einen Smart Contract verwenden können, um mit einem Token unter Verwendung der Sprache Solidity zu interagieren.

Für diesen Smart Contract werden wir eine echte Dummy-Dezentrale Börse (DEX) erstellen, an der ein Benutzer Ether gegen unseren neu bereitgestellten [ERC-20-Token](/developers/docs/standards/tokens/erc-20/) tauschen kann.

Für dieses Tutorial verwenden wir eine minimale ERC-20-Implementierung als Basis. Unsere DEX wird in ihrem Konstruktor eine Instanz des Vertrags instanziieren und folgende Operationen ausführen:

- Tausch von Token gegen Ether
- Tausch von Ether gegen Token

Wir beginnen unseren Code für die Dezentrale Börse, indem wir unsere einfache ERC20-Codebasis hinzufügen:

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

Unser neuer DEX-Smart-Contract wird den ERC-20 bereitstellen und den gesamten Bestand erhalten:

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

Wir haben nun also unsere DEX und sie verfügt über die gesamte verfügbare Token-Reserve. Der Vertrag hat zwei Funktionen:

- `buy`: Der Benutzer kann Ether senden und im Austausch Token erhalten
- `sell`: Der Benutzer kann sich entscheiden, Token zu senden, um Ether zurückzuerhalten

## Die Kauf-Funktion {#the-buy-function}

Lassen Sie uns die Kauf-Funktion programmieren. Wir müssen zuerst die Menge an Ether überprüfen, die die Nachricht enthält, und verifizieren, dass der Vertrag genügend Token besitzt und dass die Nachricht etwas Ether enthält. Wenn der Vertrag genügend Token besitzt, sendet er die Anzahl der Token an den Benutzer und löst das Ereignis `Bought` aus.

Beachten Sie, dass, wenn wir im Fehlerfall die Require-Anweisung aufrufen, der gesendete Ether direkt rückgängig gemacht und dem Benutzer zurückgegeben wird.

Um die Dinge einfach zu halten, tauschen wir 1 Token-Basiseinheit gegen 1 Wei. Da der Token wie Ether 18 Dezimalstellen hat, kauft man mit dem Senden von 1 Ether genau 1 Token.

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

Für den Fall, dass der Kauf erfolgreich ist, sollten wir zwei Ereignisse in der Transaktion sehen: Das Token-Ereignis `Transfer` und das Ereignis `Bought`.

![Zwei Ereignisse in der Transaktion: Transfer und Bought](./transfer-and-bought-events.png)

## Die Verkaufs-Funktion {#the-sell-function}

Die für den Verkauf verantwortliche Funktion erfordert zunächst, dass der Benutzer den Betrag genehmigt hat, indem er zuvor die Funktion approve aufruft. Die Genehmigung des Transfers erfordert, dass der von der DEX instanziierte ERC20Basic-Token vom Benutzer aufgerufen wird. Dies kann erreicht werden, indem zuerst die Funktion `token()` des DEX-Vertrags aufgerufen wird, um die Adresse abzurufen, an der die DEX den ERC20Basic-Vertrag namens `token` bereitgestellt hat. Dann rufen wir dessen Funktion `approve` auf. Danach sind wir in der Lage, die Funktion `sell` der DEX aufzurufen und unsere Token wieder in Ether zu tauschen.

Kopieren Sie in Remix die von `token()` zurückgegebene Adresse, wählen Sie `ERC20Basic` in der Vertragsliste des Panels „Deploy & Run“ aus, fügen Sie die Adresse in **At Address** ein und rufen Sie von dort `approve` auf. Über die Befehlszeile können Sie dasselbe mit [Foundry](https://getfoundry.sh/introduction/installation) tun: Speichern Sie den vollständigen Code am Ende dieses Tutorials als `src/DEX.sol` in einem neuen Projekt (`forge init dex`) und starten Sie dann eine lokale Entwicklungs-Chain in einem separaten Terminal:

```sh
anvil
```

Anvil gibt eine Liste von finanzierten Testkonten und deren privaten Schlüsseln aus. Verwenden Sie zwei davon, um die DEX bereitzustellen, Token zu kaufen und der DEX zu genehmigen, diese auszugeben:

```sh
export RPC_URL=http://127.0.0.1:8545
export ACCOUNT1_KEY=<private key (0) printed by anvil>
export ACCOUNT2_KEY=<private key (1) printed by anvil>

# die DEX bereitstellen
forge create src/DEX.sol:DEX --rpc-url $RPC_URL --private-key $ACCOUNT1_KEY --broadcast

# die "Deployed to"-Adresse aus der obigen Ausgabe kopieren
export DEX=<DEX contract address>

# die buy-Funktion aufrufen, um Ether gegen Token zu tauschen
# 1ether ist 10^18 Wei, also kauft dies 1 vollen Token
cast send $DEX "buy()" --value 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# die Bereitstellungsadresse für den ERC20-Token abrufen
# der während der Erstellung des DEX-Vertrags bereitgestellt wurde
export TOKEN=$(cast call $DEX "token()(address)" --rpc-url $RPC_URL)

# die approve-Funktion des Tokens aufrufen
# die dex-Adresse als spender genehmigen
# und wie viele Ihrer Token er ausgeben darf
cast send $TOKEN "approve(address,uint256)" $DEX 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY
```

Wenn dann die Verkaufsfunktion aufgerufen wird, prüfen wir, ob der Transfer von der Adresse des Aufrufers zur Vertragsadresse erfolgreich war, und senden dann die Ether an die Adresse des Aufrufers zurück. Der Ether wird zuletzt gesendet, nach allen Überprüfungen und Zustandsänderungen, gemäß dem [Checks-Effects-Interactions-Muster](https://docs.soliditylang.org/en/latest/security-considerations.html#use-the-checks-effects-interactions-pattern). Wir senden ihn mit einem Low-Level-`call` und prüfen, ob es erfolgreich war, da `transfer` in neueren Versionen von Solidity veraltet ist.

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

Mit Foundry sieht der Rücktausch so aus:

```sh
cast send $DEX "sell(uint256)" 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# die Kontostände des zweiten Kontos überprüfen
export ACCOUNT2=$(cast wallet address --private-key $ACCOUNT2_KEY)
cast call $TOKEN "balanceOf(address)(uint256)" $ACCOUNT2 --rpc-url $RPC_URL
cast balance $ACCOUNT2 --ether --rpc-url $RPC_URL
```

Wenn alles funktioniert, sollten Sie 2 Ereignisse (ein `Transfer` und `Sold`) in der Transaktion sehen und Ihr Token-Guthaben sowie Ihr Ether-Guthaben aktualisiert sein.

![Zwei Ereignisse in der Transaktion: Transfer und Sold](./transfer-and-sold-events.png)

<Divider />

In diesem Tutorial haben wir gesehen, wie man das Guthaben und den Freigabebetrag eines ERC-20-Tokens überprüft und wie man `Transfer` und `TransferFrom` eines ERC20-Smart-Contracts über die Schnittstelle aufruft.

Beachten Sie, dass die DEX den von `transfer` und `transferFrom` zurückgegebenen `bool` überprüft. Einige Token in der Praxis folgen dem Standard nicht exakt und geben nichts zurück; wenn Ihr Vertrag mit beliebigen ERC-20-Token funktionieren muss, verwenden Sie einen Wrapper wie [SafeERC20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) von OpenZeppelin.

Sobald Sie eine Transaktion durchführen, können Sie eine JavaScript-Bibliothek wie Viem verwenden, um [darauf zu warten, dass die Transaktion in einen Block aufgenommen wird](https://viem.sh/docs/actions/public/waitForTransactionReceipt), und um die durch Token-Transfers oder andere Ereignisse generierten [Ereignisse zu decodieren](https://viem.sh/docs/contract/parseEventLogs), solange Sie die ABI haben. Siehe auch [Protokollieren von Daten aus Smart Contracts mit Ereignissen](/developers/tutorials/logging-events-smart-contracts/).

Hier ist der vollständige Code für das Tutorial:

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
