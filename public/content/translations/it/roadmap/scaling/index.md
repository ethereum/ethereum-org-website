---
title: Scalare Ethereum
description: "I rollup raggruppano le transazioni offchain, riducendo i costi per l'utente. I blob, aggiunti con il Proto-Danksharding ed espansi con PeerDAS, rendono i dati che i rollup pubblicano su Ethereum molto più economici."
lang: it
image: /images/roadmap/roadmap-transactions.png
alt: "Roadmap di Ethereum"
template: roadmap
---

Ethereum viene scalato utilizzando i [layer 2](/layer-2/learn/#how-does-layer-2-work) (noti anche come rollup), che raggruppano le transazioni e ne inviano l'output a Ethereum. I rollup rendono già le transazioni più economiche rispetto alla Mainnet di Ethereum, ed è possibile ottimizzarli ulteriormente per ridurre i costi per gli utenti finali. I rollup si basano anche su alcuni componenti centralizzati che gli sviluppatori possono rimuovere man mano che i rollup maturano.

## Rendere i dati più economici {#making-data-cheaper}

I rollup raccolgono un gran numero di transazioni, le eseguono e inviano i risultati a Ethereum. Ciò genera molti dati che devono essere apertamente disponibili in modo che chiunque possa eseguire le transazioni per conto proprio e verificare che l'operatore del rollup sia stato onesto. Se qualcuno trova una discrepanza, può sollevare una contestazione.

### Proto-Danksharding {#proto-danksharding}

I dati dei rollup sono stati storicamente archiviati su Ethereum in modo permanente, il che è costoso. Oltre il 90% del costo delle transazioni che gli utenti pagano sui rollup è dovuto a questa archiviazione dei dati. Per ridurre i costi delle transazioni, possiamo spostare i dati in una nuova archiviazione temporanea di 'blob'. I blob sono più economici perché non sono permanenti; vengono eliminati da Ethereum una volta che non sono più necessari. L'archiviazione a lungo termine dei dati dei rollup diventa responsabilità delle persone che ne hanno bisogno, come gli operatori dei rollup, gli exchange, i servizi di indicizzazione, ecc. L'aggiunta di transazioni blob a Ethereum fa parte di un aggiornamento noto come "Proto-Danksharding".

Con il Proto-Danksharding, è possibile aggiungere molti blob ai blocchi di Ethereum. Ciò consente un altro sostanziale aumento (>100x) della capacità transazionale di Ethereum e una riduzione dei costi delle transazioni.

### Danksharding {#danksharding}

La seconda fase di espansione dei dati dei blob è complicata perché richiede nuovi metodi per verificare che i dati dei rollup siano disponibili sulla rete e si basa sui [validatori](/glossary/#validator) che separano le loro responsabilità di costruzione del [blocco](/glossary/#block) e di proposta del blocco. Richiede anche un modo per dimostrare crittograficamente che i validatori abbiano verificato piccoli sottoinsiemi dei dati dei blob.

Questo secondo passaggio è noto come ["danksharding"](/roadmap/danksharding/). Una prima forma di [campionamento della disponibilità dei dati (DAS)](/developers/docs/data-availability), che consente alla rete di confermare che i dati siano disponibili campionando casualmente pochi kilobyte alla volta, è entrata in funzione come [PeerDAS](/roadmap/fusaka/peerdas/) a dicembre 2025. La [separazione proponente-costruttore integrata](/roadmap/pbs/) è programmata per Glamsterdam. Questa introduce nel protocollo una separazione che esiste già al di fuori di esso tramite MEV-Boost.

<ButtonLink variant="outline-color" href="/roadmap/danksharding/">Maggiori informazioni sul Danksharding</ButtonLink>

## Decentralizzare i rollup {#decentralizing-rollups}

I [rollup](/layer-2) stanno già scalando Ethereum. Un [ricco ecosistema di progetti di rollup](https://ethbeat.org/layer2s/tvs) sta consentendo agli utenti di effettuare transazioni in modo rapido ed economico, con una serie di garanzie di sicurezza. Tuttavia, i rollup sono stati avviati utilizzando sequencer centralizzati (computer che eseguono tutta l'elaborazione e l'aggregazione delle transazioni prima di inviarle a Ethereum). Ciò è vulnerabile alla censura, perché gli operatori dei sequencer possono essere sanzionati, corrotti o altrimenti compromessi. Allo stesso tempo, i [rollup variano](https://ethbeat.org/layer2s/summary) nel modo in cui convalidano i dati in entrata. Il modo migliore è che i "prover" inviino [prove di frode](/glossary/#fraud-proof) o prove di validità, ma non tutti i rollup ci sono ancora arrivati. Anche quei rollup che utilizzano prove di validità/frode si avvalgono di un piccolo gruppo di prover noti. Pertanto, il prossimo passo fondamentale per scalare Ethereum è distribuire la responsabilità dell'esecuzione di sequencer e prover a un numero maggiore di persone.

<ButtonLink variant="outline-color" href="/developers/docs/scaling/">Maggiori informazioni sui rollup</ButtonLink>

## Scalare la Mainnet di Ethereum con le zkEVM {#zkevm}

I rollup non sono l'unico percorso per scalare. Oggi ogni [validatore](/glossary/#validator) riesegue ogni transazione in ogni blocco, il che limita quanto la Mainnet di Ethereum possa elaborare senza aumentare i requisiti hardware. Con una zkEVM, un singolo prover esegue il blocco e genera una [prova a conoscenza zero](/zero-knowledge-proofs/) che attesta che l'esecuzione è stata corretta, e i validatori verificano invece tale prova. Verificare una prova è molto più economico che rieseguire, quindi la Mainnet può elaborare più transazioni senza costringere i validatori a utilizzare hardware costosi.

<ButtonLink variant="outline" href="/roadmap/zkevm/">Maggiori informazioni sulla zkEVM</ButtonLink>

## Progressi attuali {#current-progress}

Il Proto-Danksharding è stato implementato con successo come parte dell'aggiornamento della rete Cancun-Deneb ("Dencun") a marzo 2024. Dalla sua implementazione, i rollup hanno iniziato a utilizzare l'archiviazione dei blob, con conseguente riduzione dei costi delle transazioni per gli utenti e milioni di transazioni elaborate nei blob.

PeerDAS, una prima forma di campionamento della disponibilità dei dati (DAS), è entrato in funzione con l'aggiornamento Fusaka il 3 dicembre 2025. Due fork BPO (blob-parameter-only) hanno poi aumentato la capacità dei blob: BPO1 il 9 dicembre 2025 (target 10, max 15) e BPO2 il 7 gennaio 2026 (target 14, max 21). Il lavoro sul danksharding completo continua e la separazione proponente-costruttore (PBS) integrata è programmata per l'[aggiornamento Glamsterdam](/roadmap/glamsterdam/#epbs). La decentralizzazione dell'infrastruttura dei rollup è un processo graduale: ci sono molti rollup diversi che stanno costruendo sistemi leggermente differenti e si decentralizzeranno completamente a ritmi diversi.

[Maggiori informazioni sull'aggiornamento di rete Dencun e sul suo impatto](/roadmap/dencun/)

<QuizWidget quizKey="scaling" />
