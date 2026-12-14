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
<AlertTitle size="lg">I tuoi ETH sono al sicuro oggi. La maggior parte dei detentori non deve ancora fare nulla.</AlertTitle>
<AlertDescription>

Nessun computer quantistico dimostrato pubblicamente può violare la crittografia di Ethereum. Macchine più potenti potrebbero un giorno violarne una parte, quindi Ethereum si sta preparando con largo anticipo.

A partire da dicembre 2026, l'[obiettivo nella roadmap post-quantistica di Ethereum](https://pq.ethereum.org/plan/) è la prima metà del 2027 per le transazioni resistenti ai quanti sulla Mainnet. Questo è un obiettivo, non una data fissa. Portafogli, app e utenti passeranno ai nuovi metodi successivamente.

</AlertDescription>
</AlertContent>
</Alert>

## Perché la resistenza ai quanti è importante? {#why-quantum-resistance-matters}

Ethereum usa la crittografia per dimostrare chi possiede cosa. Quando invii una transazione, il tuo portafoglio la firma con una chiave segreta. Chiunque può verificare la firma, ma solo il proprietario della chiave può crearla. I [validatori](/glossary/#validator), i computer che proteggono Ethereum, firmano i loro voti sui nuovi blocchi allo stesso modo.

Un computer quantistico abbastanza potente potrebbe ricavare una chiave segreta da informazioni pubbliche e falsificare queste firme. I computer quantistici di oggi sono troppo piccoli e commettono troppi errori per farlo. Nessuno sa quando esisterà una macchina capace, ma [le stime della ricerca sulla macchina necessaria per violare le firme odierne](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) continuano a ridursi.

Aggiornare in anticipo è come cambiare le serrature prima che qualcuno abbia una chiave adatta. Dà a Ethereum il tempo di progettare, testare e implementare nuovi metodi di sicurezza con attenzione, invece di affrettare un cambiamento sotto pressione.

## Come si sta preparando Ethereum? {#the-plan}

Ethereum prevede di sostituire le parti a rischio con metodi basati su funzioni di hash. Questo è un tipo di crittografia che Ethereum usa già e che non è noto possa essere violato dai computer quantistici. Il lavoro copre tre aree.

### Proteggere gli account {#protecting-accounts}

Un aggiornamento pianificato consentirà ai portafogli di aggiungere nuovi tipi di firme, incluse quelle resistenti ai quanti. L'obiettivo è farti mantenere il tuo account esistente e cambiare il modo in cui è protetto, invece di spostare ogni token su un nuovo indirizzo. Anche alcune app, come i protocolli DeFi e i bridge, potrebbero aver bisogno dei propri aggiornamenti di sicurezza.

### Proteggere la rete {#protecting-the-network}

I validatori passeranno a firme resistenti ai quanti. Queste sono molto più grandi di quelle odierne e i validatori firmano voti costantemente. Per mantenere la rete in funzione senza intoppi, i ricercatori stanno costruendo un modo per combinare molte firme in un'unica piccola prova che chiunque può verificare.

### Proteggere le reti di ridimensionamento {#protecting-scaling-networks}

Le reti [layer 2](/layer-2/) pubblicano dati su Ethereum in modo che chiunque possa verificarli. Il metodo che Ethereum usa per verificare quei dati potrebbe essere violato da un computer quantistico, quindi verrà sostituito. Ogni rete layer 2 dovrà anche aggiornare i propri sistemi, come i bridge e le chiavi di amministrazione.

## Quando avverranno i cambiamenti? {#timeline}

I cambiamenti arriveranno passo dopo passo, attraverso diversi aggiornamenti della rete. Gli aggiornamenti pianificati possono ancora cambiare prima di essere attivati.

A partire da dicembre 2026, la [roadmap post-quantistica di Ethereum](https://pq.ethereum.org/plan/) stabilisce questi passaggi:

- **Ora**: I ricercatori e diversi team indipendenti stanno costruendo e testando i nuovi metodi sulle reti di prova.
- **Primo trimestre del 2027 (pianificato)**: Il primo passo, che consente ai portafogli di adottare nuovi tipi di firma, è programmato per l'[aggiornamento della rete Hegotá](/roadmap/hegota/).
- **Prima metà del 2027 (obiettivo)**: Transazioni resistenti ai quanti sulla Mainnet, con l'aggiornamento per i validatori pronto a seguire.
- **Successivamente**: Portafogli, app e utenti passano ai nuovi metodi. Questo richiederà tempo e non c'è una data fissa.

Nessuno di questi aggiornamenti ha ancora una data confermata. Controlla la roadmap per le ultime novità.

## Cosa devono fare gli utenti? {#what-users-need-to-do}

**La maggior parte dei detentori non deve fare nulla oggi.** Continua a usare il tuo portafoglio come al solito. Quando i nuovi metodi saranno pronti, ci si aspetta che i fornitori di portafogli spieghino come effettuare il passaggio.

Se detieni una quantità significativa di ETH, o detieni chiavi per altri, controlla le ultime linee guida qui sotto prima di cambiare la tua configurazione. Fai attenzione a qualsiasi cosa venduta come in grado di rendere il tuo account sicuro dai quanti ora.

**Non condividere mai la tua frase di recupero** con chiunque dica di poter rendere il tuo portafoglio sicuro dai quanti. È una truffa. Ignora chiunque ti chieda di "migrare" o "registrare" le chiavi del tuo portafoglio, o di inviare i tuoi ETH da qualche parte per aggiornarli.

<Card size="lg" title="Segui il lavoro post-quantistico di Ethereum" description="pq.ethereum.org traccia il piano, i progressi e la ricerca, con guide per detentori, sviluppatori, staker e team di infrastruttura." ctaLabel="Scopri cosa significa per te" href="https://pq.ethereum.org/for-you/" />

## Idee sbagliate comuni {#misconceptions}

- **"I computer quantistici possono già rubare cripto."** Nessun computer quantistico dimostrato pubblicamente può violare le firme che proteggono gli account Ethereum.
- **"I computer quantistici distruggeranno tutto Ethereum."** Solo una parte della sua crittografia è a rischio. Non è noto che le funzioni di hash utilizzate dai nuovi metodi di Ethereum possano essere violate dai computer quantistici.
- **"Ethereum sarà completamente resistente ai quanti nella prima metà del 2027."** Questo è l'obiettivo attuale per gli aggiornamenti della rete, non una data fissa. Portafogli, app e utenti effettueranno il passaggio successivamente.
- **"Devo comprare un portafoglio o un token sicuro dai quanti."** Non c'è nulla che tu debba comprare. Diffida di chiunque ne venda uno.
- **"Dovrò spostare tutti i miei token su un nuovo indirizzo."** Il piano è di farti mantenere il tuo account e cambiare il modo in cui è protetto.

## Domande frequenti {#faq}

<ExpandableCard title="Cosa succede ai portafogli inattivi?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

Questa è ancora una questione aperta. Alcuni account non vengono utilizzati da anni. I loro proprietari potrebbero non sapere di dover effettuare il passaggio, o potrebbero aver perso l'accesso. La comunità di Ethereum non ha ancora concordato come gestirli. Se hai un account inattivo che controlli ancora, sarai in grado di passarlo ai nuovi metodi una volta che saranno disponibili.

</ExpandableCard>

<ExpandableCard title="Alcuni account sono più esposti di altri?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

Sì, leggermente. Quando un account invia la sua prima transazione, la sua chiave pubblica diventa visibile onchain. Un futuro computer quantistico avrebbe bisogno di quella chiave pubblica per attaccare l'account. Gli account che hanno solo ricevuto fondi e non hanno mai avuto una firma pubblicata onchain (come un permesso per i token), mostrano solo il loro indirizzo, il che offre una protezione extra. Tale protezione termina la prima volta che l'account invia una transazione. Tutti gli account dovrebbero comunque passare ai nuovi metodi una volta che saranno disponibili.

</ExpandableCard>

<ExpandableCard title="Come saprò quando effettuare il passaggio?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

Ci si aspetta che il tuo fornitore di portafoglio ti avvisi una volta che i nuovi metodi saranno disponibili. Puoi anche [seguire i progressi e le ultime linee guida su pq.ethereum.org](https://pq.ethereum.org/for-you/). Diffida di messaggi inaspettati che ti esortano ad agire rapidamente.

</ExpandableCard>

<ExpandableCard title="L'EIP-7702 rende il mio account sicuro dai quanti?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

Non da solo. Una delega EIP-7702 aggiunge il codice di uno smart contract al tuo account, ma la tua chiave originale lo controlla ancora. Un account sicuro dai quanti ha bisogno di un nuovo tipo di firma e di un modo per ritirare la vecchia chiave.

</ExpandableCard>

<ExpandableCard title="E per quanto riguarda i fondi nelle app DeFi, nei bridge o nelle reti layer 2?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

Il passaggio del tuo account protegge ciò che quell'account controlla. App, bridge e reti layer 2 hanno la propria sicurezza e la aggiorneranno separatamente. Segui gli annunci di ogni progetto per i suoi piani.

</ExpandableCard>

## Letture consigliate {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_: piani, progressi e ricerca sul lavoro post-quantistico di Ethereum
- [PQAI transition tracker](https://forkcast.org/pqai/) - _Forkcast_: stato in tempo reale di ogni aggiornamento e proposta pianificati
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_: perché il lavoro sta avvenendo ora
- [Preparare Ethereum per l'IA avanzata](/roadmap/security/ai-resilience/): come Ethereum sta rafforzando il suo software e la sua crittografia contro i progressi dell'IA
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_: stime del computer quantistico necessario per violare le firme odierne
