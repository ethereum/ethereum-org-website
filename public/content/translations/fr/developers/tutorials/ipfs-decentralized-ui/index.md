---
title: "IPFS pour les interfaces utilisateur décentralisées"
description: "Ce tutoriel apprend au lecteur comment utiliser IPFS pour stocker l'interface utilisateur d'une dapp. Bien que les données et la logique métier de l'application soient décentralisées, sans une interface utilisateur résistante à la censure, les utilisateurs pourraient tout de même en perdre l'accès."
author: Ori Pomerantz
tags:
  - ipfs
  - dapps
  - front-end
skill: beginner
breadcrumb: IPFS pour les interfaces utilisateur de dapps
lang: fr
published: 2024-06-29
---

Vous avez écrit une nouvelle dapp incroyable. Vous avez même écrit une [interface utilisateur](/developers/tutorials/creating-a-wagmi-ui-for-your-contract/) pour celle-ci. Mais maintenant, vous craignez que quelqu'un tente de la censurer en faisant tomber votre interface utilisateur, qui n'est qu'un serveur dans le cloud. Dans ce tutoriel, vous apprendrez comment éviter la censure en plaçant votre interface utilisateur sur le **[système de fichiers interplanétaire (IPFS)](https://docs.ipfs.tech/)** afin que toute personne intéressée puisse l'épingler sur un serveur pour un accès futur.

Vous pourriez utiliser un service d'hébergement tiers pour faire tout le travail. Ce tutoriel s'adresse aux personnes qui veulent en faire assez pour comprendre ce qu'elles font, même si cela demande plus de travail.

## Commencer localement {#getting-started-locally}

Il existe plusieurs [fournisseurs IPFS tiers](https://docs.ipfs.tech/how-to/work-with-pinning-services/#use-a-third-party-pinning-service), mais il est préférable de commencer par exécuter IPFS localement pour les tests.

1. Installez l'[interface utilisateur IPFS](https://docs.ipfs.tech/install/ipfs-desktop/#install-instructions).

2. Créez un répertoire avec votre site web. Si vous utilisez [Vite](https://vite.dev/), compilez le site avec des chemins de ressources relatifs. Les passerelles servent votre site sous `/ipfs/<CID>/`, donc les chemins absolus par défaut (`/assets/...`) ne se chargeraient pas. Exécutez cette commande dans votre projet Vite :

   ```sh
   pnpm vite build --base=./
   ```

   La sortie se trouve dans le répertoire `dist`. Alternativement, définissez `base: './'` dans `vite.config.ts`.

3. Dans IPFS Desktop, cliquez sur **Import > Folder** et sélectionnez le répertoire que vous avez créé à l'étape précédente.

4. Sélectionnez le dossier que vous venez de télécharger et cliquez sur **Rename**. Donnez-lui un nom plus significatif.

5. Sélectionnez-le à nouveau et cliquez sur **Share link**. Copiez l'URL dans le presse-papiers. Le lien sera similaire à `https://ipfs.io/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`. Les passerelles publiques telles que `ipfs.io` sont limitées en débit et peuvent bloquer certains contenus, utilisez donc votre passerelle locale pour les tests.

6. Cliquez sur **Status**. Développez l'onglet **Advanced** pour voir l'adresse de la passerelle. Par exemple, sur mon système, l'adresse est `http://127.0.0.1:8080`.

7. Combinez le chemin de l'étape du lien avec l'adresse de la passerelle pour trouver votre adresse. Par exemple, pour l'exemple ci-dessus, l'URL est `http://127.0.0.1:8080/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`. Ouvrez cette URL dans un navigateur pour voir votre site.

## Téléversement {#uploading}

Vous pouvez donc maintenant utiliser IPFS pour servir des fichiers localement, ce qui n'est pas très excitant. L'étape suivante consiste à les rendre disponibles pour le monde entier lorsque vous êtes hors ligne.

Il existe un certain nombre de [services d'épinglage](https://docs.ipfs.tech/concepts/persistence/#pinning-services) bien connus. Choisissez-en un. Quel que soit le service que vous utilisez, vous devez créer un compte et lui fournir l'**identifiant de contenu (CID)** dans votre IPFS Desktop.

Personnellement, j'ai trouvé que [4EVERLAND](https://docs.4everland.org/storage/4ever-pin/guides) était le plus facile à utiliser. Voici les instructions pour l'utiliser :

1. Accédez au [tableau de bord](https://dashboard.4everland.org/overview) et connectez-vous avec votre portefeuille.

2. Dans la barre latérale gauche, cliquez sur **Storage > 4EVER Pin**.

3. Cliquez sur **Upload > Selected CID**. Donnez un nom à votre contenu et fournissez le CID depuis IPFS Desktop. Un CID est soit un CID de version 0, qui commence par `Qm` (par exemple, `QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`), soit un [CID de version 1](https://docs.ipfs.tech/concepts/content-addressing/#version-1-v1), qui commence généralement par `bafy` (par exemple, `bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im`).

4. Le statut initial est **Queued**. Rechargez jusqu'à ce qu'il passe à **Pinned**.

5. Cliquez sur votre CID pour obtenir le lien. Vous pouvez voir mon application [ici](https://bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im.ipfs.dweb.link/).

6. Les comptes gratuits ont un stockage et une durée d'épinglage limités. Consultez la [tarification de 4EVERLAND](https://docs.4everland.org/get-started/billing-and-pricing) pour connaître les conditions actuelles.

## Utilisation depuis IPFS {#using-from-ipfs}

À ce stade, vous disposez d'un lien vers une passerelle centralisée qui sert votre contenu IPFS. En bref, votre interface utilisateur est peut-être un peu plus sûre, mais elle n'est toujours pas résistante à la censure. Pour une véritable résistance à la censure, les utilisateurs doivent utiliser IPFS [directement depuis un navigateur](https://docs.ipfs.tech/install/ipfs-companion/#prerequisites).

Une fois que vous l'avez installé (et que l'IPFS de bureau fonctionne), vous pouvez aller sur `/ipfs/<CID>` sur n'importe quelle passerelle (par exemple, `http://127.0.0.1:8080/ipfs/<CID>`) et vous obtiendrez ce contenu, servi de manière décentralisée.

## Inconvénients {#drawbacks}

Vous ne pouvez pas supprimer de manière fiable les fichiers IPFS, donc tant que vous modifiez votre interface utilisateur, il est probablement préférable de la laisser centralisée, ou d'utiliser le [système de noms interplanétaire (IPNS)](https://docs.ipfs.tech/concepts/ipns/#mutability-in-ipfs), un système qui fournit une mutabilité par-dessus IPFS. Bien sûr, tout ce qui est mutable peut être censuré, dans le cas d'IPNS en faisant pression sur la personne possédant la clé privée à laquelle il correspond.

De plus, certains paquets ont un problème avec IPFS, donc si votre site web est très compliqué, ce n'est peut-être pas une bonne solution. Et bien sûr, tout ce qui repose sur l'intégration de serveurs ne peut pas être décentralisé simplement en ayant le côté client sur IPFS.

## Découvrabilité via ENS {#discoverability}

Vous pouvez définir le [hash de contenu](https://docs.ens.domains/ensip/7) d'un nom ENS (comme vitalik.eth) sur votre CID IPFS. Les utilisateurs peuvent ensuite accéder à votre site via une passerelle compatible ENS telle que [eth.limo](https://eth.limo/) (par exemple, `https://vitalik.eth.limo`), ou directement dans les navigateurs qui résolvent les noms ENS. N'oubliez pas que la mise à jour du hash de contenu est une transaction onchain, donc chaque nouvelle version de votre interface utilisateur en nécessite une.

## Conclusion {#conclusion}

Tout comme Ethereum vous permet de décentraliser les aspects de base de données et de logique métier de votre application décentralisée (dapp), IPFS vous permet de décentraliser l'interface utilisateur. Cela vous permet de fermer un vecteur d'attaque supplémentaire contre votre dapp.

[Voir ici pour plus de mes travaux](https://cryptodocguy.pro/).
