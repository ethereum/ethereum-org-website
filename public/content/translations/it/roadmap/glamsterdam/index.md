---
title: Glamsterdam
description: "Glamsterdam è il prossimo aggiornamento di Ethereum dopo Fusaka. Scopri come prevede di scalare il layer 1 con l'elaborazione parallela, l'ePBS e una tariffazione dello stato più equa."
lang: it
template: upgrade
---

<Alert variant="update">
<AlertContent>
<AlertDescription>
L'aggiornamento Glamsterdam è solo un singolo passo negli obiettivi di sviluppo a lungo termine di Ethereum. Scopri di più sulla [roadmap del protocollo](/roadmap/) e sui [precedenti aggiornamenti](/ethereum-forks/).
</AlertDescription>
</AlertContent>
</Alert>

L'imminente aggiornamento Glamsterdam di [Ethereum](/) è progettato per spianare la strada alla prossima generazione di scalabilità. Glamsterdam prende il nome dalla combinazione di "Amsterdam" (aggiornamento del livello di esecuzione, che prende il nome da una precedente sede di Devconnect) e "Gloas" (aggiornamento del livello di consenso, che prende il nome da una stella).

Glamsterdam è live sulla testnet Sepolia dal 6 ottobre 2026. L'[annuncio della Fondazione Ethereum](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule#glamsterdam-activation) conferma l'attivazione di Hoodi per il **15 dicembre 2026 alle 19:12:24 UTC** (epoca 143.616). Il limite di gas del blocco di Hoodi è programmato per salire a 200 milioni nella stessa epoca, eguagliando Sepolia. Gli sviluppatori principali hanno **fissato provvisoriamente l'attivazione sulla Mainnet per il 26 gennaio 2027**, se l'aggiornamento Hoodi procederà senza intoppi. Segui la [cronologia di Glamsterdam su Forkcast](https://forkcast.org/upgrade/glamsterdam) per i progressi.

A seguito dei progressi compiuti nell'aggiornamento [Fusaka](/roadmap/fusaka/), Glamsterdam si concentra sulla scalabilità del layer 1 (L1) riorganizzando il modo in cui la rete elabora le transazioni e gestisce il suo database in crescita, aggiornando fondamentalmente il modo in cui Ethereum crea e verifica i blocchi.

Mentre Fusaka si è concentrato su perfezionamenti fondamentali, Glamsterdam porta avanti gli obiettivi "Scale L1" e "Scale Blobs" sancendo la separazione dei compiti tra i diversi partecipanti alla rete e introducendo modi più efficienti per gestire i dati per preparare lo [stato](/glossary/#state) per la parallelizzazione ad alta capacità transazionale.

Questi miglioramenti assicurano che Ethereum rimanga veloce, conveniente e decentralizzato man mano che gestisce più attività, mantenendo al contempo i requisiti hardware gestibili per le persone che eseguono [nodi](/glossary/#node) a casa.

<VideoWatch slug="ethereum-evolution-glamsterdam" />

## Miglioramenti in Glamsterdam {#improvements-in-glamsterdam}

<Alert variant="info">
<AlertContent>
<AlertDescription>
Questa pagina copre alcune modifiche selezionate di Glamsterdam, incluso il programmato [aumento della dimensione massima del contratto (EIP-7954)](https://eips.ethereum.org/EIPS/eip-7954). Per l'insieme completo delle modifiche programmate e delle proposte di supporto, consulta la [meta EIP di Glamsterdam](https://eips.ethereum.org/EIPS/eip-7773) e il [tracker delle EIP di Forkcast](https://forkcast.org/upgrade/glamsterdam).
</AlertDescription>
</AlertContent>
</Alert>

L'aggiornamento Glamsterdam si concentra su tre obiettivi principali:

- Velocizzare l'elaborazione (parallelizzazione): riorganizzare il modo in cui la rete registra le dipendenze dei dati, in modo che possa elaborare in sicurezza molte transazioni contemporaneamente invece che in una lenta sequenza una per una.
- Espandere la capacità: suddividere il lavoro pesante di creazione e verifica dei blocchi, dando alla rete più tempo per propagare quantità maggiori di dati senza rallentare.
- Prevenire il gonfiamento del database (sostenibilità): adeguare le commissioni di rete per riflettere accuratamente il costo hardware a lungo termine dell'archiviazione di nuovi dati, sbloccando futuri aumenti del limite di gas e prevenendo al contempo il degrado delle prestazioni hardware.

In breve, Glamsterdam introdurrà cambiamenti strutturali per garantire che, man mano che la rete aumenta la capacità, rimanga sostenibile e le prestazioni restino elevate.

## Scalare il layer 1 (L1) e l'elaborazione parallela {#scale-l1}

Una scalabilità significativa del layer 1 (L1) richiede l'allontanamento dalle assunzioni di fiducia fuori dal protocollo e dai vincoli di esecuzione seriale. Glamsterdam affronta questo problema sancendo la separazione di determinati compiti di costruzione dei blocchi e introducendo nuove strutture di dati che consentono alla rete di prepararsi per l'elaborazione parallela.

### In primo piano: Separazione proponente-costruttore sancita (ePBS) {#epbs}

<EipTag upgrade="glamsterdam" id={7732} />

- Rimuove le assunzioni di fiducia fuori dal protocollo e la dipendenza da relay di terze parti
- Supporta la scalabilità del layer 1 (L1) consentendo payload molto più grandi attraverso finestre di propagazione estese
- Introduce pagamenti trustless per il costruttore direttamente nel protocollo 
- Richiede aggiornamenti architetturali per le pool di staking per abilitare il monitoraggio trustless, sebbene l'esperienza utente complessiva dello staking sia migliorata da un processo di selezione del costruttore perfezionato

Attualmente, il processo di proposta e costruzione dei blocchi include un passaggio di consegne tra i proponenti dei blocchi e i costruttori dei blocchi. La relazione tra proponenti e costruttori non fa parte del protocollo principale di Ethereum, quindi si basa su middleware di terze parti fidati, software (relay) e fiducia fuori dal protocollo tra le entità.

La relazione fuori dal protocollo tra proponenti e costruttori crea anche un "percorso critico" (hot path) durante la validazione del blocco che costringe i [validatori](/glossary/#validator) ad affrettarsi nella trasmissione e nell'esecuzione delle transazioni in una stretta finestra di 2 secondi, limitando la quantità di dati che la rete può gestire.

La **separazione proponente-costruttore sancita (ePBS, o EIP-7732)** separa formalmente il lavoro del proponente (che seleziona il blocco di consenso) dal costruttore (che assembla il payload di esecuzione), sancendo questo passaggio di consegne direttamente nel protocollo. 

Costruire lo scambio trustless di un payload del blocco per il pagamento direttamente nel protocollo rimuove la necessità di middleware di terze parti (come MEV-Boost). Tuttavia, costruttori e proponenti potrebbero ancora scegliere di utilizzare relay o middleware fuori dal protocollo per funzionalità complesse che non fanno ancora parte del protocollo principale. 

Per affrontare il collo di bottiglia del "percorso critico", l'ePBS introduce anche il Payload Timeliness Committee (PTC) e una logica a doppia scadenza, consentendo ai validatori di attestare separatamente il blocco di consenso e la tempestività del payload di esecuzione per massimizzare la capacità transazionale.

<VideoWatch slug="proposer-builder-separation" />

Separare i ruoli di proponente e costruttore a livello di protocollo espande la finestra di propagazione (ovvero il tempo disponibile per diffondere i dati attraverso la rete) da 2 secondi a circa 9 secondi.

Sostituendo middleware e relay fuori dal protocollo con meccaniche interne al protocollo, l'ePBS riduce le dipendenze di fiducia e consente a Ethereum di elaborare in sicurezza quantità molto maggiori di dati (come più blob per i [layer 2 (L2)](/glossary/#layer-2)) senza stressare la rete.

**Risorse**: [Specifica tecnica dell'EIP-7732](https://eips.ethereum.org/EIPS/eip-7732)

### In primo piano: Liste di accesso a livello di blocco (BAL) {#bals}

<EipTag upgrade="glamsterdam" id={7928} />

- Elimina i colli di bottiglia dell'elaborazione sequenziale fornendo una mappa anticipata di tutte le dipendenze delle transazioni, ponendo le basi affinché i validatori elaborino molte transazioni in parallelo invece che una per una
- Consente ai nodi di aggiornare i propri record leggendo i risultati finali senza dover riprodurre ogni transazione (sincronizzazione senza esecuzione), rendendo molto più veloce la sincronizzazione di un nodo alla rete
- Elimina le congetture, consentendo ai validatori di precaricare tutti i dati necessari in una volta sola invece di scoprirli passo dopo passo, il che rende la validazione molto più veloce

L'Ethereum di oggi è come una strada a corsia unica; poiché la rete non sa di quali dati avrà bisogno o modificherà una transazione (come quali account toccherà una transazione) finché una transazione non è stata eseguita, i validatori devono elaborare le transazioni una per una in una linea rigorosa e sequenziale. Se provassero a elaborare le transazioni tutte in una volta, senza conoscere queste dipendenze, due transazioni potrebbero accidentalmente tentare di modificare esattamente gli stessi dati contemporaneamente, causando errori.

Le **liste di accesso a livello di blocco (BAL, o EIP-7928)** funzionano come una mappa per la rete, descrivendo in dettaglio a quali parti del database si accederà prima che inizi il lavoro. Il livello di esecuzione memorizza l'intera Block Access List, inclusa ogni modifica dell'account che le transazioni toccheranno, insieme ai risultati finali di tali modifiche (tutti gli accessi allo stato e i valori post-esecuzione). Per mantenere i blocchi leggeri, l'intestazione del blocco contiene un nuovo campo con un'impronta digitale univoca (il record dell'hash) di questo elenco.

Poiché offrono visibilità immediata su quali transazioni non si sovrappongono, le BAL consentono ai nodi di eseguire letture parallele del disco, recuperando informazioni per molte transazioni contemporaneamente. La rete può raggruppare in sicurezza transazioni non correlate ed elaborarle in parallelo.

Poiché la BAL include i risultati finali delle transazioni (i valori post-esecuzione), quando i nodi della rete devono sincronizzarsi con lo stato attuale della rete, possono copiare quei risultati finali per aggiornare i propri record. I validatori non devono più riprodurre da zero tutte le complicate transazioni per sapere cosa è successo, rendendo più facile e veloce per i nuovi nodi unirsi alla rete.

Le letture parallele del disco abilitate dalle BAL rappresenteranno un passo significativo verso un futuro in cui Ethereum potrà elaborare molte transazioni contemporaneamente, aumentando significativamente la velocità della rete.

#### Scambio di liste di accesso ai blocchi eth/71 {#bale}

<EipTag upgrade="glamsterdam" id={8159} />

Lo scambio di liste di accesso ai blocchi (eth/71 o EIP-8159) è il compagno di rete diretto delle liste di accesso a livello di blocco. Mentre le BAL sbloccano l'esecuzione parallela, eth/71 aggiorna il protocollo peer-to-peer per consentire ai nodi di condividere effettivamente queste liste sulla rete. Ora richiesto per tutti i client del livello di esecuzione, lo scambio di liste di accesso ai blocchi consentirà una sincronizzazione più rapida e permetterà ai nodi di eseguire aggiornamenti di stato senza esecuzione.

**Risorse**:

- [Specifica tecnica dell'EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)
- [Specifica tecnica dell'EIP-8159](https://eips.ethereum.org/EIPS/eip-8159)

## Sostenibilità della rete {#network-sustainability}

Man mano che la rete Ethereum cresce più velocemente, è importante garantire che il costo del suo utilizzo corrisponda all'usura dell'hardware che esegue Ethereum. La rete deve aumentare i suoi limiti di capacità complessivi per scalare in sicurezza ed elaborare più transazioni.

### Aumento del costo del gas per la creazione dello stato {#state-creation-gas-cost-increase}

<EipTag upgrade="glamsterdam" id={8037} />

- Garantisce che le commissioni per creare nuovi account o smart contract riflettano accuratamente l'onere a lungo termine che impongono al database di Ethereum
- Imposta un **costo per byte di stato (CPSB)** fisso utilizzando un modello che punta a 120 GiB di crescita dello stato all'anno con un limite di gas del blocco di 150 milioni e l'utilizzo previsto
- Misura la creazione dello stato separatamente dall'esecuzione all'interno di un singolo limite di gas della transazione

L'aggiunta di nuovi account, token e [smart contract](/glossary/#smart-contract) crea dati permanenti (noti come "stato") che ogni computer che esegue la rete deve archiviare a tempo indeterminato. Le attuali commissioni per aggiungere o leggere questi dati sono incoerenti e non riflettono necessariamente l'effettivo onere di archiviazione a lungo termine che impongono all'hardware della rete.

Alcune azioni che creano stato su Ethereum, come la creazione di nuovi account o la distribuzione di grandi smart contract, hanno avuto un costo relativamente basso rispetto allo spazio di archiviazione permanente che occupano sui nodi della rete; ad esempio, la distribuzione del contratto è significativamente più economica per byte rispetto alla creazione di slot di archiviazione.

Man mano che Ethereum aumenta il limite di gas del blocco, la creazione di stato sottocosto potrebbe far crescere il database più velocemente di quanto gli operatori dei nodi riescano a gestire.

L'**aumento del costo del gas per la creazione dello stato (EIP-8037)** fa in modo che il costo della creazione di dati permanenti rifletta più da vicino la quantità di dati aggiunta da un'operazione. L'obiettivo di crescita modellato non è un limite di archiviazione o una previsione per ogni limite di gas. Il limite di 200 milioni annunciato per Hoodi è un'impostazione della testnet, non un minimo della Mainnet. Dopo aver esaminato come la revisione dei prezzi influisce sui contratti esistenti, gli sviluppatori principali hanno deciso di procedere senza modificare le regole del protocollo.

Una transazione ha ancora un solo limite di gas. L'EIP-8037 contabilizza l'esecuzione e il nuovo stato separatamente: la creazione dello stato attinge prima da una porzione riservata del gas della transazione, mentre l'esecuzione ha il proprio limite. L'aumento della dimensione massima del contratto deriva dall'[EIP-7954](https://eips.ethereum.org/EIPS/eip-7954), non dalla riserva di gas.

Prezzare l'archiviazione dei dati in modo più accurato e prevedibile aiuterà Ethereum ad aumentare in sicurezza la sua velocità e capacità senza gonfiare il database. Questa sostenibilità consentirà agli operatori dei nodi di continuare a utilizzare hardware (relativamente) conveniente per gli anni a venire, mantenendo accessibile lo staking domestico per mantenere la decentralizzazione della rete.

**Risorse**: [Specifica tecnica dell'EIP-8037](https://eips.ethereum.org/EIPS/eip-8037)

### Aggiornamento del costo del gas per l'accesso allo stato {#state-access-gas-cost-update}

<EipTag upgrade="glamsterdam" id={8038} />

- Aumenta i costi del gas per quando le applicazioni leggono o aggiornano informazioni archiviate permanentemente su Ethereum (codici operativi di accesso allo stato) per farli corrispondere accuratamente al lavoro di calcolo richiesto da questi comandi
- Rafforza la resilienza della rete prevenendo attacchi denial-of-service che sfruttano operazioni di lettura dei dati artificialmente economiche

Man mano che lo stato di Ethereum è cresciuto, l'atto di cercare e leggere vecchi dati ("accesso allo stato") è diventato più pesante e lento da elaborare per i nodi. Le commissioni per queste azioni sono rimaste le stesse anche se ora è leggermente più costoso cercare informazioni (in termini di potenza di calcolo).

Di conseguenza, alcuni comandi specifici sono attualmente sottocosto rispetto al lavoro che costringono un nodo a svolgere. `EXTCODESIZE` e `EXTCODECOPY` sono sottocosto, ad esempio, perché richiedono due letture separate del database: una per l'oggetto account e una seconda per le dimensioni effettive del codice o il bytecode.

L'**aggiornamento del costo del gas per l'accesso allo stato (o EIP-8038)** aumenta le costanti del gas per i codici operativi (opcode) di accesso allo stato, come la ricerca dei dati dell'account e del contratto, per allinearli alle moderne prestazioni hardware e alle dimensioni dello stato.

Allineare il costo dell'accesso allo stato aiuta anche a rendere Ethereum più resiliente. Poiché queste pesanti azioni di lettura dei dati sono artificialmente economiche, un utente malintenzionato potrebbe inondare la rete con migliaia di richieste di dati complesse in un singolo blocco prima di raggiungere il limite di commissione della rete, causando potenzialmente lo stallo o l'arresto anomalo della rete (un attacco denial-of-service). Anche senza intenti malevoli, gli sviluppatori non sono incoraggiati economicamente a creare applicazioni efficienti se la lettura dei dati di rete è troppo economica.

Prezzando le azioni di accesso allo stato in modo più accurato, Ethereum può essere più resiliente contro rallentamenti accidentali o intenzionali, mentre l'allineamento dei costi di rete con il carico hardware si rivela una base più sostenibile per futuri aumenti del limite di gas.

**Risorse**: [Specifica tecnica dell'EIP-8038](https://eips.ethereum.org/EIPS/eip-8038)

## Resilienza della rete {#network-resilience}

I perfezionamenti ai compiti dei validatori e ai processi di uscita garantiscono la stabilità della rete durante gli eventi di slashing di massa e accelerano la rapidità con cui gli staker possono spostare il loro stake. Questi miglioramenti rendono la rete più stabile e assicurano che tutti i partecipanti, grandi e piccoli, siano trattati in modo equo.

### Escludere i validatori penalizzati (slashed) dalla proposta {#exclude-slashed-validators}

<EipTag upgrade="glamsterdam" id={8045} />

- Impedisce ai validatori penalizzati (slashed) di essere selezionati per proporre blocchi futuri, eliminando gli slot persi garantiti
- Mantiene Ethereum in funzione in modo fluido e affidabile, prevenendo gravi stalli in caso di un evento di slashing di massa

Attualmente, anche se un validatore subisce lo slashing (penalizzato per aver infranto le regole o non aver operato come previsto), il sistema potrebbe comunque sceglierlo per guidare un blocco nel prossimo futuro quando genera le previsioni dei futuri proponenti.

Poiché i blocchi dei proponenti penalizzati vengono automaticamente rifiutati come non validi, ciò fa sì che la rete perda slot e ritarda il ripristino della rete durante gli eventi di slashing di massa.

**Escludere i validatori penalizzati dalla proposta (o EIP-8045)** filtra semplicemente i validatori penalizzati dall'essere selezionati per compiti futuri. Ciò migliora la resilienza della catena garantendo che solo i validatori sani vengano selezionati per proporre blocchi, mantenendo la qualità del servizio durante le interruzioni della rete.

**Risorse**: [Specifica tecnica dell'EIP-8045](https://eips.ethereum.org/EIPS/eip-8045)

### Aumentare il limite di churn per uscita e consolidamento {#increase-exit-and-consolidation-churn}

<EipTag upgrade="glamsterdam" id={8061} />

- Riduce significativamente i tempi di prelievo dello staking consentendo alla capacità di uscita di scalare con la quantità totale di ETH in staking, invece di essere limitata a un tasso fisso
- Offre ai consolidamenti dei validatori la propria capacità di coda dedicata, accelerando la transizione verso validatori più grandi e più efficienti
- Mantiene la sicurezza della rete attraverso parametri di sicurezza attentamente analizzati

Il limite di churn di Ethereum è un limite di sicurezza sulla velocità con cui i validatori possono entrare, uscire o unire (consolidare) i loro ETH in staking, per garantire che la sicurezza della rete non venga mai destabilizzata. Oggi, le uscite e le attivazioni condividono un unico limite massimo, quindi durante i periodi di forte domanda gli staker possono affrontare lunghe attese per prelevare i propri ETH. Anche i consolidamenti, in cui i validatori si fondono in validatori più grandi con un massimo di 2.048 ETH (abilitati dall'[aggiornamento Pectra](/roadmap/pectra)), competono per questa capacità limitata, il che significa che consolidare l'intero set di validatori richiederebbe anni al ritmo attuale.

**Aumentare il limite di churn per uscita e consolidamento (o EIP-8061)** riorganizza questi limiti in corsie separate:

- Le attivazioni dei validatori mantengono il loro limite massimo esistente, invariato
- Le uscite non sono più limitate e scalano invece con la quantità totale di ETH in staking
- I consolidamenti ottengono la propria capacità dedicata, circa la metà delle dimensioni del limite combinato di attivazione-uscita

Agli attuali livelli di staking, ciò aumenta la capacità di uscita di circa 4 volte e la capacità di consolidamento di circa 2 volte, il che significa che gli staker possono prelevare i propri ETH molto più velocemente durante i periodi di forte domanda e la rete passa più rapidamente a un set di validatori più piccolo e più efficiente.

Poiché lo stake può entrare e uscire dalla rete più velocemente, la modifica dimezza all'incirca il tempo in cui un nodo può rimanere offline prima di aver bisogno di un checkpoint fidato recente per ricongiungersi in sicurezza alla rete (il periodo di soggettività debole, da circa 15,7 giorni a circa 7 giorni). Questo compromesso è stato attentamente analizzato per garantire il mantenimento della sicurezza della rete.

**Risorse**: [Specifica tecnica dell'EIP-8061](https://eips.ethereum.org/EIPS/eip-8061)

## Migliorare l'esperienza di utenti e sviluppatori {#improve-user-developer-experience}

L'aggiornamento Glamsterdam di Ethereum mira a migliorare l'esperienza utente, potenziare la rilevabilità dei dati e gestire le crescenti dimensioni dei messaggi per prevenire errori di sincronizzazione. Ciò rende più facile tracciare ciò che accade onchain prevenendo al contempo intoppi tecnici man mano che la rete scala.

### Gas intrinseco della transazione basato sulle risorse {#reduce-intrinsic-transaction-gas-costs}

<EipTag upgrade="glamsterdam" id={2780} />

- Divide il costo base fisso di ogni transazione in addebiti separati per il lavoro che la transazione causa effettivamente
- Mantiene un trasferimento standard di ETH tra account esistenti a 21.000 gas
- Fa sì che un trasferimento che crea un nuovo account paghi per quell'account, aumentandone il costo a circa 204.600 gas

Oggi ogni transazione su Ethereum paga lo stesso costo base fisso di 21.000 gas, che si tratti di un semplice pagamento o della creazione di un nuovo account che ogni nodo deve archiviare per sempre. Il **gas intrinseco della transazione basato sulle risorse (o EIP-2780)** scompone questo costo fisso nelle sue parti: la verifica della firma del mittente e l'aggiornamento del suo account, l'interazione con il destinatario e la scrittura del nuovo saldo del destinatario. Per un trasferimento di ETH verso un account esistente, questi ammontano ancora a 21.000 gas, quindi i pagamenti quotidiani costano come prima.

La differenza sta nei trasferimenti che creano un nuovo account. Inviare ETH a un indirizzo che non ha mai posseduto nulla aggiunge un nuovo record permanente allo stato di Ethereum. Con l'EIP-2780, quel trasferimento paga anche l'[addebito per la creazione dello stato](#state-creation-gas-cost-increase) stabilito dall'EIP-8037, attualmente di 183.600 gas, per un totale di circa 204.600 gas, all'incirca dieci volte un trasferimento standard. L'addebito segue il costo per byte di stato dell'EIP-8037, quindi può cambiare se tale prezzo viene aggiornato.

**Cosa significa questo per portafogli e app**: l'addebito per il nuovo account viene applicato dopo che una transazione è stata accettata, non nel controllo che decide se è valida. Un trasferimento verso un nuovo indirizzo inviato con troppo poco gas viene comunque incluso in un blocco, ma nessun ETH si muove e il mittente perde la commissione. I portafogli, gli exchange e le app che utilizzano un limite di gas fisso come 21.000, o che presumono che un trasferimento minato abbia sempre successo, devono invece stimare il gas per ogni trasferimento.

**Risorse**: [Specifica tecnica dell'EIP-2780](https://eips.ethereum.org/EIPS/eip-2780)

### Predistribuzione deterministica della fabbrica {#deterministic-factory-predeploy}

<EipTag upgrade="glamsterdam" id={7997} />

- Offre agli sviluppatori un modo nativo per distribuire applicazioni e portafogli di smart contract esattamente allo stesso indirizzo su più catene
- Consente agli utenti di avere lo stesso indirizzo del portafoglio intelligente su più reti layer 2 (L2), riducendo il carico cognitivo, riducendo la confusione e riducendo il rischio di perdita accidentale di fondi
- Sostituisce le soluzioni alternative che gli sviluppatori utilizzano attualmente per ottenere questa parità, rendendo più facile e sicuro creare portafogli e app multi-catena

Se un utente ha oggi un portafoglio di smart contract con account su più catene compatibili con la Macchina Virtuale di Ethereum (EVM), spesso finisce per avere un indirizzo completamente diverso su reti diverse. Questo non è solo confuso, ma può portare alla perdita accidentale di fondi.

La **predistribuzione deterministica della fabbrica (o EIP-7997)** offre agli sviluppatori un modo nativo e integrato per distribuire le loro applicazioni decentralizzate e i portafogli di smart contract esattamente allo stesso indirizzo su più catene EVM, tra cui la Mainnet di Ethereum, le reti layer 2 (L2) e altro ancora. Se adottata, consentirebbe all'utente di avere esattamente lo stesso indirizzo su ogni catena partecipante, riducendo significativamente il carico cognitivo e il potenziale di errore dell'utente.

La predistribuzione deterministica della fabbrica funziona posizionando permanentemente un programma di fabbrica minimo e specializzato in una posizione identica (nello specifico, l'indirizzo 0x12) su ogni catena compatibile con la EVM partecipante. Il suo obiettivo è fornire un contratto di fabbrica universale e standard che possa essere adottato da qualsiasi rete compatibile con la EVM; finché una catena EVM partecipa e adotta questo standard, gli sviluppatori saranno in grado di utilizzarlo per distribuire i loro smart contract esattamente allo stesso indirizzo su quella rete.

Questa standardizzazione semplifica la creazione e la gestione di applicazioni cross-chain per gli sviluppatori e l'ecosistema più ampio. Gli sviluppatori non devono più creare codice personalizzato e specifico per la catena per collegare il loro software su reti diverse, utilizzando invece questa fabbrica universale per generare esattamente lo stesso indirizzo per la loro applicazione ovunque. Inoltre, i block explorer, i servizi di tracciamento e i portafogli possono identificare e collegare più facilmente queste applicazioni e account su varie catene, creando un ambiente multi-catena più unificato e senza interruzioni per tutti i partecipanti basati su Ethereum.

**Risorse**: [Specifica tecnica dell'EIP-7997](https://eips.ethereum.org/EIPS/eip-7997)

### I trasferimenti e i burn di ETH emettono un log {#eth-transfers-and-burns-emit-a-log}

<EipTag upgrade="glamsterdam" id={7708} />

- Genera automaticamente un record permanente (log) ogni volta che ETH viene trasferito o bruciato (burned)
- Risolve un punto cieco storico che consente ad app, exchange e ponti di rilevare in modo affidabile i depositi degli utenti senza strumenti di tracciamento ad hoc

A differenza dei token (ERC-20), i normali trasferimenti di ETH tra smart contract non emettono una ricevuta chiara (log standard), rendendoli difficili da tracciare per exchange e app.

I trasferimenti e i burn di ETH emettono un log (o EIP-7708) rende obbligatorio per la rete emettere un evento di log standard ogni volta che una quantità non nulla di ETH viene spostata o bruciata.

Ciò renderà molto più semplice e affidabile per portafogli, exchange e operatori di ponti tracciare accuratamente depositi e movimenti senza strumenti personalizzati.

**Risorse**: [Specifica tecnica dell'EIP-7708](https://eips.ethereum.org/EIPS/eip-7708)

### Liste parziali di ricevute dei blocchi eth/70 {#eth-70-partial-block-receipt-lists}

<EipTag upgrade="glamsterdam" id={7975} />

Man mano che aumentiamo la quantità di lavoro che Ethereum può svolgere, le liste di ricevute per quelle azioni (i record di dati di queste transazioni) stanno diventando così grandi che potrebbero potenzialmente causare il fallimento dei nodi della rete durante il tentativo di sincronizzare i dati tra loro.

Ora un requisito per tutti i client del livello di esecuzione, le liste parziali di ricevute dei blocchi eth/70 (o EIP-7975) introducono un nuovo modo per i nodi di parlarsi (eth/70) che consente di suddividere queste grandi liste in pezzi più piccoli e gestibili. eth/70 introduce un sistema di impaginazione per il protocollo di comunicazione della rete che consente ai nodi di suddividere le liste di ricevute dei blocchi e richiedere in sicurezza i dati in blocchi più piccoli e gestibili.

Questa modifica eviterebbe errori di sincronizzazione della rete durante i periodi di intensa attività. In definitiva, spiana la strada a Ethereum per aumentare la capacità dei suoi blocchi ed elaborare più transazioni per blocco in futuro, senza sovraccaricare l'hardware fisico che sincronizza la catena.

**Risorse**: [Specifica tecnica dell'EIP-7975](https://eips.ethereum.org/EIPS/eip-7975)

## Letture consigliate {#further-reading}

- [Roadmap di Ethereum](/roadmap/)
- [Forkcast: Glamsterdam](https://forkcast.org/upgrade/glamsterdam)
- [Meta EIP di Glamsterdam](https://eips.ethereum.org/EIPS/eip-7773)
- [Annuncio sul blog dell'aggiornamento delle priorità del protocollo per il 2026](https://blog.ethereum.org/2026/02/18/protocol-priorities-update-2026)
- [Podcast The Daily Gwei Refuel - Ethereum post-quantistico, Glamsterdam sta arrivando](https://www.youtube.com/watch?v=qx9sd50uQjQ)

## Domande frequenti {#faq}

### Come si possono convertire gli ETH dopo l'hard fork Glamsterdam? {#how-can-eth-be-converted-after-the-hardfork}

- **Nessuna azione richiesta per i tuoi ETH**: non è necessario convertire o aggiornare i tuoi ETH in seguito all'aggiornamento Glamsterdam. I saldi del tuo account rimarranno gli stessi e gli ETH che detieni attualmente rimarranno accessibili nella loro forma esistente dopo l'hard fork.
- **Attenzione alle truffe!** <Emoji text="⚠️" /> **chiunque ti istruisca ad "aggiornare" i tuoi ETH sta cercando di truffarti.** Non c'è nulla che tu debba fare in relazione a questo aggiornamento. I tuoi asset rimarranno completamente inalterati. Ricorda, rimanere informati è la migliore difesa contro le truffe.

[Maggiori informazioni su come riconoscere ed evitare le truffe](/security/scams/)

### L'aggiornamento Glamsterdam influisce su tutti i nodi e i validatori di Ethereum? {#does-the-glamsterdam-upgrade-affect-all-ethereum-nodes-and-validators}

Sì, l'aggiornamento Glamsterdam richiede aggiornamenti sia ai [client di esecuzione che ai client di consenso](/developers/docs/nodes-and-clients/). Poiché questo aggiornamento introduce la separazione proponente-costruttore sancita (ePBS), gli operatori dei nodi dovranno assicurarsi che i loro client siano aggiornati per gestire i nuovi modi in cui i blocchi vengono costruiti, validati e attestati dalla rete.

Tutti i principali client di Ethereum rilasceranno versioni che supportano l'hard fork contrassegnate come ad alta priorità. Puoi tenerti aggiornato su quando queste versioni saranno disponibili nei repository GitHub dei client, nei loro [canali Discord](https://ethstaker.org/support), nel [Discord di EthStaker](https://dsc.gg/ethstaker) o iscrivendoti al blog di Ethereum per gli aggiornamenti del protocollo.

Per mantenere la sincronizzazione con la rete Ethereum dopo l'aggiornamento, gli operatori dei nodi devono assicurarsi di eseguire una versione del client supportata. Tieni presente che le informazioni sulle versioni dei client sono sensibili al fattore tempo e gli utenti dovrebbero fare riferimento agli ultimi aggiornamenti per i dettagli più recenti.

### Come staker, cosa devo fare per l'aggiornamento Glamsterdam? {#as-a-staker-what-do-i-need-to-do-for-the-glamsterdam-upgrade}

Se fai staking su Hoodi, aggiorna sia i tuoi client di esecuzione che quelli di consenso prima dell'attivazione. Utilizza le [versioni compatibili con Hoodi e la guida per gli operatori](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule#client-releases). Questo annuncio per la testnet non richiede alcuna azione da parte degli staker della Mainnet. Segui gli [Annunci sul protocollo sul blog della EF](https://blog.ethereum.org/category/protocol) per l'annuncio separato per la Mainnet.

Per validare la tua configurazione prima che Glamsterdam venga attivato sulla Mainnet, puoi eseguire un validatore sulle testnet. Anche i fork delle testnet vengono annunciati nella mailing list e nel blog.

### Quali miglioramenti includerà Glamsterdam per la scalabilità del layer 1 (L1)? {#what-improvements-will-glamsterdam-include-for-l1-scaling}

La funzionalità principale è l'ePBS (EIP-7732), che separa il pesante compito di validare le transazioni di rete dal compito di raggiungere il consenso. Ciò espande la finestra di propagazione dei dati da 2 secondi a circa 9 secondi, sbloccando la capacità di Ethereum di gestire in sicurezza una capacità transazionale molto più elevata e accogliere più blob di dati per le reti layer 2 (L2).

### Glamsterdam abbasserà le commissioni su Ethereum (layer 1)? {#will-glamsterdam-lower-fees-on-ethereum-layer-1}

Non direttamente. Con il [gas intrinseco della transazione basato sulle risorse (EIP-2780)](#reduce-intrinsic-transaction-gas-costs), un trasferimento standard di ETH tra account esistenti costa ancora 21.000 gas. Le azioni che creano un nuovo stato, come l'invio di ETH a un indirizzo nuovo di zecca, diventano più costose, perché ora pagano per i dati permanenti che aggiungono.

A lungo termine, Glamsterdam introduce le Block-Level Access Lists (BAL). Ciò consente l'elaborazione parallela e prepara l'L1 a gestire in sicurezza limiti di gas complessivi più elevati in futuro, il che probabilmente ridurrà i costi del gas per transazione man mano che la capacità cresce.

### Ci saranno modifiche ai miei smart contract esistenti dopo Glamsterdam? {#will-my-smart-contracts-change}

Glamsterdam modifica i costi del gas per alcune operazioni. I contratti e gli strumenti che si basano su indennità di gas fisse, limiti hardcoded o presupposti sul gas rimanente potrebbero richiedere modifiche. Testa i percorsi critici e la stima del gas su Sepolia o su Hoodi dopo l'attivazione. La [guida all'impatto della revisione dei prezzi di Glamsterdam](https://blog.ethereum.org/2026/08/24/glamsterdam-repricing-testing#impact) spiega cosa controllare.

L'aggiornamento include anche modifiche per gli sviluppatori di contratti:

- L'[EIP-7954](https://eips.ethereum.org/EIPS/eip-7954) aumenta la dimensione massima del codice del contratto distribuito da 24 KiB a 64 KiB.
- La predistribuzione deterministica della fabbrica (o EIP-7997) introduce un contratto di fabbrica universale e integrato. Consente agli sviluppatori di distribuire le loro applicazioni e i portafogli di smart contract esattamente allo stesso indirizzo su tutte le catene EVM partecipanti.
- Se la tua app si basa su un tracciamento complesso per trovare i trasferimenti di ETH, I trasferimenti e i burn di ETH emettono un log (o EIP-7708) ti consentirà di passare all'utilizzo dei log per una contabilità più semplice e affidabile.
- L'aumento del costo del gas per la creazione dello stato (o EIP-8037) e l'aggiornamento del costo del gas per l'accesso allo stato (o EIP-8038) introducono nuovi modelli di sostenibilità che cambieranno determinati costi di distribuzione del contratto, poiché la creazione di nuovi account o l'archiviazione permanente avrà una nuova commissione fissa standardizzata basata sulle dimensioni dei dati creati.

### In che modo Glamsterdam influirà sull'archiviazione dei nodi e sui requisiti hardware? {#how-will-glamsterdam-affect-node-storage-and-hardware-requirements}

Le modifiche programmate di Glamsterdam affrontano la crescita dello stato e rendono più facile per i nodi gestire blocchi più grandi:

- L'[EIP-8037](#state-creation-gas-cost-increase) aumenta il costo dell'aggiunta di dati permanenti. Il suo prezzo è modellato su 120 GiB di crescita dello stato all'anno con un limite di gas del blocco di 150 milioni e l'utilizzo previsto; la crescita effettiva dipende dal limite di gas e dall'attività della rete.
- Le liste parziali di ricevute dei blocchi eth/70 (o EIP-7975) consentono ai nodi di richiedere ricevute dei blocchi impaginate, il che suddivide le liste di ricevute dei blocchi ricche di dati in blocchi più piccoli per prevenire arresti anomali e sincronizzazioni man mano che Ethereum scala.
