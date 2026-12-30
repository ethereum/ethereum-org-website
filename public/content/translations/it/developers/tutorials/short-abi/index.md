---
title: "ABI brevi per l'ottimizzazione dei dati di chiamata"
description: Ottimizzare gli smart contract per gli Optimistic Rollup
author: Ori Pomerantz
lang: it
tags: ["layer 2"]
skill: intermediate
breadcrumb: ABI brevi
published: 2022-04-01
---

## Introduzione {#introduction}

In questo articolo, imparerai a conoscere i [rollup ottimistici](/developers/docs/scaling/optimistic-rollups), il costo delle transazioni su di essi e come questa diversa struttura dei costi ci richieda di ottimizzare per elementi diversi rispetto alla Mainnet di Ethereum.
Imparerai anche come implementare questa ottimizzazione.

### Divulgazione completa {#full-disclosure}

Sono un dipendente a tempo pieno di [Optimism](https://www.optimism.io/), quindi gli esempi in questo articolo verranno eseguiti su Optimism.
Tuttavia, la tecnica spiegata qui dovrebbe funzionare altrettanto bene per altri rollup.

### Terminologia {#terminology}

Quando si discute dei rollup, il termine 'layer 1 (L1)' viene utilizzato per la Mainnet, la rete Ethereum di produzione.
Il termine 'layer 2 (L2)' viene utilizzato per il rollup o qualsiasi altro sistema che si affida al layer 1 per la sicurezza ma esegue la maggior parte della sua elaborazione offchain.

## Come possiamo ridurre ulteriormente il costo delle transazioni su L2? {#how-can-we-further-reduce-the-cost-of-l2-transactions}

I [rollup ottimistici](/developers/docs/scaling/optimistic-rollups) devono conservare un registro di ogni transazione storica in modo che chiunque possa esaminarle e verificare che lo stato attuale sia corretto.
Quando è stato scritto questo articolo, il modo più economico per inserire dati nella Mainnet di Ethereum era scriverli come dati di chiamata.
Questa soluzione è stata scelta sia da [Optimism](https://docs.optimism.io/op-stack/protocol/overview) che da [Arbitrum](https://docs.arbitrum.io/welcome/arbitrum-gentle-introduction).
Dall'aggiornamento Dencun (marzo 2024), i rollup possono invece pubblicare questi dati nei [blob](/roadmap/danksharding/), che sono molto più economici.

### Costo delle transazioni su L2 {#cost-of-l2-transactions}

Il costo delle transazioni su L2 è composto da due componenti:

1. L'elaborazione su L2, che di solito è estremamente economica
2. L'archiviazione su L1, che è legata ai costi del gas della Mainnet

Quando ho scritto questo articolo nel 2022, su Optimism il costo del gas su L2 era di 0,001 [Gwei](/developers/docs/gas/#what-is-gas).
Il costo del gas su L1, d'altra parte, era di circa 40 Gwei.

Un byte di dati di chiamata costa 4 gas (se è zero) o 16 gas (se è qualsiasi altro valore).
Una delle operazioni più costose sull'EVM è la scrittura nello spazio di archiviazione.
Il costo massimo per scrivere una parola di 32 byte nello spazio di archiviazione su L2 è di 22100 gas. All'epoca, questo equivaleva a 22,1 Gwei.
Quindi, se potessimo risparmiare un singolo byte zero di dati di chiamata, saremmo in grado di scrivere circa 200 byte nello spazio di archiviazione e trarne comunque vantaggio.

#### Come sono cambiati i costi su L2 nel 2024 {#how-l2-costs-changed-in-2024}

La formula della [commissione per i dati su L1](https://docs.optimism.io/op-stack/transactions/fees#l1-data-fee) dell'OP Stack è cambiata due volte da quando è stato scritto questo articolo:

- Con l'[aggiornamento Ecotone](https://docs.optimism.io/op-stack/transactions/fees#ecotone) (marzo 2024), le catene OP Stack hanno iniziato a pubblicare i dati delle transazioni nei blob, che sono prezzati da una commissione di base del blob separata (e di solito molto più bassa).
- Con l'[aggiornamento Fjord](https://docs.optimism.io/op-stack/transactions/fees#fjord) (luglio 2024), la commissione per i dati su L1 si basa su una stima della dimensione della transazione dopo la compressione [FastLZ](https://github.com/ariya/FastLZ), con un minimo di 100 byte per transazione ([vedi le specifiche](https://specs.optimism.io/protocol/fjord/exec-engine.html)).

Questo cambia l'analisi nel resto di questo articolo in tre modi:

1. I byte zero si comprimono bene, quindi sono quasi gratuiti.
   Le cifre di 4 e 16 gas per byte riportate di seguito rappresentano il costo dei dati di chiamata su L1, non ciò che si paga oggi per i dati delle transazioni su una catena OP Stack.
2. Al di sotto del minimo di 100 byte, dati di chiamata più brevi non fanno risparmiare nulla.
   Ad esempio, nell'ottobre 2026 sulla Mainnet di OP un `transfer` ERC-20 standard (68 byte di dati di chiamata) e la versione breve di 23 byte in questo articolo avrebbero pagato esattamente la stessa commissione per i dati su L1, il minimo, circa 1 Gwei (10<sup>-9</sup> ETH).
3. Poiché lo spazio dei blob è economico, la commissione di esecuzione su L2 è ora spesso maggiore della commissione per i dati su L1.
   A un prezzo del gas su L2 di 0,001 Gwei, 1000 gas costano 1 Gwei, lo stesso dell'intera commissione per i dati su L1, quindi il gas di esecuzione aggiuntivo per passare attraverso un contratto proxy può costare più dei byte che fa risparmiare.

Il principio è ancora valido: meno byte compressi significano una commissione per i dati su L1 inferiore.
Le ABI brevi hanno più senso per le transazioni con molti dati che non si comprimono bene, e su catene o in momenti in cui i dati su L1 sono costosi.
Per vedere quanto pagherebbe una transazione specifica, chiama `getL1Fee` sul [predeploy `GasPriceOracle`](https://specs.optimism.io/protocol/predeploys.html#gaspriceoracle) con la transazione non firmata.
Ad esempio, utilizzando `cast` di [Foundry](https://getfoundry.sh/introduction/installation/):

```sh
TX=$(cast mktx --raw-unsigned --from <your address> --chain 10 --nonce 0 --gas-limit 100000 \
  --priority-gas-price 1000000 --gas-price 1000000 <destination address> <calldata>)
cast call 0x420000000000000000000000000000000000000F "getL1Fee(bytes)(uint256)" $TX --rpc-url https://mainnet.optimism.io
```

Il risultato è in Wei.

### L'ABI {#the-abi}

La stragrande maggioranza delle transazioni accede a un contratto da un account di proprietà esterna (EOA).
La maggior parte dei contratti è scritta in Solidity e interpreta il proprio campo dati in base all'[Interfaccia binaria dell'applicazione (ABI)](https://docs.soliditylang.org/en/latest/abi-spec.html#formal-specification-of-the-encoding).

Tuttavia, l'ABI è stata progettata per L1, dove un byte di dati di chiamata costa all'incirca quanto quattro operazioni aritmetiche, non per L2 dove (ai prezzi del 2022) un byte di dati di chiamata costa più di mille operazioni aritmetiche.
I dati di chiamata sono divisi in questo modo:

| Sezione | Lunghezza | Byte | Byte sprecati | Gas sprecato | Byte necessari | Gas necessario |
| ------------------- | -----: | ----: | -----------: | ---------: | --------------: | ------------: |
| Selettore di funzione | 4 | 0-3 | 3 | 48 | 1 | 16 |
| Zeri | 12 | 4-15 | 12 | 48 | 0 | 0 |
| Indirizzo di destinazione | 20 | 16-35 | 0 | 0 | 20 | 320 |
| Importo | 32 | 36-67 | 17 | 68 | 15 | 240 |
| Totale | 68 | | | 164 | | 576 |

Spiegazione:

- **Selettore di funzione**: Il contratto ha meno di 256 funzioni, quindi possiamo distinguerle con un singolo byte.
  Questi byte sono in genere diversi da zero e pertanto [costano sedici gas](https://eips.ethereum.org/EIPS/eip-2028).
- **Zeri**: Questi byte sono sempre zero perché un indirizzo di venti byte non richiede una parola di trentadue byte per contenerlo.
  I byte che contengono zero costano quattro gas ([vedi lo yellow paper](https://ethereum.github.io/yellowpaper/paper.pdf), Appendice G,
  p. 27, il valore per `G`<sub>`txdatazero`</sub>).
- **Importo**: Se supponiamo che in questo contratto `decimals` sia diciotto (il valore normale) e l'importo massimo di token che trasferiremo sarà 10<sup>18</sup>, otteniamo un importo massimo di 10<sup>36</sup>.
  256<sup>15</sup> &gt; 10<sup>36</sup>, quindi quindici byte sono sufficienti.

Uno spreco di 164 gas su L1 è normalmente trascurabile. Una transazione costa almeno [21.000 gas](https://yakkomajuri.medium.com/blockchain-definition-of-the-week-ethereum-gas-2f976af774ed), quindi uno 0,8% in più non ha importanza.
Tuttavia, su L2 nel 2022, le cose erano diverse. Quasi l'intero costo della transazione era dovuto alla sua scrittura su L1.
Oltre ai dati di chiamata della transazione, ci sono 109 byte di intestazione della transazione (indirizzo di destinazione, firma, ecc.).
Il costo totale è quindi `109*16+576+164=2484`, e ne stiamo sprecando circa il 6,6%.

## Ridurre i costi quando non si controlla la destinazione {#reducing-costs-when-you-dont-control-the-destination}

Supponendo che tu non abbia il controllo sul contratto di destinazione, puoi comunque utilizzare una soluzione simile a [questa](https://github.com/qbzzt/ethereum.org-20220330-shortABI).

Per eseguirla, hai bisogno di [Node.js](https://nodejs.org/) e git:

```sh
git clone https://github.com/qbzzt/ethereum.org-20220330-shortABI.git
cd ethereum.org-20220330-shortABI
npm install
npx hardhat test
```

Il test distribuisce i contratti sulla rete locale integrata di Hardhat, quindi non hai bisogno di alcun ETH.
Il repository utilizza Hardhat 2.9, quindi sulle versioni attuali di Node.js avvisa che la tua versione di Node.js non è supportata, ma il test viene comunque superato.

Esaminiamo i file rilevanti.

### Token.sol {#token-sol}

[Questo è il contratto di destinazione](https://github.com/qbzzt/ethereum.org-20220330-shortABI/blob/master/contracts/Token.sol).
È un contratto ERC-20 standard, con una funzionalità aggiuntiva.
Questa funzione `faucet` consente a qualsiasi utente di ottenere dei token da utilizzare.
Renderebbe inutile un contratto ERC-20 di produzione, ma semplifica la vita quando un ERC-20 esiste solo per facilitare i test.

```solidity
    /**
     * @dev Dà al chiamante 1000 token con cui giocare
     */
    function faucet() external {
        _mint(msg.sender, 1000);
    }   // function faucet
```

### CalldataInterpreter.sol {#calldatainterpreter-sol}

[Questo è il contratto che le transazioni dovrebbero chiamare con dati di chiamata più brevi](https://github.com/qbzzt/ethereum.org-20220330-shortABI/blob/master/contracts/CalldataInterpreter.sol).
Esaminiamolo riga per riga.

```solidity
//SPDX-License-Identifier: Unlicense
pragma solidity ^0.8.0;


import { OrisUselessToken } from "./Token.sol";
```

Abbiamo bisogno della funzione del token per sapere come chiamarla.

```solidity
contract CalldataInterpreter {

    OrisUselessToken public immutable token;
```

L'indirizzo del token per il quale siamo un proxy.

```solidity

    /**
     * @dev Specifica l'indirizzo del token
     * @param tokenAddr_ indirizzo del contratto ERC-20
     */
    constructor(
        address tokenAddr_
    )  {
        token = OrisUselessToken(tokenAddr_);
    }   // costruttore
```

L'indirizzo del token è l'unico parametro che dobbiamo specificare.

```solidity
    function calldataVal(uint startByte, uint length)
        private pure returns (uint) {
```

Leggere un valore dai dati di chiamata.

```solidity
        uint _retVal;

        require(length < 0x21,
            "calldataVal length limit is 32 bytes");

        require(length + startByte <= msg.data.length,
            "calldataVal trying to read beyond calldatasize");
```

Caricheremo una singola parola di 32 byte (256 bit) in memoria e rimuoveremo i byte che non fanno parte del campo che desideriamo.
Questo algoritmo non funziona per valori più lunghi di 32 byte e, naturalmente, non possiamo leggere oltre la fine dei dati di chiamata.
Su L1 potrebbe essere necessario saltare questi test per risparmiare sul gas, ma su L2 il gas è estremamente economico, il che consente qualsiasi controllo di integrità ci venga in mente.

```solidity
        assembly {
            _retVal := calldataload(startByte)
        }
```

Avremmo potuto copiare i dati dalla chiamata a `fallback()` (vedi sotto), ma è più semplice utilizzare [Yul](https://docs.soliditylang.org/en/v0.8.12/yul.html), il linguaggio assembly dell'EVM.

Qui utilizziamo [il codice operativo (opcode) CALLDATALOAD](https://www.evm.codes/#35) per leggere i byte da `startByte` a `startByte+31` nello stack.
In generale, la sintassi di un codice operativo (opcode) in Yul è `<opcode name>(<first stack value, if any>,<second stack value, if any>...)`.

```solidity

        _retVal = _retVal >> (256-length*8);
```

Solo i `length` byte più significativi fanno parte del campo, quindi eseguiamo uno [scorrimento a destra](https://en.wikipedia.org/wiki/Logical_shift) per sbarazzarci degli altri valori.
Questo ha l'ulteriore vantaggio di spostare il valore a destra del campo, in modo che sia il valore stesso piuttosto che il valore moltiplicato per 256<sup>qualcosa</sup>.

```solidity

        return _retVal;
    }


    fallback() external {
```

Quando una chiamata a un contratto Solidity non corrisponde a nessuna delle firme delle funzioni, chiama [la funzione `fallback()`](https://docs.soliditylang.org/en/v0.8.12/contracts.html#fallback-function) (supponendo che ce ne sia una).
Nel caso di `CalldataInterpreter`, _qualsiasi_ chiamata arriva qui perché non ci sono altre funzioni `external` o `public`.

```solidity
        uint _func;

        _func = calldataVal(0, 1);
```

Leggi il primo byte dei dati di chiamata, che ci indica la funzione.
Ci sono due motivi per cui una funzione non sarebbe disponibile qui:

1. Le funzioni che sono `pure` o `view` non cambiano lo stato e non costano gas (se chiamate offchain).
   Non ha senso cercare di ridurre il loro costo in gas.
2. Le funzioni che si basano su [`msg.sender`](https://docs.soliditylang.org/en/v0.8.12/units-and-global-variables.html#block-and-transaction-properties).
   Il valore di `msg.sender` sarà l'indirizzo di `CalldataInterpreter`, non il chiamante.

Sfortunatamente, [guardando le specifiche ERC-20](https://eips.ethereum.org/EIPS/eip-20), questo lascia solo una funzione standard, `transfer` (perché possiamo chiamare `transferFrom`).
Il nostro token di test ha anche `faucet`, che possiamo supportare perché possiamo trasferire i token a chiunque ci abbia chiamato.

```solidity

        // Chiama i metodi di modifica dello stato del token usando
        // informazioni dai dati di chiamata

        // faucet
        if (_func == 1) {
```

Una chiamata a `faucet()`, che non ha parametri.

```solidity
            token.faucet();
            token.transfer(msg.sender,
                token.balanceOf(address(this)));
        }
```

Dopo aver chiamato `token.faucet()` otteniamo dei token. Tuttavia, come contratto proxy, non abbiamo **bisogno** di token.
L'EOA (account di proprietà esterna) o il contratto che ci ha chiamato ne ha bisogno.
Quindi trasferiamo tutti i nostri token a chiunque ci abbia chiamato.

```solidity
        // trasferimento (supponiamo di avere un'autorizzazione di spesa per esso)
        if (_func == 2) {
```

Il trasferimento di token richiede due parametri: l'indirizzo di destinazione e l'importo.

```solidity
            token.transferFrom(
                msg.sender,
```

Consentiamo ai chiamanti di trasferire solo i token che possiedono

```solidity
                address(uint160(calldataVal(1, 20))),
```

L'indirizzo di destinazione inizia al byte #1 (il byte #0 è la funzione).
Essendo un indirizzo, è lungo 20 byte.

```solidity
                calldataVal(21, 2)
```

Per questo particolare contratto supponiamo che il numero massimo di token che chiunque vorrebbe trasferire rientri in due byte (meno di 65536).

```solidity
            );
        }
```

Nel complesso, un trasferimento richiede 23 byte di dati di chiamata:

| Sezione | Lunghezza | Byte |
| ------------------- | -----: | ----: |
| Selettore di funzione | 1 | 0 |
| Indirizzo di destinazione | 20 | 1-20 |
| Importo | 2 | 21-22 |

```solidity
    }   // fallback

}       // contratto CalldataInterpreter
```

### test.js {#test-js}

[Questo unit test in JavaScript](https://github.com/qbzzt/ethereum.org-20220330-shortABI/blob/master/test/test.js) ci mostra come utilizzare questo meccanismo (e come verificare che funzioni correttamente).
Darò per scontato che tu conosca [chai](https://www.chaijs.com/) ed [ethers](https://docs.ethers.org/v5/) e spiegherò solo le parti che si applicano specificamente al contratto.

```js
const { expect } = require("chai");

describe("CalldataInterpreter", function () {
  it("Should let us use tokens", async function () {
    const Token = await ethers.getContractFactory("OrisUselessToken")
    const token = await Token.deploy()
    await token.deployed()
    console.log("Token addr:", token.address)

    const Cdi = await ethers.getContractFactory("CalldataInterpreter")
    const cdi = await Cdi.deploy(token.address)
    await cdi.deployed()
    console.log("CalldataInterpreter addr:", cdi.address)

    const signer = await ethers.getSigner()
```

Iniziamo distribuendo entrambi i contratti.

```javascript
    // Ottieni token con cui giocare
    const faucetTx = {
```

Non possiamo usare le funzioni di alto livello che useremmo normalmente (come `token.faucet()`) per creare transazioni, perché non seguiamo l'ABI.
Invece, dobbiamo costruire la transazione noi stessi e poi inviarla.

```javascript
      to: cdi.address,
      data: "0x01"
```

Ci sono due parametri che dobbiamo fornire per la transazione:

1. `to`, l'indirizzo di destinazione.
   Questo è il contratto dell'interprete dei dati di chiamata.
2. `data`, i dati di chiamata da inviare.
   Nel caso di una chiamata al faucet, i dati sono un singolo byte, `0x01`.

```javascript

    }
    await (await signer.sendTransaction(faucetTx)).wait()
```

Chiamiamo [il metodo `sendTransaction` del firmatario](https://docs.ethers.org/v5/api/signer/#Signer-sendTransaction) perché abbiamo già specificato la destinazione (`faucetTx.to`) e abbiamo bisogno che la transazione sia firmata.

```javascript
// Verifica che il faucet fornisca i token correttamente
expect(await token.balanceOf(signer.address)).to.equal(1000)
```

Qui verifichiamo il saldo.
Non c'è bisogno di risparmiare gas sulle funzioni `view`, quindi le eseguiamo normalmente.

```javascript
// Dai al CDI un'autorizzazione di spesa (le approvazioni non possono essere passate tramite proxy)
const approveTX = await token.approve(cdi.address, 10000)
await approveTX.wait()
expect(await token.allowance(signer.address, cdi.address)).to.equal(10000)
```

Fornire all'interprete dei dati di chiamata un'autorizzazione di spesa per poter effettuare trasferimenti.

```javascript
// Trasferisci token
const destAddr = "0xf5a6ead936fb47f342bb63e676479bddf26ebe1d"
const transferTx = {
  to: cdi.address,
  data: "0x02" + destAddr.slice(2, 42) + "0100",
}
```

Creare una transazione di trasferimento. Il primo byte è "0x02", seguito dall'indirizzo di destinazione e infine dall'importo (0x0100, che è 256 in decimale).

```javascript
    await (await signer.sendTransaction(transferTx)).wait()

    // Verifica che abbiamo 256 token in meno
    expect (await token.balanceOf(signer.address)).to.equal(1000-256)

    // E che la nostra destinazione li abbia ricevuti
    expect (await token.balanceOf(destAddr)).to.equal(256)
  })    // it
})      // describe
```

## Ridurre il costo quando si controlla il contratto di destinazione {#reducing-the-cost-when-you-do-control-the-destination-contract}

Se hai il controllo sul contratto di destinazione, puoi creare funzioni che bypassano i controlli di `msg.sender` perché si fidano dell'interprete dei dati di chiamata.
[Puoi vedere un esempio di come funziona qui, nel ramo `control-contract`](https://github.com/qbzzt/ethereum.org-20220330-shortABI/tree/control-contract).
Per eseguirlo, passa a quel ramo nel repository che hai clonato in precedenza ed esegui di nuovo il test:

```sh
git checkout control-contract
npx hardhat test
```

Se il contratto rispondesse solo a transazioni esterne, potremmo cavarcela con un solo contratto.
Tuttavia, ciò interromperebbe la [componibilità](/developers/docs/smart-contracts/composability/).
È molto meglio avere un contratto che risponde alle normali chiamate ERC-20 e un altro contratto che risponde alle transazioni con dati di chiamata brevi.

### Token.sol {#token-sol-2}

In questo esempio possiamo modificare `Token.sol`.
Questo ci consente di avere una serie di funzioni che solo il proxy può chiamare.
Ecco le nuove parti:

```solidity
    // L'unico indirizzo autorizzato a specificare l'indirizzo del CalldataInterpreter
    address owner;

    // L'indirizzo del CalldataInterpreter
    address proxy = address(0);
```

Il contratto ERC-20 deve conoscere l'identità del proxy autorizzato.
Tuttavia, non possiamo impostare questa variabile nel costruttore, perché non ne conosciamo ancora il valore.
Questo contratto viene istanziato per primo perché il proxy si aspetta l'indirizzo del token nel suo costruttore.

```solidity
    /**
     * @dev Chiama il costruttore ERC-20.
     */
    constructor(
    ) ERC20("Oris useless token-2", "OUT-2") {
        owner = msg.sender;
    }
```

L'indirizzo del creatore (chiamato `owner`) è memorizzato qui perché è l'unico indirizzo autorizzato a impostare il proxy.

```solidity
    /**
     * @dev imposta l'indirizzo per il proxy (il CalldataInterpreter).
     * Può essere chiamato solo una volta dal proprietario
     */
    function setProxy(address _proxy) external {
        require(msg.sender == owner, "Can only be called by owner");
        require(proxy == address(0), "Proxy is already set");

        proxy = _proxy;
    }    // function setProxy
```

Il proxy ha un accesso privilegiato, perché può bypassare i controlli di sicurezza.
Per assicurarci di poterci fidare del proxy, permettiamo solo a `owner` di chiamare questa funzione, e solo una volta.
Una volta che `proxy` ha un valore reale (non zero), quel valore non può cambiare, quindi anche se il proprietario decide di diventare disonesto, o la sua frase mnemonica viene rivelata, siamo comunque al sicuro.

```solidity
    /**
     * @dev Alcune funzioni possono essere chiamate solo dal proxy.
     */
    modifier onlyProxy {
```

Questa è una [funzione `modifier`](https://www.tutorialspoint.com/solidity/solidity_function_modifiers.htm), modifica il modo in cui funzionano le altre funzioni.

```solidity
      require(msg.sender == proxy);
```

Innanzitutto, verifica che siamo stati chiamati dal proxy e da nessun altro.
In caso contrario, `revert`.

```solidity
      _;
    }
```

In tal caso, esegui la funzione che modifichiamo.

```solidity
   /* Funzioni che consentono al proxy di fare effettivamente da proxy per gli account */

    function transferProxy(address from, address to, uint256 amount)
        public virtual onlyProxy() returns (bool)
    {
        _transfer(from, to, amount);
        return true;
    }

    function approveProxy(address from, address spender, uint256 amount)
        public virtual onlyProxy() returns (bool)
    {
        _approve(from, spender, amount);
        return true;
    }

    function transferFromProxy(
        address spender,
        address from,
        address to,
        uint256 amount
    ) public virtual onlyProxy() returns (bool)
    {
        _spendAllowance(from, spender, amount);
        _transfer(from, to, amount);
        return true;
    }
```

Queste sono tre operazioni che normalmente richiedono che il messaggio provenga direttamente dall'entità che trasferisce i token o che approva un'autorizzazione di spesa.
Qui abbiamo una versione proxy di queste operazioni che:

1. È modificata da `onlyProxy()` in modo che a nessun altro sia consentito controllarle.
2. Ottiene l'indirizzo che normalmente sarebbe `msg.sender` come parametro aggiuntivo.

### CalldataInterpreter.sol {#calldatainterpreter-sol-2}

L'interprete dei dati di chiamata è quasi identico a quello precedente, tranne per il fatto che le funzioni proxy ricevono un parametro `msg.sender` e non c'è bisogno di un'autorizzazione di spesa per `transfer`.

```solidity
        // trasferimento (nessun bisogno di autorizzazione di spesa)
        if (_func == 2) {
            token.transferProxy(
                msg.sender,
                address(uint160(calldataVal(1, 20))),
                calldataVal(21, 2)
            );
        }

        // approve
        if (_func == 3) {
            token.approveProxy(
                msg.sender,
                address(uint160(calldataVal(1, 20))),
                calldataVal(21, 2)
            );
        }

        // transferFrom
        if (_func == 4) {
            token.transferFromProxy(
                msg.sender,
                address(uint160(calldataVal( 1, 20))),
                address(uint160(calldataVal(21, 20))),
                calldataVal(41, 2)
            );
        }
```

### Test.js {#test-js-2}

Ci sono alcune modifiche tra il codice di test precedente e questo.

```js
const Cdi = await ethers.getContractFactory("CalldataInterpreter")
const cdi = await Cdi.deploy(token.address)
await cdi.deployed()
await token.setProxy(cdi.address)
```

Dobbiamo dire al contratto ERC-20 di quale proxy fidarsi

```js
console.log("CalldataInterpreter addr:", cdi.address)

// Servono due firmatari per verificare le autorizzazioni di spesa
const signers = await ethers.getSigners()
const signer = signers[0]
const poorSigner = signers[1]
```

Per controllare `approve()` e `transferFrom()` abbiamo bisogno di un secondo firmatario.
Lo chiamiamo `poorSigner` perché non ottiene nessuno dei nostri token (deve avere ETH, ovviamente).

```js
// Trasferisci token
const destAddr = "0xf5a6ead936fb47f342bb63e676479bddf26ebe1d"
const transferTx = {
  to: cdi.address,
  data: "0x02" + destAddr.slice(2, 42) + "0100",
}
await (await signer.sendTransaction(transferTx)).wait()
```

Poiché il contratto ERC-20 si fida del proxy (`cdi`), non abbiamo bisogno di un'autorizzazione di spesa per inoltrare i trasferimenti.

```js
// approvazione e transferFrom
const approveTx = {
  to: cdi.address,
  data: "0x03" + poorSigner.address.slice(2, 42) + "00FF",
}
await (await signer.sendTransaction(approveTx)).wait()

const destAddr2 = "0xE1165C689C0c3e9642cA7606F5287e708d846206"

const transferFromTx = {
  to: cdi.address,
  data: "0x04" + signer.address.slice(2, 42) + destAddr2.slice(2, 42) + "00FF",
}
await (await poorSigner.sendTransaction(transferFromTx)).wait()

// Verifica che la combinazione approve / transferFrom sia stata eseguita correttamente
expect(await token.balanceOf(destAddr2)).to.equal(255)
```

Testa le due nuove funzioni.
Nota che `transferFromTx` richiede due parametri di indirizzo: chi fornisce l'autorizzazione di spesa e chi la riceve.

## Conclusione {#conclusion}

Sia [Optimism](https://docs.optimism.io/op-stack/transactions/fees#fjord) che [Arbitrum](https://docs.arbitrum.io/how-arbitrum-works/deep-dives/gas-and-fees) ora comprimono i dati che scrivono su L1 e addebitano ogni transazione in base alla sua dimensione compressa, per ridurre il costo delle transazioni.
Tuttavia, come fornitori di infrastrutture alla ricerca di soluzioni generiche, le nostre capacità sono limitate.
Come sviluppatore di dapp, hai una conoscenza specifica dell'applicazione, che ti consente di ottimizzare i tuoi dati di chiamata molto meglio di quanto potremmo fare noi in una soluzione generica.
Speriamo che questo articolo ti aiuti a trovare la soluzione ideale per le tue esigenze.

[Vedi qui per altri miei lavori](https://cryptodocguy.pro/).

