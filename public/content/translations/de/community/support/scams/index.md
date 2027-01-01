---
title: Ich wurde betrogen oder habe Geld verloren
metaTitle: Hilfe bei Betrug & Meldung
description: "Was Sie tun können, wenn Sie betrogen wurden, wie Sie Ihr verbleibendes Vermögen sichern und wo Sie Betrug melden können."
lang: de
---

Kryptowährungsbetrug zielt auf Menschen aller Erfahrungsstufen ab, einschließlich Fachleuten aus den Bereichen Finanzen und Technologie. Sie sind nicht allein, und hier zu sein, ist der richtige erste Schritt.

<Alert variant="error">
<AlertEmoji text=":rotating_light:"/>
<AlertContent>
<AlertDescription>

**Niemand kann Blockchain-Transaktionen rückgängig machen.** Wenn Sie jemand kontaktiert und behauptet, er könne Ihr Geld gegen eine Gebühr zurückholen, handelt es sich mit an Sicherheit grenzender Wahrscheinlichkeit um einen zweiten Betrug. Siehe [Wiederherstellungsbetrug](#recovery-scams) unten.

</AlertDescription>
</AlertContent>
</Alert>

## Was ist passiert? {#what-happened}

- [Ich habe Krypto an einen Betrüger gesendet oder etwas signiert, das ich nicht hätte signieren sollen](#secure-assets)
- [Mein Börsenkonto wurde gehackt oder ich kann mein Geld nicht abheben](#exchanges)
- [Ich habe einen Token gekauft, der wertlos ist oder den ich nicht verkaufen kann](#worthless-tokens)
- [Ich habe Testnetz-ETH oder -Token gekauft](#testnet-tokens)
- [Jemand bietet an, mein Geld zurückzuholen](#recovery-scams)

## Sichern Sie Ihr verbleibendes Vermögen {#secure-assets}

Wenn Sie mit einem Betrüger interagiert haben oder vermuten, dass Ihre Wallet kompromittiert ist, ergreifen Sie sofort diese Schritte. Wenn Ihr Konto leer ist, senden Sie keine ETH dorthin, um Gebühren zu bezahlen: Ein kompromittiertes Konto kann so eingerichtet sein, dass es alles, was ankommt, sofort abzieht.

1. **Verschieben Sie verbleibende Gelder** auf eine neue Wallet mit einer **neuen Wiederherstellungsphrase**, die auf einem Gerät erstellt wurde, dem Sie vertrauen. Ein neues Konto innerhalb derselben Wallet ist nicht sicher.
2. **Widerrufen Sie Token-Genehmigungen.** Betrüger verleiten Sie oft dazu, unbegrenzte Token-Ausgaben zu genehmigen. Das Widerrufen dieser Berechtigungen verhindert, dass Ihre Wallet weiter geleert wird. Wenn Ihre Wiederherstellungsphrase oder Ihr privater Schlüssel offengelegt wurde, überspringen Sie diesen Schritt: Der Betrüger kann Ihre Token direkt verschieben, betrachten Sie dieses Konto also als verloren.
3. **Ändern Sie die Passwörter** für alle Börsenkonten, die möglicherweise verknüpft sind
4. **Aktivieren Sie die Zwei-Faktor-Authentifizierung (2FA)** für alle Krypto-bezogenen Konten
5. **Überprüfen Sie, ob Ihr Konto mit dem Code einer anderen Person verknüpft ist.** Betrüger können Sie dazu verleiten, eine „Kontodelegation“ zu signieren, mit der sie Ihr Konto kontrollieren können. [Überprüfen Sie dies und entfernen Sie sie](/guides/how-to-check-and-remove-eip-7702-delegation/), wenn Sie sie nicht selbst eingerichtet haben. Wie beim Widerrufen hilft dies nur, wenn Ihre Wiederherstellungsphrase noch sicher ist.

Wenn gerade Gelder abgezogen werden, verbindet Sie [SEAL 911](https://securityalliance.org/our-work/seal-911) mit ehrenamtlichen Sicherheitsforschern, die auf aktive Hacks reagieren. Kontaktieren Sie diese nur über ihre offizielle Website, da sich Betrüger auch als Wiederherstellungshelfer ausgeben.

### So widerrufen Sie Token-Freigaben {#revoke-approvals}

Wenn Sie mit einer dezentralen Anwendung (Dapp) oder einem Smart Contract interagieren, haben Sie diesen möglicherweise die Erlaubnis erteilt, Ihre Token auszugeben. Wenn ein Betrüger Sie dazu verleitet hat, einen bösartigen Vertrag zu genehmigen, kann er Ihre Token auch nach dem anfänglichen Betrug weiter abziehen.

Verwenden Sie diese Tools, um Freigaben zu überprüfen und zu widerrufen:

- [Revoke.cash](https://revoke.cash/): Verbinden Sie Ihre Wallet, um alle aktiven Freigaben zu sehen und sie zu widerrufen
- [Revokescout](https://eth.blockscout.com/essential-dapps/revoke): Überprüfen und widerrufen Sie Freigaben über Blockscout
- [Etherscan Token Approval Checker](https://etherscan.io/tokenapprovalchecker): Überprüfen und widerrufen Sie Freigaben über Etherscan

<DocLink href="/guides/how-to-revoke-token-access/">
  Schritt-für-Schritt-Anleitung: So widerrufen Sie den Token-Zugriff
</DocLink>

## Wenn Sie eine zentralisierte Börse nutzen {#exchanges}

Börsen wie Coinbase, Kraken oder Binance verwahren Krypto in Ihrem Namen. Im Gegensatz zu einer Wallet, die Sie kontrollieren, können sie manchmal Gelder einfrieren oder zurückholen, die sich noch auf ihrer Plattform befinden. Kontaktieren Sie sie daher schnell.

- **Wenn Ihr Börsenkonto gehackt wurde,** kontaktieren Sie sofort das Support-Team der Börse, aber nur über deren offizielle Website oder App. Gefälschte Support-Konten in sozialen Medien und in Suchanzeigen zielen genau auf Personen in dieser Situation ab. Ändern Sie dann Ihr Passwort, richten Sie die Zwei-Faktor-Authentifizierung erneut ein und überprüfen Sie auf Abhebungsadressen, API-Schlüssel oder Geräte, die Sie nicht erkennen.
- **Wenn Sie Krypto von einer Börse an einen Betrüger gesendet haben,** kann die Börse die Abhebung nicht rückgängig machen. Melden Sie es trotzdem der Börse und den Strafverfolgungsbehörden. Wenn die Gelder bei einer anderen Börse gelandet sind, kann diese Börse sie möglicherweise einfrieren.
- **Wenn eine „Plattform“ Sie nicht abheben lässt,** es sei denn, Sie zahlen zuerst eine Gebühr, Steuer oder Kaution, handelt es sich um einen Betrug. Senden Sie kein Geld mehr. Echte Börsen ziehen Gebühren von Ihrem Guthaben ab; sie fordern Sie niemals auf, zuerst mehr zu senden.
- **Wenn eine Börse schließt oder Abhebungen einfriert,** erfolgt die Rückerstattung von Geld in der Regel über ein offizielles rechtliches Verfahren, wie z. B. einen Insolvenzanspruch. Betrüger senden gefälschte E-Mails mit dem Betreff „Fordern Sie Ihr Geld an“, die den Namen der Börse anzeigen, aber von einer anderen Adresse stammen. Überprüfen Sie daher die vollständige E-Mail-Adresse des Absenders, nicht nur den Namen, und folgen Sie nur Links von der offiziellen Website der Börse oder dem gerichtlich bestellten Verwalter.

## Wenn Sie einen wertlosen Token gekauft haben {#worthless-tokens}

Jeder kann einen Token erstellen, ihm einen beliebigen Namen geben und ihn wertvoll aussehen lassen, einschließlich einer Kopie eines echten Tokens. Wenn Sie einen gekauft haben, der auf null abgestürzt ist, nicht verkauft werden kann oder sich als Fälschung herausgestellt hat:

- **Senden Sie kein weiteres Geld** und genehmigen Sie nichts, um ihn zu „entsperren“ oder zu verkaufen. Token, die so aufgebaut sind, dass nur der Ersteller sie verkaufen kann, sind eine häufige Falle.
- **Ignorieren Sie Token, die Sie nicht erwartet haben.** Wenn einer in Ihrer Wallet angekommen ist, besuchen Sie keine Links in seinem Namen und versuchen Sie nicht, ihn zu verkaufen.
- **Überprüfen Sie die Vertragsadresse** mit der auf der offiziellen Website des Projekts aufgeführten Adresse, bevor Sie wieder etwas kaufen.
- **Melden Sie die Vertragsadresse des Tokens** auf Chainabuse oder Etherscan, um andere zu warnen.

Verluste durch einen Token, der an Wert verliert, können in der Regel nicht zurückgeholt werden, und anonyme Ersteller, die ein Projekt mit dem Geld der Investoren aufgeben (ein „Rug Pull“), werden selten gefasst.

<DocLink href="/guides/how-to-id-scam-tokens/">
  So erkennen Sie Betrugs-Token
</DocLink>

## Wenn Sie Testnetz-ETH oder -Token gekauft haben {#testnet-tokens}

Testnetze sind Übungsnetzwerke für Entwickler. Deren ETH und Token, wie Sepolia ETH, sollen kostenlos sein und haben **keinen echten Wert**. Wenn Ihnen jemand Testnetz-Token verkauft hat, als wären sie echt, oder versprochen hat, sie in echte ETH umzuwandeln, war das ein Betrug.

Wenn Ihre Wallet ein Guthaben anzeigt, das Sie nicht erwartet haben, überprüfen Sie, in welchem Netzwerk sie sich befindet. Entwickler, die Testnetz-ETH benötigen, können diese kostenlos von [Faucets](/developers/docs/networks/#sepolia) erhalten.

## Melden Sie Betrugsadressen und -websites {#report}

Meldungen helfen, andere Benutzer zu warnen, und können strafrechtliche Ermittlungen unterstützen. Dokumentieren Sie alles: Transaktions-Hashes, Wallet-Adressen, Screenshots und jegliche Kommunikation mit dem Betrüger.

### Melden Sie eine Betrugsadresse {#report-address}

- [Chainabuse](https://www.chainabuse.com/): Community-gesteuerte Datenbank zur Meldung von Betrug. Reichen Sie Meldungen ein und suchen Sie nach bekannten Betrugsadressen
- [Etherscan-Meldung](https://info.etherscan.com/report-address/): Markieren Sie eine Adresse auf dem am häufigsten genutzten Ethereum-Block-Explorer
- [CryptoScamDB](https://cryptoscamdb.org/): Open-Source-Datenbank zur Verfolgung von Kryptowährungsbetrug

### Melden Sie eine Betrugswebsite oder ein Social-Media-Konto {#report-website}

- [PhishTank](https://phishtank.org/): Reichen Sie Phishing-URLs ein und überprüfen Sie diese
- [Google Safe Browsing](https://safebrowsing.google.com/safebrowsing/report_phish/): Melden Sie Phishing-Websites an Google, damit sie in Chrome und anderen Browsern blockiert werden
- [Netcraft](https://report.netcraft.com/report): Melden Sie bösartige und betrügerische Websites
- Melden Sie es direkt auf der Social-Media-Plattform, auf der der Betrug stattgefunden hat (Twitter/X, Discord und Telegram verfügen alle über Meldefunktionen)

### Erstatten Sie Anzeige bei den Strafverfolgungsbehörden {#report-law-enforcement}

- **Vereinigte Staaten:** [FBI Internet Crime Complaint Center (IC3)](https://www.ic3.gov/)
- **Vereinigtes Königreich:** [Report Fraud](https://www.reportfraud.police.uk/) (England, Wales und Nordirland; in Schottland rufen Sie Police Scotland unter 101 an)
- **Europäische Union:** [Europol](https://www.europol.europa.eu/report-a-crime)
- **Andere Länder:** Erstatten Sie Anzeige bei Ihrer örtlichen Polizei. Kryptowährungsbetrug ist in den meisten Gerichtsbarkeiten eine Straftat

## Analysieren Sie, was passiert ist {#analyze}

Zu verstehen, wohin Ihr Geld geflossen ist, kann bei Meldungen helfen und Wiederherstellungsbemühungen unterstützen, falls das Geld auf einer zentralisierten Börse landet.

- [Blockscout](https://eth.blockscout.com/): Open-Source-Block-Explorer, um jeden Transaktions-Hash oder jede Wallet-Adresse nachzuschlagen und zu sehen, wohin Gelder gesendet wurden
- [Etherscan](https://etherscan.io/): Schlagen Sie jeden Transaktions-Hash oder jede Wallet-Adresse nach, um zu sehen, wohin Gelder gesendet wurden
- [Chainabuse-Suche](https://www.chainabuse.com/): Überprüfen Sie, ob eine Adresse bereits von anderen Opfern gemeldet wurde
- [MetaSleuth](https://metasleuth.io/) von BlockSec: Visuelles Tool zur Transaktionsverfolgung, das Geldflüsse abbildet

**Wenn Gelder an eine zentralisierte Börse gesendet wurden** (wie Coinbase, Binance, Kraken), kontaktieren Sie sofort deren Support-Team mit den Transaktionsdetails. Börsen können manchmal Konten einfrieren, die wegen Betrugs markiert wurden.

## Die harte Wahrheit {#hard-truth}

Da Ethereum dezentral ist, kann keine zentrale Autorität Transaktionen rückgängig machen oder gestohlene Gelder zurückholen. Sobald eine Transaktion auf der Blockchain bestätigt ist, ist sie endgültig.

Meldungen sind dennoch wertvoll. Sie helfen den Strafverfolgungsbehörden, organisierte Betrugsringe aufzuspüren, und das Markieren von Adressen auf Chainabuse und Etherscan warnt zukünftige potenzielle Opfer.

## Hüten Sie sich vor Wiederherstellungsbetrug {#recovery-scams}

Wiederherstellungsbetrug zielt speziell auf Personen ab, die bereits Geld verloren haben. Betrüger überwachen soziale Medien nach Personen, die darüber sprechen, betrogen worden zu sein, und melden sich dann als „Blockchain-Ermittler“ oder „Krypto-Wiederherstellungsexperten“.

Sie versprechen, Ihre gestohlene Krypto gegen eine Vorabgebühr aufzuspüren und zurückzuholen. Nachdem Sie bezahlt haben, verschwinden sie. Einige geben sich als Polizei oder Regierungsbehörden aus oder leiten Sie auf gefälschte Websites zur Anzeige von Straftaten weiter. Geben Sie daher die Adresse einer offiziellen Meldestelle selbst in Ihren Browser ein.

**Kein legitimer Dienst kann Blockchain-Transaktionen rückgängig machen.** Jeder, der dies verspricht, lügt. Dies ist einer der häufigsten Folgebetrüge.

## Lernen Sie, andere Betrugsmaschen zu erkennen {#scam-types}

Betrüger verwenden immer wieder dieselbe Handvoll Tricks, von gefälschten Gewinnspielen und Identitätsbetrug bis hin zu Signaturfallen. Diese zu kennen, ist der beste Weg, um zu vermeiden, erneut ins Visier genommen zu werden: siehe [So erkennen Sie Krypto-Betrug](/security/scams/).
