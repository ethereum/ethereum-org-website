---
title: Come controllare e rimuovere una delega EIP-7702
description: "Una guida passo passo alle deleghe EIP-7702: controlla se il tuo account Ethereum esegue il codice di uno smart contract, decidi se è sicuro e rimuovilo."
lang: it
---

A partire dall'aggiornamento [Pectra](/roadmap/pectra/) di maggio 2025, un normale account Ethereum può cedere il proprio comportamento a uno [smart contract](/glossary/#smart-contract). Questa operazione è chiamata **delega EIP-7702**. I portafogli la utilizzano per funzionalità utili, come il batching di diverse azioni in un'unica transazione o per permettere a qualcun altro di pagare il tuo [gas](/glossary/#gas). Tuttavia, una singola firma può anche dare a un contratto il controllo su tutto ciò che si trova nel tuo account.

Questa guida ti mostra come controllare se il tuo account ha una delega, come decidere se è quella che ti aspetti e come rimuoverla.

## Cos'è effettivamente una delega {#what-a-delegation-is}

Pensala come a una procura. Il tuo account mantiene il suo indirizzo, il suo saldo e la sua chiave privata, ma ogni volta che viene chiamato, o riceve ETH, esegue il codice del contratto a cui hai delegato.

Ci sono tre cose che vale la pena sapere fin da subito:

- **Rimane attiva.** Una delega non scade. Rimane finché non la sostituisci o la cancelli.
- **Può essere applicata su più di una rete.** Alcune deleghe sono firmate per funzionare su ogni rete che supporta l'EIP-7702, non solo su quella che stavi usando.
- **La tua chiave privata funziona ancora.** Delegare non ti blocca fuori. La tua chiave può ancora sostituire o cancellare la delega, a patto che nessun altro la possieda.

## Passaggio 1: Controlla il tuo account {#step-1-check-your-account}

1. Cerca il tuo indirizzo su un block explorer, come [Blockscout](https://eth.blockscout.com/) o [Etherscan](https://etherscan.io/). Anche [Revoke.cash](https://revoke.cash/) elenca le deleghe su molte reti nella sua scheda "Delegations", ma non può rimuoverle.
2. Nella pagina dell'indirizzo, cerca una riga che mostri un indirizzo delegato o "EIP-7702". Se è presente, il tuo account è delegato e il nome o l'indirizzo mostrato è il contratto che il tuo account ora esegue.
3. **Ripeti questa operazione su ogni rete che usi**, incluse quelle in cui il tuo saldo è attualmente vuoto. Una delega lì può prendere qualsiasi cosa tu invii in seguito. Una delega su una rete non verrà mostrata sull'explorer di un'altra rete.

Se non c'è alcuna delega, non c'è nulla da rimuovere su quella rete.

Se preferisci non fare affidamento sulle etichette di un explorer: il codice di un account delegato è lungo 23 byte, `0xef0100` seguito dall'indirizzo di 20 byte del contratto a cui delega. Un account normale senza delega non ha alcun codice. Gli sviluppatori possono leggere questo codice direttamente con il metodo JSON-RPC [`eth_getCode`](/developers/docs/apis/json-rpc/#eth-getcode).

## Passaggio 2: Decidi se è quella che ti aspetti {#step-2-decide-whether-you-expect-it}

Chiediti:

- **Hai attivato consapevolmente una funzionalità "smart account" nel tuo portafoglio?** Se sì, il tuo portafoglio dovrebbe riconoscere il contratto che ha configurato.
- **L'explorer lo nomina in base al tuo portafoglio?** Gli explorer etichettano i contratti dei portafogli comuni per nome. Un nome che corrisponde al tuo portafoglio è un buon segno. Un contratto senza nome o non verificato non lo è. ethereum.org mantiene anche un breve elenco di [implementazioni note](/roadmap/pectra/7702/#known-implementations) che sono state sottoposte ad audit.
- **Un sito web ti ha chiesto di firmarla?** Secondo lo standard EIP-7702, le app non dovrebbero chiederti di firmare una delega e i portafogli non dovrebbero permetterglielo. Un sito web che ne richiede una è un campanello d'allarme.

Ogni delega necessita della firma della tua chiave privata. Se non riconosci il contratto e non lo hai configurato tramite il tuo portafoglio, o hai firmato qualcosa senza renderti conto di cosa fosse, o qualcun altro ha la tua chiave. **Se non puoi escludere la seconda ipotesi, vai direttamente al Passaggio 4.** Rimuovere la delega non aiuterà finché un utente malintenzionato ha ancora la tua chiave.

## Passaggio 3: Rimuovi la delega {#step-3-remove-the-delegation}

Puoi rimuovere una delega firmandone una nuova che punta all'**indirizzo zero** (`0x0000000000000000000000000000000000000000`). Questo cancella il codice del tuo account e lo fa tornare a essere un account normale.

1. **Usa l'opzione nel tuo portafoglio.** Alcuni portafogli la chiamano "rimuovi delega", "revoca" o "passa a un account standard". Se il tuo non la offre, chiedi al fornitore del tuo portafoglio. Rimuovi una delega solo dall'interno del tuo portafoglio: un sito web che si offre di farlo chiedendo una firma è una truffa.
2. **Non ricaricare un account compromesso per pagare la commissione.** Un contratto delegato malevolo viene eseguito ogni volta che il tuo account riceve ETH, quindi può essere scritto per prendere quegli ETH immediatamente. Se l'account non ha ETH per la commissione e non puoi aggiungerne in modo sicuro, consideralo perso e vai al Passaggio 4.
3. **Conferma che abbia funzionato.** Cerca di nuovo il tuo indirizzo. L'indirizzo delegato dovrebbe essere scomparso.
4. **Ripeti su ogni rete interessata.**

## Passaggio 4: Quando rimuoverla non è sufficiente {#step-4-when-removing-it-isnt-enough}

Rimuovere una delega risolve solo il problema della delega. Sposta i tuoi fondi su un **nuovo portafoglio con una nuova frase di recupero** se:

- non ricordi di aver firmato nulla che potesse configurare questa delega,
- hai digitato la tua frase di recupero o la tua chiave privata in qualsiasi sito web o app,
- i fondi continuano a uscire dal tuo account dopo che la delega è stata rimossa, o
- non riesci a rimuovere la delega.

Quindi controlla anche il tuo vecchio account per le approvazioni dei token, utilizzando la nostra guida su [come revocare l'accesso agli smart contract](/guides/how-to-revoke-token-access/).

## Come evitare che accada in futuro {#how-to-avoid-this}

- **Non firmare mai una delega richiesta da un sito web.** Usa invece le funzionalità smart account del tuo portafoglio.
- **Leggi ogni richiesta di firma.** Se il tuo portafoglio mostra un contratto che non riconosci, o dice che stai cambiando il codice del tuo account, fermati.
- **Usa un portafoglio hardware per qualsiasi importo rilevante.** Le [linee guida sui portafogli hardware](/roadmap/pectra/7702/#hardware-wallet-guidelines) di ethereum.org affermano che i portafogli hardware non dovrebbero esporre deleghe arbitrarie e dovrebbero utilizzare un elenco di contratti deleganti fidati.

<br />

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
<div>Vuoi saperne di più?</div>
<ButtonLink href="/guides/">
Scopri le nostre altre guide
</ButtonLink>
</AlertContent>
</Alert>

## Domande frequenti {#frequently-asked-questions}

### Rimuovere una delega costa denaro? {#does-removing-a-delegation-cost-money}

Sì, una piccola commissione di rete, come per qualsiasi transazione. Chiunque invii la transazione la paga.

### Rimuovere una delega influirà sui miei token o NFT? {#will-removing-a-delegation-affect-my-assets}

No. I tuoi asset rimangono nel tuo account. Perdi solo le funzionalità che il contratto delegato stava fornendo.

### Ho rimosso la delega. Devo ancora revocare le approvazioni dei token? {#do-i-still-need-to-revoke-approvals}

Forse. Una delega e un'approvazione di token sono cose diverse, quindi controllale entrambe.

### Qualcuno può delegare il mio account senza la mia firma? {#can-someone-delegate-without-my-signature}

No. Ogni delega deve essere firmata con la chiave privata del tuo account. Se ne trovi una che non ti aspettavi, o hai firmato qualcosa senza renderti conto di cosa fosse, o la tua chiave è esposta.
