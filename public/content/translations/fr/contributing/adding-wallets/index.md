---
title: Ajouter des portefeuilles
description: La politique que nous utilisons lors de l'ajout d'un portefeuille sur ethereum.org
lang: fr
---

Nous voulons nous assurer de présenter une variété de portefeuilles couvrant le paysage riche en fonctionnalités des portefeuilles afin que les utilisateurs puissent naviguer sur Ethereum en toute confiance.

Tout le monde est libre de suggérer l'ajout d'un portefeuille sur ethereum.org. S'il y a un portefeuille que nous avons manqué, n'hésitez pas à le suggérer !

Les portefeuilles sont actuellement répertoriés sur :

- [ethereum.org/wallets/find-wallet/](/wallets/find-wallet/)

Les portefeuilles évoluent rapidement sur Ethereum. Nous avons essayé de créer un cadre équitable pour leur prise en compte sur ethereum.org, mais les critères de référencement changeront et évolueront avec le temps.

## Le cadre de décision {#the-decision-framework}

### Critères d'inclusion : les indispensables {#the-must-haves}

- **Un produit dont la sécurité a été testée** - que ce soit par un audit, une équipe de sécurité interne, du code open source ou toute autre méthode, la sécurité de votre portefeuille doit être fiable. Cela réduit les risques pour nos utilisateurs et nous montre que vous prenez la sécurité au sérieux.
- **Un portefeuille qui est « en ligne » depuis plus de six mois OU publié par un groupe ayant fait ses preuves** - c'est une autre indication de sécurité. Six mois constituent un délai raisonnable pour que les bugs critiques et les failles aient été découverts. Nous demandons six mois pour aider à filtrer les forks qui sont rapidement abandonnés en tant que projets.
- **Développé par une équipe active** - cela permet de garantir la qualité et de s'assurer qu'un utilisateur obtiendra de l'aide pour ses questions.
- **Des informations de référencement honnêtes et précises** - il est attendu que toute suggestion de référencement de projets soit accompagnée d'informations honnêtes et précises. Les produits qui falsifient les informations de référencement, par exemple en déclarant que votre produit est « open source » alors qu'il ne l'est pas, seront supprimés.
- **Tarification claire** - les portefeuilles payants, y compris ceux basés sur un abonnement, peuvent être répertoriés. Tous les frais que les utilisateurs paient pour utiliser le portefeuille doivent être clairement indiqués dans les informations de référencement.
- **Point de contact** - Un point de contact pour le portefeuille nous aidera grandement à obtenir des informations précises lorsque des modifications sont apportées. Cela permettra de garder la mise à jour d'ethereum.org gérable lors de la collecte d'informations futures.
- **Prend en charge le marché des frais actuel d'Ethereum** - votre portefeuille doit prendre en charge les frais de transaction dynamiques pour le compte et les mécanismes de transaction qu'il utilise sur le réseau principal Ethereum, et ne doit pas s'appuyer exclusivement sur les transactions `gasPrice` héritées. Cela peut être satisfait par des transactions EIP-1559, EIP-7702 ou l'abstraction de compte ERC-4337.
- **Bonne expérience utilisateur** - Bien que l'UX soit subjective, si plusieurs membres de l'équipe principale testent le produit et le trouvent difficile à utiliser, nous nous réservons le droit de rejeter le portefeuille et fournirons plutôt des suggestions utiles pour l'améliorer. Cela est fait pour protéger notre base d'utilisateurs qui est principalement composée de débutants.
- **Axé sur Ethereum** - Un portefeuille doit offrir une expérience principalement axée sur Ethereum. Cela signifie qu'Ethereum (ou toute couche 2 (l2)) est défini comme le réseau par défaut, que les actifs ERC sont correctement pris en charge et que les fonctionnalités sont alignées sur l'écosystème Ethereum. Les portefeuilles qui donnent la priorité aux couches 1 alternatives dans l'interface utilisateur ne seront pas répertoriés. 

### Retraits de produits {#product-removals}

- **Informations mises à jour** - Les fournisseurs de portefeuilles sont tenus de soumettre à nouveau les informations de leur portefeuille tous les 6 mois pour garantir la validité et la pertinence des informations fournies (même s'il n'y a aucun changement sur leur produit). Si l'équipe du produit ne le fait pas, ethereum.org peut retirer le projet de la page. 

### Autres critères : les atouts supplémentaires {#the-nice-to-haves}

- **Accessible mondialement** - votre portefeuille n'a pas de limitations géographiques ou d'exigences KYC qui excluent certaines personnes de l'accès à votre service.
- **Disponible en plusieurs langues** - votre portefeuille est traduit en plusieurs langues, permettant aux utilisateurs du monde entier d'y accéder.
- **Open source** - l'ensemble de la base de code de votre projet (et pas seulement les modules) doit être accessible et vous devez accepter les PR (Pull Requests) de la communauté au sens large.
- **Non dépositaire** - les utilisateurs contrôlent leurs fonds. Si votre produit disparaît, les utilisateurs peuvent toujours accéder à leurs fonds et les déplacer.
- **Prise en charge des portefeuilles matériels** - les utilisateurs peuvent connecter leur portefeuille matériel pour signer des transactions.
- **WalletConnect** - les utilisateurs peuvent se connecter aux applications décentralisées (dapps) en utilisant WalletConnect.
- **Importation de points de terminaison RPC Ethereum** - les utilisateurs peuvent importer des données RPC de nœud, leur permettant de se connecter à un nœud de leur choix, ou à d'autres réseaux compatibles EVM.
- **NFT** - les utilisateurs peuvent voir et interagir avec leurs NFT dans le portefeuille.
- **Connexion aux applications Ethereum** - les utilisateurs peuvent se connecter et utiliser des applications Ethereum.
- **Staking** - les utilisateurs peuvent staker directement via le portefeuille.
- **Échanges** - les utilisateurs peuvent échanger des jetons via le portefeuille.
- **Réseaux multichaînes** - votre portefeuille permet aux utilisateurs d'accéder à plusieurs réseaux de chaînes de blocs par défaut.
- **Réseaux de couche 2** - votre portefeuille permet aux utilisateurs d'accéder aux réseaux de couche 2 (l2) par défaut.
- **Personnalisation des frais de gaz** - votre portefeuille permet aux utilisateurs d'ajuster leurs frais de transaction ou leur priorité.
- **Prise en charge d'ENS** - votre portefeuille permet aux utilisateurs d'envoyer des transactions vers des noms ENS.
- **Prise en charge des ERC-20** - votre portefeuille permet aux utilisateurs d'importer des contrats de jetons ERC-20, ou interroge et affiche automatiquement les jetons ERC-20.
- **Achat de crypto** - votre portefeuille permet aux utilisateurs d'acheter directement et de faciliter leur intégration à la crypto.
- **Vente contre monnaie fiduciaire** - votre portefeuille permet aux utilisateurs de vendre et de retirer en monnaie fiduciaire directement sur une carte ou un compte bancaire.
- **Multisig** - votre portefeuille prend en charge les signatures multiples pour signer une transaction.
- **Récupération sociale** - votre portefeuille prend en charge les gardiens et un utilisateur peut récupérer son portefeuille s'il perd sa phrase secrète en utilisant ces gardiens.
- **Équipe d'assistance dédiée** - votre portefeuille dispose d'une équipe d'assistance dédiée vers laquelle les utilisateurs peuvent se tourner lorsqu'ils rencontrent des problèmes.
- **Ressources éducatives/documentation** - votre produit doit offrir une expérience d'intégration bien conçue pour aider et éduquer les utilisateurs. Ou des preuves de contenu explicatif comme des articles ou des vidéos.

## Ajouter un portefeuille {#adding-a-wallet}

Si vous souhaitez ajouter un portefeuille sur ethereum.org, créez un ticket sur GitHub. La description du portefeuille que vous donnez dans le ticket est affichée sur la page du portefeuille, limitez-la donc à une ou deux phrases factuelles.

<ButtonLink href="https://github.com/ethereum/ethereum-org-website/issues/new?assignees=&labels=wallet+%3Apurse%3A&template=suggest_wallet.yaml">
  Créer un ticket
</ButtonLink>

## Maintenance {#maintenance}

Étant donné la nature fluide d'Ethereum, les équipes et les produits vont et viennent et l'innovation est quotidienne, nous entreprendrons donc des vérifications de routine de notre contenu pour :

- nous assurer que tous les portefeuilles et applications décentralisées (dapps) répertoriés remplissent toujours nos critères
- vérifier qu'il n'y a pas de produits suggérés qui répondent à plus de critères que ceux actuellement répertoriés

Certains attributs de portefeuille, tels que la prise en charge d'ERC-5792, sont tirés de [Walletbeat](https://github.com/walletbeat/walletbeat) où il évalue le portefeuille. Si l'une de ces valeurs est erronée, veuillez soumettre une correction à Walletbeat ; nous nous synchronisons périodiquement à partir de celui-ci. Les portefeuilles que Walletbeat ne couvre pas sont mis à jour via la resoumission régulière de 6 mois.

ethereum.org est maintenu par la communauté open source et nous comptons sur la communauté pour nous aider à le garder à jour. Si vous remarquez des informations sur les portefeuilles répertoriés qui doivent être mises à jour, veuillez [ouvrir un ticket](https://github.com/ethereum/ethereum-org-website/issues/new?assignees=&labels=wallet+%3Apurse%3A&template=suggest_wallet.yaml) ou [soumettre une pull request](https://github.com/ethereum/ethereum-org-website/pulls) !


## Conditions d'utilisation {#terms-of-use}

Veuillez également vous référer à nos [conditions d'utilisation](/terms-of-use/). Les informations sur ethereum.org sont fournies uniquement à des fins d'information générale.
