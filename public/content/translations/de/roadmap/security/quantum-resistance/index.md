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
<AlertTitle size="lg">Die meisten ETH-Inhaber müssen ihre ETH heute nicht wegen Quantencomputern verschieben</AlertTitle>
<AlertDescription>

Kein öffentlich demonstrierter Quantencomputer kann die Kryptographie von Ethereum knacken. Leistungsfähigere Maschinen könnten eines Tages Teile davon knacken, daher bereitet sich Ethereum weit im Voraus vor.

Es ist geplant, dass Validatoren zuerst wechseln und Konten später die Möglichkeit haben, sich dafür zu entscheiden (Opt-in). [Sehen Sie sich die geplante Reihenfolge und die Daten an](#timeline). Keines dieser Upgrades ist eine Frist für Wallet-Nutzer.

Hierbei geht es nur um Quantencomputer. Betrug und gestohlene Wiederherstellungsphrasen sind heute ein Risiko, also [schützen Sie Ihre Wallet weiterhin](/security/ethereum/).

</AlertDescription>
</AlertContent>
</Alert>

## Warum ist Quantenresistenz wichtig? {#why-quantum-resistance-matters}

Ethereum nutzt Kryptographie, um zu beweisen, wem was gehört. Wenn Sie eine Transaktion senden, signiert Ihre Wallet diese mit einem geheimen Schlüssel. Jeder kann die Signatur überprüfen, aber nur der Besitzer des Schlüssels kann sie erstellen. [Validatoren](/glossary/#validator), die Computer, die Ethereum sichern, signieren ihre Abstimmungen über neue Blöcke auf die gleiche Weise.

Ein ausreichend leistungsstarker Quantencomputer könnte aus öffentlichen Informationen einen geheimen Schlüssel berechnen und diese Signaturen fälschen. Die heutigen Quantencomputer sind viel zu klein und machen zu viele Fehler, um dies zu tun. Niemand weiß, wann eine fähige Maschine existieren wird, aber [Forschungsschätzungen zu der Maschine, die benötigt wird, um heutige Signaturen zu knacken](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/), werden immer kleiner.

Ein frühzeitiges Upgrade ist wie das Auswechseln der Schlösser, bevor jemand einen passenden Schlüssel hat. Es gibt Ethereum Zeit, neue Sicherheitsmethoden sorgfältig zu entwerfen, zu testen und einzuführen, anstatt eine Änderung unter Druck zu überstürzen.

## Wie bereitet sich Ethereum vor? {#the-plan}

Ethereum plant, die gefährdeten Teile durch Methoden zu ersetzen, die auf Hash-Funktionen basieren. Dies ist eine Art der Kryptographie, die Ethereum bereits verwendet und von der erwartet wird, dass sie bei Verwendung ausreichend großer Parameter gegen Quantencomputer sicher bleibt. Die Arbeit umfasst drei Bereiche.

### Konten schützen {#protecting-accounts}

Ein geplantes Upgrade wird es Wallets ermöglichen, neue Arten von Signaturen hinzuzufügen, einschließlich quantenresistenter. Ein Ziel ist es, dass Nutzer ein bestehendes Konto behalten und die Art der Sicherung ändern können, anstatt jeden Token an eine neue Adresse zu verschieben. Die Unterstützung wird je nach Wallet und Kontotyp variieren. Das Hinzufügen eines neuen Signaturtyps allein reicht nicht aus: Der ursprüngliche Schlüssel des Kontos muss ebenfalls stillgelegt werden, damit er den neuen nicht umgehen kann. Änderungen, die [für das Bogotá-Upgrade geplant sind](/roadmap/hegota/#other-scheduled-changes), sollen dies ermöglichen. Einige Apps, wie DeFi-Protokolle und Brücken, benötigen möglicherweise ebenfalls eigene Sicherheitsupdates.

### Das Netzwerk schützen {#protecting-the-network}

Validatoren werden zu quantenresistenten Signaturen wechseln. Diese sind viel größer als die heutigen, und Validatoren signieren ständig Abstimmungen. Damit das Netzwerk weiterhin reibungslos läuft, entwickeln Forscher eine Möglichkeit, viele Signaturen zu einem kleinen Beweis zu kombinieren, den jeder überprüfen kann. Bis dies bereit ist, sieht der Plan vor, dass [weniger Validatoren gleichzeitig abstimmen](#timeline).

### Skalierungsnetzwerke schützen {#protecting-scaling-networks}

[Layer 2](/layer-2/)-Netzwerke veröffentlichen Daten auf Ethereum, damit jeder sie überprüfen kann. Die Methode, die Ethereum zur Verifizierung dieser Daten verwendet, [KZG-Commitments](/roadmap/danksharding/#what-is-kzg), könnte von einem Quantencomputer geknackt werden, daher ist geplant, sie zu ersetzen. Jedes Layer-2-Netzwerk muss außerdem seine eigenen Systeme aktualisieren, wie zum Beispiel Brücken und Admin-Schlüssel.

## Wann werden die Änderungen stattfinden? {#timeline}

Die Änderungen werden Schritt für Schritt durch mehrere Netzwerk-Upgrades eingeführt. Geplante Upgrades können sich noch ändern, bevor sie live gehen.

Zwei Daten sind geplant:

- **7. Januar 2027**: Eine vorübergehende Pause von Attestierer-Slashings ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)) tritt im Mainnet um 06:27:35 UTC in Kraft. Es ist eine Vorsichtsmaßnahme, die verhindert, dass gefälschte Validator-Signaturen verwendet werden, um viele Validatoren auf einmal zu bestrafen. Knotenbetreiber und Validatoren müssen [ihre Clients aktualisieren](/staking/#validator-notice), bevor es soweit ist.
- **26. Januar 2027**: Das [Glamsterdam-Upgrade](/roadmap/glamsterdam/) ist für das Mainnet geplant.

Die Upgrades nach Glamsterdam haben keine bestätigten Daten. Forkcast prognostiziert das erste Quartal 2027 für Heze und Izar, aber das ist eine Arbeitsschätzung, keine Entscheidung. Stand des [Core-Developer-Calls vom 29. Dezember 2026](https://forkcast.org/calls/acde/252/) ist die geplante Reihenfolge:

- **Heze, mit einem Ausführungsschicht-Begleiter (Datum offen)**: Validatoren und Block-Builder können quantenresistente Schlüssel registrieren, bekannt als leanXMSS-Schlüssel ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)). Dies bereitet auf den Wechsel vor, ändert aber nichts daran, wie jemand signiert. Der begleitende Fork hat noch keinen Namen.
- **Izar (Datum offen)**: Validatoren wechseln zu quantenresistenten Signaturen. Kernentwickler haben [PQ Orbit für Izar](https://forkcast.org/calls/acdc/194/) am 22. Dezember 2026 geplant. PQ Orbit ([EIP-8558](https://eips.ethereum.org/EIPS/eip-8558)) ist ein Interim-Design und noch ein Entwurf. Gemäß diesem Entwurf:
  - Validatoren signieren mit Hash-basierten leanXMSS-Signaturen, die nicht zu einem einzigen Beweis kombiniert werden. Um Blöcke handhabbar zu halten, stimmen in jeder [Epoche](/glossary/#epoch) nur die größten Validatoren und eine rotierende Stichprobe des Rests ab.
  - Die heutigen Validator-Schlüssel (BLS) werden abgeschaltet. Um aktiv zu bleiben, benötigt ein Validator eine endgültige Schlüsselregistrierung oder eine gültige Konsolidierung in einen anderen Validator. Andere werden beendet. Der Annahmeschluss für die Registrierung und die Regeln für eine verspätete Registrierung sind noch offen.
  - Das Sync-Komitee, auf das sich Light-Clients heute verlassen, wird entfernt. Über seinen Ersatz wurde noch nicht entschieden.
- **Bogotá (Arbeitsziel: spätes erstes Quartal oder frühes zweites Quartal 2027)**: Frame-Transaktionen ([EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)) ermöglichen es Konten, quantenresistente Signaturen zu aktivieren (Opt-in). Konten werden nicht automatisch verschoben, und Wallets müssen zuerst die Unterstützung hinzufügen. Kernentwickler haben dieses Ziel beim Call am 29. Dezember beibehalten, aber es ist kein bestätigtes Datum.

Einige Arbeiten sind noch keinem Upgrade zugeordnet:

- **Kombinieren von Signaturen**: Sobald leanVM, die Software, die viele Signaturen zu einem Beweis kombiniert, bereit ist, ist das Ziel, dass wieder alle Validatoren in jeder Epoche abstimmen. Das Team, das sie entwickelt, schätzt, dass leanVM bis Ende Juli 2027 nach formaler Verifikation und Audits bereit sein wird. Das ist kein Upgrade-Datum.
- **Daten- und Nutzer-Signaturen**: Forscher planen außerdem, KZG-Commitments durch Hash-basierte Daten-Commitments zu ersetzen und Nutzer-Signaturen zu kombinieren. Diese könnten in verschiedenen Upgrades kommen.

**Was bedeutet „erste Hälfte 2027“?** Es ist das [Ziel, das Ethlabs](https://pq.ethereum.org/plan/) für Ethereums Post-Quanten-Übergang festgelegt hat. Es ist keine Garantie, dass bis dahin jeder Teil des Netzwerks quantenresistent sein wird, und es ist keine Frist für Wallet-Nutzer. Wallets und Apps werden die neuen Methoden schrittweise übernehmen, je nachdem, wann jede einzelne die Unterstützung hinzufügt.

## Was müssen Nutzer tun? {#what-users-need-to-do}

**Die meisten Inhaber müssen heute nichts tun.** Nutzen Sie Ihre Wallet wie gewohnt weiter. Neue Möglichkeiten zur Sicherung eines Kontos sind geplant, aber die Unterstützung wird je nach Wallet variieren. Verfolgen Sie die offiziellen Ankündigungen Ihrer Wallet, um herauszufinden, was sie wann unterstützen wird.

Wenn Sie eine beträchtliche Menge an ETH halten oder Schlüssel für andere aufbewahren, prüfen Sie die neuesten Leitfäden unten, bevor Sie Ihr Setup ändern. Seien Sie vorsichtig bei allem, was Ihnen jetzt als Lösung verkauft wird, um Ihr Konto quantensicher zu machen.

**Teilen Sie niemals Ihre Wiederherstellungsphrase (Recovery Phrase)** mit jemandem, der behauptet, Ihre Wallet quantensicher machen zu können. Das ist ein Betrug. Ignorieren Sie jeden, der Sie auffordert, Ihre Wallet-Schlüssel zu „migrieren“ oder zu „registrieren“, oder Ihre ETH irgendwohin zu senden, um sie zu aktualisieren.

<Card size="lg" title="Verfolgen Sie Ethereums Post-Quanten-Arbeit" description="pq.ethereum.org verfolgt den Plan, den Fortschritt und die Forschung, mit Leitfäden für Inhaber, Entwickler, Staker und Infrastrukturteams." ctaLabel="Sehen Sie, was das für Sie bedeutet" href="https://pq.ethereum.org/for-you/" />

### Wenn Sie einen Validator betreiben {#validators}

Es gibt Client-Updates, die vor dem 7. Januar und 26. Januar 2027 installiert werden müssen: [Beachten Sie den Hinweis für Validatoren](/staking/#validator-notice).

Die Post-Quanten-Schlüsselregistrierung ist noch nicht live, daher gibt es heute nichts zu registrieren. Gemäß dem aktuellen Izar-Entwurf würde ein Validator einen registrierten Schlüssel oder eine gültige Konsolidierung benötigen, um aktiv zu bleiben. [Sehen Sie, wer einen Schlüssel registriert und was noch offen ist](/roadmap/hegota/#registration).

### Wenn Sie auf Ethereum entwickeln {#developers}

- **Überprüfen (Audit) Sie jede Stelle, an der Ihre Verträge Signaturen verifizieren**, einschließlich `ecrecover`, Permits und benutzerdefinierter Verifizierer. [EIP-8151](https://eips.ethereum.org/EIPS/eip-8151), geplant für Bogotá, ändert, wie `ecrecover` migrierte Konten behandelt und was es kostet, leiten Sie also keine festen 3.000 Gas weiter. Es deckt keine benutzerdefinierten Signatur-Verifizierer ab, die Sie separat überprüfen müssen.
- **Testen Sie Token-Permits (EIP-2612) und Transfer-Autorisierungen (EIP-3009)** gegen migrierte Konten.
- **Wenn Ihre Verträge `SELFDESTRUCT` verwenden**, überprüfen Sie die [für Bogotá geplante Regel](/roadmap/hegota/#selfdestruct). Gemäß dem EIP-8141-Entwurf würde ein Konto, das eine Frame-Transaktion sendet und sich selbst zerstört, seine Nonce, seinen Code und seinen Speicher behalten, während sein Guthaben weiterhin transferiert wird. Andere Verwendungen würden weiterhin so funktionieren wie heute.

[Vollständiger Leitfaden für Entwickler und Infrastruktur-Teams](https://pq.ethereum.org/for-you/)

## Häufige Missverständnisse {#misconceptions}

- **„Quantencomputer können bereits Krypto stehlen.“** Kein öffentlich demonstrierter Quantencomputer kann die Signaturen knacken, die Ethereum-Konten schützen.
- **„Quantencomputer werden ganz Ethereum zerstören.“** Nur ein Teil seiner Kryptographie ist gefährdet. Von den Hash-Funktionen, die Ethereums neue Methoden verwenden, ist nicht bekannt, dass sie von Quantencomputern geknackt werden können.
- **„Jeder muss bis zur ersten Hälfte des Jahres 2027 die Wallet wechseln.“** Nein. Das ist [das Ziel von Ethlabs für den Übergang des Netzwerks](https://pq.ethereum.org/plan/), keine Frist für Wallets, Apps oder Nutzer zum Wechseln. [Die meisten Inhaber müssen heute nicht handeln](https://pq.ethereum.org/for-you/).
- **„Ich muss eine quantensichere Wallet oder einen quantensicheren Token kaufen.“** Es gibt nichts, was Sie kaufen müssen. Seien Sie misstrauisch gegenüber jedem, der so etwas verkauft.
- **„Ich werde alle meine Token an eine neue Adresse verschieben müssen.“** Nicht unbedingt. Frame-Transaktionen zielen darauf ab, dass bestehende Konten die Art ihrer Sicherung ändern können. Einige Optionen, wie bestimmte Smart Accounts, verwenden eine neue Adresse, prüfen Sie also, was Ihre Wallet unterstützt.

## Häufig gestellte Fragen {#faq}

<ExpandableCard title="Was passiert mit inaktiven Wallets?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

Dies ist noch eine offene Frage. Einige Konten wurden seit Jahren nicht mehr genutzt. Deren Besitzer wissen möglicherweise nicht, dass sie wechseln müssen, oder haben den Zugriff verloren. Die Ethereum-Community hat sich noch nicht darauf geeinigt, wie damit umgegangen werden soll. Wenn Sie noch ein inaktives Konto kontrollieren, können Sie es möglicherweise umstellen, sobald die neuen Methoden verfügbar sind und Ihre Wallet sie unterstützt.

</ExpandableCard>

<ExpandableCard title="Sind einige Konten stärker gefährdet als andere?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

Ja. Ein zukünftiger Quantencomputer würde den öffentlichen Schlüssel eines Kontos benötigen, um es anzugreifen, und nicht jedes Konto hat einen offengelegt.

Der Empfang von ETH legt den öffentlichen Schlüssel eines gewöhnlichen Ethereum-Kontos nicht offen. Nur seine Adresse ist sichtbar. Das Senden einer Transaktion legt den öffentlichen Schlüssel Onchain offen. Einige offchain-Signaturen, wie das Anmelden bei einer App oder das Genehmigen eines Token-Permits, können ihn ebenfalls für jeden offenlegen, der die Signatur sieht, selbst wenn das Konto noch nie eine Transaktion gesendet hat.

Nur Konten, deren öffentliche Schlüssel noch nie offengelegt wurden, haben diesen zusätzlichen Schutz. Es ist keine dauerhafte Lösung, da die Nutzung des Kontos den Schlüssel offenlegt.

</ExpandableCard>

<ExpandableCard title="Woher weiß ich, wann ich wechseln muss?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

Verfolgen Sie die offiziellen Ankündigungen Ihrer Wallet. Die Unterstützung wird variieren, und nicht jede Wallet wird sie zur gleichen Zeit hinzufügen. Sie können auch [den Fortschritt und die neuesten Leitfäden auf pq.ethereum.org verfolgen](https://pq.ethereum.org/for-you/). Seien Sie misstrauisch bei unerwarteten Nachrichten, die Sie zu schnellem Handeln drängen.

</ExpandableCard>

<ExpandableCard title="Macht EIP-7702 mein Konto quantensicher?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

Nicht von allein. Eine EIP-7702-Delegation fügt Ihrem Konto Smart-Contract-Code hinzu, aber Ihr ursprünglicher Schlüssel kontrolliert es weiterhin. Ein quantensicheres Konto benötigt einen neuen Signaturtyp und eine Möglichkeit, den alten Schlüssel stillzulegen.

</ExpandableCard>

<ExpandableCard title="Was ist mit Geldern in DeFi-Apps, Bridges oder Layer-2-Netzwerken?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

Der Wechsel Ihres Kontos schützt das, was dieses Konto kontrolliert. Apps, Bridges und Layer-2-Netzwerke haben ihre eigene Sicherheit und werden diese separat aktualisieren. Verfolgen Sie die eigenen Ankündigungen jedes Projekts zu seinen Plänen.

</ExpandableCard>

## Weiterführende Literatur {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_: Pläne, Fortschritte und Forschung zu Ethereums Post-Quanten-Arbeit
- [PQAI transition tracker](https://forkcast.org/pqai/) - _Forkcast_: Status von Upgrades und Vorschlägen
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_: Warum die Arbeit jetzt stattfindet
- [Ethereum auf fortgeschrittene KI vorbereiten](/roadmap/security/ai-resilience/): Wie Ethereum seine Software und Kryptographie gegen Fortschritte in der KI härtet
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_: Schätzungen zum Quantencomputer, der benötigt wird, um heutige Signaturen zu knacken
