---
title: Danksharding
description: "Erfahren Sie mehr über Proto-Danksharding und Danksharding – zwei aufeinanderfolgende Upgrades zur Skalierung von Ethereum."
lang: de
template: roadmap
summaryPoints:
  - Danksharding ist ein mehrphasiges Upgrade zur Verbesserung der Skalierbarkeit und Kapazität von Ethereum.
  - Die erste Phase, Proto-Danksharding, fügt Blöcken Daten-Blobs hinzu.
  - Daten-Blobs bieten Rollups eine günstigere Möglichkeit, Daten auf Ethereum zu veröffentlichen, und diese Kosten können in Form von niedrigeren Transaktionsgebühren an die Nutzer weitergegeben werden.
  - Später wird das vollständige Danksharding die Verantwortung für die Verifizierung von Daten-Blobs auf Teilmengen von Knoten verteilen und Ethereum weiter auf mehr als 100.000 Transaktionen pro Sekunde skalieren.
---

**Danksharding** ist der Weg, wie [Ethereum](/) zu einer wirklich skalierbaren Blockchain wird, aber es sind mehrere Protokoll-Upgrades erforderlich, um dorthin zu gelangen. **Proto-Danksharding** ist ein Zwischenschritt auf diesem Weg. Beide zielen darauf ab, Transaktionen auf Layer 2 (L2) für Nutzer so günstig wie möglich zu machen und sollen Ethereum auf >100.000 Transaktionen pro Sekunde skalieren.

## Was ist Proto-Danksharding? {#what-is-protodanksharding}

Proto-Danksharding, auch bekannt als [EIP-4844](https://eips.ethereum.org/EIPS/eip-4844), ist eine Möglichkeit für [Rollups](/layer-2/learn/#how-does-layer-2-work), Blöcken günstigere Daten hinzuzufügen. Der Name stammt von den beiden Forschern, die die Idee vorgeschlagen haben: Protolambda und Dankrad Feist. In der Vergangenheit waren Rollups darin eingeschränkt, wie günstig sie Nutzer-Transaktionen machen können, da sie ihre Transaktionen in `CALLDATA` veröffentlichen.

Dies ist teuer, da es von allen Ethereum-Knoten verarbeitet wird und für immer onchain bleibt, obwohl Rollups die Daten nur für kurze Zeit benötigen. Proto-Danksharding führt Daten-Blobs ein, die gesendet und an Blöcke angehängt werden können. Die Daten in diesen Blobs sind für die EVM nicht zugänglich und werden nach einem festgelegten Zeitraum (zum Zeitpunkt des Schreibens auf 4096 Epochen oder etwa 18 Tage festgelegt) automatisch gelöscht. Das bedeutet, dass Rollups ihre Daten viel günstiger senden und die Einsparungen in Form von günstigeren Transaktionen an die Endnutzer weitergeben können.

<ExpandableCard title="Warum machen Blobs Rollups günstiger?" eventCategory="/roadmap/danksharding" eventName="clicked why do blocks make rollups cheaper?">

Rollups sind eine Möglichkeit, Ethereum zu skalieren, indem Transaktionen offchain gebündelt und die Ergebnisse dann auf Ethereum veröffentlicht werden. Ein Rollup besteht im Wesentlichen aus zwei Teilen: Daten und Ausführungsprüfung. Die Daten sind die vollständige Sequenz von Transaktionen, die von einem Rollup verarbeitet wird, um die Zustandsänderung zu erzeugen, die auf Ethereum veröffentlicht wird. Die Ausführungsprüfung ist die erneute Ausführung dieser Transaktionen durch einen ehrlichen Akteur (einen „Beweiser“), um sicherzustellen, dass die vorgeschlagene Zustandsänderung korrekt ist. Um die Ausführungsprüfung durchzuführen, müssen die Transaktionsdaten lange genug verfügbar sein, damit jeder sie herunterladen und überprüfen kann. Das bedeutet, dass jedes unehrliche Verhalten des Rollup-Sequencers vom Beweiser identifiziert und angefochten werden kann. Sie müssen jedoch nicht für immer verfügbar sein.

</ExpandableCard>

<ExpandableCard title="Warum ist es in Ordnung, die Blob-Daten zu löschen?" eventCategory="/roadmap/danksharding" eventName="clicked why is it OK to delete the blob data?">

Rollups veröffentlichen Commitments zu ihren Transaktionsdaten onchain und stellen die tatsächlichen Daten auch in Daten-Blobs zur Verfügung. Das bedeutet, dass Beweiser überprüfen können, ob die Commitments gültig sind, oder Daten anfechten können, die sie für falsch halten. Auf Knoten-Ebene werden die Daten-Blobs im Konsens-Client gehalten. Die Konsens-Clients attestieren, dass sie die Daten gesehen haben und dass sie im Netzwerk verbreitet wurden. Wenn die Daten für immer aufbewahrt würden, würden diese Clients aufblähen und zu hohen Hardwareanforderungen für den Betrieb von Knoten führen. Stattdessen werden die Daten alle 18 Tage automatisch aus dem Knoten bereinigt. Die Attestierungen der Konsens-Clients zeigen, dass es für Beweiser ausreichend Gelegenheit gab, die Daten zu verifizieren. Die tatsächlichen Daten können von Rollup-Betreibern, Nutzern oder anderen offchain gespeichert werden.

</ExpandableCard>

### Wie werden Blob-Daten verifiziert? {#how-are-blobs-verified}

Rollups veröffentlichen die von ihnen ausgeführten Transaktionen in Daten-Blobs. Sie veröffentlichen auch ein „Commitment“ zu den Daten. Sie tun dies, indem sie eine Polynomfunktion an die Daten anpassen. Diese Funktion kann dann an verschiedenen Punkten ausgewertet werden. Wenn wir beispielsweise eine extrem einfache Funktion `f(x) = 2x-1` definieren, können wir diese Funktion für `x = 1`, `x = 2`, `x = 3` auswerten, was die Ergebnisse `1, 3, 5` liefert. Ein Beweiser wendet dieselbe Funktion auf die Daten an und wertet sie an denselben Punkten aus. Wenn die Originaldaten geändert werden, ist die Funktion nicht identisch, und daher sind es auch nicht die an jedem Punkt ausgewerteten Werte. In der Realität sind das Commitment und der Beweis komplizierter, da sie in kryptografische Funktionen verpackt sind.

### Was ist KZG? {#what-is-kzg}

KZG steht für Kate-Zaverucha-Goldberg – die Namen der drei [ursprünglichen Autoren](https://link.springer.com/chapter/10.1007/978-3-642-17373-8_11) eines Schemas, das einen Daten-Blob auf ein kleines [kryptografisches „Commitment“](https://dankradfeist.de/ethereum/2020/06/16/kate-polynomial-commitments.html) reduziert. Der von einem Rollup eingereichte Daten-Blob muss verifiziert werden, um sicherzustellen, dass sich das Rollup nicht fehlerhaft verhält. Dazu gehört, dass ein Beweiser die Transaktionen im Blob erneut ausführt, um zu überprüfen, ob das Commitment gültig war. Dies ist konzeptionell dasselbe wie die Art und Weise, wie Ausführungs-Clients die Gültigkeit von Ethereum-Transaktionen auf Layer 1 (L1) mithilfe von Merkle-Beweisen überprüfen. KZG ist ein alternativer Beweis, der eine Polynomgleichung an die Daten anpasst. Das Commitment wertet das Polynom an einigen geheimen Datenpunkten aus. Ein Beweiser würde dasselbe Polynom über die Daten legen und es an denselben Werten auswerten, um zu überprüfen, ob das Ergebnis dasselbe ist. Dies ist eine Möglichkeit, die Daten zu verifizieren, die mit Zero-Knowledge-Techniken kompatibel ist, die von einigen Rollups und schließlich anderen Teilen des Ethereum-Protokolls verwendet werden.

KZG-Commitments basieren auf Mathematik, die ein ausreichend leistungsstarker Quantencomputer knacken könnte. Ethereum-Forscher untersuchen, [wie Blob-Daten verifizierbar bleiben können](/roadmap/security/quantum-resistance/#protecting-scaling-networks), während das Netzwerk seine Kryptographie ändert.

### Was war die KZG-Zeremonie? {#what-is-a-kzg-ceremony}

Die KZG-Zeremonie war eine Möglichkeit für viele Menschen aus der gesamten Ethereum-Community, gemeinsam eine geheime zufällige Zahlenfolge zu generieren, die zur Verifizierung von Daten verwendet werden kann. Es ist sehr wichtig, dass diese Zahlenfolge nicht bekannt ist und von niemandem wiederhergestellt werden kann. Um dies sicherzustellen, erhielt jede Person, die an der Zeremonie teilnahm, eine Zeichenfolge vom vorherigen Teilnehmer. Sie erstellten dann einige neue Zufallswerte (z. B. indem sie ihrem Browser erlaubten, die Bewegung ihrer Maus zu messen) und mischten sie mit dem vorherigen Wert. Anschließend sendeten sie den Wert an den nächsten Teilnehmer und zerstörten ihn auf ihrem lokalen Rechner. Solange eine Person in der Zeremonie dies ehrlich getan hat, wird der endgültige Wert für einen Angreifer unerkennbar sein.

Die EIP-4844-KZG-Zeremonie war öffentlich zugänglich und Zehntausende von Menschen nahmen teil, um ihre eigene Entropie (Zufälligkeit) hinzuzufügen. Insgesamt gab es über 140.000 Beiträge, was sie zur weltweit größten Zeremonie ihrer Art macht. Damit die Zeremonie untergraben werden könnte, müssten 100 % dieser Teilnehmer aktiv unehrlich sein. Aus der Perspektive der Teilnehmer besteht, wenn sie wissen, dass sie ehrlich waren, keine Notwendigkeit, jemand anderem zu vertrauen, da sie wissen, dass sie die Zeremonie gesichert haben (sie haben individuell die Anforderung von 1-aus-N ehrlichen Teilnehmern erfüllt).

<ExpandableCard title="Wofür wird die Zufallszahl aus der KZG-Zeremonie verwendet?" eventCategory="/roadmap/danksharding" eventName="clicked why is the random number from the KZG ceremony used for?">

Wenn ein Rollup Daten in einem Blob veröffentlicht, stellt es ein „Commitment“ bereit, das es onchain veröffentlicht. Dieses Commitment ist das Ergebnis der Auswertung eines an die Daten angepassten Polynoms an bestimmten Punkten. Diese Punkte werden durch die in der KZG-Zeremonie generierten Zufallszahlen definiert. Beweiser können dann das Polynom an denselben Punkten auswerten, um die Daten zu verifizieren – wenn sie zu denselben Werten gelangen, sind die Daten korrekt.

</ExpandableCard>

<ExpandableCard title="Warum müssen die KZG-Zufallsdaten geheim bleiben?" eventCategory="/roadmap/danksharding" eventName="clicked why does the KZG random data have to stay secret?">

Wenn jemand die für das Commitment verwendeten zufälligen Positionen kennt, ist es für ihn einfach, ein neues Polynom zu generieren, das an diese spezifischen Punkte passt (d. h. eine „Kollision“). Das bedeutet, sie könnten Daten zum Blob hinzufügen oder daraus entfernen und dennoch einen gültigen Beweis liefern. Um dies zu verhindern, erhalten Beweiser anstelle der tatsächlichen geheimen Positionen die Positionen in einer kryptografischen „Blackbox“ unter Verwendung elliptischer Kurven verpackt. Diese verschlüsseln die Werte effektiv so, dass die ursprünglichen Werte nicht zurückentwickelt werden können, aber mit etwas cleverer Algebra können Beweiser und Verifizierer dennoch Polynome an den Punkten auswerten, die sie repräsentieren.

</ExpandableCard>

<Alert variant="warning">
  Weder Danksharding noch Proto-Danksharding folgen dem traditionellen „Sharding“-Modell, das darauf abzielt, die Blockchain in mehrere Teile aufzuteilen. Shard-Chains sind nicht mehr Teil der Roadmap. Stattdessen verwendet Danksharding verteiltes Daten-Sampling über Blobs hinweg, um Ethereum zu skalieren. Dies ist viel einfacher zu implementieren. Dieses Modell wurde manchmal als „Daten-Sharding“ bezeichnet.
</Alert>

## Was ist Danksharding? {#what-is-danksharding}

Danksharding ist die vollständige Umsetzung der Rollup-Skalierung, die mit Proto-Danksharding begann. Danksharding wird massiv Platz auf Ethereum schaffen, damit Rollups ihre komprimierten Transaktionsdaten ablegen können. Das bedeutet, dass Ethereum problemlos Hunderte von individuellen Rollups unterstützen und Millionen von Transaktionen pro Sekunde zur Realität machen kann.

Vollständiges Danksharding würde es Ethereum ermöglichen, mehr Blob-Daten pro Block zu verarbeiten als Proto-Danksharding. Das Design kombiniert Datenverfügbarkeits-Sampling, das es Knoten ermöglicht, die Verfügbarkeit zu überprüfen, ohne alle Daten herunterzuladen, mit der [Proposer-Builder-Trennung](/roadmap/pbs/), die es spezialisierten Buildern ermöglicht, die Arbeit des Zusammenstellens von Blöcken zu übernehmen. Die verankerte Proposer-Builder-Trennung (ePBS) ist für das [Glamsterdam-Upgrade](/roadmap/glamsterdam/#epbs) geplant.

<ExpandableCard title="Warum erfordert Danksharding die Proposer-Builder-Trennung?" eventCategory="/roadmap/danksharding" eventName="clicked why does danksharding require proposer-builder separation?">

Spezialisierte Builder können die Arbeit des Zusammenstellens und Verteilens von Blöcken mit viel mehr Blob-Daten übernehmen. Dadurch können Validatoren Blöcke vorschlagen, ohne diese Blöcke selbst erstellen zu müssen. Validatoren prüfen die Blöcke weiterhin anhand der Protokollregeln.

</ExpandableCard>

<ExpandableCard title="Warum erfordert Danksharding Datenverfügbarkeits-Sampling?" eventCategory="/roadmap/danksharding" eventName="clicked why does danksharding require data availability sampling?">

Data Availability Sampling ist erforderlich, damit Validatoren Blob-Daten schnell und effizient verifizieren können. Mithilfe von Data Availability Sampling können sich die Validatoren sehr sicher sein, dass die Blob-Daten verfügbar waren und korrekt committet wurden. Jeder Validator kann zufällig nur wenige Datenpunkte abtasten und einen Beweis erstellen, was bedeutet, dass kein Validator den gesamten Blob überprüfen muss. Wenn Daten fehlen, wird dies schnell erkannt und der Blob abgelehnt.

</ExpandableCard>

### Aktueller Fortschritt {#current-progress}

Die KZG-Zeremonie wurde mit über 140.000 Beiträgen abgeschlossen, und das [EIP](https://eips.ethereum.org/EIPS/eip-4844) für Proto-Danksharding ging im März 2024 mit dem Cancun-Deneb-Netzwerk-Upgrade („Dencun“) im Mainnet live.

Der nächste Schritt, [PeerDAS](/roadmap/fusaka/peerdas/) (EIP-7594), ging am 3. Dezember 2025 mit dem [Fusaka-Upgrade](/roadmap/fusaka/) live. Mit PeerDAS können Knoten die Verfügbarkeit überprüfen, indem sie eine Teilmenge von Blob-Daten speichern und sampeln. Wie viele Daten sie speichern, hängt von ihren Verwahrungsanforderungen ab. Zwei Blob-Parameter-Only-Forks (BPO) erhöhten dann die Blob-Kapazität: BPO1 am 9. Dezember 2025 (Ziel 10, max. 15) und BPO2 am 7. Januar 2026 (Ziel 14, max. 21).

Vollständiges Danksharding bleibt ein Forschungsziel. PeerDAS wendet Löschcodierung auf jeden Blob einzeln an; vollständiges Danksharding würde die Daten in zwei Dimensionen über alle Blobs in einem Block erweitern ([FullDAS](https://ethresear.ch/t/fulldas-towards-massive-scalability-with-32mb-blocks-and-beyond/19529)), was weitaus mehr Blob-Daten pro Block ermöglichen würde.

### Weiterführende Literatur {#further-reading}

- [Notizen zu Proto-Danksharding](https://notes.ethereum.org/@vbuterin/proto_danksharding_faq) – _Vitalik Buterin_
- [Dankrads Notizen zu Danksharding](https://notes.ethereum.org/@dankrad/new_sharding)
- [Dankrad, Proto und Vitalik diskutieren über Danksharding](https://www.youtube.com/watch?v=N5p0TB77flM)
- [Die KZG-Zeremonie](https://ceremony.ethereum.org/)
- [Carl Beekhuizens Devcon-Vortrag über Trusted Setups](https://archive.devcon.org/archive/watch/6/the-kzg-ceremony-or-how-i-learnt-to-stop-worrying-and-love-trusted-setups/?tab=YouTube)
- [Mehr über Data Availability Sampling für Blobs](https://hackmd.io/@vbuterin/sharding_proposal#ELI5-data-availability-sampling)
- [Dankrad Feist über KZG-Commitments und -Beweise](https://youtu.be/8L2C6RDMV9Q)
- [KZG-Polynom-Commitments](https://dankradfeist.de/ethereum/2020/06/16/kate-polynomial-commitments.html)
