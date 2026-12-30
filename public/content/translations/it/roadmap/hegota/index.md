---
title: "Hegotá: da un aggiornamento a diversi"
metaTitle: "Hegotá: il piano rivisto per Heze, Izar e Bogotá"
description: "Hegotá era il piano originale per un singolo aggiornamento di Ethereum che combinava Heze e Bogotá. Scopri perché gli sviluppatori principali hanno separato il lavoro e cosa si prevede che porteranno Heze, Izar e Bogotá."
lang: it
template: upgrade
---

Hegotá era originariamente pianificato come un singolo aggiornamento della rete [Ethereum](/) che combinava Heze e Bogotá. Il 29 dicembre 2026, gli sviluppatori principali [hanno concordato di separare la registrazione della chiave dei validatori dalle transazioni frame](https://forkcast.org/calls/acde/252/), in modo che i validatori possano effettuare la transizione per primi. Il piano rivisto consiste in Heze e in un aggiornamento complementare del livello di esecuzione, seguiti da Izar e successivamente da Bogotá.

Il nome "Hegotá" combinava "Heze" (l'aggiornamento del livello di consenso, che prende il nome da una stella) e "Bogotá" (l'aggiornamento del livello di esecuzione, che prende il nome da una precedente sede della Devcon). Ora descrive il piano originale, non un'imminente attivazione sulla rete. Tutti questi aggiornamenti arriverebbero dopo [Glamsterdam](/roadmap/glamsterdam/), che è programmato per la Mainnet il 26 gennaio 2027.

## Il piano rivisto {#stages}

1. **Heze, con un aggiornamento complementare del livello di esecuzione**: consente ai validatori e ai costruttori di blocchi di [registrare chiavi post-quantistiche](#heze). Il fork complementare non ha ancora un nome. Non è stata fissata alcuna data per la Mainnet: [Forkcast](https://forkcast.org/upgrade/heze/) prevede il primo trimestre del 2027 come stima di lavoro, non come decisione.
2. **Izar**: [fa passare i validatori alle firme post-quantistiche](/roadmap/security/quantum-resistance/#timeline) con un design provvisorio chiamato PQ Orbit. È probabile che modifichi solo il livello di consenso. Non è stata fissata alcuna data per la Mainnet: anche [Forkcast](https://forkcast.org/upgrade/izar/) prevede il primo trimestre del 2027, dopo Heze, come stima di lavoro.
3. **Bogotá**: porta le [transazioni frame](#frame-transactions) e le relative modifiche agli account al livello di esecuzione. Nella chiamata del 29 dicembre, gli sviluppatori principali hanno mantenuto un obiettivo di lavoro per la fine del primo trimestre o l'inizio del secondo trimestre del 2027. Non si tratta di una data confermata. È previsto un corrispondente aggiornamento del livello di consenso, ma il suo nome e i suoi contenuti non sono ancora stati definiti.

## Modifiche previste per Heze e il suo aggiornamento complementare {#heze}

La registrazione della chiave post-quantistica (EIP-8483) richiede modifiche su entrambi i livelli ed è l'unico EIP previsto per l'aggiornamento complementare del livello di esecuzione. Le altre modifiche riguardano il livello di consenso.

- **Registrazione della chiave post-quantistica ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483))**: Offre ai [validatori](/glossary/#validator) e ai costruttori di blocchi un modo per registrare chiavi post-quantistiche prima che siano necessarie. Si tratta di una preparazione, non del passaggio vero e proprio: la registrazione di una chiave non modifica il modo in cui si firma attualmente.
- **Nessun nuovo validatore 0x00 ([EIP-8365](https://eips.ethereum.org/EIPS/eip-8365))**: Impedisce ai depositi di creare nuovi validatori con le [credenziali di prelievo](/developers/docs/consensus-mechanisms/pos/withdrawal-credentials/) originali `0x00`. La regola si applica quando un deposito viene elaborato, quindi copre anche i depositi ancora in attesa quando l'aggiornamento si attiva. Secondo le specifiche attuali, gli ETH in un deposito rifiutato non sono recuperabili. I validatori `0x00` esistenti non sono interessati: possono continuare a validare, ricevere ricariche e passare alle credenziali di prelievo del livello di esecuzione.
- **Pulizia della Beacon Chain ([EIP-8015](https://eips.ethereum.org/EIPS/eip-8015))**: Rimuove i vecchi campi di deposito e `eth1data` dalla Beacon Chain che non sono più necessari da quando i depositi sono stati spostati nel protocollo in [Pectra](/roadmap/pectra/).

### Chi registra una chiave {#registration}

Sono coinvolti due ruoli, che possono appartenere a persone diverse:

- **L'operatore** gestisce il validatore e prepara la nuova chiave post-quantistica.
- **Il controllore dell'indirizzo di prelievo** autorizza la registrazione. Deve essere inviata dall'indirizzo presente nelle credenziali di prelievo del validatore.

I validatori con credenziali di prelievo `0x01` o `0x02` possono registrarsi. I validatori che hanno ancora credenziali `0x00` devono prima passare alle credenziali di prelievo del livello di esecuzione.

Cosa succede ai validatori che non si registrano è deciso da Izar, non da Heze. L'[attuale bozza di Izar (EIP-8558)](https://eips.ethereum.org/EIPS/eip-8558) manterrebbe attivo un validatore solo se ha una registrazione finalizzata o un consolidamento valido in un altro validatore. Gli altri verrebbero fatti uscire. Un validatore uscito con credenziali `0x00` non ha un indirizzo di prelievo, quindi i suoi fondi rimarrebbero bloccati. Il termine per la registrazione e le regole per la registrazione tardiva sono ancora aperti.

La registrazione non è ancora attiva. [Controlla l'avviso per i validatori](/staking/#validator-notice).

## Transazioni frame, previste per Bogotá {#frame-transactions}

<EipTag upgrade="bogota" id={8141} />

Le transazioni frame (EIP-8141) introducono un tipo di transazione che separa i passaggi di verifica dell'autorizzazione, approvazione del pagamento del gas ed esecuzione delle azioni richieste.

Oggi la maggior parte degli account di Ethereum si affida a una firma da una singola chiave privata per inviare transazioni. L'[astrazione dell'account](/roadmap/account-abstraction/) consente già agli utenti di adottare regole del portafoglio più flessibili tramite smart contract e altri strumenti. Le transazioni frame si basano su questo lavoro consentendo agli account di definire come vengono approvate le transazioni e come vengono pagate le commissioni all'interno del protocollo.

Ciò offre agli sviluppatori di portafogli maggiore flessibilità per supportare funzionalità come la rotazione delle chiavi, le approvazioni multiple, il batching delle azioni e il pagamento delle commissioni di transazione per conto degli utenti. Fornisce inoltre un percorso per gli account per adottare schemi di firma progettati per resistere agli attacchi quantistici.

I portafogli e le transazioni esistenti non diventano automaticamente resistenti ai computer quantistici quando si attiva Bogotá. Gli account devono aderire, i portafogli dovranno supportare il nuovo tipo di transazione e i meccanismi di migrazione, e le applicazioni che si basano sulla firma originale dell'account potrebbero richiedere modifiche. Per la transizione più ampia della rete, consulta il [piano post-quantistico di Ethereum](https://pq.ethereum.org/plan/).

## Altre modifiche previste per Bogotá {#other-scheduled-changes}

L'adozione di un nuovo tipo di firma e il ritiro della vecchia chiave sono passaggi separati. La chiave originale di un account può essere utilizzata nelle transazioni e nei contratti che verificano le firme, e ogni percorso ha la propria proposta.

- **Ritiro della chiave originale di un account ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Consente a un account che utilizza codice del portafoglio delegato di disattivare permanentemente il potere della sua chiave originale di inviare transazioni, pur potendo ancora aggiornare tale delega.
- **Restrizione del recupero delle vecchie firme ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Modifica il modo in cui la funzione di recupero della firma del protocollo (`ecrecover`) tratta gli account migrati, in modo che le loro vecchie chiavi non possano continuare ad autorizzare azioni nelle applicazioni che si basano su di essa. I contratti con il proprio codice di verifica della firma non sono coperti e richiedono un'attenzione separata.
- **Riserva di un'istruzione EVM ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Riserva un codice di istruzione per le estensioni utilizzate dalle reti EVM al di fuori della Mainnet di Ethereum. Non aggiunge alcun nuovo comportamento alla Mainnet.

Un'ulteriore proposta, VOUCH ([EIP-8565](https://eips.ethereum.org/EIPS/eip-8565)), consentirebbe a un account migrato di approvare singole firme per i contratti che accettano solo `ecrecover`. È in fase di test su una rete di sviluppo, ma non è confermata per un aggiornamento.

### Cosa succede a SELFDESTRUCT {#selfdestruct}

Questa modifica non rimuove `SELFDESTRUCT`. Gli sviluppatori principali [hanno abbandonato il piano per disattivarlo](https://forkcast.org/calls/acde/252/) (EIP-4758) da questo aggiornamento. Invece, la [bozza dell'EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) aggiunge una regola più restrittiva, che non è attiva: se l'account che invia una transazione frame chiama `SELFDESTRUCT`, manterrebbe il suo nonce, il codice e l'archiviazione, mentre il suo saldo andrebbe comunque al beneficiario. Ogni altro account si comporterebbe come fa oggi.

## Decisioni sull'ambito e test {#scope}

Le fonti più vecchie descrivono ancora Hegotá come un unico aggiornamento, incluso il [Meta EIP di Hegotá (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081), che precede la decisione del 29 dicembre. Laddove differiscono dal [piano rivisto](#stages), la chiamata degli sviluppatori principali è più recente. Forkcast ora traccia [Heze](https://forkcast.org/upgrade/heze/), [Izar](https://forkcast.org/upgrade/izar/) e [Bogotá](https://forkcast.org/upgrade/bogota/) come aggiornamenti separati.

Nella [chiamata All Core Devs Execution del 17 dicembre 2026](https://forkcast.org/calls/acde/251/), gli sviluppatori principali hanno programmato l'EIP-7851, l'EIP-8151 e l'EIP-8163 e hanno rifiutato la maggior parte degli altri candidati, inclusa la proposta della soglia di sweep dei validatori (EIP-8148) e due modifiche all'EVM dalla revisione di sicurezza di Glamsterdam (EIP-8455 ed EIP-8456). Ulteriori verificatori di firma sono ancora in discussione e non sono inclusi per impostazione predefinita. Gli sviluppatori principali hanno proposto di congelare le specifiche di Bogotá in occasione di un workshop dal 16 al 18 gennaio 2027.

La prima rete di sviluppo congiunta per il livello di esecuzione e il livello di consenso (hegota-devnet-0) [è stata lanciata il 14 dicembre 2026](https://forkcast.org/calls/acdt/107/). Testa le transazioni frame, la registrazione della chiave post-quantistica, la pulizia della Beacon Chain, la modifica ai validatori `0x00`, l'EIP-7851 e l'EIP-8151. Una seconda, [hegota-devnet-1](https://dora.hegota-devnet-1.ethpandaops.io/), è stata lanciata il 29 dicembre 2026. Entrambe sono state nominate prima che il piano cambiasse.

Le funzionalità programmate rappresentano il piano attuale. Possono ancora cambiare durante i test prima dell'attivazione.

## FOCIL {#focil}

Le liste di inclusione applicate dalla scelta del fork (FOCIL, EIP-7805) erano state precedentemente proposte come funzionalità principale del livello di consenso di Hegotá per migliorare la [resistenza alla censura](/roadmap/security/#censorship-resistance). Gli sviluppatori principali [hanno rifiutato FOCIL per Hegotá il 10 dicembre 2026](https://forkcast.org/calls/acdc/193/) dopo che i suoi promotori hanno ritirato il supporto per la sua inclusione in questo aggiornamento.

## Letture consigliate {#further-reading}

- [Chiamata All Core Devs Execution #252](https://forkcast.org/calls/acde/252/) — la decisione del 29 dicembre 2026 di separare gli aggiornamenti
- [Specifica tecnica dell'EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) — registrazione del materiale post-quantistico
- [Specifica tecnica dell'EIP-8558](https://eips.ethereum.org/EIPS/eip-8558) — PQ Orbit, la bozza di progettazione per Izar
- [Specifica tecnica dell'EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) — transazioni frame
- Forkcast: [Heze](https://forkcast.org/upgrade/heze/), [Izar](https://forkcast.org/upgrade/izar/) e [Bogotá](https://forkcast.org/upgrade/bogota/) — proposte e tappe fondamentali dei test per ogni aggiornamento
- [Meta EIP di Hegotá (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) — l'ambito dell'aggiornamento combinato originale
- [Transizione post-quantistica di Ethereum](https://pq.ethereum.org/transition/) — il lavoro pianificato per i futuri aggiornamenti
- [Roadmap di Ethereum](/roadmap/)
