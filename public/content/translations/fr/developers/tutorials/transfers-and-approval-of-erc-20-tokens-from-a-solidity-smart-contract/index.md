---
title: "Transferts et approbation de jetons ERC-20 à partir d'un contrat intelligent Solidity"
description: "Créer un contrat intelligent de DEX qui gère les transferts et les approbations de jetons ERC-20 en utilisant Solidity."
author: "jdourlens"
tags: ["contrats intelligents", "jetons", "Solidity", "erc-20"]
skill: intermediate
breadcrumb: Transferts ERC-20
lang: fr
published: 2020-04-07
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

Dans le tutoriel précédent, nous avons étudié [l'anatomie d'un jeton ERC-20 en Solidity](/developers/tutorials/erc20-annotated-code/) sur la chaîne de blocs Ethereum. Dans cet article, nous verrons comment nous pouvons utiliser un contrat intelligent pour interagir avec un jeton en utilisant le langage Solidity.

Pour ce contrat intelligent, nous allons créer un véritable échange décentralisé (DEX) factice où un utilisateur peut échanger des ethers contre notre [jeton ERC-20](/developers/docs/standards/tokens/erc-20/) nouvellement déployé.

Pour ce tutoriel, nous utiliserons une implémentation minimale d'ERC-20 comme base. Notre DEX instanciera une instance du contrat dans son constructeur et effectuera les opérations suivantes :

- échanger des jetons contre des ethers
- échanger des ethers contre des jetons

Nous allons commencer le code de notre échange décentralisé en ajoutant notre base de code ERC20 simple :

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface IERC20 {

    function totalSupply() external view returns (uint256);
    function balanceOf(address account) external view returns (uint256);
    function allowance(address owner, address spender) external view returns (uint256);

    function transfer(address recipient, uint256 amount) external returns (bool);
    function approve(address spender, uint256 amount) external returns (bool);
    function transferFrom(address sender, address recipient, uint256 amount) external returns (bool);


    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);
}


contract ERC20Basic is IERC20 {

    string public constant name = "ERC20Basic";
    string public constant symbol = "ERC";
    uint8 public constant decimals = 18;


    mapping(address => uint256) balances;

    mapping(address => mapping (address => uint256)) allowed;

    uint256 totalSupply_ = 10 ether;


    constructor() {
        balances[msg.sender] = totalSupply_;
    }

    function totalSupply() public override view returns (uint256) {
        return totalSupply_;
    }

    function balanceOf(address tokenOwner) public override view returns (uint256) {
        return balances[tokenOwner];
    }

    function transfer(address receiver, uint256 numTokens) public override returns (bool) {
        require(numTokens <= balances[msg.sender]);
        balances[msg.sender] = balances[msg.sender]-numTokens;
        balances[receiver] = balances[receiver]+numTokens;
        emit Transfer(msg.sender, receiver, numTokens);
        return true;
    }

    function approve(address delegate, uint256 numTokens) public override returns (bool) {
        allowed[msg.sender][delegate] = numTokens;
        emit Approval(msg.sender, delegate, numTokens);
        return true;
    }

    function allowance(address owner, address delegate) public override view returns (uint) {
        return allowed[owner][delegate];
    }

    function transferFrom(address owner, address buyer, uint256 numTokens) public override returns (bool) {
        require(numTokens <= balances[owner]);
        require(numTokens <= allowed[owner][msg.sender]);

        balances[owner] = balances[owner]-numTokens;
        allowed[owner][msg.sender] = allowed[owner][msg.sender]-numTokens;
        balances[buyer] = balances[buyer]+numTokens;
        emit Transfer(owner, buyer, numTokens);
        return true;
    }
}


```

Notre nouveau contrat intelligent de DEX déploiera l'ERC-20 et obtiendra toute l'offre :

```solidity
contract DEX {

    IERC20 public token;

    event Bought(uint256 amount);
    event Sold(uint256 amount);

    constructor() {
        token = new ERC20Basic();
    }

    function buy() payable public {
        // TODO
    }

    function sell(uint256 amount) public {
        // TODO
    }

}
```

Nous avons donc maintenant notre DEX et il dispose de toute la réserve de jetons disponible. Le contrat a deux fonctions :

- `buy` : L'utilisateur peut envoyer des ethers et obtenir des jetons en échange
- `sell` : L'utilisateur peut décider d'envoyer des jetons pour récupérer des ethers

## La fonction d'achat (buy) {#the-buy-function}

Codons la fonction d'achat. Nous devrons d'abord vérifier la quantité d'ethers que le message contient et vérifier que le contrat possède suffisamment de jetons et que le message contient des ethers. Si le contrat possède suffisamment de jetons, il enverra le nombre de jetons à l'utilisateur et émettra l'événement `Bought`.

Notez que si nous appelons la fonction require en cas d'erreur, les ethers envoyés seront directement annulés et restitués à l'utilisateur.

Pour faire simple, nous échangeons 1 unité de base de jeton contre 1 Wei. Comme le jeton a 18 décimales, tout comme l'ether, l'envoi d'1 ether permet d'acheter exactement 1 jeton.

```solidity
function buy() payable public {
    uint256 amountTobuy = msg.value;
    uint256 dexBalance = token.balanceOf(address(this));
    require(amountTobuy > 0, "You need to send some ether");
    require(amountTobuy <= dexBalance, "Not enough tokens in the reserve");
    require(token.transfer(msg.sender, amountTobuy), "Token transfer failed");
    emit Bought(amountTobuy);
}
```

Dans le cas où l'achat réussit, nous devrions voir deux événements dans la transaction : le `Transfer` du jeton et l'événement `Bought`.

![Deux événements dans la transaction : Transfer et Bought](./transfer-and-bought-events.png)

## La fonction de vente (sell) {#the-sell-function}

La fonction responsable de la vente exigera d'abord que l'utilisateur ait approuvé le montant en appelant la fonction approve au préalable. L'approbation du transfert nécessite que le jeton ERC20Basic instancié par le DEX soit appelé par l'utilisateur. Cela peut être réalisé en appelant d'abord la fonction `token()` du contrat DEX pour récupérer l'adresse où le DEX a déployé le contrat ERC20Basic appelé `token`. Ensuite, nous appelons sa fonction `approve`. Nous sommes alors en mesure d'appeler la fonction `sell` du DEX et d'échanger nos jetons contre des ethers.

Dans Remix, copiez l'adresse renvoyée par `token()`, sélectionnez `ERC20Basic` dans la liste des contrats du panneau Deploy & Run, collez l'adresse dans **At Address** et appelez `approve` à partir de là. En ligne de commande, vous pouvez faire de même avec [Foundry](https://getfoundry.sh/introduction/installation) : enregistrez le code complet à la fin de ce tutoriel sous `src/DEX.sol` dans un nouveau projet (`forge init dex`), puis démarrez une chaîne de développement locale dans un terminal séparé :

```sh
anvil
```

Anvil affiche une liste de comptes de test approvisionnés et leurs clés privées. Utilisez deux d'entre eux pour déployer le DEX, acheter des jetons et approuver le DEX pour les dépenser :

```sh
export RPC_URL=http://127.0.0.1:8545
export ACCOUNT1_KEY=<private key (0) printed by anvil>
export ACCOUNT2_KEY=<private key (1) printed by anvil>

# déployer le DEX
forge create src/DEX.sol:DEX --rpc-url $RPC_URL --private-key $ACCOUNT1_KEY --broadcast

# copier l'adresse "Deployed to" de la sortie ci-dessus
export DEX=<DEX contract address>

# appeler la fonction buy pour échanger de l'ether contre des jetons
# 1ether est 10^18 Wei, donc cela achète 1 jeton complet
cast send $DEX "buy()" --value 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# obtenir l'adresse de déploiement pour le jeton ERC20
# qui a été déployé lors de la création du contrat DEX
export TOKEN=$(cast call $DEX "token()(address)" --rpc-url $RPC_URL)

# appeler la fonction approve du jeton
# approuver l'adresse du DEX en tant que spender
# et combien de vos jetons il est autorisé à dépenser
cast send $TOKEN "approve(address,uint256)" $DEX 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY
```

Ensuite, lorsque la fonction de vente est appelée, nous vérifierons si le transfert de l'adresse de l'appelant vers l'adresse du contrat a réussi, puis nous renverrons les ethers à l'adresse de l'appelant. L'ether est envoyé en dernier, après toutes les vérifications et les changements d'état, en suivant le [modèle checks-effects-interactions](https://docs.soliditylang.org/en/latest/security-considerations.html#use-the-checks-effects-interactions-pattern). Nous l'envoyons avec un `call` de bas niveau et vérifions qu'il a réussi, car `transfer` est obsolète dans les versions récentes de Solidity.

```solidity
function sell(uint256 amount) public {
    require(amount > 0, "You need to sell at least some tokens");
    uint256 allowance = token.allowance(msg.sender, address(this));
    require(allowance >= amount, "Check the token allowance");
    require(token.transferFrom(msg.sender, address(this), amount), "Token transfer failed");
    emit Sold(amount);
    (bool sent, ) = payable(msg.sender).call{value: amount}("");
    require(sent, "Failed to send ether");
}
```

Avec Foundry, l'échange en retour ressemble à ceci :

```sh
cast send $DEX "sell(uint256)" 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# vérifier les soldes du deuxième compte
export ACCOUNT2=$(cast wallet address --private-key $ACCOUNT2_KEY)
cast call $TOKEN "balanceOf(address)(uint256)" $ACCOUNT2 --rpc-url $RPC_URL
cast balance $ACCOUNT2 --ether --rpc-url $RPC_URL
```

Si tout fonctionne, vous devriez voir 2 événements (un `Transfer` et `Sold`) dans la transaction et votre solde de jetons et votre solde d'ethers mis à jour.

![Deux événements dans la transaction : Transfer et Sold](./transfer-and-sold-events.png)

<Divider />

Dans ce tutoriel, nous avons vu comment vérifier le solde et l'allocation d'un jeton ERC-20 et aussi comment appeler `Transfer` et `TransferFrom` d'un contrat intelligent ERC20 en utilisant l'interface.

Notez que le DEX vérifie le `bool` renvoyé par `transfer` et `transferFrom`. Certains jetons en pratique ne suivent pas exactement la norme et ne renvoient rien ; lorsque votre contrat doit fonctionner avec des jetons ERC-20 arbitraires, utilisez un wrapper tel que [SafeERC20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) d'OpenZeppelin.

Une fois que vous avez effectué une transaction, vous pouvez utiliser une bibliothèque JavaScript comme Viem pour [attendre que la transaction soit incluse dans un bloc](https://viem.sh/docs/actions/public/waitForTransactionReceipt) et pour [décoder les événements](https://viem.sh/docs/contract/parseEventLogs) générés par les transferts de jetons ou tout autre événement, tant que vous avez l'ABI. Voir aussi [journaliser les données des contrats intelligents avec des événements](/developers/tutorials/logging-events-smart-contracts/).

Voici le code complet du tutoriel :

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface IERC20 {

    function totalSupply() external view returns (uint256);
    function balanceOf(address account) external view returns (uint256);
    function allowance(address owner, address spender) external view returns (uint256);

    function transfer(address recipient, uint256 amount) external returns (bool);
    function approve(address spender, uint256 amount) external returns (bool);
    function transferFrom(address sender, address recipient, uint256 amount) external returns (bool);


    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);
}


contract ERC20Basic is IERC20 {

    string public constant name = "ERC20Basic";
    string public constant symbol = "ERC";
    uint8 public constant decimals = 18;


    mapping(address => uint256) balances;

    mapping(address => mapping (address => uint256)) allowed;

    uint256 totalSupply_ = 10 ether;


    constructor() {
        balances[msg.sender] = totalSupply_;
    }

    function totalSupply() public override view returns (uint256) {
        return totalSupply_;
    }

    function balanceOf(address tokenOwner) public override view returns (uint256) {
        return balances[tokenOwner];
    }

    function transfer(address receiver, uint256 numTokens) public override returns (bool) {
        require(numTokens <= balances[msg.sender]);
        balances[msg.sender] = balances[msg.sender]-numTokens;
        balances[receiver] = balances[receiver]+numTokens;
        emit Transfer(msg.sender, receiver, numTokens);
        return true;
    }

    function approve(address delegate, uint256 numTokens) public override returns (bool) {
        allowed[msg.sender][delegate] = numTokens;
        emit Approval(msg.sender, delegate, numTokens);
        return true;
    }

    function allowance(address owner, address delegate) public override view returns (uint) {
        return allowed[owner][delegate];
    }

    function transferFrom(address owner, address buyer, uint256 numTokens) public override returns (bool) {
        require(numTokens <= balances[owner]);
        require(numTokens <= allowed[owner][msg.sender]);

        balances[owner] = balances[owner]-numTokens;
        allowed[owner][msg.sender] = allowed[owner][msg.sender]-numTokens;
        balances[buyer] = balances[buyer]+numTokens;
        emit Transfer(owner, buyer, numTokens);
        return true;
    }
}


contract DEX {

    event Bought(uint256 amount);
    event Sold(uint256 amount);


    IERC20 public token;

    constructor() {
        token = new ERC20Basic();
    }

    function buy() payable public {
        uint256 amountTobuy = msg.value;
        uint256 dexBalance = token.balanceOf(address(this));
        require(amountTobuy > 0, "You need to send some ether");
        require(amountTobuy <= dexBalance, "Not enough tokens in the reserve");
        require(token.transfer(msg.sender, amountTobuy), "Token transfer failed");
        emit Bought(amountTobuy);
    }

    function sell(uint256 amount) public {
        require(amount > 0, "You need to sell at least some tokens");
        uint256 allowance = token.allowance(msg.sender, address(this));
        require(allowance >= amount, "Check the token allowance");
        require(token.transferFrom(msg.sender, address(this), amount), "Token transfer failed");
        emit Sold(amount);
        (bool sent, ) = payable(msg.sender).call{value: amount}("");
        require(sent, "Failed to send ether");
    }

}
```
