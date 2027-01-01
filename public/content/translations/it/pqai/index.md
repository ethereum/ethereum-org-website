---
title: Come l'informatica quantistica e l'IA potrebbero cambiare la sicurezza digitale
metaTitle: Informatica quantistica e IA, spiegate con un pagamento
description: Segui un pagamento dal tuo portafoglio alla rete Ethereum per vedere come l'informatica quantistica e l'IA pongono sfide diverse per la sicurezza digitale.
lang: it
---

Immagina di inviare a un amico 0,1 ETH. Dietro quel semplice pagamento, il tuo portafoglio dimostra che lo hai autorizzato ed Ethereum verifica che segua le regole.

L'informatica quantistica e l'intelligenza artificiale (IA) potrebbero indebolire alcuni dei presupposti di sicurezza alla base di entrambi questi passaggi. Le stesse questioni sono importanti per banche, browser e altri servizi digitali.

## Chi ha autorizzato il pagamento? {#authorization}

Il tuo [portafoglio](/wallets/) utilizza una chiave privata per creare una firma digitale per la transazione. Se modifichi l'importo o il destinatario, la firma non corrisponde più. Altri computer possono verificarla senza scoprire la tua chiave privata.

Per la maggior parte degli account Ethereum, questo si basa su un calcolo che è facile da eseguire in una direzione ed estremamente difficile da invertire. Un computer quantistico sufficientemente potente potrebbe recuperare la chiave privata da una chiave pubblica e usarla per falsificare una firma. La chiave pubblica di un account diventa visibile una volta che invia una transazione.

Nessun computer quantistico dimostrato pubblicamente può fare questo agli account Ethereum oggi. La Fondazione Ethereum si aspetta inoltre che l'IA migliori i metodi utilizzati per attaccare la crittografia, ma oggi non è nota alcuna tecnica di IA in grado di violare le firme di Ethereum. Lo sviluppo e il test di nuovi metodi di firma richiedono tempo, motivo per cui il lavoro è già iniziato.

## Il software ha seguito le regole? {#software}

Supponiamo che un'app divida il conto di una cena. Tu approvi un pagamento e uno [smart contract](/smart-contracts/) divide il denaro tra tre amici. E se un errore di arrotondamento lasciasse del denaro bloccato nel contratto?

Gli strumenti di IA possono aiutare le persone a cercare errori come questo in migliaia di righe di codice. Il team di un'app può testare casi insoliti prima di rilasciare il software. Un utente malintenzionato potrebbe utilizzare strumenti simili per individuare lo stesso errore in un'app che le persone già utilizzano.

Una firma valida dice alla rete che hai approvato la transazione. Non può dirti se il codice fa ciò che ti aspettavi.

## Perché questo richiede coordinamento? {#coordination}

Quando il tuo portafoglio inizia a produrre un nuovo tipo di firma, anche i computer che la verificano devono comprenderla. Inoltre, aggiungere una nuova firma non è sufficiente da solo: la chiave originale dell'account deve essere ritirata in modo che non possa più approvare un pagamento.

Questo è il motivo per cui una modifica a Ethereum, un aggiornamento del portafoglio e una modifica al tuo account possono avvenire in momenti diversi.

## Scopri di più {#learn-more}

<Grid balanced={2}>

<Card size="lg" title="Informatica quantistica" description="Qualcuno potrebbe falsificare la prova che hai approvato un pagamento?" ctaLabel="Scopri di più sulla resistenza quantistica" href="/roadmap/security/quantum-resistance/" />

<Card size="lg" title="Intelligenza artificiale" description="Qualcuno potrebbe trovare un errore nel software che elabora il tuo pagamento?" ctaLabel="Scopri di più sulla resilienza dell'IA" href="/roadmap/security/ai-resilience/" />

</Grid>

Entrambi fanno parte della [roadmap di sicurezza di Ethereum](/roadmap/security/).

## Dove posso seguire i lavori? {#follow}

La maggior parte dei detentori non ha alcun motivo per spostare ETH a causa dell'informatica quantistica oggi. Non condividere mai la tua frase di recupero con chiunque offra un aggiornamento e [impara a riconoscere le truffe](/security/scams/).

<Card size="lg" title="Segui il lavoro di Ethereum sulla sicurezza post-quantistica e dell'IA" description="Trova le linee guida più recenti per il tuo ruolo, il piano di implementazione, le ricerche e le risposte alle domande frequenti su pq.ethereum.org." ctaLabel="Trova linee guida per la tua situazione" href="https://pq.ethereum.org/for-you/" />

- [Il piano di implementazione](https://pq.ethereum.org/plan/)
- [Ultimi aggiornamenti](https://pq.ethereum.org/updates/)
- [Domande e risposte](https://pq.ethereum.org/faq/)
