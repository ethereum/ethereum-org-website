---
title: "Verkle-Bäume"
description: "Eine allgemeine Beschreibung von Verkle-Bäumen und warum Ethereums Pläne für den Zustandsbaum zu einem binären Baum übergegangen sind"
lang: de
template: roadmap
summaryPoints:
  - Entdecken Sie, was Verkle-Bäume sind
  - Lesen Sie, warum Verkle-Bäume zugunsten eines binären Baums zurückgestellt wurden
---

Verkle-Bäume (ein Kofferwort aus „Vector Commitment“ und „Merkle-Bäumen“) sind eine Datenstruktur, die verwendet werden kann, um [Ethereum](/)-Knoten zu aktualisieren, sodass sie aufhören können, große Mengen an Zustandsdaten zu speichern, ohne die Fähigkeit zu verlieren, Blöcke zu validieren.

Verkle-Bäume wurden in [EIP-6800](https://eips.ethereum.org/EIPS/eip-6800) als Ethereums nächster Zustandsbaum vorgeschlagen, aber dieser Vorschlag stagniert nun und wurde zugunsten eines binären Baums zurückgestellt. Der aktuelle Vorschlag ist ein partitionierter binärer Baum ([EIP-8297](https://eips.ethereum.org/EIPS/eip-8297)), der auf einem früheren Entwurf für einen binären Baum aufbaut ([EIP-7864](https://eips.ethereum.org/EIPS/eip-7864)). Der binäre Baum verfolgt das gleiche Ziel von kleinen Zeugen für zustandslose Clients. Diese Seite erklärt, wie Verkle-Bäume funktionieren und warum sich die Forschung auf einen binären Baum verlagert hat.

## Zustandslosigkeit {#statelessness}

Verkle-Bäume wurden als ein Schritt auf dem Weg zu zustandslosen Ethereum-Clients konzipiert. Zustandslose Clients sind solche, die nicht die gesamte Zustandsdatenbank speichern müssen, um eingehende Blöcke zu validieren. Anstatt ihre eigene lokale Kopie des Ethereum-Zustands zur Verifizierung von Blöcken zu verwenden, nutzen zustandslose Clients einen „Zeugen“ für die Zustandsdaten, der mit dem Block ankommt. Ein Zeuge ist eine Sammlung einzelner Teile der Zustandsdaten, die zur Ausführung einer bestimmten Menge von Transaktionen erforderlich sind, sowie ein kryptographischer Beweis, dass der Zeuge wirklich Teil der vollständigen Daten ist. Der Zeuge wird _anstelle_ der Zustandsdatenbank verwendet. Damit dies funktioniert, müssen die Zeugen sehr klein sein, damit sie rechtzeitig sicher über das Netzwerk übertragen werden können, sodass Validatoren sie innerhalb eines 12-Sekunden-Slots verarbeiten können. Die aktuelle Zustandsdatenstruktur ist nicht geeignet, da die Zeugen zu groß sind. Verkle-Bäume wurden entwickelt, um dieses Problem zu lösen, indem sie kleine Zeugen ermöglichen und so eine der Haupthürden für zustandslose Clients beseitigen.

<ExpandableCard title="Warum wollen wir zustandslose Clients?" eventCategory="/roadmap/verkle-trees" eventName="clicked why do we want stateless clients?">

Ethereum-Clients verwenden derzeit eine Datenstruktur, die als [Merkle-Patricia-Trie](/developers/docs/data-structures-and-encoding/patricia-merkle-trie/) bekannt ist, um ihre Zustandsdaten zu speichern. Informationen über einzelne Konten werden in Blättern des Tries gespeichert, und jeder Verzweigungsknoten, der bis zu 16 Kinder haben kann, wird Ebene für Ebene mit den Hashes seiner Kinder gehasht, bis nur noch ein einziger Hash übrig bleibt. Dieser letzte Hash wird als „Wurzel“ bezeichnet. Um Blöcke zu verifizieren, führen Ethereum-Clients alle Transaktionen in einem Block aus und aktualisieren ihren lokalen Zustands-Trie. Der Block gilt als gültig, wenn die Wurzel des lokalen Baums mit der vom Block-Proposer bereitgestellten identisch ist, da jegliche Unterschiede in der Berechnung durch den Block-Proposer und den validierenden Knoten dazu führen würden, dass der Wurzel-Hash völlig anders ist. Das Problem dabei ist, dass die Verifizierung der Blockchain erfordert, dass jeder Full Node den gesamten Zustand von Ethereum aufrechterhält, zusammen mit einer Aufzeichnung der jüngsten Änderungen, damit er Chain-Reorgs bewältigen kann. Dies erfordert, dass Clients Zugriff auf eine große Menge an Speicherplatz haben, was eine Hürde für den Betrieb von Full Nodes auf billiger, stromsparender Hardware darstellt. Eine Lösung hierfür besteht darin, den Zustands-Trie auf eine effizientere Struktur (wie einen Verkle-Baum oder einen binären Baum) zu aktualisieren, die mithilfe eines kleinen „Zeugen“ für die Daten zusammengefasst werden kann, der anstelle der vollständigen Zustandsdaten geteilt werden kann. Die Umformatierung der Zustandsdaten in eine neue Baumstruktur ist ein Sprungbrett für den Übergang zu zustandslosen Clients.

</ExpandableCard>

## Was ist ein Zeuge und warum brauchen wir ihn? {#what-is-a-witness}

Einen Block zu verifizieren bedeutet, die im Block enthaltenen Transaktionen erneut auszuführen, die Änderungen auf Ethereums Zustands-Trie anzuwenden und den neuen Wurzel-Hash zu berechnen. Ein verifizierter Block ist ein Block, dessen berechneter Zustands-Wurzel-Hash mit dem im Block bereitgestellten übereinstimmt (denn das bedeutet, dass der Block-Proposer die Berechnung wirklich so durchgeführt hat, wie er behauptet). In heutigen Ethereum-Clients erfordert die Aktualisierung des Zustands Zugriff auf den gesamten Zustands-Trie, was eine große Datenstruktur ist, die lokal gespeichert werden muss. Ein Zeuge enthält nur die Fragmente der Zustandsdaten, die zur Ausführung der Transaktionen im Block erforderlich sind. Ein Validator kann dann nur diese Fragmente verwenden, um zu verifizieren, dass der Block-Proposer die Block-Transaktionen ausgeführt und den Zustand korrekt aktualisiert hat. Dies bedeutet jedoch, dass der Zeuge zwischen Peers im Ethereum-Netzwerk schnell genug übertragen werden muss, um von jedem Knoten sicher innerhalb eines 12-Sekunden-Slots empfangen und verarbeitet zu werden. Wenn der Zeuge zu groß ist, könnte es für einige Knoten zu lange dauern, ihn herunterzuladen und mit der Chain Schritt zu halten. Dies ist eine zentralisierende Kraft, da es bedeutet, dass nur Knoten mit schnellen Internetverbindungen an der Validierung von Blöcken teilnehmen können. Mit ausreichend kleinen Zeugen, wie sie Verkle-Bäume erzeugen sollten, müsste ein zustandsloser Client nicht die vollständige Zustandsdatenbank auf seiner Festplatte speichern. Er könnte einen Block mithilfe des Blocks, des ihn begleitenden Zustands-Zeugen und der zuvor verifizierten Zustandswurzel verifizieren. Leider sind die Zeugen, die aus dem heutigen hexären Merkle-Patricia-Trie erzeugt werden können, zu groß, um zustandslose Clients zu unterstützen.

## Warum ermöglichen Verkle-Bäume kleinere Zeugen? {#why-do-verkle-trees-enable-smaller-witnesses}

Die Struktur des heutigen hexären Merkle-Patricia-Tries macht die Größe der Zeugen sehr groß – zu groß, um sie innerhalb eines 12-Sekunden-Slots sicher zwischen Peers zu übertragen. Dies liegt daran, dass der Zeuge ein Pfad ist, der die Daten, die in Blättern gehalten werden, mit dem Wurzel-Hash verbindet. Um die Daten zu verifizieren, ist es notwendig, nicht nur alle Zwischen-Hashes zu haben, die jedes Blatt mit der Wurzel verbinden, sondern auch alle „Geschwister“-Knoten. Jeder Knoten im Beweis hat ein Geschwisterkind, mit dem er gehasht wird, um den nächsten Hash im Trie nach oben zu erstellen. Das sind eine Menge Daten. Verkle-Bäume wurden entwickelt, um die Größe des Zeugen zu reduzieren, indem die Entfernung zwischen den Blättern des Baums und seiner Wurzel verkürzt wird und die Notwendigkeit entfällt, Geschwisterknoten zur Verifizierung des Wurzel-Hashes bereitzustellen. Sie taten dies, indem sie die Hashes in einem Merkle-Baum durch [Vektor-Commitments](https://blog.ethereum.org/2021/12/02/verkle-tree-structure) ersetzten, die viel breitere Knoten effizient machen. Das in [EIP-6800](https://eips.ethereum.org/EIPS/eip-6800) vorgeschlagene Design verwendete Pedersen-Commitments, die auf elliptischen Kurven basieren, und ein einziger kompakter [Multiproof](https://dankradfeist.de/ethereum/2021/06/18/pcs-multiproofs.html) konnte viele abgerufene Werte auf einmal abdecken.

Der Öffnungsbeweis ist nur ein Teil eines Zeugen. Ein Zeuge enthält auch die abgerufenen Werte selbst und die Commitments entlang ihrer Pfade zur Wurzel, sodass seine Größe immer noch mit der Menge an Zustand wächst, auf die ein Block zugreift. EIP-6800 schätzte im Durchschnitt etwa 200 Bytes pro abgerufenem Konto, verglichen mit fast 3 kB für den heutigen hexären Merkle-Patricia-Trie, was die Zeugen für zustandslose Clients akzeptabel klein gemacht hätte.

<ExpandableCard title="Um wie viel genau können Verkle-Bäume die Zeugengröße reduzieren?" eventCategory="/roadmap/verkle-trees" eventName="clicked exactly how much can Verkle trees reduce witness size?">

Die Größe des Zeugen variiert je nach Anzahl der darin enthaltenen Blätter. Angenommen, der Zeuge deckt 1000 Blätter ab, wäre ein Zeuge für den heutigen hexären Merkle-Patricia-Trie etwa 3,5 MB groß (unter der Annahme von 7 Ebenen im Trie). Ein Zeuge für dieselben Daten in einem Verkle-Baum (unter der Annahme von 4 Ebenen im Baum) wäre etwa 150 kB groß – **etwa 23-mal kleiner**. Diese Reduzierung der Zeugengröße hätte die Zeugen für zustandslose Clients akzeptabel klein gemacht.

</ExpandableCard>

## Wie ist die Struktur eines Verkle-Baums? {#what-is-the-structure-of-a-verkle-tree}

Verkle-Bäume sind `(key,value)`-Paare, bei denen die Schlüssel 32-Byte-Elemente sind, die aus einem 31-Byte-_Stamm_ und einem Einzel-Byte-_Suffix_ bestehen. Diese Schlüssel sind in _Erweiterungsknoten_ und _innere_ Knoten organisiert. Erweiterungsknoten repräsentieren einen einzelnen Stamm für 256 Kinder mit unterschiedlichen Suffixen. Innere Knoten haben ebenfalls 256 Kinder, aber sie können andere Erweiterungsknoten sein. Der Hauptunterschied zwischen dem Verkle-Baum und der Merkle-Patricia-Trie-Struktur besteht darin, dass der Verkle-Baum viel flacher ist, was bedeutet, dass es weniger Zwischenknoten gibt, die ein Blatt mit der Wurzel verbinden, und daher weniger Daten erforderlich sind, um einen Beweis zu generieren.

<VerkleTreeDiagram />

[Lesen Sie mehr über die Struktur von Verkle-Bäumen](https://blog.ethereum.org/2021/12/02/verkle-tree-structure)

## Aktueller Fortschritt {#current-progress}

[EIP-6800](https://eips.ethereum.org/EIPS/eip-6800), der Vorschlag, den Zustand von Ethereum in einen einheitlichen Verkle-Baum zu überführen, stagniert nun. Der aktuelle Vorschlag für den Zustandsbaum ist ein partitionierter binärer Baum, der in [EIP-8297](https://eips.ethereum.org/EIPS/eip-8297) spezifiziert ist. Er baut auf [EIP-7864](https://eips.ethereum.org/EIPS/eip-7864) auf, einem früheren Entwurf für einen einheitlichen binären Baum. Beide EIPs sind Entwürfe.

Die Vorschläge für den binären Baum nennen zwei Hauptgründe für die Abkehr von Verkle-Bäumen. Verkle-Bäume stützen sich auf Kryptographie mit elliptischen Kurven, die nicht sicher gegen Quantencomputer ist, sodass sie letztendlich ersetzt werden müssten, während ein binärer Baum nur auf Hashfunktionen beruht. Fortschritte bei Beweissystemen verringern auch den Bedarf an kleinen, schnell zu generierenden Beweisen, die der Hauptvorteil von Verkle-Bäumen waren. Da jeder Knoten in einem binären Baum nur zwei Kinder hat, sind seine Beweise auch viel kleiner als Beweise aus dem heutigen hexären Merkle-Patricia-Trie.

Im partitionierten binären Baum befinden sich Kontodaten, Speicher und Vertrags-Code alle in einem binären Baum. Der Schlüsselraum ist in Zonen für Konto-Header, Vertrags-Code und Speicher unterteilt, und der Vertrags-Code wird in kleine Blöcke zerlegt, die im Baum gespeichert werden. Im Gegensatz zu den in [EIP-4762](https://eips.ethereum.org/EIPS/eip-4762) vorgeschlagenen Änderungen am Zeugen-Gas aus der Verkle-Ära ändert EIP-8297 den Gas-Plan nicht.

Client-Teams sind dieser Änderung gefolgt. Geth hat seinen Code aus der Verkle-Ära entfernt, einschließlich des früheren einheitlichen binären Baums und der Änderungen am Zeugen-Gas aus [EIP-4762](https://eips.ethereum.org/EIPS/eip-4762), und verfügt nun über eine experimentelle Implementierung des partitionierten binären Baums. Eine experimentelle Implementierung für Erigon befindet sich in der Entwicklung.

Der Wechsel zu einem neuen Baum bedeutet, den gesamten bestehenden Zustand von Ethereum zu konvertieren. [EIP-8347](https://eips.ethereum.org/EIPS/eip-8347) schlägt eine Offline-Migration vor: Clients konvertieren den Zustand bei einem endgültigen Anker-Block in den neuen Baum und holen dann auf, indem sie die in Zugriffslisten auf Blockebene aufgezeichneten Änderungen erneut abspielen ([EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)). Ein späteres Netzwerk-Upgrade würde dann die Zustandswurzel vom aktuellen Trie auf den binären Baum umstellen.

Für diese Umstellung wurde noch kein Netzwerk-Upgrade geplant. Der Vorschlag für den Zustandsbaum ist nicht im [Hegotá-Meta-EIP](https://eips.ethereum.org/EIPS/eip-8081) aufgeführt.

## Weiterführende Literatur {#further-reading}

- [EIP-8297: Partitionierter binärer Baum](https://eips.ethereum.org/EIPS/eip-8297)
- [EIP-8347: Offline-Zustandsmigration zum PBT](https://eips.ethereum.org/EIPS/eip-8347)
- [EIP-7864: Ethereum-Zustand unter Verwendung eines einheitlichen binären Baums](https://eips.ethereum.org/EIPS/eip-7864)
- [Wie Hegotá die Zustands-Roadmap beeinflussen kann](https://ethresear.ch/t/how-hegota-can-influence-the-state-roadmap/25895)
- [Die Zukunft des Ethereum-Zustands](https://blog.ethereum.org/2025/12/16/future-of-state)
- [„Completing the Circle: Transitioning from Verkle to Binary Trees in Ethereum“ von Guillaume Ballet auf der EthCC[8]](https://ethcc.io/archives/completing-the-circle-transitioning-from-verkle-to-binary-trees-in-ethereum)

Verkle (historisch):

- [Verkle-Bäume für Zustandslosigkeit](https://verkle.info/)
- [Dankrad Feist erklärt Verkle-Bäume bei PEEPanEIP](https://www.youtube.com/watch?v=RGJOQHzg3UQ)
- [Verkle-Bäume für den Rest von uns](https://web.archive.org/web/20250124132255/https://research.2077.xyz/verkle-trees)
- [Anatomie eines Verkle-Beweises](https://ihagopian.com/posts/anatomy-of-a-verkle-proof)
- [Guillaume Ballet erklärt Verkle-Bäume bei ETHGlobal](https://www.youtube.com/watch?v=f7bEtX3Z57o)
- [„How Verkle trees make Ethereum lean and mean“ von Guillaume Ballet auf der Devcon 6](https://www.youtube.com/watch?v=Q7rStTKwuYs)
- [Piper Merriam über zustandslose Clients von der ETHDenver 2020](https://www.youtube.com/watch?v=0yiZJNciIJ4)
- [Dankrad Feist erklärt Verkle-Bäume und Zustandslosigkeit im Zero-Knowledge-Podcast](https://zeroknowledge.fm/podcast/202/)
- [Vitalik Buterin über Verkle-Bäume](https://vitalik.eth.limo/general/2021/06/18/verkle.html)
- [Dankrad Feist über Verkle-Bäume](https://dankradfeist.de/ethereum/2021/06/18/verkle-trie-for-eth1.html)
- [Verkle-Baum-EIP-Dokumentation](https://notes.ethereum.org/@vbuterin/verkle_tree_eip#Illustration)
- [EIP-6800: Ethereum-Zustand unter Verwendung eines einheitlichen Verkle-Baums](https://eips.ethereum.org/EIPS/eip-6800)
