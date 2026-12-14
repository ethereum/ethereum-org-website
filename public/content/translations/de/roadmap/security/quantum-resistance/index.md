---
title: Ethereum auf Quantencomputer vorbereiten
description: "Was Quantencomputer für Ethereum bedeuten könnten, wie sich Ethereum mit Post-Quanten-Sicherheit vorbereitet, wann die Änderungen stattfinden werden und ob Sie etwas tun müssen."
lang: de
image: /images/roadmap/roadmap-future.png
alt: "Ethereum-Roadmap"
template: roadmap
---

<Alert variant="update">
<AlertContent>
<AlertTitle size="lg">Ihre ETH sind heute sicher. Die meisten Inhaber müssen noch nichts tun.</AlertTitle>
<AlertDescription>

Kein öffentlich demonstrierter Quantencomputer kann die Kryptographie von Ethereum knacken. Leistungsfähigere Maschinen könnten eines Tages Teile davon knacken, daher bereitet sich Ethereum weit im Voraus vor.

Stand Dezember 2026 ist das [Ziel in Ethereums Post-Quanten-Roadmap](https://pq.ethereum.org/plan/) die erste Hälfte des Jahres 2027 für quantenresistente Transaktionen im Mainnet. Dies ist ein Ziel, kein festes Datum. Wallets, Apps und Nutzer werden danach zu den neuen Methoden wechseln.

</AlertDescription>
</AlertContent>
</Alert>

## Warum ist Quantenresistenz wichtig? {#why-quantum-resistance-matters}

Ethereum nutzt Kryptographie, um zu beweisen, wem was gehört. Wenn Sie eine Transaktion senden, signiert Ihre Wallet diese mit einem geheimen Schlüssel. Jeder kann die Signatur überprüfen, aber nur der Besitzer des Schlüssels kann sie erstellen. [Validatoren](/glossary/#validator), die Computer, die Ethereum sichern, signieren ihre Abstimmungen über neue Blöcke auf die gleiche Weise.

Ein ausreichend leistungsstarker Quantencomputer könnte aus öffentlichen Informationen einen geheimen Schlüssel berechnen und diese Signaturen fälschen. Die heutigen Quantencomputer sind viel zu klein und machen zu viele Fehler, um dies zu tun. Niemand weiß, wann eine fähige Maschine existieren wird, aber [Forschungsschätzungen zu der Maschine, die benötigt wird, um heutige Signaturen zu knacken](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/), werden immer kleiner.

Ein frühzeitiges Upgrade ist wie das Auswechseln der Schlösser, bevor jemand einen passenden Schlüssel hat. Es gibt Ethereum Zeit, neue Sicherheitsmethoden sorgfältig zu entwerfen, zu testen und einzuführen, anstatt eine Änderung unter Druck zu überstürzen.

## Wie bereitet sich Ethereum vor? {#the-plan}

Ethereum plant, die gefährdeten Teile durch Methoden zu ersetzen, die auf Hash-Funktionen basieren. Dies ist eine Art von Kryptographie, die Ethereum bereits verwendet und von der nicht bekannt ist, dass Quantencomputer sie knacken können. Die Arbeit umfasst drei Bereiche.

### Konten schützen {#protecting-accounts}

Ein geplantes Upgrade wird es Wallets ermöglichen, neue Arten von Signaturen hinzuzufügen, einschließlich quantenresistenter. Das Ziel ist, dass Sie Ihr bestehendes Konto behalten und die Art der Sicherung ändern, anstatt jeden Token an eine neue Adresse zu verschieben. Einige Apps, wie DeFi-Protokolle und Bridges, benötigen möglicherweise ebenfalls eigene Sicherheitsupdates.

### Das Netzwerk schützen {#protecting-the-network}

Validatoren werden zu quantenresistenten Signaturen wechseln. Diese sind viel größer als die heutigen, und Validatoren signieren ständig Abstimmungen. Damit das Netzwerk weiterhin reibungslos läuft, entwickeln Forscher eine Möglichkeit, viele Signaturen zu einem kleinen Beweis zu kombinieren, den jeder überprüfen kann.

### Skalierungsnetzwerke schützen {#protecting-scaling-networks}

[Layer 2](/layer-2/)-Netzwerke veröffentlichen Daten auf Ethereum, damit jeder sie überprüfen kann. Die Methode, die Ethereum zur Verifizierung dieser Daten verwendet, könnte von einem Quantencomputer geknackt werden, daher wird sie ersetzt. Jedes Layer-2-Netzwerk muss außerdem seine eigenen Systeme aktualisieren, wie z. B. Bridges und Admin-Schlüssel.

## Wann werden die Änderungen stattfinden? {#timeline}

Die Änderungen werden Schritt für Schritt durch mehrere Netzwerk-Upgrades eingeführt. Geplante Upgrades können sich noch ändern, bevor sie live gehen.

Stand Dezember 2026 sieht [Ethereums Post-Quanten-Roadmap](https://pq.ethereum.org/plan/) diese Schritte vor:

- **Jetzt**: Forscher und mehrere unabhängige Teams entwickeln und testen die neuen Methoden in Testnetzwerken.
- **Erstes Quartal 2027 (geplant)**: Der erste Schritt, der es Wallets ermöglicht, neue Signaturtypen zu übernehmen, ist für das [Hegotá-Netzwerk-Upgrade](/roadmap/hegota/) geplant.
- **Erste Hälfte 2027 (Ziel)**: Quantenresistente Transaktionen im Mainnet, wobei das Upgrade für Validatoren bereitsteht, um zu folgen.
- **Danach**: Wallets, Apps und Nutzer wechseln zu den neuen Methoden. Dies wird Zeit in Anspruch nehmen und es gibt kein festes Datum.

Keines dieser Upgrades hat bisher ein bestätigtes Datum. Überprüfen Sie die Roadmap auf den neuesten Stand.

## Was müssen Nutzer tun? {#what-users-need-to-do}

**Die meisten Inhaber müssen heute nichts tun.** Nutzen Sie Ihre Wallet wie gewohnt weiter. Wenn die neuen Methoden bereit sind, wird erwartet, dass Wallet-Anbieter erklären, wie man wechselt.

Wenn Sie eine beträchtliche Menge an ETH halten oder Schlüssel für andere aufbewahren, prüfen Sie die neuesten Leitfäden unten, bevor Sie Ihr Setup ändern. Seien Sie vorsichtig bei allem, was Ihnen jetzt als Lösung verkauft wird, um Ihr Konto quantensicher zu machen.

**Teilen Sie niemals Ihre Wiederherstellungsphrase (Recovery Phrase)** mit jemandem, der behauptet, Ihre Wallet quantensicher machen zu können. Das ist ein Betrug. Ignorieren Sie jeden, der Sie auffordert, Ihre Wallet-Schlüssel zu „migrieren“ oder zu „registrieren“, oder Ihre ETH irgendwohin zu senden, um sie zu aktualisieren.

<Card size="lg" title="Verfolgen Sie Ethereums Post-Quanten-Arbeit" description="pq.ethereum.org verfolgt den Plan, den Fortschritt und die Forschung, mit Leitfäden für Inhaber, Entwickler, Staker und Infrastrukturteams." ctaLabel="Sehen Sie, was das für Sie bedeutet" href="https://pq.ethereum.org/for-you/" />

## Häufige Missverständnisse {#misconceptions}

- **„Quantencomputer können bereits Krypto stehlen.“** Kein öffentlich demonstrierter Quantencomputer kann die Signaturen knacken, die Ethereum-Konten schützen.
- **„Quantencomputer werden ganz Ethereum zerstören.“** Nur ein Teil seiner Kryptographie ist gefährdet. Von den Hash-Funktionen, die Ethereums neue Methoden verwenden, ist nicht bekannt, dass sie von Quantencomputern geknackt werden können.
- **„Ethereum wird in der ersten Hälfte des Jahres 2027 vollständig quantenresistent sein.“** Das ist das aktuelle Ziel für die Netzwerk-Upgrades, kein festes Datum. Wallets, Apps und Nutzer werden danach wechseln.
- **„Ich muss eine quantensichere Wallet oder einen quantensicheren Token kaufen.“** Es gibt nichts, was Sie kaufen müssen. Seien Sie misstrauisch gegenüber jedem, der so etwas verkauft.
- **„Ich werde alle meine Token an eine neue Adresse verschieben müssen.“** Der Plan ist, dass Sie Ihr Konto behalten und nur die Art der Sicherung ändern.

## Häufig gestellte Fragen {#faq}

<ExpandableCard title="Was passiert mit inaktiven Wallets?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

Dies ist noch eine offene Frage. Einige Konten wurden seit Jahren nicht mehr genutzt. Deren Besitzer wissen möglicherweise nicht, dass sie wechseln müssen, oder haben den Zugriff verloren. Die Ethereum-Community hat sich noch nicht darauf geeinigt, wie damit umgegangen werden soll. Wenn Sie ein inaktives Konto haben, das Sie noch kontrollieren, können Sie es umstellen, sobald die neuen Methoden verfügbar sind.

</ExpandableCard>

<ExpandableCard title="Sind einige Konten stärker gefährdet als andere?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

Ja, ein wenig. Wenn ein Konto seine erste Transaktion sendet, wird sein öffentlicher Schlüssel Onchain sichtbar. Ein zukünftiger Quantencomputer würde diesen öffentlichen Schlüssel benötigen, um das Konto anzugreifen. Konten, die nur Gelder empfangen haben und für die noch nie eine Signatur Onchain veröffentlicht wurde (wie z. B. eine Token-Genehmigung), zeigen nur ihre Adresse, was einen gewissen zusätzlichen Schutz bietet. Dieser Schutz endet, sobald das Konto zum ersten Mal eine Transaktion sendet. Alle Konten sollten dennoch zu den neuen Methoden wechseln, sobald diese verfügbar sind.

</ExpandableCard>

<ExpandableCard title="Woher weiß ich, wann ich wechseln muss?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

Es wird erwartet, dass Ihr Wallet-Anbieter Sie informiert, sobald die neuen Methoden verfügbar sind. Sie können auch [den Fortschritt und die neuesten Leitfäden auf pq.ethereum.org verfolgen](https://pq.ethereum.org/for-you/). Seien Sie misstrauisch bei unerwarteten Nachrichten, die Sie zu schnellem Handeln drängen.

</ExpandableCard>

<ExpandableCard title="Macht EIP-7702 mein Konto quantensicher?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

Nicht von allein. Eine EIP-7702-Delegation fügt Ihrem Konto Smart-Contract-Code hinzu, aber Ihr ursprünglicher Schlüssel kontrolliert es weiterhin. Ein quantensicheres Konto benötigt einen neuen Signaturtyp und eine Möglichkeit, den alten Schlüssel stillzulegen.

</ExpandableCard>

<ExpandableCard title="Was ist mit Geldern in DeFi-Apps, Bridges oder Layer-2-Netzwerken?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

Der Wechsel Ihres Kontos schützt das, was dieses Konto kontrolliert. Apps, Bridges und Layer-2-Netzwerke haben ihre eigene Sicherheit und werden diese separat aktualisieren. Verfolgen Sie die eigenen Ankündigungen jedes Projekts zu seinen Plänen.

</ExpandableCard>

## Weiterführende Literatur {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_: Pläne, Fortschritte und Forschung zu Ethereums Post-Quanten-Arbeit
- [PQAI transition tracker](https://forkcast.org/pqai/) - _Forkcast_: Live-Status jedes geplanten Upgrades und Vorschlags
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_: Warum die Arbeit jetzt stattfindet
- [Ethereum auf fortgeschrittene KI vorbereiten](/roadmap/security/ai-resilience/): Wie Ethereum seine Software und Kryptographie gegen Fortschritte in der KI härtet
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_: Schätzungen zum Quantencomputer, der benötigt wird, um heutige Signaturen zu knacken
