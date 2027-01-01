---
title: "Wie Quantencomputing und KI die digitale Sicherheit verändern könnten"
metaTitle: "Quantencomputing und KI, erklärt anhand einer Zahlung"
description: "Verfolgen Sie eine Zahlung von Ihrer Wallet zum Ethereum-Netzwerk, um zu sehen, wie Quantencomputing und KI unterschiedliche Herausforderungen für die digitale Sicherheit darstellen."
lang: de
---

Stellen Sie sich vor, Sie senden einem Freund 0,1 ETH. Hinter dieser einfachen Zahlung beweist Ihre Wallet, dass Sie sie autorisiert haben, und Ethereum prüft, ob sie den Regeln entspricht.

Quantencomputing und künstliche Intelligenz (KI) könnten einige der Sicherheitsannahmen hinter diesen beiden Schritten schwächen. Dieselben Fragen sind auch für Banken, Browser und andere digitale Dienste von Bedeutung.

## Wer hat die Zahlung autorisiert? {#authorization}

Ihre [Wallet](/wallets/) verwendet einen privaten Schlüssel, um eine digitale Signatur für die Transaktion zu erstellen. Ändern Sie den Betrag oder den Empfänger, und die Signatur stimmt nicht mehr überein. Andere Computer können sie überprüfen, ohne Ihren privaten Schlüssel zu erfahren.

Für die meisten Ethereum-Konten beruht dies auf einer Berechnung, die in eine Richtung einfach durchzuführen und extrem schwer umzukehren ist. Ein ausreichend leistungsstarker Quantencomputer könnte den privaten Schlüssel aus einem öffentlichen Schlüssel wiederherstellen und ihn verwenden, um eine Signatur zu fälschen. Der öffentliche Schlüssel eines Kontos wird sichtbar, sobald es eine Transaktion sendet.

Kein öffentlich demonstrierter Quantencomputer kann dies heute bei Ethereum-Konten tun. Die Ethereum Foundation erwartet auch, dass KI die Methoden zum Angriff auf die Kryptographie verbessern wird, aber heute ist keine KI-Technik bekannt, die die Signaturen von Ethereum knacken kann. Die Entwicklung und das Testen neuer Methoden zum Signieren braucht Zeit, weshalb die Arbeit bereits begonnen hat.

## Hat die Software die Regeln befolgt? {#software}

Angenommen, eine App teilt eine Restaurantrechnung auf. Sie genehmigen eine Zahlung und ein [Smart Contract](/smart-contracts/) teilt das Geld unter drei Freunden auf. Was ist, wenn durch einen Rundungsfehler etwas Geld im Vertrag stecken bleibt?

KI-Tools können Menschen dabei helfen, in Tausenden von Codezeilen nach solchen Fehlern zu suchen. Ein App-Team kann ungewöhnliche Fälle testen, bevor es Software veröffentlicht. Ein Angreifer könnte ähnliche Tools verwenden, um denselben Fehler in einer App zu entdecken, die bereits von Menschen genutzt wird.

Eine gültige Signatur teilt dem Netzwerk mit, dass Sie die Transaktion genehmigt haben. Sie kann Ihnen nicht sagen, ob der Code das tut, was Sie erwartet haben.

## Warum erfordert dies Koordination? {#coordination}

Wenn Ihre Wallet beginnt, eine neue Art von Signatur zu erstellen, müssen die Computer, die sie überprüfen, diese ebenfalls verstehen. Das Hinzufügen einer neuen Signatur allein reicht auch nicht aus: Der ursprüngliche Schlüssel des Kontos muss stillgelegt werden, damit er nicht weiterhin eine Zahlung genehmigen kann.

Aus diesem Grund können eine Änderung an Ethereum, ein Wallet-Update und eine Änderung an Ihrem eigenen Konto zu unterschiedlichen Zeiten stattfinden.

## Mehr erfahren {#learn-more}

<Grid balanced={2}>

<Card size="lg" title="Quantencomputing" description="Könnte jemand den Beweis fälschen, dass Sie eine Zahlung genehmigt haben?" ctaLabel="Lesen Sie mehr über Quantenresistenz" href="/roadmap/security/quantum-resistance/" />

<Card size="lg" title="Künstliche Intelligenz" description="Könnte jemand einen Fehler in der Software finden, die Ihre Zahlung verarbeitet?" ctaLabel="Lesen Sie mehr über KI-Resilienz" href="/roadmap/security/ai-resilience/" />

</Grid>

Beide sind Teil der [Ethereum-Sicherheits-Roadmap](/roadmap/security/).

## Wo kann ich die Arbeit verfolgen? {#follow}

Die meisten Inhaber haben heute keinen Grund, ETH wegen Quantencomputing zu bewegen. Teilen Sie niemals Ihre Wiederherstellungsphrase mit jemandem, der ein Upgrade anbietet, und [lernen Sie, wie man Betrug erkennt](/security/scams/).

<Card size="lg" title="Verfolgen Sie Ethereums Arbeit im Bereich Post-Quanten- und KI-Sicherheit" description="Finden Sie die neuesten Leitfäden für Ihre Rolle, den Implementierungsplan, Forschungsergebnisse und Antworten auf häufige Fragen auf pq.ethereum.org." ctaLabel="Finden Sie Leitfäden für Ihre Situation" href="https://pq.ethereum.org/for-you/" />

- [Der Implementierungsplan](https://pq.ethereum.org/plan/)
- [Neueste Updates](https://pq.ethereum.org/updates/)
- [Fragen und Antworten](https://pq.ethereum.org/faq/)
