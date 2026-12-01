---
title: Trasferimenti e approvazione di token ERC-20 da uno smart contract in Solidity
description: Crea uno smart contract per un DEX che gestisce i trasferimenti e le approvazioni di token ERC-20 usando Solidity.
author: "jdourlens"
tags: ["smart contract", "token", "Solidity", "erc-20"]
skill: intermediate
breadcrumb: Trasferimenti ERC-20
lang: it
published: 2020-04-07
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

Nel tutorial precedente abbiamo studiato [l'anatomia di un token ERC-20 in Solidity](/developers/tutorials/erc20-annotated-code/) sulla blockchain di Ethereum. In questo articolo vedremo come possiamo usare uno smart contract per interagire con un token usando il linguaggio Solidity.

Per questo smart contract, creeremo un vero e proprio exchange decentralizzato fittizio in cui un utente può scambiare ether per il nostro [token ERC-20](/developers/docs/standards/tokens/erc-20/) appena distribuito.

Per questo tutorial useremo un'implementazione ERC-20 minima come base. Il nostro DEX istanzierà un'istanza del contratto nel suo costruttore ed eseguirà le operazioni di:

- scambio di token in ether
- scambio di ether in token

Inizieremo il codice del nostro exchange decentralizzato aggiungendo la nostra semplice base di codice ERC20:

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

Il nostro nuovo smart contract del DEX distribuirà l'ERC-20 e otterrà l'intera fornitura:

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

Quindi ora abbiamo il nostro DEX e ha tutta la riserva di token disponibile. Il contratto ha due funzioni:

- `buy`: l'utente può inviare ether e ottenere token in cambio
- `sell`: l'utente può decidere di inviare token per riavere ether

## La funzione di acquisto {#the-buy-function}

Scriviamo il codice della funzione di acquisto. Per prima cosa dovremo controllare la quantità di ether che il messaggio contiene e verificare che il contratto possieda abbastanza token e che il messaggio contenga degli ether. Se il contratto possiede abbastanza token, invierà il numero di token all'utente ed emetterà l'evento `Bought`.

Nota che se chiamiamo la funzione require in caso di errore, gli ether inviati verranno direttamente ripristinati e restituiti all'utente.

Per mantenere le cose semplici, scambiamo 1 unità base del token per 1 Wei. Poiché il token ha 18 decimali, come l'ether, inviando 1 ether si acquista esattamente 1 token.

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

Nel caso in cui l'acquisto vada a buon fine dovremmo vedere due eventi nella transazione: il `Transfer` del token e l'evento `Bought`.

![Due eventi nella transazione: Transfer e Bought](./transfer-and-bought-events.png)

## La funzione di vendita {#the-sell-function}

La funzione responsabile della vendita richiederà prima che l'utente abbia approvato l'importo chiamando in anticipo la funzione approve. L'approvazione del trasferimento richiede che il token ERC20Basic istanziato dal DEX venga chiamato dall'utente. Questo può essere ottenuto chiamando prima la funzione `token()` del contratto del DEX per recuperare l'indirizzo in cui il DEX ha distribuito il contratto ERC20Basic chiamato `token`. Quindi chiamiamo la sua funzione `approve`. Dopodiché, siamo in grado di chiamare la funzione `sell` del DEX ed eseguire lo swap dei nostri token per riavere ether.

In Remix, copia l'indirizzo restituito da `token()`, seleziona `ERC20Basic` nell'elenco dei contratti del pannello Deploy & Run, incolla l'indirizzo in **At Address** e chiama `approve` da lì. Dalla riga di comando, puoi fare lo stesso con [Foundry](https://getfoundry.sh/introduction/installation): salva il codice completo alla fine di questo tutorial come `src/DEX.sol` in un nuovo progetto (`forge init dex`), quindi avvia una catena di sviluppo locale in un terminale separato:

```sh
anvil
```

Anvil stampa un elenco di account di test finanziati e le loro chiavi private. Usane due per distribuire il DEX, acquistare token e approvare il DEX per spenderli:

```sh
export RPC_URL=http://127.0.0.1:8545
export ACCOUNT1_KEY=<private key (0) printed by anvil>
export ACCOUNT2_KEY=<private key (1) printed by anvil>

# distribuisci il DEX
forge create src/DEX.sol:DEX --rpc-url $RPC_URL --private-key $ACCOUNT1_KEY --broadcast

# copia l'indirizzo "Deployed to" dall'output precedente
export DEX=<DEX contract address>

# chiama la funzione buy per fare lo swap di ether in token
# 1ether è 10^18 Wei, quindi questo compra 1 token intero
cast send $DEX "buy()" --value 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# ottieni l'indirizzo di distribuzione per il token ERC-20
# che è stato distribuito durante la creazione del contratto DEX
export TOKEN=$(cast call $DEX "token()(address)" --rpc-url $RPC_URL)

# chiama la funzione approve del token
# approva l'indirizzo del DEX come spender
# e quanti dei tuoi token è autorizzato a spendere
cast send $TOKEN "approve(address,uint256)" $DEX 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY
```

Quindi, quando viene chiamata la funzione di vendita, controlleremo se il trasferimento dall'indirizzo del chiamante all'indirizzo del contratto è andato a buon fine e poi invieremo gli ether all'indirizzo del chiamante. L'ether viene inviato per ultimo, dopo tutti i controlli e le modifiche di stato, seguendo il [pattern checks-effects-interactions](https://docs.soliditylang.org/en/latest/security-considerations.html#use-the-checks-effects-interactions-pattern). Lo inviamo con una `call` di basso livello e controlliamo che abbia avuto successo, poiché `transfer` è deprecato nelle versioni recenti di Solidity.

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

Con Foundry, lo swap inverso è simile a questo:

```sh
cast send $DEX "sell(uint256)" 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# controlla i saldi del secondo account
export ACCOUNT2=$(cast wallet address --private-key $ACCOUNT2_KEY)
cast call $TOKEN "balanceOf(address)(uint256)" $ACCOUNT2 --rpc-url $RPC_URL
cast balance $ACCOUNT2 --ether --rpc-url $RPC_URL
```

Se tutto funziona, dovresti vedere 2 eventi (un `Transfer` e `Sold`) nella transazione e il saldo del tuo token e il saldo dei tuoi ether aggiornati.

![Due eventi nella transazione: Transfer e Sold](./transfer-and-sold-events.png)

<Divider />

Da questo tutorial abbiamo visto come controllare il saldo e l'autorizzazione di spesa di un token ERC-20 e anche come chiamare `Transfer` e `TransferFrom` di uno smart contract ERC20 usando l'interfaccia.

Nota che il DEX controlla il `bool` restituito da `transfer` e `transferFrom`. Alcuni token nella pratica non seguono esattamente lo standard e non restituiscono nulla; quando il tuo contratto deve funzionare con token ERC-20 arbitrari, usa un wrapper come [SafeERC20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) di OpenZeppelin.

Una volta effettuata una transazione, puoi usare una libreria JavaScript come Viem per [attendere che la transazione venga inclusa in un blocco](https://viem.sh/docs/actions/public/waitForTransactionReceipt) e per [decodificare gli eventi](https://viem.sh/docs/contract/parseEventLogs) generati dai trasferimenti di token o da qualsiasi altro evento, a patto di avere l'ABI. Vedi anche [registrare i dati dagli smart contract con gli eventi](/developers/tutorials/logging-events-smart-contracts/).

Ecco il codice completo per il tutorial:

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
