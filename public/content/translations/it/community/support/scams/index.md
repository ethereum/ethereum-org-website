---
title: Sono stato truffato o ho perso dei fondi
metaTitle: Aiuto e segnalazione truffe
description: Cosa fare se sei stato truffato, come mettere al sicuro i tuoi asset rimanenti e dove segnalare le frodi.
lang: it
---

Le truffe legate alle criptovalute colpiscono persone di tutti i livelli di esperienza, inclusi i professionisti della finanza e della tecnologia. Non sei solo, ed essere qui è il primo passo giusto.

<Alert variant="error">
<AlertEmoji text=":rotating_light:"/>
<AlertContent>
<AlertDescription>

**Nessuno può annullare le transazioni sulla blockchain.** Se qualcuno ti contatta sostenendo di poter recuperare i tuoi fondi a pagamento, si tratta quasi certamente di una seconda truffa. Vedi le [truffe di recupero](#recovery-scams) di seguito.

</AlertDescription>
</AlertContent>
</Alert>

## Cosa è successo? {#what-happened}

- [Ho inviato cripto a un truffatore o ho firmato qualcosa che non avrei dovuto](#secure-assets)
- [Il mio account dell'exchange è stato violato o non riesco a prelevare i miei fondi](#exchanges)
- [Ho comprato un token senza valore o che non riesco a vendere](#worthless-tokens)
- [Ho comprato ETH o token di testnet](#testnet-tokens)
- [Qualcuno si offre di recuperare i miei fondi](#recovery-scams)

## Metti al sicuro i tuoi asset rimanenti {#secure-assets}

Se hai interagito con un truffatore o sospetti che il tuo portafoglio sia compromesso, segui immediatamente questi passaggi. Se il tuo account è vuoto, non inviargli ETH per pagare le commissioni: un account compromesso può essere configurato per prelevare istantaneamente qualsiasi cosa vi arrivi.

1. **Sposta i fondi rimanenti** su un nuovo portafoglio con una **nuova frase di recupero**, creato su un dispositivo di cui ti fidi. Un nuovo account all'interno dello stesso portafoglio non è sicuro
2. **Revoca le approvazioni dei token.** I truffatori spesso ti ingannano facendoti approvare una spesa illimitata di token. Revocare queste autorizzazioni impedisce l'ulteriore svuotamento del tuo portafoglio. Se la tua frase di recupero o la tua chiave privata sono state esposte, salta questo passaggio: il truffatore può spostare i tuoi token direttamente, quindi considera quell'account come perso
3. **Cambia le password** di tutti gli account degli exchange che potrebbero essere collegati
4. **Abilita l'autenticazione a due fattori (2FA)** su tutti gli account legati alle cripto
5. **Controlla se il tuo account è collegato al codice di qualcun altro.** I truffatori possono ingannarti facendoti firmare una "delega dell'account" che consente loro di controllare il tuo account. [Controlla se ce n'è una e rimuovila](/guides/how-to-check-and-remove-eip-7702-delegation/) se non l'hai configurata tu stesso. Come per la revoca, questo aiuta solo se la tua frase di recupero è ancora al sicuro

Se i fondi vengono svuotati in questo momento, [SEAL 911](https://securityalliance.org/our-work/seal-911) ti mette in contatto con ricercatori di sicurezza volontari che rispondono agli attacchi informatici in corso. Contattali solo tramite il loro sito web ufficiale, poiché anche i truffatori si fingono aiutanti per il recupero.

### Come revocare le approvazioni dei token {#revoke-approvals}

Quando interagisci con un'applicazione decentralizzata (dapp) o uno smart contract, potresti avergli concesso l'autorizzazione a spendere i tuoi token. Se un truffatore ti ha ingannato facendoti approvare un contratto malevolo, può continuare a svuotare i tuoi token anche dopo la truffa iniziale.

Usa questi strumenti per controllare e revocare le approvazioni:

- [Revoke.cash](https://revoke.cash/): connetti il tuo portafoglio per vedere tutte le approvazioni attive e revocarle
- [Revokescout](https://eth.blockscout.com/essential-dapps/revoke): controlla e revoca le approvazioni tramite Blockscout
- [Etherscan Token Approval Checker](https://etherscan.io/tokenapprovalchecker): controlla e revoca le approvazioni tramite Etherscan

<DocLink href="/guides/how-to-revoke-token-access/">
  Guida passo passo: Come revocare l'accesso ai token
</DocLink>

## Se usi un exchange centralizzato {#exchanges}

Gli exchange come Coinbase, Kraken o Binance detengono cripto per tuo conto. A differenza di un portafoglio che controlli, a volte possono congelare o recuperare i fondi che si trovano ancora all'interno della loro piattaforma, quindi contattali rapidamente.

- **Se il tuo account dell'exchange è stato violato,** contatta immediatamente il team di supporto dell'exchange, ma solo tramite il suo sito web o la sua app ufficiale. I falsi account di supporto sui social media e negli annunci di ricerca prendono di mira le persone esattamente in questa situazione. Quindi cambia la tua password, configura di nuovo l'autenticazione a due fattori e controlla la presenza di indirizzi di prelievo, chiavi API o dispositivi che non riconosci
- **Se hai inviato cripto da un exchange a un truffatore,** l'exchange non può annullare il prelievo. Segnalalo comunque all'exchange e alle forze dell'ordine. Se i fondi sono finiti su un altro exchange, quest'ultimo potrebbe essere in grado di congelarli
- **Se una "piattaforma" non ti permette di prelevare** a meno che tu non paghi prima una commissione, una tassa o un deposito, è una truffa. Smetti di inviare denaro. I veri exchange detraggono le commissioni dal tuo saldo; non ti chiedono mai di inviare altro denaro prima
- **Se un exchange chiude o congela i prelievi,** riavere i soldi di solito passa attraverso un processo legale ufficiale, come una richiesta di risarcimento per bancarotta. I truffatori inviano false e-mail di "riscatto dei tuoi fondi" che mostrano il nome dell'exchange ma provengono da un indirizzo diverso, quindi controlla l'indirizzo e-mail completo del mittente, non solo il nome, e segui solo i link dal sito web ufficiale dell'exchange o dall'amministratore nominato dal tribunale

## Se hai comprato un token senza valore {#worthless-tokens}

Chiunque può creare un token, dargli un nome qualsiasi e farlo sembrare prezioso, inclusa una copia di un token reale. Se ne hai comprato uno che è crollato a zero, non può essere venduto o si è rivelato falso:

- **Non inviare altro denaro** o approvare nulla per "sbloccarlo" o venderlo. I token costruiti in modo che solo il creatore possa venderli sono una trappola comune
- **Ignora i token che non ti aspettavi.** Se ne è arrivato uno nel tuo portafoglio, non visitare i link nel suo nome o cercare di venderlo
- **Controlla l'indirizzo del contratto** confrontandolo con quello elencato sul sito web ufficiale del progetto prima di comprare di nuovo qualsiasi cosa
- **Segnala l'indirizzo del contratto del token** su Chainabuse o Etherscan per avvisare gli altri

Le perdite derivanti da un token che perde valore di solito non possono essere recuperate e i creatori anonimi che abbandonano un progetto con i soldi degli investitori (un "rug pull") vengono raramente catturati.

<DocLink href="/guides/how-to-id-scam-tokens/">
  Come identificare i token truffaldini
</DocLink>

## Se hai comprato ETH o token di testnet {#testnet-tokens}

Le testnet sono reti di pratica per gli sviluppatori. I loro ETH e token, come i Sepolia ETH, sono pensati per essere gratuiti e non hanno **nessun valore reale**. Se qualcuno ti ha venduto token di testnet come se fossero reali, o ha promesso di convertirli in ETH reali, era una truffa.

Se il tuo portafoglio mostra un saldo che non ti aspettavi, controlla su quale rete si trova. Gli sviluppatori che hanno bisogno di ETH di testnet possono ottenerli gratuitamente dai [faucet](/developers/docs/networks/#sepolia).

## Segnala indirizzi e siti web truffaldini {#report}

Le segnalazioni aiutano ad avvisare gli altri utenti e possono assistere le indagini delle forze dell'ordine. Documenta tutto: hash delle transazioni, indirizzi del portafoglio, screenshot e qualsiasi comunicazione con il truffatore.

### Segnala un indirizzo truffaldino {#report-address}

- [Chainabuse](https://www.chainabuse.com/): database di segnalazione di truffe e frodi guidato dalla community. Invia segnalazioni e cerca indirizzi truffaldini noti
- [Segnalazione su Etherscan](https://info.etherscan.com/report-address/): segnala un indirizzo sul block explorer di Ethereum più utilizzato
- [CryptoScamDB](https://cryptoscamdb.org/): database open-source che traccia le truffe legate alle criptovalute

### Segnala un sito web o un account social truffaldino {#report-website}

- [PhishTank](https://phishtank.org/): invia e verifica gli URL di phishing
- [Google Safe Browsing](https://safebrowsing.google.com/safebrowsing/report_phish/): segnala i siti di phishing a Google in modo che vengano bloccati su Chrome e altri browser
- [Netcraft](https://report.netcraft.com/report): segnala siti web malevoli e fraudolenti
- Segnala direttamente sulla piattaforma social in cui è avvenuta la truffa (Twitter/X, Discord e Telegram hanno tutti funzioni di segnalazione)

### Segnala alle forze dell'ordine {#report-law-enforcement}

- **Stati Uniti:** [FBI Internet Crime Complaint Center (IC3)](https://www.ic3.gov/)
- **Regno Unito:** [Report Fraud](https://www.reportfraud.police.uk/) (Inghilterra, Galles e Irlanda del Nord; in Scozia, chiama Police Scotland al 101)
- **Unione Europea:** [Europol](https://www.europol.europa.eu/report-a-crime)
- **Altri paesi:** sporgi denuncia presso la polizia locale. Le frodi con criptovalute sono un reato nella maggior parte delle giurisdizioni

## Analizza l'accaduto {#analyze}

Capire dove sono finiti i tuoi fondi può aiutare con le segnalazioni e potrebbe supportare gli sforzi di recupero se i fondi finiscono su un exchange centralizzato.

- [Blockscout](https://eth.blockscout.com/): block explorer open-source per cercare qualsiasi hash della transazione o indirizzo del portafoglio per vedere dove sono stati inviati i fondi
- [Etherscan](https://etherscan.io/): cerca qualsiasi hash della transazione o indirizzo del portafoglio per vedere dove sono stati inviati i fondi
- [Ricerca su Chainabuse](https://www.chainabuse.com/): controlla se un indirizzo è già stato segnalato da altre vittime
- [MetaSleuth](https://metasleuth.io/) di BlockSec: strumento visivo di tracciamento delle transazioni che mappa i flussi di fondi

**Se i fondi sono stati inviati a un exchange centralizzato** (come Coinbase, Binance, Kraken), contatta immediatamente il loro team di supporto con i dettagli della transazione. A volte gli exchange possono congelare gli account segnalati per frode.

## La dura verità {#hard-truth}

Poiché Ethereum è decentralizzato, nessuna autorità centrale può annullare le transazioni o recuperare i fondi rubati. Una volta che una transazione è confermata sulla blockchain, è definitiva.

Segnalare è comunque utile. Le segnalazioni aiutano le forze dell'ordine a rintracciare le reti di frode organizzate e segnalare gli indirizzi su Chainabuse ed Etherscan avverte le future potenziali vittime.

## Fai attenzione alle truffe di recupero {#recovery-scams}

Le truffe di recupero prendono di mira specificamente le persone che hanno già perso dei fondi. I truffatori monitorano i social media in cerca di persone che parlano di essere state truffate, per poi contattarle spacciandosi per "investigatori della blockchain" o "esperti di recupero cripto".

Promettono di rintracciare e recuperare le tue cripto rubate in cambio di una commissione anticipata. Dopo aver pagato, scompaiono. Alcuni si fingono polizia o agenzie governative, o ti indirizzano a falsi siti web per la segnalazione di reati, quindi digita tu stesso l'indirizzo di un sito di segnalazione ufficiale nel tuo browser.

**Nessun servizio legittimo può annullare le transazioni sulla blockchain.** Chiunque prometta questo sta mentendo. Questa è una delle truffe successive più comuni.

## Impara a riconoscere altre truffe {#scam-types}

I truffatori riutilizzano la stessa manciata di trucchi, dai falsi giveaway e gli imitatori alle trappole delle firme. Impararli è il modo migliore per evitare di essere presi di mira di nuovo: vedi [come riconoscere le truffe cripto](/security/scams/).
