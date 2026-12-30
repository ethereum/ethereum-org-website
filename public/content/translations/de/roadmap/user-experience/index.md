---
title: Verbesserung der Benutzererfahrung
description: "Für die meisten Menschen ist die Nutzung von Ethereum noch zu komplex. Um eine Massenadoption zu fördern, muss Ethereum seine Einstiegshürden drastisch senken – Nutzer müssen die Vorteile eines dezentralen, erlaubnisfreien und zensurresistenten Zugangs zu Ethereum erhalten, aber es muss so reibungslos sein wie die Nutzung einer traditionellen Web2-App."
lang: de
image: /images/roadmap/roadmap-ux.png
alt: Ethereum-Roadmap
template: roadmap
---

**Die Nutzung von Ethereum muss vereinfacht werden**; von der Verwaltung von [Schlüsseln](/glossary/#key) und [Wallets](/glossary/#wallet) bis hin zur Initiierung von Transaktionen. Um die Massenadoption zu erleichtern, muss Ethereum die Benutzerfreundlichkeit drastisch erhöhen, sodass Nutzer einen erlaubnisfreien und zensurresistenten Zugang zu Ethereum mit der reibungslosen Erfahrung der Nutzung von [Web2](/glossary/#web2)-Apps erleben können.

## Jenseits von Seed-Phrasen {#no-more-seed-phrases}

Ethereum-Konten werden durch ein Schlüsselpaar geschützt, das zur Identifizierung von Konten (öffentlicher Schlüssel) und zum Signieren von Nachrichten (privater Schlüssel) verwendet wird. Ein privater Schlüssel ist wie ein Master-Passwort; er ermöglicht den vollständigen Zugriff auf ein Ethereum-Konto. Dies ist eine andere Arbeitsweise für Menschen, die eher mit Banken und Web2-Apps vertraut sind, welche Konten im Namen eines Nutzers verwalten. Damit Ethereum eine Massenadoption erreicht, ohne sich auf zentralisierte Dritte zu verlassen, muss es einen unkomplizierten, reibungslosen Weg für einen Nutzer geben, die Verwahrung seiner Vermögenswerte zu übernehmen und die Kontrolle über seine Daten zu behalten, ohne die Kryptographie mit öffentlichen und privaten Schlüsseln sowie die Schlüsselverwaltung verstehen zu müssen.

Die Lösung dafür ist die Verwendung von [Smart-Contract](/glossary/#smart-contract)-Wallets, um mit Ethereum zu interagieren. Smart-Contract-Wallets schaffen Möglichkeiten, Konten zu schützen, falls die Schlüssel verloren gehen oder gestohlen werden, bieten Chancen für eine bessere Betrugserkennung und -abwehr und ermöglichen es Wallets, neue Funktionen zu erhalten. Obwohl Smart-Contract-Wallets heute bereits existieren, sind sie umständlich zu entwickeln, da das Ethereum-Protokoll sie besser unterstützen muss. Diese zusätzliche Unterstützung ist als Kontoabstraktion bekannt.

<ButtonLink variant="outline-color" href="/roadmap/account-abstraction/">Mehr zur Kontoabstraktion</ButtonLink>

Die Änderung der Art und Weise, wie eine Wallet Transaktionen signiert, wirft auch eine Designfrage auf. Wie kann jemand überprüfen, welche Schlüssel nach einem Upgrade noch sein Konto kontrollieren? Das ist wichtig, wenn Wallets Unterstützung für [quantenresistente Signaturen](/roadmap/security/quantum-resistance/#protecting-accounts) hinzufügen.

## Knoten für alle {#nodes-for-everyone}

Nutzer, die [Knoten](/glossary/#node) betreiben, müssen keinen Dritten vertrauen, um Daten zu erhalten, und sie können schnell, privat und erlaubnisfrei mit der Ethereum-[Blockchain](/glossary/#blockchain) interagieren. Derzeit erfordert der Betrieb eines Knotens jedoch technisches Wissen und erheblichen Speicherplatz, was bedeutet, dass viele Menschen stattdessen Vermittlern vertrauen müssen.

Es gibt mehrere Upgrades, die den Betrieb von Knoten viel einfacher und weitaus weniger ressourcenintensiv machen werden. Es wird erwartet, dass der Zustand von Ethereum auf eine neue Baumstruktur umgestellt wird, die derzeit als partitionierter Binärbaum in [EIP-8297](https://eips.ethereum.org/EIPS/eip-8297) vorgeschlagen wird und viel kleinere Beweise erzeugt. Außerdem werden Ethereum-Knoten mit [Zustandslosigkeit](/roadmap/statelessness) oder [Datenablauf](/roadmap/statelessness/#data-expiry) keine Kopie der gesamten Ethereum-Zustandsdaten speichern müssen, was den Bedarf an Festplattenspeicher drastisch reduziert. [Light Nodes](/developers/docs/nodes-and-clients/light-clients/) werden viele Vorteile des Betriebs eines Full Nodes bieten, können aber problemlos auf Mobiltelefonen oder in einfachen Browser-Apps ausgeführt werden.

<ButtonLink variant="outline" href="/roadmap/statelessness/">Mehr zur Zustandslosigkeit</ButtonLink>

Mit diesen Upgrades werden die Hürden für den Betrieb eines Knotens praktisch auf null reduziert. Nutzer werden von einem sicheren, erlaubnisfreien Zugang zu Ethereum profitieren, ohne spürbaren Speicherplatz oder CPU-Leistung auf ihrem Computer oder Mobiltelefon opfern zu müssen, und sie werden bei der Nutzung von Apps nicht auf Dritte für Daten oder Netzwerkzugang angewiesen sein.

## Aktueller Fortschritt {#current-progress}

Smart Contract Wallets sind bereits verfügbar, aber es sind weitere Upgrades erforderlich, um sie so dezentral und erlaubnisfrei wie möglich zu machen. EIP-4337 ist ein ausgereifter Vorschlag, der keine Änderungen am Protokoll von Ethereum erfordert. Der wichtigste Smart Contract, der für EIP-4337 benötigt wird, wurde **im März 2023 bereitgestellt**. [EIP-7702](/roadmap/pectra/7702/), das es bestehenden EOAs ermöglicht, Smart Contract-Code zu verwenden, ging am 7. Mai 2025 mit dem Pectra-Upgrade live. [Frame-Transaktionen](/roadmap/hegota/#frame-transactions) ([EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)), die ein Konto selbst entscheiden lassen, was als gültige Transaktion zählt, sind derzeit für das geplante Bogotá-Upgrade vorgesehen.

**Die vollständige Zustandslosigkeit befindet sich noch in der Forschungsphase** und ist wahrscheinlich noch einige Jahre von der Implementierung entfernt. Es gibt mehrere Meilensteine auf dem Weg zur vollständigen Zustandslosigkeit, einschließlich des Datenablaufs, die möglicherweise früher implementiert werden. Andere Roadmap-Punkte, wie ein neuer Zustandsbaum (derzeit als partitionierter Binärbaum in [EIP-8297](https://eips.ethereum.org/EIPS/eip-8297) vorgeschlagen) und die [Proposer-Builder-Trennung](/roadmap/pbs/), müssen zuerst abgeschlossen werden.

[Verkle-Bäume](/roadmap/verkle-trees/) wurden für diese Rolle untersucht, aber der Verkle-Baum-Vorschlag ([EIP-6800](https://eips.ethereum.org/EIPS/eip-6800)) stagniert derzeit. EIP-8297 ist noch ein Entwurf und wurde noch nicht für ein Netzwerk-Upgrade eingeplant.
