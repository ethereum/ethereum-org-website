---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá ist das Ethereum-Upgrade, das nach Glamsterdam geplant ist. Entdecke die geplanten Änderungen für Wallets, Validatoren und das Netzwerk und verfolge den Fortschritt des Upgrades."
lang: de
template: upgrade
---

Hegotá ist das [Ethereum](/)-Netzwerk-Upgrade, das voraussichtlich auf [Glamsterdam](/roadmap/glamsterdam/) folgen wird. Sein Name kombiniert „Bogotá“ (Upgrade der Ausführungsschicht, benannt nach einem früheren Devcon-Standort) und „Heze“ (Upgrade der Konsensschicht, benannt nach einem Stern).

Hegotá konzentriert sich darauf, es Konten zu ermöglichen, zu einer quantenresistenten Authentifizierung zu wechseln, und Validatoren auf eine spätere Änderung ihrer Signaturen vorzubereiten. Frame-Transaktionen sind die für das Upgrade geplante Hauptfunktion. Das erste gemeinsame Entwicklungsnetzwerk für die Ausführungs- und Konsensschicht (hegota-devnet-0) [startete am 14. Dezember 2026](https://forkcast.org/calls/acdt/107/). Die Tests sind im Gange, und einige Teile der Spezifikation und des Umfangs werden noch festgelegt.

Hegotá hat kein bestätigtes Datum für die Mainnet-Aktivierung. In ihrem [Update vom 8. Dezember 2026](https://blog.ethereum.org/2026/12/08/pqai-2) befürwortete die Ethereum Foundation eine Veröffentlichung im ersten Quartal 2027, um Post-Quanten-Schutzmaßnahmen in die Ausführungsschicht zu bringen. Die [Roadmap](/roadmap/) zeigt die aktuelle Arbeitsschätzung von [Forkcast](https://forkcast.org/upgrade/hegota/), die von diesem Ziel abweichen kann. Der Wechsel zu Post-Quanten-Konsenssignaturen wird separat entworfen.

## Frame-Transaktionen {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Frame-Transaktionen (EIP-8141) führen einen Transaktionstyp ein, der die Schritte der Autorisierungsprüfung, der Genehmigung der Gas-Zahlung und der Ausführung der angeforderten Aktionen trennt.

Die meisten Ethereum-Konten verlassen sich heute auf eine Signatur von einem einzigen privaten Schlüssel, um Transaktionen einzureichen. Die [Kontoabstraktion](/roadmap/account-abstraction/) ermöglicht es Benutzern bereits, durch Smart Contracts und andere Tools flexiblere Wallet-Regeln zu übernehmen. Frame-Transaktionen bauen auf dieser Arbeit auf, indem sie es Konten ermöglichen, innerhalb des Protokolls zu definieren, wie Transaktionen genehmigt und wie Gebühren bezahlt werden.

Dies gibt Wallet-Entwicklern mehr Flexibilität, um Funktionen wie Schlüsselrotation, Mehrfachgenehmigungen, die Bündelung von Aktionen und die Zahlung von Transaktionsgebühren im Namen der Benutzer zu unterstützen. Es bietet auch einen Weg für Konten, Signaturschemata zu übernehmen, die darauf ausgelegt sind, Quantenangriffen zu widerstehen.

Bestehende Wallets und Transaktionen werden nicht automatisch quantenresistent, wenn Hegotá aktiviert wird. Wallets müssen den neuen Transaktionstyp und die Migrationsmechanismen unterstützen, und Anwendungen, die sich auf die ursprüngliche Kontosignatur verlassen, benötigen möglicherweise Änderungen. Für den breiteren Netzwerkübergang siehe [Ethereums Post-Quanten-Plan](https://pq.ethereum.org/plan/).

## Weitere geplante Änderungen {#other-scheduled-changes}

- **Post-Quanten-Schlüsselregistrierung (EIP-8483)**: Ermöglicht es [Validatoren](/glossary/#validator) mit Auszahlungsberechtigungen der Ausführungsschicht und Block-Buildern, Material für die Post-Quanten-Authentifizierung im Vorfeld eines zukünftigen Konsens-Upgrades zu registrieren. Die Registrierung eines Schlüssels ändert nichts daran, wie Validatoren oder Builder derzeit signieren.
- **Keine neuen 0x00-Validatoren (EIP-8365)**: Verhindert, dass neue Validatoren mit den ursprünglichen `0x00` [Auszahlungsberechtigungen](/staking/withdrawals/) erstellt werden. Nach der aktuellen Spezifikation wären ETH, die zur Erstellung eines solchen Validators eingezahlt wurden, nicht wiederherstellbar. Bestehende `0x00`-Validatoren können weiterhin validieren, Aufstockungen erhalten und ihre Berechtigungen aktualisieren.
- **Beacon Chain-Bereinigung (EIP-8015)**: Entfernt alte Einzahlungs- und `eth1data`-Felder aus der Beacon Chain, die nicht mehr benötigt werden, seit Einzahlungen in [Pectra](/roadmap/pectra/) in das Protokoll verschoben wurden.
- **Stilllegung des ursprünglichen Schlüssels eines Kontos ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Ermöglicht es einem Konto, das delegierten Wallet-Code verwendet, die Befugnis seines ursprünglichen Schlüssels zum Senden von Transaktionen dauerhaft zu deaktivieren, während es diese Delegation weiterhin aktualisieren kann.
- **Einschränkung der alten Signaturwiederherstellung ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Ändert, wie die Signaturwiederherstellungsfunktion des Protokolls (`ecrecover`) migrierte Konten behandelt, sodass ihre alten Schlüssel keine Aktionen in Anwendungen mehr autorisieren können, es sei denn, der Code des Kontos akzeptiert die Signatur. Einige Anwendungen, die von dieser Funktion abhängen, benötigen möglicherweise Änderungen.
- **Reservierung einer EVM-Anweisung ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Reserviert einen Anweisungscode für Erweiterungen, die von EVM-Netzwerken außerhalb des Ethereum Mainnets verwendet werden. Es fügt dem Mainnet kein neues Verhalten hinzu.

[Wie Validator-Signaturen das Netzwerk schützen](/roadmap/security/quantum-resistance/#protecting-the-network)

## Was sonst noch in Hegotá enthalten ist {#scope}

Beim [All Core Devs Execution Call am 17. Dezember 2026](https://forkcast.org/calls/acde/251/) planten die Core-Entwickler EIP-7851, EIP-8151 und EIP-8163 ein und lehnten die meisten anderen Kandidaten ab, einschließlich des Vorschlags für den Validator-Sweep-Schwellenwert (EIP-8148) und zweier EVM-Änderungen aus der Glamsterdam-Sicherheitsüberprüfung (EIP-8455 und EIP-8456). Zusätzliche Signatur-Verifizierer werden noch diskutiert und sind standardmäßig nicht enthalten.

Das erste Hegotá-Devnet testet Frame-Transaktionen, die Post-Quanten-Schlüsselregistrierung, die Beacon Chain-Bereinigung, die `0x00`-Validator-Änderung, EIP-7851 und EIP-8151.

Verfolge [Hegotá auf Forkcast](https://forkcast.org/upgrade/hegota/) für den neuesten Aufnahmestatus und Testmeilensteine. Geplante Funktionen sind der aktuelle Plan; sie können sich während der Tests vor der Aktivierung noch ändern.

## FOCIL {#focil}

Fork-Choice Enforced Inclusion Lists (FOCIL, EIP-7805) wurden zuvor als Hauptfunktion der Konsensschicht von Hegotá vorgeschlagen, um die [Zensurresistenz](/roadmap/security/#censorship-resistance) zu verbessern. Core-Entwickler [lehnten FOCIL für Hegotá am 10. Dezember 2026 ab](https://forkcast.org/calls/acdc/193/), nachdem seine Befürworter die Unterstützung für die Aufnahme in dieses Upgrade zurückgezogen hatten.

## Weiterführende Literatur {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota/) – Live-Status von Vorschlägen und Testmeilensteinen
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) – der technische Umfang des Upgrades
- [Technische Spezifikation von EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) – Frame-Transaktionen
- [Technische Spezifikation von EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) – Registrierung von Post-Quanten-Material
- [Ethereums Post-Quanten-Übergang](https://pq.ethereum.org/transition/) – die über zukünftige Upgrades hinweg geplante Arbeit
- [Ethereum-Roadmap](/roadmap/)
