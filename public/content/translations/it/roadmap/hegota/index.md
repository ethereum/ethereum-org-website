---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá è l'aggiornamento di Ethereum previsto dopo Glamsterdam. Scopri le transazioni frame, che permettono agli account di adottare nuovi tipi di firma, e le altre modifiche programmate finora."
lang: it
template: upgrade
---

Hegotá è l'aggiornamento della rete [Ethereum](/) che dovrebbe seguire [Glamsterdam](/roadmap/glamsterdam/). Prende il nome dalla combinazione di "Bogotá" (aggiornamento del livello di esecuzione, che prende il nome da una precedente sede della Devcon) e "Heze" (aggiornamento del livello di consenso, che prende il nome da una stella).

Hegotá è nelle prime fasi di pianificazione. Finora sono state programmate quattro modifiche per l'inclusione, guidate dalle transazioni frame, ma l'ambito completo e le date di attivazione non sono ancora stati decisi.

In un [aggiornamento dell'8 dicembre](https://blog.ethereum.org/2026/12/08/pqai-2), la Fondazione Ethereum ha dichiarato di essere favorevole a puntare al primo trimestre del 2027 per Hegotá sulla Mainnet, per portare le protezioni post-quantistiche al livello di esecuzione di Ethereum. Una proposta separata per la protezione post-quantistica sul livello di consenso nello stesso trimestre è ancora in fase di sviluppo. Questi sono obiettivi, non date di attivazione confermate.

## Transazioni frame {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Le transazioni frame (EIP-8141) permettono a un [account](/glossary/#account) di decidere autonomamente cosa conta come una transazione valida, invece che il protocollo insista su un unico schema di firma fisso.

Oggi ogni transazione viene autorizzata allo stesso modo: una firma, da una chiave. Gli [account smart contract](/roadmap/account-abstraction/) aggirano il problema instradando le transazioni attraverso un'infrastruttura aggiuntiva, il che costa gas e aggiunge parti mobili che possono guastarsi.

Una transazione frame sposta il controllo all'interno dell'account stesso. L'account esegue la propria logica di verifica, quindi le funzionalità che attualmente necessitano di quell'infrastruttura aggiuntiva — recupero sociale, limiti di spesa, richiesta di più approvazioni, permettere a qualcun altro di pagare il gas — diventano elementi supportati direttamente dal protocollo.

Poiché l'account sceglie le proprie regole, può anche scegliere uno schema di firma che un computer quantistico non potrebbe violare. Questo lo rende un passo verso la [resistenza quantistica](/roadmap/security/#quantum-resistance) oltre che verso portafogli migliori.

## Altre modifiche programmate {#other-scheduled-changes}

- **Registrazione della chiave post-quantistica (EIP-8483)**: Permette ai [validatori](/glossary/#validator) e ai costruttori di blocchi di registrare una chiave pubblica resistente ai computer quantistici in vista di un futuro passaggio alle firme post-quantistiche. La registrazione di una chiave non attiva nulla di per sé.
- **Nessun nuovo validatore 0x00 (EIP-8365)**: Impedisce la creazione di nuovi validatori con le [credenziali di prelievo](/staking/withdrawals/) originali `0x00`. Dopo l'aggiornamento, un deposito che ne creerebbe uno non crea un validatore, e gli sviluppatori principali [hanno concordato che i suoi ETH verrebbero bruciati](https://forkcast.org/calls/acdc/193/). I validatori `0x00` esistenti continuano a funzionare e possono ancora aggiornare le loro credenziali.
- **Pulizia della Beacon Chain (EIP-8015)**: Rimuove i vecchi campi di deposito e `eth1data` dalla Beacon Chain che non sono più necessari da quando i depositi sono stati spostati nel protocollo in [Pectra](/roadmap/pectra/).

## Cos'altro c'è in Hegotá {#scope}

L'ambito completo non è ancora stato deciso. Gli sviluppatori principali [puntano a finalizzarlo a dicembre 2026](https://forkcast.org/calls/acde/250/). Consulta le risorse di seguito per lo stato di ciascuna proposta.

Le proposte attualmente prese in considerazione per l'inclusione includono EIP-3298, EIP-4758, EIP-5920, EIP-7668, EIP-7709, EIP-7906, EIP-7979, EIP-8077, EIP-8116, EIP-8131, EIP-8148, EIP-8151, EIP-8163, EIP-8250, EIP-8253, EIP-8272, EIP-8279, EIP-8298 ed EIP-8360. Essere prese in considerazione significa che i team dei client stanno valutando una proposta, non che verrà rilasciata in Hegotá.

## Funzionalità principale: FOCIL {#focil}

Le liste di inclusione applicate dalla scelta del fork (FOCIL, o EIP-7805) sono state proposte come elemento di punta del livello di consenso di Hegotá. Gli sviluppatori principali [hanno rifiutato FOCIL per Hegotá il 10 dicembre 2026](https://forkcast.org/calls/acdc/193/) dopo che i suoi sostenitori hanno ritirato il loro supporto, quindi non fa più parte di questo aggiornamento.

FOCIL riguarda la [resistenza alla censura](/roadmap/security/#censorship-resistance): assicurarsi che una transazione valida entri in un blocco anche se le persone che costruiscono i blocchi preferirebbero lasciarla fuori. Distribuirebbe questa decisione tra molti validatori. I membri di un comitato proporrebbero ciascuno una lista di transazioni che dovrebbero essere incluse, e le regole del protocollo obbligherebbero il costruttore di blocchi a onorare quelle liste.

## Letture consigliate {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota) — stato in tempo reale di ogni proposta
- [Meta EIP di Hegotá (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081)
- [Specifica tecnica dell'EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)
- [Specifica tecnica dell'EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)
- [Specifica tecnica dell'EIP-7805](https://eips.ethereum.org/EIPS/eip-7805)
- [Roadmap di Ethereum](/roadmap/)
