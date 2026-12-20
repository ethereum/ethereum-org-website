---
title: "Prove di Merkle per l'integrità dei dati offline"
description: "Garantire l'integrità dei dati onchain per i dati che sono archiviati, per lo più, offchain"
author: Ori Pomerantz
tags: ["archiviazione"]
skill: advanced
breadcrumb: Prove di Merkle
lang: it
published: 2021-12-30
---

## Introduzione {#introduction}

Idealmente vorremmo archiviare tutto nello spazio di archiviazione di Ethereum, che è distribuito su migliaia di computer e ha
una disponibilità estremamente elevata (i dati non possono essere censurati) e integrità (i dati non possono essere modificati in modo
non autorizzato), ma l'archiviazione di una parola di 32 byte costa in genere 20.000 gas. A oltre 600 gas per byte, questo è troppo costoso per molti usi.

Per risolvere questo problema, l'ecosistema di Ethereum ha sviluppato [molti modi alternativi per archiviare i dati in modo decentralizzato](/developers/docs/storage/). Di solito comportano un compromesso tra disponibilità
e prezzo. Tuttavia, l'integrità è solitamente garantita.

In questo articolo imparerai **come** garantire l'integrità dei dati senza archiviare i dati sulla blockchain, utilizzando
le [prove di Merkle](https://en.wikipedia.org/wiki/Merkle_tree).

## Come funziona? {#how-does-it-work}

In teoria potremmo semplicemente archiviare l'hash dei dati onchain e inviare tutti i dati nelle transazioni che lo richiedono. Tuttavia, questo è ancora troppo costoso. Un byte di dati in una transazione costa circa 16 gas, o circa 16.000 gas per kilobyte. A circa 16 milioni di gas per megabyte, questo è ancora troppo costoso per molti usi, anche senza il costo aggiuntivo dell'hashing dei dati.

La soluzione è eseguire ripetutamente l'hashing di diversi sottoinsiemi dei dati, in modo che per i dati che non è necessario inviare si possa semplicemente inviare un hash. Lo si fa utilizzando un albero di Merkle, una struttura dati ad albero in cui ogni nodo è un hash dei nodi sottostanti:

<MerkleProofDiagram />

L'hash radice è l'unica parte che deve essere archiviata onchain. Per dimostrare un certo valore, fornisci tutti gli hash che devono essere combinati con esso per ottenere la radice. Ad esempio, per dimostrare `C` fornisci `D`, `H(A-B)` e `H(E-H)`.

## Implementazione {#implementation}

[Il codice di esempio è fornito qui](https://github.com/qbzzt/merkle-proofs-for-offline-data-integrity). Nota che il repository di esempio utilizza una toolchain più vecchia (Hardhat 2, Waffle ed ethers v5). Il codice in questo articolo è stato aggiornato per [ethers v6](https://docs.ethers.org/v6/getting-started/), che è ciò che `npm install ethers` installa oggi.

### Codice offchain {#offchain-code}

In questo articolo utilizziamo JavaScript per i calcoli offchain. La maggior parte delle applicazioni decentralizzate ha il proprio componente offchain in JavaScript.

#### Creazione della radice di Merkle {#creating-the-merkle-root}

Innanzitutto dobbiamo fornire la radice di Merkle alla catena.

```javascript
const ethers = require("ethers")
```

[Utilizziamo la funzione di hash dal pacchetto ethers](https://docs.ethers.org/v6/api/crypto/#keccak256).

```javascript
// I dati grezzi di cui dobbiamo verificare l'integrità. I primi due byte s
// ono un identificatore utente, e gli ultimi due byte la quantità di token che l'
// utente possiede attualmente.
const dataArray = [
  0x0bad0010, 0x60a70020, 0xbeef0030, 0xdead0040, 0xca110050, 0x0e660060,
  0xface0070, 0xbad00080, 0x060d0091,
]
```

La codifica di ogni voce in un singolo intero a 256 bit produce un codice meno leggibile rispetto all'utilizzo di JSON, ad esempio. Tuttavia, questo significa un'elaborazione significativamente inferiore per recuperare i dati nel contratto, quindi costi del gas molto più bassi. [Puoi leggere JSON onchain](https://github.com/chrisdotn/jsmnSol), è solo una cattiva idea se evitabile.

```javascript
// L'array dei valori di hash, come BigInts
const hashArray = dataArray
```

In questo caso i nostri dati sono valori a 256 bit in partenza, quindi non è necessaria alcuna elaborazione. Se utilizziamo una struttura dati più complicata, come le stringhe, dobbiamo assicurarci di eseguire prima l'hashing dei dati per ottenere un array di hash. Nota che questo è anche perché non ci interessa se gli utenti conoscono le informazioni di altri utenti. Altrimenti avremmo dovuto eseguire l'hashing in modo che l'utente 1 non conosca il valore per l'utente 0, l'utente 2 non conosca il valore per l'utente 3, ecc.

```javascript
// Converte tra la stringa che la funzione di hash si aspetta e il
// BigInt che usiamo ovunque altrove.
const hash = (x) =>
  BigInt(ethers.keccak256("0x" + x.toString(16).padStart(64, 0)))
```

La funzione di hash di ethers si aspetta di ricevere una stringa JavaScript con un numero esadecimale, come `0x60A7`, e risponde con un'altra stringa con la stessa struttura. Tuttavia, per il resto del codice è più facile usare `BigInt`, quindi convertiamo in una stringa esadecimale e viceversa.

```javascript
// Hash simmetrico di una coppia così non ci importerà se l'ordine è invertito.
const pairHash = (a, b) => hash(hash(a) ^ hash(b))
```

Questa funzione è simmetrica (hash di a [xor](https://en.wikipedia.org/wiki/Exclusive_or) b). Ciò significa che quando controlliamo la prova di Merkle non dobbiamo preoccuparci se inserire il valore della prova prima o dopo il valore calcolato. Il controllo della prova di Merkle viene eseguito onchain, quindi meno dobbiamo fare lì, meglio è.

Attenzione:
La crittografia è più difficile di quanto sembri.
La versione iniziale di questo articolo aveva la funzione di hash `hash(a^b)`.
Era una **pessima** idea perché significava che se conoscevi i valori legittimi di `a` e `b` potevi usare `b' = a^b^a'` per dimostrare qualsiasi valore `a'` desiderato.
Con questa funzione dovresti calcolare `b'` in modo tale che `hash(a') ^ hash(b')` sia uguale a un valore noto (il ramo successivo sulla strada verso la radice), il che è molto più difficile.

```javascript
// Il valore per indicare che un certo ramo è vuoto, non
// ha un valore
const empty = 0n
```

Quando il numero di valori non è una potenza intera di due, dobbiamo gestire i rami vuoti. Il modo in cui questo programma lo fa è inserire zero come segnaposto.

![Albero di Merkle con rami mancanti](merkle-empty-hash.png)

```javascript
// Calcola un livello superiore dell'albero di un array di hash prendendo l'hash di
// ogni coppia in sequenza
const oneLevelUp = (inputArray) => {
  var result = []
  var inp = [...inputArray] // Per evitare di sovrascrivere l'input

  // Aggiunge un valore vuoto se necessario (abbiamo bisogno che tutte le foglie siano
  // accoppiate)

  if (inp.length % 2 === 1) inp.push(empty)

  for (var i = 0; i < inp.length; i += 2)
    result.push(pairHash(inp[i], inp[i + 1]))

  return result
} // oneLevelUp
```

Questa funzione "sale" di un livello nell'albero di Merkle eseguendo l'hashing delle coppie di valori al livello corrente. Nota che questa non è l'implementazione più efficiente, avremmo potuto evitare di copiare l'input e aggiungere semplicemente `empty` quando appropriato nel ciclo, ma questo codice è ottimizzato per la leggibilità.

```javascript
const getMerkleRoot = (inputArray) => {
  var result

  result = [...inputArray]

  // Risale l'albero finché non c'è un solo valore, ovvero la
  // radice.
  //
  // Se un livello ha un numero dispari di voci il
  // codice in oneLevelUp aggiunge un valore vuoto, quindi se abbiamo, per esempio,
  // 10 foglie avremo 5 rami nel secondo livello, 3
  // rami nel terzo, 2 nel quarto e la radice è il quinto

  while (result.length > 1) result = oneLevelUp(result)

  return result[0]
}
```

Per ottenere la radice, sali finché non rimane un solo valore.

#### Creazione di una prova di Merkle {#creating-a-merkle-proof}

Una prova di Merkle è costituita dai valori di cui eseguire l'hashing insieme al valore da dimostrare per riottenere la radice di Merkle. Il valore da dimostrare è spesso disponibile da altri dati, quindi preferisco fornirlo separatamente piuttosto che come parte del codice.

```javascript
// Una prova di Merkle consiste nel valore della lista di voci con cui fare
// l'hash. Poiché usiamo una funzione di hash simmetrica, non
// abbiamo bisogno della posizione dell'elemento per verificare la prova, solo per crearla
const getMerkleProof = (inputArray, n) => {
    var result = [], currentLayer = [...inputArray], currentN = n

    // Finché non raggiungiamo la cima
    while (currentLayer.length > 1) {
        // Nessun livello di lunghezza dispari
        if (currentLayer.length % 2)
            currentLayer.push(empty)

        result.push(currentN % 2
               // Se currentN è dispari, aggiungi con il valore che lo precede alla prova
            ? currentLayer[currentN-1]
               // Se è pari, aggiungi il valore che lo segue
            : currentLayer[currentN+1])

```

Eseguiamo l'hashing di `(v[0],v[1])`, `(v[2],v[3])`, ecc. Quindi per i valori pari abbiamo bisogno di quello successivo, per i valori dispari di quello precedente.

```javascript
        // Passa al livello successivo superiore
        currentN = Math.floor(currentN/2)
        currentLayer = oneLevelUp(currentLayer)
    } // while currentLayer.length > 1

    return result
} // getMerkleProof
```

### Codice onchain {#onchain-code}

Infine abbiamo il codice che controlla la prova. Il codice onchain è scritto in [Solidity](https://docs.soliditylang.org/en/latest/). L'ottimizzazione è molto più importante qui perché il gas è relativamente costoso.

```solidity
//SPDX-License-Identifier: Public Domain
pragma solidity ^0.8.0;
```

L'ho scritto utilizzando l'[ambiente di sviluppo Hardhat](https://hardhat.org/), che ci consente di avere l'[output della console da Solidity](https://hardhat.org/docs/cookbook/debug-logs) durante lo sviluppo. Il contratto stesso non dipende da Hardhat, quindi puoi compilarlo con qualsiasi toolchain di Solidity.

```solidity
contract MerkleProof {
    uint merkleRoot;

    function getRoot() public view returns (uint) {
      return merkleRoot;
    }

    // Estremamente insicuro, nel codice di produzione l'accesso a
    // questa funzione DEVE ESSERE strettamente limitato, probabilmente a un
    // proprietario
    function setRoot(uint _merkleRoot) external {
      merkleRoot = _merkleRoot;
    }   // setRoot
```

Funzioni set e get per la radice di Merkle. Lasciare che tutti aggiornino la radice di Merkle è una _pessima idea_ in un sistema di produzione. Lo faccio qui per semplicità per il codice di esempio. **Non farlo su un sistema in cui l'integrità dei dati è davvero importante**.

```solidity
    function hash(uint _a) internal pure returns(uint) {
      return uint(keccak256(abi.encode(_a)));
    }

    function pairHash(uint _a, uint _b) internal pure returns(uint) {
      return hash(hash(_a) ^ hash(_b));
    }
```

Questa funzione genera un hash di coppia. È solo la traduzione in Solidity del codice JavaScript per `hash` e `pairHash`.

**Nota:** Questo è un altro caso di ottimizzazione per la leggibilità. In base alla [definizione della funzione](https://docs.soliditylang.org/en/latest/units-and-global-variables.html#mathematical-and-cryptographic-functions), potrebbe essere possibile archiviare i dati come un valore [`bytes32`](https://docs.soliditylang.org/en/latest/types.html#fixed-size-byte-arrays) ed evitare le conversioni.

```solidity
    // Verifica una prova di Merkle
    function verifyProof(uint _value, uint[] calldata _proof)
        public view returns (bool) {
      uint temp = _value;
      uint i;

      for(i=0; i<_proof.length; i++) {
        temp = pairHash(temp, _proof[i]);
      }

      return temp == merkleRoot;
    }

}  // MarkleProof
```

Nella notazione matematica la verifica della prova di Merkle si presenta così: `H(proof_n, H(proof_n-1, H(proof_n-2, ... H(proof_1, H(proof_0, value))...)))`. Questo codice la implementa.

## Le prove di Merkle e i rollup non vanno d'accordo {#merkle-proofs-and-rollups}

Le prove di Merkle non funzionano bene con i [rollup](/developers/docs/scaling/#rollups). Il motivo è che i rollup scrivono tutti i dati della transazione su L1, ma li elaborano su L2. Ogni livello di una prova di Merkle aggiunge un hash di 32 byte ai dati della transazione. Se abbiamo 1024 parole di dati, una prova di Merkle richiede dieci livelli, o 320 byte. Gli hash sembrano casuali, quindi la compressione dei rollup li riduce a malapena.

Da quando l'[EIP-4844](https://eips.ethereum.org/EIPS/eip-4844) ([Proto-Danksharding](/roadmap/danksharding/)) è stato attivato a marzo 2024, i rollup pubblicano i dati delle loro transazioni su L1 in blob, che hanno il proprio mercato delle commissioni e sono molto più economici dei dati di chiamata. Anche così, la pubblicazione dei dati su L1 è solitamente la parte principale del costo di una transazione di rollup, mentre l'elaborazione e l'archiviazione su L2 sono economiche. Ciò significa che su un rollup è spesso più economico scrivere semplicemente i dati nell'archiviazione di L2 (supponendo che possano essere calcolati onchain in partenza, piuttosto che forniti in una transazione) piuttosto che inviare una prova di Merkle con ogni transazione che la utilizza. Il compromesso esatto dipende dal prezzo attuale dello spazio dei blob e del gas di L2, che puoi confrontare su siti come [ETHBEAT](https://ethbeat.org/layer2s/costs).

## Conclusione {#conclusion}

Nella vita reale potresti non implementare mai gli alberi di Merkle da solo. Ci sono librerie ben note e controllate che puoi usare, come il contratto [`MerkleProof`](https://docs.openzeppelin.com/contracts/5.x/api/utils/cryptography#MerkleProof) di OpenZeppelin e la sua libreria JavaScript associata [`@openzeppelin/merkle-tree`](https://github.com/OpenZeppelin/merkle-tree), e in generale è meglio non implementare primitive crittografiche da soli. Ma spero che ora tu capisca meglio le prove di Merkle e possa decidere quando vale la pena usarle.

Nota che mentre le prove di Merkle preservano l'_integrità_, non preservano la _disponibilità_. Sapere che nessun altro può prendere i tuoi asset è una magra consolazione se l'archiviazione dei dati decide di negare l'accesso e non puoi nemmeno costruire un albero di Merkle per accedervi. Quindi gli alberi di Merkle sono usati al meglio con un qualche tipo di archiviazione decentralizzata, come IPFS.

[Vedi qui per altri miei lavori](https://cryptodocguy.pro/).
