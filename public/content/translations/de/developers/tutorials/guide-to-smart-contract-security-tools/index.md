---
title: "Ein Leitfaden für Smart-Contract-Sicherheitstools"
description: "Ein Überblick über drei verschiedene Test- und Programmanalysetechniken"
author: "Trailofbits"
lang: de
tags: ["Solidity", "Smart Contracts", "Sicherheit"]
skill: intermediate
breadcrumb: Sicherheitstools
published: 2020-09-07
source: Building secure contracts
sourceUrl: https://github.com/crytic/building-secure-contracts/tree/master/program-analysis
---

Wir werden drei verschiedene Test- und Programmanalysetechniken verwenden:

- **Statische Analyse mit [Slither](/developers/tutorials/how-to-use-slither-to-find-smart-contract-bugs/).** Alle Pfade des Programms werden angenähert und gleichzeitig durch verschiedene Programmdarstellungen (z. B. Kontrollflussgraph) analysiert.
- **Fuzzing mit [Echidna](/developers/tutorials/how-to-use-echidna-to-test-smart-contracts/)** (oder [Medusa](https://github.com/crytic/medusa), einem neueren Fuzzer vom selben Team). Der Code wird mit einer pseudozufälligen Generierung von Transaktionen ausgeführt. Der Fuzzer wird versuchen, eine Sequenz von Transaktionen zu finden, die eine bestimmte Eigenschaft verletzt.
- **Symbolische Ausführung mit [hevm](https://hevm.dev/).** Eine Technik zur formalen Verifikation, die jeden Ausführungspfad in eine mathematische Formel übersetzt, auf deren Basis Einschränkungen (Constraints) überprüft werden können. hevm kann Foundry-Tests symbolisch ausführen, und Echidna verwendet es für seinen `verification` [Testmodus](https://github.com/crytic/echidna#testing-modes).

Jede Technik hat Vorteile und Tücken und ist in [bestimmten Fällen](#determining-security-properties) nützlich:

| Technik | Tool | Verwendung | Geschwindigkeit | Übersehene Bugs | Falsche Alarme |
| ------------------ | --------- | ----------------------------- | ------- | ----------- | ------------ |
| Statische Analyse | Slither | CLI & Skripte | Sekunden | moderat | gering |
| Fuzzing | Echidna | Solidity-Eigenschaften | Minuten | gering | keine |
| Symbolische Ausführung | hevm | Solidity-Eigenschaften & Tests | Stunden | keine\* | keine |

\* wenn alle Pfade ohne Timeout erkundet werden

**Slither** analysiert Verträge innerhalb von Sekunden, jedoch kann die statische Analyse zu falschen Alarmen führen und ist für komplexe Überprüfungen (z. B. arithmetische Überprüfungen) weniger geeignet. Führen Sie Slither über die CLI aus, um auf Knopfdruck auf integrierte Detektoren zuzugreifen, oder über die API für benutzerdefinierte Überprüfungen.

**Echidna** muss mehrere Minuten lang ausgeführt werden und erzeugt nur echte Treffer (True Positives). Echidna überprüft vom Benutzer bereitgestellte Sicherheitseigenschaften, die in Solidity geschrieben sind. Es könnte Bugs übersehen, da es auf zufälliger Erkundung basiert.

**Symbolische Ausführung** mit hevm führt die aufwendigste Analyse durch. Wie Echidna überprüft es vom Benutzer bereitgestellte Eigenschaften. Es benötigt mehr Zeit für die Ausführung, und komplexer Code kann zu einem Timeout führen oder ein nicht eindeutiges Ergebnis liefern. Wenn es jedoch abgeschlossen ist, kann es die Gültigkeit einer Eigenschaft beweisen und meldet keine falschen Alarme. Der integrierte [SMTChecker](https://docs.soliditylang.org/en/latest/smtchecker.html) des Solidity-Compilers ist eine weitere Option der formalen Verifikation zur Überprüfung von `assert`-Anweisungen.

## Empfohlener Workflow {#suggested-workflow}

Beginnen Sie mit den integrierten Detektoren von Slither, um sicherzustellen, dass keine einfachen Bugs vorhanden sind oder später eingeführt werden. Verwenden Sie Slither, um Eigenschaften im Zusammenhang mit Vererbung, Variablenabhängigkeiten und strukturellen Problemen zu überprüfen. Wenn die Codebasis wächst, verwenden Sie Echidna, um komplexere Eigenschaften der Zustandsmaschine zu testen. Kehren Sie zu Slither zurück, um benutzerdefinierte Überprüfungen für Schutzmechanismen zu entwickeln, die in Solidity nicht verfügbar sind, wie z. B. den Schutz davor, dass eine Funktion überschrieben wird. Verwenden Sie schließlich die symbolische Ausführung, um eine gezielte Verifikation kritischer Sicherheitseigenschaften durchzuführen, z. B. arithmetische Operationen.

- Verwenden Sie die CLI von Slither, um häufige Probleme zu finden
- Verwenden Sie Echidna, um übergeordnete Sicherheitseigenschaften Ihres Vertrags zu testen
- Verwenden Sie Slither, um benutzerdefinierte statische Überprüfungen zu schreiben
- Verwenden Sie hevm, sobald Sie eine tiefgehende Absicherung kritischer Sicherheitseigenschaften wünschen

**Ein Hinweis zu Unit-Tests**. Unit-Tests sind notwendig, um qualitativ hochwertige Software zu entwickeln. Diese Techniken sind jedoch nicht am besten geeignet, um Sicherheitslücken zu finden. Sie werden typischerweise verwendet, um das positive Verhalten von Code zu testen (d. h. der Code funktioniert im normalen Kontext wie erwartet), während Sicherheitslücken tendenziell in Randfällen (Edge Cases) liegen, die die Entwickler nicht berücksichtigt haben. In unserer Studie von Dutzenden von Smart-Contract-Sicherheitsüberprüfungen [hatte die Abdeckung durch Unit-Tests keine Auswirkungen auf die Anzahl oder den Schweregrad von Sicherheitslücken](https://blog.trailofbits.com/2019/08/08/246-findings-from-our-smart-contract-audits-an-executive-summary/), die wir im Code unserer Kunden gefunden haben.

## Bestimmung von Sicherheitseigenschaften {#determining-security-properties}

Um Ihren Code effektiv zu testen und zu verifizieren, müssen Sie die Bereiche identifizieren, die Aufmerksamkeit erfordern. Da Ihre für Sicherheit aufgewendeten Ressourcen begrenzt sind, ist es wichtig, die schwachen oder besonders wertvollen Teile Ihrer Codebasis einzugrenzen, um Ihren Aufwand zu optimieren. Threat Modeling (Bedrohungsmodellierung) kann dabei helfen. Ziehen Sie in Betracht, Folgendes zu überprüfen:

- [Schnelle Risikobewertungen (Rapid Risk Assessments)](https://infosec.mozilla.org/guidelines/risk/rapid_risk_assessment.html) (unser bevorzugter Ansatz, wenn die Zeit knapp ist)
- [Leitfaden zur datenzentrierten Systembedrohungsmodellierung](https://csrc.nist.gov/pubs/sp/800/154/ipd) (auch bekannt als NIST 800-154)
- [Shostack Threat Modeling](https://www.amazon.com/Threat-Modeling-Designing-Adam-Shostack/dp/1118809998)
- [STRIDE](<https://wikipedia.org/wiki/STRIDE_(security)>) / [DREAD](<https://wikipedia.org/wiki/DREAD_(risk_assessment_model)>)
- [PASTA](https://wikipedia.org/wiki/Threat_model#P.A.S.T.A.)
- [Verwendung von Assertions](https://blog.regehr.org/archives/1091)

### Komponenten {#components}

Zu wissen, was Sie überprüfen möchten, hilft Ihnen auch bei der Auswahl des richtigen Tools.

Zu den allgemeinen Bereichen, die für Smart Contracts häufig relevant sind, gehören:

- **Zustandsmaschine.** Die meisten Verträge können als Zustandsmaschine dargestellt werden. Ziehen Sie in Betracht zu überprüfen, dass (1) kein ungültiger Zustand erreicht werden kann, (2) wenn ein Zustand gültig ist, dieser auch erreicht werden kann, und (3) kein Zustand den Vertrag blockiert.

  - Echidna (oder Medusa) ist das bevorzugte Tool, um Spezifikationen von Zustandsmaschinen zu testen. hevm kann dann die kritischsten Übergänge verifizieren.

- **Zugriffskontrollen.** Wenn Ihr System privilegierte Benutzer hat (z. B. einen Eigentümer, Controller, ...), müssen Sie sicherstellen, dass (1) jeder Benutzer nur die autorisierten Aktionen ausführen kann und (2) kein Benutzer Aktionen eines privilegierteren Benutzers blockieren kann.

  - Slither, Echidna und hevm können auf korrekte Zugriffskontrollen prüfen. Zum Beispiel kann Slither überprüfen, dass nur auf einer Whitelist stehenden Funktionen der Modifikator `onlyOwner` fehlt. Echidna und hevm sind nützlich für komplexere Zugriffskontrollen, wie z. B. eine Berechtigung, die nur erteilt wird, wenn der Vertrag einen bestimmten Zustand erreicht.

- **Arithmetische Operationen.** Die Überprüfung der Fehlerfreiheit der arithmetischen Operationen ist von entscheidender Bedeutung. Seit Solidity 0.8.0 wird die Arithmetik [standardmäßig überprüft](https://docs.soliditylang.org/en/latest/control-structures.html#checked-or-unchecked-arithmetic) und löst bei einem Überlauf/Unterlauf einen Revert aus. Sie müssen jedoch weiterhin jeden `unchecked`-Block überprüfen und andere arithmetische Fehler berücksichtigen, einschließlich Rundungsproblemen, Präzisionsverlust und Fehlern, die den Vertrag blockieren.

  - Die symbolische Ausführung mit hevm ist hier die beste Wahl. Echidna kann verwendet werden, wenn die Arithmetik außerhalb des Anwendungsbereichs des SMT-Solvers liegt.

- **Korrektheit der Vererbung.** Solidity-Verträge stützen sich stark auf Mehrfachvererbung. Fehler wie eine verdeckende (shadowing) Funktion, der ein `super`-Aufruf fehlt, und eine falsch interpretierte C3-Linearisierungsreihenfolge können leicht eingeführt werden.

  - Slither ist das Tool, um die Erkennung dieser Probleme sicherzustellen.

- **Externe Interaktionen.** Verträge interagieren miteinander, und einigen externen Verträgen sollte nicht vertraut werden. Wenn sich Ihr Vertrag beispielsweise auf externe Orakel verlässt, bleibt er dann sicher, wenn die Hälfte der verfügbaren Orakel kompromittiert ist?

  - Echidna und hevm sind die beste Wahl, um externe Interaktionen mit Ihren Verträgen zu testen. Verwenden Sie Mock-Verträge als Stellvertreter für die externen Verträge, denen Sie nicht vertrauen.

- **Standardkonformität.** Ethereum-Standards (z. B. ERC-20) haben eine Geschichte von Fehlern in ihrem Design. Seien Sie sich der Einschränkungen des Standards bewusst, auf dem Sie aufbauen.
  - Slither, Echidna und hevm helfen Ihnen dabei, Abweichungen von einem bestimmten Standard zu erkennen.

### Spickzettel zur Tool-Auswahl {#tool-selection-cheatsheet}

| Komponente | Tools | Beispiele |
| ----------------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Zustandsmaschine | Echidna, hevm | |
| Zugriffskontrolle | Slither, Echidna, hevm | [Slither-Übung 2](https://github.com/crytic/slither/blob/master/docs/src/tutorials/exercise2.md), [Echidna-Übung 2](https://github.com/crytic/building-secure-contracts/blob/master/program-analysis/echidna/exercises/Exercise-2.md) |
| Arithmetische Operationen | hevm, Echidna | [Echidna-Übung 1](https://github.com/crytic/building-secure-contracts/blob/master/program-analysis/echidna/exercises/Exercise-1.md), [hevm Forge-Test-Tutorial](https://hevm.dev/std-test-tutorial.html) |
| Korrektheit der Vererbung | Slither | [Slither-Übung 1](https://github.com/crytic/slither/blob/master/docs/src/tutorials/exercise1.md) |
| Externe Interaktionen | Echidna, hevm | |
| Standardkonformität | Slither, Echidna, hevm | [`slither-erc`](https://github.com/crytic/slither/wiki/ERC-Conformance) |

Andere Bereiche müssen je nach Ihren Zielen überprüft werden, aber diese groben Schwerpunktbereiche sind ein guter Ausgangspunkt für jedes Smart-Contract-System.

Unsere öffentlichen Audits enthalten Beispiele für verifizierte oder getestete Eigenschaften. Ziehen Sie in Betracht, die `Automated Testing and Verification`-Abschnitte der folgenden Berichte zu lesen, um reale Sicherheitseigenschaften zu überprüfen:

- [0x](https://github.com/trailofbits/publications/blob/master/reviews/0x-protocol.pdf)
- [Balancer](https://github.com/trailofbits/publications/blob/master/reviews/BalancerCore.pdf)
