---
title: "Composants de serveur et agents pour les applications web3"
description: "Après avoir lu ce tutoriel, vous serez en mesure d'écrire des serveurs TypeScript qui écoutent les événements sur une chaîne de blocs et y répondent en conséquence avec leurs propres transactions. Cela vous permettra d'écrire des applications centralisées (car le serveur est un point de défaillance), mais capables d'interagir avec des entités web3. Les mêmes techniques peuvent également être utilisées pour écrire un agent qui répond aux événements onchain sans intervention humaine."

author: Ori Pomerantz
lang: fr
tags: ["agent", "serveur", "hors chaîne", "dapps"]
skill: beginner
breadcrumb: Composants de serveur
published: 2024-07-15
---

## Introduction {#introduction}

Dans la plupart des cas, une application décentralisée utilise un serveur pour distribuer le logiciel, mais toute l'interaction réelle se produit entre le client (généralement, le navigateur web) et la chaîne de blocs.

![Interaction normale entre le serveur web, le client et la chaîne de blocs](./fig-1.svg)

Cependant, dans certains cas, une application gagnerait à avoir un composant de serveur qui s'exécute indépendamment. Un tel serveur serait capable de répondre aux événements et aux requêtes provenant d'autres sources, telles qu'une API, en émettant des transactions.

![L'interaction avec l'ajout d'un serveur](./fig-2.svg)

Il y a plusieurs tâches possibles qu'un tel serveur pourrait accomplir.

- Détenteur d'un état secret. Dans les jeux, il est souvent utile de ne pas mettre à la disposition des joueurs toutes les informations que le jeu connaît. Cependant, _il n'y a pas de secrets sur la chaîne de blocs_, toute information qui se trouve dans la chaîne de blocs est facile à découvrir pour quiconque. Par conséquent, si une partie de l'état du jeu doit être gardée secrète, elle doit être stockée ailleurs (et éventuellement faire vérifier les effets de cet état à l'aide de [preuves à divulgation nulle de connaissance](/zero-knowledge-proofs)).

- Oracle centralisé. Si les enjeux sont suffisamment faibles, un serveur externe qui lit certaines informations en ligne et les publie ensuite sur la chaîne peut être suffisant pour être utilisé comme [oracle](/developers/docs/oracles/).

- Agent. Rien ne se passe sur la chaîne de blocs sans une transaction pour l'activer. Un serveur peut agir au nom d'un utilisateur pour effectuer des actions telles que l'[arbitrage](/developers/docs/mev/#mev-examples-dex-arbitrage) lorsque l'occasion se présente.

## Programme d'exemple {#sample-program}

Vous pouvez voir un exemple de serveur [sur GitHub](https://github.com/qbzzt/20240715-server-component). Ce serveur écoute les événements provenant de [ce contrat](https://eth-sepolia.blockscout.com/address/0xC87506C66c7896366b9E988FE0aA5B6dDE77CFfA?tab=contract_code) sur le réseau de test Sepolia, une version modifiée du Greeter de Hardhat. Lorsque la salutation est modifiée, il la rétablit.

Ce contrat est partagé avec d'autres tutoriels, de sorte que d'autres personnes (et leurs serveurs) peuvent modifier la salutation pendant que le vôtre est en cours d'exécution. Arrêtez votre serveur lorsque vous avez terminé pour éviter de dépenser vos ETH de test.

Pour l'exécuter :

1. Clonez le dépôt.

   ```sh copy
   git clone https://github.com/qbzzt/20240715-server-component.git
   cd 20240715-server-component
   ```

2. Le dépôt d'exemple a été écrit pour le réseau de test Holesky, qui a depuis été fermé. Mettez-le à jour pour utiliser Sepolia et l'adresse du contrat Sepolia.

   ```sh copy
   sed -i.bak -e 's/holesky/sepolia/g' -e 's/0xB8f6460Dc30c44401Be26B0d6eD250873d8a50A6/0xC87506C66c7896366b9E988FE0aA5B6dDE77CFfA/' src/app.ts
   ```

3. Installez les paquets nécessaires. Si vous ne l'avez pas déjà fait, [installez d'abord Node](https://nodejs.org/en/download/package-manager).

   ```sh copy
   npm install
   ```

4. Modifiez `.env` pour spécifier la clé privée d'un compte qui possède des ETH sur le réseau de test Sepolia. Si vous n'avez pas d'ETH sur Sepolia, vous pouvez [utiliser ce faucet](https://sepolia-faucet.pk910.de/). Utilisez un nouveau compte que vous n'utilisez que pour les tests, jamais un compte qui détient des actifs réels.

   ```sh filename=".env" copy
   PRIVATE_KEY=0x<private key goes here>
   ```

5. Démarrez le serveur.

   ```sh copy
   npm start
   ```

6. Allez sur [un explorateur de blocs](https://eth-sepolia.blockscout.com/address/0xC87506C66c7896366b9E988FE0aA5B6dDE77CFfA?tab=write_contract), et en utilisant une adresse différente de celle qui possède la clé privée, modifiez la salutation. Constatez que la salutation est automatiquement rétablie.

### Comment cela fonctionne-t-il ? {#how-it-works}

La façon la plus simple de comprendre comment écrire un composant de serveur est de parcourir l'exemple ligne par ligne.

#### `src/app.ts` {#src-app-ts}

La grande majorité du programme est contenue dans [`src/app.ts`](https://github.com/qbzzt/20240715-server-component/blob/main/src/app.ts).

##### Création des objets préalables

```typescript
import {
  createPublicClient,
  createWalletClient,
  getContract,
  http,
  Address,
} from "viem"
```

Ce sont les entités [Viem](https://viem.sh/) dont nous avons besoin, les fonctions et [le type `Address`](https://viem.sh/docs/glossary/types#address). Ce serveur est écrit en [TypeScript](https://www.typescriptlang.org/), qui est une extension de JavaScript le rendant [fortement typé](https://en.wikipedia.org/wiki/Strong_and_weak_typing).

```typescript
import { privateKeyToAccount } from "viem/accounts"
```

[Cette fonction](https://viem.sh/docs/accounts/privateKey) nous permet de générer les informations du portefeuille, y compris l'adresse, correspondant à une clé privée.

```typescript
import { sepolia } from "viem/chains"
```

Pour utiliser une chaîne de blocs dans Viem, vous devez importer sa définition. Dans ce cas, nous voulons nous connecter à la chaîne de blocs de test [Sepolia](/developers/docs/networks/#sepolia).

```typescript
// Voici comment nous ajoutons les définitions de .env à process.env.
import * as dotenv from "dotenv"
dotenv.config()
```

C'est ainsi que nous lisons `.env` dans l'environnement. Nous en avons besoin pour la clé privée (voir plus loin).

```typescript
const greeterAddress : Address = "0xC87506C66c7896366b9E988FE0aA5B6dDE77CFfA"
const greeterABI = [
    {
        "inputs": [
            {
                "internalType": "string",
                "name": "_greeting",
                "type": "string"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
         .
         .
         .
    {
        "inputs": [
            {
                "internalType": "string",
                "name": "_greeting",
                "type": "string"
            }
        ],
        "name": "setGreeting",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    }
] as const
```

Pour utiliser un contrat, nous avons besoin de son adresse et de son [ABI](/glossary/#abi). Nous fournissons les deux ici.

En JavaScript (et donc en TypeScript), vous ne pouvez pas attribuer une nouvelle valeur à une constante, mais vous _pouvez_ modifier l'objet qui y est stocké. En utilisant le suffixe `as const`, nous indiquons à TypeScript que la liste elle-même est constante et ne peut pas être modifiée.

```typescript
const publicClient = createPublicClient({
  chain: sepolia,
  transport: http(),
})
```

Créez un [client public](https://viem.sh/docs/clients/public) Viem. Les clients publics n'ont pas de clé privée attachée et ne peuvent donc pas envoyer de transactions. Ils peuvent appeler des [fonctions `view`](https://www.tutorialspoint.com/solidity/solidity_view_functions.htm), lire les soldes de compte, etc.

```typescript
const account = privateKeyToAccount(process.env.PRIVATE_KEY as `0x${string}`)
```

Les variables d'environnement sont disponibles dans [`process.env`](https://www.totaltypescript.com/how-to-strongly-type-process-env). Cependant, TypeScript est fortement typé. Une variable d'environnement peut être n'importe quelle chaîne de caractères, ou vide, donc le type d'une variable d'environnement est `string | undefined`. Cependant, une clé est définie dans Viem comme `0x${string}` (`0x` suivi d'une chaîne de caractères). Ici, nous indiquons à TypeScript que la variable d'environnement `PRIVATE_KEY` sera de ce type. Si ce n'est pas le cas, nous obtiendrons une erreur d'exécution.

La fonction [`privateKeyToAccount`](https://viem.sh/docs/accounts/privateKey) utilise ensuite cette clé privée pour créer un objet de compte complet.

```typescript
const walletClient = createWalletClient({
  account,
  chain: sepolia,
  transport: http(),
})
```

Ensuite, nous utilisons l'objet de compte pour créer un [client de portefeuille](https://viem.sh/docs/clients/wallet). Ce client possède une clé privée et une adresse, il peut donc être utilisé pour envoyer des transactions.

```typescript
const greeter = getContract({
  address: greeterAddress,
  abi: greeterABI,
  client: { public: publicClient, wallet: walletClient },
})
```

Maintenant que nous avons tous les prérequis, nous pouvons enfin créer une [instance de contrat](https://viem.sh/docs/contract/getContract). Nous utiliserons cette instance de contrat pour communiquer avec le contrat onchain.

##### Lecture depuis la chaîne de blocs

```typescript
console.log(`Current greeting:`, await greeter.read.greet())
```

Les fonctions du contrat qui sont en lecture seule ([`view`](https://www.tutorialspoint.com/solidity/solidity_view_functions.htm) et [`pure`](https://www.tutorialspoint.com/solidity/solidity_pure_functions.htm)) sont disponibles sous `read`. Dans ce cas, nous l'utilisons pour accéder à la fonction [`greet`](https://eth-sepolia.blockscout.com/address/0xC87506C66c7896366b9E988FE0aA5B6dDE77CFfA?tab=read_contract), qui renvoie la salutation.

JavaScript est monothread, donc lorsque nous lançons un processus long, nous devons [spécifier que nous le faisons de manière asynchrone](https://eloquentjavascript.net/11_async.html#h-XvLsfAhtsE). L'appel à la chaîne de blocs, même pour une opération en lecture seule, nécessite un aller-retour entre l'ordinateur et un nœud de la chaîne de blocs. C'est la raison pour laquelle nous spécifions ici que le code doit attendre (`await`) le résultat.

Si vous êtes intéressé par la façon dont cela fonctionne, vous pouvez [en lire plus ici](https://www.w3schools.com/js/js_promise.asp), mais en termes pratiques, tout ce que vous devez savoir est que vous attendez (`await`) les résultats si vous démarrez une opération qui prend beaucoup de temps, et que toute fonction qui fait cela doit être déclarée comme `async`.

##### Émission de transactions

```typescript
const setGreeting = async (greeting: string): Promise<any> => {
```

C'est la fonction que vous appelez pour émettre une transaction qui modifie la salutation. Comme il s'agit d'une opération longue, la fonction est déclarée comme `async`. En raison de l'implémentation interne, toute fonction `async` doit renvoyer un objet `Promise`. Dans ce cas, `Promise<any>` signifie que nous ne spécifions pas ce qui sera exactement renvoyé dans la `Promise`.

```typescript
const txHash = await greeter.write.setGreeting([greeting])
```

Le champ `write` de l'instance de contrat contient toutes les fonctions qui écrivent dans l'état de la chaîne de blocs (celles qui nécessitent l'envoi d'une transaction), telles que [`setGreeting`](https://eth-sepolia.blockscout.com/address/0xC87506C66c7896366b9E988FE0aA5B6dDE77CFfA?tab=write_contract). Les paramètres, s'il y en a, sont fournis sous forme de liste, et la fonction renvoie le hash de la transaction.

```typescript
    console.log(`Working on a fix, see https://eth-sepolia.blockscout.com/tx/${txHash}`)

    return txHash
}
```

Signalez le hash de la transaction (dans le cadre d'une URL vers l'explorateur de blocs pour la visualiser) et renvoyez-le.

##### Réponse aux événements

```typescript
greeter.watchEvent.SetGreeting({
```

[La fonction `watchEvent`](https://viem.sh/docs/actions/public/watchEvent) vous permet de spécifier qu'une fonction doit s'exécuter lorsqu'un événement est émis. Si vous ne vous intéressez qu'à un seul type d'événement (dans ce cas, `SetGreeting`), vous pouvez utiliser cette syntaxe pour vous limiter à ce type d'événement.

```typescript
    onLogs: logs => {
```

La fonction `onLogs` est appelée lorsqu'il y a des entrées de journal. Dans Ethereum, « journal » et « événement » sont généralement interchangeables.

```typescript
console.log(
  `Address ${logs[0].args.sender} changed the greeting to ${logs[0].args.greeting}`
)
```

Il pourrait y avoir plusieurs événements, mais pour des raisons de simplicité, nous ne nous intéressons qu'au premier. `logs[0].args` sont les arguments de l'événement, dans ce cas `sender` et `greeting`.

```typescript
        if (logs[0].args.sender != account.address)
            setGreeting(`${account.address} insists on it being Hello!`)
    }
})
```

Si l'expéditeur n'est _pas_ ce serveur, utilisez `setGreeting` pour modifier la salutation.

#### `package.json` {#package-json}

[Ce fichier](https://github.com/qbzzt/20240715-server-component/blob/main/package.json) contrôle la configuration de [Node.js](https://nodejs.org/en). Cet article n'explique que les définitions importantes.

```json
{
  "scripts": {
    "start": "tsc && node dist/app.js",
  },
```

Les scripts sont diverses actions de l'application. Dans ce cas, le seul que nous ayons est `start`, qui compile puis exécute le serveur. La commande `tsc` fait partie du paquet `typescript` et compile TypeScript en JavaScript. Si vous souhaitez l'exécuter manuellement, elle se trouve dans `node_modules/.bin`. La deuxième commande exécute le serveur.

```json
  "type": "module",
```

Il existe plusieurs types d'applications de nœud JavaScript. Le type `module` nous permet d'avoir `await` dans le code de niveau supérieur, ce qui est important lorsque vous effectuez des opérations lentes (et donc asynchrones).

```json
  "devDependencies": {
    "@types/node": "^20.14.2",
    "typescript": "^5.4.5"
  },
```

Ce sont des paquets qui ne sont requis que pour le développement. Ici, nous avons besoin de `typescript` et parce que nous l'utilisons avec Node.js, nous obtenons également les types pour les variables et objets de nœud, tels que `process`. [La notation `^<version>`](https://github.com/npm/node-semver?tab=readme-ov-file#caret-ranges-123-025-004) signifie cette version ou une version supérieure qui ne comporte pas de changements majeurs. Voir [ici](https://semver.org) pour plus d'informations sur la signification des numéros de version.

```json
  "dependencies": {
    "dotenv": "^16.4.5",
    "viem": "2.14.1"
  }
}
```

Ce sont des paquets qui sont requis à l'exécution, lors de l'exécution de `dist/app.js`.

## Conclusion {#conclusion}

Le serveur centralisé que nous avons créé ici fait son travail, qui est d'agir comme un agent pour un utilisateur. Toute autre personne qui souhaite que la dapp continue de fonctionner et qui est prête à dépenser le gaz peut exécuter une nouvelle instance du serveur avec sa propre adresse.

Cependant, cela ne fonctionne que lorsque les actions du serveur centralisé peuvent être facilement vérifiées. Si le serveur centralisé possède des informations d'état secrètes ou exécute des calculs difficiles, il s'agit d'une entité centralisée en laquelle vous devez avoir confiance pour utiliser l'application, ce qui est exactement ce que les chaînes de blocs essaient d'éviter. Dans un prochain article, je prévois de montrer comment utiliser des [preuves à divulgation nulle de connaissance](/zero-knowledge-proofs) pour contourner ce problème.

[Voir ici pour plus de mon travail](https://cryptodocguy.pro/).
