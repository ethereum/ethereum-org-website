---
title: "J'ai été victime d'une arnaque ou j'ai perdu des fonds"
metaTitle: Aide et signalement d'arnaques
description: "Que faire si vous avez été victime d'une arnaque, comment sécuriser vos actifs restants et où signaler la fraude."
lang: fr
---

Les arnaques aux cryptomonnaies ciblent des personnes de tous niveaux d'expérience, y compris des professionnels de la finance et de la technologie. Vous n'êtes pas seul, et être ici est la bonne première étape.

<Alert variant="error">
<AlertEmoji text=":rotating_light:"/>
<AlertContent>
<AlertDescription>

**Personne ne peut annuler les transactions sur la chaîne de blocs.** Si quelqu'un vous contacte en prétendant pouvoir récupérer vos fonds moyennant des frais, il s'agit presque certainement d'une deuxième arnaque. Voir les [arnaques à la récupération](#recovery-scams) ci-dessous.

</AlertDescription>
</AlertContent>
</Alert>

## Que s'est-il passé ? {#what-happened}

- [J'ai envoyé de la crypto à un arnaqueur, ou j'ai signé quelque chose que je n'aurais pas dû](#secure-assets)
- [Mon compte sur une plateforme d'échange a été piraté, ou je ne peux pas retirer mes fonds](#exchanges)
- [J'ai acheté un jeton qui ne vaut rien ou que je ne peux pas vendre](#worthless-tokens)
- [J'ai acheté des ETH ou des jetons de réseau de test](#testnet-tokens)
- [Quelqu'un me propose de récupérer mes fonds](#recovery-scams)

## Sécuriser vos actifs restants {#secure-assets}

Si vous avez interagi avec un arnaqueur ou si vous soupçonnez que votre portefeuille est compromis, prenez ces mesures immédiatement. Si votre compte est vide, n'y envoyez pas d'ETH pour payer des frais : un compte compromis peut être configuré pour s'emparer instantanément de tout ce qui y arrive.

1. **Déplacez les fonds restants** vers un nouveau portefeuille avec une **nouvelle phrase de récupération**, créé sur un appareil en lequel vous avez confiance. Un nouveau compte dans le même portefeuille n'est pas sûr
2. **Révoquez les approbations de jetons.** Les arnaqueurs vous incitent souvent à approuver des dépenses illimitées de jetons. La révocation de ces autorisations empêche que votre portefeuille ne se vide davantage. Si votre phrase de récupération ou votre clé privée a été exposée, ignorez cette étape : l'arnaqueur peut déplacer vos jetons directement, considérez donc ce compte comme perdu
3. **Changez les mots de passe** de tous les comptes de plateformes d'échange qui pourraient y être liés
4. **Activez l'authentification à deux facteurs (2FA)** sur tous les comptes liés aux cryptos
5. **Vérifiez si votre compte est lié au code de quelqu'un d'autre.** Les arnaqueurs peuvent vous inciter à signer une « délégation de compte » qui leur permet de contrôler votre compte. [Vérifiez s'il y en a une et supprimez-la](/guides/how-to-check-and-remove-eip-7702-delegation/) si vous ne l'avez pas configurée vous-même. Tout comme la révocation, cela n'est utile que si votre phrase de récupération est toujours en sécurité

Si des fonds sont en train d'être siphonnés en ce moment même, [SEAL 911](https://securityalliance.org/our-work/seal-911) vous met en relation avec des chercheurs en sécurité bénévoles qui répondent aux piratages actifs. Ne les contactez que par le biais de leur site web officiel, car les arnaqueurs se font également passer pour des assistants à la récupération.

### Comment révoquer les approbations de jetons {#revoke-approvals}

Lorsque vous interagissez avec une application décentralisée (dapp) ou un contrat intelligent, vous lui avez peut-être accordé l'autorisation de dépenser vos jetons. Si un arnaqueur vous a incité à approuver un contrat malveillant, il peut continuer à vider vos jetons même après l'arnaque initiale.

Utilisez ces outils pour vérifier et révoquer les approbations :

- [Revoke.cash](https://revoke.cash/) : connectez votre portefeuille pour voir toutes les approbations actives et les révoquer
- [Revokescout](https://eth.blockscout.com/essential-dapps/revoke) : vérifiez et révoquez les approbations via Blockscout
- [Vérificateur d'approbation de jetons Etherscan](https://etherscan.io/tokenapprovalchecker) : vérifiez et révoquez les approbations via Etherscan

<DocLink href="/guides/how-to-revoke-token-access/">
  Guide étape par étape : Comment révoquer l'accès aux jetons
</DocLink>

## Si vous utilisez une plateforme d'échange centralisée {#exchanges}

Les plateformes d'échange comme Coinbase, Kraken ou Binance détiennent de la crypto en votre nom. Contrairement à un portefeuille que vous contrôlez, elles peuvent parfois geler ou récupérer des fonds qui se trouvent encore sur leur plateforme, alors contactez-les rapidement.

- **Si votre compte sur une plateforme d'échange a été piraté,** contactez immédiatement l'équipe d'assistance de la plateforme, mais uniquement via son site web ou son application officielle. De faux comptes d'assistance sur les réseaux sociaux et dans les annonces de recherche ciblent les personnes se trouvant exactement dans cette situation. Ensuite, changez votre mot de passe, configurez à nouveau l'authentification à deux facteurs et vérifiez s'il y a des adresses de retrait, des clés API ou des appareils que vous ne reconnaissez pas
- **Si vous avez envoyé de la crypto depuis une plateforme d'échange à un arnaqueur,** la plateforme ne peut pas annuler le retrait. Signalez-le tout de même à la plateforme d'échange et aux forces de l'ordre. Si les fonds ont atterri sur une autre plateforme d'échange, cette dernière pourrait être en mesure de les geler
- **Si une « plateforme » ne vous permet pas de retirer** à moins que vous ne payiez d'abord des frais, une taxe ou un dépôt, c'est une arnaque. Arrêtez d'envoyer de l'argent. Les vraies plateformes d'échange déduisent les frais de votre solde ; elles ne vous demandent jamais d'en envoyer davantage au préalable
- **Si une plateforme d'échange ferme ou gèle les retraits,** la récupération de l'argent passe généralement par une procédure légale officielle, telle qu'une réclamation de faillite. Les arnaqueurs envoient de faux e-mails de type « réclamez vos fonds » qui affichent le nom de la plateforme d'échange mais proviennent d'une adresse différente, alors vérifiez l'adresse e-mail complète de l'expéditeur, pas seulement le nom, et ne suivez que les liens provenant du site web officiel de la plateforme d'échange ou de l'administrateur nommé par le tribunal

## Si vous avez acheté un jeton qui ne vaut rien {#worthless-tokens}

N'importe qui peut créer un jeton, lui donner n'importe quel nom et lui donner l'apparence d'avoir de la valeur, y compris une copie d'un vrai jeton. Si vous en avez acheté un qui s'est effondré à zéro, qui ne peut pas être vendu ou qui s'est avéré être un faux :

- **N'envoyez pas plus d'argent** et n'approuvez rien pour le « débloquer » ou le vendre. Les jetons conçus de manière à ce que seul le créateur puisse les vendre sont un piège courant
- **Ignorez les jetons que vous n'attendiez pas.** Si l'un d'eux est arrivé dans votre portefeuille, ne visitez pas les liens à son nom et n'essayez pas de le vendre
- **Vérifiez l'adresse du contrat** par rapport à celle indiquée sur le site web officiel du projet avant d'acheter à nouveau quoi que ce soit
- **Signalez l'adresse du contrat du jeton** sur Chainabuse ou Etherscan pour avertir les autres

Les pertes dues à la perte de valeur d'un jeton ne peuvent généralement pas être récupérées, et les créateurs anonymes qui abandonnent un projet avec l'argent des investisseurs (un « rug pull ») sont rarement attrapés.

<DocLink href="/guides/how-to-id-scam-tokens/">
  Comment identifier les jetons frauduleux
</DocLink>

## Si vous avez acheté des ETH ou des jetons de réseau de test {#testnet-tokens}

Les réseaux de test sont des réseaux d'entraînement pour les développeurs. Leurs ETH et leurs jetons, tels que les ETH Sepolia, sont censés être gratuits et n'ont **aucune valeur réelle**. Si quelqu'un vous a vendu des jetons de réseau de test comme s'ils étaient réels, ou a promis de les convertir en vrais ETH, c'était une arnaque.

Si votre portefeuille affiche un solde auquel vous ne vous attendiez pas, vérifiez sur quel réseau il se trouve. Les développeurs qui ont besoin d'ETH de réseau de test peuvent en obtenir gratuitement via des [faucets](/developers/docs/networks/#sepolia).

## Signaler les adresses et sites web frauduleux {#report}

Le signalement permet d'avertir d'autres utilisateurs et peut aider les enquêtes des forces de l'ordre. Documentez tout : hachages de transaction, adresses de portefeuille, captures d'écran et toute communication avec l'arnaqueur.

### Signaler une adresse frauduleuse {#report-address}

- [Chainabuse](https://www.chainabuse.com/) : base de données communautaire de signalement d'arnaques et de fraudes. Soumettez des signalements et recherchez des adresses frauduleuses connues
- [Signalement Etherscan](https://info.etherscan.com/report-address/) : signalez une adresse sur l'explorateur de blocs Ethereum le plus utilisé
- [CryptoScamDB](https://cryptoscamdb.org/) : base de données open-source de suivi des arnaques aux cryptomonnaies

### Signaler un site web ou un compte de réseau social frauduleux {#report-website}

- [PhishTank](https://phishtank.org/) : soumettez et vérifiez les URL d'hameçonnage
- [Navigation sécurisée Google](https://safebrowsing.google.com/safebrowsing/report_phish/) : signalez les sites d'hameçonnage à Google afin qu'ils soient bloqués dans Chrome et d'autres navigateurs
- [Netcraft](https://report.netcraft.com/report) : signalez les sites web malveillants et frauduleux
- Signalez directement sur la plateforme de réseau social où l'arnaque s'est produite (Twitter/X, Discord, Telegram ont tous des fonctionnalités de signalement)

### Signaler aux forces de l'ordre {#report-law-enforcement}

- **États-Unis :** [FBI Internet Crime Complaint Center (IC3)](https://www.ic3.gov/)
- **Royaume-Uni :** [Report Fraud](https://www.reportfraud.police.uk/) (Angleterre, Pays de Galles et Irlande du Nord ; en Écosse, appelez Police Scotland au 101)
- **Union européenne :** [Europol](https://www.europol.europa.eu/report-a-crime)
- **Autres pays :** déposez une plainte auprès de votre police locale. La fraude aux cryptomonnaies est un crime dans la plupart des juridictions

## Analyser ce qui s'est passé {#analyze}

Comprendre où sont allés vos fonds peut aider pour les signalements et peut soutenir les efforts de récupération si les fonds atterrissent sur une plateforme d'échange centralisée.

- [Blockscout](https://eth.blockscout.com/) : explorateur de blocs open-source pour rechercher n'importe quel hachage de transaction ou adresse de portefeuille afin de voir où les fonds ont été envoyés
- [Etherscan](https://etherscan.io/) : recherchez n'importe quel hachage de transaction ou adresse de portefeuille pour voir où les fonds ont été envoyés
- [Recherche Chainabuse](https://www.chainabuse.com/) : vérifiez si une adresse a déjà été signalée par d'autres victimes
- [MetaSleuth](https://metasleuth.io/) par BlockSec : outil visuel de traçage de transactions qui cartographie les flux de fonds

**Si les fonds ont été envoyés vers une plateforme d'échange centralisée** (comme Coinbase, Binance, Kraken), contactez immédiatement leur équipe d'assistance avec les détails de la transaction. Les plateformes d'échange peuvent parfois geler les comptes signalés pour fraude.

## La dure réalité {#hard-truth}

Parce qu'Ethereum est décentralisé, aucune autorité centrale ne peut annuler les transactions ou récupérer les fonds volés. Une fois qu'une transaction est confirmée sur la chaîne de blocs, elle est définitive.

Le signalement reste utile. Les signalements aident les forces de l'ordre à traquer les réseaux de fraude organisés, et le signalement des adresses sur Chainabuse et Etherscan avertit les futures victimes potentielles.

## Méfiez-vous des arnaques à la récupération {#recovery-scams}

Les arnaques à la récupération ciblent spécifiquement les personnes qui ont déjà perdu des fonds. Les arnaqueurs surveillent les réseaux sociaux à la recherche de personnes parlant d'avoir été arnaquées, puis les contactent en se faisant passer pour des « enquêteurs de la chaîne de blocs » ou des « experts en récupération de crypto ».

Ils promettent de retracer et de récupérer votre crypto volée moyennant des frais initiaux. Après avoir payé, ils disparaissent. Certains se font passer pour la police ou des agences gouvernementales, ou vous renvoient vers de faux sites web de signalement de crimes, alors tapez vous-même l'adresse d'un site de signalement officiel dans votre navigateur.

**Aucun service légitime ne peut annuler les transactions sur la chaîne de blocs.** Quiconque promet cela ment. C'est l'une des arnaques de suivi les plus courantes.

## Apprenez à repérer d'autres arnaques {#scam-types}

Les arnaqueurs réutilisent la même poignée d'astuces, des fausses distributions gratuites et usurpateurs d'identité aux pièges à signature. Les apprendre est le meilleur moyen d'éviter d'être à nouveau ciblé : voir [comment repérer les arnaques crypto](/security/scams/).
