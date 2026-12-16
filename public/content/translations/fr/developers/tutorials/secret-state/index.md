---
title: "Utiliser la divulgation nulle de connaissance pour un état secret"
description: "Les jeux onchain sont limités car ils ne peuvent conserver aucune information cachée. Après avoir lu ce tutoriel, un lecteur sera capable de combiner des preuves à divulgation nulle de connaissance et des composants serveur pour créer des jeux vérifiables avec un composant d'état secret hors chaîne. La technique pour y parvenir sera démontrée en créant un jeu de démineur."
author: Ori Pomerantz
tags:
  - serveur
  - hors chaîne
  - centralisé
  - à divulgation nulle de connaissance
  - zokrates
  - mud
  - confidentialité
skill: advanced
breadcrumb: "État secret ZK"
lang: fr
published: 2025-03-15
---

<Alert variant="warning">
<AlertContent>
<AlertDescription>
**Décembre 2026 :** Zokrates génère des vérificateurs sur BN254 par défaut, et c'est le vérificateur que ce tutoriel déploie. La Fondation Ethereum indique que BN254 [doit désormais être considéré comme non sécurisé](https://blog.ethereum.org/2026/12/06/bn254-security-warning). Le tutoriel reste utile pour apprendre le modèle. Exécutez-le sur une chaîne locale ou un réseau de test, et ne vous fiez pas à ce vérificateur pour protéger quoi que ce soit de valeur.
</AlertDescription>
</AlertContent>
</Alert>

_Il n'y a pas de secrets sur la chaîne de blocs_. Tout ce qui est publié sur la chaîne de blocs est ouvert et peut être lu par tout le monde. Cela est nécessaire, car la chaîne de blocs repose sur le fait que n'importe qui puisse la vérifier. Cependant, les jeux s'appuient souvent sur un état secret. Par exemple, le jeu du [démineur](<https://en.wikipedia.org/wiki/Minesweeper_(video_game)>) n'a absolument aucun sens si vous pouvez simplement aller sur un explorateur de chaîne de blocs et voir la carte.

La solution la plus simple est d'utiliser un [composant serveur](/developers/tutorials/server-components/) pour conserver l'état secret. Cependant, la raison pour laquelle nous utilisons la chaîne de blocs est d'empêcher le développeur du jeu de tricher. Nous devons garantir l'honnêteté du composant serveur. Le serveur peut fournir un hash de l'état, et utiliser des [preuves à divulgation nulle de connaissance](/zero-knowledge-proofs/#why-zero-knowledge-proofs-are-important) pour prouver que l'état utilisé pour calculer le résultat d'un mouvement est le bon.

Après avoir lu cet article, vous saurez comment créer ce type de serveur conservant un état secret, un client pour afficher l'état, et un composant onchain pour la communication entre les deux. Les principaux outils que nous utiliserons seront :

| Outil                                         | Objectif                                                | Vérifié sur la version |
| --------------------------------------------- | ------------------------------------------------------- | ------------------: |
| [Zokrates](https://zokrates.github.io/)       | Preuves à divulgation nulle de connaissance et leur vérification |               1.1.9 |
| [TypeScript](https://www.typescriptlang.org/) | Langage de programmation pour le serveur et le client   |               5.4.2 |
| [Node](https://nodejs.org/en)                 | Exécution du serveur                                    |             20.18.2 |
| [Foundry](https://getfoundry.sh/)             | Chaîne de blocs locale et déploiement de contrats       |               1.0.0 |
| [Viem](https://viem.sh/)                      | Communication avec la chaîne de blocs                   |              2.9.20 |
| [MUD](https://mud.dev/)                       | Gestion des données onchain                             |              2.0.12 |
| [React](https://react.dev/)                   | Interface utilisateur client                            |              18.2.0 |
| [Vite](https://vitejs.dev/)                   | Servir le code client                                   |               4.2.1 |

## Exemple du Démineur {#minesweeper}

[Le Démineur](<https://en.wikipedia.org/wiki/Minesweeper_(video_game)>) est un jeu qui inclut une carte secrète avec un champ de mines. Le joueur choisit de creuser à un emplacement spécifique. Si cet emplacement contient une mine, la partie est terminée. Sinon, le joueur obtient le nombre de mines dans les huit cases entourant cet emplacement.

Cette application est écrite en utilisant [MUD](https://mud.dev/), un framework qui nous permet de stocker des données onchain à l'aide d'une [base de données clé-valeur](https://aws.amazon.com/nosql/key-value/) et de synchroniser ces données automatiquement avec des composants hors chaîne. En plus de la synchronisation, MUD facilite la mise en place d'un contrôle d'accès, et permet à d'autres utilisateurs d'[étendre](https://mud.dev/guides/extending-a-world) notre application sans permission.

### Exécuter l'exemple du démineur {#running-minesweeper-example}

Pour exécuter l'exemple du démineur :

1. Assurez-vous d'[avoir installé les prérequis](https://mud.dev/quickstart#prerequisites) : [Node](https://nodejs.org/en), [Foundry](https://getfoundry.sh/introduction/installation), [`git`](https://git-scm.com/downloads), et [`pnpm`](https://pnpm.io/installation).

   Cet exemple utilise MUD 2.0.12, qui nécessite des versions spécifiques de Node et Foundry :

   - **Node 20**. L'outil en ligne de commande de MUD 2.0.12 utilise les [assertions d'importation JSON](https://v8.dev/features/import-attributes), que les versions plus récentes de Node ne prennent plus en charge, donc sur Node 22 ou ultérieur, il échoue avec `SyntaxError: Unexpected identifier 'assert'`. Node 20 [a atteint sa fin de vie](https://nodejs.org/en/about/previous-releases) en avril 2026 et ne reçoit plus de mises à jour de sécurité, ne l'utilisez donc que pour cet exemple local. Un gestionnaire de versions Node tel que [`fnm`](https://github.com/Schniz/fnm) ou [`nvm`](https://github.com/nvm-sh/nvm) vous permet de passer à Node 20 uniquement pour ce répertoire, par exemple :

     ```sh copy
     fnm install 20
     fnm use 20
     ```

   - **Foundry 1.0.0**. Avec les versions actuelles de Foundry, le script post-déploiement échoue avec _Usage of `address(this)` detected in script contract_. Installez la version testée avec :

     ```sh copy
     foundryup -i 1.0.0
     ```

     Lorsque vous aurez terminé ce tutoriel, vous pourrez revenir à la dernière version avec `foundryup`.

2. Clonez le dépôt.

   ```sh copy
   git clone https://github.com/qbzzt/20240901-secret-state.git
   ```

3. Installez les paquets.

   ```sh copy
   cd 20240901-secret-state/
   pnpm install
   ```

   [`mprocs`](https://github.com/pvolok/mprocs), qui exécute tous les processus dans un seul terminal, est installé comme l'un des paquets.

4. Compilez les contrats

    ```sh copy
    cd packages/contracts
    forge build
    cd ../..
    ```


5. Démarrez le programme (y compris une chaîne de blocs [anvil](https://getfoundry.sh/anvil/overview)) et patientez.

   ```sh copy
   pnpm dev
   ```

   Notez que le démarrage prend beaucoup de temps. Pour voir la progression, utilisez d'abord la flèche vers le bas pour faire défiler jusqu'à l'onglet _contracts_ afin de voir les contrats MUD en cours de déploiement. Lorsque vous obtenez le message _Waiting for file changes…_, les contrats sont déployés et la suite de la progression se déroulera dans l'onglet _server_. Là, vous patientez jusqu'à obtenir le message _Verifier address: 0x...._.

   Si cette étape réussit, vous verrez l'écran `mprocs`, avec les différents processus sur la gauche et la sortie console pour le processus actuellement sélectionné sur la droite.

   ![L'écran mprocs](./mprocs.png)

   S'il y a un problème avec `mprocs`, vous pouvez exécuter les quatre processus manuellement, chacun dans sa propre fenêtre de ligne de commande :

   - **Anvil**

     ```sh
     cd packages/contracts
     anvil --base-fee 0 --block-time 2
     ```

   - **Contracts** 

     ```sh
     cd packages/contracts
     pnpm mud dev-contracts --rpc http://127.0.0.1:8545
     ```

   - **Server**

     ```sh
     cd packages/server
     pnpm start
     ```

   - **Client**

     ```sh
     cd packages/client
     pnpm run dev
     ```

6. Vous pouvez maintenant naviguer vers [le client](http://localhost:3000), cliquer sur **New Game**, et commencer à jouer.

### Tables {#tables}

Nous avons besoin de [plusieurs tables](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/contracts/mud.config.ts) onchain.

- `Configuration` : Cette table est un singleton, elle n'a pas de clé et contient un seul enregistrement. Elle est utilisée pour conserver les informations de configuration du jeu :
  - `height` : La hauteur d'un champ de mines
  - `width` : La largeur d'un champ de mines
  - `numberOfBombs` : Le nombre de bombes dans chaque champ de mines
- `VerifierAddress` : Cette table est également un singleton. Elle est utilisée pour conserver une partie de la configuration, l'adresse du contrat vérificateur (`verifier`). Nous aurions pu mettre cette information dans la table `Configuration`, mais elle est définie par un composant différent, le serveur, il est donc plus simple de la placer dans une table séparée.

- `PlayerGame` : La clé est l'adresse du joueur. Les données sont :

  - `gameId` : Valeur de 32 octets qui est le hash de la carte sur laquelle le joueur joue (l'identifiant du jeu).
  - `win` : un booléen indiquant si le joueur a gagné la partie.
  - `lose` : un booléen indiquant si le joueur a perdu la partie.
  - `digNumber` : le nombre de creusages réussis dans la partie.

- `GamePlayer` : Cette table contient le mappage inverse, de `gameId` vers l'adresse du joueur.

- `Map` : La clé est un tuple de trois valeurs :

  - `gameId` : Valeur de 32 octets qui est le hash de la carte sur laquelle le joueur joue (l'identifiant du jeu).
  - Coordonnée `x`
  - Coordonnée `y`

  La valeur est un nombre unique. Elle est de 255 si une bombe a été détectée. Sinon, c'est le nombre de bombes autour de cet emplacement plus un. Nous ne pouvons pas simplement utiliser le nombre de bombes, car par défaut, tout le stockage dans l'EVM et toutes les valeurs de ligne dans MUD sont à zéro. Nous devons faire la distinction entre « le joueur n'a pas encore creusé ici » et « le joueur a creusé ici, et a trouvé qu'il y a zéro bombe autour ».

De plus, la communication entre le client et le serveur s'effectue via le composant onchain. Cela est également implémenté à l'aide de tables.

- `PendingGame` : Demandes non traitées pour démarrer une nouvelle partie.
- `PendingDig` : Demandes non traitées pour creuser à un endroit spécifique dans une partie spécifique. Il s'agit d'une [table hors chaîne](https://mud.dev/store/tables#types-of-tables), ce qui signifie qu'elle n'est pas écrite dans le stockage de l'EVM, elle est uniquement lisible hors chaîne à l'aide d'événements.

### Flux d'exécution et de données {#execution-data-flows}

Ces flux coordonnent l'exécution entre le client, le composant onchain et le serveur.

#### Initialisation {#initialization-flow}

Lorsque vous exécutez `pnpm dev` (qui exécute `mprocs`), les étapes suivantes se produisent :

1. [`mprocs`](https://github.com/pvolok/mprocs) exécute quatre composants :

   - [Anvil](https://getfoundry.sh/anvil/overview), qui exécute une chaîne de blocs locale
   - [Contracts](https://github.com/qbzzt/20240901-secret-state/tree/main/packages/contracts), qui compile (si nécessaire) et déploie les contrats pour MUD
   - [Client](https://github.com/qbzzt/20240901-secret-state/tree/main/packages/client), qui exécute [Vite](https://vitejs.dev/) pour servir l'interface utilisateur et le code client aux navigateurs web.
   - [Server](https://github.com/qbzzt/20240901-secret-state/tree/main/packages/server), qui effectue les actions du serveur

2. Le paquet `contracts` déploie les contrats MUD puis exécute [le script `PostDeploy.s.sol`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/contracts/script/PostDeploy.s.sol). Ce script définit la configuration. Le code de GitHub spécifie [un champ de mines de 10x5 contenant huit mines](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/contracts/script/PostDeploy.s.sol#L23).

3. [Le serveur](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/app.ts) commence par [configurer MUD](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/app.ts#L6). Entre autres choses, cela active la synchronisation des données, de sorte qu'une copie des tables pertinentes existe dans la mémoire du serveur.

4. Le serveur abonne une fonction pour qu'elle soit exécutée [lorsque la table `Configuration` change](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/app.ts#L23). [Cette fonction](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/app.ts#L24-L168) est appelée après que `PostDeploy.s.sol` s'exécute et modifie la table.

5. Lorsque la fonction d'initialisation du serveur dispose de la configuration, [elle appelle `zkFunctions`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/app.ts#L34-L35) pour initialiser [la partie à divulgation nulle de connaissance du serveur](#using-zokrates-from-typescript). Cela ne peut pas se produire tant que nous n'avons pas obtenu la configuration, car les fonctions à divulgation nulle de connaissance doivent avoir la largeur et la hauteur du champ de mines comme constantes.

6. Une fois la partie à divulgation nulle de connaissance du serveur initialisée, l'étape suivante consiste à [déployer le contrat de vérification à divulgation nulle de connaissance sur la chaîne de blocs](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/app.ts#L42-L53) et à définir l'adresse du vérificateur dans MUD.

7. Enfin, nous nous abonnons aux mises à jour afin de voir quand un joueur demande soit [de démarrer une nouvelle partie](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/app.ts#L55-L71), soit de [creuser dans une partie existante](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/app.ts#L73-L108).

#### Nouvelle partie {#new-game-flow}

Voici ce qui se passe lorsque le joueur demande une nouvelle partie.

1. S'il n'y a pas de partie en cours pour ce joueur, ou s'il y en a une mais avec un gameId de zéro, le client affiche un [bouton de nouvelle partie](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/client/src/App.tsx#L175). Lorsque l'utilisateur appuie sur ce bouton, [React exécute la fonction `newGame`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/client/src/App.tsx#L96).

2. [`newGame`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/client/src/mud/createSystemCalls.ts#L43-L46) est un appel `System`. Dans MUD, tous les appels sont acheminés via le contrat `World`, et dans la plupart des cas, vous appelez `<namespace>__<function name>`. Dans ce cas, l'appel est destiné à `app__newGame`, que MUD achemine ensuite vers [`newGame` dans `GameSystem`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/contracts/src/systems/GameSystem.sol#L16-L22).

3. La fonction onchain vérifie que le joueur n'a pas de partie en cours, et s'il n'y en a pas, [ajoute la demande à la table `PendingGame`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/contracts/src/systems/GameSystem.sol#L21).

4. Le serveur détecte le changement dans `PendingGame` et [exécute la fonction abonnée](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/app.ts#L55-L71). Cette fonction appelle [`newGame`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/app.ts#L110-L114), qui à son tour appelle [`createGame`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/app.ts#L116-L144).

5. La première chose que fait `createGame` est de [créer une carte aléatoire avec le nombre approprié de mines](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/app.ts#L120-L135). Ensuite, il appelle [`makeMapBorders`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/app.ts#L147-L166) pour créer une carte avec des bordures vides, ce qui est nécessaire pour Zokrates. Enfin, `createGame` appelle [`calculateMapHash`](#calculatemaphash), pour obtenir le hash de la carte, qui est utilisé comme identifiant du jeu.

6. La fonction `newGame` ajoute la nouvelle partie à `gamesInProgress`.

7. La dernière chose que fait le serveur est d'appeler [`app__newGameResponse`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/contracts/src/systems/ServerSystem.sol#L38-L43), qui est onchain. Cette fonction se trouve dans un `System` différent, [`ServerSystem`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/contracts/src/systems/ServerSystem.sol), pour permettre le contrôle d'accès. Le contrôle d'accès est défini dans le [fichier de configuration de MUD](https://mud.dev/config), [`mud.config.ts`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/contracts/mud.config.ts#L67-L72).

   La liste d'accès n'autorise qu'une seule adresse à appeler le `System`. Cela restreint l'accès aux fonctions du serveur à une seule adresse, de sorte que personne ne puisse usurper l'identité du serveur.

8. Le composant onchain met à jour les tables pertinentes :

   - Crée la partie dans `PlayerGame`.
   - Définit le mappage inverse dans `GamePlayer`.
   - Supprime la demande de `PendingGame`.

9. Le serveur identifie le changement dans `PendingGame`, mais ne fait rien car [`wantsGame`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/app.ts#L58-L60) est faux.

10. Sur le client, [`gameRecord`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/client/src/App.tsx#L143-L148) est défini sur l'entrée `PlayerGame` pour l'adresse du joueur. Lorsque `PlayerGame` change, `gameRecord` change également.

11. S'il y a une valeur dans `gameRecord`, et que la partie n'a pas été gagnée ou perdue, le client [affiche la carte](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/client/src/App.tsx#L175-L190).

#### Creuser {#dig-flow}

1. Le joueur [clique sur le bouton de la cellule de la carte](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/client/src/App.tsx#L188), ce qui appelle [la fonction `dig`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/client/src/mud/createSystemCalls.ts#L33-L36). Cette fonction appelle [`dig` onchain](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/contracts/src/systems/GameSystem.sol#L24-L32).

2. Le composant onchain [effectue un certain nombre de vérifications de cohérence](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/contracts/src/systems/GameSystem.sol#L25-L30), et en cas de succès, ajoute la demande de creusage à [`PendingDig`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/contracts/src/systems/GameSystem.sol#L31).

3. Le serveur [détecte le changement dans `PendingDig`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/app.ts#L73). [S'il est valide](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/app.ts#L75-L84), il [appelle le code à divulgation nulle de connaissance](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/app.ts#L86-L95) (expliqué ci-dessous) pour générer à la fois le résultat et une preuve qu'il est valide.

4. [Le serveur](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/app.ts#L97-L107) appelle [`digResponse`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/contracts/src/systems/ServerSystem.sol#L45-L64) onchain.

5. `digResponse` fait deux choses. Tout d'abord, il vérifie [la preuve à divulgation nulle de connaissance](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/contracts/src/systems/ServerSystem.sol#L47-L61). Ensuite, si la preuve est validée, il appelle [`processDigResult`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/contracts/src/systems/ServerSystem.sol#L67-L86) pour traiter réellement le résultat.

6. `processDigResult` vérifie si la partie a été [perdue](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/contracts/src/systems/ServerSystem.sol#L76-L78) ou [gagnée](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/contracts/src/systems/ServerSystem.sol#L83-L86), et [met à jour `Map`, la carte onchain](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/contracts/src/systems/ServerSystem.sol#L80).

7. Le client récupère les mises à jour automatiquement et [met à jour la carte affichée au joueur](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/client/src/App.tsx#L175-L190), et le cas échéant, indique au joueur s'il s'agit d'une victoire ou d'une défaite.

## Utiliser Zokrates {#using-zokrates}

Dans les flux expliqués ci-dessus, nous avons ignoré les parties à divulgation nulle de connaissance, en les traitant comme une boîte noire. Maintenant, ouvrons-la et voyons comment ce code est écrit.

### Hachage de la carte {#hashing-map}

Nous pouvons utiliser [ce code JavaScript](https://github.com/ZK-Plus/ICBC24_Tutorial_Compute-Offchain-Verify-onchain/tree/solutions/exercise) pour implémenter [Poseidon](https://www.poseidon-hash.info), la fonction de hachage Zokrates que nous utilisons. Cependant, bien que cela soit plus rapide, ce serait également plus compliqué que d'utiliser simplement la fonction de hachage Zokrates pour le faire. Ceci est un tutoriel, et le code est donc optimisé pour la simplicité, non pour les performances. Par conséquent, nous avons besoin de deux programmes Zokrates différents, un pour simplement calculer le hash d'une carte (`hash`) et un pour créer réellement une preuve à divulgation nulle de connaissance du résultat de la fouille à un emplacement sur la carte (`dig`).

### La fonction de hachage {#hash-function}

C'est la fonction qui calcule le hash d'une carte. Nous allons passer en revue ce code ligne par ligne.

```
import "hashes/poseidon/poseidon.zok" as poseidon;
import "utils/pack/bool/pack128.zok" as pack128;
```

Ces deux lignes importent deux fonctions de la [bibliothèque standard de Zokrates](https://zokrates.github.io/toolbox/stdlib.html). [La première fonction](https://github.com/Zokrates/ZoKrates/blob/latest/zokrates_stdlib/stdlib/hashes/poseidon/poseidon.zok) est un [hash Poseidon](https://www.poseidon-hash.info/). Elle prend un tableau d'[éléments `field`](https://zokrates.github.io/language/types.html#field) et renvoie un `field`.

L'élément de champ dans Zokrates fait généralement moins de 256 bits de long, mais de peu. Pour simplifier le code, nous limitons la carte à un maximum de 512 bits, et hachons un tableau de quatre champs, et dans chaque champ nous n'utilisons que 128 bits. [La fonction `pack128`](https://github.com/Zokrates/ZoKrates/blob/latest/zokrates_stdlib/stdlib/utils/pack/bool/pack128.zok) transforme un tableau de 128 bits en un `field` à cet effet.

```
        def hashMap(bool[${width+2}][${height+2}] map) -> field {
```

Cette ligne commence la définition d'une fonction. `hashMap` reçoit un seul paramètre appelé `map`, un tableau bidimensionnel de `bool`(éens). La taille de la carte est de `width+2` par `height+2` pour des raisons qui sont [expliquées ci-dessous](#why-map-border).

Nous pouvons utiliser `${width+2}` et `${height+2}` car les programmes Zokrates sont stockés dans cette application sous forme de [chaînes de modèles (template strings)](https://www.w3schools.com/js/js_string_templates.asp). Le code entre `${` et `}` est évalué par JavaScript, et de cette façon le programme peut être utilisé pour différentes tailles de carte. Le paramètre de la carte a une bordure d'un emplacement de large tout autour sans aucune bombe, c'est la raison pour laquelle nous devons ajouter deux à la largeur et à la hauteur.

La valeur de retour est un `field` qui contient le hash.

```
   bool[512] mut map1d = [false; 512];
```

La carte est bidimensionnelle. Cependant, la fonction `pack128` ne fonctionne pas avec des tableaux bidimensionnels. Nous aplatissons donc d'abord la carte en un tableau de 512 octets, en utilisant `map1d`. Par défaut, les variables Zokrates sont des constantes, mais nous devons attribuer des valeurs à ce tableau dans une boucle, nous le définissons donc comme [`mut`](https://zokrates.github.io/language/variables.html#mutability).

Nous devons initialiser le tableau car Zokrates n'a pas de `undefined`. L'expression `[false; 512]` signifie [un tableau de 512 valeurs `false`](https://zokrates.github.io/language/types.html#declaration-and-initialization).

```
   u32 mut counter = 0;
```

Nous avons également besoin d'un compteur pour distinguer les bits que nous avons déjà remplis dans `map1d` de ceux que nous n'avons pas remplis.

```
   for u32 x in 0..${width+2} {
```

C'est ainsi que vous déclarez une [boucle `for`](https://zokrates.github.io/language/control_flow.html#for-loops) dans Zokrates. Une boucle `for` Zokrates doit avoir des limites fixes, car bien qu'elle semble être une boucle, le compilateur la « déroule » en réalité. L'expression `${width+2}` est une constante au moment de la compilation car `width` est défini par le code TypeScript avant d'appeler le compilateur.

```
      for u32 y in 0..${height+2} {
         map1d[counter] = map[x][y];
         counter = counter+1;
      }
   }
```

Pour chaque emplacement sur la carte, placez cette valeur dans le tableau `map1d` et incrémentez le compteur.

```
    field[4] hashMe = [
        pack128(map1d[0..128]),
        pack128(map1d[128..256]),
        pack128(map1d[256..384]),
        pack128(map1d[384..512])
    ];
```

Le `pack128` pour créer un tableau de quatre valeurs `field` à partir de `map1d`. Dans Zokrates, `array[a..b]` signifie la tranche du tableau qui commence à `a` et se termine à `b-1`.

```
    return poseidon(hashMe);
}
```

Utilisez `poseidon` pour convertir ce tableau en un hash.

### Le programme de hachage {#hash-program}

Le serveur doit appeler `hashMap` directement pour créer des identifiants de jeu. Cependant, Zokrates ne peut appeler que la fonction `main` sur un programme pour démarrer, nous créons donc un programme avec un `main` qui appelle la fonction de hachage.

```
${hashFragment}

def main(bool[${width+2}][${height+2}] map) -> field {
    return hashMap(map);
}
```

### Le programme de fouille {#dig-program}

C'est le cœur de la partie à divulgation nulle de connaissance de l'application, où nous produisons les preuves qui sont utilisées pour vérifier les résultats des fouilles.

```
${hashFragment}

// Le nombre de mines à l'emplacement (x,y)
def map2mineCount(bool[${width+2}][${height+2}] map, u32 x, u32 y) -> u8 {
   return if map[x+1][y+1] { 1 } else { 0 };
}
```

#### Pourquoi une bordure de carte {#why-map-border}

Les preuves à divulgation nulle de connaissance utilisent des [circuits arithmétiques](https://medium.com/web3studio/simple-explanations-of-arithmetic-circuits-and-zero-knowledge-proofs-806e59a79785), qui n'ont pas d'équivalent simple à une instruction `if`. Au lieu de cela, elles utilisent l'équivalent de l'[opérateur conditionnel](https://en.wikipedia.org/wiki/Ternary_conditional_operator). Si `a` peut être soit zéro soit un, vous pouvez calculer `if a { b } else { c }` comme `ab+(1-a)c`.

Pour cette raison, une instruction `if` Zokrates évalue toujours les deux branches. Par exemple, si vous avez ce code :

```
bool[5] arr = [false; 5];
u32 index=10;
return if index>4 { 0 } else { arr[index] }
```

Il générera une erreur, car il doit calculer `arr[10]`, même si cette valeur sera ensuite multipliée par zéro.

C'est la raison pour laquelle nous avons besoin d'une bordure d'un emplacement de large tout autour de la carte. Nous devons calculer le nombre total de mines autour d'un emplacement, ce qui signifie que nous devons voir l'emplacement une ligne au-dessus et en dessous, à gauche et à droite, de l'emplacement où nous fouillons. Ce qui signifie que ces emplacements doivent exister dans le tableau de la carte fourni à Zokrates.

```
def main(private bool[${width+2}][${height+2}] map, u32 x, u32 y) -> (field, u8) {
```

Par défaut, les preuves Zokrates incluent leurs entrées. Il ne sert à rien de savoir qu'il y a cinq mines autour d'un endroit à moins de savoir réellement de quel endroit il s'agit (et vous ne pouvez pas simplement le faire correspondre à votre requête, car le prouveur pourrait alors utiliser des valeurs différentes sans vous le dire). Cependant, nous devons garder la carte secrète, tout en la fournissant à Zokrates. La solution consiste à utiliser un paramètre `private`, qui n'est _pas_ révélé par la preuve.

Cela ouvre une autre voie aux abus. Le prouveur pourrait utiliser les bonnes coordonnées, mais créer une carte avec n'importe quel nombre de mines autour de l'emplacement, et potentiellement à l'emplacement lui-même. Pour éviter cet abus, nous faisons en sorte que la preuve à divulgation nulle de connaissance inclue le hash de la carte, qui est l'identifiant du jeu.

```
   return (hashMap(map),
```

La valeur de retour ici est un tuple qui inclut le tableau de hash de la carte ainsi que le résultat de la fouille.

```
         if map2mineCount(map, x, y) > 0 { 0xFF } else {
```

Nous utilisons 255 comme valeur spéciale au cas où l'emplacement lui-même contiendrait une bombe.

```
            map2mineCount(map, x-1, y-1) + map2mineCount(map, x, y-1) + map2mineCount(map, x+1, y-1) +
            map2mineCount(map, x-1, y) + map2mineCount(map, x+1, y) +
            map2mineCount(map, x-1, y+1) + map2mineCount(map, x, y+1) + map2mineCount(map, x+1, y+1)
         }
   );
}
```

Si le joueur n'a pas touché de mine, ajoutez le nombre de mines pour la zone autour de l'emplacement et renvoyez-le.

### Utiliser Zokrates depuis TypeScript {#using-zokrates-from-typescript}

Zokrates possède une interface en ligne de commande, mais dans ce programme, nous l'utilisons dans le [code TypeScript](https://zokrates.github.io/toolbox/zokrates_js.html).

La bibliothèque qui contient les définitions Zokrates s'appelle [`zero-knowledge.ts`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/zero-knowledge.ts).

```typescript
import { initialize as zokratesInitialize } from "zokrates-js"
```

Importez les [liaisons JavaScript de Zokrates](https://zokrates.github.io/toolbox/zokrates_js.html). Nous n'avons besoin que de la fonction [`initialize`](https://zokrates.github.io/toolbox/zokrates_js.html#initialize) car elle renvoie une promesse qui se résout avec toutes les définitions Zokrates.

```typescript
export const zkFunctions = async (width: number, height: number) : Promise<any> => {
```

De la même manière que Zokrates lui-même, nous n'exportons également qu'une seule fonction, qui est aussi [asynchrone](https://www.w3schools.com/js/js_async.asp). Lorsqu'elle finit par renvoyer un résultat, elle fournit plusieurs fonctions comme nous le verrons ci-dessous.

```typescript
const zokrates = await zokratesInitialize()
```

Initialisez Zokrates, obtenez tout ce dont nous avons besoin de la bibliothèque.

```typescript
const hashFragment = `
        import "utils/pack/bool/pack128.zok" as pack128;
        import "hashes/poseidon/poseidon.zok" as poseidon;
            .
            .
            .
        }
    `

const hashProgram = `
        ${hashFragment}
            .
            .
            .
    `

const digProgram = `
        ${hashFragment}
            .
            .
            .
    `
```

Ensuite, nous avons la fonction de hachage et les deux programmes Zokrates que nous avons vus ci-dessus.

```typescript
const digCompiled = zokrates.compile(digProgram)
const hashCompiled = zokrates.compile(hashProgram)
```

Ici, nous compilons ces programmes.

```typescript
// Créer les clés pour la vérification à divulgation nulle de connaissance.
// Sur un système en production, vous voudrez utiliser une cérémonie de configuration.
// (https://zokrates.github.io/toolbox/trusted_setup.html#initializing-a-phase-2-ceremony).
const keySetupResults = zokrates.setup(digCompiled.program, "")
const verifierKey = keySetupResults.vk
const proverKey = keySetupResults.pk
```

Sur un système de production, nous pourrions utiliser une [cérémonie de configuration](https://zokrates.github.io/toolbox/trusted_setup.html#initializing-a-phase-2-ceremony) plus compliquée, mais cela suffit pour une démonstration. Ce n'est pas un problème que les utilisateurs puissent connaître la clé du prouveur - ils ne peuvent toujours pas l'utiliser pour prouver des choses à moins qu'elles ne soient vraies. Parce que nous spécifions l'entropie (le deuxième paramètre, `""`), les résultats seront toujours les mêmes.

**Remarque :** La compilation des programmes Zokrates et la création de clés sont des processus lents. Il n'est pas nécessaire de les répéter à chaque fois, juste lorsque la taille de la carte change. Sur un système de production, vous les feriez une fois, puis stockeriez la sortie. La seule raison pour laquelle je ne le fais pas ici est par souci de simplicité.

#### `calculateMapHash` {#calculatemaphash}

```typescript
const calculateMapHash = function (hashMe: boolean[][]): string {
  return (
    "0x" +
    BigInt(zokrates.computeWitness(hashCompiled, [hashMe]).output.slice(1, -1))
      .toString(16)
      .padStart(64, "0")
  )
}
```

La fonction [`computeWitness`](https://zokrates.github.io/toolbox/zokrates_js.html#computewitnessartifacts-args-options) exécute réellement le programme Zokrates. Elle renvoie une structure avec deux champs : `output`, qui est la sortie du programme sous forme de chaîne JSON, et `witness`, qui contient les informations nécessaires pour créer une preuve à divulgation nulle de connaissance du résultat. Ici, nous n'avons besoin que de la sortie.

La sortie est une chaîne de la forme `"31337"`, un nombre décimal entre guillemets. Mais la sortie dont nous avons besoin pour `viem` est un nombre hexadécimal de la forme `0x60A7`. Nous utilisons donc `.slice(1,-1)` pour supprimer les guillemets, puis `BigInt` pour convertir la chaîne restante, qui est un nombre décimal, en un [`BigInt`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt). `.toString(16)` convertit ce `BigInt` en une chaîne hexadécimale, et `"0x"+` ajoute le marqueur pour les nombres hexadécimaux.

```typescript
// Creuser et retourner une preuve à divulgation nulle de connaissance du résultat
// (code côté serveur)
```

La preuve à divulgation nulle de connaissance inclut les entrées publiques (`x` et `y`) et les résultats (hash de la carte et nombre de bombes).

```typescript
    const zkDig = function(map: boolean[][], x: number, y: number) : any {
        if (x<0 || x>=width || y<0 || y>=height)
            throw new Error("Trying to dig outside the map")
```

C'est un problème de vérifier si un indice est hors limites dans Zokrates, nous le faisons donc ici.

```typescript
const runResults = zokrates.computeWitness(digCompiled, [map, `${x}`, `${y}`])
```

Exécutez le programme de fouille.

```typescript
        const proof = zokrates.generateProof(
            digCompiled.program,
            runResults.witness,
            proverKey)

        return proof
    }
```

Utilisez [`generateProof`](https://zokrates.github.io/toolbox/zokrates_js.html#generateproofprogram-witness-provingkey-entropy) et renvoyez la preuve.

```typescript
const solidityVerifier = `
        // Map size: ${width} x ${height}
        \n${zokrates.exportSolidityVerifier(verifierKey)}
        `
```

Un vérificateur Solidity, un contrat intelligent que nous pouvons déployer sur la chaîne de blocs et utiliser pour vérifier les preuves générées par `digCompiled.program`.

```typescript
    return {
        zkDig,
        calculateMapHash,
        solidityVerifier,
    }
}
```

Enfin, renvoyez tout ce dont les autres codes pourraient avoir besoin.

## Tests de sécurité {#security-tests}

Les tests de sécurité sont importants car un bug de fonctionnalité finira toujours par se révéler. Mais si l'application n'est pas sécurisée, cela risque de rester caché pendant longtemps avant d'être révélé par quelqu'un qui triche et s'enfuit avec des ressources qui appartiennent à d'autres.

### Permissions {#permissions}

Il y a une entité privilégiée dans ce jeu, le serveur. C'est le seul utilisateur autorisé à appeler les fonctions dans [`ServerSystem`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/contracts/src/systems/ServerSystem.sol). Nous pouvons utiliser [`cast`](https://getfoundry.sh/cast/overview) pour vérifier que les appels aux fonctions à permission ne sont autorisés que pour le compte du serveur.

[La clé privée du serveur se trouve dans `setupNetwork.ts`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/mud/setupNetwork.ts#L52).

1. Sur l'ordinateur qui exécute `anvil` (la chaîne de blocs), définissez ces variables d'environnement.

   ```sh copy
   WORLD_ADDRESS=0x8d8b6b8414e1e3dcfd4168561b9be6bd3bf6ec4b
   UNAUTHORIZED_KEY=0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a
   AUTHORIZED_KEY=0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d
   ```

   Cette `WORLD_ADDRESS` est l'adresse vers laquelle MUD déploie sur un `anvil` vierge. Si votre `World` se trouve à une adresse différente, utilisez la valeur dans `packages/contracts/worlds.json`.

2. Utilisez `cast` pour tenter de définir l'adresse du vérificateur en tant qu'adresse non autorisée.

   ```sh copy
   cast send $WORLD_ADDRESS 'app__setVerifier(address)' `cast address-zero` --private-key $UNAUTHORIZED_KEY
   ```

   Non seulement `cast` signale un échec, mais vous pouvez ouvrir les **MUD Dev Tools** dans le jeu sur le navigateur, cliquer sur **Tables**, et sélectionner **app\_\_VerifierAddress**. Vous verrez que l'adresse n'est pas zéro.

3. Définissez l'adresse du vérificateur comme étant l'adresse du serveur.

   ```sh copy
   cast send $WORLD_ADDRESS 'app__setVerifier(address)' `cast address-zero` --private-key $AUTHORIZED_KEY
   ```

   L'adresse dans **app\_\_VerifierAddress** devrait maintenant être zéro.

Toutes les fonctions MUD dans le même `System` passent par le même contrôle d'accès, je considère donc ce test comme suffisant. Si ce n'est pas votre cas, vous pouvez vérifier les autres fonctions dans [`ServerSystem`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/contracts/src/systems/ServerSystem.sol).

### Abus de la divulgation nulle de connaissance {#zero-knowledge-abuses}

Les mathématiques pour vérifier Zokrates dépassent le cadre de ce tutoriel (et de mes capacités). Cependant, nous pouvons exécuter diverses vérifications sur le code à divulgation nulle de connaissance pour nous assurer que s'il n'est pas exécuté correctement, il échoue. Tous ces tests vont nous obliger à modifier [`zero-knowledge.ts`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/zero-knowledge.ts) et à redémarrer l'application entière. Il ne suffit pas de redémarrer le processus du serveur, car cela met l'application dans un état impossible (le joueur a une partie en cours, mais le jeu n'est plus disponible pour le serveur).

#### Mauvaise réponse {#wrong-answer}

La possibilité la plus simple est de fournir la mauvaise réponse dans la preuve à divulgation nulle de connaissance. Pour ce faire, nous allons dans `zkDig` et [modifions la ligne 91](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/zero-knowledge.ts#L91) :

```ts
proof.inputs[3] = "0x" + "1".padStart(64, "0")
```

Cela signifie que nous prétendrons toujours qu'il y a une bombe, quelle que soit la bonne réponse. Essayez de jouer avec cette version, et vous verrez dans l'onglet **server** de l'écran `mprocs` cette erreur :

```
      cause: {
        code: 3,
        message: 'execution reverted: revert: Zero knowledge verification fail',
        data: '0x08c379a0000000000000000000000000000000000000000000000000000000000000002000000000000000
000000000000000000000000000000000000000000000000205a65726f206b6e6f776c6564676520766572696669636174696f6
e206661696c'
      },
```

Donc, ce genre de triche échoue.

#### Mauvaise preuve {#wrong-proof}

Que se passe-t-il si nous fournissons les bonnes informations, mais que nous avons simplement les mauvaises données de preuve ? Maintenant, remplacez la ligne 91 par :

```ts
proof.proof = {
  a: ["0x" + "1".padStart(64, "0"), "0x" + "2".padStart(64, "0")],
  b: [
    ["0x" + "1".padStart(64, "0"), "0x" + "2".padStart(64, "0")],
    ["0x" + "1".padStart(64, "0"), "0x" + "2".padStart(64, "0")],
  ],
  c: ["0x" + "1".padStart(64, "0"), "0x" + "2".padStart(64, "0")],
}
```

Cela échoue toujours, mais maintenant cela échoue sans raison car cela se produit pendant l'appel du vérificateur.

### Comment un utilisateur peut-il vérifier le code de confiance zéro ? {#user-verify-zero-trust}

Les contrats intelligents sont relativement faciles à vérifier. En général, le développeur publie le code source sur un explorateur de blocs, et l'explorateur de blocs vérifie que le code source se compile bien en le code présent dans la [transaction de déploiement du contrat](/developers/docs/smart-contracts/deploying/). Dans le cas des `System`s MUD, c'est [légèrement plus compliqué](https://mud.dev/cli/verify), mais pas de beaucoup.

C'est plus difficile avec la divulgation nulle de connaissance. Le vérificateur inclut certaines constantes et effectue des calculs sur celles-ci. Cela ne vous dit pas ce qui est prouvé.

```solidity
    function verifyingKey() pure internal returns (VerifyingKey memory vk) {
        vk.alpha = Pairing.G1Point(uint256(0x0f43f4fe7b5c2326fed4ac6ed2f4003ab9ab4ea6f667c2bdd77afb068617ee16), uint256(0x25a77832283f9726935219b5f4678842cda465631e72dbb24708a97ba5d0ce6f));
        vk.beta = Pairing.G2Point([uint256(0x2cebd0fbd21aca01910581537b21ae4fed46bc0e524c055059aa164ba0a6b62b), uint256(0x18fd4a7bc386cf03a95af7163d5359165acc4e7961cb46519e6d9ee4a1e2b7e9)], [uint256(0x11449dee0199ef6d8eebfe43b548e875c69e7ce37705ee9a00c81fe52f11a009), uint256(0x066d0c83b32800d3f335bb9e8ed5e2924cf00e77e6ec28178592eac9898e1a00)]);
```

La solution, du moins jusqu'à ce que les explorateurs de blocs ajoutent la vérification Zokrates à leurs interfaces utilisateur, est que les développeurs d'applications mettent à disposition les programmes Zokrates, et qu'au moins certains utilisateurs les compilent eux-mêmes avec la clé de vérification appropriée.

Pour ce faire :

1. [Installez Zokrates](https://zokrates.github.io/gettingstarted.html).
2. Créez un fichier, `dig.zok`, avec le programme Zokrates. Le code ci-dessous suppose que vous avez conservé la taille de carte d'origine, 10x5.

   ```zokrates
    import "utils/pack/bool/pack128.zok" as pack128;
    import "hashes/poseidon/poseidon.zok" as poseidon;

    def hashMap(bool[12][7] map) -> field {
        bool[512] mut map1d = [false; 512];
        u32 mut counter = 0;

        for u32 x in 0..12 {
            for u32 y in 0..7 {
                map1d[counter] = map[x][y];
                counter = counter+1;
            }
        }

        field[4] hashMe = [
            pack128(map1d[0..128]),
            pack128(map1d[128..256]),
            pack128(map1d[256..384]),
            pack128(map1d[384..512])
        ];

        return poseidon(hashMe);
    }


    // Le nombre de mines à l'emplacement (x,y)
    def map2mineCount(bool[12][7] map, u32 x, u32 y) -> u8 {
        return if map[x+1][y+1] { 1 } else { 0 };
    }

    def main(private bool[12][7] map, u32 x, u32 y) -> (field, u8) {
        return (hashMap(map) ,
            if map2mineCount(map, x, y) > 0 { 0xFF } else {
                map2mineCount(map, x-1, y-1) + map2mineCount(map, x, y-1) + map2mineCount(map, x+1, y-1) +
                map2mineCount(map, x-1, y) + map2mineCount(map, x+1, y) +
                map2mineCount(map, x-1, y+1) + map2mineCount(map, x, y+1) + map2mineCount(map, x+1, y+1)
            }
        );
    }
   ```

3. Compilez le code Zokrates et créez la clé de vérification. La clé de vérification doit être créée avec la même entropie que celle utilisée dans le serveur d'origine, [dans ce cas une chaîne vide](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/zero-knowledge.ts#L67).

   ```sh copy
   zokrates compile --input dig.zok
   zokrates setup -e ""
   ```

4. Créez le vérificateur Solidity vous-même, et vérifiez qu'il est fonctionnellement identique à celui sur la chaîne de blocs (le serveur ajoute un commentaire, mais ce n'est pas important).

   ```sh copy
   zokrates export-verifier
   diff verifier.sol ~/20240901-secret-state/packages/contracts/src/verifier.sol
   ```

## Décisions de conception {#design}

Dans toute application suffisamment complexe, il existe des objectifs de conception concurrents qui nécessitent des compromis. Examinons certains de ces compromis et pourquoi la solution actuelle est préférable aux autres options.

### Pourquoi la divulgation nulle de connaissance {#why-zero-knowledge}

Pour le démineur, vous n'avez pas vraiment besoin de la divulgation nulle de connaissance. Le serveur peut toujours conserver la carte, puis la révéler entièrement une fois la partie terminée. Ensuite, à la fin de la partie, le contrat intelligent peut calculer le hash de la carte, vérifier qu'il correspond, et si ce n'est pas le cas, pénaliser le serveur ou ignorer complètement la partie.

Je n'ai pas utilisé cette solution plus simple car elle ne fonctionne que pour des parties courtes avec un état final bien défini. Lorsqu'un jeu est potentiellement infini (comme c'est le cas avec les [mondes autonomes](https://0xparc.org/blog/autonomous-worlds)), vous avez besoin d'une solution qui prouve l'état _sans_ le révéler.

En tant que tutoriel, cet article nécessitait un jeu court et facile à comprendre, mais cette technique est plus utile pour des jeux plus longs.

### Pourquoi Zokrates ? {#why-zokrates}

[Zokrates](https://zokrates.github.io/) n'est pas la seule bibliothèque à divulgation nulle de connaissance disponible, mais il est similaire à un langage de programmation [impératif](https://en.wikipedia.org/wiki/Imperative_programming) normal et prend en charge les variables booléennes.

Cependant, Zokrates n'est plus activement maintenu. Sa dernière version, 0.8.8 (et le `zokrates-js` correspondant 1.1.9), date de novembre 2023, et la branche principale n'a eu aucun commit depuis avril 2024. Le code de ce tutoriel fonctionne toujours, mais ne vous attendez pas à des corrections de bugs ou à des mises à jour de sécurité. Pour un nouveau projet, envisagez un langage maintenu tel que [Noir](https://noir-lang.org/), qui est utilisé dans [ce tutoriel](/developers/tutorials/app-plasma/).

Pour votre application, avec des exigences différentes, vous pourriez préférer utiliser [Circom](https://docs.circom.io/getting-started/installation/) ou [Cairo](https://www.cairo-lang.org/).

### Quand compiler Zokrates {#when-compile-zokrates}

Dans ce programme, nous compilons les programmes Zokrates [à chaque démarrage du serveur](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/zero-knowledge.ts#L60-L61). C'est clairement un gaspillage de ressources, mais il s'agit d'un tutoriel, optimisé pour la simplicité.

Si j'écrivais une application de niveau production, je vérifierais si j'ai un fichier avec les programmes Zokrates compilés pour cette taille de champ de mines, et si c'est le cas, je l'utiliserais. Il en va de même pour le déploiement d'un contrat vérificateur onchain.

### Création des clés du vérificateur et du prouveur {#key-creation}

La [création de clés](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/zero-knowledge.ts#L63-L69) est un autre calcul pur qui n'a pas besoin d'être effectué plus d'une fois pour une taille de champ de mines donnée. Encore une fois, cela n'est fait qu'une seule fois par souci de simplicité.

De plus, nous pourrions utiliser [une cérémonie de configuration](https://zokrates.github.io/toolbox/trusted_setup.html#initializing-a-phase-2-ceremony). L'avantage d'une cérémonie de configuration est que vous avez besoin soit de l'entropie, soit d'un résultat intermédiaire de chaque participant pour tricher sur la preuve à divulgation nulle de connaissance. Si au moins un participant à la cérémonie est honnête et supprime ces informations, les preuves à divulgation nulle de connaissance sont à l'abri de certaines attaques. Cependant, il n'y a _aucun mécanisme_ pour vérifier que les informations ont été supprimées partout. Si les preuves à divulgation nulle de connaissance sont d'une importance critique, vous voudrez participer à la cérémonie de configuration.

Ici, nous nous appuyons sur les [puissances perpétuelles de tau](https://github.com/privacy-scaling-explorations/perpetualpowersoftau), qui ont compté des dizaines de participants. C'est probablement assez sûr, et beaucoup plus simple. Nous n'ajoutons pas non plus d'entropie pendant la création de la clé, ce qui permet aux utilisateurs de [vérifier la configuration à divulgation nulle de connaissance](#user-verify-zero-trust) plus facilement.

### Où vérifier {#where-verification}

Nous pouvons vérifier les preuves à divulgation nulle de connaissance soit onchain (ce qui coûte du gaz), soit dans le client (en utilisant [`verify`](https://zokrates.github.io/toolbox/zokrates_js.html#verifyverificationkey-proof)). J'ai choisi la première option, car cela vous permet de [vérifier le vérificateur](#user-verify-zero-trust) une fois, puis d'avoir confiance qu'il ne changera pas tant que l'adresse du contrat reste la même. Si la vérification était effectuée sur le client, vous devriez vérifier le code que vous recevez à chaque fois que vous téléchargez le client.

De plus, bien que ce jeu soit en solo, de nombreux jeux sur chaîne de blocs sont multijoueurs. La vérification onchain signifie que vous ne vérifiez la preuve à divulgation nulle de connaissance qu'une seule fois. Le faire dans le client obligerait chaque client à vérifier indépendamment.

### Aplatir la carte dans TypeScript ou Zokrates ? {#where-flatten}

En général, lorsque le traitement peut être effectué soit dans TypeScript, soit dans Zokrates, il est préférable de le faire dans TypeScript, qui est beaucoup plus rapide et ne nécessite pas de preuves à divulgation nulle de connaissance. C'est la raison pour laquelle, par exemple, nous ne fournissons pas le hash à Zokrates pour lui faire vérifier qu'il est correct. Le hachage doit être effectué à l'intérieur de Zokrates, mais la correspondance entre le hash retourné et le hash onchain peut se faire à l'extérieur.

Cependant, nous continuons d'[aplatir la carte dans Zokrates](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/zero-knowledge.ts#L15-L20), alors que nous aurions pu le faire dans TypeScript. La raison est que les autres options sont, à mon avis, pires.

- Fournir un tableau unidimensionnel de booléens au code Zokrates, et utiliser une expression telle que `x*(height+2)+y` pour obtenir la carte bidimensionnelle. Cela rendrait [le code](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/zero-knowledge.ts#L44-L47) un peu plus compliqué, j'ai donc décidé que le gain de performances n'en valait pas la peine pour un tutoriel.

- Envoyer à Zokrates à la fois le tableau unidimensionnel et le tableau bidimensionnel. Cependant, cette solution ne nous apporte rien. Le code Zokrates devrait vérifier que le tableau unidimensionnel qui lui est fourni est bien la représentation correcte du tableau bidimensionnel. Il n'y aurait donc aucun gain de performances.

- Aplatir le tableau bidimensionnel dans Zokrates. C'est l'option la plus simple, c'est pourquoi je l'ai choisie.

### Où stocker les cartes {#where-store-maps}

Dans cette application, [`gamesInProgress`](https://github.com/qbzzt/20240901-secret-state/blob/main/packages/server/src/app.ts#L20) est simplement une variable en mémoire. Cela signifie que si votre serveur s'arrête et doit être redémarré, toutes les informations qu'il a stockées sont perdues. Non seulement les joueurs ne peuvent pas continuer leur partie, mais ils ne peuvent même pas en commencer une nouvelle car le composant onchain pense qu'ils ont toujours une partie en cours.

C'est clairement une mauvaise conception pour un système en production, dans lequel vous stockeriez ces informations dans une base de données. La seule raison pour laquelle j'ai utilisé une variable ici est qu'il s'agit d'un tutoriel et que la simplicité est la considération principale.

## Conclusion : Dans quelles conditions est-ce la technique appropriée ? {#conclusion}

Vous savez donc maintenant comment écrire un jeu avec un serveur qui stocke un état secret qui n'a pas sa place onchain. Mais dans quels cas devriez-vous le faire ? Il y a deux considérations principales.

- _Jeu de longue durée_ : [Comme mentionné ci-dessus](#why-zero-knowledge), dans un jeu court, vous pouvez simplement publier l'état une fois le jeu terminé et tout faire vérifier à ce moment-là. Mais ce n'est pas une option lorsque le jeu prend un temps long ou indéfini, et que l'état doit rester secret.

- _Une certaine centralisation est acceptable_ : Les preuves à divulgation nulle de connaissance peuvent vérifier l'intégrité, qu'une entité ne falsifie pas les résultats. Ce qu'elles ne peuvent pas faire, c'est garantir que l'entité sera toujours disponible et répondra aux messages. Dans les situations où la disponibilité doit également être décentralisée, les preuves à divulgation nulle de connaissance ne sont pas une solution suffisante, et vous avez besoin du [calcul multiparti](https://en.wikipedia.org/wiki/Secure_multi-party_computation).

[Consultez ici d'autres de mes travaux](https://cryptodocguy.pro/).

### Remerciements {#acknowledgements}

- Alvaro Alonso a lu un brouillon de cet article et a dissipé certains de mes malentendus concernant Zokrates.

Toute erreur restante est de ma responsabilité.
