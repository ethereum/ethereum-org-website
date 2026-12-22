---
title: The Merge
description: "Scopri di più su The Merge, quando la Mainnet di Ethereum è passata dalla Prova di lavoro (PoW) alla Proof-of-Stake (PoS) nel settembre 2022, riducendo il suo consumo energetico di circa il 99,95%."
lang: it
template: upgrade
image: /images/upgrades/merge.png
alt:
summaryPoints:
  - "La Mainnet di Ethereum utilizza la Proof-of-Stake, ma non è sempre stato così."
  - "L'aggiornamento dal meccanismo originale di Prova di lavoro (PoW) alla Proof-of-Stake è stato chiamato The Merge."
  - "The Merge si riferisce all'unione della Mainnet di Ethereum originale con una blockchain Proof-of-Stake separata chiamata Beacon Chain, che ora esistono come un'unica catena."
  - "The Merge ha ridotto il consumo energetico di Ethereum di circa il 99,95%."
---

<UpgradeStatus isShipped dateKey="page-upgrades:page-upgrades-beacon-date">
  The Merge è stato eseguito il 15 settembre 2022. Questo ha completato la transizione di Ethereum al consenso Proof-of-Stake, deprecando ufficialmente la Prova di lavoro (PoW) e riducendo il consumo energetico di circa il 99,95%.
</UpgradeStatus>

## Cos'era The Merge? {#what-is-the-merge}

The Merge è stata l'unione del livello di esecuzione originale di Ethereum (la Mainnet esistente fin dalla [genesi](/ethereum-forks/#frontier)) con il suo nuovo livello di consenso Proof-of-Stake, la Beacon Chain. Ha eliminato la necessità del minaggio ad alto consumo energetico e ha invece permesso di proteggere la rete utilizzando ETH in staking. È stato un passo davvero entusiasmante nella realizzazione della visione di [Ethereum](/): maggiore scalabilità, sicurezza e sostenibilità.

<MergeInfographic />

Inizialmente, la [Beacon Chain](/roadmap/beacon-chain/) è stata rilasciata separatamente dalla [Mainnet](/glossary/#mainnet). La Mainnet di Ethereum, con tutti i suoi account, saldi, smart contract e lo stato della blockchain, ha continuato a essere protetta dalla [Prova di lavoro (PoW)](/developers/docs/consensus-mechanisms/pow/), anche mentre la Beacon Chain operava in parallelo utilizzando la [Proof-of-Stake](/developers/docs/consensus-mechanisms/pos/). The Merge è avvenuto quando questi due sistemi si sono finalmente uniti e la Prova di lavoro (PoW) è stata sostituita in modo permanente dalla Proof-of-Stake.

Immagina che Ethereum sia un'astronave lanciata prima di essere del tutto pronta per un viaggio interstellare. Con la Beacon Chain, la community ha costruito un nuovo motore e uno scafo rinforzato. Dopo test significativi, è arrivato il momento di sostituire a caldo il nuovo motore con quello vecchio in pieno volo. Questo ha unito il nuovo motore, più efficiente, alla nave esistente, permettendole di percorrere seri anni luce e affrontare l'universo.

## L'unione con la Mainnet {#merging-with-mainnet}

La Prova di lavoro (PoW) ha protetto la Mainnet di Ethereum dalla genesi fino a The Merge. Questo ha permesso alla blockchain di Ethereum a cui siamo tutti abituati di nascere nel luglio 2015 con tutte le sue funzionalità familiari: transazioni, smart contract, account, ecc.

Nel corso della storia di Ethereum, gli sviluppatori si sono preparati per un'eventuale transizione dalla Prova di lavoro (PoW) alla Proof-of-Stake. Il 1° dicembre 2020, la Beacon Chain è stata creata come blockchain separata dalla Mainnet, operante in parallelo.

Inizialmente, la Beacon Chain non elaborava le transazioni della Mainnet. Raggiungeva invece il consenso sul proprio stato concordando sui validatori attivi e sui saldi dei loro account. Dopo test approfonditi, è arrivato il momento per la Beacon Chain di raggiungere il consenso sui dati del mondo reale. Dopo The Merge, la Beacon Chain è diventata il motore di consenso per tutti i dati della rete, incluse le transazioni del livello di esecuzione e i saldi degli account.

The Merge ha rappresentato il passaggio ufficiale all'utilizzo della Beacon Chain come motore di produzione dei blocchi. Il minaggio non è più il mezzo per produrre blocchi validi. Invece, i validatori Proof-of-Stake hanno adottato questo ruolo e sono ora responsabili dell'elaborazione della validità di tutte le transazioni e della proposta dei blocchi.

Nessuna cronologia è andata persa in The Merge. Quando la Mainnet si è unita alla Beacon Chain, ha unito anche l'intera cronologia transazionale di Ethereum.

<Alert variant="update">
<AlertContent>
<AlertDescription>
Questa transizione alla Proof-of-Stake ha cambiato il modo in cui viene emesso ether. Scopri di più sull'[emissione di ether prima e dopo The Merge](/roadmap/merge/issuance/).
</AlertDescription>
</AlertContent>
</Alert>

### Utenti e detentori {#users-holders}

**The Merge non ha cambiato nulla per i detentori/utenti.**

_Vale la pena ripeterlo_: come utente o detentore di ETH o di qualsiasi altro asset digitale su Ethereum, così come per gli staker che non gestiscono nodi, **non devi fare nulla con i tuoi fondi o il tuo portafoglio per tenere conto di The Merge.** ETH è semplicemente ETH. Non esiste un "vecchio ETH"/"nuovo ETH" o "Eth1"/"Eth2" e i portafogli funzionano esattamente allo stesso modo dopo The Merge come prima: chi ti dice il contrario è probabilmente un truffatore.

Nonostante la sostituzione della Prova di lavoro (PoW), l'intera cronologia di Ethereum dalla genesi è rimasta intatta e inalterata dalla transizione alla Proof-of-Stake. Tutti i fondi detenuti nel tuo portafoglio prima di The Merge sono ancora accessibili dopo The Merge. **Non è richiesta alcuna azione di aggiornamento da parte tua.**

[Maggiori informazioni sulla sicurezza di Ethereum](/security/scams/#fake-upgrades-and-migrations)

### Operatori di nodi e sviluppatori di dapp {#node-operators-dapp-developers}

<ExpandableCard
title="Operatori e fornitori di nodi di staking"
contentPreview="Se sei uno staker che gestisce la propria configurazione del nodo o un fornitore di infrastrutture di nodi, ci sono alcune cose di cui devi essere a conoscenza dopo The Merge."
id="staking-node-operators">

Le azioni chiave includono:

1. Eseguire _sia_ un client di consenso che un client di esecuzione; gli endpoint di terze parti per ottenere i dati di esecuzione non funzionano più da The Merge.
2. Autenticare sia il client di esecuzione che quello di consenso con un segreto JWT condiviso in modo che possano comunicare in modo sicuro.
3. Impostare un indirizzo `fee recipient` per ricevere le mance sulle commissioni di transazione/MEV guadagnate.

Il mancato completamento dei primi due punti sopra indicati farà sì che il tuo nodo venga visto come "offline" finché entrambi i livelli non saranno sincronizzati e autenticati.

Non impostare un `fee recipient` consentirà comunque al tuo validatore di comportarsi normalmente, ma perderai le mance sulle commissioni non bruciate e qualsiasi MEV che avresti altrimenti guadagnato nei blocchi proposti dal tuo validatore.
</ExpandableCard>

<ExpandableCard
title="Operatori di nodi non validatori e fornitori di infrastrutture"
contentPreview="Se gestisci un nodo Ethereum non validatore, il cambiamento più significativo introdotto con The Merge è stato il requisito di eseguire client SIA per il livello di esecuzione CHE per il livello di consenso."
id="node-operators">

Fino a The Merge, un client di esecuzione (come Go Ethereum (Geth), Erigon, Besu o Nethermind) era sufficiente per ricevere, validare correttamente e propagare i blocchi diffusi dalla rete. _Dopo The Merge_, la validità delle transazioni contenute all'interno di un payload di esecuzione dipende ora anche dalla validità del "blocco di consenso" in cui è contenuto.

Di conseguenza, un nodo Ethereum completo richiede ora sia un client di esecuzione che un client di consenso. Questi due client lavorano insieme utilizzando una nuova Engine API. L'Engine API richiede l'autenticazione tramite un segreto JWT, che viene fornito a entrambi i client consentendo una comunicazione sicura.

Le azioni chiave includono:

- Installare un client di consenso in aggiunta a un client di esecuzione
- Autenticare i client di esecuzione e di consenso con un segreto JWT condiviso in modo che possano comunicare in modo sicuro tra loro.

Il mancato completamento dei punti precedenti farà sì che il tuo nodo appaia "offline" finché entrambi i livelli non saranno sincronizzati e autenticati.

</ExpandableCard>

<ExpandableCard
title="Sviluppatori di dapp e smart contract"
contentPreview="The Merge è stato progettato per avere un impatto minimo sugli sviluppatori di smart contract e dapp."
id="developers">

The Merge ha comportato modifiche al consenso, che includono anche modifiche relative a:

<ul>
  <li>struttura del blocco</li>
  <li>tempistiche di slot/blocco</li>
  <li>modifiche ai codici operativi (opcode)</li>
  <li>fonti di casualità onchain</li>
  <li>concetto di <em>safe head</em> e <em>blocchi finalizzati</em></li>
</ul>

Per maggiori informazioni, dai un'occhiata a questo post sul blog di Tim Beiko su <a href="https://blog.ethereum.org/2021/11/29/how-the-merge-impacts-app-layer">Come The Merge impatta il livello delle applicazioni di Ethereum</a>.

</ExpandableCard>

## The Merge e il consumo energetico {#merge-and-energy}

The Merge ha segnato la fine della Prova di lavoro (PoW) per Ethereum e ha dato inizio all'era di un Ethereum più sostenibile ed ecologico. Il consumo energetico di Ethereum è diminuito di circa il 99,95%, rendendo Ethereum una blockchain verde. Scopri di più sul [consumo energetico di Ethereum](/energy-consumption/).

## The Merge e la scalabilità {#merge-and-scaling}

The Merge ha anche posto le basi per ulteriori aggiornamenti di scalabilità non possibili con la Prova di lavoro (PoW), portando Ethereum un passo più vicino al raggiungimento della piena scalabilità, sicurezza e sostenibilità verso cui [la sua roadmap](/roadmap/) è orientata.

## Falsi miti su The Merge {#misconceptions}

<ExpandableCard
title="Falso mito: &quot;Eseguire un nodo richiede di mettere in staking 32 ETH.&quot;"
contentPreview="Falso. Chiunque è libero di sincronizzare la propria copia auto-verificata di Ethereum (ovvero, eseguire un nodo). Non è richiesto alcun ETH: né prima di The Merge, né dopo The Merge, né mai.">

Esistono due tipi di nodi Ethereum: i nodi che possono proporre blocchi e i nodi che non possono farlo.

I nodi che propongono blocchi sono solo un piccolo numero dei nodi totali su Ethereum. Questa categoria include i nodi di minaggio con la Prova di lavoro (PoW) e i nodi validatori con la Proof-of-Stake (PoS). Questa categoria richiede l'impegno di risorse economiche (come la potenza di hash delle GPU nella Prova di lavoro o gli ETH in staking nella Proof-of-Stake) in cambio della possibilità di proporre occasionalmente il blocco successivo e guadagnare le ricompense del protocollo.

Agli altri nodi della rete (ovvero la maggioranza) non è richiesto di impegnare alcuna risorsa economica oltre a un computer di livello consumer con 4 TB di spazio di archiviazione disponibile e una connessione a Internet. Questi nodi non propongono blocchi, ma svolgono comunque un ruolo fondamentale nel proteggere la rete, responsabilizzando tutti i propositori di blocchi mettendosi in ascolto di nuovi blocchi e verificandone la validità all'arrivo secondo le regole del consenso della rete. Se il blocco è valido, il nodo continua a propagarlo attraverso la rete. Se il blocco non è valido per qualsiasi motivo, il software del nodo lo ignorerà in quanto non valido e ne interromperà la propagazione.

Eseguire un nodo che non produce blocchi è possibile per chiunque con entrambi i meccanismi di consenso (Prova di lavoro o Proof-of-Stake); è <em>fortemente incoraggiato</em> per tutti gli utenti se ne hanno i mezzi. Eseguire un nodo è immensamente prezioso per Ethereum e offre vantaggi aggiuntivi a chiunque ne esegua uno, come una migliore sicurezza, privacy e resistenza alla censura.

La possibilità per chiunque di eseguire il proprio nodo è <em>assolutamente essenziale</em> per mantenere la decentralizzazione della rete Ethereum.

[Scopri di più sull'esecuzione del tuo nodo](/run-a-node/)

</ExpandableCard>

<ExpandableCard
title="Falso mito: &quot;The Merge non è riuscito a ridurre le commissioni del gas.&quot;"
contentPreview="Falso. The Merge è stato un cambiamento del meccanismo di consenso, non un'espansione della capacità della rete, e non è mai stato concepito per abbassare le commissioni del gas.">

Le commissioni del gas sono un prodotto della domanda della rete rispetto alla capacità della rete stessa. The Merge ha deprecato l'uso della Prova di lavoro, passando alla Proof-of-Stake per il consenso, ma non ha modificato in modo significativo alcun parametro che influenzi direttamente la capacità della rete o la capacità transazionale.

Con una <a href="https://ethereum-magicians.org/t/a-rollup-centric-ethereum-roadmap/4698">roadmap incentrata sui rollup</a>, gli sforzi si stanno concentrando sulla scalabilità dell'attività degli utenti sul [layer 2](/layer-2/), abilitando al contempo la Mainnet del layer 1 come un livello di regolamento decentralizzato e sicuro, ottimizzato per l'archiviazione dei dati dei rollup per contribuire a rendere le transazioni dei rollup esponenzialmente più economiche. La transizione alla Proof-of-Stake è un precursore fondamentale per realizzare tutto questo. [Scopri di più su gas e commissioni.](/developers/docs/gas/)

</ExpandableCard>

<ExpandableCard
title="Falso mito: &quot;Le transazioni sono state accelerate in modo sostanziale da The Merge.&quot;"
contentPreview="Falso. Sebbene esistano alcuni lievi cambiamenti, la velocità delle transazioni è per lo più la stessa sul layer 1 ora rispetto a prima di The Merge.">
La "velocità" di una transazione può essere misurata in diversi modi, tra cui il tempo necessario per essere inclusa in un blocco e il tempo per la definitività. Entrambi questi aspetti cambiano leggermente, ma non in un modo che gli utenti noteranno.

Storicamente, con la Prova di lavoro, l'obiettivo era avere un nuovo blocco ogni ~13,3 secondi. Con la Proof-of-Stake, gli slot si verificano esattamente ogni 12 secondi, ognuno dei quali è un'opportunità per un validatore di pubblicare un blocco. La maggior parte degli slot ha dei blocchi, ma non necessariamente tutti (ad es. se un validatore è offline). Nella Proof-of-Stake, i blocchi vengono prodotti con una frequenza superiore di circa il 10% rispetto alla Prova di lavoro. Si è trattato di un cambiamento piuttosto insignificante ed è improbabile che venga notato dagli utenti.

La Proof-of-Stake ha introdotto il concetto di definitività delle transazioni che in precedenza non esisteva. Nella Prova di lavoro, la capacità di annullare un blocco diventa esponenzialmente più difficile con ogni blocco minato sopra una transazione, ma non raggiunge mai del tutto lo zero. Con la Proof-of-Stake, i blocchi sono raggruppati in epoche (archi di tempo di 6,4 minuti contenenti 32 possibilità per i blocchi) su cui i validatori votano. Quando un'epoca finisce, i validatori votano se considerare l'epoca 'giustificata'. Se i validatori concordano nel giustificare l'epoca, questa viene finalizzata nell'epoca successiva. Annullare le transazioni finalizzate è economicamente impraticabile in quanto richiederebbe di ottenere e bruciare oltre un terzo degli ETH totali in staking.

</ExpandableCard>

<ExpandableCard
title="Falso mito: &quot;The Merge ha abilitato i prelievi dallo staking.&quot;"
contentPreview="Falso, ma i prelievi dallo staking sono stati successivamente abilitati tramite l'aggiornamento Shanghai/Capella.">

Inizialmente dopo The Merge, gli staker potevano accedere solo alle mance sulle commissioni e al MEV guadagnati come risultato delle proposte di blocchi. Queste ricompense vengono accreditate su un account non di staking controllato dal validatore (noto come <em>fee recipient</em>) e sono disponibili immediatamente. Queste ricompense sono separate dalle ricompense del protocollo per l'esecuzione dei compiti del validatore.

Dall'aggiornamento di rete Shanghai/Capella, gli staker possono ora designare un <em>indirizzo di prelievo</em> per iniziare a ricevere pagamenti automatici di qualsiasi saldo di staking in eccesso (gli ETH oltre i 32 derivanti dalle ricompense del protocollo). Questo aggiornamento ha anche abilitato la possibilità per un validatore di sbloccare e reclamare il suo intero saldo all'uscita dalla rete.

[Scopri di più sui prelievi dallo staking](/staking/withdrawals/)

</ExpandableCard>

<ExpandableCard
title="Falso mito: &quot;Ora che The Merge è completo e i prelievi sono abilitati, gli staker potrebbero uscire tutti in una volta.&quot;"
contentPreview="Falso. Le uscite dei validatori sono limitate in frequenza per motivi di sicurezza.">
Da quando l'aggiornamento Shanghai/Capella ha abilitato i prelievi, i validatori con credenziali di prelievo `0x01` sono incentivati a prelevare il loro saldo in staking superiore a 32 ETH, poiché questi fondi non aumentano il rendimento e sono altrimenti bloccati. A partire dall'aggiornamento [Pectra](/roadmap/pectra/maxeb/), i validatori con credenziali `0x02` possono invece lasciare che il loro saldo si accumuli fino a 2048 ETH. A seconda dell'APR (determinato dal totale di ETH in staking), potrebbero essere incentivati a uscire dal/i loro validatore/i per recuperare l'intero saldo o potenzialmente mettere in staking ancora di più utilizzando le loro ricompense per ottenere un rendimento maggiore.

Un'avvertenza importante in questo caso: le uscite complete dei validatori sono limitate in frequenza dal protocollo. A partire dall'aggiornamento Pectra, il limite (il tasso di uscita o "exit churn") è impostato in ETH in staking per epoca (ogni 6,4 minuti) piuttosto che in numero di validatori, quindi solo una piccola frazione dello stake totale può uscire in qualsiasi epoca. [Maggiori informazioni su come funziona il tasso di uscita](/roadmap/merge/issuance/#cl-issuance-post-merge).

Questo previene un esodo di massa dei fondi in staking. Inoltre, impedisce a un potenziale attaccante con accesso a un'ampia porzione degli ETH totali in staking di commettere un'infrazione passibile di slashing e di uscire/prelevare tutti i saldi dei validatori colpevoli nella stessa epoca prima che il protocollo possa applicare la penalità di slashing.

L'APR è anche intenzionalmente dinamico, consentendo a un mercato di staker di bilanciare quanto sono disposti a essere pagati per aiutare a proteggere la rete. Se il tasso è troppo basso, i validatori usciranno a una frequenza limitata dal protocollo. Gradualmente questo aumenterà l'APR per tutti coloro che rimangono, attirando ancora una volta staker nuovi o di ritorno.
</ExpandableCard>

## Che fine ha fatto 'Eth2'? {#eth2}

Il termine 'Eth2' è stato deprecato. Dopo aver unito 'Eth1' ed 'Eth2' in un'unica catena, non c'è più alcun bisogno di distinguere tra due reti Ethereum; c'è solo Ethereum.

Per limitare la confusione, la community ha aggiornato questi termini:

- 'Eth1' è ora il 'livello di esecuzione', che gestisce le transazioni e l'esecuzione.
- 'Eth2' è ora il 'livello di consenso', che gestisce il consenso Proof-of-Stake.

Questi aggiornamenti terminologici cambiano solo le convenzioni di denominazione; questo non altera gli obiettivi o la roadmap di Ethereum.

[Scopri di più sulla ridenominazione di 'Eth2'](https://blog.ethereum.org/2022/01/24/the-great-eth2-renaming)

## Relazione tra gli aggiornamenti {#relationship-between-upgrades}

Gli aggiornamenti di Ethereum sono tutti in qualche modo correlati. Ricapitoliamo quindi come The Merge si relaziona agli altri aggiornamenti.

### The Merge e la Beacon Chain {#merge-and-beacon-chain}

The Merge rappresenta l'adozione formale della Beacon Chain come nuovo livello di consenso per il livello di esecuzione originale della Mainnet. Da The Merge, i validatori sono assegnati alla protezione della Mainnet di Ethereum e il minaggio sulla [Prova di lavoro (PoW)](/developers/docs/consensus-mechanisms/pow/) non è più un mezzo valido per la produzione di blocchi.

I blocchi vengono invece proposti da nodi validatori che hanno messo in staking ETH in cambio del diritto di partecipare al consenso. Questi aggiornamenti pongono le basi per futuri aggiornamenti di scalabilità, incluso lo sharding.

<ButtonLink href="/roadmap/beacon-chain/">
  La Beacon Chain
</ButtonLink>

### The Merge e l'aggiornamento Shanghai {#merge-and-shanghai}

Al fine di semplificare e massimizzare l'attenzione su una transizione di successo alla Proof-of-Stake, l'aggiornamento The Merge non ha incluso alcune funzionalità previste come la capacità di prelevare gli ETH in staking. Questa funzionalità è stata abilitata separatamente con l'aggiornamento Shanghai/Capella.

Per i più curiosi, scoprite di più su [Cosa succede dopo The Merge](https://youtu.be/7ggwLccuN5s?t=101), presentato da Vitalik all'evento ETHGlobal di aprile 2021.

### The Merge e lo sharding {#merge-and-data-sharding}

Inizialmente, il piano era di lavorare sullo sharding prima di The Merge per affrontare la scalabilità. Tuttavia, con il boom delle [soluzioni di scalabilità di layer 2 (L2)](/layer-2/), la priorità si è spostata prima sul passaggio dalla Prova di lavoro (PoW) alla Proof-of-Stake.

Dato l'aumento e il successo delle tecnologie di layer 2 per scalare l'esecuzione delle transazioni, i piani per lo sharding si sono spostati verso la ricerca del modo più ottimale per distribuire il carico di archiviazione dei dati dei rollup, prima con i blob ([Proto-Danksharding](/roadmap/danksharding/)) e poi con il campionamento della disponibilità dei dati ([PeerDAS](/roadmap/fusaka/peerdas/)), consentendo una crescita esponenziale della capacità della rete. Questo non sarebbe possibile senza prima passare alla Proof-of-Stake.

<ButtonLink href="/roadmap/danksharding/">
  Sharding
</ButtonLink>

## Letture consigliate {#further-reading}

<MergeArticleList />

<QuizWidget quizKey="merge" />
