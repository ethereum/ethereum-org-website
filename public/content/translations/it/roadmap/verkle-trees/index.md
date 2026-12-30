---
title: Alberi di Verkle
description: "Una descrizione ad alto livello degli alberi di Verkle e del perché i piani per l'albero di stato di Ethereum sono passati a un albero binario"
lang: it
template: roadmap
summaryPoints:
  - Scopri cosa sono gli alberi di Verkle
  - Leggi perché gli alberi di Verkle sono stati accantonati in favore di un albero binario
---

Gli alberi di Verkle (una parola macedonia tra "Vector commitment" e "Merkle Trees") sono una struttura dati che può essere utilizzata per aggiornare i nodi di [Ethereum](/) in modo che possano smettere di archiviare grandi quantità di dati di stato senza perdere la capacità di convalidare i blocchi.

Gli alberi di Verkle sono stati proposti come il prossimo albero di stato di Ethereum nell'[EIP-6800](https://eips.ethereum.org/EIPS/eip-6800), ma tale proposta è ora stagnante ed è stata accantonata in favore di un albero binario. La proposta attuale è un albero binario partizionato ([EIP-8297](https://eips.ethereum.org/EIPS/eip-8297)), che si basa su una precedente bozza di albero binario ([EIP-7864](https://eips.ethereum.org/EIPS/eip-7864)). L'albero binario persegue lo stesso obiettivo di testimoni di piccole dimensioni per i client senza stato. Questa pagina spiega come funzionano gli alberi di Verkle e perché la ricerca si è spostata verso un albero binario.

## Assenza di stato {#statelessness}

Gli alberi di Verkle sono stati progettati come un passo nel percorso verso i client di Ethereum senza stato. I client senza stato sono quelli che non devono memorizzare l'intero database di stato per validare i blocchi in arrivo. Invece di usare la propria copia locale dello stato di Ethereum per verificare i blocchi, i client senza stato usano un "testimone" dei dati di stato che arriva con il blocco. Un testimone è una raccolta di singoli pezzi dei dati di stato necessari per eseguire un particolare insieme di transazioni, e una prova crittografica che il testimone fa realmente parte dei dati completi. Il testimone viene usato _al posto_ del database di stato. Affinché questo funzioni, i testimoni devono essere molto piccoli, in modo da poter essere trasmessi in modo sicuro attraverso la rete in tempo utile affinché i validatori li elaborino entro uno slot di 12 secondi. L'attuale struttura dei dati di stato non è adatta perché i testimoni sono troppo grandi. Gli alberi di Verkle sono stati progettati per risolvere questo problema consentendo testimoni di piccole dimensioni, rimuovendo una delle barriere principali ai client senza stato.

<ExpandableCard title="Perché vogliamo client senza stato?" eventCategory="/roadmap/verkle-trees" eventName="clicked why do we want stateless clients?">

I client di Ethereum attualmente usano una struttura dati nota come [Merkle Patricia Trie](/developers/docs/data-structures-and-encoding/patricia-merkle-trie/) per memorizzare i propri dati di stato. Le informazioni sui singoli account sono memorizzate nelle foglie del trie, e ogni nodo ramo, che può avere fino a 16 figli, viene sottoposto a hash insieme agli hash dei suoi figli, livello per livello, finché non rimane un solo hash. Questo hash finale è noto come "radice". Per verificare i blocchi, i client di Ethereum eseguono tutte le transazioni in un blocco e aggiornano il loro trie di stato locale. Il blocco è considerato valido se la radice dell'albero locale è identica a quella fornita dal proponente del blocco, perché qualsiasi differenza nel calcolo effettuato dal proponente del blocco e dal nodo validatore farebbe sì che l'hash della radice sia completamente diverso. Il problema è che la verifica della blockchain richiede che ogni nodo completo mantenga l'intero stato di Ethereum, insieme a un registro delle modifiche recenti in modo da poter gestire le riorganizzazioni della catena. Ciò richiede che i client abbiano accesso a una grande quantità di spazio su disco, il che rappresenta una barriera all'esecuzione di nodi completi su hardware economico e a basso consumo. Una soluzione a questo problema è aggiornare il trie di stato a una struttura più efficiente (come un albero di Verkle o un albero binario) che può essere riassunta usando un piccolo "testimone" dei dati che può essere condiviso al posto dei dati di stato completi. Riformattare i dati di stato in una nuova struttura ad albero è un trampolino di lancio per passare ai client senza stato.

</ExpandableCard>

## Cos'è un testimone e perché ne abbiamo bisogno? {#what-is-a-witness}

Verificare un blocco significa rieseguire le transazioni contenute nel blocco, applicare le modifiche al trie di stato di Ethereum e calcolare il nuovo hash della radice. Un blocco verificato è quello il cui hash della radice di stato calcolato è uguale a quello fornito con il blocco (perché questo significa che il proponente del blocco ha realmente eseguito il calcolo che dice di aver fatto). Nei client di Ethereum odierni, l'aggiornamento dello stato richiede l'accesso all'intero trie di stato, che è una grande struttura dati che deve essere memorizzata localmente. Un testimone contiene solo i frammenti dei dati di stato necessari per eseguire le transazioni nel blocco. Un validatore può quindi usare solo quei frammenti per verificare che il proponente del blocco abbia eseguito le transazioni del blocco e aggiornato lo stato correttamente. Tuttavia, questo significa che il testimone deve essere trasferito tra i peer sulla rete Ethereum abbastanza rapidamente da essere ricevuto ed elaborato da ogni nodo in modo sicuro entro uno slot di 12 secondi. Se il testimone è troppo grande, potrebbe volerci troppo tempo per alcuni nodi per scaricarlo e stare al passo con la catena. Questa è una forza centralizzante perché significa che solo i nodi con connessioni internet veloci possono partecipare alla validazione dei blocchi. Con testimoni abbastanza piccoli, come quelli che gli alberi di Verkle sono stati progettati per produrre, un client senza stato non avrebbe bisogno di mantenere l'intero database di stato sul proprio disco rigido. Potrebbe verificare un blocco usando il blocco, il testimone di stato che lo accompagna e la radice di stato precedentemente verificata. Sfortunatamente, i testimoni che possono essere prodotti dall'odierno Merkle Patricia Trie esadecimale sono troppo grandi per supportare i client senza stato.

## Perché gli alberi di Verkle consentono testimoni più piccoli? {#why-do-verkle-trees-enable-smaller-witnesses}

La struttura dell'odierno Merkle Patricia Trie esadecimale rende le dimensioni dei testimoni molto grandi: troppo grandi per essere trasmesse in modo sicuro tra i peer entro uno slot di 12 secondi. Questo perché il testimone è un percorso che collega i dati, che sono contenuti nelle foglie, all'hash della radice. Per verificare i dati è necessario avere non solo tutti gli hash intermedi che collegano ogni foglia alla radice, ma anche tutti i nodi "fratelli". Ogni nodo nella prova ha un fratello con cui viene sottoposto a hash per creare l'hash successivo lungo il trie. Si tratta di molti dati. Gli alberi di Verkle sono stati progettati per ridurre le dimensioni del testimone accorciando la distanza tra le foglie dell'albero e la sua radice e rimuovendo la necessità di fornire nodi fratelli per verificare l'hash della radice. Lo hanno fatto sostituendo gli hash in un albero di Merkle con [commitment vettoriali](https://blog.ethereum.org/2021/12/02/verkle-tree-structure), che rendono efficienti nodi molto più ampi. Il design proposto nell'[EIP-6800](https://eips.ethereum.org/EIPS/eip-6800) usava i commitment di Pedersen, che si basano su curve ellittiche, e una singola [multiprova](https://dankradfeist.de/ethereum/2021/06/18/pcs-multiproofs.html) compatta poteva coprire molti valori a cui si accedeva contemporaneamente.

La prova di apertura è solo una parte di un testimone. Un testimone contiene anche i valori stessi a cui si è acceduto e i commitment lungo i loro percorsi verso la radice, quindi la sua dimensione cresce ancora con la quantità di stato a cui accede un blocco. L'EIP-6800 stimava circa 200 byte per account a cui si accedeva nel caso medio, rispetto a quasi 3 kB per l'odierno Merkle Patricia Trie esadecimale, il che avrebbe reso i testimoni dei client senza stato accettabilmente piccoli.

<ExpandableCard title="Esattamente di quanto gli alberi di Verkle possono ridurre la dimensione del testimone?" eventCategory="/roadmap/verkle-trees" eventName="clicked exactly how much can Verkle trees reduce witness size?">

La dimensione del testimone varia a seconda del numero di foglie che include. Supponendo che il testimone copra 1000 foglie, un testimone per l'odierno Merkle Patricia Trie esadecimale sarebbe di circa 3,5 MB (supponendo 7 livelli per il trie). Un testimone per gli stessi dati in un albero di Verkle (supponendo 4 livelli per l'albero) sarebbe di circa 150 kB: **circa 23 volte più piccolo**. Questa riduzione delle dimensioni del testimone avrebbe reso i testimoni dei client senza stato accettabilmente piccoli.

</ExpandableCard>

## Qual è la struttura di un albero di Verkle? {#what-is-the-structure-of-a-verkle-tree}

Gli alberi di Verkle sono coppie `(key,value)` in cui le chiavi sono elementi di 32 byte composti da un _gambo_ di 31 byte e un _suffisso_ di un singolo byte. Queste chiavi sono organizzate in nodi di _estensione_ e nodi _interni_. I nodi di estensione rappresentano un singolo gambo per 256 figli con suffissi diversi. Anche i nodi interni hanno 256 figli, ma possono essere altri nodi di estensione. La differenza principale tra l'albero di Verkle e la struttura del Merkle Patricia Trie è che l'albero di Verkle è molto più piatto, il che significa che ci sono meno nodi intermedi che collegano una foglia alla radice, e quindi meno dati richiesti per generare una prova.

<VerkleTreeDiagram />

[Maggiori informazioni sulla struttura degli alberi di Verkle](https://blog.ethereum.org/2021/12/02/verkle-tree-structure)

## Progressi attuali {#current-progress}

L'[EIP-6800](https://eips.ethereum.org/EIPS/eip-6800), la proposta per spostare lo stato di Ethereum in un albero di Verkle unificato, è ora stagnante. L'attuale proposta per l'albero di stato è un albero binario partizionato, specificato nell'[EIP-8297](https://eips.ethereum.org/EIPS/eip-8297). Si basa sull'[EIP-7864](https://eips.ethereum.org/EIPS/eip-7864), una precedente bozza per un albero binario unificato. Entrambi gli EIP sono bozze.

Le proposte dell'albero binario forniscono due ragioni principali per allontanarsi dagli alberi di Verkle. Gli alberi di Verkle si basano sulla crittografia a curva ellittica che non è sicura contro i computer quantistici, quindi alla fine dovrebbero essere sostituiti, mentre un albero binario si basa solo su funzioni di hash. I progressi nei sistemi di prova riducono anche la necessità di prove piccole e veloci da generare che erano il vantaggio principale degli alberi di Verkle. Poiché ogni nodo in un albero binario ha solo due figli, le sue prove sono anche molto più piccole delle prove dell'odierno Merkle Patricia Trie esadecimale.

Nell'albero binario partizionato, i dati dell'account, l'archiviazione e il codice del contratto risiedono tutti in un unico albero binario. Lo spazio delle chiavi è diviso in zone per le intestazioni degli account, il codice del contratto e l'archiviazione, e il codice del contratto è suddiviso in piccoli blocchi memorizzati nell'albero. A differenza delle modifiche al gas del testimone dell'era Verkle proposte nell'[EIP-4762](https://eips.ethereum.org/EIPS/eip-4762), l'EIP-8297 non modifica il programma del gas.

I team dei client hanno seguito questo cambiamento. Geth ha rimosso il suo codice dell'era Verkle, incluso il precedente albero binario unificato e le modifiche al gas del testimone dall'[EIP-4762](https://eips.ethereum.org/EIPS/eip-4762), e ora ha un'implementazione sperimentale dell'albero binario partizionato. Un'implementazione sperimentale per Erigon è in fase di sviluppo.

Passare a un nuovo albero significa convertire tutto lo stato esistente di Ethereum. L'[EIP-8347](https://eips.ethereum.org/EIPS/eip-8347) propone una migrazione offline: i client convertono lo stato in un blocco di ancoraggio finalizzato nel nuovo albero, quindi si mettono in pari riproducendo le modifiche registrate negli elenchi di accesso a livello di blocco ([EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)). Un successivo aggiornamento della rete cambierebbe quindi la radice di stato dall'attuale trie all'albero binario.

Nessun aggiornamento della rete è stato programmato per questo passaggio. La proposta dell'albero di stato non è elencata nel [meta EIP di Hegotá](https://eips.ethereum.org/EIPS/eip-8081).

## Letture consigliate {#further-reading}

- [EIP-8297: Albero binario partizionato](https://eips.ethereum.org/EIPS/eip-8297)
- [EIP-8347: Migrazione di stato offline al PBT](https://eips.ethereum.org/EIPS/eip-8347)
- [EIP-7864: Stato di Ethereum usando un albero binario unificato](https://eips.ethereum.org/EIPS/eip-7864)
- [Come Hegotá può influenzare la roadmap dello stato](https://ethresear.ch/t/how-hegota-can-influence-the-state-roadmap/25895)
- [Il futuro dello stato di Ethereum](https://blog.ethereum.org/2025/12/16/future-of-state)
- ["Completare il cerchio: transizione da Verkle ad alberi binari in Ethereum" di Guillaume Ballet all'EthCC[8]](https://ethcc.io/archives/completing-the-circle-transitioning-from-verkle-to-binary-trees-in-ethereum)

Verkle (storico):

- [Alberi di Verkle per l'assenza di stato](https://verkle.info/)
- [Dankrad Feist spiega gli alberi di Verkle su PEEPanEIP](https://www.youtube.com/watch?v=RGJOQHzg3UQ)
- [Alberi di Verkle per il resto di noi](https://web.archive.org/web/20250124132255/https://research.2077.xyz/verkle-trees)
- [Anatomia di una prova di Verkle](https://ihagopian.com/posts/anatomy-of-a-verkle-proof)
- [Guillaume Ballet spiega gli alberi di Verkle a ETHGlobal](https://www.youtube.com/watch?v=f7bEtX3Z57o)
- ["Come gli alberi di Verkle rendono Ethereum snello ed efficiente" di Guillaume Ballet alla Devcon 6](https://www.youtube.com/watch?v=Q7rStTKwuYs)
- [Piper Merriam sui client senza stato all'ETHDenver 2020](https://www.youtube.com/watch?v=0yiZJNciIJ4)
- [Dankrad Feist spiega gli alberi di Verkle e l'assenza di stato sul podcast Zero Knowledge](https://zeroknowledge.fm/podcast/202/)
- [Vitalik Buterin sugli alberi di Verkle](https://vitalik.eth.limo/general/2021/06/18/verkle.html)
- [Dankrad Feist sugli alberi di Verkle](https://dankradfeist.de/ethereum/2021/06/18/verkle-trie-for-eth1.html)
- [Documentazione della EIP sull'albero di Verkle](https://notes.ethereum.org/@vbuterin/verkle_tree_eip#Illustration)
- [EIP-6800: Stato di Ethereum utilizzando un albero di Verkle unificato](https://eips.ethereum.org/EIPS/eip-6800)
