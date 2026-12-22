---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá è l'aggiornamento di Ethereum previsto dopo Glamsterdam. Esplora le modifiche previste per i portafogli, i validatori e la rete, e segui i progressi dell'aggiornamento."
lang: it
template: upgrade
---

Hegotá è l'aggiornamento della rete [Ethereum](/) che dovrebbe seguire [Glamsterdam](/roadmap/glamsterdam/). Il suo nome combina "Bogotá" (aggiornamento del livello di esecuzione, che prende il nome da una precedente sede della Devcon) ed "Heze" (aggiornamento del livello di consenso, che prende il nome da una stella).

Hegotá si concentra sul rendere possibile per gli account il passaggio a un'autenticazione resistente ai computer quantistici e sulla preparazione dei validatori per una successiva modifica alle loro firme. Le transazioni frame sono la funzionalità principale programmata per l'aggiornamento. La prima rete di sviluppo congiunta per il livello di esecuzione e il livello di consenso (hegota-devnet-0) [è stata lanciata il 14 dicembre 2026](https://forkcast.org/calls/acdt/107/). I test sono in corso e alcune parti delle specifiche e dell'ambito sono ancora in fase di definizione.

Hegotá non ha una data di attivazione confermata sulla Mainnet. Nel suo [aggiornamento dell'8 dicembre 2026](https://blog.ethereum.org/2026/12/08/pqai-2), la Fondazione Ethereum ha auspicato un rilascio nel primo trimestre del 2027 per portare le protezioni post-quantistiche al livello di esecuzione. La [roadmap](/roadmap/) mostra l'attuale stima di lavoro di [Forkcast](https://forkcast.org/upgrade/hegota/), che può differire da tale obiettivo. Il passaggio alle firme di consenso post-quantistiche è in fase di progettazione separatamente.

## Transazioni frame {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Le transazioni frame (EIP-8141) introducono un tipo di transazione che separa i passaggi di verifica dell'autorizzazione, approvazione del pagamento del gas ed esecuzione delle azioni richieste.

Oggi la maggior parte degli account di Ethereum si affida a una firma da una singola chiave privata per inviare transazioni. L'[astrazione dell'account](/roadmap/account-abstraction/) consente già agli utenti di adottare regole del portafoglio più flessibili tramite smart contract e altri strumenti. Le transazioni frame si basano su questo lavoro consentendo agli account di definire come vengono approvate le transazioni e come vengono pagate le commissioni all'interno del protocollo.

Ciò offre agli sviluppatori di portafogli maggiore flessibilità per supportare funzionalità come la rotazione delle chiavi, le approvazioni multiple, il batching delle azioni e il pagamento delle commissioni di transazione per conto degli utenti. Fornisce inoltre un percorso per gli account per adottare schemi di firma progettati per resistere agli attacchi quantistici.

I portafogli e le transazioni esistenti non diventano automaticamente resistenti ai computer quantistici quando si attiva Hegotá. I portafogli dovranno supportare il nuovo tipo di transazione e i meccanismi di migrazione, e le applicazioni che si basano sulla firma originale dell'account potrebbero richiedere modifiche. Per la transizione più ampia della rete, consulta il [piano post-quantistico di Ethereum](https://pq.ethereum.org/plan/).

## Altre modifiche programmate {#other-scheduled-changes}

- **Registrazione della chiave post-quantistica (EIP-8483)**: Consente ai [validatori](/glossary/#validator) con credenziali di prelievo del livello di esecuzione e ai costruttori di blocchi di registrare materiale per l'autenticazione post-quantistica in vista di un futuro aggiornamento del consenso. La registrazione di una chiave non modifica il modo in cui i validatori o i costruttori firmano attualmente.
- **Nessun nuovo validatore 0x00 (EIP-8365)**: Impedisce la creazione di nuovi validatori con le [credenziali di prelievo](/staking/withdrawals/) originali `0x00`. Secondo le specifiche attuali, gli ETH depositati per creare un tale validatore non sarebbero recuperabili. I validatori `0x00` esistenti possono continuare a validare, ricevere ricariche e aggiornare le proprie credenziali.
- **Pulizia della Beacon Chain (EIP-8015)**: Rimuove i vecchi campi di deposito e `eth1data` dalla Beacon Chain che non sono più necessari da quando i depositi sono stati spostati nel protocollo in [Pectra](/roadmap/pectra/).
- **Ritiro della chiave originale di un account ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Consente a un account che utilizza codice del portafoglio delegato di disattivare permanentemente il potere della sua chiave originale di inviare transazioni, pur potendo ancora aggiornare tale delega.
- **Restrizione del recupero delle vecchie firme ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Modifica il modo in cui la funzione di recupero della firma del protocollo (`ecrecover`) tratta gli account migrati, in modo che le loro vecchie chiavi non possano continuare ad autorizzare azioni nelle applicazioni a meno che il codice dell'account non accetti la firma. Alcune applicazioni che dipendono da questa funzione potrebbero richiedere modifiche.
- **Riserva di un'istruzione EVM ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Riserva un codice di istruzione per le estensioni utilizzate dalle reti EVM al di fuori della Mainnet di Ethereum. Non aggiunge alcun nuovo comportamento alla Mainnet.

[Come le firme dei validatori proteggono la rete](/roadmap/security/quantum-resistance/#protecting-the-network)

## Cos'altro c'è in Hegotá {#scope}

Nella [chiamata All Core Devs Execution del 17 dicembre 2026](https://forkcast.org/calls/acde/251/), gli sviluppatori principali hanno programmato l'EIP-7851, l'EIP-8151 e l'EIP-8163 e hanno rifiutato la maggior parte degli altri candidati, inclusa la proposta della soglia di sweep dei validatori (EIP-8148) e due modifiche all'EVM dalla revisione di sicurezza di Glamsterdam (EIP-8455 ed EIP-8456). Ulteriori verificatori di firma sono ancora in discussione e non sono inclusi per impostazione predefinita.

La prima devnet di Hegotá testa le transazioni frame, la registrazione della chiave post-quantistica, la pulizia della Beacon Chain, la modifica ai validatori `0x00`, l'EIP-7851 e l'EIP-8151.

Segui [Hegotá su Forkcast](https://forkcast.org/upgrade/hegota/) per gli ultimi stati di inclusione e le tappe fondamentali dei test. Le funzionalità programmate rappresentano il piano attuale; possono ancora cambiare durante i test prima dell'attivazione.

## FOCIL {#focil}

Le liste di inclusione applicate dalla scelta del fork (FOCIL, EIP-7805) erano state precedentemente proposte come funzionalità principale del livello di consenso di Hegotá per migliorare la [resistenza alla censura](/roadmap/security/#censorship-resistance). Gli sviluppatori principali [hanno rifiutato FOCIL per Hegotá il 10 dicembre 2026](https://forkcast.org/calls/acdc/193/) dopo che i suoi promotori hanno ritirato il supporto per la sua inclusione in questo aggiornamento.

## Letture consigliate {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota/) — stato in tempo reale delle proposte e delle tappe fondamentali dei test
- [Meta EIP di Hegotá (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) — l'ambito tecnico dell'aggiornamento
- [Specifica tecnica dell'EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) — transazioni frame
- [Specifica tecnica dell'EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) — registrazione del materiale post-quantistico
- [Transizione post-quantistica di Ethereum](https://pq.ethereum.org/transition/) — il lavoro pianificato per i futuri aggiornamenti
- [Roadmap di Ethereum](/roadmap/)
