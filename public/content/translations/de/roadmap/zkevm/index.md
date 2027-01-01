---
title: "zkEVM für die L1-Blockvalidierung"
description: "Erfahre, wie Zero-Knowledge-Beweise die Ausführung von Ethereum-Blöcken verifizieren können, was einen höheren Transaktionsdurchsatz und geringere Anforderungen an Validatoren ermöglicht."
lang: de
template: roadmap
---

Die zkEVM ist eine Technologie, die [Zero-Knowledge-Beweise](/zero-knowledge-proofs/) verwendet, um die Ausführung von Ethereum-Blöcken zu verifizieren. Anstatt dass jeder [Validator](/glossary/#validator) alle Transaktionen in einem Block erneut ausführen muss, führt ein einzelner spezialisierter Akteur (ein sogenannter „Beweiser“) den Block aus und erstellt einen kryptografischen Beweis dafür, dass die Ausführung korrekt war. Jeder Knoten kann diesen Beweis dann verifizieren – ein Prozess, der um Größenordnungen günstiger ist als die erneute Ausführung aller Transaktionen.

<Alert variant="info">
<AlertEmoji text="💡" />
<AlertContent>
<AlertTitle>Nicht zu verwechseln mit zkEVM-Rollups</AlertTitle>
<AlertDescription>
Diese Seite behandelt die Verwendung der zkEVM zur Verifizierung der L1-Blockausführung von Ethereum. Für zkEVM-Rollups, die ZK-Beweise nutzen, um Ethereum als Layer-2-Lösungen zu skalieren, siehe [Zero-Knowledge-Rollups](/developers/docs/scaling/zk-rollups/).
</AlertDescription>
</AlertContent>
</Alert>

## Das Problem der erneuten Ausführung {#reexecution-problem}

Heute verwendet Ethereum ein „N-von-N“-Verifizierungsmodell: Jeder Validator muss jede Transaktion in jedem Block unabhängig erneut ausführen, um zu verifizieren, dass die vorgeschlagenen Zustandsänderungen korrekt sind. Obwohl dieser Ansatz maximal vertrauenslos ist, schafft er einen grundlegenden Engpass.

Das Problem ist, dass der Transaktionsdurchsatz von Ethereum durch das begrenzt ist, was der durchschnittliche Validator verarbeiten kann. Eine Erhöhung des [Gaslimits](/glossary/#gas-limit) würde mehr Transaktionen pro Block ermöglichen, aber auch die Hardwareanforderungen für Validatoren erhöhen. Dies bedroht die Dezentralisierung – wenn der Betrieb eines Validators teure Hardware erfordert, können weniger Menschen an der Sicherung des Netzwerks teilnehmen.

Die zkEVM bietet einen Ausweg aus diesem Kompromiss. Durch den Wechsel von „jeder führt erneut aus“ zu „einer beweist, jeder verifiziert“ kann Ethereum das Gaslimit sicher erhöhen, ohne die Hardwareanforderungen für Validatoren zu steigern.

## Wie die zkEVM-L1-Verifizierung funktioniert {#how-it-works}

Die zkEVM-Verifizierung verwandelt die Blockvalidierung in ein „1-von-N“-Modell:

1. **Ausführung**: Ein Beweiser führt alle Transaktionen in einem Block aus und verfolgt jede Zustandsänderung.
2. **Beweiserstellung**: Der Beweiser generiert einen kryptografischen Beweis (einen [SNARK oder STARK](/zero-knowledge-proofs/#types-of-zero-knowledge-proofs)), der die Korrektheit der Ausführung attestiert.
3. **Verifizierung**: Validatoren würden letztendlich den Beweis verifizieren, anstatt Transaktionen erneut auszuführen – dies ist drastisch günstiger als eine vollständige erneute Ausführung.

Die Sicherheitsgarantie bleibt dieselbe: Wenn die Ausführung inkorrekt war, kann kein gültiger Beweis generiert werden. Anstatt dass jeder Knoten teure Berechnungen durchführt, würde dies nur noch der Beweiser tun – und die Verifizierung ist günstig genug, dass sie das Gaslimit nicht einschränken würde.

### Typ-1-zkEVMs {#type-1-zkevm}

zkEVMs werden basierend auf ihrer Kompatibilität mit Ethereum in Typen eingeteilt:

- **Typ 1**: Vollständig Ethereum-äquivalent. Keine Modifikationen an der EVM, sodass jeder Ethereum-Block genau so bewiesen werden kann, wie er ist.
- **Typ 2-4**: Gehen verschiedene Kompromisse ein und modifizieren das EVM-Verhalten, um die Beweiserstellung zu erleichtern.

Für die L1-Verifizierung ist Typ 1 essenziell. Die zkEVM muss in der Lage sein, jeden gültigen Ethereum-Block zu beweisen, einschließlich Randfällen und historischer Blöcke. Jede Abweichung vom exakten Verhalten Ethereums würde Konsensprobleme verursachen.

Die zkEVM-Forschung der Ethereum Foundation konzentriert sich auf Typ-1-Implementierungen, die vollständig mit der bestehenden Ethereum-Ausführung kompatibel sind.

## Vorteile für Ethereum {#benefits}

### Höherer Transaktionsdurchsatz {#higher-throughput}

Wenn die Verifizierung günstig ist, kann das Gaslimit sicher erhöht werden. Dies erweitert die Netzwerkkapazität und hilft, die Gebühren in Zeiten hoher Nachfrage zu stabilisieren. Das aktuelle Gaslimit wird teilweise durch die Validator-Hardware eingeschränkt – die zkEVM hebt diese Einschränkung auf.

### Stärkere Dezentralisierung {#stronger-decentralization}

Mit der zkEVM-Verifizierung müssen Validatoren nur noch Beweise verifizieren, anstatt Transaktionen auszuführen. Dies senkt die Hardwareanforderungen für den Betrieb eines Validators drastisch und ermöglicht es mehr Menschen, an der Sicherung des Netzwerks teilzunehmen. Eine größere Validator-Diversität stärkt die Zensurresistenz und Widerstandsfähigkeit von Ethereum.

Beachte, dass die Beweiserstellung selbst erhebliche Rechenressourcen erfordert, die größer sind als die aktueller Validator-Hardware. Im Gegensatz zur Validierung muss die Beweiserstellung jedoch nicht auf die gleiche Weise dezentral sein: Pro Block wird nur ein korrekter Beweis benötigt, und jeder kann ihn schnell verifizieren. Die Forschung zu Beweiser-Märkten, Beweisaggregation und Hardwarebeschleunigung zielt darauf ab, sicherzustellen, dass die Beweiserstellung wettbewerbsfähig und zugänglich bleibt, anstatt sich auf wenige große Betreiber zu konzentrieren.

### Vorhersehbare Endgültigkeit {#predictable-finality}

Die Beweisverifizierung erfolgt in konstanter Zeit, unabhängig von der Blockkomplexität. Dies macht das Timing der Attestierung vorhersehbarer und reduziert verpasste Attestierungen, die auftreten können, wenn Validatoren Schwierigkeiten haben, komplexe Blöcke rechtzeitig zu verarbeiten.

## Herausforderungen bei der Echtzeit-Beweiserstellung {#realtime-proving}

Die größte Herausforderung für die zkEVM-L1-Verifizierung ist die Geschwindigkeit. Ethereum-Blöcke werden alle 12 Sekunden produziert, was bedeutet, dass Beweise in einem ähnlichen Zeitrahmen generiert werden müssen, um für den Konsens nützlich zu sein.

Die Beweiserstellung ist viel schneller geworden: Mehrere zkVM-Beweiser, die auf [Ethproofs](https://ethproofs.org/) verfolgt werden, haben gezeigt, dass sie Mainnet-Blöcke in unter 10 Sekunden beweisen können. Die Beweiszeit ist jedoch nicht dasselbe wie die Bereitschaft für den Konsens. Damit Beweise für den Konsens von Bedeutung sind, müssen sie auch zuverlässig für jeden Block erstellt, über das Netzwerk geteilt und rechtzeitig verifiziert werden. Die Forschung konzentriert sich nun darauf, diese Lücke zu schließen und die Echtzeit-Beweiserstellung erschwinglich zu machen, durch:

- **Parallelisierung**: Verteilung der Beweisarbeit auf mehrere Maschinen
- **Spezialisierte Hardware**: Entwicklung von Schaltkreisen und Hardware, die für die ZK-Beweiserstellung optimiert sind
- **Algorithmische Verbesserungen**: Effizientere Beweissysteme und Schaltkreisdesigns
- **Inkrementelle Beweiserstellung**: Generierung von Beweisen während der Transaktionsausführung anstatt danach

## Aktuelle Forschung und Implementierungen {#current-research}

Das [zkEVM-Team](https://zkevm.ethereum.foundation/) der Ethereum Foundation leitet diese Arbeit. Zu den wichtigsten Forschungsbereichen gehören:

- **Echtzeit-Beweiserstellung**: Generierung vollständiger Blockbeweise innerhalb von 12-Sekunden-Slots
- **Client-Integration**: Standardisierung von Schnittstellen zwischen Ausführungs-Clients und Beweisern
- **Wirtschaftliche Anreize**: Gestaltung nachhaltiger Beweiser-Märkte und Gebührenstrukturen

### Optionale Ausführungsbeweise {#optional-execution-proofs}

Das zkEVM-Team hat [EIP-8025](https://eips.ethereum.org/EIPS/eip-8025) (Optionale Ausführungsbeweise) als ersten Schritt vorgeschlagen, um die erneute Ausführung durch Beweise zu ersetzen. Beweiser, die sich für eine Teilnahme entscheiden, generieren Beweise für die Ausführung jedes Blocks und teilen sie im Netzwerk. Knoten, die sich für deren Verifizierung entscheiden, können einen Beweis ohne den Zustand der Ausführungsschicht überprüfen, aber in dieser optionalen Phase [führen sie jeden Block weiterhin erneut aus](https://eips.ethereum.org/EIPS/eip-8025#consensus-layer). Ein verifizierter Beweis ist nur ein zusätzliches Signal: Er bestimmt nicht die Fork-Wahl, und Validatoren dürfen die Blockvalidierung oder Attestierung nicht verzögern, während sie auf einen warten. EIP-8025 ändert die Konsens-Gültigkeitsregeln nicht. Beweise die erneute Ausführung ersetzen zu lassen, wäre ein späterer Schritt, der einen separaten Vorschlag erfordert.

EIP-8025 wurde für das Hegotá-Upgrade vorgeschlagen, aber für die Aufnahme abgelehnt, wie im Hegotá-Planungs-EIP ([EIP-8081](https://eips.ethereum.org/EIPS/eip-8081)) festgehalten. Es bleibt ein Entwurf und ist nicht Teil eines geplanten Upgrades.

### Implementierungsstatus {#implementations}

Der [zkVM-Tracker der Ethereum Foundation](https://zkevm.ethereum.foundation/track) listet die zkVMs auf, die ihre Bereitschaftskriterien erfüllen, zu denen gehören, dass sie Open Source sind und eine 64-Bit-RISC-V-Maschine sind, die ihre ISA-Konformitätstests besteht. Stand Dezember 2026 listet er auf:

| Implementierung | Architektur |
|----------------|--------------|
| [LambdaVM](https://github.com/yetanotherco/lambda_vm) | RV64IM_Zicclsm |
| [OpenVM](https://github.com/openvm-org/openvm) | RV64IM_Zicclsm |
| [ZisK](https://github.com/0xPolygonHermez/zisk) | RV64IMFDAC_Zicclsm |

Diese verwenden RISC-V-basierte virtuelle Maschinen, um EVM-Bytecode auszuführen, und generieren dann ZK-Beweise für die korrekte Ausführung. Aktuelle Testergebnisse finden sich im Tracker, und die Beweis-Performance für diese und andere zkVMs wird auf [Ethproofs](https://ethproofs.org/) verfolgt.

## Wie die zkEVM zu anderen Upgrades passt {#related-upgrades}

Die zkEVM-L1-Verifizierung ist mit mehreren anderen Punkten der Ethereum-Roadmap verknüpft:

- **Neuer Zustandsbaum**: Ein partitionierter Binärbaum ([EIP-8297](https://eips.ethereum.org/EIPS/eip-8297)), der anstelle des früheren [Verkle-Baum](/roadmap/verkle-trees/)-Designs vorgeschlagen wurde, würde kleinere Zeugen für die zustandslose Verifizierung ermöglichen und ist so konzipiert, dass er leichter zu beweisen ist
- **[Zustandslosigkeit](/roadmap/statelessness/)**: Die zkEVM ist ein wichtiger Wegbereiter – mit ZK-Beweisen der Ausführung benötigen Knoten nicht den vollständigen Zustand, um Blöcke zu verifizieren.
- **[PBS](/roadmap/pbs/)**: Verankertes PBS ([ePBS](/roadmap/glamsterdam/#epbs)), das im Glamsterdam-Upgrade enthalten ist, restrukturiert den Slot, sodass Beweiser mehr Zeit zwischen der Verfügbarkeit eines Blocks und der Attestierungsfrist erhalten. Block-Builder könnten auch die Beweiserstellung integrieren, oder es könnte ein separater Beweiser-Markt entstehen.
- **[Schnellere Endgültigkeit](/roadmap/single-slot-finality/)**: Eine schnellere Beweiserstellung könnte eine schnellere Endgültigkeit mit kryptografischen Garantien unterstützen.

<Alert variant="warning">
<AlertEmoji text="🧪" />
<AlertContent>
<AlertDescription>
Die zkEVM-L1-Verifizierung befindet sich in der aktiven Forschung und ist noch nicht in produktive Ethereum-Clients integriert. Optionale Ausführungsbeweise (EIP-8025) wurden als erster Schritt vorgeschlagen, sind aber nicht für ein Netzwerk-Upgrade geplant.
</AlertDescription>
</AlertContent>
</Alert>

## Weiterführende Literatur {#further-reading}

- [zkEVM Foundation](https://zkevm.ethereum.foundation) – Offizieller zkEVM-Forschungs-Hub der Ethereum Foundation
- [Ethproofs](https://ethproofs.org/) – Verfolge das Rennen um den Echtzeit-Beweis von Ethereum
- [EIP-8025: Optionale Ausführungsbeweise](https://eips.ethereum.org/EIPS/eip-8025) – Technische Spezifikation
- [EIP-8025: bringing optional execution proofs to Hegotá](https://zkevm.ethereum.foundation/blog/eip-8025-optional-execution-proofs-hegota) – EF-zkEVM-Team
- [zkevm.fyi](https://zkevm.fyi) – Technisches Buch über die zkEVM für L1
- [PSE zkEVM Specs](https://github.com/privacy-scaling-explorations/zkevm-specs) – Technische Spezifikationen
- [The Verge](https://vitalik.eth.limo/general/2024/10/23/futures4.html) – Vitaliks Überblick über Verifizierungsverbesserungen
- [EF zkEVM Blog](https://zkevm.ethereum.foundation/blog) – Leistungsanalyse vom EF-Team
