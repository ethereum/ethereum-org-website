---
title: Arbres Verkle
description: "Une description de haut niveau des arbres Verkle et des raisons pour lesquelles les plans de l'arbre d'état d'Ethereum sont passés à un arbre binaire"
lang: fr
template: roadmap
summaryPoints:
  - Découvrez ce que sont les arbres Verkle
  - Lisez pourquoi les arbres Verkle ont été mis de côté au profit d'un arbre binaire
---

Les arbres Verkle (un mot-valise de « Vector commitment » (engagement vectoriel) et « Merkle Trees » (arbres de Merkle)) sont une structure de données qui peut être utilisée pour mettre à niveau les nœuds [Ethereum](/) afin qu'ils puissent cesser de stocker de grandes quantités de données d'état sans perdre la capacité de valider des blocs.

Les arbres Verkle ont été proposés comme le prochain arbre d'état d'Ethereum dans l'[EIP-6800](https://eips.ethereum.org/EIPS/eip-6800), mais cette proposition stagne actuellement et a été mise de côté au profit d'un arbre binaire. La proposition actuelle est un arbre binaire partitionné ([EIP-8297](https://eips.ethereum.org/EIPS/eip-8297)), qui s'appuie sur une ébauche antérieure d'arbre binaire ([EIP-7864](https://eips.ethereum.org/EIPS/eip-7864)). L'arbre binaire poursuit le même objectif de petits témoins pour les clients sans état. Cette page explique comment fonctionnent les arbres Verkle et pourquoi la recherche s'est orientée vers un arbre binaire.

## Absence d'état {#statelessness}

Les arbres Verkle ont été conçus comme une étape sur la voie des clients Ethereum sans état. Les clients sans état sont ceux qui n'ont pas besoin de stocker l'intégralité de la base de données d'état pour valider les blocs entrants. Au lieu d'utiliser leur propre copie locale de l'état d'Ethereum pour vérifier les blocs, les clients sans état utilisent un « témoin » des données d'état qui arrive avec le bloc. Un témoin est un ensemble d'éléments individuels des données d'état qui sont nécessaires pour exécuter un ensemble particulier de transactions, ainsi qu'une preuve cryptographique que le témoin fait réellement partie des données complètes. Le témoin est utilisé _à la place_ de la base de données d'état. Pour que cela fonctionne, les témoins doivent être très petits, afin de pouvoir être diffusés en toute sécurité sur le réseau à temps pour que les validateurs les traitent dans un créneau de 12 secondes. La structure actuelle des données d'état n'est pas adaptée car les témoins sont trop volumineux. Les arbres Verkle ont été conçus pour résoudre ce problème en permettant de petits témoins, supprimant ainsi l'un des principaux obstacles aux clients sans état.

<ExpandableCard title="Pourquoi voulons-nous des clients sans état ?" eventCategory="/roadmap/verkle-trees" eventName="clicked why do we want stateless clients?">

Les clients Ethereum utilisent actuellement une structure de données connue sous le nom de [trie de Merkle Patricia](/developers/docs/data-structures-and-encoding/patricia-merkle-trie/) pour stocker ses données d'état. Les informations sur les comptes individuels sont stockées dans les feuilles du trie, et chaque nœud de branche, qui peut avoir jusqu'à 16 enfants, est haché avec les hashs de ses enfants, niveau par niveau, jusqu'à ce qu'il ne reste plus qu'un seul hash. Ce hash final est connu sous le nom de « racine ». Pour vérifier les blocs, les clients Ethereum exécutent toutes les transactions d'un bloc et mettent à jour leur trie d'état local. Le bloc est considéré comme valide si la racine de l'arbre local est identique à celle fournie par le proposeur de bloc, car toute différence dans le calcul effectué par le proposeur de bloc et le nœud de validation entraînerait un hash racine complètement différent. Le problème est que la vérification de la chaîne de blocs nécessite que chaque nœud complet maintienne l'état entier d'Ethereum, ainsi qu'un enregistrement des modifications récentes afin de pouvoir gérer les réorganisations de la chaîne. Cela nécessite que les clients aient accès à une grande quantité d'espace disque, ce qui constitue un obstacle à l'exécution de nœuds complets sur du matériel bon marché et à faible consommation. Une solution à cela consiste à mettre à jour le trie d'état vers une structure plus efficace (comme un arbre Verkle ou un arbre binaire) qui peut être résumée à l'aide d'un petit « témoin » des données pouvant être partagé à la place des données d'état complètes. Le reformatage des données d'état dans une nouvelle structure d'arbre est un tremplin pour passer aux clients sans état.

</ExpandableCard>

## Qu'est-ce qu'un témoin et pourquoi en avons-nous besoin ? {#what-is-a-witness}

Vérifier un bloc signifie réexécuter les transactions contenues dans le bloc, appliquer les modifications au trie d'état d'Ethereum et calculer le nouveau hash racine. Un bloc vérifié est un bloc dont le hash racine d'état calculé est le même que celui fourni avec le bloc (car cela signifie que le proposeur de bloc a réellement effectué le calcul qu'il prétend avoir fait). Dans les clients Ethereum d'aujourd'hui, la mise à jour de l'état nécessite l'accès à l'ensemble du trie d'état, qui est une grande structure de données devant être stockée localement. Un témoin ne contient que les fragments des données d'état qui sont nécessaires pour exécuter les transactions du bloc. Un validateur peut alors utiliser uniquement ces fragments pour vérifier que le proposeur de bloc a exécuté les transactions du bloc et mis à jour l'état correctement. Cependant, cela signifie que le témoin doit être transféré entre les pairs sur le réseau Ethereum assez rapidement pour être reçu et traité par chaque nœud en toute sécurité dans un créneau de 12 secondes. Si le témoin est trop volumineux, certains nœuds pourraient mettre trop de temps à le télécharger et à suivre la chaîne. Il s'agit d'une force centralisatrice car cela signifie que seuls les nœuds disposant de connexions Internet rapides peuvent participer à la validation des blocs. Avec des témoins suffisamment petits, tels que ceux que les arbres Verkle ont été conçus pour produire, un client sans état n'aurait pas besoin de conserver la base de données d'état complète sur son disque dur. Il pourrait vérifier un bloc en utilisant le bloc, le témoin d'état qui l'accompagne et la racine d'état précédemment vérifiée. Malheureusement, les témoins qui peuvent être produits à partir du trie de Merkle Patricia hexaire d'aujourd'hui sont trop volumineux pour prendre en charge les clients sans état.

## Pourquoi les arbres Verkle permettent-ils des témoins plus petits ? {#why-do-verkle-trees-enable-smaller-witnesses}

La structure du trie de Merkle Patricia hexaire d'aujourd'hui rend la taille des témoins très importante - trop importante pour être diffusée en toute sécurité entre les pairs dans un créneau de 12 secondes. Cela s'explique par le fait que le témoin est un chemin reliant les données, qui sont contenues dans des feuilles, au hash racine. Pour vérifier les données, il est nécessaire d'avoir non seulement tous les hashs intermédiaires qui relient chaque feuille à la racine, mais aussi tous les nœuds « frères ». Chaque nœud de la preuve a un frère avec lequel il est haché pour créer le hash suivant dans le trie. Cela représente beaucoup de données. Les arbres Verkle ont été conçus pour réduire la taille du témoin en raccourcissant la distance entre les feuilles de l'arbre et sa racine et en supprimant la nécessité de fournir des nœuds frères pour vérifier le hash racine. Ils l'ont fait en remplaçant les hashs dans un arbre de Merkle par des [engagements vectoriels](https://blog.ethereum.org/2021/12/02/verkle-tree-structure), qui rendent les nœuds beaucoup plus larges efficaces. La conception proposée dans l'[EIP-6800](https://eips.ethereum.org/EIPS/eip-6800) utilisait des engagements de Pedersen, qui sont basés sur des courbes elliptiques, et une seule [multipreuve](https://dankradfeist.de/ethereum/2021/06/18/pcs-multiproofs.html) compacte pouvait couvrir de nombreuses valeurs accédées à la fois.

La preuve d'ouverture n'est qu'une partie d'un témoin. Un témoin contient également les valeurs accédées elles-mêmes et les engagements le long de leurs chemins vers la racine, de sorte que sa taille augmente toujours avec la quantité d'état à laquelle un bloc accède. L'EIP-6800 estimait à environ 200 octets par compte accédé dans le cas moyen, contre près de 3 ko pour le trie de Merkle Patricia hexaire d'aujourd'hui, ce qui aurait rendu les témoins des clients sans état d'une taille acceptable.

<ExpandableCard title="De combien exactement les arbres Verkle peuvent-ils réduire la taille du témoin ?" eventCategory="/roadmap/verkle-trees" eventName="clicked exactly how much can Verkle trees reduce witness size?">

La taille du témoin varie en fonction du nombre de feuilles qu'il inclut. En supposant que le témoin couvre 1000 feuilles, un témoin pour le trie de Merkle Patricia hexaire d'aujourd'hui ferait environ 3,5 Mo (en supposant 7 niveaux pour le trie). Un témoin pour les mêmes données dans un arbre Verkle (en supposant 4 niveaux pour l'arbre) ferait environ 150 ko - **environ 23 fois plus petit**. Cette réduction de la taille du témoin aurait rendu les témoins des clients sans état d'une taille acceptable.

</ExpandableCard>

## Quelle est la structure d'un arbre Verkle ? {#what-is-the-structure-of-a-verkle-tree}

Les arbres Verkle sont des paires `(key,value)` où les clés sont des éléments de 32 octets composés d'une _souche_ de 31 octets et d'un _suffixe_ d'un seul octet. Ces clés sont organisées en nœuds d'_extension_ et en nœuds _internes_. Les nœuds d'extension représentent une seule souche pour 256 enfants avec des suffixes différents. Les nœuds internes ont également 256 enfants, mais ils peuvent être d'autres nœuds d'extension. La principale différence entre l'arbre Verkle et la structure du trie de Merkle Patricia est que l'arbre Verkle est beaucoup plus plat, ce qui signifie qu'il y a moins de nœuds intermédiaires reliant une feuille à la racine, et donc moins de données nécessaires pour générer une preuve.

<VerkleTreeDiagram />

[En savoir plus sur la structure des arbres Verkle](https://blog.ethereum.org/2021/12/02/verkle-tree-structure)

## Progrès actuels {#current-progress}

L'[EIP-6800](https://eips.ethereum.org/EIPS/eip-6800), la proposition visant à déplacer l'état d'Ethereum dans un arbre Verkle unifié, stagne actuellement. La proposition actuelle d'arbre d'état est un arbre binaire partitionné, spécifié dans l'[EIP-8297](https://eips.ethereum.org/EIPS/eip-8297). Elle s'appuie sur l'[EIP-7864](https://eips.ethereum.org/EIPS/eip-7864), une ébauche antérieure pour un arbre binaire unifié. Les deux EIP sont des ébauches.

Les propositions d'arbre binaire donnent deux raisons principales pour s'éloigner des arbres Verkle. Les arbres Verkle reposent sur la cryptographie à courbe elliptique qui n'est pas sécurisée contre les ordinateurs quantiques, ils devraient donc éventuellement être remplacés, tandis qu'un arbre binaire ne repose que sur des fonctions de hachage. Les progrès des systèmes de preuve réduisent également le besoin de preuves petites et rapides à générer qui constituaient le principal avantage des arbres Verkle. Étant donné que chaque nœud d'un arbre binaire n'a que deux enfants, ses preuves sont également beaucoup plus petites que les preuves du trie de Merkle Patricia hexaire d'aujourd'hui.

Dans l'arbre binaire partitionné, les données de compte, le stockage et le code de contrat résident tous dans un seul arbre binaire. L'espace de clés est divisé en zones pour les en-têtes de compte, le code de contrat et le stockage, et le code de contrat est divisé en petits morceaux stockés dans l'arbre. Contrairement aux modifications du gaz de témoin de l'ère Verkle proposées dans l'[EIP-4762](https://eips.ethereum.org/EIPS/eip-4762), l'EIP-8297 ne modifie pas la grille tarifaire du gaz.

Les équipes clientes ont suivi ce changement. Geth a supprimé son code de l'ère Verkle, y compris l'arbre binaire unifié antérieur et les modifications du gaz de témoin de l'[EIP-4762](https://eips.ethereum.org/EIPS/eip-4762), et dispose désormais d'une implémentation expérimentale de l'arbre binaire partitionné. Une implémentation expérimentale pour Erigon est en cours de développement.

Passer à un nouvel arbre signifie convertir tout l'état existant d'Ethereum. L'[EIP-8347](https://eips.ethereum.org/EIPS/eip-8347) propose une migration hors ligne : les clients convertissent l'état à un bloc d'ancrage finalisé dans le nouvel arbre, puis rattrapent leur retard en rejouant les modifications enregistrées dans les listes d'accès au niveau du bloc ([EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)). Une mise à niveau ultérieure du réseau ferait alors passer la racine d'état du trie actuel à l'arbre binaire.

Aucune mise à niveau du réseau n'a été programmée pour ce changement. La proposition d'arbre d'état ne figure pas dans le [méta EIP Hegotá](https://eips.ethereum.org/EIPS/eip-8081).

## Complément d'information {#further-reading}

- [EIP-8297 : Arbre binaire partitionné](https://eips.ethereum.org/EIPS/eip-8297)
- [EIP-8347 : Migration d'état hors ligne vers le PBT](https://eips.ethereum.org/EIPS/eip-8347)
- [EIP-7864 : État d'Ethereum utilisant un arbre binaire unifié](https://eips.ethereum.org/EIPS/eip-7864)
- [Comment Hegotá peut influencer la feuille de route de l'état](https://ethresear.ch/t/how-hegota-can-influence-the-state-roadmap/25895)
- [L'avenir de l'état d'Ethereum](https://blog.ethereum.org/2025/12/16/future-of-state)
- [« Completing the Circle: Transitioning from Verkle to Binary Trees in Ethereum » par Guillaume Ballet à l'EthCC[8]](https://ethcc.io/archives/completing-the-circle-transitioning-from-verkle-to-binary-trees-in-ethereum)

Verkle (historique) :

- [Les arbres Verkle pour l'absence d'état](https://verkle.info/)
- [Dankrad Feist explique les arbres Verkle sur PEEPanEIP](https://www.youtube.com/watch?v=RGJOQHzg3UQ)
- [Les arbres Verkle pour le reste d'entre nous](https://web.archive.org/web/20250124132255/https://research.2077.xyz/verkle-trees)
- [Anatomie d'une preuve Verkle](https://ihagopian.com/posts/anatomy-of-a-verkle-proof)
- [Guillaume Ballet explique les arbres Verkle à l'ETHGlobal](https://www.youtube.com/watch?v=f7bEtX3Z57o)
- [« Comment les arbres Verkle rendent Ethereum svelte et efficace » par Guillaume Ballet à la Devcon 6](https://www.youtube.com/watch?v=Q7rStTKwuYs)
- [Piper Merriam sur les clients sans état à l'ETHDenver 2020](https://www.youtube.com/watch?v=0yiZJNciIJ4)
- [Dankrad Feist explique les arbres Verkle et l'absence d'état sur le podcast Zero Knowledge](https://zeroknowledge.fm/podcast/202/)
- [Vitalik Buterin sur les arbres Verkle](https://vitalik.eth.limo/general/2021/06/18/verkle.html)
- [Dankrad Feist sur les arbres Verkle](https://dankradfeist.de/ethereum/2021/06/18/verkle-trie-for-eth1.html)
- [Documentation de l'EIP sur l'arbre Verkle](https://notes.ethereum.org/@vbuterin/verkle_tree_eip#Illustration)
- [EIP-6800 : État d'Ethereum utilisant un arbre Verkle unifié](https://eips.ethereum.org/EIPS/eip-6800)
