---
title: Ethereum skalieren
description: "Rollups fassen Transaktionen Offchain zusammen und senken so die Kosten für den Nutzer. Blobs, die mit Proto-Danksharding hinzugefügt und mit PeerDAS erweitert wurden, machen die Daten, die Rollups an Ethereum übermitteln, viel günstiger."
lang: de
image: /images/roadmap/roadmap-transactions.png
alt: "Ethereum-Roadmap"
template: roadmap
---

Ethereum wird mithilfe von [Layer 2s](/layer-2/learn/#how-does-layer-2-work) (auch bekannt als Rollups) skaliert, die Transaktionen zusammenfassen und das Ergebnis an Ethereum senden. Rollups machen Transaktionen bereits günstiger als im Ethereum Mainnet, und es ist möglich, sie weiter zu optimieren, um die Kosten für Endnutzer zu senken. Rollups stützen sich auch auf einige zentralisierte Komponenten, die Entwickler entfernen können, wenn die Rollups ausgereifter sind.

## Daten günstiger machen {#making-data-cheaper}

Rollups sammeln eine große Anzahl von Transaktionen, führen sie aus und übermitteln die Ergebnisse an Ethereum. Dies erzeugt eine Menge Daten, die offen verfügbar sein müssen, damit jeder die Transaktionen selbst ausführen und überprüfen kann, ob der Rollup-Betreiber ehrlich war. Wenn jemand eine Unstimmigkeit feststellt, kann er diese anfechten.

### Proto-Danksharding {#proto-danksharding}

Rollup-Daten wurden in der Vergangenheit dauerhaft auf Ethereum gespeichert, was teuer ist. Über 90 % der Transaktionskosten, die Nutzer bei Rollups zahlen, sind auf diese Datenspeicherung zurückzuführen. Um die Transaktionskosten zu senken, können wir die Daten in einen neuen temporären „Blob“-Speicher verschieben. Blobs sind günstiger, weil sie nicht dauerhaft sind; sie werden von Ethereum gelöscht, sobald sie nicht mehr benötigt werden. Die langfristige Speicherung von Rollup-Daten liegt in der Verantwortung derjenigen, die sie benötigen, wie z. B. Rollup-Betreiber, Börsen, Indexierungsdienste usw. Das Hinzufügen von Blob-Transaktionen zu Ethereum ist Teil eines Upgrades, das als „Proto-Danksharding“ bekannt ist.

Mit Proto-Danksharding ist es möglich, Ethereum-Blöcken viele Blobs hinzuzufügen. Dies ermöglicht eine weitere erhebliche (>100-fache) Steigerung des Transaktionsdurchsatzes von Ethereum und eine Senkung der Transaktionskosten.

### Danksharding {#danksharding}

Die zweite Phase der Erweiterung von Blob-Daten ist kompliziert, da sie neue Methoden erfordert, um zu überprüfen, ob Rollup-Daten im Netzwerk verfügbar sind, und darauf angewiesen ist, dass [Validatoren](/glossary/#validator) ihre Verantwortlichkeiten für die [Block](/glossary/#block)-Erstellung und den Block-Vorschlag trennen. Es erfordert auch eine Möglichkeit, kryptografisch zu beweisen, dass Validatoren kleine Teilmengen der Blob-Daten verifiziert haben.

Dieser zweite Schritt ist als ["Danksharding"](/roadmap/danksharding/) bekannt. Eine erste Form des [Datenverfügbarkeits-Samplings (DAS)](/developers/docs/data-availability), das es dem Netzwerk ermöglicht, die Verfügbarkeit von Daten zu bestätigen, indem es zufällig jeweils einige Kilobyte abfragt, ging im Dezember 2025 als [PeerDAS](/roadmap/fusaka/peerdas/) live. Die [verankerte Proposer-Builder-Trennung](/roadmap/pbs/) ist für Glamsterdam geplant. Sie bringt eine Trennung in das Protokoll, die außerhalb davon durch MEV-Boost bereits existiert.

<ButtonLink variant="outline-color" href="/roadmap/danksharding/">Mehr zu Danksharding</ButtonLink>

## Rollups dezentralisieren {#decentralizing-rollups}

[Rollups](/layer-2) skalieren Ethereum bereits. Ein [vielfältiges Ökosystem von Rollup-Projekten](https://ethbeat.org/layer2s/tvs) ermöglicht es Nutzern, schnell und günstig Transaktionen durchzuführen, mit einer Reihe von Sicherheitsgarantien. Rollups wurden jedoch mit zentralisierten Sequencern (Computer, die die gesamte Transaktionsverarbeitung und -aggregation durchführen, bevor sie an Ethereum übermittelt werden) gestartet. Dies ist anfällig für Zensur, da die Sequencer-Betreiber sanktioniert, bestochen oder anderweitig kompromittiert werden können. Gleichzeitig [unterscheiden sich Rollups](https://ethbeat.org/layer2s/summary) in der Art und Weise, wie sie eingehende Daten validieren. Der beste Weg ist, dass „Prover“ [Fraud Proofs](/glossary/#fraud-proof) oder Validity Proofs einreichen, aber noch nicht alle Rollups sind so weit. Selbst die Rollups, die Validity-/Fraud-Proofs verwenden, nutzen einen kleinen Pool bekannter Prover. Daher ist der nächste entscheidende Schritt bei der Skalierung von Ethereum, die Verantwortung für den Betrieb von Sequencern und Provern auf mehr Personen zu verteilen.

<ButtonLink variant="outline-color" href="/developers/docs/scaling/">Mehr zu Rollups</ButtonLink>

## Skalierung des Ethereum Mainnet mit zkEVMs {#zkevm}

Rollups sind nicht der einzige Weg zur Skalierung. Heute führt jeder [Validator](/glossary/#validator) jede Transaktion in jedem Block erneut aus, was einschränkt, wie viel das Ethereum Mainnet verarbeiten kann, ohne die Hardwareanforderungen zu erhöhen. Mit einer zkEVM führt ein einzelner Beweiser den Block aus und generiert einen [Zero-Knowledge-Beweis](/zero-knowledge-proofs/) dafür, dass die Ausführung korrekt war, und Validatoren überprüfen stattdessen diesen Beweis. Die Überprüfung eines Beweises ist weitaus günstiger als die erneute Ausführung, sodass das Mainnet mehr Transaktionen verarbeiten kann, ohne dass Validatoren auf teure Hardware umsteigen müssen.

<ButtonLink variant="outline" href="/roadmap/zkevm/">Mehr zu zkEVM</ButtonLink>

## Aktueller Fortschritt {#current-progress}

Proto-Danksharding wurde im März 2024 als Teil des Cancun-Deneb-Netzwerk-Upgrades („Dencun“) erfolgreich implementiert. Seit der Implementierung haben Rollups begonnen, den Blob-Speicher zu nutzen, was zu geringeren Transaktionskosten für die Nutzer und Millionen von in Blobs verarbeiteten Transaktionen geführt hat.

PeerDAS, eine erste Form von DAS (Datenverfügbarkeits-Sampling), ging mit dem Fusaka-Upgrade am 3. Dezember 2025 live. Zwei Blob-Parameter-Only (BPO) Forks erhöhten dann die Blob-Kapazität: BPO1 am 9. Dezember 2025 (Ziel 10, max. 15) und BPO2 am 7. Januar 2026 (Ziel 14, max. 21). Die Arbeit am vollständigen Danksharding wird fortgesetzt, und die verankerte PBS (Proposer-Builder-Trennung) ist für das [Glamsterdam-Upgrade](/roadmap/glamsterdam/#epbs) geplant. Die Dezentralisierung der Rollup-Infrastruktur ist ein schrittweiser Prozess – es gibt viele verschiedene Rollups, die leicht unterschiedliche Systeme aufbauen und sich in unterschiedlichem Tempo vollständig dezentralisieren werden.

[Mehr zum Dencun-Netzwerk-Upgrade und seinen Auswirkungen](/roadmap/dencun/)

<QuizWidget quizKey="scaling" />
