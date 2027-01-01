---
title: Nicht-fungible Token (NFT)
metaTitle: Was ist ein NFT? Bedeutung, Beispiele und wie NFTs funktionieren
description: "Erfahren Sie, wie nicht-fungible Token auf Ethereum funktionieren, was der Besitz eines NFTs bedeutet und wie Sie den Token, seine Metadaten und die damit verbundenen Rechte überprüfen können."
lang: de
template: use-cases
sidebarDepth: 2
image: /images/infrastructure_transparent.png
alt: Ein Eth-Logo, das als Hologramm dargestellt wird.
summaryPoints:
  - "Ein NFT ist ein eindeutiger Token, der einen Gegenstand wie ein Ticket oder ein Sammlerstück repräsentieren kann."
  - "Sie können überprüfen, wer einen Token auf Ethereum hält."
  - "Die mit dem Token verbundenen Rechte hängen von den Bedingungen des Projekts ab."
---

## Was ist ein NFT? {#what-are-nfts}

Ein NFT (nicht-fungibler Token) ist ein digitaler Token, den Sie von anderen Token unterscheiden können. Stellen Sie sich zwei Konzerttickets für dieselbe Show vor. Eines gibt Ihnen Sitzplatz A1 und das andere Sitzplatz B4. Auch wenn sie gleich viel kosten, ändert ein Tausch Ihren Sitzplatz.

Im Vergleich dazu ist ein [ETH](/glossary/#ether) mit einem anderen ETH austauschbar. Diese Eigenschaft wird als **Fungibilität** bezeichnet.

<VideoWatch slug="learn-nfts-and-defi" />

## Was besitzen Sie, wenn Sie einen NFT kaufen? {#internet-of-assets}

Auf Ethereum können Sie überprüfen, welche Adresse einen Token hält. Bei einem Ticket entscheidet der Veranstalter, welche Token Einlass gewähren. Bei Kunstwerken gibt Ihnen der Besitz des Tokens nicht automatisch das Urheberrecht oder die Erlaubnis, Drucke zu verkaufen. Überprüfen Sie die Lizenz, bevor Sie das Werk verwenden.

### Was können Sie überprüfen? {#nft-comparison}

| Frage | Wo Sie nachsehen können |
| --- | --- |
| Welcher ERC-721-Token ist das? | Überprüfen Sie das Netzwerk, die Vertragsadresse und die Token-ID. Verschiedene Verträge können dieselbe ID verwenden. |
| Wer hat ihn herausgegeben? | Vergleichen Sie die Vertragsadresse mit der vom Ersteller oder Veranstalter veröffentlichten Adresse. Jeder kann den Namen einer Sammlung kopieren. |
| Wo befindet sich das Kunstwerk? | Die Token-Metadaten können das Bild enthalten oder auf eine Datei verweisen, die woanders gespeichert ist. Eine Datei kann nicht mehr verfügbar sein, selbst wenn der Token auf Ethereum verbleibt. |
| Kann ich ihn transferieren? | Überprüfen Sie die Vertragsregeln und alle Einschränkungen, die der Herausgeber für die Nutzung des Gegenstands festlegt. |

## Wofür werden NFTs verwendet? {#nft-use-cases}

NFTs werden für viele Dinge verwendet, darunter:

- Nachweis der Teilnahme an einer Veranstaltung
- Bescheinigung über den Abschluss eines Kurses
- Gegenstände für Spiele, die man besitzen kann
- digitale Kunst
- Tokenisierung von [realen Vermögenswerten](/real-world-assets/)
- Nachweis Ihrer Online-Identität
- Zugangskontrolle zu Inhalten
- Ticketing
- dezentrale Internet-Domainnamen
- Sicherheit in [Dezentralisierten Finanzen (DeFi)](/glossary/#defi)

Vielleicht sind Sie ein Künstler, der seine Werke mithilfe von NFTs teilen möchte, ohne die Kontrolle zu verlieren und seine Gewinne an Vermittler abzutreten. Sie können einen neuen Vertrag erstellen und die Anzahl der NFTs, ihre Eigenschaften und einen Link zu einem bestimmten Kunstwerk angeben. Als Künstler **können Sie die Lizenzgebühren in den Smart Contract einprogrammieren**, die Ihnen gezahlt werden sollen (z. B. einen Transfer von 5 % des Verkaufspreises an den Vertragsinhaber bei jedem Transfer eines NFTs). Sie können auch jederzeit beweisen, dass Sie die NFTs erstellt haben, da Sie die [Wallet](/glossary/#wallet) besitzen, die den Vertrag bereitgestellt hat. Ihre Käufer können leicht beweisen, dass sie einen **authentischen NFT** aus Ihrer Sammlung besitzen, da ihre Wallet-[Adresse](/glossary/#address) mit einem Token in Ihrem Smart Contract verknüpft ist. Sie können ihn im gesamten Ethereum-Ökosystem verwenden und sich seiner Authentizität sicher sein.

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
  <div>Entdecken, kaufen oder erstellen Sie Ihre eigene NFT-Kunst/Sammlerstücke...</div>
  <ButtonLink href="/apps/categories/collectibles">
    NFT-Kunst entdecken
  </ButtonLink>
</AlertContent>
</Alert>

Oder denken Sie an ein Ticket für eine Sportveranstaltung. Genauso wie ein **Veranstalter eines Events entscheiden kann, wie viele Tickets er verkauft**, kann der Ersteller eines NFTs entscheiden, wie viele Repliken existieren. Manchmal sind dies exakte Repliken, wie z. B. 5000 Stehplatztickets. Manchmal werden mehrere geprägt, die sehr ähnlich, aber jeweils leicht unterschiedlich sind, wie z. B. ein Ticket mit einem zugewiesenen Sitzplatz. Diese können Peer-to-Peer gekauft und verkauft werden, ohne Ticketvermittler zu bezahlen, und der Käufer hat durch Überprüfung der Vertragsadresse immer die Gewissheit über die Authentizität des Tickets.

Auf ethereum.org werden **NFTs verwendet, um zu zeigen, dass Personen einen sinnvollen Beitrag** zu unserem GitHub-Repository geleistet haben (die Website programmiert, einen Artikel geschrieben oder geändert haben...), unsere Inhalte übersetzt oder an unseren Community-Calls teilgenommen haben, und wir haben sogar unseren eigenen NFT-Domainnamen. Wenn Sie zu ethereum.org beitragen, können Sie einen [POAP](/glossary/#poap)-NFT beanspruchen. Einige Krypto-Meetups haben POAPs als Tickets verwendet. [Mehr zum Thema Mitwirken](/contributing/#poap). Sie können auch unsere Seite für [ethereum.org-Sammlerstücke](/collectibles/) erkunden, um NFTs für Community-Leistungen zu sehen.

![ethereum.org POAP](./poap.png)

Diese Website hat auch einen alternativen Domainnamen, der durch NFTs betrieben wird: **ethereum.eth**. Unsere `.org`-Adresse wird zentral von einem Domain Name System (DNS)-Anbieter verwaltet, während ethereum`.eth` über den Ethereum Name Service (ENS) auf Ethereum registriert ist. Und sie ist in unserem Besitz und wird von uns verwaltet. [Überprüfen Sie unseren ENS-Eintrag](https://app.ens.domains/name/ethereum.eth)

[Mehr zu ENS](https://app.ens.domains)

<Divider />

## Wie funktionieren NFTs? {#how-nfts-work}

NFTs werden, wie alle digitalen Gegenstände auf der Ethereum-Blockchain, durch ein spezielles Ethereum-basiertes Computerprogramm namens „Smart Contract“ erstellt. Diese Verträge folgen bestimmten Regeln, wie den Standards [ERC-721](/glossary/#erc-721) oder [ERC-1155](/glossary/#erc-1155), die bestimmen, was der Vertrag tun kann.

Der NFT-Smart-Contract kann einige wichtige Dinge tun:

- **NFTs erstellen:** Er kann neue NFTs erzeugen.
- **Eigentum zuweisen:** Er verfolgt, wer welche NFTs besitzt, indem er sie mit bestimmten Ethereum-Adressen verknüpft.
- **Jedem NFT eine ID geben:** Jeder NFT hat eine Nummer, die ihn einzigartig macht. Zusätzlich sind in der Regel einige Informationen (Metadaten) daran angehängt, die beschreiben, was der NFT darstellt.

Wenn jemand einen NFT „erstellt“ oder „prägt“ (mints), teilt er dem Smart Contract im Grunde mit, ihm das Eigentum an einem bestimmten NFT zu übertragen. Diese Informationen werden sicher und öffentlich in der Blockchain gespeichert.

Darüber hinaus kann der Ersteller des Vertrags zusätzliche Regeln hinzufügen. Er könnte begrenzen, wie viele eines bestimmten NFTs hergestellt werden können, oder festlegen, dass er eine kleine Lizenzgebühr erhalten soll, wenn der NFT den Besitzer wechselt.

### NFT-Sicherheit {#nft-security}

Die Sicherheit von Ethereum beruht auf [Proof-of-Stake (PoS)](/glossary/#pos). Das System ist so konzipiert, dass es böswillige Handlungen wirtschaftlich unattraktiv macht, wodurch Ethereum manipulationssicher wird. Das ist es, was NFTs möglich macht. Sobald der [Block](/glossary/#block), der Ihre NFT-Transaktion enthält, [endgültig](/glossary/#finality) wird, würde es einen Angreifer Millionen von ETH kosten, ihn zu ändern. Jeder, der Ethereum-Software ausführt, wäre sofort in der Lage, unehrliche Manipulationen an einem NFT zu erkennen, und der böswillige Akteur würde wirtschaftlich bestraft und ausgeschlossen werden.

Sicherheitsprobleme im Zusammenhang mit NFTs hängen meist mit Phishing-Betrug, Schwachstellen in Smart Contracts oder Benutzerfehlern (wie dem versehentlichen Offenlegen privater Schlüssel) zusammen, was eine gute Wallet-Sicherheit für NFT-Besitzer entscheidend macht.

<ButtonLink href="/security/ethereum/">
  Mehr zum Thema Sicherheit
</ButtonLink>

## Weiterführende Literatur {#further-reading}

- [Ein Anfänger-Leitfaden zu NFTs](https://linda.mirror.xyz/df649d61efb92c910464a4e74ae213c4cab150b9cbcc4b7fb6090fc77881a95d) – _Linda Xie, Januar 2020_
- [Etherscan NFT-Tracker](https://etherscan.io/nft-top-contracts)
- [Blockscout NFT-Tracker](https://eth.blockscout.com/tokens?type=ERC-721,ERC-1155,ERC-404)
- [ERC-721-Token-Standard](/developers/docs/standards/tokens/erc-721/)
- [ERC-1155-Token-Standard](/developers/docs/standards/tokens/erc-1155/)
- [NFT-Standards-Wiki](https://nft-standards.gitbook.io/nft-standards-wiki)
## Weitere Ressourcen {#other-resources}

- [NFTScan](https://nftscan.com/)

<Divider />

<QuizWidget quizKey="nfts" />
