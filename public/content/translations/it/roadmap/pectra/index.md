---
title: Pectra
metaTitle: Prague-Electra (Pectra)
description: "Pectra è stato attivato il 7 maggio 2025. Scopri cosa ha cambiato questo aggiornamento di Ethereum, inclusi gli smart account dell'EIP-7702 e un saldo massimo del validatore di 2048 ETH."
lang: it
template: upgrade
authors: ["Nixo", "Mario Havel"]
---

L'aggiornamento della rete Pectra ha seguito [Dencun](/roadmap/dencun/) e ha apportato modifiche sia al livello di esecuzione che al livello di consenso di Ethereum. Il nome abbreviato Pectra è una combinazione di Prague ed Electra, che sono i rispettivi nomi per le modifiche alle specifiche del livello di esecuzione e del livello di consenso. Insieme, queste modifiche portano una serie di miglioramenti agli utenti, agli sviluppatori e ai validatori di [Ethereum](/).

Questo aggiornamento è stato attivato con successo sulla Mainnet di Ethereum all'epoca `364032`, il **07-Maggio-2025 alle 10:05 (UTC)**.

<Alert variant="update">
<AlertContent>
<AlertDescription>
L'aggiornamento Pectra è solo un singolo passo negli obiettivi di sviluppo a lungo termine di Ethereum. Scopri di più sulla [roadmap del protocollo](/roadmap/) e sugli [aggiornamenti precedenti](/ethereum-forks/).
</AlertDescription>
</AlertContent>
</Alert>

## Miglioramenti in Pectra {#new-improvements}

Pectra porta il maggior numero di [EIP](https://eips.ethereum.org/) rispetto a qualsiasi aggiornamento precedente! Ci sono molte modifiche minori ma anche alcune nuove funzionalità significative. L'elenco completo delle modifiche e dei dettagli tecnici può essere trovato nei singoli EIP inclusi.

### Codice dell'account EOA {#7702}

L'[EIP-7702](https://eips.ethereum.org/EIPS/eip-7702) rappresenta un passo importante verso un'ampia [astrazione dell'account](/roadmap/account-abstraction/). Con questa funzionalità, gli utenti possono impostare il proprio indirizzo ([EOA](/glossary/#eoa)) per essere esteso con uno smart contract. L'EIP introduce un nuovo tipo di transazione con una funzione specifica: consentire ai proprietari degli indirizzi di firmare un'autorizzazione che imposta il loro indirizzo per imitare uno smart contract scelto. 

Con questo EIP, gli utenti possono optare per portafogli programmabili che consentono nuove funzionalità come il raggruppamento delle transazioni, le transazioni senza gas e l'accesso personalizzato agli asset per schemi di recupero alternativi. Questo approccio ibrido combina la semplicità degli EOA con la programmabilità degli account basati su contratto. 

Leggi un approfondimento sull'EIP-7702 [qui](/roadmap/pectra/7702/)

### Aumento del saldo effettivo massimo {#7251}

Prima di Pectra, il saldo effettivo massimo di un validatore era di 32 ETH. Questo era l'importo minimo necessario per partecipare al consenso, ma allo stesso tempo il massimo che poteva contare per lo stake di un singolo validatore. Il saldo totale di un validatore poteva crescere oltre i 32 ETH tramite le ricompense, ma qualsiasi importo superiore a 32 ETH non contava per il suo saldo effettivo e non generava ricompense aggiuntive.

L'[EIP-7251](https://eips.ethereum.org/EIPS/eip-7251) innalza il saldo effettivo massimo possibile a 2048 ETH per i validatori con credenziali di prelievo `0x02` (composte), il che significa che un tale validatore può ora mettere in staking tra 32 e 2048 ETH. I validatori con credenziali `0x01` mantengono il massimo di 32 ETH. Invece di multipli di 32, gli staker possono ora scegliere un importo arbitrario di ETH da mettere in staking e ricevere ricompense su ogni 1 ETH al di sopra del minimo. Ad esempio, se il saldo di un validatore cresce con le sue ricompense fino a 33 ETH, l'1 ETH extra è considerato anch'esso parte del saldo effettivo e riceve ricompense.

Ma il vantaggio di un sistema di ricompense migliore per i validatori è solo una parte di questo miglioramento. Gli [staker](/staking/) che gestiscono più validatori possono ora aggregarli in uno solo, il che consente operazioni più semplici e riduce il sovraccarico della rete. Poiché ogni validatore nella Beacon Chain invia una firma in ogni epoca, i requisiti di larghezza di banda crescono con più validatori e un gran numero di firme da propagare. L'aggregazione dei validatori alleggerirà il carico della rete e aprirà nuove opzioni di scalabilità mantenendo la stessa sicurezza economica.

Leggi un approfondimento su MaxEB [qui](/roadmap/pectra/maxeb/)

### Aumento della capacità transazionale dei blob {#7691}

I blob forniscono la [disponibilità dei dati](/developers/docs/data-availability/#data-availability-and-layer-2-rollups) per gli L2. Sono stati introdotti nel [precedente aggiornamento della rete](/roadmap/dencun/). 

Prima di Pectra, la rete puntava a una media di 3 blob per blocco con un massimo di 6. L'[EIP-7691](https://eips.ethereum.org/EIPS/eip-7691) ha innalzato l'obiettivo a 6 e il massimo a 9 per blocco, aumentando la capacità per i rollup di Ethereum. Ha colmato il divario fino a [PeerDAS](https://eips.ethereum.org/EIPS/eip-7594), che è stato rilasciato in [Fusaka](/roadmap/fusaka/) e consente un numero di blob ancora maggiore.

### Aumento del costo dei dati di chiamata {#7623}

Prima dell'introduzione dei [blob nell'aggiornamento Dencun](/roadmap/danksharding), gli L2 utilizzavano i [dati di chiamata](/developers/docs/data-availability/blockchain-data-storage-strategies/#calldata) per archiviare i propri dati su Ethereum. Sia i blob che i dati di chiamata influiscono sull'utilizzo della larghezza di banda di Ethereum. Sebbene la maggior parte dei blocchi utilizzi solo una quantità minima di dati di chiamata, i blocchi pesanti in termini di dati che contengono anche molti blob possono essere dannosi per la rete p2p di Ethereum. 

Per risolvere questo problema, l'[EIP-7623](https://eips.ethereum.org/EIPS/eip-7623) aumenta il prezzo dei dati di chiamata, ma solo per le transazioni pesanti in termini di dati. Questo limita la dimensione del blocco nel caso peggiore, fornisce un incentivo per gli L2 a utilizzare solo i blob e lascia inalterato oltre il 99% delle transazioni.

### Uscite attivabili dal livello di esecuzione {#7002}

Prima di Pectra, l'uscita di un validatore e il [prelievo degli ETH in staking](/staking/withdrawals/) era un'operazione del livello di consenso che richiedeva una chiave del validatore attiva, la stessa chiave BLS utilizzata dal validatore per eseguire compiti attivi come le attestazioni. Le credenziali di prelievo sono una chiave fredda separata che riceve lo stake in uscita ma non può attivare l'uscita. L'unico modo per gli staker di uscire era inviare un messaggio speciale alla rete della Beacon Chain firmato utilizzando la chiave del validatore attiva. Questo era limitante negli scenari in cui le credenziali di prelievo e la chiave del validatore sono detenute da entità diverse o quando la chiave del validatore viene persa.

L'[EIP-7002](https://eips.ethereum.org/EIPS/eip-7002) introduce un nuovo contratto che può essere utilizzato per attivare l'uscita utilizzando le credenziali di prelievo del livello di esecuzione. Gli staker possono far uscire il proprio validatore chiamando una funzione in questo contratto speciale senza la necessità della loro chiave di firma del validatore o di alcun accesso alla Beacon Chain. È importante sottolineare che l'abilitazione dei prelievi dei validatori onchain consente protocolli di staking con assunzioni di fiducia ridotte nei confronti degli operatori dei nodi.

### Depositi dei validatori onchain {#6110}

Prima di Pectra, i depositi dei validatori venivano elaborati da [eth1data poll](https://eth2book.info/capella/part2/deposits-withdrawals/deposit-processing/), che è una funzione sulla Beacon Chain che recupera i dati dal livello di esecuzione. Era una sorta di debito tecnico dei tempi precedenti a The Merge, quando la Beacon Chain era una rete separata e doveva preoccuparsi delle riorganizzazioni della Prova di lavoro. 

L'[EIP-6110](https://eips.ethereum.org/EIPS/eip-6110) è un nuovo modo di consegnare i depositi dall'esecuzione al livello di consenso, che consente un'elaborazione istantanea con minore complessità di implementazione. È un modo più sicuro di gestire i depositi nativo dell'Ethereum unito. Aiuta anche a rendere il protocollo a prova di futuro perché non richiede depositi storici per avviare il nodo, il che è necessario per la scadenza della cronologia.

### Precompilato per BLS12-381 {#2537}

I precompilati sono un set speciale di smart contract integrati direttamente nella Ethereum Virtual Machine ([EVM](/developers/docs/evm/)). A differenza dei contratti normali, i precompilati non vengono distribuiti dagli utenti ma fanno parte dell'implementazione stessa del client, scritti nel suo linguaggio nativo (ad es. Go, Java, ecc., non Solidity). I precompilati servono per funzioni ampiamente utilizzate e standardizzate come le operazioni crittografiche. Gli sviluppatori di smart contract possono chiamare i precompilati come un contratto normale ma con maggiore sicurezza ed efficienza.

L'[EIP-2537](https://eips.ethereum.org/EIPS/eip-2537) aggiunge nuovi precompilati per le operazioni su curva ellittica su [BLS12-381](https://hackmd.io/@benjaminion/bls12-381). Questa curva ellittica è diventata ampiamente utilizzata negli ecosistemi di criptovaluta grazie alle sue proprietà pratiche. Più specificamente, è stata adottata dal livello di consenso di Ethereum, dove viene utilizzata dai validatori.

Il nuovo precompilato aggiunge la capacità per ogni sviluppatore di eseguire in modo semplice, efficiente e sicuro operazioni crittografiche utilizzando questa curva, ad esempio, la verifica delle firme. Le applicazioni onchain che dipendono da questa curva possono diventare più efficienti in termini di gas e sicure affidandosi a un precompilato invece che a un contratto personalizzato. Questo si applica principalmente alle applicazioni che vogliono ragionare sui validatori all'interno dell'EVM, ad es. pool di staking, [restaking](/restaking/), client leggeri, ponti ma anche a conoscenza zero.

### Fornire gli hash dei blocchi storici dallo stato {#2935}

La EVM attualmente fornisce l'opcode `BLOCKHASH` che consente agli sviluppatori di contratti di recuperare l'hash di un blocco direttamente nel livello di esecuzione. Tuttavia, questo è limitato solo agli ultimi 256 blocchi e potrebbe diventare problematico per i client stateless in futuro.

L'[EIP-2935](https://eips.ethereum.org/EIPS/eip-2935) crea un nuovo contratto di sistema che può fornire gli hash degli ultimi 8192 blocchi come slot di archiviazione. Questo aiuta a rendere il protocollo a prova di futuro per l'esecuzione stateless. Tuttavia, a parte questo, i rollup possono trarne vantaggio fin da subito, poiché possono interrogare il contratto direttamente con una finestra storica più lunga.

### Spostare l'indice del comitato fuori dall'Attestazione {#7549}

Il consenso della Beacon Chain si basa sui validatori che esprimono i loro voti per l'ultimo blocco e l'epoca finalizzata. L'attestazione include 3 elementi, 2 dei quali sono voti e il terzo è il valore dell'indice del comitato.

L'[EIP-7549](https://eips.ethereum.org/EIPS/eip-7549) sposta questo indice al di fuori del messaggio di attestazione firmato, il che rende più facile verificare e aggregare i voti di consenso. Ciò consentirà una maggiore efficienza in ogni client di consenso e può portare significativi miglioramenti delle prestazioni ai circuiti a conoscenza zero per dimostrare il consenso di Ethereum.

### Aggiungere la pianificazione dei blob ai file di configurazione dell'EL {#7840}

L'[EIP-7840](https://eips.ethereum.org/EIPS/eip-7840) è una semplice modifica che aggiunge un nuovo campo alla configurazione del client del livello di esecuzione. Configura il numero di blocchi, abilitando l'impostazione dinamica per i conteggi di blob target e massimi per blocco, nonché l'adeguamento della commissione per i blob. Con una configurazione definita direttamente, i client possono evitare la complessità dello scambio di queste informazioni tramite l'API Engine.

<Alert variant="update">
<AlertContent>
<AlertDescription>
Per saperne di più su come Pectra ti influenza specificamente come utente, sviluppatore o validatore di Ethereum, consulta le <a href="https://epf.wiki/#/wiki/pectra-faq">FAQ su Pectra</a>.
</AlertDescription>
</AlertContent>
</Alert>

## Questo aggiornamento influisce su tutti i nodi e i validatori di Ethereum? {#client-impact}

Sì, l'aggiornamento Pectra richiede aggiornamenti sia ai [client di esecuzione che ai client di consenso](/developers/docs/nodes-and-clients/). Tutti i principali client di Ethereum rilasceranno versioni che supportano l'hard fork contrassegnate come ad alta priorità. Per mantenere la sincronizzazione con la rete Ethereum dopo l'aggiornamento, gli operatori dei nodi devono assicurarsi di eseguire una versione del client supportata. Tieni presente che le informazioni sulle versioni dei client sono sensibili al fattore tempo e gli utenti dovrebbero fare riferimento agli ultimi aggiornamenti per i dettagli più recenti.

## Come possono essere convertiti gli ETH dopo l'hard fork? {#scam-alert}

- **Nessuna azione richiesta per i tuoi ETH**: A seguito dell'aggiornamento Pectra di Ethereum, non è necessario convertire o aggiornare i tuoi ETH. I saldi del tuo account rimarranno gli stessi e gli ETH che detieni attualmente rimarranno accessibili nella loro forma esistente dopo l'hard fork.
- **Attenzione alle truffe!** <Emoji text="⚠️" /> **chiunque ti istruisca ad "aggiornare" i tuoi ETH sta cercando di truffarti.** Non c'è nulla che tu debba fare in relazione a questo aggiornamento. I tuoi asset rimarranno completamente inalterati. Ricorda, rimanere informati è la migliore difesa contro le truffe.

[Maggiori informazioni su come riconoscere ed evitare le truffe](/security/scams/)

## Preferisci imparare visivamente? {#visual-learner}

<VideoWatch slug="pectra-upgrade-overview" />

_Cosa c'è nell'aggiornamento Pectra? - Christine Kim_

<VideoWatch slug="pectra-what-stakers-need-to-know" />

_Aggiornamento Pectra di Ethereum: cosa devono sapere gli staker — Blockdaemon_

## Letture di approfondimento {#further-reading}

- [Roadmap di Ethereum](/roadmap/)
- [FAQ su Pectra](https://epf.wiki/#/wiki/pectra-faq)
- [Come Pectra migliora l'esperienza degli staker](https://www.kiln.fi/post/next-ethereum-upgrade-how-pectra-will-enhance-the-staking-experience)
- [Pagina informativa su EIP7702](https://eip7702.io/)
- [Devnet di Pectra](https://github.com/ethereum/pm/blob/master/Network-Upgrade-Archive/Pectra/pectra-pm.md)
