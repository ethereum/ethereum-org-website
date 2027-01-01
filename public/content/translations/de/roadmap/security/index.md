---
title: Ein sichereres Ethereum
description: "Die Roadmap von Ethereum härtet heute die Blockproduktion und Zensurresistenz, während sie das Protokoll auf Quantencomputer, Fortschritte in der KI und Jahrzehnte zuverlässigen Betriebs vorbereitet."
lang: de
image: /images/roadmap/roadmap-security.png
alt: "Ethereum-Roadmap"
template: roadmap
summaryPoints:
  - Kurzfristige Härtungs-Upgrades wie die verankerte Proposer-Builder-Trennung (PBS) und Inklusionslisten befinden sich in aktiver Entwicklung
  - Forscher bereiten die Kryptographie und Software von Ethereum auf Quantencomputer und Fortschritte in der KI vor
  - Die Protokollvereinfachung beseitigt Komplexität und verkleinert die Angriffsfläche von Ethereum
---

Ethereum ist bereits eine sehr sichere, dezentrale [Smart Contract](/glossary/#smart-contract)-Plattform. Die Roadmap zielt darauf ab, dies für Jahrzehnte so beizubehalten, indem **das Netzwerk heute gehärtet wird, während es auf Bedrohungen vorbereitet wird, die möglicherweise erst in Jahren auftreten**. Kurzfristige Upgrades werden auf [forkcast.org](https://forkcast.org) verfolgt, und der längerfristige Roadmap-Entwurf ist unter [strawmap.org](https://strawmap.org) veröffentlicht.

<ExpandableCard title="Ist Ethereum heute sicher?" eventCategory="/roadmap/security" eventName="clicked is ethereum secure today?">

Ja. Ethereum läuft seit 2015 kontinuierlich ohne Ausfallzeiten. Die Verbesserungen auf dieser Seite machen ein bereits sicheres Netzwerk schwerer anzugreifen, zu zensieren oder zu stören.

</ExpandableCard>

## Vertrauensloses Block-Building {#trustless-block-building}

Die meisten Ethereum-Blöcke werden heute durch Arbeitsteilung zusammengestellt: Spezialisierte Block-Builder konstruieren den wertvollsten Block, den sie können, und der [Validator](/glossary/#validator), der an der Reihe ist, schlägt das beste Angebot vor. Dies verhindert, dass professionelles Block-Building den [Stake](/glossary/#staking) bei den größten Betreibern konzentriert, aber seit 2022 stützt es sich auf Off-Protokoll-Software, die das Netzwerk nicht verifizieren kann.

**Die verankerte Proposer-Builder-Trennung (ePBS oder EIP-7732)** verlagert diese Aufteilung in das Protokoll, wodurch die Notwendigkeit entfällt, Relays zu vertrauen – den Drittanbieter-Vermittlern, die derzeit Blöcke zwischen Buildern und Validatoren weiterleiten. ePBS ist Teil des [Glamsterdam](/roadmap/glamsterdam/)-Upgrades, das seit dem 6. Oktober 2026 auf dem Sepolia-Testnetz und seit dem 15. Dezember 2026 auf dem [Hoodi-Testnetz](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule) live ist. [Die Mainnet-Aktivierung ist für den 26. Januar 2027 geplant](https://forkcast.org/upgrade/glamsterdam).

<ButtonLink variant="outline" href="/roadmap/pbs/">Mehr zur Proposer-Builder-Trennung (PBS)</ButtonLink>

## Zensurresistenz {#censorship-resistance}

Ein zensurresistentes Netzwerk bedeutet, dass niemand eine gültige Transaktion daran hindern kann, die Chain zu erreichen. **Fork-Choice Enforced Inclusion Lists (FOCIL oder EIP-7805)** geben vielen Validatoren ein Mitspracherecht darüber, was ein Block enthalten muss: Sie veröffentlichen Listen ausstehender Transaktionen, die der Block-Builder einbeziehen muss. Kein einzelner Akteur kann Ihre Transaktion stillschweigend auslassen.

FOCIL wurde für [Hegotá](/roadmap/hegota/#focil) vorgeschlagen, das ursprünglich nach Glamsterdam geplante kombinierte Upgrade, aber die Core-Entwickler [lehnten es am 10. Dezember 2026 für Hegotá ab](https://forkcast.org/calls/acdc/193/). Die Forschung an verschlüsselten Mempools, die den Inhalt wartender Transaktionen verbergen würden, bis sie sicher in einen Block aufgenommen wurden, wird fortgesetzt.

## Schnellere Endgültigkeit {#faster-finality}

Für Benutzer ist die [Endgültigkeit](/glossary/#finality) der Moment, in dem eine Transaktion dauerhaft wird, wenn ihre Umkehrung erfordern würde, dass ein Angreifer eine enorme Menge an gestakten ETH kontrolliert. Heute dauert die Endgültigkeit etwa 15 Minuten, und **Forscher wollen dies drastisch verkürzen**. Die Forschung hat mehrere Designs untersucht, darunter Single-Slot-Endgültigkeit, Three-Slot-Endgültigkeit und Minimmit, ein Protokoll, bei dem ein Block nach einer einzigen Abstimmungsrunde endgültig werden kann. Im September 2026 benannte das EF-Protokoll-Cluster den [„entkoppelten Konsens“ (decoupled consensus)](https://blog.ethereum.org/2026/09/07/protocol-priorities#fast-finality), der die Endgültigkeit von der Blockproduktion trennt, als seine Designrichtung für schnellere Endgültigkeit. Die Post-Quanten-Sicherheit hat seitdem Priorität erhalten: Im Dezember 2026 haben die Core-Entwickler [den entkoppelten Konsens für die nahe Zukunft ausgeschlossen](https://forkcast.org/calls/acdc/193/) und [eine vorläufige Post-Quanten-Änderung der Art und Weise, wie Validatoren abstimmen, gewählt](https://forkcast.org/calls/acdc/194/), als Hauptmerkmal des kommenden Izar-Upgrades. Endgültigkeit in Sekunden bleibt ein langfristiges Ziel auf der [Strawmap](https://strawmap.org/), und es ist noch kein Upgrade zur Beschleunigung der Endgültigkeit geplant.

Als Vorsichtsmaßnahme gegen gefälschte Validator-Signaturen sollen automatische Strafen (Slashing) für Validatoren, die widersprüchliche Stimmen signieren, im Mainnet vom 7. Januar 2027 an pausieren, bis das [Izar-Upgrade](/roadmap/security/quantum-resistance/#timeline) Validatoren auf quantensichere Signaturen umstellt ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)). Die Menge an gestakten ETH, die benötigt wird, um widersprüchliche Blöcke endgültig zu machen, ändert sich nicht. Validatoren können weiterhin Stake verlieren, wenn sie zwei verschiedene Blöcke für denselben Slot vorschlagen, und die Community kann einen Angreifer weiterhin durch ein koordiniertes Upgrade bestrafen, wenn sie dem zustimmt. [Validatoren müssen ihre Clients vor dem 7. Januar 2027 aktualisieren](/staking/#validator-notice).

<ButtonLink variant="outline" href="/roadmap/single-slot-finality/">Mehr zur Forschung an schnellerer Endgültigkeit</ButtonLink>

## Resiliente Validatoren {#resilient-validators}

Ein Validator ist normalerweise eine einzige Maschine, die einen Signierschlüssel besitzt. Die **Verteilte Validator-Technologie (DVT)** ersetzt diese einzelne Maschine durch ein Komitee von Maschinen, die sich den Schlüssel teilen und gemeinsam signieren, sodass der Ausfall eines Computers oder der Diebstahl eines Schlüssels den Validator nicht lahmlegt. DVT ist produktiv im Einsatz und wird von Staking-Betreibern in großem Maßstab genutzt. Im Januar 2026 schlug Vitalik Buterin eine vereinfachte Variante auf Protokollebene namens DVT-lite vor; es handelt sich um einen frühen Vorschlag ohne geplanten Fork.

Das Netzwerk schützt sich auch durch [Client-Diversität](/developers/docs/nodes-and-clients/client-diversity/): Ethereum läuft auf mehreren unabhängig entwickelten Software-Implementierungen, sodass ein Fehler in einem Client den Rest des Netzwerks intakt lässt.

Zwei frühere Forschungsideen, View-Merge und die [Geheime Anführerwahl](/roadmap/secret-leader-election/), sind keine aktiven Roadmap-Punkte mehr.

<ButtonLink variant="outline" href="/staking/dvt/">Mehr zur Verteilten Validator-Technologie</ButtonLink>

## Quantenresistenz {#quantum-resistance}

Ethereum verwendet [Kryptographie](/glossary/#cryptography), um das Netzwerk sicher zu halten und Benutzergelder zu schützen. Letztendlich werden einige dieser kryptographischen Methoden **anfällig für Quantencomputer** sein, die bestimmte mathematische Probleme exponentiell schneller lösen können als klassische Maschinen.

**Kein Quantencomputer kann heute die Kryptographie von Ethereum knacken.** Die dafür erforderliche Hardware existiert noch nicht in großem Maßstab. Aber neuere Forschungen deuten darauf hin, dass sich die Lücke schneller schließt als bisher erwartet. Im März 2026 veröffentlichte Google Quantum AI ein Papier, in dem geschätzt wird, dass das Knacken der 256-Bit-Kryptographie über elliptische Kurven (die Art, die Ethereum für Konto-Signaturen verwendet) etwa 1.200 logische Qubits erfordern könnte, etwa 20-mal weniger als frühere Schätzungen.

Kryptographische Übergänge erfordern Jahre, um sicher geplant und ausgeführt zu werden, daher findet die Vorbereitung jetzt statt, lange bevor die Hardware existiert. Vier Bereiche wurden identifiziert, die Post-Quanten-Upgrades erfordern: Validator-Konsens-Signaturen (BLS), die Commitment-Schemata, die für die Datenverfügbarkeit verwendet werden (KZG), Konto-Signaturen (ECDSA) und die Zero-Knowledge-Beweissysteme, die von [Rollups](/glossary/#rollups) verwendet werden.

Die Ethereum Foundation hat im Januar 2026 ein dediziertes **Post-Quanten-Sicherheitsteam** gegründet, und dessen Arbeit wird öffentlich unter [pq.ethereum.org](https://pq.ethereum.org) verfolgt. Die aktive Arbeit umfasst Hash-basierte Validator-Signaturen (leanXMSS) gepaart mit einer minimalen zkVM (leanVM), die die größeren quantensicheren Signaturen effizient aggregiert, sowie, Stand Dezember 2026, mehrere Post-Quanten-Testnetze.

[Frame Transactions (EIP-8141)](https://eips.ethereum.org/EIPS/eip-8141) sind [für das geplante Bogotá-Upgrade vorgesehen](/roadmap/hegota/#frame-transactions). Sie würden es Konten ermöglichen, durch native [Kontoabstraktion](/roadmap/account-abstraction/) zu wählen, wie Transaktionen verifiziert werden, was Wallets einen Weg eröffnet, quantensichere Signaturen zu übernehmen. Dies ist ein Schritt, keine netzwerkweite Migration.

Validatoren sollen den Anfang machen. Mit Heze und einem Begleiter auf der Ausführungsschicht können sie neue Schlüssel registrieren. In Izar würden sie zu quantenresistenten Signaturen wechseln. Keines der Upgrades hat ein bestätigtes Datum. Optionale Änderungen für Konten folgen in Bogotá, das die Core-Entwickler für Ende des ersten Quartals oder Anfang des zweiten Quartals 2027 anstreben. Auch dies ist kein bestätigtes Datum. [Sehen Sie sich den vollständigen Post-Quanten-Zeitplan an](/roadmap/security/quantum-resistance/#timeline).

Ethlabs hat als [Ziel die erste Jahreshälfte 2027](https://pq.ethereum.org/plan/) für den breiteren Übergang festgelegt. Es ist keine Frist für Wallet-Nutzer, und Wallets, Apps und [Layer 2](/layer-2/)-Netzwerke werden die neuen Methoden in ihrem eigenen Tempo übernehmen.

<ExpandableCard title="Können Quantencomputer heute meine ETH stehlen?" eventCategory="/roadmap/security" eventName="clicked can quantum computers steal my ETH today?">

Nein. Kein heutiger Quantencomputer kann die Kryptographie von Ethereum knacken. Niemand weiß, wann eine fähige Maschine existieren wird, daher bereitet sich Ethereum weit im Voraus vor. Vorerst müssen die meisten ETH-Inhaber wegen des Quantencomputings nichts tun. Neue Wege zur Sicherung von Konten sind geplant, aber die Unterstützung wird je nach Wallet variieren. Verfolgen Sie daher die offiziellen Ankündigungen Ihrer Wallet. Wenn Sie eine beträchtliche Menge an ETH halten oder Schlüssel für andere aufbewahren, [lesen Sie die neuesten Post-Quanten-Richtlinien, um zu erfahren, was jetzt zu tun ist](https://pq.ethereum.org/for-you/).

</ExpandableCard>

<ButtonLink variant="outline" href="/roadmap/security/quantum-resistance/">Mehr zur Quantenresistenz</ButtonLink>

## KI-Resilienz {#ai-resilience}

KI-Modelle finden mittlerweile Fehler in Produktionssoftware schneller, als Menschen sie überprüfen können, und sie beginnen, jahrzehntealte Algorithmen zu verbessern. Das setzt sowohl die Software von Ethereum als auch die Mathematik hinter seiner Kryptographie unter Druck. Im Gegensatz zu einem Quantenangriff würde ein besserer Algorithmus keine neuen Arten von Hardware benötigen.

**Keine öffentlich bekannte KI-Technik kann heute die Signaturen von Ethereum knacken.** Aber die Ethereum Foundation behandelt KI nun als die dringendere der beiden Bedrohungen und machte im Dezember 2026 Post-Quanten- und KI-Sicherheit zur obersten Priorität für ihre gesamte Belegschaft. Die Antwort ist Härtung: ein Wechsel zu konservativer, Hash-basierter Kryptographie, formale Verifikation von Kernkomponenten und viele unabhängige Client-Teams, sodass ein Fehler in einem das Netzwerk nicht lahmlegt.

<ButtonLink variant="outline" href="/roadmap/security/ai-resilience/">Mehr zur KI-Resilienz</ButtonLink>

## Einfacheres und effizienteres Protokoll {#simpler-and-more-efficient-protocol}

Komplexität schafft Möglichkeiten für Fehler und Schwachstellen. Ein Teil der Roadmap konzentriert sich darauf, **Ethereum zu vereinfachen und technische Schulden abzubauen**, damit das Protokoll leichter zu warten, zu prüfen und nachzuvollziehen ist. Ein einfacheres Protokoll bietet Angreifern zudem weniger Angriffsfläche.

Bisher ausgeliefert:

- **[Pectra (Mai 2025)](/roadmap/pectra/)**: Führte EIP-7702 ein, das es externen Konten ermöglicht, an Smart Contract-Code zu delegieren – ein Sprungbrett in Richtung vollständiger Kontoabstraktion.
- **[Fusaka (Dezember 2025)](/roadmap/fusaka/)**: Implementierte PeerDAS (EIP-7594), das die Arbeitslast der Datenverfügbarkeit über das Netzwerk verteilt. Zudem wurden die Blob-Parameter erhöht, was den Transaktionsdurchsatz für Rollups erweitert.
- **[Dencun (März 2024)](/roadmap/dencun/)**: Führte Blob-Transaktionen (EIP-4844) für günstigere Rollup-Daten ein und schränkte `SELFDESTRUCT` (EIP-6780) ein, um eine langjährige Komplexitätsquelle zu beseitigen.
- **[Shapella (April 2023)](/staking/withdrawals/)**: Ermöglichte es Validatoren, gestakte ETH abzuheben (EIP-4895), wodurch eine frühe Einschränkung des [Proof-of-Stake](/glossary/#pos)-Stakings aufgehoben wurde.
- **London (August 2021)**: Überarbeitete die Gas-Preisgestaltung mit EIP-1559 und führte eine Grundgebühr sowie einen Mechanismus zum Verbrennen ein, um die Transaktionskosten vorhersehbarer zu machen.

In Arbeit:

- **[Glamsterdam](/roadmap/glamsterdam/) (live auf Sepolia und Hoodi)**: Das Upgrade umfasst ePBS (EIP-7732), Zugriffslisten auf Blockebene (EIP-7928) und Änderungen an der Gas-Preisgestaltung. Die Mainnet-Aktivierung ist für den 26. Januar 2027 geplant.
- **[Heze, Izar und Bogotá](/roadmap/hegota/#stages) (in Planung)**: Heze und ein Begleiter auf der Ausführungsschicht bringen die Post-Quanten-Schlüsselregistrierung (EIP-8483). Izar stellt Validatoren auf Post-Quanten-Signaturen um. Frame-Transaktionen (EIP-8141) folgen in Bogotá. Diese Arbeit war ursprünglich als ein einziges Upgrade namens Hegotá geplant. FOCIL (EIP-7805) wurde im Dezember 2026 für Hegotá abgelehnt.
- **Fortlaufend**: Die Bemühungen zur Vereinfachung der [EVM](/developers/docs/evm/), zur Harmonisierung von Client-Implementierungen und zum Auslaufen veralteter Funktionen werden von den Client-Teams fortgesetzt. Die Arbeit an der [Zustandslosigkeit](/roadmap/statelessness/) (die es Teilnehmern ermöglicht, die Chain zu verifizieren, ohne all ihre Daten zu speichern) wird um quantensichere binäre Hash-Bäume herum neu gestaltet, welche das frühere [Verkle-Baum](/roadmap/verkle-trees/)-Design ersetzen würden. Der endgültige Ansatz muss noch bestätigt werden.

## Aktueller Fortschritt {#current-progress}

Stand Dezember 2026:

- **Block-Erstellung und Zensurresistenz**: ePBS und Zugriffslisten auf Blockebene sind als Teil von Glamsterdam auf den Sepolia- und Hoodi-Testnetzen live. FOCIL wurde im Dezember 2026 für Hegotá abgelehnt.
- **Endgültigkeit**: Schnellere Endgültigkeit kommt nun nach der Post-Quanten-Arbeit. Die Core-Entwickler haben den entkoppelten Konsens im Dezember 2026 für die nahe Zukunft ausgeschlossen, und es ist noch kein Upgrade zur Beschleunigung der Endgültigkeit geplant.
- **Quantenresistenz**: Die Arbeit an Post-Quanten-Validator-Signaturen und Konsensbeweisen wird fortgesetzt. Sehen Sie, [wann die Post-Quanten-Änderungen voraussichtlich eintreffen werden](/roadmap/security/quantum-resistance/#timeline).
- **Vereinfachung**: Pectra und Fusaka wurden ausgeliefert; Glamsterdam und Heze bringen die nächste Runde von Bereinigungen.

Kein Teil dieser Arbeit ist abgeschlossen, und alle Zeitpläne sind Schätzungen, die sich verschieben können.

## Weiterführende Literatur {#further-reading}

- [Wie Quantencomputing und KI die digitale Sicherheit verändern könnten](/pqai/)
- [Forkcast: Tracker für Ethereum-Netzwerk-Upgrades](https://forkcast.org)
- [Strawmap: ein Entwurf der Ethereum Layer 1 (L1)-Roadmap](https://strawmap.org) - _EF Architecture_
- [Post-Quantum Ethereum](https://pq.ethereum.org) - _Ethereum Foundation_
- [Lean Ethereum Roadmap-Tracker](https://leanroadmap.org) - _ReamLabs_
- [Proof-of-Stake und Endgültigkeit](/developers/docs/consensus-mechanisms/pos/#finality)
- [Die EVM](/developers/docs/evm/)
