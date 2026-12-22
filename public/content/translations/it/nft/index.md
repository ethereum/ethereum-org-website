---
title: Token non fungibili (NFT)
metaTitle: "Cos'è un NFT? Significato, esempi e come funzionano gli NFT"
description: "Scopri come funzionano i token non fungibili su Ethereum, cosa significa possedere un NFT e come verificare il token, i suoi metadati e i diritti che ne derivano."
lang: it
template: use-cases
sidebarDepth: 2
image: /images/infrastructure_transparent.png
alt: Un logo di Eth visualizzato tramite ologramma.
summaryPoints:
  - "Un NFT è un token distinto che può rappresentare un oggetto come un biglietto o un collezionabile."
  - "Puoi verificare chi detiene un token su Ethereum."
  - "I diritti che derivano dal token dipendono dai termini del progetto."
---

## Cos'è un NFT? {#what-are-nfts}

Un NFT (token non fungibile) è un token digitale che puoi distinguere da altri token. Pensa a due biglietti per lo stesso concerto. Uno ti assegna il posto A1 e l'altro il posto B4. Anche se costano lo stesso, scambiarli cambia il posto in cui ti siedi.

In confronto, un [ETH](/glossary/#ether) è intercambiabile con un altro ETH. Questa proprietà è chiamata **fungibilità**.

<VideoWatch slug="learn-nfts-and-defi" />

## Cosa possiedi quando compri un NFT? {#internet-of-assets}

Su Ethereum, puoi verificare quale indirizzo detiene un token. Per un biglietto, l'organizzatore decide quali token garantiscono l'ingresso. Per un'opera d'arte, possedere il token non ti conferisce automaticamente il copyright o il permesso di vendere stampe. Controlla la licenza prima di utilizzare l'opera.

### Cosa puoi verificare? {#nft-comparison}

| Domanda | Dove controllare |
| --- | --- |
| Quale token ERC-721 è questo? | Controlla la rete, l'indirizzo del contratto e l'ID del token. Contratti diversi possono usare lo stesso ID. |
| Chi lo ha emesso? | Confronta l'indirizzo del contratto con quello pubblicato dal creatore o dall'organizzatore. Chiunque può copiare il nome di una collezione. |
| Dov'è l'opera d'arte? | I metadati del token potrebbero includere l'immagine o puntare a un file archiviato altrove. Un file può diventare non disponibile anche se il token rimane su Ethereum. |
| Posso trasferirlo? | Controlla le regole del contratto e le eventuali restrizioni che l'emittente pone sull'utilizzo dell'oggetto. |

## A cosa servono gli NFT? {#nft-use-cases}

Gli NFT sono usati per molte cose, tra cui:

- dimostrare di aver partecipato a un evento
- certificare di aver completato un corso
- oggetti di proprietà per i giochi
- arte digitale
- tokenizzazione di [asset del mondo reale](/real-world-assets/)
- dimostrare la propria identità online
- limitare l'accesso ai contenuti
- biglietteria
- nomi di dominio internet decentralizzati
- collaterale nella [finanza decentralizzata (DeFi)](/glossary/#defi)

Forse sei un artista che vuole condividere il proprio lavoro usando gli NFT, senza perdere il controllo e sacrificare i propri profitti agli intermediari. Puoi creare un nuovo contratto e specificare il numero di NFT, le loro proprietà e un link a una specifica opera d'arte. Come artista, **puoi programmare nello smart contract le royalty** che dovresti ricevere (ad es., il trasferimento del 5% del prezzo di vendita al proprietario del contratto ogni volta che un NFT viene trasferito). Puoi anche sempre dimostrare di aver creato gli NFT perché possiedi il [portafoglio](/glossary/#wallet) che ha distribuito il contratto. I tuoi acquirenti possono facilmente dimostrare di possedere un **NFT autentico** della tua collezione perché l'[indirizzo](/glossary/#address) del loro portafoglio è associato a un token nel tuo smart contract. Possono usarlo in tutto l'ecosistema di Ethereum, sicuri della sua autenticità.

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
  <div>Esplora, acquista o crea la tua arte/oggetti da collezione NFT...</div>
  <ButtonLink href="/apps/categories/collectibles">
    Esplora l'arte NFT
  </ButtonLink>
</AlertContent>
</Alert>

O considera un biglietto per un evento sportivo. Proprio come un **organizzatore di un evento può scegliere quanti biglietti vendere**, il creatore di un NFT può decidere quante repliche esistono. A volte si tratta di repliche esatte, come 5000 biglietti di ingresso generale. A volte ne vengono coniati diversi molto simili, ma ognuno leggermente diverso, come un biglietto con un posto assegnato. Questi possono essere comprati e venduti peer-to-peer senza pagare i gestori dei biglietti e l'acquirente ha sempre la garanzia dell'autenticità del biglietto controllando l'indirizzo del contratto.

Su ethereum.org, **gli NFT sono usati per dimostrare che le persone hanno contribuito in modo significativo** al nostro repository GitHub (programmato il sito web, scritto o modificato un articolo...), tradotto i nostri contenuti o partecipato alle nostre chiamate della community, e abbiamo persino il nostro nome di dominio NFT. Se contribuisci a ethereum.org, puoi riscattare un NFT [POAP](/glossary/#poap). Alcuni meetup cripto hanno usato i POAP come biglietti. [Maggiori informazioni su come contribuire](/contributing/#poap). Puoi anche esplorare la nostra pagina degli [oggetti da collezione di ethereum.org](/collectibles/) per vedere gli NFT dei traguardi della community.

![POAP di ethereum.org](./poap.png)

Questo sito web ha anche un nome di dominio alternativo alimentato dagli NFT, **ethereum.eth**. Il nostro indirizzo `.org` è gestito centralmente da un provider di sistema dei nomi di dominio (DNS), mentre ethereum`.eth` è registrato su Ethereum tramite l'Ethereum Name Service (ENS). Ed è di nostra proprietà e gestito da noi. [Controlla il nostro record ENS](https://app.ens.domains/name/ethereum.eth)

[Maggiori informazioni su ENS](https://app.ens.domains)

<Divider />

## Come funzionano gli NFT? {#how-nfts-work}

Gli NFT, come qualsiasi oggetto digitale sulla blockchain di Ethereum, sono creati attraverso uno speciale programma informatico basato su Ethereum chiamato "smart contract". Questi contratti seguono determinate regole, come gli standard [ERC-721](/glossary/#erc-721) o [ERC-1155](/glossary/#erc-1155), che determinano cosa può fare il contratto.

Lo smart contract dell'NFT può fare alcune cose chiave:

- **Creare NFT:** può creare nuovi NFT.
- **Assegnare la proprietà:** tiene traccia di chi possiede quali NFT collegandoli a specifici indirizzi Ethereum.
- **Dare a ogni NFT un ID:** ogni NFT ha un numero che lo rende unico. Inoltre, di solito ci sono alcune informazioni (metadati) allegate ad esso, che descrivono cosa rappresenta l'NFT.

Quando qualcuno "crea" o "conia" un NFT, sta fondamentalmente dicendo allo smart contract di dargli la proprietà di un particolare NFT. Queste informazioni sono memorizzate in modo sicuro e pubblico nella blockchain.

Inoltre, il creatore del contratto può aggiungere regole extra. Potrebbe limitare quanti di un certo NFT possono essere creati o decidere di dover ricevere una piccola commissione di royalty ogni volta che l'NFT passa di mano.

### Sicurezza degli NFT {#nft-security}

La sicurezza di Ethereum deriva dalla [Proof-of-Stake (PoS)](/glossary/#pos). Il sistema è progettato per disincentivare economicamente le azioni dannose, rendendo Ethereum a prova di manomissione. Questo è ciò che rende possibili gli NFT. Una volta che il [blocco](/glossary/#block) contenente la tua transazione NFT diventa [finalizzato](/glossary/#finality), costerebbe a un utente malintenzionato milioni di ETH per modificarlo. Chiunque esegua il software di Ethereum sarebbe immediatamente in grado di rilevare una manomissione disonesta di un NFT, e il cattivo attore verrebbe penalizzato economicamente ed espulso.

I problemi di sicurezza relativi agli NFT sono più spesso legati a truffe di phishing, vulnerabilità degli smart contract o errori dell'utente (come l'esposizione involontaria delle chiavi private), rendendo una buona sicurezza del portafoglio fondamentale per i proprietari di NFT.

<ButtonLink href="/security/ethereum/">
  Maggiori informazioni sulla sicurezza
</ButtonLink>

## Letture di approfondimento {#further-reading}

- [Una guida agli NFT per principianti](https://linda.mirror.xyz/df649d61efb92c910464a4e74ae213c4cab150b9cbcc4b7fb6090fc77881a95d) – _Linda Xie, gennaio 2020_
- [Tracker di NFT di Etherscan](https://etherscan.io/nft-top-contracts)
- [Tracker di NFT di Blockscout](https://eth.blockscout.com/tokens?type=ERC-721,ERC-1155,ERC-404)
- [Standard dei token ERC-721](/developers/docs/standards/tokens/erc-721/)
- [Standard dei token ERC-1155](/developers/docs/standards/tokens/erc-1155/)
- [Wiki degli standard degli NFT](https://nft-standards.gitbook.io/nft-standards-wiki)
## Altre risorse {#other-resources}

- [NFTScan](https://nftscan.com/)

<Divider />

<QuizWidget quizKey="nfts" />
