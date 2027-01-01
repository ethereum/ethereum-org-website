---
title: Ethereum auf fortschrittliche KI vorbereiten
description: "Wie Fortschritte in der KI die Sicherheit von Ethereum verändern, was gefährdet ist und was nicht, und wie das Protokoll als Reaktion darauf gehärtet wird."
lang: de
image: /images/roadmap/roadmap-security.png
alt: Ethereum-Roadmap
template: roadmap
summaryPoints:
  - KI-Tools finden Softwarefehler mittlerweile schneller, als Menschen sie überprüfen können, und sie helfen Angreifern wie Verteidigern gleichermaßen
  - Ethereums Antwort ist Härtung durch konservative Kryptographie, formale Verifikation und viele unabhängige Teams
  - KI und Quantencomputing erfordern heute von den meisten ETH-Haltern kein Handeln
---

In nur wenigen Jahren haben sich KI-Modelle davon entwickelt, kaum eine Codezeile beenden zu können, bis hin zum Finden echter Schwachstellen in einigen der am intensivsten überprüften Softwares der Welt. Für ein Netzwerk, das darauf ausgelegt ist, Werte über Jahrzehnte hinweg zu schützen, verändert das die Sicherheitslage. Diese Seite erklärt, was KI für Ethereum ändert, was nicht, und wie das Protokoll als Reaktion darauf gehärtet wird.

Die Ethereum Foundation bereitet sich gemeinsam auf fortschrittliche KI und [die Bedrohung durch Quantencomputer](/roadmap/security/quantum-resistance/) vor, da ein Großteil derselben Arbeit beides adressiert. Das Ziel ist ein Ethereum, das „Post-Quanten“ und „Post-KI“ ist: so gebaut, dass es in einer Welt mit beidem sicher bleibt.

<ExpandableCard title="Ist Ethereum heute durch KI gefährdet?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked is ethereum at risk from AI today?">

Keine öffentlich bekannte KI-Technik kann die Signaturen knacken, die Ethereum-Konten schützen, und die meisten ETH-Halter müssen wegen KI nichts tun. Das nähere Risiko liegt in der Software: KI macht es einfacher, Fehler im Code zu finden, weshalb die Teams, die Ethereums Clients und Apps entwickeln, ihren Code jetzt härten. Forscher erwarten auch, dass KI die Forschung beschleunigen wird, was letztendlich die Mathematik hinter den heutigen Signaturen schwächen könnte. Es ist geplant, dass Validatoren zuerst zu quantensicheren Signaturen wechseln. Bis dahin sind automatische Strafen für widersprüchliche Validator-Stimmen ab dem 7. Januar 2027 pausiert, da eine gefälschte Gruppensignatur verwendet werden könnte, um viele Validatoren auf einmal zu bestrafen.&#x2060;<sup>[[12]](#further-reading)</sup>

</ExpandableCard>

## Was KI verändert {#what-ai-changes}

KI beeinflusst die Sicherheit von Ethereum auf zwei verschiedene Arten: Sie beschleunigt die Suche nach Fehlern in Software und könnte die Erforschung der Mathematik hinter der [Kryptographie](/glossary/#cryptography) beschleunigen.

### Fehler in Software finden {#finding-bugs}

KI-Modelle finden bereits Fehler in Produktionssoftware schneller, als Menschen sie überprüfen können. Die Ethereum Foundation merkt an, dass dies Tausende von Fehlern im Linux-Kernel umfasst, einer der am genauesten untersuchten Codebasen der Welt.&#x2060;<sup>[[1]](#further-reading)</sup>

Alles, was auf Ethereum aufgebaut ist, ist Software: die Clients, die das Netzwerk betreiben, die [Smart Contracts](/glossary/#smart-contract), aus denen Apps bestehen, und die Wallets, die Menschen nutzen. Dieselben Tools, die Angreifern helfen, eine Schwachstelle zu finden, helfen auch Verteidigern. Es kommt darauf an, wer zuerst dort ist und wie schnell die Schwachstelle behoben wird.

### Schwächung der Mathematik hinter der Kryptographie {#weakening-the-math}

Kryptographie beruht auf mathematischen Problemen, von denen man annimmt, dass sie sehr schwer zu lösen sind. Ethereums Signaturen beruhen beispielsweise auf Problemen mit elliptischen Kurven. KI-Modelle beginnen, Algorithmen zu verbessern, die seit Jahrzehnten Bestand haben, und Forscher der Ethereum Foundation erwarten nicht, dass die Mathematik hinter der Kryptographie eine Ausnahme bildet.&#x2060;<sup>[[1]](#further-reading)</sup>

Das bedeutet nicht, dass KI die Kryptographie von Ethereum knacken wird. Wie die Forscher der Ethereum Foundation es ausdrücken:

> Dies bedeutet nicht unmittelbar, dass KI die Härteannahmen, auf denen unsere Kryptographie beruht, brechen kann oder wird.

Aber es bringt Unsicherheit darüber, wie lange die heutigen Annahmen noch gelten werden. Im Gegensatz zu einem Quantenangriff bräuchte ein besserer Algorithmus keine neuen Arten von Hardware: Er könnte auf heutigen Nicht-Quantencomputern laufen, sobald ihn jemand gefunden hat.

Kryptographische Annahmen können auch plötzlich schwächer werden. Im Dezember 2026 warnten Forscher der Ethereum Foundation, dass BN254, eine elliptische Kurve, die von einigen Privatsphäre-Apps und Zero-Knowledge-Beweis-Systemen verwendet wird, „nun als unsicher behandelt werden sollte, auch gegenüber klassischen, nicht-quanten Angreifern.“&#x2060;<sup>[[2]](#further-reading)</sup> Die Warnung besagte nicht, wie die Schwachstelle gefunden wurde. Sie kam Tage nachdem US-Sicherheitsbehörden mitteilten, dass KI-Unternehmen Entdeckungen offengelegt hatten, die einige verwendete Kryptographie betreffen, wobei sie keine unmittelbare, weitreichende Bedrohung einschätzten.&#x2060;<sup>[[3]](#further-reading)</sup> Die Warnung betrifft nicht die Sicherheit von Ethereums Konsens oder von gewöhnlichen Konten, und für ETH und Token in gewöhnlichen Wallets besteht kein Handlungsbedarf. Personen, die Apps nutzen, die auf BN254 basieren, sollten den Anweisungen dieser Apps folgen.

## Wie Ethereum reagiert {#how-ethereum-is-responding}

Ethereums Antwort auf KI ist kein einzelnes Feature. Es ist ein Bekenntnis zur **Härtung**: jede Schicht schwerer knackbar zu machen, selbst für einen Angreifer mit viel besseren Werkzeugen.

### Konservative Kryptographie {#conservative-cryptography}

Die Ethereum Foundation befürwortet einen Wechsel zu **Hash-basierter Kryptographie**, die auf einigen der konservativsten und am besten untersuchten verfügbaren mathematischen Grundlagen beruht. Ethereum ist bereits von der Sicherheit von Hashfunktionen abhängig. Die neuen Signaturschemata erfordern dennoch eine sorgfältige Überprüfung, wie sie diese Funktionen nutzen und wie sie implementiert sind. Forscher der Ethereum Foundation empfehlen die Keccak-Familie von Hashfunktionen für all diese Arbeiten, einschließlich Keccak-256, der Hashfunktion, die Ethereum seit dem Start verwendet, da Keccak jahrelangen Versuchen, ihn zu knacken, standgehalten hat und immer noch eine große Sicherheitsmarge aufweist.&#x2060;<sup>[[4]](#further-reading)</sup>

Derselbe Schritt schützt vor Quantencomputern, weshalb sich die beiden Bedrohungen einen Plan teilen. Validator-Signaturen, Benutzerkonten und die Daten, die [Rollups](/glossary/#rollups) veröffentlichen, würden alle umgestellt werden, obwohl noch entschieden wird, welches Signaturschema Konten verwenden werden. [Wie sich Ethereum auf Quantencomputer vorbereitet](/roadmap/security/quantum-resistance/#the-plan) erklärt jeden Teil im Detail.

### Formale Verifikation {#formal-verification}

Tests können zeigen, dass Code in den Fällen funktioniert, an die jemand beim Testen gedacht hat. **Formale Verifikation** geht weiter: Sie nutzt mathematische Beweise, um zu zeigen, dass sich Code exakt so verhält, wie es seine Spezifikation vorgibt, was ganze Klassen von Fehlern ausschließen kann, die von der Spezifikation und dem Beweis abgedeckt werden. Das ist umso wichtiger, wenn Angreifer in Maschinengeschwindigkeit nach Fehlern suchen können.

Ethereums Forscher wollen, dass Kernkomponenten formal verifiziert werden. EthLib ist ein Beispiel: eine Bibliothek von Ethereums Bausteinen, von Hashfunktionen und Signaturen bis hin zu Konsensregeln, mit maschinell geprüften Beweisen.&#x2060;<sup>[[5]](#further-reading)</sup> Die Ethereum Foundation unterstützt auch die formale Verifikation von zkEVMs, den Systemen, die beweisen, dass Ethereum-Transaktionen korrekt ausgeführt wurden, zusammen mit den Beweissystemen, auf die sie sich stützen.&#x2060;<sup>[[6]](#further-reading)</sup>

### Sicherheit vor Features {#security-before-features}

Die Ethereum Foundation hat die Größe ihres Protokoll-Sicherheitsteams verdoppelt und einen ihrer eigenen Vorschläge aus dem ursprünglich geplanten [Hegotá-Upgrade](/roadmap/hegota/) zurückgezogen, um Entwicklungszeit für die Härtung freizumachen.&#x2060;<sup>[[1]](#further-reading)</sup> Im Dezember 2026 machte sie Post-Quanten- und KI-Sicherheit zur obersten Priorität für alle ihre Mitarbeiter, „selbst auf Kosten des Fortschritts bei anderen Roadmaps.“&#x2060;<sup>[[7]](#further-reading)</sup>

Ein einfacheres Protokoll bietet Angreifern auch weniger Angriffsfläche. [Ethereum zu vereinfachen](/roadmap/security/#simpler-and-more-efficient-protocol) und technische Schulden abzubauen, ist Teil derselben Bemühungen.

### Viele unabhängige Teams {#independent-teams}

Ethereum läuft auf [mehreren unabhängig entwickelten Clients](/developers/docs/nodes-and-clients/client-diversity/), was hilft, den Schaden zu begrenzen, den ein Fehler in einem von ihnen anrichten kann. Das [Bug-Bounty-Programm](/bug-bounty/) belohnt jeden, der ein Problem findet und es verantwortungsvoll meldet, und KI-Tools können jedem dieser Teams helfen, Probleme schneller zu finden und zu beheben.

## Was das für Sie bedeutet {#what-this-means-for-you}

- **Wenn Sie ETH halten:** Die meisten Halter müssen heute wegen dieser Bedrohungen nichts tun. Wenn ein späteres Upgrade Ihnen neue Möglichkeiten bietet, Ihr Konto zu sichern, wird die Unterstützung je nach Wallet variieren. Verfolgen Sie daher die offiziellen Ankündigungen Ihrer Wallet. **Kein Upgrade wird jemals von Ihnen verlangen, Ihre ETH an jemanden zu senden oder Ihre Wiederherstellungsphrase zu teilen.** Gehen Sie davon aus, dass Betrüger Schlagzeilen über KI und geknackte Kryptographie nutzen werden, um Panik zu schüren.
- **Wenn Sie einen Validator betreiben:** Halten Sie Ihre Client-Software auf dem neuesten Stand und [prüfen Sie den aktuellen Hinweis für Validatoren](/staking/#validator-notice).
- **KI hat auch Betrugsmaschen verändert.** Deepfake-Videos, geklonte Stimmen und KI-Chatbots, die auf gefälschte Websites verweisen, sind heute alle im Einsatz. [Erfahren Sie, wie Sie Krypto-Betrug erkennen](/security/scams/).
- **Wenn Sie KI-Agenten Ihre Wallet nutzen lassen:** Geben Sie ihnen ein separates Konto mit nur den Mitteln, die sie benötigen, und legen Sie Ausgabelimits fest. [Erfahren Sie, wie Sie Freigaben und Delegationen verwalten](/security/ethereum/#manage-approvals-permits-and-delegations).
- **Wenn Sie auf Ethereum entwickeln:** Gehen Sie davon aus, dass Angreifer KI-Tools haben, die Ihren Code schneller lesen können als jeder Mensch. Nutzen Sie Audits, formale Methoden und Bug Bounties und verwenden Sie dieselben KI-Tools, um nach Problemen zu suchen, bevor Angreifer es tun. Wenn Ihre App, Ihr Rollup oder Ihre Brücke auf BN254-Beweisen beruht, überprüfen Sie jetzt deren Schutzmaßnahmen.

## Zeitplan {#timeline}

Die KI-Resilienz teilt ihren Zeitplan mit dem [Wechsel zu quantensicherer Kryptographie](/roadmap/security/quantum-resistance/#timeline). Dies sind Ziele für das Netzwerk, keine Zusagen oder Fristen für Wallet-Nutzer, und sie können sich verschieben.

- **Heze, dann Izar (Termine offen):** Heze und ein Begleiter auf der Ausführungsschicht ermöglichen es Validatoren, quantenresistente Schlüssel zu registrieren. Izar soll Validatoren auf diese umstellen&#x2060;<sup>[[11]](#further-reading)</sup>
- **Bogotá (Arbeitsziel: spätes erstes Quartal oder frühes zweites Quartal 2027):** Dieses Upgrade soll es Konten ermöglichen, sich für quantenresistente Signaturen zu entscheiden. Die Kernentwickler haben dieses Ziel am 29. Dezember 2026 beibehalten, aber es ist kein bestätigtes Datum&#x2060;<sup>[[11]](#further-reading)</sup>
- **Erste Hälfte 2027 (Ziel von Ethlabs):** Das Ziel, das Ethlabs am 8. Dezember 2026 für eine post-quanten, gegenüber KI resiliente Ethereum-Basisschicht festgelegt hat. Das bedeutet nicht, dass jede Wallet, App und jedes Layer-2-Netzwerk bis dahin umgestellt sein wird&#x2060;<sup>[[8]](#further-reading)</sup>

<LinkWithArrow href="https://pq.ethereum.org/plan/">Sehen Sie das Neueste zu Ethereums Post-Quanten-Plan</LinkWithArrow>

## Häufig gestellte Fragen {#faq}

<ExpandableCard title="Kann KI die Kryptographie von Ethereum knacken?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked can AI break ethereum's cryptography?">

Nicht, soweit es jemand nachgewiesen hat. Es ist keine KI-Technik öffentlich bekannt, die die Signaturen knacken könnte, die Ethereum-Konten und Validatoren schützen, und viele Forscher halten einen plötzlichen Durchbruch für unwahrscheinlich. Sie bereiten sich trotzdem vor, da jederzeit ein besserer Algorithmus auftauchen könnte. Der Wechsel zu konservativer, Hash-basierter Kryptographie verringert dieses Risiko.

</ExpandableCard>

<ExpandableCard title="Warum werden KI und Quantencomputing als ein Problem behandelt?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked why are AI and quantum treated as one problem?">

Beides könnte die Mathematik schwächen, auf der die heutigen Signaturen beruhen, und der Ersatz der Kryptographie mit elliptischen Kurven durch Hash-basierte Kryptographie adressiert dies für beides. Sie als ein Programm zu behandeln, vermeidet zwei separate Migrationen. Die Softwareseite der KI-Bedrohung braucht ihre eigene Antwort: Härtung und formale Verifikation. Einige Forscher sehen die beiden Ziele eher als getrennt denn als komplementär an und weisen darauf hin, dass das Umschreiben von Client-Software für neue Kryptographie neuen Code hinzufügt, der gesichert werden muss.&#x2060;<sup>[[9]](#further-reading)</sup>

</ExpandableCard>

<ExpandableCard title="Bedeutet 'Post-KI', dass Ethereum vor jeder zukünftigen KI sicher ist?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked does post-AI mean safe from any future AI?">

Nein. „Post-KI“ ist ein Ziel, keine Garantie. Die Ethlabs-Forscher hinter dem Plan für 2027 beschreiben es als Kryptographie, die auf so wenigen Annahmen wie möglich beruht, und Client-Software, die gegen KI-Modelle gehärtet ist, welche Fehler in großem Maßstab finden.&#x2060;<sup>[[10]](#further-reading)</sup> Kein System kann als sicher gegen jede zukünftige Fähigkeit zertifiziert werden. Das Ziel ist es, Ethereum so schwer knackbar wie möglich zu machen und es kontinuierlich zu verbessern.

</ExpandableCard>

## Weiterführende Literatur {#further-reading}

1. [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_
2. [A security warning about the BN254 curve](https://blog.ethereum.org/2026/12/06/bn254-security-warning) - _Ethereum Foundation_
3. [Joint statement on recent advances in cryptographic and cybersecurity capabilities](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) - _CISA, NSA und ONCD_
4. [PQAI #1: One hash to rule them all: Keccak-256 for Ethereum's post-quantum, post-AI era](https://blog.ethereum.org/2026/11/24/pqai-1) - _Ethereum Foundation_
5. [EthLib: formally verified Ethereum primitives](https://github.com/ethereum/EthLib) - _GitHub_
6. [Verified zkEVM project](https://verified-zkevm.org/) - _Ethereum Foundation_
7. [PQAI #2: Cryptographic War Mode](https://blog.ethereum.org/2026/12/08/pqai-2) - _Ethereum Foundation_
8. [Ethereum's post-quantum plan](https://pq.ethereum.org/plan/) - _Ethereum Foundation_
9. [Initial thoughts on pqai27](https://hackmd.io/@mikeneuder/thoughts-on-pqai27) - _Mike Neuder_
10. [An Ethlabs view on post-quantum and post-AI timelines](https://ethereum-magicians.org/t/an-ethlabs-view-on-post-quantum-and-post-ai-timelines-pqai27/30351) - _Ethlabs_
11. [All Core Devs Execution call #252, 29 December 2026](https://forkcast.org/calls/acde/252/) - _Forkcast_
12. [Consensus layer upgrade for January 7, 2027: temporarily pausing automatic attester slashings](https://blog.ethereum.org/2026/12/29/cl-upgrade-jan727) - _Ethereum Foundation_

- [Ethereum auf Quantencomputer vorbereiten](/roadmap/security/quantum-resistance/)
- [Warum Sicherheit wichtig ist](/security/)
