---
title: Wie man Slither verwendet, um Fehler in Smart Contracts zu finden
description: Wie man Slither verwendet, um automatisch Fehler in Smart Contracts zu finden
author: Trailofbits
lang: de
tags: ["Solidity", "Smart Contracts", "Sicherheit", "Testen"]
skill: advanced
breadcrumb: Slither
published: 2020-06-09
source: Building secure contracts
sourceUrl: https://github.com/crytic/slither/tree/master/docs/src/tutorials
---

## Wie man Slither verwendet {#how-to-use-slither}

Das Ziel dieses Tutorials ist es zu zeigen, wie man Slither verwendet, um automatisch Fehler in Smart Contracts zu finden.

- [Installation](#installation)
- [Verwendung der Befehlszeile](#command-line)
- [Einführung in die statische Analyse](#static-analysis): Kurze Einführung in die statische Analyse
- [API](#api-basics): Beschreibung der Python-API

## Installation {#installation}

Slither erfordert Python 3.10 oder neuer. Es kann mit [uv](https://github.com/astral-sh/uv), mit pip innerhalb einer virtuellen Umgebung oder über Docker installiert werden.

Slither über uv:

```sh
uv tool install slither-analyzer
```

Slither über pip, innerhalb einer virtuellen Umgebung:

```sh
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install slither-analyzer
```

Sofern Ihr Projekt kein [unterstütztes Kompilierungs-Framework](https://github.com/crytic/crytic-compile) wie Foundry oder Hardhat verwendet, benötigt Slither den Solidity-Compiler (`solc`). Mit [solc-select](https://github.com/crytic/solc-select) können Sie Compiler-Versionen installieren und zwischen ihnen wechseln. Die obige pip-Installation schließt es in der virtuellen Umgebung ein; mit uv installieren Sie es mit `uv tool install solc-select`. Wählen Sie die Version, die Ihre Verträge verwenden, zum Beispiel:

```sh
solc-select install 0.8.28
solc-select use 0.8.28
```

Slither über Docker:

```sh
docker pull ghcr.io/trailofbits/eth-security-toolbox:nightly
docker run -it -v "$PWD":/share ghcr.io/trailofbits/eth-security-toolbox:nightly
```

_Der letzte Befehl führt die [eth-security-toolbox](https://github.com/trailofbits/eth-security-toolbox) in einem Docker aus, der Zugriff auf Ihr aktuelles Verzeichnis hat. Sie können die Dateien von Ihrem Host ändern und die Tools auf den Dateien aus dem Docker ausführen._

Führen Sie innerhalb von Docker Folgendes aus:

```sh
cd /share
```

Das Image wird mit mehreren vorinstallierten `solc`-Versionen geliefert. Verwenden Sie `solc-select versions`, um sie aufzulisten, und `solc-select install` sowie `solc-select use` wie oben gezeigt, um die Versionen zu wechseln.

### Ausführen eines Skripts {#running-a-script}

Um ein Python-Skript mit Python 3 auszuführen:

```sh
python3 script.py
```

### Befehlszeile {#command-line}

**Befehlszeile im Vergleich zu benutzerdefinierten Skripten.** Slither wird mit einer Reihe vordefinierter Detektoren geliefert, die viele häufige Fehler finden. Der Aufruf von Slither über die Befehlszeile führt alle Detektoren aus, ohne dass detaillierte Kenntnisse der statischen Analyse erforderlich sind:

```sh
slither project_paths
```

Zusätzlich zu den Detektoren verfügt Slither über Code-Review-Funktionen durch seine [Printers](https://github.com/crytic/slither#printers) und [Tools](https://github.com/crytic/slither#tools).

## Statische Analyse {#static-analysis}

Die Funktionen und das Design des statischen Analyse-Frameworks von Slither wurden in Blogbeiträgen ([1](https://blog.trailofbits.com/2018/10/19/slither-a-solidity-static-analysis-framework/), [2](https://blog.trailofbits.com/2019/05/27/slither-the-leading-static-analyzer-for-smart-contracts/)) und einem [wissenschaftlichen Artikel](https://github.com/trailofbits/publications/blob/master/papers/wetseb19.pdf) beschrieben.

Statische Analyse gibt es in verschiedenen Ausprägungen. Sie wissen wahrscheinlich, dass Compiler wie [clang](https://clang-analyzer.llvm.org/) und [gcc](https://lwn.net/Articles/806099/) auf diesen Forschungstechniken basieren, aber sie bilden auch die Grundlage für ([Infer](https://fbinfer.com/), [CodeClimate](https://codeclimate.com/), [FindBugs](https://findbugs.sourceforge.net/) und Tools, die auf formalen Methoden basieren, wie [Frama-C](https://frama-c.com/) und [Polyspace](https://www.mathworks.com/products/polyspace.html).

Wir werden hier nicht erschöpfend auf statische Analysetechniken und Forscher eingehen. Stattdessen konzentrieren wir uns darauf, was nötig ist, um zu verstehen, wie Slither funktioniert, damit Sie es effektiver nutzen können, um Fehler zu finden und Code zu verstehen.

- [Code-Darstellung](#code-representation)
- [Code-Analyse](#analysis)
- [Zwischendarstellung](#intermediate-representation)

### Code-Darstellung {#code-representation}

Im Gegensatz zu einer dynamischen Analyse, die einen einzelnen Ausführungspfad betrachtet, berücksichtigt die statische Analyse alle Pfade gleichzeitig. Dazu stützt sie sich auf eine andere Code-Darstellung. Die beiden häufigsten sind der abstrakte Syntaxbaum (Abstract Syntax Tree, AST) und der Kontrollflussgraph (Control Flow Graph, CFG).

### Abstrakte Syntaxbäume (AST) {#abstract-syntax-trees-ast}

ASTs werden jedes Mal verwendet, wenn der Compiler Code parst. Es ist wahrscheinlich die grundlegendste Struktur, auf der eine statische Analyse durchgeführt werden kann.

Kurz gesagt ist ein AST ein strukturierter Baum, bei dem normalerweise jedes Blatt eine Variable oder eine Konstante enthält und interne Knoten Operanden oder Kontrollflussoperationen sind. Betrachten Sie den folgenden Code:

```solidity
function safeAdd(uint a, uint b) pure internal returns(uint){
    if(a + b <= a){
        revert();
    }
    return a + b;
}
```

Der entsprechende AST wird hier gezeigt:

![AST](./ast.png)

Slither verwendet den von solc exportierten AST.

Obwohl der AST einfach zu erstellen ist, handelt es sich um eine verschachtelte Struktur. Manchmal ist dies nicht am einfachsten zu analysieren. Um beispielsweise die vom Ausdruck `a + b <= a` verwendeten Operationen zu identifizieren, müssen Sie zuerst `<=` und dann `+` analysieren. Ein gängiger Ansatz ist die Verwendung des sogenannten Visitor-Patterns, das rekursiv durch den Baum navigiert. Slither enthält einen generischen Visitor in [`ExpressionVisitor`](https://github.com/crytic/slither/blob/master/slither/visitors/expression/expression.py).

Der folgende Code verwendet `ExpressionVisitor`, um zu erkennen, ob der Ausdruck eine Addition enthält:

```python
from slither.visitors.expression.expression import ExpressionVisitor
from slither.core.expressions.binary_operation import BinaryOperationType

class HasAddition(ExpressionVisitor):

    def __init__(self, expression):
        # Muss vor super().__init__() gesetzt werden, das den Ausdruck besucht
        self._result = False
        super().__init__(expression)

    def result(self):
        return self._result

    def _post_binary_operation(self, expression):
        if expression.type == BinaryOperationType.ADDITION:
            self._result = True

visitor = HasAddition(expression) # expression ist der zu testende Ausdruck
print(f'The expression {expression} has a addition: {visitor.result()}')
```

### Kontrollflussgraph (CFG) {#control-flow-graph-cfg}

Die zweithäufigste Code-Darstellung ist der Kontrollflussgraph (CFG). Wie der Name schon sagt, handelt es sich um eine graphenbasierte Darstellung, die alle Ausführungspfade aufzeigt. Jeder Knoten enthält eine oder mehrere Anweisungen. Kanten im Graphen stellen die Kontrollflussoperationen dar (if/then/else, Schleife usw.). Der CFG unseres vorherigen Beispiels ist:

![CFG](./cfg.png)

Der CFG ist die Darstellung, auf der die meisten Analysen aufbauen.

Es gibt viele andere Code-Darstellungen. Jede Darstellung hat Vor- und Nachteile, je nachdem, welche Analyse Sie durchführen möchten.

### Analyse {#analysis}

Die einfachste Art von Analysen, die Sie mit Slither durchführen können, sind syntaktische Analysen.

### Syntaxanalyse {#syntax-analysis}

Slither kann durch die verschiedenen Komponenten des Codes und deren Darstellung navigieren, um Inkonsistenzen und Schwachstellen mithilfe eines Ansatzes zu finden, der dem Pattern-Matching ähnelt.

Beispielsweise suchen die folgenden Detektoren nach syntaxbezogenen Problemen:

- [Shadowing von Zustandsvariablen](https://github.com/crytic/slither/wiki/Detector-Documentation#state-variable-shadowing): iteriert über alle Zustandsvariablen und prüft, ob eine davon eine Variable aus einem geerbten Vertrag überschattet ([state.py#L51-L62](https://github.com/crytic/slither/blob/0441338e055ab7151b30ca69258561a5a793f8ba/slither/detectors/shadowing/state.py#L51-L62))

- [Falsche ERC-20-Schnittstelle](https://github.com/crytic/slither/wiki/Detector-Documentation#incorrect-erc20-interface): sucht nach falschen ERC-20-Funktionssignaturen ([incorrect_erc20_interface.py#L34-L55](https://github.com/crytic/slither/blob/0441338e055ab7151b30ca69258561a5a793f8ba/slither/detectors/erc/incorrect_erc20_interface.py#L34-L55))

### Semantische Analyse {#semantic-analysis}

Im Gegensatz zur Syntaxanalyse geht eine semantische Analyse tiefer und analysiert die „Bedeutung“ des Codes. Diese Familie umfasst einige breite Arten von Analysen. Sie führen zu leistungsfähigeren und nützlicheren Ergebnissen, sind aber auch komplexer zu schreiben.

Semantische Analysen werden für die fortschrittlichsten Erkennungen von Schwachstellen verwendet.

#### Datenabhängigkeitsanalyse {#fixed-point-computation}

Eine Variable `variable_a` wird als datenabhängig von `variable_b` bezeichnet, wenn es einen Pfad gibt, für den der Wert von `variable_a` durch `variable_b` beeinflusst wird.

Im folgenden Code ist `variable_a` abhängig von `variable_b`:

```solidity
// ...
variable_a = variable_b + 1;
```

Slither verfügt über integrierte Funktionen zur [Datenabhängigkeit](https://github.com/crytic/slither/wiki/data-dependency), dank seiner Zwischendarstellung (die in einem späteren Abschnitt besprochen wird).

Ein Beispiel für die Verwendung von Datenabhängigkeiten findet sich im [Detektor für gefährliche strikte Gleichheit](https://github.com/crytic/slither/wiki/Detector-Documentation#dangerous-strict-equalities). Hier sucht Slither nach einem strikten Gleichheitsvergleich mit einem gefährlichen Wert ([incorrect_strict_equality.py#L86-L87](https://github.com/crytic/slither/blob/6d86220a53603476f9567c3358524ea4db07fb25/slither/detectors/statements/incorrect_strict_equality.py#L86-L87)) und informiert den Benutzer darüber, dass er `>=` oder `<=` anstelle von `==` verwenden sollte, um zu verhindern, dass ein Angreifer den Vertrag in eine Falle lockt. Unter anderem betrachtet der Detektor den Rückgabewert eines Aufrufs von `balanceOf(address)` als gefährlich ([incorrect_strict_equality.py#L63-L64](https://github.com/crytic/slither/blob/6d86220a53603476f9567c3358524ea4db07fb25/slither/detectors/statements/incorrect_strict_equality.py#L63-L64)) und verwendet die Datenabhängigkeits-Engine, um dessen Verwendung zu verfolgen.

#### Fixpunktberechnung {#fixed-point-computation-2}

Wenn Ihre Analyse durch den CFG navigiert und den Kanten folgt, werden Sie wahrscheinlich bereits besuchte Knoten sehen. Wenn beispielsweise eine Schleife wie unten gezeigt dargestellt wird:

```solidity
for(uint i; i < range; ++i){
    variable_a += 1;
}
```

Ihre Analyse muss wissen, wann sie anhalten soll. Hier gibt es zwei Hauptstrategien: (1) jeden Knoten eine endliche Anzahl von Malen iterieren, (2) einen sogenannten _Fixpunkt_ berechnen. Ein Fixpunkt bedeutet im Grunde, dass die Analyse dieses Knotens keine aussagekräftigen Informationen liefert.

Ein Beispiel für die Verwendung eines Fixpunkts findet sich in den Wiedereintritt-Detektoren: Slither untersucht die Knoten und sucht nach externen Aufrufen sowie Schreib- und Lesezugriffen auf den Speicher. Sobald es einen Fixpunkt erreicht hat ([reentrancy.py#L312-L319](https://github.com/crytic/slither/blob/eef5df948b8992eff85786b6b0bb4a193933e2c9/slither/detectors/reentrancy/reentrancy.py#L312-L319)), stoppt es die Untersuchung und analysiert die Ergebnisse, um zu sehen, ob ein Wiedereintritt vorliegt, und zwar durch verschiedene Wiedereintritt-Muster ([reentrancy_benign.py](https://github.com/crytic/slither/blob/b275bcc824b1b932310cf03b6bfb1a1fef0ebae1/slither/detectors/reentrancy/reentrancy_benign.py), [reentrancy_read_before_write.py](https://github.com/crytic/slither/blob/b275bcc824b1b932310cf03b6bfb1a1fef0ebae1/slither/detectors/reentrancy/reentrancy_read_before_write.py), [reentrancy_eth.py](https://github.com/crytic/slither/blob/b275bcc824b1b932310cf03b6bfb1a1fef0ebae1/slither/detectors/reentrancy/reentrancy_eth.py)).

Das Schreiben von Analysen mit effizienter Fixpunktberechnung erfordert ein gutes Verständnis dafür, wie die Analyse ihre Informationen weitergibt.

### Zwischendarstellung {#intermediate-representation}

Eine Zwischendarstellung (Intermediate Representation, IR) ist eine Sprache, die für die statische Analyse besser geeignet sein soll als die ursprüngliche. Slither übersetzt Solidity in seine eigene IR: [SlithIR](https://github.com/crytic/slither/wiki/SlithIR).

Das Verständnis von SlithIR ist nicht erforderlich, wenn Sie nur grundlegende Prüfungen schreiben möchten. Es ist jedoch nützlich, wenn Sie planen, fortgeschrittene semantische Analysen zu schreiben. Die Printers [SlithIR](https://github.com/crytic/slither/wiki/Printer-documentation#slithir) und [SSA](https://github.com/crytic/slither/wiki/Printer-documentation#slithir-ssa) helfen Ihnen zu verstehen, wie der Code übersetzt wird.

## API-Grundlagen {#api-basics}

Slither verfügt über eine API, mit der Sie grundlegende Attribute des Vertrags und seiner Funktionen untersuchen können.

So laden Sie eine Codebasis:

```python
from slither import Slither
slither = Slither('/path/to/project')

```

### Erkunden von Verträgen und Funktionen {#exploring-contracts-and-functions}

Ein `Slither`-Objekt hat:

- `contracts (list(Contract)`: Liste der Verträge
- `contracts_derived (list(Contract)`: Liste der Verträge, die nicht von einem anderen Vertrag geerbt werden (Teilmenge der Verträge)
- `get_contract_from_name (str)`: Gibt eine Liste der Verträge mit diesem Namen zurück (verwenden Sie `[0]` für den ersten)

Ein `Contract`-Objekt hat:

- `name (str)`: Name des Vertrags
- `functions (list(Function))`: Liste der Funktionen
- `modifiers (list(Modifier))`: Liste der Funktionen
- `all_functions_called (list(Function/Modifier))`: Liste aller internen Funktionen, die durch den Vertrag erreichbar sind
- `inheritance (list(Contract))`: Liste der geerbten Verträge
- `get_function_from_signature (str)`: Gibt eine Funktion anhand ihrer Signatur zurück
- `get_modifier_from_signature (str)`: Gibt einen Modifier anhand seiner Signatur zurück
- `get_state_variable_from_name (str)`: Gibt eine Zustandsvariable anhand ihres Namens zurück

Ein `Function`- oder ein `Modifier`-Objekt hat:

- `name (str)`: Name der Funktion
- `contract (contract)`: Der Vertrag, in dem die Funktion deklariert ist
- `nodes (list(Node))`: Liste der Knoten, aus denen der CFG der Funktion/des Modifiers besteht
- `entry_point (Node)`: Einstiegspunkt des CFG
- `variables_read (list(Variable))`: Liste der gelesenen Variablen
- `variables_written (list(Variable))`: Liste der geschriebenen Variablen
- `state_variables_read (list(StateVariable))`: Liste der gelesenen Zustandsvariablen (Teilmenge von `variables_read`)
- `state_variables_written (list(StateVariable))`: Liste der geschriebenen Zustandsvariablen (Teilmenge von `variables_written`)
