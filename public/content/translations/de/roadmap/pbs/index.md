---
title: Proposer-Builder-Trennung (PBS)
description: Erfahren Sie, wie und warum Ethereum-Validatoren die Block-Erstellung vom Block-Vorschlag trennen und wie die verankerte PBS (ePBS) dies in das Protokoll integriert.
lang: de
template: roadmap
---

Bei [Ethereum](/) wird in jedem Slot ein Validator ausgewählt, um einen Block vorzuschlagen. Ein Proposer kann den Block lokal erstellen oder ihn von einem spezialisierten Builder beziehen. Diese Aufteilung wird als **Proposer-Builder-Trennung (PBS)** bezeichnet. Im heutigen Mainnet können Validatoren [MEV-Boost](https://github.com/flashbots/mev-boost) verwenden, um Gebote über Relays außerhalb des Ethereum-Protokolls zu erhalten.

Die Integration von PBS in das Protokoll (ePBS) ist aus mehreren Gründen wichtig. Erstens kann sie mit Inklusionslisten zusammenarbeiten, um Transaktionszensur auf Protokollebene zu widerstehen. Zweitens verhindert sie, dass Hobby-Validatoren von institutionellen Akteuren verdrängt werden, die die Rentabilität ihrer Block-Erstellung besser optimieren können. Drittens hilft sie bei der Skalierung von Ethereum, indem sie die Danksharding-Upgrades ermöglicht.

## PBS und Zensurresistenz {#pbs-and-censorship-resistance}

Die Trennung der Block-Erstellung vom Block-Vorschlag verhindert Zensur nicht von allein. Inklusionslisten sind eine Möglichkeit, es Buildern zu erschweren, gültige Transaktionen wegzulassen.

Unter durch die Fork-Choice erzwungenen Inklusionslisten ([FOCIL](/roadmap/hegota/#focil), [EIP-7805](https://eips.ethereum.org/EIPS/eip-7805)) veröffentlicht ein Komitee von Validatoren Listen von Transaktionen aus ihren lokalen Transaktionspools. Bestätigende Validatoren prüfen, ob der Block berechtigte Transaktionen aus den Listen enthält, die sie rechtzeitig erhalten haben. FOCIL wurde für das Hegotá-Upgrade vorgeschlagen, aber die Kernentwickler haben es im Dezember 2026 für Hegotá abgelehnt.

[Verschlüsselte Mempools](https://www.youtube.com/watch?v=fHDjgFcha0M&list=PLpktWkixc1gUqkyc1-iE6TT0RWQTBJELe&index=3) könnten es für Builder und Proposer auch unmöglich machen, zu wissen, welche Transaktionen sie in einen Block aufnehmen, bis der Block bereits übertragen wurde.

<ExpandableCard title="Welche Arten von Zensur behebt PBS?" eventCategory="/roadmap/pbs" eventName="clicked what kinds of censorship does PBS solve?">

Mächtige Organisationen können Druck auf Validatoren ausüben, Transaktionen an oder von bestimmten Adressen zu zensieren. Validatoren beugen sich diesem Druck, indem sie auf der schwarzen Liste stehende Adressen in ihrem Transaktionspool erkennen und sie aus den von ihnen vorgeschlagenen Blöcken weglassen. Nach der PBS wird dies nicht mehr möglich sein, da Block-Proposer nicht wissen werden, welche Transaktionen sie in ihren Blöcken übertragen. Für bestimmte Personen oder Apps kann es wichtig sein, Zensurregeln einzuhalten, zum Beispiel wenn dies in ihrer Region gesetzlich vorgeschrieben ist. In diesen Fällen erfolgt die Einhaltung auf Anwendungsebene, während das Protokoll erlaubnisfrei und zensurfrei bleibt.

</ExpandableCard>

## PBS und MEV {#pbs-and-mev}

**Maximal extrahierbarer Wert (MEV)** bezieht sich darauf, dass Validatoren ihre Rentabilität maximieren, indem sie Transaktionen vorteilhaft anordnen. Häufige Beispiele sind Arbitrage-Swaps an dezentralen Börsen (z. B. Frontrunning eines großen Verkaufs oder Kaufs) oder die Identifizierung von Möglichkeiten zur Liquidierung von Positionen im Bereich der Dezentralisierten Finanzen (DeFi). Die Maximierung von MEV erfordert ausgefeiltes technisches Know-how und maßgeschneiderte Software, die an normale Validatoren angehängt wird, was es viel wahrscheinlicher macht, dass institutionelle Betreiber Einzelpersonen und Hobby-Validatoren bei der MEV-Extraktion übertreffen. Dies bedeutet, dass die Staking-Renditen bei zentralisierten Betreibern wahrscheinlich höher sind, was eine zentralisierende Kraft erzeugt, die das Home-Staking unattraktiv macht.

PBS löst dieses Problem, indem es die Ökonomie von MEV neu konfiguriert. Anstatt dass der Block-Proposer seine eigene MEV-Suche durchführt, wählt er einfach einen Block aus vielen aus, die ihm von Block-Buildern angeboten werden. Die Block-Builder haben möglicherweise eine ausgefeilte MEV-Extraktion durchgeführt, aber die Belohnung dafür geht an den Block-Proposer. Das bedeutet, dass selbst wenn ein kleiner Pool spezialisierter Block-Builder die MEV-Extraktion dominiert, die Belohnung dafür an jeden Validator im Netzwerk gehen könnte, einschließlich einzelner Home-Staker.

<ExpandableCard title="Warum ist es in Ordnung, die Block-Erstellung zu zentralisieren?" eventCategory="/roadmap/pbs" eventName="clicked why is it OK to centralize block building?">

Einzelpersonen könnten aufgrund der höheren Belohnungen, die durch ausgefeilte MEV-Strategien geboten werden, einen Anreiz haben, in Pools zu staken, anstatt auf eigene Faust. Die Trennung der Block-Erstellung vom Block-Vorschlag bedeutet, dass der extrahierte MEV auf mehr Validatoren verteilt wird, anstatt sich beim effektivsten MEV-Searcher zu zentralisieren. Gleichzeitig nimmt die Zulassung spezialisierter Block-Builder Einzelpersonen die Last der Block-Erstellung ab und verhindert auch, dass Einzelpersonen MEV für sich selbst stehlen, während die Anzahl einzelner, unabhängiger Validatoren maximiert wird, die überprüfen können, ob die Blöcke ehrlich sind. Das wichtige Konzept ist die „Beweiser-Verifizierer-Asymmetrie“ (prover-verifier asymmetry), die sich auf die Idee bezieht, dass eine zentralisierte Blockproduktion in Ordnung ist, solange es ein robustes und maximal dezentrales Netzwerk von Validatoren gibt, die beweisen können, dass die Blöcke ehrlich sind. Dezentralisierung ist ein Mittel, kein Endziel – was wir wollen, sind ehrliche Blöcke.
</ExpandableCard>

## PBS und Danksharding {#pbs-and-danksharding}

Danksharding ist der Weg, wie Ethereum auf >100.000 Transaktionen pro Sekunde skalieren und die Gebühren für Rollup-Nutzer minimieren wird. Es stützt sich auf PBS, da es die Arbeitslast für Block-Builder erhöht, die in jedem Slot viel größere Mengen an Blob-Daten verarbeiten müssen. Dies wird wahrscheinlich spezialisierte Builder erfordern, die für diese Aufgabe recht umfangreiche Hardware bereitstellen können. In der aktuellen Situation könnte die Block-Erstellung aufgrund der MEV-Extraktion jedoch ohnehin zunehmend um raffiniertere und leistungsfähigere Betreiber zentralisiert werden. Die Proposer-Builder-Trennung ist ein Weg, diese Realität anzunehmen und zu verhindern, dass sie eine zentralisierende Kraft auf die Blockvalidierung (den wichtigen Teil) oder die Verteilung der Staking-Belohnungen ausübt. Ein großer Nebeneffekt ist, dass die spezialisierten Block-Builder auch bereit und in der Lage sind, die zusätzliche Datenarbeit zu übernehmen, die Danksharding erfordert.

## Aktueller Fortschritt {#current-progress}

Die verankerte Proposer-Builder-Trennung (ePBS, [EIP-7732](https://eips.ethereum.org/EIPS/eip-7732)) bringt diese Trennung in das Protokoll. Sie ist ein Hauptmerkmal des [Glamsterdam-Upgrades](/roadmap/glamsterdam/#epbs). Auf der [Glamsterdam-Seite](/roadmap/glamsterdam/) finden Sie den aktuellen Zeitplan für das Testnetz und Mainnet.

## Weiterführende Literatur {#further-reading}

- [Stand der Forschung: Zensurresistenz unter PBS](https://notes.ethereum.org/@vbuterin/pbs_censorship_resistance)
- [PBS-freundliche Gebührenmarkt-Designs](https://ethresear.ch/t/proposer-block-builder-separation-friendly-fee-market-designs/9725)
- [PBS und Zensurresistenz](https://notes.ethereum.org/@fradamt/H1TsYRfJc#Secondary-auctions)
- [Inklusionslisten](https://notes.ethereum.org/@fradamt/forward-inclusion-lists)
- [EIP-7732: Verankerte Proposer-Builder-Trennung (Enshrined Proposer-Builder Separation)](https://eips.ethereum.org/EIPS/eip-7732)
- [EIP-7805: Durch die Fork-Choice erzwungene Inklusionslisten (FOCIL)](https://eips.ethereum.org/EIPS/eip-7805)
