---
title: Jetons non fongibles (NFT)
metaTitle: Qu'est-ce qu'un NFT ? Signification, exemples et fonctionnement des NFT
description: "Découvrez comment les jetons non fongibles fonctionnent sur Ethereum, ce que signifie posséder un NFT, et comment vérifier le jeton, ses métadonnées et les droits qui l'accompagnent."
lang: fr
template: use-cases
sidebarDepth: 2
image: /images/infrastructure_transparent.png
alt: "Un logo Eth affiché via un hologramme."
summaryPoints:
  - "Un NFT est un jeton distinct qui peut représenter un élément tel qu'un billet ou un objet de collection."
  - "Vous pouvez vérifier qui détient un jeton sur Ethereum."
  - "Les droits qui accompagnent le jeton dépendent des conditions du projet."
---

## Qu'est-ce qu'un NFT ? {#what-are-nfts}

Un NFT (jeton non fongible) est un jeton numérique que vous pouvez distinguer des autres jetons. Pensez à deux billets de concert pour le même spectacle. L'un vous donne la place A1 et l'autre la place B4. Même s'ils coûtent le même prix, les échanger change l'endroit où vous êtes assis.

En comparaison, un [ETH](/glossary/#ether) est interchangeable avec un autre ETH. Cette propriété est appelée **fongibilité**.

<VideoWatch slug="learn-nfts-and-defi" />

## Que possédez-vous lorsque vous achetez un NFT ? {#internet-of-assets}

Sur Ethereum, vous pouvez vérifier quelle adresse détient un jeton. Pour un billet, l'organisateur décide quels jetons donnent droit à l'entrée. Pour une œuvre d'art, posséder le jeton ne vous donne pas automatiquement les droits d'auteur ou l'autorisation de vendre des impressions. Vérifiez la licence avant d'utiliser l'œuvre.

### Que pouvez-vous vérifier ? {#nft-comparison}

| Question | Où vérifier |
| --- | --- |
| Quel est ce jeton ERC-721 ? | Vérifiez le réseau, l'adresse du contrat et l'identifiant du jeton. Différents contrats peuvent utiliser le même identifiant. |
| Qui l'a émis ? | Comparez l'adresse du contrat avec celle publiée par le créateur ou l'organisateur. N'importe qui peut copier le nom d'une collection. |
| Où se trouve l'œuvre d'art ? | Les métadonnées du jeton peuvent inclure l'image ou pointer vers un fichier stocké ailleurs. Un fichier peut devenir indisponible même si le jeton reste sur Ethereum. |
| Puis-je le transférer ? | Vérifiez les règles du contrat et toute restriction imposée par l'émetteur sur l'utilisation de l'élément. |

## À quoi servent les NFT ? {#nft-use-cases}

Les NFT sont utilisés pour de nombreuses choses, notamment :

- prouver que vous avez assisté à un événement
- certifier que vous avez terminé un cours
- des objets que l'on peut posséder pour des jeux
- l'art numérique
- la tokenisation d'[actifs du monde réel](/real-world-assets/)
- prouver votre identité en ligne
- restreindre l'accès à du contenu
- la billetterie
- les noms de domaine internet décentralisés
- le collatéral dans la [finance décentralisée (DeFi)](/glossary/#defi)

Peut-être êtes-vous un artiste qui souhaite partager son travail en utilisant des NFT, sans perdre le contrôle et sacrifier ses bénéfices aux intermédiaires. Vous pouvez créer un nouveau contrat et spécifier le nombre de NFT, leurs propriétés et un lien vers une œuvre d'art spécifique. En tant qu'artiste, **vous pouvez programmer dans le contrat intelligent les redevances** qui doivent vous être versées (par exemple, un transfert de 5 % du prix de vente au propriétaire du contrat chaque fois qu'un NFT est transféré). Vous pouvez également toujours prouver que vous avez créé les NFT car vous possédez le [portefeuille](/glossary/#wallet) qui a déployé le contrat. Vos acheteurs peuvent facilement prouver qu'ils possèdent un **NFT authentique** de votre collection car l'[adresse](/glossary/#address) de leur portefeuille est associée à un jeton dans votre contrat intelligent. Ils peuvent l'utiliser à travers l'écosystème Ethereum, confiants dans son authenticité.

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
  <div>Explorez, achetez ou créez votre propre art/objets de collection NFT...</div>
  <ButtonLink href="/apps/categories/collectibles">
    Explorer l'art NFT
  </ButtonLink>
</AlertContent>
</Alert>

Ou considérez un billet pour un événement sportif. Tout comme un **organisateur d'événement peut choisir le nombre de billets à vendre**, le créateur d'un NFT peut décider du nombre de répliques existantes. Parfois, ce sont des répliques exactes, comme 5 000 billets d'admission générale. Parfois, plusieurs sont émis (mintés) de manière très similaire, mais chacun est légèrement différent, comme un billet avec une place attribuée. Ceux-ci peuvent être achetés et vendus de pair à pair sans payer de revendeurs de billets, et l'acheteur a toujours l'assurance de l'authenticité du billet en vérifiant l'adresse du contrat.

Sur ethereum.org, **les NFT sont utilisés pour démontrer que des personnes ont contribué de manière significative** à notre dépôt GitHub (programmé le site web, écrit ou modifié un article...), traduit notre contenu, ou assisté à nos appels communautaires, et nous avons même notre propre nom de domaine NFT. Si vous contribuez à ethereum.org, vous pouvez réclamer un NFT [POAP](/glossary/#poap). Certaines rencontres crypto ont utilisé des POAP comme billets. [En savoir plus sur les contributions](/contributing/#poap). Vous pouvez également explorer notre page d'[objets de collection ethereum.org](/collectibles/) pour voir les NFT de réussite de la communauté.

![POAP ethereum.org](./poap.png)

Ce site web possède également un nom de domaine alternatif propulsé par des NFT, **ethereum.eth**. Notre adresse `.org` est gérée de manière centralisée par un fournisseur de système de noms de domaine (DNS), tandis qu'ethereum`.eth` est enregistré sur Ethereum via l'Ethereum Name Service (ENS). Et il est possédé et géré par nous. [Vérifier notre enregistrement ENS](https://app.ens.domains/name/ethereum.eth)

[En savoir plus sur l'ENS](https://app.ens.domains)

<Divider />

## Comment fonctionnent les NFT ? {#how-nfts-work}

Les NFT, comme tous les éléments numériques sur la chaîne de blocs Ethereum, sont créés via un programme informatique spécial basé sur Ethereum appelé « contrat intelligent ». Ces contrats suivent certaines règles, comme les standards [ERC-721](/glossary/#erc-721) ou [ERC-1155](/glossary/#erc-1155), qui déterminent ce que le contrat peut faire.

Le contrat intelligent NFT peut faire quelques choses clés :

- **Créer des NFT :** Il peut fabriquer de nouveaux NFT.
- **Attribuer la propriété :** Il garde une trace de qui possède quels NFT en les liant à des adresses Ethereum spécifiques.
- **Donner un identifiant à chaque NFT :** Chaque NFT a un numéro qui le rend unique. De plus, il y a généralement des informations (métadonnées) qui y sont attachées, décrivant ce que le NFT représente.

Lorsque quelqu'un « crée » ou « émet » (mint) un NFT, il dit essentiellement au contrat intelligent de lui donner la propriété d'un NFT particulier. Ces informations sont stockées de manière sécurisée et publique dans la chaîne de blocs.

De plus, le créateur du contrat peut ajouter des règles supplémentaires. Il peut limiter le nombre de NFT d'un certain type pouvant être créés ou décider qu'il devrait percevoir une petite redevance chaque fois que le NFT change de mains.

### Sécurité des NFT {#nft-security}

La sécurité d'Ethereum provient de la [preuve d'enjeu (PoS)](/glossary/#pos). Le système est conçu pour décourager économiquement les actions malveillantes, rendant Ethereum infalsifiable. C'est ce qui rend les NFT possibles. Une fois que le [bloc](/glossary/#block) contenant votre transaction NFT devient [finalisé](/glossary/#finality), il en coûterait des millions d'ETH à un attaquant pour le modifier. Quiconque exécute le logiciel Ethereum serait immédiatement en mesure de détecter une falsification malhonnête d'un NFT, et le mauvais acteur serait économiquement pénalisé et expulsé.

Les problèmes de sécurité liés aux NFT sont le plus souvent liés à des escroqueries par hameçonnage (phishing), à des vulnérabilités de contrats intelligents ou à des erreurs d'utilisateurs (comme l'exposition par inadvertance de clés privées), ce qui rend une bonne sécurité du portefeuille essentielle pour les propriétaires de NFT.

<ButtonLink href="/security/ethereum/">
  En savoir plus sur la sécurité
</ButtonLink>

## Pour aller plus loin {#further-reading}

- [Guide pour débutants sur les NFT](https://linda.mirror.xyz/df649d61efb92c910464a4e74ae213c4cab150b9cbcc4b7fb6090fc77881a95d) – _Linda Xie, janvier 2020_
- [Traqueur de NFT Etherscan](https://etherscan.io/nft-top-contracts)
- [Traqueur de NFT Blockscout](https://eth.blockscout.com/tokens?type=ERC-721,ERC-1155,ERC-404)
- [Standard de jeton ERC-721](/developers/docs/standards/tokens/erc-721/)
- [Standard de jeton ERC-1155](/developers/docs/standards/tokens/erc-1155/)
- [Wiki des standards NFT](https://nft-standards.gitbook.io/nft-standards-wiki)
## Autres ressources {#other-resources}

- [NFTScan](https://nftscan.com/)

<Divider />

<QuizWidget quizKey="nfts" />
