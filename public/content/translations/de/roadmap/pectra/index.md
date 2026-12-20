---
title: Pectra
metaTitle: Prague-Electra (Pectra)
description: "Pectra ging am 7. Mai 2025 live. Erfahre, was dieses Ethereum-Upgrade geändert hat, einschließlich EIP-7702-Smart-Konten und einem maximalen Validator-Guthaben von 2048 ETH."
lang: de
template: upgrade
authors: ["Nixo", "Mario Havel"]
---

Das Pectra-Netzwerk-Upgrade folgte auf [Dencun](/roadmap/dencun/) und brachte Änderungen sowohl an der Ausführungsschicht als auch an der Konsensschicht von Ethereum. Der Kurzname Pectra ist eine Kombination aus Prague und Electra, den jeweiligen Namen für die Spezifikationsänderungen der Ausführungs- und Konsensschicht. Zusammen bringen diese Änderungen eine Reihe von Verbesserungen für [Ethereum](/)-Nutzer, -Entwickler und -Validatoren.

Dieses Upgrade wurde erfolgreich im Ethereum Mainnet in Epoche `364032` am **07. Mai 2025 um 10:05 Uhr (UTC)** aktiviert.

<Alert variant="update">
<AlertContent>
<AlertDescription>
Das Pectra-Upgrade ist nur ein einzelner Schritt in den langfristigen Entwicklungszielen von Ethereum. Erfahre mehr über [die Protokoll-Roadmap](/roadmap/) und [frühere Upgrades](/ethereum-forks/).
</AlertDescription>
</AlertContent>
</Alert>

## Verbesserungen in Pectra {#new-improvements}

Pectra bringt die größte Anzahl an [EIPs](https://eips.ethereum.org/) aller bisherigen Upgrades mit sich! Es gibt viele kleinere Änderungen, aber auch einige bedeutende neue Funktionen. Die vollständige Liste der Änderungen und technischen Details ist in den einzelnen enthaltenen EIPs zu finden.

### EOA-Kontocode {#7702}

[EIP-7702](https://eips.ethereum.org/EIPS/eip-7702) stellt einen großen Schritt in Richtung einer weit verbreiteten [Kontoabstraktion](/roadmap/account-abstraction/) dar. Mit dieser Funktion können Nutzer ihre Adresse ([EOA](/glossary/#eoa)) so einstellen, dass sie um einen Smart Contract erweitert wird. Das EIP führt eine neue Art von Transaktion mit einer spezifischen Funktion ein – es ermöglicht Adressinhabern, eine Autorisierung zu signieren, die ihre Adresse so einstellt, dass sie einen ausgewählten Smart Contract nachahmt. 

Mit diesem EIP können sich Nutzer für programmierbare Wallets entscheiden, die neue Funktionen wie Transaktionsbündelung, gaslose Transaktionen und benutzerdefinierten Asset-Zugriff für alternative Wiederherstellungsschemata ermöglichen. Dieser hybride Ansatz kombiniert die Einfachheit von EOAs mit der Programmierbarkeit von vertragsbasierten Konten. 

Lies [hier](/roadmap/pectra/7702/) eine detaillierte Analyse zu 7702

### Erhöhung des maximalen effektiven Guthabens {#7251}

Vor Pectra betrug das maximale effektive Guthaben eines Validators 32 ETH. Das war der erforderliche Mindestbetrag, um am Konsens teilzunehmen, aber gleichzeitig das Maximum, das für den Stake eines einzelnen Validators angerechnet werden konnte. Das Gesamtguthaben eines Validators konnte durch Belohnungen auf über 32 ETH anwachsen, aber alles über 32 ETH zählte nicht zu seinem effektiven Guthaben und brachte keine zusätzlichen Belohnungen ein.

[EIP-7251](https://eips.ethereum.org/EIPS/eip-7251) erhöht das maximal mögliche effektive Guthaben auf 2048 ETH für Validatoren mit `0x02` (aufzinsenden) Auszahlungsberechtigungen, was bedeutet, dass ein solcher Validator nun zwischen 32 und 2048 ETH staken kann. Validatoren mit `0x01`-Berechtigungen behalten das Maximum von 32 ETH bei. Anstelle von Vielfachen von 32 können Staker nun einen beliebigen ETH-Betrag zum Staken wählen und erhalten Belohnungen für jeden 1 ETH über dem Minimum. Wenn beispielsweise das Guthaben eines Validators durch seine Belohnungen auf 33 ETH anwächst, wird der zusätzliche 1 ETH ebenfalls als Teil des effektiven Guthabens betrachtet und erhält Belohnungen.

Aber der Vorteil eines besseren Belohnungssystems für Validatoren ist nur ein Teil dieser Verbesserung. [Staker](/staking/), die mehrere Validatoren betreiben, können diese nun zu einem einzigen zusammenfassen, was den Betrieb erleichtert und den Netzwerk-Overhead reduziert. Da jeder Validator in der Beacon Chain in jeder Epoche eine Signatur einreicht, steigen die Bandbreitenanforderungen mit mehr Validatoren und einer großen Anzahl von zu verbreitenden Signaturen. Die Aggregation von Validatoren wird das Netzwerk entlasten und neue Skalierungsoptionen eröffnen, während die gleiche wirtschaftliche Sicherheit erhalten bleibt.

Lies [hier](/roadmap/pectra/maxeb/) eine detaillierte Analyse zu MaxEB

### Erhöhung des Blob-Transaktionsdurchsatzes {#7691}

Blobs bieten [Datenverfügbarkeit](/developers/docs/data-availability/#data-availability-and-layer-2-rollups) für L2s. Sie wurden im [vorherigen Netzwerk-Upgrade](/roadmap/dencun/) eingeführt. 

Vor Pectra strebte das Netzwerk durchschnittlich 3 Blobs pro Block bei einem Maximum von 6 an. [EIP-7691](https://eips.ethereum.org/EIPS/eip-7691) erhöhte das Ziel auf 6 und das Maximum auf 9 pro Block, was die Kapazität für Ethereum-Rollups erhöht. Dies diente als Überbrückung bis zu [PeerDAS](https://eips.ethereum.org/EIPS/eip-7594), das mit [Fusaka](/roadmap/fusaka/) eingeführt wurde und noch höhere Blob-Anzahlen ermöglicht.

### Erhöhung der Kosten für Aufrufdaten {#7623}

Vor der Einführung von [Blobs im Dencun-Upgrade](/roadmap/danksharding) nutzten L2s [Aufrufdaten](/developers/docs/data-availability/blockchain-data-storage-strategies/#calldata), um ihre Daten in Ethereum zu speichern. Sowohl Blobs als auch Aufrufdaten wirken sich auf die Bandbreitennutzung von Ethereum aus. Während die meisten Blöcke nur eine minimale Menge an Aufrufdaten verwenden, können datenintensive Blöcke, die auch viele Blobs enthalten, schädlich für das P2P-Netzwerk von Ethereum sein. 

Um dies zu beheben, erhöht [EIP-7623](https://eips.ethereum.org/EIPS/eip-7623) die Preise für Aufrufdaten, jedoch nur für datenintensive Transaktionen. Dies begrenzt die Blockgröße im schlimmsten Fall, bietet einen Anreiz für L2s, nur Blobs zu verwenden, und lässt über 99 % der Transaktionen unberührt.

### Über die Ausführungsschicht auslösbare Austritte {#7002}

Vor Pectra war der Austritt eines Validators und die [Abhebung von gestakten ETH](/staking/withdrawals/) eine Operation der Konsensschicht, die einen aktiven Validator-Schlüssel erforderte, denselben BLS-Schlüssel, der vom Validator verwendet wird, um aktive Aufgaben wie Attestierungen durchzuführen. Auszahlungsberechtigungen sind ein separater Cold-Schlüssel, der den ausgetretenen Stake empfängt, aber den Austritt nicht auslösen kann. Die einzige Möglichkeit für Staker auszutreten, bestand darin, eine spezielle Nachricht an das Beacon Chain-Netzwerk zu senden, die mit dem aktiven Validator-Schlüssel signiert war. Dies war in Szenarien einschränkend, in denen die Auszahlungsberechtigungen und der Validator-Schlüssel von verschiedenen Entitäten gehalten werden oder wenn der Validator-Schlüssel verloren geht.

[EIP-7002](https://eips.ethereum.org/EIPS/eip-7002) führt einen neuen Vertrag ein, der verwendet werden kann, um den Austritt mithilfe von Auszahlungsberechtigungen der Ausführungsschicht auszulösen. Staker können den Austritt ihres Validators durchführen, indem sie eine Funktion in diesem speziellen Vertrag aufrufen, ohne dass sie ihren Validator-Signierschlüssel oder überhaupt Zugang zur Beacon Chain benötigen. Wichtig ist, dass die Ermöglichung von Validator-Abhebungen Onchain Staking-Protokolle mit reduzierten Vertrauensannahmen gegenüber Knotenbetreibern ermöglicht.

### Validator-Einzahlungen Onchain {#6110}

Vor Pectra wurden Validator-Einzahlungen durch den [eth1data poll](https://eth2book.info/capella/part2/deposits-withdrawals/deposit-processing/) verarbeitet, was eine Funktion auf der Beacon Chain ist, die Daten von der Ausführungsschicht abruft. Dies war eine Art technische Schuld aus der Zeit vor dem Merge, als die Beacon Chain ein separates Netzwerk war und sich mit Proof-of-Work-Reorganisationen befassen musste. 

[EIP-6110](https://eips.ethereum.org/EIPS/eip-6110) ist ein neuer Weg, Einzahlungen von der Ausführungs- an die Konsensschicht zu übermitteln, was eine sofortige Verarbeitung mit geringerer Implementierungskomplexität ermöglicht. Es ist eine sicherere Methode zur Handhabung von Einzahlungen, die nativ für das zusammengeführte Ethereum ist. Es hilft auch, das Protokoll zukunftssicher zu machen, da es keine historischen Einzahlungen erfordert, um den Knoten zu bootstrappen, was für den Historienverfall notwendig ist.

### Vorkompilierung für BLS12-381 {#2537}

Vorkompilierungen sind eine spezielle Gruppe von Smart Contracts, die direkt in die Ethereum Virtual Machine ([EVM](/developers/docs/evm/)) integriert sind. Im Gegensatz zu regulären Verträgen werden Vorkompilierungen nicht von Nutzern bereitgestellt, sondern sind Teil der Client-Implementierung selbst, geschrieben in ihrer nativen Sprache (z. B. Go, Java usw., nicht Solidity). Vorkompilierungen dienen für weit verbreitete und standardisierte Funktionen wie kryptografische Operationen. Smart Contract-Entwickler können Vorkompilierungen wie einen regulären Vertrag aufrufen, jedoch mit mehr Sicherheit und Effizienz.

[EIP-2537](https://eips.ethereum.org/EIPS/eip-2537) fügt neue Vorkompilierungen für Kurvenoperationen über [BLS12-381](https://hackmd.io/@benjaminion/bls12-381) hinzu. Diese elliptische Kurve wurde dank ihrer praktischen Eigenschaften in Kryptowährungs-Ökosystemen weit verbreitet. Genauer gesagt wurde sie von der Konsensschicht von Ethereum übernommen, wo sie von Validatoren verwendet wird.

Die neue Vorkompilierung fügt für jeden Entwickler die Fähigkeit hinzu, kryptografische Operationen mit dieser Kurve einfach, effizient und sicher durchzuführen, beispielsweise das Verifizieren von Signaturen. Onchain-Anwendungen, die von dieser Kurve abhängen, können gas-effizienter und sicherer werden, indem sie sich auf eine Vorkompilierung anstelle eines benutzerdefinierten Vertrags verlassen. Dies gilt hauptsächlich für Anwendungen, die innerhalb der EVM über Validatoren urteilen wollen, z. B. Staking-Pools, [Restaking](/restaking/), Light Clients, Brücken, aber auch Zero-Knowledge.

### Bereitstellung historischer Block-Hashes aus dem Zustand {#2935}

Die EVM bietet derzeit den Opcode `BLOCKHASH`, der es Vertragsentwicklern ermöglicht, den Hash eines Blocks direkt in der Ausführungsschicht abzurufen. Dies ist jedoch auf die letzten 256 Blöcke beschränkt und könnte in Zukunft für zustandslose Clients problematisch werden.

[EIP-2935](https://eips.ethereum.org/EIPS/eip-2935) erstellt einen neuen Systemvertrag, der die letzten 8192 Block-Hashes als Speicherplätze bereitstellen kann. Dies hilft, das Protokoll für eine zustandslose Ausführung zukunftssicher zu machen. Abgesehen davon können Rollups jedoch sofort davon profitieren, da sie den Vertrag direkt mit einem längeren historischen Fenster abfragen können.

### Verschiebung des Komitee-Index außerhalb der Attestierung {#7549}

Der Beacon Chain-Konsens basiert darauf, dass Validatoren ihre Stimmen für den neuesten Block und die endgültige Epoche abgeben. Die Attestierung umfasst 3 Elemente, von denen 2 Stimmen sind und das dritte der Komitee-Indexwert ist.

[EIP-7549](https://eips.ethereum.org/EIPS/eip-7549) verschiebt diesen Index außerhalb der signierten Attestierungsnachricht, was es einfacher macht, Konsensstimmen zu verifizieren und zu aggregieren. Dies wird mehr Effizienz in jedem Konsens-Client ermöglichen und kann signifikante Leistungsverbesserungen für Zero-Knowledge-Schaltkreise zum Beweis des Ethereum-Konsenses bringen.

### Hinzufügen des Blob-Zeitplans zu EL-Konfigurationsdateien {#7840}

[EIP-7840](https://eips.ethereum.org/EIPS/eip-7840) ist eine einfache Änderung, die der Client-Konfiguration der Ausführungsschicht ein neues Feld hinzufügt. Es konfiguriert die Anzahl der Blöcke und ermöglicht eine dynamische Einstellung für Ziel- und maximale Blob-Anzahlen pro Block sowie die Anpassung der Blob-Gebühr. Mit einer direkt definierten Konfiguration können Clients die Komplexität des Austauschs dieser Informationen über die Engine-API vermeiden.

<Alert variant="update">
<AlertContent>
<AlertDescription>
Um mehr darüber zu erfahren, wie sich Pectra speziell auf dich als Ethereum-Nutzer, -Entwickler oder -Validator auswirkt, schau dir die <a href="https://epf.wiki/#/wiki/pectra-faq">Pectra-FAQ</a> an.
</AlertDescription>
</AlertContent>
</Alert>

## Betrifft dieses Upgrade alle Ethereum-Knoten und -Validatoren? {#client-impact}

Ja, das Pectra-Upgrade erfordert Updates sowohl für [Ausführungs-Clients als auch für Konsens-Clients](/developers/docs/nodes-and-clients/). Alle wichtigen Ethereum-Clients werden Versionen veröffentlichen, die den Hard Fork unterstützen und als hohe Priorität markiert sind. Um die Synchronisation mit dem Ethereum-Netzwerk nach dem Upgrade aufrechtzuerhalten, müssen Knotenbetreiber sicherstellen, dass sie eine unterstützte Client-Version ausführen. Beachte, dass die Informationen zu Client-Releases zeitkritisch sind und Nutzer sich für die aktuellsten Details auf die neuesten Updates beziehen sollten.

## Wie können ETH nach dem Hard Fork konvertiert werden? {#scam-alert}

- **Keine Aktion für deine ETH erforderlich**: Nach dem Ethereum Pectra-Upgrade besteht keine Notwendigkeit, deine ETH zu konvertieren oder zu aktualisieren. Deine Kontostände bleiben gleich, und die ETH, die du derzeit hältst, bleiben nach dem Hard Fork in ihrer bestehenden Form zugänglich.
- **Vorsicht vor Betrug!** <Emoji text="⚠️" /> **Jeder, der dich anweist, deine ETH zu „aktualisieren“, versucht, dich zu betrügen.** Du musst im Zusammenhang mit diesem Upgrade nichts tun. Deine Vermögenswerte bleiben völlig unberührt. Denke daran, dass informiert zu bleiben die beste Verteidigung gegen Betrug ist.

[Mehr zum Erkennen und Vermeiden von Betrug](/security/scams/)

## Lernst du lieber visuell? {#visual-learner}

<VideoWatch slug="pectra-upgrade-overview" />

_Was beinhaltet das Pectra-Upgrade? - Christine Kim_

<VideoWatch slug="pectra-what-stakers-need-to-know" />

_Ethereum Pectra-Upgrade: Was Staker wissen müssen — Blockdaemon_

## Weiterführende Literatur {#further-reading}

- [Ethereum-Roadmap](/roadmap/)
- [Pectra-FAQ](https://epf.wiki/#/wiki/pectra-faq)
- [Wie Pectra die Erfahrung für Staker verbessert](https://www.kiln.fi/post/next-ethereum-upgrade-how-pectra-will-enhance-the-staking-experience)
- [EIP-7702-Infoseite](https://eip7702.io/)
- [Pectra-Devnets](https://github.com/ethereum/pm/blob/master/Network-Upgrade-Archive/Pectra/pectra-pm.md)
