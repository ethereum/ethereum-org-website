---
title: "Comment implémenter un marché ERC-721"
description: "Comment mettre en vente des articles sous forme de jetons sur un site de petites annonces décentralisé"
author: "Alberto Cuesta Cañada"
tags: ["contrats intelligents", "erc-721", "Solidity", "jetons"]
skill: intermediate
breadcrumb: "Marché ERC-721"
lang: fr
published: 2020-03-19
source: Hackernoon
sourceUrl: https://hackernoon.com/how-to-implement-an-erc721-market-1e1a32j9
---

Dans cet article, je vais vous montrer comment coder Craigslist pour la chaîne de blocs Ethereum.

Avant Gumtree, Ebay et Craigslist, les tableaux de petites annonces étaient principalement faits de liège ou de papier. Il y avait des tableaux de petites annonces dans les couloirs des écoles, les journaux, sur les lampadaires, les vitrines des magasins.

Tout cela a changé avec Internet. Le nombre de personnes pouvant voir un tableau de petites annonces spécifique s'est multiplié par plusieurs ordres de grandeur. Avec cela, les marchés qu'ils représentent sont devenus beaucoup plus efficaces et ont atteint une taille mondiale. Ebay est une entreprise massive qui tire ses origines de ces tableaux de petites annonces physiques.

Avec la chaîne de blocs, ces marchés sont sur le point de changer une fois de plus, laissez-moi vous montrer comment.

## Monétisation {#monetization}

Le modèle économique d'un site de petites annonces public sur une chaîne de blocs devra être différent de celui d'Ebay et compagnie.

Tout d'abord, il y a [l'aspect de la décentralisation](/developers/docs/web2-vs-web3/). Les plateformes existantes doivent maintenir leurs propres serveurs. Une plateforme décentralisée est maintenue par ses utilisateurs, de sorte que le coût d'exploitation de la plateforme de base tombe à zéro pour le propriétaire de la plateforme.

Ensuite, il y a le front-end, le site web ou l'interface qui donne accès à la plateforme. Ici, il y a de nombreuses options. Les propriétaires de la plateforme peuvent restreindre l'accès et forcer tout le monde à utiliser leur interface, en facturant des frais. Les propriétaires de la plateforme peuvent également décider d'ouvrir l'accès (le pouvoir au peuple !) et laisser n'importe qui créer des interfaces pour la plateforme. Ou les propriétaires pourraient décider d'une approche intermédiaire entre ces extrêmes.

_Les chefs d'entreprise ayant plus de vision que moi sauront comment monétiser cela. Tout ce que je vois, c'est que c'est différent du statu quo et probablement rentable._

De plus, il y a l'aspect de l'automatisation et des paiements. Certaines choses peuvent être très [efficacement transformées en jetons](https://hackernoon.com/tokenization-of-digital-assets-g0ffk3v8s) et échangées sur un site de petites annonces. Les actifs sous forme de jetons sont facilement transférés sur une chaîne de blocs. Des méthodes de paiement très complexes peuvent être facilement implémentées sur une chaîne de blocs.

Je flaire simplement une opportunité commerciale ici. Un site de petites annonces sans serveurs à faire tourner (chaque utilisateur paie le gaz pour ses propres transactions) peut facilement être implémenté, avec des chemins de paiement complexes inclus dans chaque transaction. Je suis sûr que quelqu'un trouvera une idée sur la façon de l'utiliser.

Je suis juste heureux de le construire. Jetons un coup d'œil au code.

## Implémentation {#implementation}

Le code original de ce site de petites annonces se trouve dans le dépôt [HQ20/contracts](https://github.com/HQ20/contracts/tree/master/contracts/classifieds). Ce dépôt n'est plus maintenu : il cible Solidity 0.6 et ne compile pas avec les contrats OpenZeppelin actuels. Utilisez plutôt les extraits de ce tutoriel comme référence. Ils ont été mis à jour pour Solidity 0.8 et [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/5.x/) v5, et mis ensemble, ils forment le contrat complet. Sachez que le code n'a pas été audité et que vous devez faire vos propres vérifications avant d'y investir de l'argent.

Le contrat commence par ses importations, un événement pour journaliser les changements d'état des échanges, et des références aux deux jetons avec lesquels il fonctionne. La structure, le mappage, le constructeur et les fonctions dans le reste de ce tutoriel vont tous à l'intérieur du corps du contrat.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {IERC721} from "@openzeppelin/contracts/token/ERC721/IERC721.sol";

contract Classifieds {
  using SafeERC20 for IERC20;

  event TradeStatusChange(uint256 ad, bytes32 status);

  IERC20 currencyToken;
  IERC721 itemToken;
  uint256 tradeCounter;

  // Le code du reste de ce tutoriel va ici
}
```

Les bases du site ne sont pas complexes. Toutes les annonces sur le site seront simplement une structure avec quelques champs :

```solidity
struct Trade {
  address poster;
  uint256 item;
  uint256 price;
  bytes32 status; // Ouvert, Exécuté, Annulé
}
```

Il y a donc quelqu'un qui publie l'annonce. Un article à vendre. Un prix pour l'article. Le statut de l'échange qui peut être ouvert, exécuté ou annulé.

Tous ces échanges seront conservés dans un mappage. Parce que tout dans Solidity semble être un mappage. Aussi parce que c'est pratique.

```solidity
mapping(uint256 => Trade) public trades;
```

L'utilisation d'un mappage signifie simplement que nous devons trouver un identifiant pour chaque annonce avant de la publier, et nous devrons connaître l'identifiant d'une annonce avant de pouvoir opérer dessus. Il existe plusieurs façons de gérer cela, soit dans le contrat intelligent, soit dans le front-end. N'hésitez pas à demander si vous avez besoin de quelques indications.

Vient ensuite la question de savoir quels sont ces articles que nous traitons, et quelle est cette devise utilisée pour payer la transaction.

Pour les articles, nous allons simplement demander qu'ils implémentent l'interface [ERC-721](https://docs.openzeppelin.com/contracts/5.x/api/token/erc721), qui n'est en fait qu'un moyen de représenter des articles du monde réel sur une chaîne de blocs, bien que cela [fonctionne mieux avec des actifs numériques](https://hackernoon.com/tokenization-of-digital-assets-g0ffk3v8s). Nous allons spécifier notre propre contrat ERC-721 dans le constructeur, ce qui signifie que tous les actifs de notre site de petites annonces doivent avoir été transformés en jetons au préalable.

Pour les paiements, nous allons faire quelque chose de similaire. La plupart des projets de chaîne de blocs définissent leur propre cryptomonnaie [ERC-20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20). D'autres préfèrent en utiliser une plus courante comme le DAI. Dans ce site de petites annonces, il vous suffit de décider lors de la construction quelle sera votre devise. Facile.

Tous les jetons ERC-20 ne s'annulent pas lorsqu'un transfert échoue. Certains renvoient `false` à la place, et un contrat qui ignore cette valeur de retour pourrait remettre un article sans être payé. C'est pourquoi le contrat utilise l'enveloppe [`SafeERC20`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) d'OpenZeppelin, qui s'annule lors de tout transfert échoué.

```solidity
constructor (
  address _currencyTokenAddress, address _itemTokenAddress
) {
  currencyToken = IERC20(_currencyTokenAddress);
  itemToken = IERC721(_itemTokenAddress);
  tradeCounter = 0;
}
```

Nous y arrivons. Nous avons des annonces, des articles à échanger et une devise pour les paiements. Faire une annonce signifie placer un article sous séquestre pour montrer à la fois que vous l'avez et que vous ne l'avez pas publié deux fois, éventuellement sur un autre site.

Le code ci-dessous fait exactement cela. Il place l'article sous séquestre, crée l'annonce, fait un peu de ménage. Pour que le transfert sous séquestre réussisse, le vendeur doit d'abord autoriser le contrat `Classifieds` à déplacer l'article, en appelant `approve(classifiedsAddress, itemId)` (ou `setApprovalForAll`) sur le contrat ERC-721.

```solidity
function openTrade(uint256 _item, uint256 _price)
  public
{
  itemToken.transferFrom(msg.sender, address(this), _item);
  trades[tradeCounter] = Trade({
    poster: msg.sender,
    item: _item,
    price: _price,
    status: "Open"
  });
  tradeCounter += 1;
  emit TradeStatusChange(tradeCounter - 1, "Open");
}
```

Accepter l'échange signifie choisir une annonce (échange), payer le prix, recevoir l'article. Le code ci-dessous récupère un échange. Vérifie qu'il est disponible. Met à jour l'annonce. Paie l'article. Récupère l'article. L'annonce est marquée comme exécutée avant que tout jeton ne soit déplacé, de sorte qu'un jeton qui rappelle le contrat ne peut pas exécuter le même échange deux fois. Avant d'appeler `executeTrade`, l'acheteur doit autoriser (`approve`) le contrat `Classifieds` à dépenser au moins `price` du jeton de devise.

```solidity
function executeTrade(uint256 _trade)
  public
{
  Trade memory trade = trades[_trade];
  require(trade.status == "Open", "Trade is not Open.");
  trades[_trade].status = "Executed";
  currencyToken.safeTransferFrom(msg.sender, trade.poster, trade.price);
  itemToken.transferFrom(address(this), msg.sender, trade.item);
  emit TradeStatusChange(_trade, "Executed");
}
```

Enfin, nous avons une option pour que les vendeurs se retirent d'un échange avant qu'un acheteur ne l'accepte. Dans certains modèles, les annonces seraient plutôt en ligne pendant une certaine période avant d'expirer. À vous de choisir, en fonction de la conception de votre marché.

Le code est très similaire à celui utilisé pour exécuter un échange, à la seule différence qu'aucune devise ne change de mains et que l'article retourne à l'auteur de l'annonce.

```solidity
function cancelTrade(uint256 _trade)
  public
{
  Trade memory trade = trades[_trade];
  require(
    msg.sender == trade.poster,
    "Trade can be cancelled only by poster."
  );
  require(trade.status == "Open", "Trade is not Open.");
  trades[_trade].status = "Cancelled";
  itemToken.transferFrom(address(this), trade.poster, trade.item);
  emit TradeStatusChange(_trade, "Cancelled");
}
```

C'est tout. Vous êtes arrivé à la fin de l'implémentation. Il est assez surprenant de voir à quel point certains concepts commerciaux sont compacts lorsqu'ils sont exprimés en code, et c'est l'un de ces cas. Mis ensemble, les extraits ci-dessus constituent le contrat complet.

## Conclusion {#conclusion}

Les sites de petites annonces sont une configuration de marché courante qui a évolué massivement avec Internet, devenant un modèle économique extrêmement populaire avec quelques gagnants monopolistiques.

Il se trouve également que les sites de petites annonces sont un outil facile à reproduire dans un environnement de chaîne de blocs, avec des fonctionnalités très spécifiques qui rendront possible un défi aux géants existants.

Dans cet article, j'ai tenté de faire le lien entre la réalité commerciale d'une entreprise de petites annonces et l'implémentation technologique. Ces connaissances devraient vous aider à créer une vision et une feuille de route pour l'implémentation si vous possédez les bonnes compétences.

Comme toujours, si vous êtes sur le point de construire quelque chose d'amusant et que vous aimeriez recevoir des conseils, n'hésitez pas à [m'écrire](https://github.com/alcueca) ! Je suis toujours heureux d'aider.
