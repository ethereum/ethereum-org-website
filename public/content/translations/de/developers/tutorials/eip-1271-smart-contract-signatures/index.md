---
title: "EIP-1271: Signieren und Verifizieren von Smart-Contract-Signaturen"
description: "Ein Überblick über die Erstellung und Verifizierung von Smart-Contract-Signaturen mit EIP-1271. Wir gehen auch die EIP-1271-Implementierung durch, die in Safe (ehemals Gnosis Safe) verwendet wird, um ein konkretes Beispiel für Smart-Contract-Entwickler zu bieten, auf dem sie aufbauen können."
author: Nathan H. Leung
lang: de
tags: ["eip-1271", "Smart Contracts", "Verifizierung", "Signieren"]
skill: intermediate
breadcrumb: EIP-1271-Signaturen
published: 2023-01-12
---

Der [EIP-1271](https://eips.ethereum.org/EIPS/eip-1271)-Standard ermöglicht es Smart Contracts, Signaturen zu verifizieren.

In diesem Tutorial geben wir einen Überblick über digitale Signaturen, den Hintergrund von EIP-1271 und die spezifische Implementierung von EIP-1271, die von [Safe](https://safe.global/) (ehemals Gnosis Safe) verwendet wird. Alles in allem kann dies als Ausgangspunkt für die Implementierung von EIP-1271 in Ihren eigenen Verträgen dienen.

## Was ist eine Signatur? {#what-is-a-signature}

In diesem Kontext ist eine Signatur (genauer gesagt eine „digitale Signatur“) eine Nachricht plus eine Art Beweis, dass die Nachricht von einer bestimmten Person/einem bestimmten Absender/einer bestimmten Adresse stammt.

Eine digitale Signatur könnte zum Beispiel so aussehen:

1. Nachricht: „Ich möchte mich auf dieser Website mit meiner Ethereum-Wallet anmelden.“
2. Unterzeichner: Meine Adresse lautet `0x000…`
3. Beweis: Hier ist ein Beweis, dass ich, `0x000…`, diese gesamte Nachricht tatsächlich erstellt habe (dies ist normalerweise etwas Kryptographisches).

Es ist wichtig zu beachten, dass eine digitale Signatur sowohl eine „Nachricht“ als auch eine „Signatur“ umfasst.

Warum? Wenn Sie mir beispielsweise einen Vertrag zur Unterschrift geben würden und ich dann die Unterschriftenseite abschneiden und Ihnen nur meine Unterschriften ohne den Rest des Vertrags zurückgeben würde, wäre der Vertrag nicht gültig.

Auf die gleiche Weise bedeutet eine digitale Signatur ohne eine zugehörige Nachricht nichts!

## Warum gibt es EIP-1271? {#why-does-eip-1271-exist}

Um eine digitale Signatur zur Verwendung auf Ethereum-basierten Blockchains zu erstellen, benötigen Sie im Allgemeinen einen geheimen privaten Schlüssel, den niemand sonst kennt. Das macht Ihre Signatur zu Ihrer eigenen (niemand sonst kann dieselbe Signatur ohne Kenntnis des geheimen Schlüssels erstellen).

Mit Ihrem Ethereum-Konto (d. h. Ihrem Externen Konto (EOA)) ist ein privater Schlüssel verknüpft, und dies ist der private Schlüssel, der typischerweise verwendet wird, wenn eine Website oder dapp Sie um eine Signatur bittet (z. B. für „Mit Ethereum anmelden“).

Eine App kann [eine Signatur verifizieren](https://viem.sh/docs/actions/public/verifyMessage), die Sie mit einer Bibliothek wie Viem oder Ethers.js erstellen, [ohne Ihren privaten Schlüssel zu kennen](https://en.wikipedia.org/wiki/Public-key_cryptography), und sicher sein, dass _Sie_ derjenige waren, der die Signatur erstellt hat.

> Da digitale Signaturen von EOAs Public-Key-Kryptographie verwenden, können sie tatsächlich **offchain** generiert und verifiziert werden! So funktionieren gaslose DAO-Abstimmungen – anstatt Stimmen Onchain einzureichen, können digitale Signaturen offchain mithilfe kryptographischer Bibliotheken erstellt und verifiziert werden.

Während EOA-Konten einen privaten Schlüssel haben, haben Smart-Contract-Konten keinerlei privaten oder geheimen Schlüssel (daher kann „Mit Ethereum anmelden“ usw. nicht nativ mit Smart-Contract-Konten funktionieren).

Das Problem, das EIP-1271 lösen möchte: Wie können wir feststellen, ob eine Smart-Contract-Signatur gültig ist, wenn der Smart Contract kein „Geheimnis“ hat, das er in die Signatur integrieren kann?

## Wie funktioniert EIP-1271? {#how-does-eip-1271-work}

Smart Contracts haben keine privaten Schlüssel, die zum Signieren von Nachrichten verwendet werden können. Wie können wir also feststellen, ob eine Signatur authentisch ist?

Nun, eine Idee ist, dass wir den Smart Contract einfach _fragen_ können, ob eine Signatur authentisch ist!

Was EIP-1271 tut, ist, diese Idee des „Fragens“ eines Smart Contracts, ob eine gegebene Signatur gültig ist, zu standardisieren.

Ein Vertrag, der EIP-1271 implementiert, muss eine Funktion namens `isValidSignature` haben, die eine Nachricht und eine Signatur entgegennimmt. Der Vertrag kann dann eine Validierungslogik ausführen (die Spezifikation schreibt hier nichts Spezifisches vor) und dann einen Wert zurückgeben, der angibt, ob die Signatur gültig ist oder nicht.

Wenn `isValidSignature` ein gültiges Ergebnis zurückgibt, bedeutet das im Grunde, dass der Vertrag sagt: „Ja, ich genehmige diese Signatur + Nachricht!“

### Interface {#interface}

Hier ist das genaue Interface in der EIP-1271-Spezifikation (wir werden unten über den Parameter `_hash` sprechen, aber betrachten Sie ihn vorerst als die Nachricht, die verifiziert wird):

```solidity
pragma solidity ^0.5.0;

contract ERC1271 {

  // bytes4(keccak256("isValidSignature(bytes32,bytes)")
  bytes4 constant internal MAGICVALUE = 0x1626ba7e;

  /**
   * @dev Sollte zurückgeben, ob die bereitgestellte Signatur für den bereitgestellten Hash gültig ist
   * @param _hash      Hash der zu signierenden Daten
   * @param _signature Mit _hash verknüpftes Signatur-Byte-Array
   *
   * MUSS den magischen bytes4-Wert 0x1626ba7e zurückgeben, wenn die Funktion erfolgreich ist.
   * DARF den Zustand NICHT ändern (unter Verwendung von STATICCALL für solc < 0.5, view-Modifikator für solc > 0.5)
   * MUSS externe Aufrufe erlauben
   */
  function isValidSignature(
    bytes32 _hash,
    bytes memory _signature)
    public
    view
    returns (bytes4 magicValue);
}
```

Dieser Spezifikationsausschnitt zielt auf Solidity 0.5 ab und lässt sich nicht mit Solidity 0.8 kompilieren, was erfordert, dass ein solcher Vertrag als `abstract` und seine Funktion als `virtual` markiert wird. Mit einem aktuellen Compiler deklarieren Sie es stattdessen als Interface:

```solidity
pragma solidity ^0.8.0;

interface IERC1271 {
    function isValidSignature(bytes32 hash, bytes memory signature) external view returns (bytes4 magicValue);
}
```

OpenZeppelin Contracts liefert dieses Interface als [`IERC1271`](https://docs.openzeppelin.com/contracts/5.x/api/interfaces#IERC1271) aus, und seine Bibliothek [`SignatureChecker`](https://docs.openzeppelin.com/contracts/5.x/api/utils/cryptography#SignatureChecker) verifiziert eine Signatur entweder von einem EOA oder einem EIP-1271-Vertrag.

## Beispiel für eine EIP-1271-Implementierung: Safe {#example-eip-1271-implementation-safe}

Verträge können `isValidSignature` auf viele Arten implementieren – die Spezifikation sagt lediglich nicht viel über die genaue Implementierung aus.

Ein bemerkenswerter Vertrag, der EIP-1271 implementiert, ist Safe (ehemals Gnosis Safe).

Im Code von Safe (hier verlinkt beim [v1.5.0 Release](https://github.com/safe-fndn/safe-smart-account/releases/tag/v1.5.0)) [wird](https://github.com/safe-fndn/safe-smart-account/blob/dc437e8fba8b4805d76bcbd1c668c9fd3d1e83be/contracts/handler/CompatibilityFallbackHandler.sol) `isValidSignature` so implementiert, dass Signaturen auf [zwei Arten](https://ethereum.stackexchange.com/questions/122635/signing-messages-as-a-gnosis-safe-eip1271-support) erstellt und verifiziert werden können:

1. Onchain-Nachrichten
   1. Erstellung: Ein Safe-Eigentümer erstellt eine neue Safe-Transaktion, um eine Nachricht zu „signieren“, wobei die Nachricht als Daten in die Transaktion übergeben wird. Sobald genügend Eigentümer die Transaktion signieren, um den Multisig-Schwellenwert zu erreichen, wird die Transaktion gesendet und ausgeführt. In der Transaktion wird eine Safe-Funktion aufgerufen ([`signMessage(bytes calldata _data)`](https://github.com/safe-fndn/safe-smart-account/blob/dc437e8fba8b4805d76bcbd1c668c9fd3d1e83be/contracts/libraries/SignMessageLib.sol)), welche die Nachricht zu einer Liste „genehmigter“ Nachrichten hinzufügt.
   2. Verifizierung: Rufen Sie `isValidSignature` im Safe-Vertrag auf und übergeben Sie die zu verifizierende Nachricht als Nachrichtenparameter und [einen leeren Wert für den Signaturparameter](https://github.com/safe-fndn/safe-smart-account/blob/dc437e8fba8b4805d76bcbd1c668c9fd3d1e83be/contracts/handler/CompatibilityFallbackHandler.sol#L78-L79) (d. h. `0x`). Der Safe wird erkennen, dass der Signaturparameter leer ist, und anstatt die Signatur kryptographisch zu verifizieren, wird er wissen, dass er einfach prüfen soll, ob die Nachricht auf der Liste der „genehmigten“ Nachrichten steht.
2. Offchain-Nachrichten:
   1. Erstellung: Ein Safe-Eigentümer erstellt eine Nachricht offchain und lässt dann andere Safe-Eigentümer die Nachricht jeweils einzeln signieren, bis genügend Signaturen vorhanden sind, um den Multisig-Genehmigungsschwellenwert zu überschreiten.
   2. Verifizierung: Rufen Sie `isValidSignature` auf. Übergeben Sie im Nachrichtenparameter die zu verifizierende Nachricht. Übergeben Sie im Signaturparameter die einzelnen Signaturen jedes Safe-Eigentümers, alle aneinandergehängt, direkt hintereinander. Der Safe wird prüfen, ob genügend Signaturen vorhanden sind, um den Schwellenwert zu erreichen, **und** ob jede Signatur gültig ist. Wenn dies der Fall ist, wird er einen Wert zurückgeben, der eine erfolgreiche Signaturverifizierung anzeigt.

## Was genau ist der Parameter `_hash`? Warum nicht die ganze Nachricht übergeben? {#what-exactly-is-the-hash-parameter-why-not-pass-the-whole-message}

Sie haben vielleicht bemerkt, dass die Funktion `isValidSignature` im [EIP-1271-Interface](https://eips.ethereum.org/EIPS/eip-1271) nicht die Nachricht selbst entgegennimmt, sondern stattdessen einen Parameter `_hash`. Das bedeutet, dass wir anstelle der vollständigen Nachricht beliebiger Länge einen 32-Byte-Hash der Nachricht (im Allgemeinen keccak256) an `isValidSignature` übergeben.

Jedes Byte an Aufrufdaten – d. h. Funktionsparameterdaten, die an eine Smart-Contract-Funktion übergeben werden – [kostet 16 Gas (4 Gas, wenn es sich um ein Null-Byte handelt)](https://eips.ethereum.org/EIPS/eip-2028) (und seit dem Pectra-Upgrade zahlen datenintensive Transaktionen einen [höheren Mindestpreis](https://eips.ethereum.org/EIPS/eip-7623)), sodass dies viel Gas sparen kann, wenn eine Nachricht lang ist.

### Frühere EIP-1271-Spezifikationen {#previous-eip-1271-specifications}

Es gibt EIP-1271-Spezifikationen in der Praxis, die eine Funktion `isValidSignature` mit einem ersten Parameter vom Typ `bytes` (beliebige Länge anstelle einer festen Länge `bytes32`) und dem Parameternamen `message` haben. Dies ist eine [ältere Version](https://github.com/safe-fndn/safe-smart-account/issues/391#issuecomment-1075427206) des EIP-1271-Standards.

## Wie sollte EIP-1271 in meinen eigenen Verträgen implementiert werden? {#how-should-eip-1271-be-implemented-in-my-own-contracts}

Die Spezifikation ist hier sehr offen gehalten. Die Safe-Implementierung hat einige gute Ideen:

- Sie können EOA-Signaturen vom „Eigentümer“ des Vertrags als gültig betrachten.
- Sie könnten eine Liste genehmigter Nachrichten speichern und nur diese als gültig betrachten.

Letztendlich liegt es an Ihnen als Vertragsentwickler!

## Fazit {#conclusion}

[EIP-1271](https://eips.ethereum.org/EIPS/eip-1271) ist ein vielseitiger Standard, der es Smart Contracts ermöglicht, Signaturen zu verifizieren. Er öffnet die Tür für Smart Contracts, sich mehr wie EOAs zu verhalten – zum Beispiel, indem er eine Möglichkeit bietet, dass „Mit Ethereum anmelden“ mit Smart Contracts funktioniert – und er kann auf viele Arten implementiert werden (wobei Safe eine nicht triviale, interessante Implementierung aufweist, die man in Betracht ziehen sollte).
