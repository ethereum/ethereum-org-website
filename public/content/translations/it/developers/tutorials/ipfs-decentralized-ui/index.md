---
title: IPFS per interfacce utente decentralizzate
description: Questo tutorial insegna al lettore come usare IPFS per archiviare l'interfaccia utente di una dapp. Sebbene i dati e la logica di business dell'applicazione siano decentralizzati, senza un'interfaccia utente resistente alla censura gli utenti potrebbero comunque perderne l'accesso.
author: Ori Pomerantz
tags:
  - ipfs
  - dapp
  - frontend
skill: beginner
breadcrumb: IPFS per le interfacce utente delle dapp
lang: it
published: 2024-06-29
---

Hai scritto una nuova incredibile dapp. Hai persino scritto un'[interfaccia utente](/developers/tutorials/creating-a-wagmi-ui-for-your-contract/) per essa. Ma ora temi che qualcuno tenti di censurarla abbattendo la tua interfaccia utente, che è solo un server nel cloud. In questo tutorial imparerai come evitare la censura mettendo la tua interfaccia utente su **[interplanetary file system (IPFS)](https://docs.ipfs.tech/)** in modo che chiunque sia interessato possa fissarla su un server per l'accesso futuro.

Potresti usare un servizio di hosting di terze parti per fare tutto il lavoro. Questo tutorial è per le persone che vogliono fare abbastanza per capire cosa stanno facendo, anche se richiede più lavoro.

## Iniziare localmente {#getting-started-locally}

Ci sono diversi [provider IPFS di terze parti](https://docs.ipfs.tech/how-to/work-with-pinning-services/#use-a-third-party-pinning-service), ma è meglio iniziare eseguendo IPFS localmente per i test.

1. Installa l'[interfaccia utente di IPFS](https://docs.ipfs.tech/install/ipfs-desktop/#install-instructions).

2. Crea una directory con il tuo sito web. Se stai usando [Vite](https://vite.dev/), compila il sito con percorsi relativi per gli asset. I gateway servono il tuo sito sotto `/ipfs/<CID>/`, quindi i percorsi assoluti predefiniti (`/assets/...`) non verrebbero caricati. Esegui questo comando nel tuo progetto Vite:

   ```sh
   pnpm vite build --base=./
   ```

   L'output si trova nella directory `dist`. In alternativa, imposta `base: './'` in `vite.config.ts`.

3. In IPFS Desktop, fai clic su **Import > Folder** e seleziona la directory che hai creato nel passaggio precedente.

4. Seleziona la cartella appena caricata e fai clic su **Rename**. Dalle un nome più significativo.

5. Selezionala di nuovo e fai clic su **Share link**. Copia l'URL negli appunti. Il link sarà simile a `https://ipfs.io/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`. I gateway pubblici come `ipfs.io` hanno limiti di frequenza e potrebbero bloccare alcuni contenuti, quindi usa il tuo gateway locale per i test.

6. Fai clic su **Status**. Espandi la scheda **Advanced** per vedere l'indirizzo del gateway. Ad esempio, sul mio sistema l'indirizzo è `http://127.0.0.1:8080`.

7. Combina il percorso del passaggio del link con l'indirizzo del gateway per trovare il tuo indirizzo. Ad esempio, per l'esempio precedente, l'URL è `http://127.0.0.1:8080/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`. Apri quell'URL in un browser per vedere il tuo sito.

## Caricamento {#uploading}

Quindi ora puoi usare IPFS per servire file localmente, il che non è molto entusiasmante. Il passo successivo è renderli disponibili al mondo quando sei offline.

Ci sono diversi [servizi di pinning](https://docs.ipfs.tech/concepts/persistence/#pinning-services) ben noti. Scegline uno. Qualunque servizio tu usi, devi creare un account e fornirgli il **content identifier (CID)** nel tuo IPFS desktop.

Personalmente, ho trovato [4EVERLAND](https://docs.4everland.org/storage/4ever-pin/guides) il più facile da usare. Ecco le istruzioni per usarlo:

1. Vai alla [dashboard](https://dashboard.4everland.org/overview) e accedi con il tuo portafoglio.

2. Nella barra laterale sinistra fai clic su **Storage > 4EVER Pin**.

3. Fai clic su **Upload > Selected CID**. Dai un nome al tuo contenuto e fornisci il CID da IPFS desktop. Un CID è un CID versione 0, che inizia con `Qm` (ad esempio, `QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`), o un [CID versione 1](https://docs.ipfs.tech/concepts/content-addressing/#version-1-v1), che di solito inizia con `bafy` (ad esempio, `bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im`).

4. Lo stato iniziale è **Queued**. Ricarica finché non cambia in **Pinned**.

5. Fai clic sul tuo CID per ottenere il link. Puoi vedere la mia applicazione [qui](https://bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im.ipfs.dweb.link/).

6. Gli account gratuiti hanno spazio di archiviazione e durata del pinning limitati. Controlla i [prezzi di 4EVERLAND](https://docs.4everland.org/get-started/billing-and-pricing) per i termini attuali.

## Usare da IPFS {#using-from-ipfs}

A questo punto hai un link a un gateway centralizzato che serve il tuo contenuto IPFS. In breve, la tua interfaccia utente potrebbe essere un po' più sicura ma non è ancora resistente alla censura. Per una vera resistenza alla censura, gli utenti devono usare IPFS [direttamente da un browser](https://docs.ipfs.tech/install/ipfs-companion/#prerequisites).

Una volta installato (e con IPFS desktop funzionante), puoi andare su `/ipfs/<CID>` su qualsiasi gateway (ad esempio, `http://127.0.0.1:8080/ipfs/<CID>`) e otterrai quel contenuto, servito in modo decentralizzato.

## Svantaggi {#drawbacks}

Non puoi eliminare in modo affidabile i file IPFS, quindi finché stai modificando la tua interfaccia utente, è probabilmente meglio lasciarla centralizzata, o usare l'[interplanetary name system (IPNS)](https://docs.ipfs.tech/concepts/ipns/#mutability-in-ipfs), un sistema che fornisce mutabilità sopra IPFS. Naturalmente, qualsiasi cosa sia mutabile può essere censurata, nel caso di IPNS facendo pressione sulla persona con la chiave privata a cui corrisponde.

Inoltre, alcuni pacchetti hanno problemi con IPFS, quindi se il tuo sito web è molto complicato potrebbe non essere una buona soluzione. E naturalmente, qualsiasi cosa si basi sull'integrazione del server non può essere decentralizzata solo avendo il lato client su IPFS.

## Rintracciabilità tramite ENS {#discoverability}

Puoi impostare l'[hash del contenuto](https://docs.ens.domains/ensip/7) di un nome ENS (come vitalik.eth) al tuo CID IPFS. Gli utenti possono quindi raggiungere il tuo sito attraverso un gateway compatibile con ENS come [eth.limo](https://eth.limo/) (ad esempio, `https://vitalik.eth.limo`), o direttamente nei browser che risolvono i nomi ENS. Ricorda che l'aggiornamento dell'hash del contenuto è una transazione onchain, quindi ogni nuova versione della tua interfaccia utente ne richiede una.

## Conclusione {#conclusion}

Proprio come Ethereum ti consente di decentralizzare il database e gli aspetti della logica di business della tua dapp, IPFS ti consente di decentralizzare l'interfaccia utente. Questo ti permette di chiudere un ulteriore vettore di attacco contro la tua dapp.

[Vedi qui per altri miei lavori](https://cryptodocguy.pro/).
