---
title: "So überprüfen und entfernen Sie eine EIP-7702-Delegation"
description: "Eine Schritt-für-Schritt-Anleitung zu EIP-7702-Delegationen: Überprüfen Sie, ob Ihr Ethereum-Konto den Code eines Smart Contracts ausführt, entscheiden Sie, ob dies sicher ist, und entfernen Sie ihn."
lang: de
---

Seit dem [Pectra-Upgrade](/roadmap/pectra/) im Mai 2025 kann ein gewöhnliches Ethereum-Konto sein Verhalten an einen [Smart Contract](/glossary/#smart-contract) übergeben. Das nennt man eine **EIP-7702-Delegation**. Wallets nutzen dies für nützliche Funktionen, wie die Bündelung mehrerer Aktionen in einer Transaktion oder um jemand anderen Ihr [Gas](/glossary/#gas) bezahlen zu lassen. Aber eine einzige Signatur kann einem Vertrag auch die Kontrolle über alles in Ihrem Konto geben.

Dieser Leitfaden zeigt Ihnen, wie Sie überprüfen können, ob Ihr Konto eine Delegation hat, wie Sie entscheiden, ob es sich um eine erwartete handelt, und wie Sie sie entfernen.

## Was eine Delegation eigentlich ist {#what-a-delegation-is}

Stellen Sie es sich wie eine Vollmacht vor. Ihr Konto behält seine Adresse, sein Guthaben und seinen privaten Schlüssel, aber wann immer es aufgerufen wird oder ETH empfängt, führt es den Code des Vertrags aus, an den Sie delegiert haben.

Drei Dinge sollten Sie vorab wissen:

- **Sie bleibt bestehen.** Eine Delegation läuft nicht ab. Sie bleibt erhalten, bis Sie sie ersetzen oder löschen.
- **Sie kann in mehr als einem Netzwerk gelten.** Einige Delegationen sind so signiert, dass sie in jedem Netzwerk funktionieren, das EIP-7702 unterstützt, nicht nur in dem, das Sie gerade genutzt haben.
- **Ihr privater Schlüssel funktioniert weiterhin.** Das Delegieren sperrt Sie nicht aus. Ihr Schlüssel kann die Delegation weiterhin ersetzen oder löschen, solange ihn niemand anderes hat.

## Schritt 1: Überprüfen Sie Ihr Konto {#step-1-check-your-account}

1. Suchen Sie nach Ihrer Adresse in einem Block-Explorer wie [Blockscout](https://eth.blockscout.com/) oder [Etherscan](https://etherscan.io/). [Revoke.cash](https://revoke.cash/) listet im Tab „Delegations“ ebenfalls Delegationen über viele Netzwerke hinweg auf, kann diese aber nicht entfernen.
2. Suchen Sie auf der Adressseite nach einer Zeile, die eine delegierte Adresse oder „EIP-7702“ anzeigt. Wenn diese vorhanden ist, ist Ihr Konto delegiert, und der angezeigte Name oder die Adresse ist der Vertrag, den Ihr Konto nun ausführt.
3. **Wiederholen Sie dies in jedem Netzwerk, das Sie nutzen**, einschließlich derer, in denen Ihr Guthaben derzeit leer ist. Eine Delegation dort kann alles an sich nehmen, was Sie als Nächstes senden. Eine Delegation in einem Netzwerk wird im Explorer eines anderen Netzwerks nicht angezeigt.

Wenn es keine Delegation gibt, gibt es in diesem Netzwerk auch nichts zu entfernen.

Wenn Sie sich lieber nicht auf die Labels eines Explorers verlassen möchten: Der Code eines delegierten Kontos ist 23 Bytes lang, `0xef0100` gefolgt von der 20-Byte-Adresse des Vertrags, an den es delegiert. Ein reguläres Konto ohne Delegation hat überhaupt keinen Code. Entwickler können diesen Code direkt mit der JSON-RPC-Methode [`eth_getCode`](/developers/docs/apis/json-rpc/#eth-getcode) auslesen.

## Schritt 2: Entscheiden Sie, ob Sie dies erwarten {#step-2-decide-whether-you-expect-it}

Fragen Sie sich:

- **Haben Sie wissentlich eine „Smart Account“-Funktion in Ihrer Wallet aktiviert?** Wenn ja, sollte Ihre Wallet den von ihr eingerichteten Vertrag erkennen.
- **Benennt der Explorer ihn nach Ihrer Wallet?** Explorer kennzeichnen gängige Wallet-Verträge mit Namen. Ein Name, der zu Ihrer Wallet passt, ist ein gutes Zeichen. Ein unbenannter oder nicht verifizierter Vertrag ist es nicht. ethereum.org führt auch eine kurze Liste [bekannter Implementierungen](/roadmap/pectra/7702/#known-implementations), die geprüft wurden.
- **Hat eine Website Sie gebeten, dies zu signieren?** Gemäß dem EIP-7702-Standard sollen Apps Sie nicht bitten, eine Delegation zu signieren, und Wallets sollen dies nicht zulassen. Eine Website, die danach fragt, ist ein Warnsignal.

Jede Delegation benötigt die Signatur Ihres privaten Schlüssels. Wenn Sie den Vertrag nicht erkennen und ihn nicht über Ihre Wallet eingerichtet haben, haben Sie entweder etwas signiert, ohne zu wissen, was es war, oder jemand anderes hat Ihren Schlüssel. **Wenn Sie Letzteres nicht ausschließen können, gehen Sie direkt zu Schritt 4.** Das Entfernen der Delegation hilft nicht, solange ein Angreifer noch Ihren Schlüssel hat.

## Schritt 3: Entfernen Sie die Delegation {#step-3-remove-the-delegation}

Sie entfernen eine Delegation, indem Sie eine neue signieren, die auf die **Nulladresse** (`0x0000000000000000000000000000000000000000`) verweist. Das löscht den Code Ihres Kontos und macht es wieder zu einem einfachen Konto.

1. **Nutzen Sie die Option in Ihrer Wallet.** Einige Wallets nennen es „Delegation entfernen“, „widerrufen“ oder „zu einem Standardkonto wechseln“. Wenn Ihre Wallet dies nicht anbietet, fragen Sie Ihren Wallet-Anbieter. Entfernen Sie eine Delegation nur innerhalb Ihrer Wallet: Eine Website, die anbietet, dies durch die Anfrage einer Signatur zu tun, ist ein Betrug.
2. **Laden Sie kein kompromittiertes Konto auf, um die Gebühr zu bezahlen.** Ein bösartiger delegierter Vertrag wird jedes Mal ausgeführt, wenn Ihr Konto ETH empfängt, sodass er so geschrieben sein kann, dass er diese ETH sofort an sich nimmt. Wenn das Konto keine ETH für die Gebühr hat und Sie nicht sicher welche hinzufügen können, betrachten Sie es als verloren und gehen Sie zu Schritt 4.
3. **Bestätigen Sie, dass es funktioniert hat.** Suchen Sie Ihre Adresse erneut. Die delegierte Adresse sollte verschwunden sein.
4. **Wiederholen Sie dies in jedem betroffenen Netzwerk.**

## Schritt 4: Wenn das Entfernen nicht ausreicht {#step-4-when-removing-it-isnt-enough}

Das Entfernen einer Delegation behebt nur die Delegation. Übertragen Sie Ihr Guthaben auf eine **neue Wallet mit einer neuen Wiederherstellungsphrase**, wenn:

- Sie sich nicht daran erinnern können, etwas signiert zu haben, das diese Delegation einrichten würde,
- Sie Ihre Wiederherstellungsphrase oder Ihren privaten Schlüssel auf einer Website oder in einer App eingegeben haben,
- weiterhin Guthaben Ihr Konto verlässt, nachdem die Delegation entfernt wurde, oder
- Sie die Delegation nicht entfernen können.

Überprüfen Sie dann auch Ihr altes Konto auf Token-Freigaben, indem Sie unseren Leitfaden zum [Widerrufen des Smart-Contract-Zugriffs](/guides/how-to-revoke-token-access/) nutzen.

## Wie Sie dies in Zukunft vermeiden können {#how-to-avoid-this}

- **Signieren Sie niemals eine Delegation, um die eine Website bittet.** Nutzen Sie stattdessen die eigenen Smart-Account-Funktionen Ihrer Wallet.
- **Lesen Sie jede Signaturanfrage.** Wenn Ihre Wallet einen Vertrag anzeigt, den Sie nicht erkennen, oder meldet, dass Sie den Code Ihres Kontos ändern, brechen Sie ab.
- **Verwenden Sie eine Hardware-Wallet für alles von größerem Wert.** Die [Hardware-Wallet-Richtlinien](/roadmap/pectra/7702/#hardware-wallet-guidelines) von ethereum.org besagen, dass Hardware-Wallets keine willkürliche Delegation zulassen und eine Liste vertrauenswürdiger Delegator-Verträge verwenden sollten.

<br />

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
<div>Möchten Sie mehr erfahren?</div>
<ButtonLink href="/guides/">
Sehen Sie sich unsere anderen Leitfäden an
</ButtonLink>
</AlertContent>
</Alert>

## Häufig gestellte Fragen {#frequently-asked-questions}

### Kostet das Entfernen einer Delegation Geld? {#does-removing-a-delegation-cost-money}

Ja, eine kleine Netzwerkgebühr, wie bei jeder Transaktion. Wer die Transaktion sendet, bezahlt sie.

### Wirkt sich das Entfernen einer Delegation auf meine Token oder NFTs aus? {#will-removing-a-delegation-affect-my-assets}

Nein. Ihre Vermögenswerte bleiben in Ihrem Konto. Sie verlieren nur die Funktionen, die der delegierte Vertrag bereitgestellt hat.

### Ich habe die Delegation entfernt. Muss ich Token-Freigaben trotzdem noch widerrufen? {#do-i-still-need-to-revoke-approvals}

Möglicherweise. Eine Delegation und eine Token-Freigabe sind unterschiedliche Dinge, überprüfen Sie also beides.

### Kann jemand mein Konto ohne meine Signatur delegieren? {#can-someone-delegate-without-my-signature}

Nein. Jede Delegation muss mit dem privaten Schlüssel Ihres Kontos signiert werden. Wenn Sie eine finden, die Sie nicht erwartet haben, haben Sie entweder etwas signiert, ohne zu wissen, was es war, oder Ihr Schlüssel ist kompromittiert.
