---
title: "IPFS für dezentrale Benutzeroberflächen"
description: "Dieses Tutorial zeigt, wie man IPFS verwendet, um die Benutzeroberfläche für eine Dapp zu speichern. Obwohl die Daten und die Geschäftslogik der Anwendung dezentral sind, könnten Benutzer ohne eine zensurresistente Benutzeroberfläche dennoch den Zugriff darauf verlieren."
author: Ori Pomerantz
tags:
  - ipfs
  - dapps
  - frontend
skill: beginner
breadcrumb: "IPFS für Dapp-UIs"
lang: de
published: 2024-06-29
---

Du hast eine unglaubliche neue dapp geschrieben. Du hast sogar eine [Benutzeroberfläche](/developers/tutorials/creating-a-wagmi-ui-for-your-contract/) dafür geschrieben. Aber jetzt befürchtest du, dass jemand versuchen wird, sie zu zensieren, indem er deine Benutzeroberfläche vom Netz nimmt, die nur auf einem Server in der Cloud liegt. In diesem Tutorial lernst du, wie du Zensur vermeiden kannst, indem du deine Benutzeroberfläche auf dem **[Interplanetary File System (IPFS)](https://docs.ipfs.tech/)** bereitstellst, sodass jeder Interessierte sie auf einem Server anpinnen kann, um zukünftigen Zugriff zu gewährleisten.

Du könntest einen Hosting-Dienst eines Drittanbieters nutzen, der die ganze Arbeit übernimmt. Dieses Tutorial richtet sich an Personen, die genug tun möchten, um zu verstehen, was sie tun, auch wenn es mehr Arbeit bedeutet.

## Lokal loslegen {#getting-started-locally}

Es gibt mehrere [IPFS-Drittanbieter](https://docs.ipfs.tech/how-to/work-with-pinning-services/#use-a-third-party-pinning-service), aber am besten fängst du damit an, IPFS zu Testzwecken lokal auszuführen.

1. Installiere die [IPFS-Benutzeroberfläche](https://docs.ipfs.tech/install/ipfs-desktop/#install-instructions).

2. Erstelle ein Verzeichnis mit deiner Website. Wenn du [Vite](https://vite.dev/) verwendest, baue die Website mit relativen Asset-Pfaden. Gateways stellen deine Website unter `/ipfs/<CID>/` bereit, sodass die standardmäßigen absoluten Pfade (`/assets/...`) nicht geladen werden würden. Führe diesen Befehl in deinem Vite-Projekt aus:

   ```sh
   pnpm vite build --base=./
   ```

   Die Ausgabe befindet sich im Verzeichnis `dist`. Alternativ kannst du `base: './'` in `vite.config.ts` festlegen.

3. Klicke in IPFS Desktop auf **Import > Folder** und wähle das Verzeichnis aus, das du im vorherigen Schritt erstellt hast.

4. Wähle den gerade hochgeladenen Ordner aus und klicke auf **Rename**. Gib ihm einen aussagekräftigeren Namen.

5. Wähle ihn erneut aus und klicke auf **Share link**. Kopiere die URL in die Zwischenablage. Der Link sollte ähnlich wie `https://ipfs.io/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ` aussehen. Öffentliche Gateways wie `ipfs.io` sind ratenlimitiert und blockieren möglicherweise einige Inhalte, verwende also dein lokales Gateway zum Testen.

6. Klicke auf **Status**. Erweitere den Tab **Advanced**, um die Gateway-Adresse zu sehen. Auf meinem System lautet die Adresse beispielsweise `http://127.0.0.1:8080`.

7. Kombiniere den Pfad aus dem Link-Schritt mit der Gateway-Adresse, um deine Adresse zu finden. Für das obige Beispiel lautet die URL beispielsweise `http://127.0.0.1:8080/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`. Öffne diese URL in einem Browser, um deine Website zu sehen.

## Hochladen {#uploading}

Jetzt kannst du also IPFS verwenden, um Dateien lokal bereitzustellen, was nicht sehr aufregend ist. Der nächste Schritt besteht darin, sie für die Welt verfügbar zu machen, wenn du offline bist.

Es gibt eine Reihe bekannter [Pinning-Dienste](https://docs.ipfs.tech/concepts/persistence/#pinning-services). Wähle einen davon aus. Welchen Dienst du auch nutzt, du musst ein Konto erstellen und ihm den **Content Identifier (CID)** in deinem IPFS Desktop zur Verfügung stellen.

Persönlich fand ich [4EVERLAND](https://docs.4everland.org/storage/4ever-pin/guides) am einfachsten zu bedienen. Hier ist die Anleitung dafür:

1. Gehe zum [Dashboard](https://dashboard.4everland.org/overview) und melde dich mit deiner Wallet an.

2. Klicke in der linken Seitenleiste auf **Storage > 4EVER Pin**.

3. Klicke auf **Upload > Selected CID**. Gib deinem Inhalt einen Namen und gib die CID aus IPFS Desktop an. Eine CID ist entweder eine Version-0-CID, die mit `Qm` beginnt (zum Beispiel `QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`), oder eine [Version-1-CID](https://docs.ipfs.tech/concepts/content-addressing/#version-1-v1), die normalerweise mit `bafy` beginnt (zum Beispiel `bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im`).

4. Der anfängliche Status ist **Queued**. Lade die Seite neu, bis er sich zu **Pinned** ändert.

5. Klicke auf deine CID, um den Link zu erhalten. Du kannst meine Anwendung [hier](https://bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im.ipfs.dweb.link/) sehen.

6. Kostenlose Konten haben begrenzten Speicherplatz und eine begrenzte Pinning-Dauer. Überprüfe die [Preise von 4EVERLAND](https://docs.4everland.org/get-started/billing-and-pricing) für die aktuellen Bedingungen.

## Nutzung über IPFS {#using-from-ipfs}

An diesem Punkt hast du einen Link zu einem zentralisierten Gateway, das deine IPFS-Inhalte bereitstellt. Kurz gesagt, deine Benutzeroberfläche ist vielleicht etwas sicherer, aber sie ist immer noch nicht zensurresistent. Für echte Zensurresistenz müssen Benutzer IPFS [direkt über einen Browser](https://docs.ipfs.tech/install/ipfs-companion/#prerequisites) nutzen.

Sobald du das installiert hast (und das Desktop-IPFS funktioniert), kannst du auf einem beliebigen Gateway (zum Beispiel `http://127.0.0.1:8080/ipfs/<CID>`) zu `/ipfs/<CID>` gehen und erhältst diesen Inhalt auf dezentrale Weise bereitgestellt.

## Nachteile {#drawbacks}

Du kannst IPFS-Dateien nicht zuverlässig löschen. Solange du also deine Benutzeroberfläche modifizierst, ist es wahrscheinlich am besten, sie entweder zentralisiert zu belassen oder das [Interplanetary Name System (IPNS)](https://docs.ipfs.tech/concepts/ipns/#mutability-in-ipfs) zu verwenden, ein System, das Veränderbarkeit auf IPFS aufbaut. Natürlich kann alles, was veränderbar ist, zensiert werden, im Fall von IPNS, indem Druck auf die Person mit dem entsprechenden privaten Schlüssel ausgeübt wird.

Zusätzlich haben einige Pakete Probleme mit IPFS. Wenn deine Website also sehr komplex ist, ist das möglicherweise keine gute Lösung. Und natürlich kann nichts, was auf Serverintegration angewiesen ist, dezentralisiert werden, nur indem die Client-Seite auf IPFS liegt.

## Auffindbarkeit über ENS {#discoverability}

Du kannst den [Content-Hash](https://docs.ens.domains/ensip/7) eines ENS-Namens (wie vitalik.eth) auf deine IPFS-CID setzen. Benutzer können deine Website dann über ein ENS-fähiges Gateway wie [eth.limo](https://eth.limo/) (zum Beispiel `https://vitalik.eth.limo`) oder direkt in Browsern erreichen, die ENS-Namen auflösen. Denke daran, dass die Aktualisierung des Content-Hashs eine Onchain-Transaktion ist, sodass jede neue Version deiner Benutzeroberfläche eine benötigt.

## Fazit {#conclusion}

Genauso wie Ethereum es dir ermöglicht, die Datenbank- und Geschäftslogik-Aspekte deiner Dapp zu dezentralisieren, ermöglicht dir IPFS die Dezentralisierung der Benutzeroberfläche. Dadurch kannst du einen weiteren Angriffsvektor gegen deine Dapp ausschalten.

[Hier findest du weitere meiner Arbeiten](https://cryptodocguy.pro/).
