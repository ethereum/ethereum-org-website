---
title: "Hegotá: von einem Upgrade zu mehreren"
metaTitle: "Hegotá: der überarbeitete Plan für Heze, Izar und Bogotá"
description: "Hegotá war der ursprüngliche Plan für ein einzelnes Ethereum-Upgrade, das Heze und Bogotá kombinierte. Erfahre, warum die Core-Entwickler die Arbeit aufgeteilt haben und was Heze, Izar und Bogotá jeweils bringen sollen."
lang: de
template: upgrade
---

Hegotá war ursprünglich als ein einzelnes [Ethereum](/)-Netzwerk-Upgrade geplant, das Heze und Bogotá kombinierte. Am 29. Dezember 2026 [einigten sich die Core-Entwickler darauf, die Registrierung von Validator-Schlüsseln von Frame-Transaktionen zu trennen](https://forkcast.org/calls/acde/252/), damit Validatoren zuerst umsteigen können. Der überarbeitete Plan besteht aus Heze und einem Begleiter auf der Ausführungsschicht, gefolgt von Izar und später Bogotá.

Der Name „Hegotá“ kombinierte „Heze“ (das Upgrade der Konsensschicht, benannt nach einem Stern) und „Bogotá“ (das Upgrade der Ausführungsschicht, benannt nach einem früheren Devcon-Standort). Er beschreibt nun den ursprünglichen Plan, nicht eine bevorstehende Netzwerk-Aktivierung. All diese Upgrades würden nach [Glamsterdam](/roadmap/glamsterdam/) kommen, das für den 26. Januar 2027 im Mainnet geplant ist.

## Der überarbeitete Plan {#stages}

1. **Heze, mit einem Begleiter auf der Ausführungsschicht**: ermöglicht es Validatoren und Block-Buildern, [Post-Quanten-Schlüssel zu registrieren](#heze). Der Begleit-Fork hat noch keinen Namen. Es steht kein Mainnet-Datum fest: [Forkcast](https://forkcast.org/upgrade/heze/) prognostiziert das erste Quartal 2027 als Arbeitsschätzung, nicht als Entscheidung.
2. **Izar**: [stellt Validatoren auf Post-Quanten-Signaturen um](/roadmap/security/quantum-resistance/#timeline) mit einem Interim-Design namens PQ Orbit. Es wird wahrscheinlich nur die Konsensschicht ändern. Es steht kein Mainnet-Datum fest: [Forkcast](https://forkcast.org/upgrade/izar/) prognostiziert ebenfalls das erste Quartal 2027, nach Heze, als Arbeitsschätzung.
3. **Bogotá**: bringt [Frame-Transaktionen](#frame-transactions) und damit verbundene Kontoänderungen auf die Ausführungsschicht. Beim Call am 29. Dezember behielten die Core-Entwickler ein Arbeitsziel von Ende des ersten Quartals oder Anfang des zweiten Quartals 2027 bei. Das ist kein bestätigtes Datum. Ein passendes Upgrade der Konsensschicht wird erwartet, aber sein Name und Inhalt stehen noch nicht fest.

## Geplante Änderungen für Heze und seinen Begleiter {#heze}

Die Post-Quanten-Schlüsselregistrierung (EIP-8483) erfordert Änderungen auf beiden Schichten und ist der einzige EIP, der für den Begleiter auf der Ausführungsschicht geplant ist. Die anderen Änderungen betreffen die Konsensschicht.

- **Post-Quanten-Schlüsselregistrierung ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483))**: Gibt [Validatoren](/glossary/#validator) und Block-Buildern eine Möglichkeit, Post-Quanten-Schlüssel zu registrieren, bevor sie benötigt werden. Dies ist eine Vorbereitung, nicht der Wechsel selbst: Die Registrierung eines Schlüssels ändert nichts daran, wie heute jemand signiert.
- **Keine neuen 0x00-Validatoren ([EIP-8365](https://eips.ethereum.org/EIPS/eip-8365))**: Verhindert, dass Einzahlungen neue Validatoren mit den ursprünglichen `0x00` [Auszahlungsberechtigungen](/developers/docs/consensus-mechanisms/pos/withdrawal-credentials/) erstellen. Die Regel gilt, wenn eine Einzahlung verarbeitet wird, sodass sie auch Einzahlungen abdeckt, die bei Aktivierung des Upgrades noch warten. Nach der aktuellen Spezifikation sind ETH in einer abgelehnten Einzahlung nicht wiederherstellbar. Bestehende `0x00`-Validatoren sind nicht betroffen: Sie können weiterhin validieren, Aufstockungen erhalten und zu Auszahlungsberechtigungen der Ausführungsschicht wechseln.
- **Beacon Chain-Bereinigung ([EIP-8015](https://eips.ethereum.org/EIPS/eip-8015))**: Entfernt alte Einzahlungs- und `eth1data`-Felder aus der Beacon Chain, die nicht mehr benötigt werden, seit Einzahlungen in [Pectra](/roadmap/pectra/) in das Protokoll verschoben wurden.

### Wer registriert einen Schlüssel {#registration}

Zwei Rollen sind beteiligt, und sie können verschiedenen Personen gehören:

- **Der Betreiber** führt den Validator aus und bereitet den neuen Post-Quanten-Schlüssel vor.
- **Der Kontrolleur der Auszahlungsadresse** autorisiert die Registrierung. Sie muss von der Adresse in den Auszahlungsberechtigungen des Validators gesendet werden.

Validatoren mit `0x01`- oder `0x02`-Auszahlungsberechtigungen können sich registrieren. Validatoren, die noch `0x00`-Berechtigungen haben, müssen zuerst zu Auszahlungsberechtigungen der Ausführungsschicht wechseln.

Was mit Validatoren passiert, die sich nicht registrieren, wird von Izar entschieden, nicht von Heze. Der [aktuelle Izar-Entwurf (EIP-8558)](https://eips.ethereum.org/EIPS/eip-8558) würde einen Validator nur dann aktiv halten, wenn er eine endgültige Registrierung oder eine gültige Konsolidierung in einen anderen Validator hat. Andere würden beendet werden. Ein beendeter Validator mit `0x00`-Berechtigungen hat keine Auszahlungsadresse, sodass seine Gelder gesperrt bleiben würden. Der Registrierungsschluss und die Regeln für eine verspätete Registrierung sind noch offen.

Die Registrierung ist noch nicht live. [Überprüfe den Hinweis für Validatoren](/staking/#validator-notice).

## Frame-Transaktionen, geplant für Bogotá {#frame-transactions}

<EipTag upgrade="bogota" id={8141} />

Frame-Transaktionen (EIP-8141) führen einen Transaktionstyp ein, der die Schritte der Autorisierungsprüfung, der Genehmigung der Gas-Zahlung und der Ausführung der angeforderten Aktionen trennt.

Die meisten Ethereum-Konten verlassen sich heute auf eine Signatur von einem einzigen privaten Schlüssel, um Transaktionen einzureichen. Die [Kontoabstraktion](/roadmap/account-abstraction/) ermöglicht es Benutzern bereits, durch Smart Contracts und andere Tools flexiblere Wallet-Regeln zu übernehmen. Frame-Transaktionen bauen auf dieser Arbeit auf, indem sie es Konten ermöglichen, innerhalb des Protokolls zu definieren, wie Transaktionen genehmigt und wie Gebühren bezahlt werden.

Dies gibt Wallet-Entwicklern mehr Flexibilität, um Funktionen wie Schlüsselrotation, Mehrfachgenehmigungen, die Bündelung von Aktionen und die Zahlung von Transaktionsgebühren im Namen der Benutzer zu unterstützen. Es bietet auch einen Weg für Konten, Signaturschemata zu übernehmen, die darauf ausgelegt sind, Quantenangriffen zu widerstehen.

Bestehende Wallets und Transaktionen werden nicht automatisch quantenresistent, wenn Bogotá aktiviert wird. Konten müssen sich dafür entscheiden, Wallets müssen den neuen Transaktionstyp und die Migrationsmechanismen unterstützen, und Anwendungen, die sich auf die ursprüngliche Kontosignatur verlassen, benötigen möglicherweise Änderungen. Für den breiteren Netzwerkübergang siehe [Ethereums Post-Quanten-Plan](https://pq.ethereum.org/plan/).

## Weitere geplante Änderungen für Bogotá {#other-scheduled-changes}

Die Einführung eines neuen Signaturtyps und die Stilllegung des alten Schlüssels sind separate Schritte. Der ursprüngliche Schlüssel eines Kontos kann in Transaktionen und in Verträgen, die Signaturen überprüfen, verwendet werden, und jeder Weg hat seinen eigenen Vorschlag.

- **Stilllegung des ursprünglichen Schlüssels eines Kontos ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Ermöglicht es einem Konto, das delegierten Wallet-Code verwendet, die Befugnis seines ursprünglichen Schlüssels zum Senden von Transaktionen dauerhaft zu deaktivieren, während es diese Delegation weiterhin aktualisieren kann.
- **Einschränkung der alten Signaturwiederherstellung ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Ändert, wie die Signaturwiederherstellungsfunktion des Protokolls (`ecrecover`) migrierte Konten behandelt, sodass ihre alten Schlüssel keine Aktionen in Anwendungen mehr autorisieren können, die sich darauf verlassen. Verträge mit eigenem Signaturverifizierungscode sind nicht abgedeckt und erfordern separate Aufmerksamkeit.
- **Reservierung einer EVM-Anweisung ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Reserviert einen Anweisungscode für Erweiterungen, die von EVM-Netzwerken außerhalb des Ethereum Mainnets verwendet werden. Es fügt dem Mainnet kein neues Verhalten hinzu.

Ein weiterer Vorschlag, VOUCH ([EIP-8565](https://eips.ethereum.org/EIPS/eip-8565)), würde es einem migrierten Konto ermöglichen, einzelne Signaturen für Verträge zu genehmigen, die nur `ecrecover` akzeptieren. Er wird in einem Entwicklungsnetzwerk getestet, ist aber nicht für ein Upgrade bestätigt.

### Was passiert mit SELFDESTRUCT {#selfdestruct}

Diese Änderung entfernt `SELFDESTRUCT` nicht. Die Core-Entwickler [haben einen Plan zur Deaktivierung](https://forkcast.org/calls/acde/252/) (EIP-4758) aus diesem Upgrade fallen gelassen. Stattdessen fügt der [EIP-8141-Entwurf](https://eips.ethereum.org/EIPS/eip-8141) eine engere Regel hinzu, die nicht live ist: Wenn das Konto, das eine Frame-Transaktion sendet, `SELFDESTRUCT` aufruft, würde es seine Nonce, seinen Code und seinen Speicher behalten, während sein Guthaben weiterhin an den Begünstigten gehen würde. Jedes andere Konto würde sich so verhalten wie heute.

## Umfangsentscheidungen und Tests {#scope}

Ältere Quellen beschreiben Hegotá immer noch als ein Upgrade, einschließlich des [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081), der vor der Entscheidung vom 29. Dezember datiert. Wo sie vom [überarbeiteten Plan](#stages) abweichen, ist der Core-Entwickler-Call aktueller. Forkcast verfolgt nun [Heze](https://forkcast.org/upgrade/heze/), [Izar](https://forkcast.org/upgrade/izar/) und [Bogotá](https://forkcast.org/upgrade/bogota/) als separate Upgrades.

Beim [All Core Devs Execution Call am 17. Dezember 2026](https://forkcast.org/calls/acde/251/) planten die Core-Entwickler EIP-7851, EIP-8151 und EIP-8163 ein und lehnten die meisten anderen Kandidaten ab, einschließlich des Vorschlags für den Validator-Sweep-Schwellenwert (EIP-8148) und zweier EVM-Änderungen aus der Glamsterdam-Sicherheitsüberprüfung (EIP-8455 und EIP-8456). Zusätzliche Signatur-Verifizierer werden noch diskutiert und sind standardmäßig nicht enthalten. Die Core-Entwickler haben vorgeschlagen, die Bogotá-Spezifikation im Rahmen eines Workshops vom 16. bis 18. Januar 2027 einzufrieren.

Das erste gemeinsame Entwicklungsnetzwerk für die Ausführungs- und Konsensschicht (hegota-devnet-0) [startete am 14. Dezember 2026](https://forkcast.org/calls/acdt/107/). Es testet Frame-Transaktionen, die Post-Quanten-Schlüsselregistrierung, die Beacon Chain-Bereinigung, die `0x00`-Validator-Änderung, EIP-7851 und EIP-8151. Ein zweites, [hegota-devnet-1](https://dora.hegota-devnet-1.ethpandaops.io/), startete am 29. Dezember 2026. Beide wurden benannt, bevor sich der Plan änderte.

Geplante Funktionen sind der aktuelle Plan. Sie können sich während der Tests vor der Aktivierung noch ändern.

## FOCIL {#focil}

Fork-Choice Enforced Inclusion Lists (FOCIL, EIP-7805) wurden zuvor als Hauptfunktion der Konsensschicht von Hegotá vorgeschlagen, um die [Zensurresistenz](/roadmap/security/#censorship-resistance) zu verbessern. Core-Entwickler [lehnten FOCIL für Hegotá am 10. Dezember 2026 ab](https://forkcast.org/calls/acdc/193/), nachdem seine Befürworter die Unterstützung für die Aufnahme in dieses Upgrade zurückgezogen hatten.

## Weiterführende Literatur {#further-reading}

- [All Core Devs Execution Call #252](https://forkcast.org/calls/acde/252/) – die Entscheidung vom 29. Dezember 2026, die Upgrades zu trennen
- [Technische Spezifikation von EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) – Registrierung von Post-Quanten-Material
- [Technische Spezifikation von EIP-8558](https://eips.ethereum.org/EIPS/eip-8558) – PQ Orbit, der Entwurf für Izar
- [Technische Spezifikation von EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) – Frame-Transaktionen
- Forkcast: [Heze](https://forkcast.org/upgrade/heze/), [Izar](https://forkcast.org/upgrade/izar/) und [Bogotá](https://forkcast.org/upgrade/bogota/) – Vorschläge und Testmeilensteine für jedes Upgrade
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) – der Umfang des ursprünglichen kombinierten Upgrades
- [Ethereums Post-Quanten-Übergang](https://pq.ethereum.org/transition/) – die über zukünftige Upgrades hinweg geplante Arbeit
- [Ethereum-Roadmap](/roadmap/)
