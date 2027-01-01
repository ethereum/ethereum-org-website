---
title: Preparare Ethereum per l'IA avanzata
description: "Come i progressi dell'IA cambiano la sicurezza di Ethereum, cosa è a rischio e cosa no, e come il protocollo viene rafforzato in risposta."
lang: it
image: /images/roadmap/roadmap-security.png
alt: "Roadmap di Ethereum"
template: roadmap
summaryPoints:
  - Gli strumenti di IA ora trovano i bug del software più velocemente di quanto le persone possano esaminarli, e aiutano sia gli aggressori che i difensori
  - La risposta di Ethereum è il rafforzamento, attraverso una crittografia conservativa, la verifica formale e molti team indipendenti
  - L'IA e l'informatica quantistica non richiedono alla maggior parte dei detentori di ETH di fare nulla oggi
---

In pochi anni, i modelli di IA sono passati dal riuscire a malapena a finire una riga di codice al trovare vulnerabilità reali in alcuni dei software più revisionati al mondo. Per una rete costruita per proteggere valore per decenni, questo cambia il quadro della sicurezza. Questa pagina spiega cosa cambia l'IA per Ethereum, cosa non cambia e come il protocollo viene rafforzato in risposta.

La Fondazione Ethereum si sta preparando per l'IA avanzata e [la minaccia dei computer quantistici](/roadmap/security/quantum-resistance/) insieme, perché gran parte dello stesso lavoro affronta entrambe. L'obiettivo è un Ethereum "post-quantistico" e "post-IA": costruito per rimanere sicuro in un mondo con entrambi.

<ExpandableCard title="Oggi Ethereum è a rischio a causa dell'IA?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked is ethereum at risk from AI today?">

Nessuna tecnica di IA nota pubblicamente può violare le firme che proteggono gli account di Ethereum e la maggior parte dei detentori di ETH non deve fare nulla a causa dell'IA. Il rischio più vicino è nel software: l'IA sta rendendo i bug nel codice più facili da trovare, motivo per cui i team che costruiscono i client e le app di Ethereum stanno rafforzando il loro codice ora. I ricercatori si aspettano inoltre che l'IA acceleri la ricerca che potrebbe alla fine indebolire la matematica alla base delle firme odierne. È previsto che i validatori passino prima a firme sicure contro i computer quantistici. Fino a quando non lo faranno, le penalità automatiche per i voti contrastanti dei validatori sono sospese a partire dal 7 gennaio 2027, perché una singola firma di gruppo falsificata potrebbe essere utilizzata per penalizzare molti validatori contemporaneamente.&#x2060;<sup>[[12]](#further-reading)</sup>

</ExpandableCard>

## Cosa cambia l'IA {#what-ai-changes}

L'IA influisce sulla sicurezza di Ethereum in due modi diversi: accelera la ricerca di bug nel software e potrebbe accelerare la ricerca sulla matematica alla base della [crittografia](/glossary/#cryptography).

### Trovare bug nel software {#finding-bugs}

I modelli di IA stanno già trovando bug nel software in produzione più velocemente di quanto le persone possano esaminarli. La Fondazione Ethereum nota che questo include migliaia di bug nel kernel Linux, una delle basi di codice più esaminate al mondo.&#x2060;<sup>[[1]](#further-reading)</sup>

Tutto ciò che è costruito su Ethereum è software: i client che eseguono la rete, gli [smart contract](/glossary/#smart-contract) da cui sono costruite le app e i portafogli che le persone usano. Gli stessi strumenti che aiutano gli aggressori a trovare una falla aiutano anche i difensori. Ciò che conta è chi ci arriva prima e quanto velocemente la falla viene risolta.

### Indebolire la matematica alla base della crittografia {#weakening-the-math}

La crittografia si basa su problemi matematici che si ritiene siano molto difficili da risolvere. Le firme di Ethereum, ad esempio, si basano su problemi che coinvolgono le curve ellittiche. I modelli di IA stanno iniziando a migliorare algoritmi che hanno resistito per decenni e i ricercatori della Fondazione Ethereum non si aspettano che la matematica alla base della crittografia faccia eccezione.&#x2060;<sup>[[1]](#further-reading)</sup>

Questo non significa che l'IA violerà la crittografia di Ethereum. Come dicono i ricercatori della Fondazione Ethereum:

> Questo non implica immediatamente che l'IA possa o voglia violare le ipotesi di difficoltà su cui si basa la nostra crittografia.

Ma aggiunge incertezza su quanto a lungo reggeranno le ipotesi di oggi. A differenza di un attacco quantistico, un algoritmo migliore non avrebbe bisogno di nuovi tipi di hardware: potrebbe essere eseguito sui computer non quantistici di oggi non appena qualcuno lo trovasse.

Le ipotesi crittografiche possono anche indebolirsi improvvisamente. Nel dicembre 2026, i ricercatori della Fondazione Ethereum hanno avvertito che BN254, una curva ellittica utilizzata da alcune app per la privacy e sistemi di prova a conoscenza zero, "dovrebbe ora essere considerata insicura, anche contro aggressori classici, non quantistici."&#x2060;<sup>[[2]](#further-reading)</sup> L'avvertimento non specificava come fosse stata scoperta la vulnerabilità. È arrivato pochi giorni dopo che le agenzie di sicurezza statunitensi hanno dichiarato che le aziende di IA avevano divulgato scoperte che interessavano parte della crittografia in uso, pur valutando l'assenza di una minaccia immediata e diffusa.&#x2060;<sup>[[3]](#further-reading)</sup> L'avvertimento non influisce sulla sicurezza del consenso di Ethereum o degli account ordinari, e per gli ETH e i token nei portafogli ordinari non è necessaria alcuna azione. Le persone che utilizzano app basate su BN254 dovrebbero seguire le indicazioni di tali app.

## Come sta rispondendo Ethereum {#how-ethereum-is-responding}

La risposta di Ethereum all'IA non è una singola funzionalità. È un impegno al **rafforzamento**: rendere ogni livello più difficile da violare, anche per un aggressore con strumenti molto migliori.

### Crittografia conservativa {#conservative-cryptography}

La Fondazione Ethereum sta sostenendo il passaggio alla **crittografia basata su hash**, che si affida ad alcune delle matematiche più conservative e ben studiate disponibili. Ethereum dipende già dalla sicurezza delle funzioni di hash. I nuovi schemi di firma necessitano ancora di un'attenta revisione su come utilizzano tali funzioni e su come vengono implementati. I ricercatori della Fondazione Ethereum raccomandano la famiglia di funzioni di hash Keccak per tutto questo lavoro, incluso Keccak-256, la funzione di hash che Ethereum utilizza fin dal lancio, perché Keccak ha resistito ad anni di tentativi di violazione e ha ancora un ampio margine di sicurezza.&#x2060;<sup>[[4]](#further-reading)</sup>

La stessa mossa protegge dai computer quantistici, motivo per cui le due minacce condividono un unico piano. Le firme dei validatori, gli account utente e i dati che i [rollup](/glossary/#rollups) pubblicano passerebbero tutti a questo sistema, sebbene quale schema di firma utilizzeranno gli account sia ancora in fase di decisione. [Come Ethereum si sta preparando per i computer quantistici](/roadmap/security/quantum-resistance/#the-plan) spiega ogni parte in modo più dettagliato.

### Verifica formale {#formal-verification}

I test possono dimostrare che il codice funziona nei casi che qualcuno ha pensato di testare. La **verifica formale** va oltre: utilizza prove matematiche per dimostrare che il codice si comporta esattamente come indicato nelle sue specifiche, il che può escludere intere classi di bug coperte dalle specifiche e dalle prove. Questo conta di più quando gli aggressori possono cercare bug alla velocità della macchina.

I ricercatori di Ethereum vogliono che i componenti principali siano verificati formalmente. EthLib ne è un esempio: una libreria dei blocchi costitutivi di Ethereum, dalle funzioni di hash e le firme alle regole del consenso, con prove controllate dalla macchina.&#x2060;<sup>[[5]](#further-reading)</sup> La Fondazione Ethereum supporta anche la verifica formale delle zkEVM, i sistemi che provano che le transazioni di Ethereum sono state eseguite correttamente, insieme ai sistemi di prova su cui si basano.&#x2060;<sup>[[6]](#further-reading)</sup>

### La sicurezza prima delle funzionalità {#security-before-features}

La Fondazione Ethereum ha raddoppiato le dimensioni del suo team di sicurezza del protocollo e ha ritirato una delle sue proposte dall'[aggiornamento Hegotá](/roadmap/hegota/) originariamente pianificato per liberare tempo ingegneristico per il rafforzamento.&#x2060;<sup>[[1]](#further-reading)</sup> Nel dicembre 2026, ha reso la sicurezza post-quantistica e dell'IA la massima priorità per tutto il suo personale, "anche a scapito dei progressi su altre roadmap".&#x2060;<sup>[[7]](#further-reading)</sup>

Un protocollo più semplice offre anche agli aggressori meno materiale su cui lavorare. [Semplificare Ethereum](/roadmap/security/#simpler-and-more-efficient-protocol) e rimuovere il debito tecnico fa parte dello stesso sforzo.

### Molti team indipendenti {#independent-teams}

Ethereum funziona su [diversi client creati in modo indipendente](/developers/docs/nodes-and-clients/client-diversity/), il che aiuta a limitare i danni che un bug in uno qualsiasi di essi può causare. Il [programma di bug bounty](/bug-bounty/) ricompensa chiunque trovi un problema e lo segnali in modo responsabile, e gli strumenti di IA possono aiutare ciascuno di questi team a trovare e risolvere i problemi più velocemente.

## Cosa significa questo per te {#what-this-means-for-you}

- **Se detieni ETH:** la maggior parte dei detentori non deve fare nulla oggi a causa di queste minacce. Se un aggiornamento successivo ti offrirà nuovi modi per proteggere il tuo account, il supporto varierà a seconda del portafoglio, quindi segui gli annunci ufficiali del tuo portafoglio. **Nessun aggiornamento ti richiederà mai di inviare i tuoi ETH a qualcuno o di condividere la tua frase di recupero.** Aspettati che i truffatori usino i titoli sull'IA e sulla crittografia violata per creare panico.
- **Se esegui un validatore:** mantieni aggiornato il software del tuo client e [controlla l'avviso attuale per i validatori](/staking/#validator-notice).
- **L'IA ha cambiato anche le truffe.** Video deepfake, voci clonate e chatbot IA che rimandano a siti web falsi sono tutti in uso oggi. [Scopri come individuare le truffe cripto](/security/scams/).
- **Se permetti agli agenti IA di usare il tuo portafoglio:** dai loro un account separato con solo i fondi di cui hanno bisogno e imposta limiti di spesa. [Scopri come gestire approvazioni e deleghe](/security/ethereum/#manage-approvals-permits-and-delegations).
- **Se costruisci su Ethereum:** presumi che gli aggressori abbiano strumenti di IA in grado di leggere il tuo codice più velocemente di qualsiasi essere umano. Usa audit, metodi formali e bug bounty, e usa gli stessi strumenti di IA per cercare problemi prima che lo facciano gli aggressori. Se la tua app, rollup o ponte si basa su prove BN254, riesamina le sue difese ora.

## Cronologia {#timeline}

La resilienza all'IA condivide la sua cronologia con il [passaggio alla crittografia sicura contro i computer quantistici](/roadmap/security/quantum-resistance/#timeline). Questi sono obiettivi per la rete, non impegni o scadenze per gli utenti dei portafogli, e potrebbero subire variazioni.

- **Heze, poi Izar (date da definire):** Heze e un aggiornamento complementare del livello di esecuzione consentono ai validatori di registrare chiavi resistenti ai computer quantistici. È previsto che Izar faccia passare i validatori a queste chiavi&#x2060;<sup>[[11]](#further-reading)</sup>
- **Bogotà (obiettivo di lavoro: fine del primo trimestre o inizio del secondo trimestre del 2027):** è previsto che questo aggiornamento consenta agli account di optare per firme resistenti ai computer quantistici. Gli sviluppatori principali hanno mantenuto questo obiettivo il 29 dicembre 2026, ma non è una data confermata&#x2060;<sup>[[11]](#further-reading)</sup>
- **Prima metà del 2027 (obiettivo di Ethlabs):** l'obiettivo fissato da Ethlabs l'8 dicembre 2026 per un livello di base di Ethereum post-quantistico e resiliente all'IA. Ciò non significa che ogni portafoglio, app e rete layer 2 sarà passata entro quella data&#x2060;<sup>[[8]](#further-reading)</sup>

<LinkWithArrow href="https://pq.ethereum.org/plan/">Scopri le ultime novità sul piano post-quantistico di Ethereum</LinkWithArrow>

## Domande frequenti {#faq}

<ExpandableCard title="L'IA può violare la crittografia di Ethereum?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked can AI break ethereum's cryptography?">

Non per quanto sia stato dimostrato finora. Nessuna tecnica di IA è nota pubblicamente per violare le firme che proteggono gli account e i validatori di Ethereum, e molti ricercatori considerano improbabile una violazione improvvisa. Si stanno preparando comunque, perché un algoritmo migliore potrebbe apparire in qualsiasi momento. Passare a una crittografia conservativa basata su hash riduce questo rischio.

</ExpandableCard>

<ExpandableCard title="Perché l'IA e l'informatica quantistica sono trattate come un unico problema?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked why are AI and quantum treated as one problem?">

Entrambe potrebbero indebolire la matematica su cui si basano le firme di oggi, e sostituire la crittografia a curva ellittica con la crittografia basata su hash risolve il problema per entrambe. Trattarle come un unico programma evita due migrazioni separate. Il lato software della minaccia dell'IA ha bisogno della sua risposta: rafforzamento e verifica formale. Alcuni ricercatori vedono i due obiettivi come separati piuttosto che complementari, e sottolineano che riscrivere il software client per la nuova crittografia aggiunge nuovo codice da proteggere.&#x2060;<sup>[[9]](#further-reading)</sup>

</ExpandableCard>

<ExpandableCard title="&quot;Post-IA&quot; significa che Ethereum è al sicuro da qualsiasi IA futura?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked does post-AI mean safe from any future AI?">

No. "Post-IA" è un obiettivo, non una garanzia. I ricercatori di Ethlabs dietro il piano del 2027 lo descrivono come una crittografia che si basa sul minor numero possibile di ipotesi e un software client rafforzato contro i modelli di IA che trovano bug su larga scala.&#x2060;<sup>[[10]](#further-reading)</sup> Nessun sistema può essere certificato sicuro contro ogni capacità futura. L'obiettivo è rendere Ethereum il più difficile possibile da violare e continuare a migliorarlo.

</ExpandableCard>

## Letture di approfondimento {#further-reading}

1. [PQAI #0: Preparare Ethereum per un mondo post-quantistico e post-IA](https://blog.ethereum.org/2026/11/23/pqai-0) - _Fondazione Ethereum_
2. [Un avviso di sicurezza sulla curva BN254](https://blog.ethereum.org/2026/12/06/bn254-security-warning) - _Fondazione Ethereum_
3. [Dichiarazione congiunta sui recenti progressi nelle capacità crittografiche e di sicurezza informatica](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) - _CISA, NSA e ONCD_
4. [PQAI #1: Un hash per domarli tutti: Keccak-256 per l'era post-quantistica e post-IA di Ethereum](https://blog.ethereum.org/2026/11/24/pqai-1) - _Fondazione Ethereum_
5. [EthLib: primitive di Ethereum verificate formalmente](https://github.com/ethereum/EthLib) - _GitHub_
6. [Progetto zkEVM verificato](https://verified-zkevm.org/) - _Fondazione Ethereum_
7. [PQAI #2: Modalità di guerra crittografica](https://blog.ethereum.org/2026/12/08/pqai-2) - _Fondazione Ethereum_
8. [Il piano post-quantistico di Ethereum](https://pq.ethereum.org/plan/) - _Fondazione Ethereum_
9. [Pensieri iniziali su pqai27](https://hackmd.io/@mikeneuder/thoughts-on-pqai27) - _Mike Neuder_
10. [Una visione di Ethlabs sulle cronologie post-quantistiche e post-IA](https://ethereum-magicians.org/t/an-ethlabs-view-on-post-quantum-and-post-ai-timelines-pqai27/30351) - _Ethlabs_
11. [All Core Devs Execution call #252, 29 dicembre 2026](https://forkcast.org/calls/acde/252/) - _Forkcast_
12. [Aggiornamento del livello di consenso per il 7 gennaio 2027: sospensione temporanea degli slashing automatici degli attestatori](https://blog.ethereum.org/2026/12/29/cl-upgrade-jan727) - _Fondazione Ethereum_

- [Preparare Ethereum per i computer quantistici](/roadmap/security/quantum-resistance/)
- [Perché la sicurezza è importante](/security/)
