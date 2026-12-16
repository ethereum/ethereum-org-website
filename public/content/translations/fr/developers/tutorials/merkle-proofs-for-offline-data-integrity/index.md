---
title: "Preuves de Merkle pour l'intégrité des données hors ligne"
description: "Assurer l'intégrité des données onchain pour les données qui sont stockées, pour la plupart, hors chaîne"
author: Ori Pomerantz
tags: ["stockage"]
skill: advanced
breadcrumb: Preuves de Merkle
lang: fr
published: 2021-12-30
---

## Introduction {#introduction}

Idéalement, nous aimerions tout stocker dans le stockage d'Ethereum, qui est réparti sur des milliers d'ordinateurs et offre une disponibilité extrêmement élevée (les données ne peuvent pas être censurées) ainsi qu'une grande intégrité (les données ne peuvent pas être modifiées de manière non autorisée), mais le stockage d'un mot de 32 octets coûte généralement 20 000 gaz. À plus de 600 gaz par octet, cela est trop cher pour de nombreuses utilisations.

Pour résoudre ce problème, l'écosystème Ethereum a développé [de nombreuses méthodes alternatives pour stocker des données de manière décentralisée](/developers/docs/storage/). Elles impliquent généralement un compromis entre la disponibilité et le prix. Cependant, l'intégrité est généralement assurée.

Dans cet article, vous apprendrez **comment** garantir l'intégrité des données sans les stocker sur la chaîne de blocs, en utilisant des [preuves de Merkle](https://en.wikipedia.org/wiki/Merkle_tree).

## Comment cela fonctionne-t-il ? {#how-does-it-work}

En théorie, nous pourrions simplement stocker le hash des données onchain, et envoyer toutes les données dans les transactions qui le nécessitent. Cependant, cela reste trop cher. Un octet de données pour une transaction coûte environ 16 gaz, soit environ 16 000 gaz par kilo-octet. À environ 16 millions de gaz par mégaoctet, cela reste trop cher pour de nombreuses utilisations, même sans le coût supplémentaire du hachage des données.

La solution consiste à hacher de manière répétée différents sous-ensembles des données, de sorte que pour les données que vous n'avez pas besoin d'envoyer, vous pouvez simplement envoyer un hash. Vous faites cela en utilisant un arbre de Merkle, une structure de données en arbre où chaque nœud est un hash des nœuds en dessous de lui :

<MerkleProofDiagram />

Le hash racine est la seule partie qui doit être stockée onchain. Pour prouver une certaine valeur, vous fournissez tous les hash qui doivent être combinés avec elle pour obtenir la racine. Par exemple, pour prouver `C`, vous fournissez `D`, `H(A-B)` et `H(E-H)`.

## Implémentation {#implementation}

[L'exemple de code est fourni ici](https://github.com/qbzzt/merkle-proofs-for-offline-data-integrity). Notez que le dépôt d'exemple utilise une chaîne d'outils plus ancienne (Hardhat 2, Waffle et ethers v5). Le code de cet article a été mis à jour pour [ethers v6](https://docs.ethers.org/v6/getting-started/), qui est ce que `npm install ethers` installe aujourd'hui.

### Code hors chaîne {#offchain-code}

Dans cet article, nous utilisons JavaScript pour les calculs hors chaîne. La plupart des applications décentralisées ont leur composant hors chaîne en JavaScript.

#### Création de la racine de Merkle {#creating-the-merkle-root}

Tout d'abord, nous devons fournir la racine de Merkle à la chaîne.

```javascript
const ethers = require("ethers")
```

[Nous utilisons la fonction de hachage du paquet ethers](https://docs.ethers.org/v6/api/crypto/#keccak256).

```javascript
// Les données brutes dont nous devons vérifier l'intégrité. Les deux premiers octets s
// ont un identifiant d'utilisateur, et les deux derniers octets la quantité de jetons que l'
// utilisateur possède actuellement.
const dataArray = [
  0x0bad0010, 0x60a70020, 0xbeef0030, 0xdead0040, 0xca110050, 0x0e660060,
  0xface0070, 0xbad00080, 0x060d0091,
]
```

L'encodage de chaque entrée en un seul entier de 256 bits donne un code moins lisible que l'utilisation de JSON, par exemple. Cependant, cela signifie beaucoup moins de traitement pour récupérer les données dans le contrat, et donc des coûts en gaz beaucoup plus faibles. [Vous pouvez lire du JSON onchain](https://github.com/chrisdotn/jsmnSol), c'est juste une mauvaise idée si cela peut être évité.

```javascript
// Le tableau des valeurs de hash, en tant que BigInts
const hashArray = dataArray
```

Dans ce cas, nos données sont des valeurs de 256 bits pour commencer, donc aucun traitement n'est nécessaire. Si nous utilisons une structure de données plus compliquée, comme des chaînes de caractères, nous devons nous assurer de hacher les données d'abord pour obtenir un tableau de hash. Notez que c'est aussi parce que nous ne nous soucions pas de savoir si les utilisateurs connaissent les informations des autres utilisateurs. Sinon, nous aurions dû hacher pour que l'utilisateur 1 ne connaisse pas la valeur de l'utilisateur 0, que l'utilisateur 2 ne connaisse pas la valeur de l'utilisateur 3, etc.

```javascript
// Convertir entre la chaîne que la fonction de hachage attend et le
// BigInt que nous utilisons partout ailleurs.
const hash = (x) =>
  BigInt(ethers.keccak256("0x" + x.toString(16).padStart(64, 0)))
```

La fonction de hachage d'ethers s'attend à recevoir une chaîne JavaScript avec un nombre hexadécimal, tel que `0x60A7`, et répond avec une autre chaîne ayant la même structure. Cependant, pour le reste du code, il est plus facile d'utiliser `BigInt`, donc nous convertissons en une chaîne hexadécimale et inversement.

```javascript
// hash symétrique d'une paire pour que nous ne nous souciions pas si l'ordre est inversé.
const pairHash = (a, b) => hash(hash(a) ^ hash(b))
```

Cette fonction est symétrique (hash de a [xor](https://en.wikipedia.org/wiki/Exclusive_or) b). Cela signifie que lorsque nous vérifions la preuve de Merkle, nous n'avons pas à nous soucier de savoir s'il faut placer la valeur de la preuve avant ou après la valeur calculée. La vérification de la preuve de Merkle se fait onchain, donc moins nous avons à y faire, mieux c'est.

Avertissement :
La cryptographie est plus difficile qu'il n'y paraît.
La version initiale de cet article avait la fonction de hachage `hash(a^b)`.
C'était une **mauvaise** idée car cela signifiait que si vous connaissiez les valeurs légitimes de `a` et `b`, vous pouviez utiliser `b' = a^b^a'` pour prouver n'importe quelle valeur `a'` souhaitée.
Avec cette fonction, vous devriez calculer `b'` de telle sorte que `hash(a') ^ hash(b')` soit égal à une valeur connue (la branche suivante sur le chemin vers la racine), ce qui est beaucoup plus difficile.

```javascript
// La valeur pour indiquer qu'une certaine branche est vide, n'a
// pas de valeur
const empty = 0n
```

Lorsque le nombre de valeurs n'est pas une puissance entière de deux, nous devons gérer les branches vides. La façon dont ce programme le fait est de mettre zéro comme espace réservé.

![Arbre de Merkle avec des branches manquantes](merkle-empty-hash.png)

```javascript
// Calculer un niveau plus haut dans l'arbre d'un tableau de hash en prenant le hash de
// chaque paire en séquence
const oneLevelUp = (inputArray) => {
  var result = []
  var inp = [...inputArray] // Pour éviter d'écraser l'entrée

  // Ajouter une valeur vide si nécessaire (nous avons besoin que toutes les feuilles soient
  // appariées)

  if (inp.length % 2 === 1) inp.push(empty)

  for (var i = 0; i < inp.length; i += 2)
    result.push(pairHash(inp[i], inp[i + 1]))

  return result
} // oneLevelUp
```

Cette fonction « grimpe » d'un niveau dans l'arbre de Merkle en hachant les paires de valeurs de la couche actuelle. Notez que ce n'est pas l'implémentation la plus efficace, nous aurions pu éviter de copier l'entrée et simplement ajouter `empty` lorsque cela était approprié dans la boucle, mais ce code est optimisé pour la lisibilité.

```javascript
const getMerkleRoot = (inputArray) => {
  var result

  result = [...inputArray]

  // Remonter l'arbre jusqu'à ce qu'il n'y ait plus qu'une seule valeur, qui est la
  // racine.
  //
  // Si une couche a un nombre impair d'entrées le
  // code dans oneLevelUp ajoute une valeur vide, donc si nous avons, par exemple,
  // 10 feuilles nous aurons 5 branches dans la deuxième couche, 3
  // branches dans la troisième, 2 dans la quatrième et la racine est la cinquième

  while (result.length > 1) result = oneLevelUp(result)

  return result[0]
}
```

Pour obtenir la racine, grimpez jusqu'à ce qu'il ne reste plus qu'une seule valeur.

#### Création d'une preuve de Merkle {#creating-a-merkle-proof}

Une preuve de Merkle correspond aux valeurs à hacher avec la valeur prouvée pour retrouver la racine de Merkle. La valeur à prouver est souvent disponible à partir d'autres données, je préfère donc la fournir séparément plutôt que de l'inclure dans le code.

```javascript
// Une preuve de Merkle consiste en la valeur de la liste des entrées à
// hacher avec. Parce que nous utilisons une fonction de hachage symétrique, nous n'avons pas
// besoin de l'emplacement de l'élément pour vérifier la preuve, seulement pour la créer
const getMerkleProof = (inputArray, n) => {
    var result = [], currentLayer = [...inputArray], currentN = n

    // Jusqu'à ce que nous atteignions le sommet
    while (currentLayer.length > 1) {
        // Pas de couches de longueur impaire
        if (currentLayer.length % 2)
            currentLayer.push(empty)

        result.push(currentN % 2
               // Si currentN est impair, ajouter avec la valeur qui le précède à la preuve
            ? currentLayer[currentN-1]
               // S'il est pair, ajouter la valeur qui le suit
            : currentLayer[currentN+1])

```

Nous hachons `(v[0],v[1])`, `(v[2],v[3])`, etc. Donc pour les valeurs paires, nous avons besoin de la suivante, pour les valeurs impaires, de la précédente.

```javascript
        // Passer à la couche supérieure
        currentN = Math.floor(currentN/2)
        currentLayer = oneLevelUp(currentLayer)
    } // while currentLayer.length > 1

    return result
} // getMerkleProof
```

### Code onchain {#onchain-code}

Enfin, nous avons le code qui vérifie la preuve. Le code onchain est écrit en [Solidity](https://docs.soliditylang.org/en/latest/). L'optimisation est beaucoup plus importante ici car le gaz est relativement cher.

```solidity
//SPDX-License-Identifier: Public Domain
pragma solidity ^0.8.0;
```

J'ai écrit cela en utilisant l'[environnement de développement Hardhat](https://hardhat.org/), qui nous permet d'avoir [une sortie console depuis Solidity](https://hardhat.org/docs/cookbook/debug-logs) pendant le développement. Le contrat lui-même ne dépend pas de Hardhat, vous pouvez donc le compiler avec n'importe quelle chaîne d'outils Solidity.

```solidity
contract MerkleProof {
    uint merkleRoot;

    function getRoot() public view returns (uint) {
      return merkleRoot;
    }

    // Extrêmement peu sécurisé, dans le code de production l'accès à
    // cette fonction DOIT ÊTRE strictement limité, probablement à un
    // propriétaire
    function setRoot(uint _merkleRoot) external {
      merkleRoot = _merkleRoot;
    }   // setRoot
```

Fonctions set et get pour la racine de Merkle. Laisser tout le monde mettre à jour la racine de Merkle est une _très mauvaise idée_ dans un système en production. Je le fais ici par souci de simplicité pour l'exemple de code. **Ne le faites pas sur un système où l'intégrité des données compte vraiment**.

```solidity
    function hash(uint _a) internal pure returns(uint) {
      return uint(keccak256(abi.encode(_a)));
    }

    function pairHash(uint _a, uint _b) internal pure returns(uint) {
      return hash(hash(_a) ^ hash(_b));
    }
```

Cette fonction génère un hash de paire. C'est juste la traduction en Solidity du code JavaScript pour `hash` et `pairHash`.

**Remarque :** C'est un autre cas d'optimisation pour la lisibilité. D'après [la définition de la fonction](https://docs.soliditylang.org/en/latest/units-and-global-variables.html#mathematical-and-cryptographic-functions), il pourrait être possible de stocker les données en tant que valeur [`bytes32`](https://docs.soliditylang.org/en/latest/types.html#fixed-size-byte-arrays) et d'éviter les conversions.

```solidity
    // Vérifier une preuve de Merkle
    function verifyProof(uint _value, uint[] calldata _proof)
        public view returns (bool) {
      uint temp = _value;
      uint i;

      for(i=0; i<_proof.length; i++) {
        temp = pairHash(temp, _proof[i]);
      }

      return temp == merkleRoot;
    }

}  // MarkleProof
```

En notation mathématique, la vérification de la preuve de Merkle ressemble à ceci : `H(proof_n, H(proof_n-1, H(proof_n-2, ... H(proof_1, H(proof_0, value))...)))`. Ce code l'implémente.

## Les preuves de Merkle et les rollup ne font pas bon ménage {#merkle-proofs-and-rollups}

Les preuves de Merkle ne fonctionnent pas bien avec les [rollup](/developers/docs/scaling/#rollups). La raison est que les rollup écrivent toutes les données de transaction sur la L1, mais les traitent sur la L2. Chaque couche d'une preuve de Merkle ajoute un hash de 32 octets aux données de transaction. Si nous avons 1024 mots de données, une preuve de Merkle nécessite dix couches, soit 320 octets. Les hash semblent aléatoires, donc la compression du rollup les réduit à peine.

Depuis que l'[EIP-4844](https://eips.ethereum.org/EIPS/eip-4844) ([proto-danksharding](/roadmap/danksharding/)) a été mis en ligne en mars 2024, les rollup publient leurs données de transaction sur la L1 dans des blob, qui ont leur propre marché de frais et sont beaucoup moins chers que les données d'appel. Même ainsi, la publication de données sur la L1 constitue généralement la majeure partie du coût d'une transaction de rollup, tandis que le traitement et le stockage sur la L2 sont bon marché. Cela signifie que sur un rollup, il est souvent moins cher d'écrire simplement les données dans le stockage de la L2 (en supposant qu'elles puissent être calculées onchain pour commencer, plutôt que fournies dans une transaction) que d'envoyer une preuve de Merkle avec chaque transaction qui l'utilise. Le compromis exact dépend du prix actuel de l'espace de blob et du gaz de la L2, que vous pouvez comparer sur des sites tels que [ETHBEAT](https://ethbeat.org/layer2s/costs).

## Conclusion {#conclusion}

Dans la vraie vie, vous n'implémenterez peut-être jamais d'arbres de Merkle vous-même. Il existe des bibliothèques bien connues et auditées que vous pouvez utiliser, telles que le contrat [`MerkleProof`](https://docs.openzeppelin.com/contracts/5.x/api/utils/cryptography#MerkleProof) d'OpenZeppelin et sa bibliothèque JavaScript associée [`@openzeppelin/merkle-tree`](https://github.com/OpenZeppelin/merkle-tree), et de manière générale, il est préférable de ne pas implémenter de primitives cryptographiques vous-même. Mais j'espère que vous comprenez maintenant mieux les preuves de Merkle et que vous pouvez décider quand il vaut la peine de les utiliser.

Notez que bien que les preuves de Merkle préservent l'_intégrité_, elles ne préservent pas la _disponibilité_. Savoir que personne d'autre ne peut prendre vos actifs est une maigre consolation si le stockage de données décide d'interdire l'accès et que vous ne pouvez pas non plus construire un arbre de Merkle pour y accéder. Les arbres de Merkle sont donc mieux utilisés avec une sorte de stockage décentralisé, tel qu'IPFS.

[Voir ici pour plus de mon travail](https://cryptodocguy.pro/).
