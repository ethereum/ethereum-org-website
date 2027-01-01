---
title: "Un Ethereum più sicuro"
description: La roadmap di Ethereum rafforza oggi la produzione di blocchi e la resistenza alla censura, preparando al contempo il protocollo per i computer quantistici, i progressi dell'IA e decenni di funzionamento affidabile.
lang: it
image: /images/roadmap/roadmap-security.png
alt: Roadmap di Ethereum
template: roadmap
summaryPoints:
  - Gli aggiornamenti di rafforzamento a breve termine, come la separazione proponente-costruttore (PBS) integrata e le liste di inclusione, sono in fase di sviluppo attivo
  - I ricercatori stanno preparando la crittografia e il software di Ethereum per i computer quantistici e i progressi dell'IA
  - La semplificazione del protocollo rimuove la complessità e riduce la superficie di attacco di Ethereum
---

Ethereum è già una piattaforma di [smart contract](/glossary/#smart-contract) molto sicura e decentralizzata. La roadmap mira a mantenerla tale per decenni **rafforzando la rete oggi e preparandosi a minacce che potrebbero presentarsi solo tra anni**. Gli aggiornamenti a breve termine sono tracciati su [forkcast.org](https://forkcast.org), mentre la bozza della roadmap a lungo termine è pubblicata su [strawmap.org](https://strawmap.org).

<ExpandableCard title="Ethereum è sicuro oggi?" eventCategory="/roadmap/security" eventName="clicked is ethereum secure today?">

Sì. Ethereum funziona ininterrottamente dal 2015 senza tempi di inattività. I miglioramenti descritti in questa pagina rendono una rete già sicura più difficile da attaccare, censurare o interrompere.

</ExpandableCard>

## Costruzione di blocchi trustless {#trustless-block-building}

Oggi la maggior parte dei blocchi di Ethereum viene assemblata attraverso una divisione del lavoro: costruttori di blocchi specializzati costruiscono il blocco di maggior valore possibile e il [validatore](/glossary/#validator) di turno propone l'offerta migliore. Questo impedisce che la costruzione professionale di blocchi concentri lo [stake](/glossary/#staking) tra i grandi operatori, ma dal 2022 si basa su software fuori dal protocollo che la rete non può verificare.

**La separazione proponente-costruttore integrata (ePBS, o EIP-7732)** sposta questa divisione nel protocollo, eliminando la necessità di fidarsi dei relay, gli intermediari di terze parti che attualmente passano i blocchi tra costruttori e validatori. L'ePBS fa parte dell'aggiornamento [Glamsterdam](/roadmap/glamsterdam/), che è attivo sulla testnet Sepolia dal 6 ottobre 2026 e sulla [testnet Hoodi](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule) dal 15 dicembre 2026. [L'attivazione sulla Mainnet è programmata per il 26 gennaio 2027](https://forkcast.org/upgrade/glamsterdam).

<ButtonLink variant="outline" href="/roadmap/pbs/">Maggiori informazioni sulla separazione proponente-costruttore (PBS)</ButtonLink>

## Resistenza alla censura {#censorship-resistance}

Una rete resistente alla censura significa che nessuno può impedire a una transazione valida di raggiungere la catena. Le **liste di inclusione applicate alla scelta del fork (FOCIL, o EIP-7805)** danno a molti validatori voce in capitolo su ciò che un blocco deve includere: pubblicano liste di transazioni in sospeso che il costruttore di blocchi è tenuto a includere. Nessun singolo attore può escludere silenziosamente la tua transazione.

FOCIL era stato proposto per [Hegotá](/roadmap/hegota/#focil), l'aggiornamento combinato originariamente previsto dopo Glamsterdam, ma gli sviluppatori principali [lo hanno rifiutato per Hegotá il 10 dicembre 2026](https://forkcast.org/calls/acdc/193/). La ricerca sulle mempool crittografate, che nasconderebbero il contenuto delle transazioni in attesa fino alla loro inclusione sicura in un blocco, continua.

## Definitività più rapida {#faster-finality}

Per gli utenti, la [definitività](/glossary/#finality) è il momento in cui una transazione diventa permanente, quando invertirla richiederebbe a un utente malintenzionato di controllare un'enorme quantità di ETH in staking. Oggi la definitività richiede circa 15 minuti e **i ricercatori vogliono ridurla drasticamente**. La ricerca ha esplorato diversi design, tra cui la definitività a singolo slot, la definitività a tre slot e Minimmit, un protocollo in cui un blocco può essere finalizzato dopo un singolo round di voto. A settembre 2026, il cluster EF Protocol ha nominato il ["consenso disaccoppiato"](https://blog.ethereum.org/2026/09/07/protocol-priorities#fast-finality), che separa la definitività dalla produzione dei blocchi, come direzione di design per una definitività più rapida. Da allora la sicurezza post-quantistica ha assunto la priorità: a dicembre 2026, gli sviluppatori principali [hanno escluso il consenso disaccoppiato a breve termine](https://forkcast.org/calls/acdc/193/) e [hanno scelto una modifica post-quantistica provvisoria al modo in cui i validatori votano](https://forkcast.org/calls/acdc/194/) come caratteristica principale dell'imminente aggiornamento Izar. La definitività in pochi secondi rimane un obiettivo a lungo termine sulla [strawmap](https://strawmap.org/), e nessun aggiornamento per accelerare la definitività è stato programmato.

Come precauzione contro le firme dei validatori falsificate, le penalizzazioni automatiche (slashing) per i validatori che firmano voti contrastanti sono programmate per essere messe in pausa sulla Mainnet dal 7 gennaio 2027 fino a quando l'[aggiornamento Izar](/roadmap/security/quantum-resistance/#timeline) non sposterà i validatori verso firme quantum-safe ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)). La quantità di ETH in staking necessaria per finalizzare blocchi contrastanti non cambia. I validatori possono ancora perdere lo stake se propongono due blocchi diversi per lo stesso slot, e la community può ancora penalizzare un utente malintenzionato attraverso un aggiornamento coordinato se è d'accordo. [I validatori devono aggiornare i loro client](/staking/#validator-notice) prima del 7 gennaio 2027.

<ButtonLink variant="outline" href="/roadmap/single-slot-finality/">Maggiori informazioni sulla ricerca per una definitività più rapida</ButtonLink>

## Validatori resilienti {#resilient-validators}

Un validatore è solitamente una singola macchina che detiene una chiave di firma. La **tecnologia dei validatori distribuiti (DVT)** sostituisce quella singola macchina con un comitato di macchine che condividono la chiave e firmano insieme, in modo che il guasto di un computer o il furto di una chiave non metta fuori uso il validatore. La DVT è attiva in produzione e utilizzata dagli operatori di staking su larga scala. A gennaio 2026, Vitalik Buterin ha proposto una variante semplificata a livello di protocollo chiamata DVT-lite; si tratta di una proposta iniziale senza alcun fork programmato.

La rete si protegge anche attraverso la [diversità dei client](/developers/docs/nodes-and-clients/client-diversity/): Ethereum viene eseguito su diverse implementazioni software create in modo indipendente, in modo che un bug in un client lasci in piedi il resto della rete.

Due precedenti idee di ricerca, view-merge e l'[elezione segreta del leader](/roadmap/secret-leader-election/), non sono più elementi attivi della roadmap.

<ButtonLink variant="outline" href="/staking/dvt/">Maggiori informazioni sulla tecnologia dei validatori distribuiti</ButtonLink>

## Resistenza quantistica {#quantum-resistance}

Ethereum utilizza la [crittografia](/glossary/#cryptography) per mantenere sicura la rete e proteggere i fondi degli utenti. Alla fine, alcuni di questi metodi crittografici saranno **vulnerabili ai computer quantistici**, che possono risolvere specifici problemi matematici in modo esponenzialmente più veloce rispetto alle macchine classiche.

**Oggi nessun computer quantistico può violare la crittografia di Ethereum.** L'hardware necessario non esiste ancora su larga scala. Ma recenti ricerche suggeriscono che il divario si sta colmando più velocemente del previsto. A marzo 2026, Google Quantum AI ha pubblicato un documento in cui si stima che la violazione della crittografia a curva ellittica a 256 bit (il tipo utilizzato da Ethereum per le firme degli account) potrebbe richiedere circa 1.200 qubit logici, circa 20 volte meno rispetto alle stime precedenti.

Le transizioni crittografiche richiedono anni per essere pianificate ed eseguite in sicurezza, quindi la preparazione sta avvenendo ora, molto prima che l'hardware esista. Sono state identificate quattro aree che richiedono aggiornamenti post-quantistici: le firme di consenso dei validatori (BLS), gli schemi di commitment utilizzati per la disponibilità dei dati (KZG), le firme degli account (ECDSA) e i sistemi di prova a conoscenza zero (ZK-proof) utilizzati dai [rollup](/glossary/#rollups).

La Fondazione Ethereum ha formato un **team per la sicurezza post-quantistica** dedicato a gennaio 2026 e il suo lavoro è tracciato pubblicamente su [pq.ethereum.org](https://pq.ethereum.org). Il lavoro attivo include firme dei validatori basate su hash (leanXMSS) abbinate a una zkVM minima (leanVM) che aggrega in modo efficiente le firme più grandi sicure dal punto di vista quantistico e, a partire da dicembre 2026, diverse reti di test post-quantistiche.

[Le Transazioni Frame (EIP-8141)](https://eips.ethereum.org/EIPS/eip-8141) sono [programmate per l'aggiornamento previsto Bogotà](/roadmap/hegota/#frame-transactions). Permetterebbero agli account di scegliere come verificare le transazioni attraverso l'[astrazione dell'account](/roadmap/account-abstraction/) nativa, offrendo ai portafogli un percorso per adottare firme sicure dal punto di vista quantistico. Questo è un passo, non una migrazione a livello di rete.

È previsto che i validatori siano i primi. Con Heze e un aggiornamento complementare del livello di esecuzione, possono registrare nuove chiavi. In Izar, passerebbero a firme resistenti ai computer quantistici. Nessuno dei due aggiornamenti ha una data confermata. Le modifiche opt-in per gli account seguiranno in Bogotà, a cui gli sviluppatori principali stanno lavorando per la fine del primo trimestre o l'inizio del secondo trimestre del 2027. Anche questa non è una data confermata. [Consulta la cronologia post-quantistica completa](/roadmap/security/quantum-resistance/#timeline).

Ethlabs ha fissato un [obiettivo per la prima metà del 2027](https://pq.ethereum.org/plan/) per la transizione più ampia. Non è una scadenza per gli utenti dei portafogli, e i portafogli, le app e le reti [layer 2](/layer-2/) adotteranno i nuovi metodi al proprio ritmo.

<ExpandableCard title="I computer quantistici possono rubare i miei ETH oggi?" eventCategory="/roadmap/security" eventName="clicked can quantum computers steal my ETH today?">

No. Nessun computer quantistico oggi può violare la crittografia di Ethereum. Nessuno sa quando esisterà una macchina in grado di farlo, quindi Ethereum si sta preparando con largo anticipo. Per ora, la maggior parte dei detentori di ETH non deve fare nulla a causa dell'informatica quantistica. Sono previsti nuovi modi per proteggere gli account, ma il supporto varierà a seconda del portafoglio, quindi segui gli annunci ufficiali del tuo portafoglio. Se detieni una quantità significativa di ETH o detieni chiavi per altri, [consulta le ultime linee guida post-quantistiche su cosa fare ora](https://pq.ethereum.org/for-you/).

</ExpandableCard>

<ButtonLink variant="outline" href="/roadmap/security/quantum-resistance/">Maggiori informazioni sulla resistenza quantistica</ButtonLink>

## Resilienza all'IA {#ai-resilience}

I modelli di IA ora trovano bug nel software in produzione più velocemente di quanto le persone possano esaminarli e stanno iniziando a migliorare algoritmi vecchi di decenni. Questo mette sotto pressione sia il software di Ethereum che la matematica alla base della sua crittografia. A differenza di un attacco quantistico, un algoritmo migliore non avrebbe bisogno di nuovi tipi di hardware.

**Nessuna tecnica di IA pubblicamente nota può violare le firme di Ethereum oggi.** Ma la Fondazione Ethereum ora tratta l'IA come la più urgente delle due minacce e, a dicembre 2026, ha reso la sicurezza post-quantistica e dell'IA la massima priorità per tutto il suo personale. La risposta è il rafforzamento: un passaggio a una crittografia conservativa basata su hash, la verifica formale dei componenti principali e molti team di client indipendenti, in modo che un bug in uno non metta fuori uso la rete.

<ButtonLink variant="outline" href="/roadmap/security/ai-resilience/">Maggiori informazioni sulla resilienza all'IA</ButtonLink>

## Protocollo più semplice e più efficiente {#simpler-and-more-efficient-protocol}

La complessità crea opportunità per bug e vulnerabilità. Parte della roadmap si concentra sulla **semplificazione di Ethereum e sulla rimozione del debito tecnico**, in modo che il protocollo sia più facile da mantenere, controllare e comprendere. Un protocollo più semplice offre inoltre agli aggressori una superficie minore da sondare.

Rilasciati finora:

- **[Pectra (maggio 2025)](/roadmap/pectra/)**: ha introdotto l'EIP-7702, che consente agli account di proprietà esterna di delegare al codice degli smart contract, un trampolino di lancio verso la completa astrazione dell'account.
- **[Fusaka (dicembre 2025)](/roadmap/fusaka/)**: ha implementato PeerDAS (EIP-7594), che distribuisce il carico di lavoro della disponibilità dei dati attraverso la rete. Ha inoltre aumentato i parametri dei blob, espandendo la capacità transazionale dei dati per i rollup.
- **[Dencun (marzo 2024)](/roadmap/dencun/)**: ha introdotto le transazioni blob (EIP-4844) per dati dei rollup più economici e ha limitato `SELFDESTRUCT` (EIP-6780) per rimuovere una fonte di complessità di lunga data.
- **[Shapella (aprile 2023)](/staking/withdrawals/)**: ha consentito ai validatori di prelevare gli ETH in staking (EIP-4895), rimuovendo un vincolo iniziale dello staking [Proof-of-Stake](/glossary/#pos).
- **London (agosto 2021)**: ha revisionato il prezzo del gas con l'EIP-1559, introducendo una commissione di base e un meccanismo per bruciare le commissioni, per costi di transazione più prevedibili.

In corso:

- **[Glamsterdam](/roadmap/glamsterdam/) (attivo su Sepolia e Hoodi)**: l'aggiornamento include l'ePBS (EIP-7732), le liste di accesso a livello di blocco (EIP-7928) e modifiche al prezzo del gas. L'attivazione sulla Mainnet è programmata per il 26 gennaio 2027.
- **[Heze, Izar e Bogotà](/roadmap/hegota/#stages) (in fase di pianificazione)**: Heze e un aggiornamento complementare del livello di esecuzione portano la registrazione delle chiavi post-quantistiche (EIP-8483). Izar fa passare i validatori alle firme post-quantistiche. Le transazioni frame (EIP-8141) seguono in Bogotà. Questo lavoro era originariamente previsto come un unico aggiornamento chiamato Hegotá. FOCIL (EIP-7805) è stato rifiutato per Hegotá a dicembre 2026.
- **In corso**: gli sforzi per semplificare la [EVM](/developers/docs/evm/), armonizzare le implementazioni dei client ed eliminare gradualmente le funzionalità deprecate continuano in tutti i team dei client. Il lavoro sull'[assenza di stato](/roadmap/statelessness/) (che consente ai partecipanti di verificare la catena senza memorizzare tutti i suoi dati) è in fase di riprogettazione attorno ad alberi di hash binari quantum-safe, che sostituirebbero il precedente design dell'[albero di Verkle](/roadmap/verkle-trees/). L'approccio finale deve ancora essere confermato.

## Progressi attuali {#current-progress}

A metà del 2026:

- **Costruzione dei blocchi e resistenza alla censura**: l'ePBS e le liste di accesso a livello di blocco sono attive sulle testnet Sepolia e Hoodi come parte di Glamsterdam. FOCIL è stato rifiutato per Hegotá a dicembre 2026.
- **Definitività**: Una definitività più rapida ora viene dopo il lavoro post-quantistico. Gli sviluppatori principali hanno escluso il consenso disaccoppiato a breve termine a dicembre 2026, e nessun aggiornamento per accelerare la definitività è stato programmato.
- **Resistenza quantistica**: Continua il lavoro sulle firme dei validatori e sulle prove di consenso post-quantistiche. Scopri [quando è previsto l'arrivo dei cambiamenti post-quantistici](/roadmap/security/quantum-resistance/#timeline).
- **Semplificazione**: Pectra e Fusaka sono stati rilasciati; Glamsterdam e Heze portano con sé il prossimo ciclo di pulizie.

Nessuna parte di questo lavoro è terminata e tutte le tempistiche sono stime che potrebbero subire variazioni.

## Letture consigliate {#further-reading}

- [Come l'informatica quantistica e l'IA potrebbero cambiare la sicurezza digitale](/pqai/)
- [Forkcast: tracker degli aggiornamenti della rete Ethereum](https://forkcast.org)
- [Strawmap: una bozza della roadmap del layer 1 (L1) di Ethereum](https://strawmap.org) - _EF Architecture_
- [Ethereum post-quantistico](https://pq.ethereum.org) - _Fondazione Ethereum_
- [Tracker della roadmap di Lean Ethereum](https://leanroadmap.org) - _ReamLabs_
- [Proof-of-Stake (PoS) e definitività](/developers/docs/consensus-mechanisms/pos/#finality)
- [L'EVM](/developers/docs/evm/)
