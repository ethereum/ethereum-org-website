---
title: "Merkle-Nachweise für die Integrität von Offline-Daten"
description: "Sicherstellung der Datenintegrität Onchain für Daten, die größtenteils offchain gespeichert sind"
author: Ori Pomerantz
tags: ["Speicher"]
skill: advanced
breadcrumb: Merkle-Nachweise
lang: de
published: 2021-12-30
---

## Einführung {#introduction}

Idealerweise würden wir gerne alles im Ethereum-Speicher ablegen, der auf Tausenden von Computern gespeichert ist und eine extrem hohe Verfügbarkeit (die Daten können nicht zensiert werden) sowie Integrität (die Daten können nicht unbefugt geändert werden) aufweist. Das Speichern eines 32-Byte-Wortes kostet jedoch typischerweise 20.000 Gas. Mit über 600 Gas pro Byte ist dies für viele Anwendungsfälle zu teuer.

Um dieses Problem zu lösen, hat das Ethereum-Ökosystem [viele alternative Möglichkeiten entwickelt, Daten dezentral zu speichern](/developers/docs/storage/). Meistens beinhalten sie einen Kompromiss zwischen Verfügbarkeit und Preis. Die Integrität ist jedoch in der Regel gewährleistet.

In diesem Artikel erfahren Sie, **wie** Sie die Datenintegrität sicherstellen können, ohne die Daten auf der Blockchain zu speichern, indem Sie [Merkle-Nachweise](https://en.wikipedia.org/wiki/Merkle_tree) verwenden.

## Wie funktioniert das? {#how-does-it-work}

Theoretisch könnten wir einfach den Hash der Daten Onchain speichern und alle Daten in Transaktionen senden, die sie benötigen. Dies ist jedoch immer noch zu teuer. Ein Byte an Daten für eine Transaktion kostet etwa 16 Gas, also etwa 16.000 Gas pro Kilobyte. Mit etwa 16 Millionen Gas pro Megabyte ist dies für viele Anwendungsfälle immer noch zu teuer, selbst ohne die zusätzlichen Kosten für das Hashing der Daten.

Die Lösung besteht darin, verschiedene Teilmengen der Daten wiederholt zu hashen, sodass Sie für die Daten, die Sie nicht senden müssen, einfach einen Hash senden können. Dies geschieht mithilfe eines Merkle-Baums, einer Baum-Datenstruktur, bei der jeder Knoten ein Hash der darunter liegenden Knoten ist:

<MerkleProofDiagram />

Der Wurzel-Hash ist der einzige Teil, der Onchain gespeichert werden muss. Um einen bestimmten Wert nachzuweisen, stellen Sie alle Hashes bereit, die mit ihm kombiniert werden müssen, um die Wurzel zu erhalten. Um beispielsweise `C` nachzuweisen, stellen Sie `D`, `H(A-B)` und `H(E-H)` bereit.

## Implementierung {#implementation}

[Der Beispielcode wird hier bereitgestellt](https://github.com/qbzzt/merkle-proofs-for-offline-data-integrity). Beachten Sie, dass das Beispiel-Repository eine ältere Toolchain verwendet (Hardhat 2, Waffle und ethers v5). Der Code in diesem Artikel wurde für [ethers v6](https://docs.ethers.org/v6/getting-started/) aktualisiert, was `npm install ethers` heute installiert.

### Offchain-Code {#offchain-code}

In diesem Artikel verwenden wir JavaScript für die Offchain-Berechnungen. Die meisten dezentralen Anwendungen haben ihre Offchain-Komponente in JavaScript.

#### Erstellen der Merkle-Wurzel {#creating-the-merkle-root}

Zuerst müssen wir der Chain die Merkle-Wurzel bereitstellen.

```javascript
const ethers = require("ethers")
```

[Wir verwenden die Hashfunktion aus dem ethers-Paket](https://docs.ethers.org/v6/api/crypto/#keccak256).

```javascript
// Die Rohdaten, deren Integrität wir überprüfen müssen. Die ersten zwei Bytes s
// ind eine Benutzerkennung, und die letzten zwei Bytes die Menge an Token, die der
// Benutzer derzeit besitzt.
const dataArray = [
  0x0bad0010, 0x60a70020, 0xbeef0030, 0xdead0040, 0xca110050, 0x0e660060,
  0xface0070, 0xbad00080, 0x060d0091,
]
```

Das Codieren jedes Eintrags in eine einzelne 256-Bit-Ganzzahl führt zu weniger lesbarem Code als beispielsweise die Verwendung von JSON. Dies bedeutet jedoch deutlich weniger Verarbeitung, um die Daten im Vertrag abzurufen, und somit viel geringere Gas-Kosten. [Sie können JSON Onchain lesen](https://github.com/chrisdotn/jsmnSol), es ist nur eine schlechte Idee, wenn es vermeidbar ist.

```javascript
// Das Array der Hash-Werte, als BigInts
const hashArray = dataArray
```

In diesem Fall bestehen unsere Daten von vornherein aus 256-Bit-Werten, sodass keine Verarbeitung erforderlich ist. Wenn wir eine kompliziertere Datenstruktur wie Zeichenfolgen verwenden, müssen wir sicherstellen, dass wir die Daten zuerst hashen, um ein Array von Hashes zu erhalten. Beachten Sie, dass dies auch daran liegt, dass es uns egal ist, ob Benutzer die Informationen anderer Benutzer kennen. Andernfalls hätten wir so hashen müssen, dass Benutzer 1 den Wert für Benutzer 0 nicht kennt, Benutzer 2 den Wert für Benutzer 3 nicht kennt usw.

```javascript
// Konvertiere zwischen dem String, den die Hashfunktion erwartet, und dem
// BigInt, den wir überall sonst verwenden.
const hash = (x) =>
  BigInt(ethers.keccak256("0x" + x.toString(16).padStart(64, 0)))
```

Die ethers-Hashfunktion erwartet eine JavaScript-Zeichenfolge mit einer hexadezimalen Zahl, wie z. B. `0x60A7`, und antwortet mit einer weiteren Zeichenfolge mit derselben Struktur. Für den Rest des Codes ist es jedoch einfacher, `BigInt` zu verwenden, also konvertieren wir in eine hexadezimale Zeichenfolge und wieder zurück.

```javascript
// Symmetrischer Hash eines Paares, sodass es uns egal ist, ob die Reihenfolge umgekehrt ist.
const pairHash = (a, b) => hash(hash(a) ^ hash(b))
```

Diese Funktion ist symmetrisch (Hash von a [xor](https://en.wikipedia.org/wiki/Exclusive_or) b). Das bedeutet, dass wir uns bei der Überprüfung des Merkle-Nachweises keine Gedanken darüber machen müssen, ob wir den Wert aus dem Nachweis vor oder nach dem berechneten Wert einfügen. Die Überprüfung des Merkle-Nachweises erfolgt Onchain, je weniger wir dort also tun müssen, desto besser.

Warnung:
Kryptographie ist schwieriger, als es aussieht.
Die ursprüngliche Version dieses Artikels hatte die Hashfunktion `hash(a^b)`.
Das war eine **schlechte** Idee, denn es bedeutete, dass man, wenn man die legitimen Werte von `a` und `b` kannte, `b' = a^b^a'` verwenden konnte, um jeden gewünschten `a'`-Wert nachzuweisen.
Mit dieser Funktion müssten Sie `b'` so berechnen, dass `hash(a') ^ hash(b')` gleich einem bekannten Wert ist (dem nächsten Zweig auf dem Weg zur Wurzel), was viel schwieriger ist.

```javascript
// Der Wert, um anzugeben, dass ein bestimmter Zweig leer ist, keinen
// Wert hat
const empty = 0n
```

Wenn die Anzahl der Werte keine ganzzahlige Zweierpotenz ist, müssen wir leere Zweige behandeln. Dieses Programm macht das, indem es Null als Platzhalter einfügt.

![Merkle-Baum mit fehlenden Zweigen](merkle-empty-hash.png)

```javascript
// Berechne eine Ebene höher im Baum eines Hash-Arrays, indem der Hash von
// jedem Paar der Reihe nach gebildet wird
const oneLevelUp = (inputArray) => {
  var result = []
  var inp = [...inputArray] // Um ein Überschreiben der Eingabe zu vermeiden

  // Füge bei Bedarf einen leeren Wert hinzu (wir müssen alle Blätter
  // paaren)

  if (inp.length % 2 === 1) inp.push(empty)

  for (var i = 0; i < inp.length; i += 2)
    result.push(pairHash(inp[i], inp[i + 1]))

  return result
} // oneLevelUp
```

Diese Funktion „klettert“ eine Ebene im Merkle-Baum nach oben, indem sie die Wertepaare auf der aktuellen Ebene hasht. Beachten Sie, dass dies nicht die effizienteste Implementierung ist. Wir hätten das Kopieren der Eingabe vermeiden und einfach `empty` hinzufügen können, wenn es in der Schleife angebracht ist, aber dieser Code ist auf Lesbarkeit optimiert.

```javascript
const getMerkleRoot = (inputArray) => {
  var result

  result = [...inputArray]

  // Klettere den Baum hinauf, bis es nur noch einen Wert gibt, das ist die
  // Wurzel.
  //
  // Wenn eine Ebene eine ungerade Anzahl von Einträgen hat, fügt der
  // Code in oneLevelUp einen leeren Wert hinzu, wenn wir also zum Beispiel
  // 10 Blätter haben, haben wir 5 Zweige in der zweiten Ebene, 3
  // Zweige in der dritten, 2 in der vierten und die Wurzel ist die fünfte

  while (result.length > 1) result = oneLevelUp(result)

  return result[0]
}
```

Um die Wurzel zu erhalten, klettern Sie, bis nur noch ein Wert übrig ist.

#### Erstellen eines Merkle-Nachweises {#creating-a-merkle-proof}

Ein Merkle-Nachweis besteht aus den Werten, die zusammen mit dem nachzuweisenden Wert gehasht werden müssen, um die Merkle-Wurzel zurückzuerhalten. Der nachzuweisende Wert ist oft aus anderen Daten verfügbar, daher ziehe ich es vor, ihn separat und nicht als Teil des Codes bereitzustellen.

```javascript
// Ein Merkle-Nachweis besteht aus dem Wert der Liste von Einträgen, mit denen
// gehasht wird. Da wir eine symmetrische Hashfunktion verwenden, benötigen wir
// die Position des Elements nicht, um den Nachweis zu verifizieren, sondern nur, um ihn zu erstellen
const getMerkleProof = (inputArray, n) => {
    var result = [], currentLayer = [...inputArray], currentN = n

    // Bis wir die Spitze erreichen
    while (currentLayer.length > 1) {
        // Keine Schichten mit ungerader Länge
        if (currentLayer.length % 2)
            currentLayer.push(empty)

        result.push(currentN % 2
               // Wenn currentN ungerade ist, füge es mit dem Wert davor zum Nachweis hinzu
            ? currentLayer[currentN-1]
               // Wenn es gerade ist, füge den Wert danach hinzu
            : currentLayer[currentN+1])

```

Wir hashen `(v[0],v[1])`, `(v[2],v[3])` usw. Für gerade Werte benötigen wir also den nächsten, für ungerade Werte den vorherigen.

```javascript
        // Gehe zur nächsten Schicht nach oben
        currentN = Math.floor(currentN/2)
        currentLayer = oneLevelUp(currentLayer)
    } // while currentLayer.length > 1

    return result
} // getMerkleProof
```

### Onchain-Code {#onchain-code}

Schließlich haben wir den Code, der den Nachweis überprüft. Der Onchain-Code ist in [Solidity](https://docs.soliditylang.org/en/latest/) geschrieben. Optimierung ist hier viel wichtiger, da Gas relativ teuer ist.

```solidity
//SPDX-License-Identifier: Public Domain
pragma solidity ^0.8.0;
```

Ich habe dies mit der [Hardhat-Entwicklungsumgebung](https://hardhat.org/) geschrieben, die es uns ermöglicht, während der Entwicklung [Konsolenausgaben von Solidity](https://hardhat.org/docs/cookbook/debug-logs) zu erhalten. Der Vertrag selbst hängt nicht von Hardhat ab, sodass Sie ihn mit jeder Solidity-Toolchain kompilieren können.

```solidity
contract MerkleProof {
    uint merkleRoot;

    function getRoot() public view returns (uint) {
      return merkleRoot;
    }

    // Extrem unsicher, im Produktionscode der Zugriff auf
    // diese Funktion MUSS streng limitiert sein, wahrscheinlich auf einen
    // Besitzer
    function setRoot(uint _merkleRoot) external {
      merkleRoot = _merkleRoot;
    }   // setRoot
```

Set- und Get-Funktionen für die Merkle-Wurzel. Jeden die Merkle-Wurzel aktualisieren zu lassen, ist in einem Produktionssystem eine _extrem schlechte Idee_. Ich mache es hier der Einfachheit halber für den Beispielcode. **Tun Sie dies nicht auf einem System, bei dem Datenintegrität tatsächlich wichtig ist**.

```solidity
    function hash(uint _a) internal pure returns(uint) {
      return uint(keccak256(abi.encode(_a)));
    }

    function pairHash(uint _a, uint _b) internal pure returns(uint) {
      return hash(hash(_a) ^ hash(_b));
    }
```

Diese Funktion generiert einen Paar-Hash. Es ist nur die Solidity-Übersetzung des JavaScript-Codes für `hash` und `pairHash`.

**Hinweis:** Dies ist ein weiterer Fall von Optimierung für die Lesbarkeit. Basierend auf [der Funktionsdefinition](https://docs.soliditylang.org/en/latest/units-and-global-variables.html#mathematical-and-cryptographic-functions) könnte es möglich sein, die Daten als [`bytes32`](https://docs.soliditylang.org/en/latest/types.html#fixed-size-byte-arrays)-Wert zu speichern und die Konvertierungen zu vermeiden.

```solidity
    // Einen Merkle-Nachweis verifizieren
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

In mathematischer Notation sieht die Überprüfung des Merkle-Nachweises so aus: `H(proof_n, H(proof_n-1, H(proof_n-2, ... H(proof_1, H(proof_0, value))...)))`. Dieser Code implementiert sie.

## Merkle-Nachweise und Rollups passen nicht zusammen {#merkle-proofs-and-rollups}

Merkle-Nachweise funktionieren nicht gut mit [Rollups](/developers/docs/scaling/#rollups). Der Grund dafür ist, dass Rollups alle Transaktionsdaten auf L1 schreiben, aber auf L2 verarbeiten. Jede Ebene eines Merkle-Nachweises fügt den Transaktionsdaten einen 32-Byte-Hash hinzu. Wenn wir 1024 Datenwörter haben, erfordert ein Merkle-Nachweis zehn Ebenen oder 320 Bytes. Hashes sehen zufällig aus, sodass die Rollup-Komprimierung sie kaum verkleinert.

Seit [EIP-4844](https://eips.ethereum.org/EIPS/eip-4844) ([Proto-Danksharding](/roadmap/danksharding/)) im März 2024 live ging, posten Rollups ihre Transaktionsdaten in Blobs auf L1, die ihren eigenen Gebührenmarkt haben und viel billiger als Aufrufdaten sind. Dennoch ist das Posten von Daten auf L1 in der Regel der Hauptteil der Kosten einer Rollup-Transaktion, während die L2-Verarbeitung und -Speicherung billig sind. Das bedeutet, dass es auf einem Rollup oft billiger ist, die Daten einfach in den L2-Speicher zu schreiben (vorausgesetzt, sie können von vornherein Onchain berechnet werden, anstatt in einer Transaktion bereitgestellt zu werden), als mit jeder Transaktion, die sie verwendet, einen Merkle-Nachweis zu senden. Der genaue Kompromiss hängt vom aktuellen Preis für Blob-Speicherplatz und L2-Gas ab, den Sie auf Websites wie [ETHBEAT](https://ethbeat.org/layer2s/costs) vergleichen können.

## Fazit {#conclusion}

Im wirklichen Leben werden Sie Merkle-Bäume vielleicht nie selbst implementieren. Es gibt bekannte und geprüfte Bibliotheken, die Sie verwenden können, wie den [`MerkleProof`](https://docs.openzeppelin.com/contracts/5.x/api/utils/cryptography#MerkleProof)-Vertrag von OpenZeppelin und die dazugehörige JavaScript-Bibliothek [`@openzeppelin/merkle-tree`](https://github.com/OpenZeppelin/merkle-tree), und im Allgemeinen ist es am besten, kryptographische Primitive nicht selbst zu implementieren. Aber ich hoffe, dass Sie Merkle-Nachweise jetzt besser verstehen und entscheiden können, wann sich ihr Einsatz lohnt.

Beachten Sie, dass Merkle-Nachweise zwar die _Integrität_ wahren, nicht aber die _Verfügbarkeit_. Zu wissen, dass niemand sonst Ihre Vermögenswerte nehmen kann, ist ein schwacher Trost, wenn der Datenspeicher beschließt, den Zugriff zu verweigern, und Sie auch keinen Merkle-Baum konstruieren können, um darauf zuzugreifen. Daher werden Merkle-Bäume am besten mit einer Art dezentralem Speicher wie IPFS verwendet.

[Weitere meiner Arbeiten finden Sie hier](https://cryptodocguy.pro/).
