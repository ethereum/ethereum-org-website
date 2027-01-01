---
title: Preparare Ethereum per i computer quantistici
description: "Cosa potrebbero significare i computer quantistici per Ethereum, come Ethereum si sta preparando con la sicurezza post-quantistica, quando avverranno i cambiamenti e se devi fare qualcosa."
lang: it
image: /images/roadmap/roadmap-future.png
alt: "Roadmap di Ethereum"
template: roadmap
---

<Alert variant="update">
<AlertContent>
<AlertTitle size="lg">La maggior parte dei detentori di ETH non deve spostare i propri ETH oggi a causa dell'informatica quantistica</AlertTitle>
<AlertDescription>

Nessun computer quantistico dimostrato pubblicamente può violare la crittografia di Ethereum. Macchine più potenti potrebbero un giorno violarne una parte, quindi Ethereum si sta preparando con largo anticipo.

È previsto che i validatori passino per primi, e gli account potranno aderire in seguito. [Vedi l'ordine e le date pianificate](#timeline). Nessuno di questi aggiornamenti rappresenta una scadenza per gli utenti dei portafogli.

Questo riguarda solo i computer quantistici. Le truffe e le frasi di recupero rubate sono un rischio oggi, quindi [continua a proteggere il tuo portafoglio](/security/ethereum/).

</AlertDescription>
</AlertContent>
</Alert>

## Perché la resistenza ai quanti è importante? {#why-quantum-resistance-matters}

Ethereum usa la crittografia per dimostrare chi possiede cosa. Quando invii una transazione, il tuo portafoglio la firma con una chiave segreta. Chiunque può verificare la firma, ma solo il proprietario della chiave può crearla. I [validatori](/glossary/#validator), i computer che proteggono Ethereum, firmano i loro voti sui nuovi blocchi allo stesso modo.

Un computer quantistico abbastanza potente potrebbe ricavare una chiave segreta da informazioni pubbliche e falsificare queste firme. I computer quantistici di oggi sono troppo piccoli e commettono troppi errori per farlo. Nessuno sa quando esisterà una macchina capace, ma [le stime della ricerca sulla macchina necessaria per violare le firme odierne](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) continuano a ridursi.

Aggiornare in anticipo è come cambiare le serrature prima che qualcuno abbia una chiave adatta. Dà a Ethereum il tempo di progettare, testare e implementare nuovi metodi di sicurezza con attenzione, invece di affrettare un cambiamento sotto pressione.

## Come si sta preparando Ethereum? {#the-plan}

Ethereum prevede di sostituire le parti a rischio con metodi basati su funzioni di hash. Questo è un tipo di crittografia che Ethereum usa già e che si prevede rimarrà sicuro contro i computer quantistici se usato con parametri sufficientemente grandi. Il lavoro copre tre aree.

### Proteggere gli account {#protecting-accounts}

Un aggiornamento pianificato consentirà ai portafogli di aggiungere nuovi tipi di firme, incluse quelle resistenti ai computer quantistici. Uno degli obiettivi è consentire alle persone di mantenere un account esistente e cambiare il modo in cui è protetto, invece di spostare ogni token su un nuovo indirizzo. Il supporto varierà tra portafogli e tipi di account. Aggiungere un nuovo tipo di firma non è sufficiente da solo: anche la chiave originale dell'account deve essere ritirata in modo che non possa aggirare quella nuova. Le modifiche [programmate per l'aggiornamento Bogotà](/roadmap/hegota/#other-scheduled-changes) sono progettate per renderlo possibile. Alcune app, come i protocolli DeFi e i ponti, potrebbero anche aver bisogno dei propri aggiornamenti di sicurezza.

### Proteggere la rete {#protecting-the-network}

I validatori passeranno a firme resistenti ai quanti. Queste sono molto più grandi di quelle odierne e i validatori firmano voti costantemente. Per mantenere la rete in funzione senza intoppi, i ricercatori stanno costruendo un modo per combinare molte firme in un'unica piccola prova che chiunque può verificare. Finché non sarà pronto, il piano prevede che [meno validatori votino alla volta](#timeline).

### Proteggere le reti di ridimensionamento {#protecting-scaling-networks}

Le reti [layer 2](/layer-2/) pubblicano dati su Ethereum in modo che chiunque possa verificarli. Il metodo che Ethereum usa per verificare quei dati, i [commitment KZG](/roadmap/danksharding/#what-is-kzg), potrebbe essere violato da un computer quantistico, quindi il piano è di sostituirlo. Ogni rete layer 2 dovrà anche aggiornare i propri sistemi, come i bridge e le chiavi di amministrazione.

## Quando avverranno i cambiamenti? {#timeline}

I cambiamenti arriveranno passo dopo passo, attraverso diversi aggiornamenti della rete. Gli aggiornamenti pianificati possono ancora cambiare prima di essere attivati.

Sono programmate due date:

- **7 gennaio 2027**: Una pausa temporanea sugli slashing degli attestatori ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)) entra in vigore sulla Mainnet alle 06:27:35 UTC. È una precauzione che impedisce l'uso di firme dei validatori falsificate per penalizzare molti validatori contemporaneamente. Gli operatori dei nodi e i validatori devono [aggiornare i loro client](/staking/#validator-notice) prima di allora.
- **26 gennaio 2027**: L'[aggiornamento Glamsterdam](/roadmap/glamsterdam/) è programmato per la Mainnet.

Gli aggiornamenti successivi a Glamsterdam non hanno date confermate. Forkcast prevede il primo trimestre del 2027 per Heze e Izar, ma si tratta di una stima di lavoro, non di una decisione. A partire dalla [chiamata degli sviluppatori principali del 29 dicembre 2026](https://forkcast.org/calls/acde/252/), l'ordine pianificato è:

- **Heze, con un aggiornamento complementare del livello di esecuzione (data aperta)**: I validatori e i costruttori di blocchi possono registrare chiavi resistenti ai computer quantistici, note come chiavi leanXMSS ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)). Questo prepara al passaggio, ma non cambia il modo in cui chiunque firma. Il fork complementare non ha ancora un nome.
- **Izar (data aperta)**: I validatori passano a firme resistenti ai computer quantistici. Gli sviluppatori principali [hanno programmato PQ Orbit per Izar](https://forkcast.org/calls/acdc/194/) il 22 dicembre 2026. PQ Orbit ([EIP-8558](https://eips.ethereum.org/EIPS/eip-8558)) è un design provvisorio, ed è ancora una bozza. Secondo tale bozza:
  - I validatori firmano con firme leanXMSS basate su hash, che non sono combinate in un'unica prova. Per mantenere i blocchi gestibili, solo i validatori più grandi e un campione a rotazione del resto votano in ogni [epoca](/glossary/#epoch).
  - Le chiavi dei validatori odierne (BLS) vengono disattivate. Per rimanere attivo, un validatore ha bisogno di una registrazione della chiave finalizzata o di un consolidamento valido in un altro validatore. Gli altri vengono fatti uscire. Il limite per la registrazione e le regole per la registrazione tardiva sono ancora aperti.
  - Il comitato di sincronizzazione, su cui i client leggeri fanno affidamento oggi, viene rimosso. Il suo sostituto non è stato deciso.
- **Bogotà (obiettivo di lavoro: fine del primo trimestre o inizio del secondo trimestre del 2027)**: Le transazioni frame ([EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)) consentono agli account di optare per firme resistenti ai computer quantistici. Gli account non vengono spostati automaticamente e i portafogli devono prima aggiungere il supporto. Gli sviluppatori principali hanno mantenuto questo obiettivo alla chiamata del 29 dicembre, ma non è una data confermata.

Alcuni lavori non sono ancora assegnati a un aggiornamento:

- **Combinare le firme**: Una volta che leanVM, il software che combina molte firme in un'unica prova, sarà pronto, l'obiettivo è che tutti i validatori votino di nuovo in ogni epoca. Il team che lo sta costruendo stima che leanVM sarà pronto entro la fine di luglio 2027, dopo la verifica formale e gli audit. Questa non è una data di aggiornamento.
- **Dati e firme degli utenti**: I ricercatori pianificano anche di sostituire i commitment KZG con commitment di dati basati su hash e di combinare le firme degli utenti. Questi potrebbero arrivare in aggiornamenti diversi.

**Cosa significa "prima metà del 2027"?** È l'[obiettivo che Ethlabs ha fissato](https://pq.ethereum.org/plan/) per la transizione post-quantistica di Ethereum. Non è una garanzia che ogni parte della rete sarà resistente ai computer quantistici entro quella data, e non è una scadenza per gli utenti dei portafogli. I portafogli e le app adotteranno i nuovi metodi gradualmente, a seconda di quando ciascuno aggiungerà il supporto.

## Cosa devono fare gli utenti? {#what-users-need-to-do}

**La maggior parte dei detentori non deve fare nulla oggi.** Continua a usare il tuo portafoglio come al solito. Sono previsti nuovi modi per proteggere un account, ma il supporto varierà a seconda del portafoglio. Segui gli annunci ufficiali del tuo portafoglio per scoprire cosa supporterà e quando.

Se detieni una quantità significativa di ETH, o detieni chiavi per altri, controlla le ultime linee guida qui sotto prima di cambiare la tua configurazione. Fai attenzione a qualsiasi cosa venduta come in grado di rendere il tuo account sicuro dai quanti ora.

**Non condividere mai la tua frase di recupero** con chiunque dica di poter rendere il tuo portafoglio sicuro dai quanti. È una truffa. Ignora chiunque ti chieda di "migrare" o "registrare" le chiavi del tuo portafoglio, o di inviare i tuoi ETH da qualche parte per aggiornarli.

<Card size="lg" title="Segui il lavoro post-quantistico di Ethereum" description="pq.ethereum.org traccia il piano, i progressi e la ricerca, con guide per detentori, sviluppatori, staker e team di infrastruttura." ctaLabel="Scopri cosa significa per te" href="https://pq.ethereum.org/for-you/" />

### Se gestisci un validatore {#validators}

Ci sono aggiornamenti dei client da installare prima del 7 gennaio e del 26 gennaio 2027: [controlla l'avviso per i validatori](/staking/#validator-notice).

La registrazione delle chiavi post-quantistiche non è ancora attiva, quindi non c'è nulla da registrare oggi. Secondo l'attuale bozza di Izar, un validatore avrebbe bisogno di una chiave registrata o di un consolidamento valido per rimanere attivo. [Vedi chi registra una chiave e cosa è ancora aperto](/roadmap/hegota/#registration).

### Se costruisci su Ethereum {#developers}

- **Controlla ogni punto in cui i tuoi contratti verificano le firme**, inclusi `ecrecover`, permessi e verificatori personalizzati. L'[EIP-8151](https://eips.ethereum.org/EIPS/eip-8151), pianificato per Bogotà, cambia il modo in cui `ecrecover` tratta gli account migrati e quanto costa, quindi non inoltrare un gas fisso di 3.000. Non copre i verificatori di firme personalizzati, che devi rivedere separatamente.
- **Testa i permessi dei token (EIP-2612) e le autorizzazioni di trasferimento (EIP-3009)** rispetto agli account migrati.
- **Se i tuoi contratti usano `SELFDESTRUCT`**, controlla la [regola pianificata per Bogotà](/roadmap/hegota/#selfdestruct). Secondo la bozza dell'EIP-8141, un account che invia una transazione frame e si distrugge manterrebbe il suo nonce, codice e archiviazione, mentre il suo saldo viene comunque trasferito. Altri usi continuerebbero a funzionare come fanno oggi.

[Guida completa per sviluppatori e team di infrastruttura](https://pq.ethereum.org/for-you/)

## Idee sbagliate comuni {#misconceptions}

- **"I computer quantistici possono già rubare cripto."** Nessun computer quantistico dimostrato pubblicamente può violare le firme che proteggono gli account Ethereum.
- **"I computer quantistici distruggeranno tutto Ethereum."** Solo una parte della sua crittografia è a rischio. Non è noto che le funzioni di hash utilizzate dai nuovi metodi di Ethereum possano essere violate dai computer quantistici.
- **"Tutti devono cambiare portafoglio entro la prima metà del 2027."** No. Questo è l'[obiettivo di Ethlabs per la transizione della rete](https://pq.ethereum.org/plan/), non una scadenza entro cui tutti i portafogli, le app o gli utenti devono effettuare il passaggio. [La maggior parte dei detentori non deve agire oggi](https://pq.ethereum.org/for-you/).
- **"Devo comprare un portafoglio o un token sicuro dai quanti."** Non c'è nulla che tu debba comprare. Diffida di chiunque ne venda uno.
- **"Dovrò spostare tutti i miei token su un nuovo indirizzo."** Non necessariamente. Le transazioni frame mirano a consentire agli account esistenti di cambiare il modo in cui sono protetti. Alcune opzioni, come certi smart account, usano un nuovo indirizzo, quindi controlla cosa supporta il tuo portafoglio.

## Domande frequenti {#faq}

<ExpandableCard title="Cosa succede ai portafogli inattivi?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

Questa è ancora una questione aperta. Alcuni account non vengono utilizzati da anni. I loro proprietari potrebbero non sapere di dover effettuare il passaggio, o potrebbero aver perso l'accesso. La comunità di Ethereum non ha ancora concordato come gestirli. Se controlli ancora un account inattivo, potresti essere in grado di passarlo ai nuovi metodi una volta che saranno disponibili e il tuo portafoglio li supporterà.

</ExpandableCard>

<ExpandableCard title="Alcuni account sono più esposti di altri?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

Sì. Un futuro computer quantistico avrebbe bisogno della chiave pubblica di un account per attaccarlo, e non tutti gli account ne hanno rivelata una.

Ricevere ETH non rivela la chiave pubblica di un normale account Ethereum. Solo il suo indirizzo è visibile. Inviare una transazione rivela la chiave pubblica onchain. Anche alcune firme offchain, come l'accesso a un'app o l'approvazione di un permesso per i token, possono rivelarla a chiunque veda la firma, anche se l'account non ha mai inviato una transazione.

Solo gli account le cui chiavi pubbliche non sono mai state rivelate hanno questa protezione extra. Non è una soluzione permanente, perché l'uso dell'account rivela la chiave.

</ExpandableCard>

<ExpandableCard title="Come saprò quando effettuare il passaggio?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

Segui gli annunci ufficiali del tuo portafoglio. Il supporto varierà e non tutti i portafogli lo aggiungeranno contemporaneamente. Puoi anche [seguire i progressi e le ultime linee guida su pq.ethereum.org](https://pq.ethereum.org/for-you/). Diffida di messaggi inaspettati che ti esortano ad agire rapidamente.

</ExpandableCard>

<ExpandableCard title="L'EIP-7702 rende il mio account sicuro dai quanti?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

Non da solo. Una delega EIP-7702 aggiunge il codice di uno smart contract al tuo account, ma la tua chiave originale lo controlla ancora. Un account sicuro dai quanti ha bisogno di un nuovo tipo di firma e di un modo per ritirare la vecchia chiave.

</ExpandableCard>

<ExpandableCard title="E per quanto riguarda i fondi nelle app DeFi, nei bridge o nelle reti layer 2?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

Il passaggio del tuo account protegge ciò che quell'account controlla. App, bridge e reti layer 2 hanno la propria sicurezza e la aggiorneranno separatamente. Segui gli annunci di ogni progetto per i suoi piani.

</ExpandableCard>

## Letture consigliate {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_: piani, progressi e ricerca sul lavoro post-quantistico di Ethereum
- [PQAI transition tracker](https://forkcast.org/pqai/) - _Forkcast_: stato degli aggiornamenti e delle proposte
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_: perché il lavoro sta avvenendo ora
- [Preparare Ethereum per l'IA avanzata](/roadmap/security/ai-resilience/): come Ethereum sta rafforzando il suo software e la sua crittografia contro i progressi dell'IA
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_: stime del computer quantistico necessario per violare le firme odierne
