---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá ist das Ethereum-Upgrade, das nach Glamsterdam geplant ist. Erfahren Sie mehr über Frame-Transaktionen, die es Konten ermöglichen, neue Signaturtypen zu übernehmen, und die anderen bisher geplanten Änderungen."
lang: de
template: upgrade
---

Hegotá ist das [Ethereum](/)-Netzwerk-Upgrade, das voraussichtlich auf [Glamsterdam](/roadmap/glamsterdam/) folgen wird. Der Name setzt sich zusammen aus „Bogotá“ (Upgrade der Ausführungsschicht, benannt nach einem früheren Devcon-Standort) und „Heze“ (Upgrade der Konsensschicht, benannt nach einem Stern).

Hegotá befindet sich in einer frühen Planungsphase. Bisher sind vier Änderungen für die Aufnahme vorgesehen, angeführt von Frame-Transaktionen, aber der volle Umfang und die Aktivierungsdaten stehen noch nicht fest.

In einem [Update vom 8. Dezember](https://blog.ethereum.org/2026/12/08/pqai-2) erklärte die Ethereum Foundation, dass sie das erste Quartal 2027 für Hegotá im Mainnet anstrebt, um Post-Quanten-Schutz auf die Ausführungsschicht von Ethereum zu bringen. Ein separater Vorschlag für Post-Quanten-Schutz auf der Konsensschicht im selben Quartal wird noch entwickelt. Dies sind Ziele, keine bestätigten Aktivierungsdaten.

## Frame-Transaktionen {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Frame-Transaktionen (EIP-8141) lassen ein [Konto](/glossary/#account) selbst entscheiden, was als gültige Transaktion zählt, anstatt dass das Protokoll auf einem festen Signaturschema beharrt.

Heute wird jede Transaktion auf die gleiche Weise autorisiert: eine Signatur von einem Schlüssel. [Smart-Contract-Konten](/roadmap/account-abstraction/) umgehen dies, indem sie Transaktionen durch zusätzliche Infrastruktur leiten, was Gas kostet und bewegliche Teile hinzufügt, die ausfallen können.

Eine Frame-Transaktion verlagert die Überprüfung in das Konto selbst. Das Konto führt seine eigene Verifizierungslogik aus, sodass Funktionen, die derzeit diese zusätzliche Infrastruktur benötigen – soziale Wiederherstellung, Ausgabenlimits, das Erfordernis mehrerer Genehmigungen, jemand anderen das Gas bezahlen zu lassen – zu Dingen werden, die das Protokoll direkt unterstützt.

Da das Konto seine eigenen Regeln wählt, kann es auch ein Signaturschema wählen, das ein Quantencomputer nicht knacken könnte. Das macht dies zu einem Schritt in Richtung [Quantenresistenz](/roadmap/security/#quantum-resistance) sowie zu besseren Wallets.

## Weitere geplante Änderungen {#other-scheduled-changes}

- **Post-Quanten-Schlüsselregistrierung (EIP-8483)**: Ermöglicht es [Validatoren](/glossary/#validator) und Block-Buildern, im Vorfeld eines zukünftigen Wechsels zu Post-Quanten-Signaturen einen quantenresistenten öffentlichen Schlüssel zu registrieren. Die Registrierung eines Schlüssels allein aktiviert noch nichts.
- **Keine neuen 0x00-Validatoren (EIP-8365)**: Verhindert, dass neue Validatoren mit den ursprünglichen `0x00` [Auszahlungsberechtigungen](/staking/withdrawals/) erstellt werden. Nach dem Upgrade erstellt eine Einzahlung, die einen solchen Validator erstellen würde, keinen Validator, und die Core-Entwickler [stimmten zu, dass dessen ETH verbrannt werden](https://forkcast.org/calls/acdc/193/). Bestehende `0x00`-Validatoren funktionieren weiterhin und können ihre Berechtigungen immer noch aktualisieren.
- **Beacon-Chain-Bereinigung (EIP-8015)**: Entfernt alte Einzahlungs- und `eth1data`-Felder aus der Beacon Chain, die nicht mehr benötigt werden, seit Einzahlungen in [Pectra](/roadmap/pectra/) in das Protokoll verschoben wurden.

## Was sonst noch in Hegotá enthalten ist {#scope}

Der volle Umfang steht noch nicht fest. Die Core-Entwickler [streben an, ihn im Dezember 2026 final festzulegen](https://forkcast.org/calls/acde/250/). Den Status jedes Vorschlags finden Sie in den unten stehenden Ressourcen.

Zu den Vorschlägen, die derzeit für die Aufnahme in Betracht gezogen werden, gehören EIP-3298, EIP-4758, EIP-5920, EIP-7668, EIP-7709, EIP-7906, EIP-7979, EIP-8077, EIP-8116, EIP-8131, EIP-8148, EIP-8151, EIP-8163, EIP-8250, EIP-8253, EIP-8272, EIP-8279, EIP-8298 und EIP-8360. In Betracht gezogen zu werden bedeutet, dass Client-Teams einen Vorschlag evaluieren, nicht, dass er in Hegotá ausgeliefert wird.

## Hauptmerkmal: FOCIL {#focil}

Fork-Choice Enforced Inclusion Lists (FOCIL oder EIP-7805) wurden als das Highlight der Konsensschicht für Hegotá vorgeschlagen. Die Core-Entwickler [lehnten FOCIL für Hegotá am 10. Dezember 2026 ab](https://forkcast.org/calls/acdc/193/), nachdem seine Befürworter ihre Unterstützung zurückgezogen hatten, sodass es nicht mehr Teil dieses Upgrades ist.

Bei FOCIL geht es um [Zensurresistenz](/roadmap/security/#censorship-resistance): Es soll sichergestellt werden, dass eine gültige Transaktion in einen Block aufgenommen wird, selbst wenn die Personen, die Blöcke erstellen, sie lieber weglassen würden. Es würde diese Entscheidung auf viele Validatoren verteilen. Ein Komitee würde jeweils eine Liste von Transaktionen vorschlagen, die aufgenommen werden sollten, und die Regeln des Protokolls würden den Block-Builder verpflichten, diese Listen zu respektieren.

## Weiterführende Literatur {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota) – Live-Status jedes Vorschlags
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081)
- [Technische Spezifikation von EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)
- [Technische Spezifikation von EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)
- [Technische Spezifikation von EIP-7805](https://eips.ethereum.org/EIPS/eip-7805)
- [Ethereum-Roadmap](/roadmap/)
