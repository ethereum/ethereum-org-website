---
title: Deinen ersten Smart Contract bereitstellen
description: "Eine Einführung in die Bereitstellung deines ersten Smart Contracts auf einer simulierten Ethereum-Blockchain in Remix"
author: "jdourlens"
tags: ["Smart Contracts", "Remix", "Solidity", "Bereitstellung"]
skill: beginner
breadcrumb: Ersten Vertrag bereitstellen
lang: de
published: 2020-04-03
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

Ich nehme an, du bist genauso aufgeregt wie wir, deinen ersten [Smart Contract](/developers/docs/smart-contracts/) auf der Ethereum-Blockchain [bereitzustellen](/developers/docs/smart-contracts/deploying/) und mit ihm zu interagieren.

Keine Sorge, da es unser erster Smart Contract ist, werden wir ihn auf einer simulierten Blockchain bereitstellen, die in deinem Browser läuft. Es kostet dich also nichts, ihn bereitzustellen und so viel damit herumzuspielen, wie du möchtest. Es ist kein echtes [Netzwerk](/developers/docs/networks/): Nichts von dem, was du dort tust, wird mit anderen geteilt.

## Unseren Vertrag schreiben {#writing-our-contract}

Der erste Schritt ist, [Remix zu besuchen](https://remix.ethereum.org/) und eine neue Datei zu erstellen. Füge im oberen linken Teil der Remix-Benutzeroberfläche eine neue Datei hinzu und gib den gewünschten Dateinamen ein.

![Hinzufügen einer neuen Datei in der Remix-Benutzeroberfläche](./remix.png)

In die neue Datei fügen wir den folgenden Code ein.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Counter {

    // Öffentliche Variable vom Typ unsigned int, um die Anzahl der Zählungen zu speichern
    uint256 public count = 0;

    // Funktion, die unseren Zähler inkrementiert
    function increment() public {
        count += 1;
    }

    // Nicht notwendiger Getter, um den Zählwert zu erhalten
    function getCount() public view returns (uint256) {
        return count;
    }

}
```

Wenn du ans Programmieren gewöhnt bist, kannst du leicht erraten, was dieses Programm macht. Hier ist eine zeilenweise Erklärung:

- Zeile 4: Wir definieren einen Vertrag mit dem Namen `Counter`.
- Zeile 7: Unser Vertrag speichert eine vorzeichenlose Ganzzahl (unsigned integer) namens `count`, die bei 0 beginnt.
- Zeile 10: Die erste Funktion wird den Zustand des Vertrags ändern und unsere Variable `count` `increment()`.
- Zeile 15: Die zweite Funktion ist nur ein Getter, um den Wert der Variablen `count` außerhalb des Smart Contracts lesen zu können. Beachte, dass dies nicht notwendig ist, da wir unsere Variable `count` als public definiert haben, aber es wird als Beispiel gezeigt.

Das ist alles für unseren ersten einfachen Smart Contract. Wie du vielleicht weißt, sieht er aus wie eine Klasse aus OOP-Sprachen (objektorientierte Programmierung) wie Java oder C++. Es ist nun an der Zeit, mit unserem Vertrag herumzuspielen.

## Unseren Vertrag bereitstellen {#deploying-our-contract}

Nachdem wir unseren allerersten Smart Contract geschrieben haben, werden wir ihn nun auf der Blockchain bereitstellen, um damit herumspielen zu können.

[Den Smart Contract auf der Blockchain bereitzustellen](/developers/docs/smart-contracts/deploying/) bedeutet eigentlich nur, eine Transaktion mit dem Code des kompilierten Smart Contracts zu senden, ohne Empfänger anzugeben.

Wir werden zuerst [den Vertrag kompilieren](/developers/docs/smart-contracts/compiling/), indem wir auf das Kompilieren-Symbol auf der linken Seite klicken:

![Das Kompilieren-Symbol in der Remix-Symbolleiste](./remix-compile-button.png)

Klicke dann auf die Schaltfläche zum Kompilieren:

![Die Schaltfläche zum Kompilieren im Remix-Solidity-Compiler](./remix-compile.png)

Du kannst die Option „Auto compile“ auswählen, damit der Vertrag immer kompiliert wird, wenn du den Inhalt im Texteditor speicherst.

Navigiere dann zum Bildschirm „deploy and run transactions“:

![Das Bereitstellen-Symbol in der Remix-Symbolleiste](./remix-deploy.png)

Sobald du auf dem Bildschirm „deploy and run transactions“ bist, überprüfe noch einmal, ob der Name deines Vertrags angezeigt wird, und klicke auf „Deploy“. Wie du oben im Panel sehen kannst, ist die aktuelle Umgebung „Remix VM“ (gefolgt vom Namen eines Netzwerk-Upgrades, zum Beispiel „Remix VM (Fusaka)“). Das bedeutet, dass wir unseren Smart Contract auf einer in deinem Browser simulierten Blockchain bereitstellen und mit ihm interagieren werden, um schneller und ohne Gebühren testen zu können. Um in einem echten Netzwerk, wie einem Testnetz, bereitzustellen, würdest du eine andere Umgebung wählen, zum Beispiel eine Browser-Wallet.

![Die Schaltfläche zum Bereitstellen im Remix-Solidity-Compiler](./remix-deploy-button.png)

Sobald du auf die Schaltfläche „Deploy“ geklickt hast, siehst du deinen Vertrag unten erscheinen. Klicke auf den Pfeil auf der linken Seite, um ihn zu erweitern, damit wir den Inhalt unseres Vertrags sehen können. Dies ist unsere Variable `count`, unsere Funktion `increment()` und der Getter `getCount()`.

Wenn du auf die Schaltfläche `count` oder `getCount` klickst, wird der Inhalt der Variablen `count` des Vertrags abgerufen und angezeigt. Da wir die Funktion `increment` noch nicht aufgerufen haben, sollte 0 angezeigt werden.

![Die Funktionsschaltfläche im Remix-Solidity-Compiler](./remix-function-button.png)

Lass uns nun die Funktion `increment` aufrufen, indem wir auf die Schaltfläche klicken. Du wirst sehen, dass Logs der durchgeführten Transaktionen unten im Fenster erscheinen. Du wirst feststellen, dass die Logs anders aussehen, wenn du die Schaltfläche zum Abrufen der Daten drückst, anstatt der Schaltfläche `increment`. Das liegt daran, dass das Lesen von Daten auf der Blockchain keine Transaktionen (Schreiben) oder Gebühren erfordert. Denn nur das Ändern des Zustands der Blockchain erfordert eine Transaktion:

![Ein Log von Transaktionen](./transaction-log.png)

Nachdem wir die Inkrementieren-Schaltfläche gedrückt haben, die eine Transaktion generiert, um unsere Funktion `increment()` aufzurufen, werden wir, wenn wir wieder auf die Schaltflächen „count“ oder „getCount“ klicken, den neu aktualisierten Zustand unseres Smart Contracts lesen, wobei die Variable „count“ größer als 0 ist.

![Neu aktualisierter Zustand des Smart Contracts](./updated-state.png)

Im nächsten Tutorial werden wir behandeln, [wie du Ereignisse zu deinen Smart Contracts hinzufügen kannst](/developers/tutorials/logging-events-smart-contracts/). Das Protokollieren von Ereignissen ist eine praktische Möglichkeit, deinen Smart Contract zu debuggen und zu verstehen, was beim Aufrufen einer Funktion passiert.
