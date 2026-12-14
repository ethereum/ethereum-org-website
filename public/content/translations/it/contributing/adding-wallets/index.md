---
title: Aggiungere portafogli
description: La politica che utilizziamo per aggiungere un portafoglio su ethereum.org
lang: it
---

Vogliamo assicurarci di mostrare una varietà di portafogli che coprano il panorama ricco di funzionalità dei portafogli, in modo che gli utenti possano navigare su Ethereum in modo sicuro.

Chiunque è libero di suggerire l'aggiunta di un portafoglio su ethereum.org. Se c'è un portafoglio che ci è sfuggito, suggeriscilo!

I portafogli sono attualmente elencati su:

- [ethereum.org/wallets/find-wallet/](/wallets/find-wallet/)

I portafogli cambiano rapidamente su Ethereum. Abbiamo cercato di creare un quadro equo per la valutazione su ethereum.org, ma i criteri di inserimento cambieranno e si evolveranno nel tempo.

## Il quadro decisionale {#the-decision-framework}

### Criteri di inclusione: i requisiti fondamentali {#the-must-haves}

- **Un prodotto testato per la sicurezza**: che sia tramite audit, un team di sicurezza interno, codice open source o qualche altro metodo, la sicurezza del tuo portafoglio deve essere affidabile. Questo riduce il rischio per i nostri utenti e ci dimostra che prendi la sicurezza sul serio.
- **Un portafoglio "live" da oltre sei mesi OPPURE rilasciato da un gruppo con una comprovata esperienza**: questa è un'altra indicazione di sicurezza. Sei mesi sono un buon lasso di tempo per individuare bug critici e vulnerabilità. Richiediamo sei mesi per aiutare a filtrare i fork che vengono rapidamente abbandonati come progetti.
- **Sviluppato da un team attivo**: questo aiuta a garantire la qualità e che un utente riceverà supporto per le proprie richieste.
- **Informazioni di inserimento oneste e accurate**: ci si aspetta che qualsiasi inserimento suggerito dai progetti sia accompagnato da informazioni oneste e accurate. I prodotti che falsificano le informazioni di inserimento, come dichiarare che il prodotto è "open source" quando non lo è, verranno rimossi.
- **Prezzi chiari**: i portafogli a pagamento, inclusi quelli basati su abbonamento, possono essere elencati. Eventuali commissioni che gli utenti pagano per utilizzare il portafoglio devono essere indicate chiaramente nelle informazioni dell'elenco.
- **Punto di contatto**: un punto di contatto per il portafoglio ci aiuterà notevolmente a ottenere informazioni accurate quando vengono apportate modifiche. Questo manterrà gestibile l'aggiornamento di ethereum.org durante la raccolta di informazioni future.
- **Supporta l'attuale mercato delle commissioni di Ethereum**: il tuo portafoglio deve supportare le commissioni di transazione dinamiche per l'account e i meccanismi di transazione che utilizza sulla Mainnet di Ethereum e non deve basarsi esclusivamente sulle transazioni `gasPrice` legacy. Questo requisito può essere soddisfatto tramite transazioni EIP-1559, EIP-7702 o l'astrazione dell'account ERC-4337.
- **Buona esperienza utente**: sebbene l'UX sia soggettiva, se diversi membri del team principale testano il prodotto e lo trovano difficile da usare, ci riserviamo il diritto di rifiutare il portafoglio e forniremo invece suggerimenti utili per migliorarlo. Questo viene fatto per proteggere la nostra base di utenti, che è composta principalmente da principianti.
- **Incentrato su Ethereum**: un portafoglio deve fornire un'esperienza incentrata principalmente su Ethereum. Ciò significa che Ethereum (o qualsiasi layer 2 (l2)) è impostato come rete predefinita, gli asset ERC sono adeguatamente supportati e le funzionalità sono allineate con l'ecosistema di Ethereum. I portafogli che danno priorità nell'interfaccia utente a layer 1 alternativi non verranno elencati. 

### Rimozioni di prodotti {#product-removals}

- **Informazioni aggiornate**: i fornitori di portafogli sono responsabili di inviare nuovamente le informazioni del proprio portafoglio ogni 6 mesi per garantire la validità e la pertinenza delle informazioni fornite (anche se non ci sono modifiche al loro prodotto). Se il team del prodotto non lo fa, ethereum.org potrebbe rimuovere il progetto dalla pagina. 

### Altri criteri: i requisiti opzionali {#the-nice-to-haves}

- **Accessibile a livello globale**: il tuo portafoglio non ha limitazioni geografiche o requisiti KYC che escludono determinate persone dall'accesso al tuo servizio.
- **Disponibile in più lingue**: il tuo portafoglio è tradotto in più lingue, consentendo agli utenti di tutto il mondo di accedervi.
- **Open source**: l'intera base di codice del tuo progetto (non solo i moduli) dovrebbe essere accessibile e dovresti accettare PR dalla comunità più ampia.
- **Non-custodial**: gli utenti controllano i propri fondi. Se il tuo prodotto scompare, gli utenti possono ancora accedere e spostare i propri fondi.
- **Supporto per portafoglio hardware**: gli utenti possono connettere il proprio portafoglio hardware per firmare le transazioni.
- **WalletConnect**: gli utenti possono connettersi alle applicazioni decentralizzate (dapp) utilizzando WalletConnect.
- **Importazione di endpoint RPC di Ethereum**: gli utenti possono importare i dati RPC del nodo, consentendo loro di connettersi a un nodo di loro scelta o ad altre reti compatibili con l'EVM.
- **NFT**: gli utenti sono in grado di visualizzare e interagire con i propri NFT nel portafoglio.
- **Connessione alle applicazioni di Ethereum**: gli utenti sono in grado di connettersi e utilizzare le applicazioni di Ethereum.
- **Staking**: gli utenti sono in grado di mettere in staking direttamente tramite il portafoglio.
- **Swap**: gli utenti sono in grado di effettuare swap di token tramite il portafoglio.
- **Reti multichain**: il tuo portafoglio supporta l'accesso degli utenti a più reti blockchain per impostazione predefinita.
- **Reti layer 2**: il tuo portafoglio supporta l'accesso degli utenti alle reti layer 2 (l2) per impostazione predefinita.
- **Personalizzazione delle commissioni del gas**: il tuo portafoglio consente agli utenti di regolare le commissioni di transazione o la priorità.
- **Supporto ENS**: il tuo portafoglio consente agli utenti di inviare transazioni a nomi ENS.
- **Supporto ERC-20**: il tuo portafoglio consente agli utenti di importare contratti di token ERC-20, oppure interroga e visualizza automaticamente i token ERC-20.
- **Acquisto di cripto**: il tuo portafoglio supporta gli utenti nell'acquisto diretto e nell'inserimento nel mondo delle cripto.
- **Vendita per valuta fiat**: il tuo portafoglio supporta gli utenti nella vendita e nel prelievo in valuta fiat direttamente su carta o conto bancario.
- **Multisig**: il tuo portafoglio supporta firme multiple per firmare una transazione.
- **Recupero sociale**: il tuo portafoglio supporta i tutori e un utente può recuperare il proprio portafoglio se perde la propria frase seme utilizzando questi tutori.
- **Team di supporto dedicato**: il tuo portafoglio ha un team di supporto dedicato a cui gli utenti possono rivolgersi in caso di problemi.
- **Risorse educative/documentazione**: il tuo prodotto dovrebbe avere un'esperienza di inserimento ben progettata per aiutare ed educare gli utenti. Oppure prove di contenuti pratici come articoli o video.

## Aggiungere un portafoglio {#adding-a-wallet}

Se desideri aggiungere un portafoglio su ethereum.org, crea una issue su GitHub. La descrizione del portafoglio che fornisci nella issue viene mostrata nella pagina del portafoglio, quindi limitati a una o due frasi oggettive.

<ButtonLink href="https://github.com/ethereum/ethereum-org-website/issues/new?assignees=&labels=wallet+%3Apurse%3A&template=suggest_wallet.yaml">
  Crea una issue
</ButtonLink>

## Manutenzione {#maintenance}

Data la natura fluida di Ethereum, team e prodotti vanno e vengono e l'innovazione avviene quotidianamente, quindi effettueremo controlli di routine dei nostri contenuti per:

- assicurarci che tutti i portafogli e le dapp elencati soddisfino ancora i nostri criteri
- verificare che non ci siano prodotti suggeriti che soddisfano i nostri criteri più di quelli attualmente elencati

Alcuni attributi del portafoglio, come il supporto ERC-5792, sono presi da [Walletbeat](https://github.com/walletbeat/walletbeat) dove valuta il portafoglio. Se uno di questi valori è errato, invia una correzione a Walletbeat; ci sincronizziamo periodicamente da esso. I portafogli che Walletbeat non copre vengono aggiornati tramite la normale ripresentazione semestrale.

ethereum.org è mantenuto dalla comunità open source e ci affidiamo alla comunità per aiutarci a mantenerlo aggiornato. Se noti informazioni sui portafogli elencati che devono essere aggiornate, per favore [apri una issue](https://github.com/ethereum/ethereum-org-website/issues/new?assignees=&labels=wallet+%3Apurse%3A&template=suggest_wallet.yaml) o una [pull request](https://github.com/ethereum/ethereum-org-website/pulls)!


## Termini di utilizzo {#terms-of-use}

Fai riferimento anche ai nostri [termini di utilizzo](/terms-of-use/). Le informazioni su ethereum.org sono fornite esclusivamente a scopo informativo generale.
