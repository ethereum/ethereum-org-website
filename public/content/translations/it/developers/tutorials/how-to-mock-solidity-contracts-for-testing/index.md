---
title: Come creare mock di smart contract in Solidity per i test
description: "Perché dovresti prendere in giro i tuoi contratti durante i test"
author: Markus Waas
lang: it
tags: ["Solidity", "smart contract", "test", "mocking"]
skill: intermediate
breadcrumb: Creare mock di contratti
published: 2020-05-02
source: soliditydeveloper.com
sourceUrl: https://soliditydeveloper.com/mocking-contracts
---

I [Mock object](https://wikipedia.org/wiki/Mock_object) (oggetti simulati) sono un design pattern comune nella programmazione orientata agli oggetti. Derivante dall'antica parola francese 'mocquer' con il significato di 'prendere in giro', si è evoluto in 'imitare qualcosa di reale', che è esattamente ciò che facciamo nella programmazione. Per favore, prendi in giro i tuoi smart contract solo se lo desideri, ma creane un mock ogni volta che puoi. Ti semplificherà la vita.

## Test unitari dei contratti con i mock {#unit-testing-contracts-with-mocks}

Creare il mock di un contratto significa essenzialmente creare una seconda versione di quel contratto che si comporta in modo molto simile all'originale, ma in un modo che può essere facilmente controllato dallo sviluppatore. Spesso ci si ritrova con contratti complessi in cui si desidera solo [eseguire test unitari su piccole parti del contratto](/developers/docs/smart-contracts/testing/). Il problema è: cosa succede se testare questa piccola parte richiede uno stato del contratto molto specifico in cui è difficile trovarsi?

Potresti scrivere ogni volta una complessa logica di configurazione dei test che porti il contratto nello stato richiesto, oppure scrivere un mock. Creare il mock di un contratto è facile con l'ereditarietà. Crea semplicemente un secondo contratto mock che eredita da quello originale. Ora puoi sovrascrivere le funzioni nel tuo mock. Vediamolo con un esempio.

Gli esempi seguenti usano [Foundry](https://www.getfoundry.sh/introduction/installation) e OpenZeppelin Contracts 5.x. Per seguire, crea un progetto e installa OpenZeppelin:

```sh
forge init private-erc20
cd private-erc20
forge install OpenZeppelin/openzeppelin-contracts
```

Foundry rileva automaticamente la rimappatura dell'importazione `@openzeppelin/contracts/` dalla libreria installata.

## Esempio: ERC-20 privato {#example-private-erc20}

Usiamo un contratto ERC-20 di esempio che ha un periodo privato iniziale. Il proprietario può gestire gli utenti privati e solo a questi sarà consentito ricevere token all'inizio. Una volta trascorso un certo periodo di tempo, a tutti sarà consentito usare i token. Se sei curioso, stiamo sovrascrivendo la funzione [`_update`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-_update-address-address-uint256-) di OpenZeppelin Contracts 5.x, attraverso la quale passa ogni operazione per coniare, bruciare e di trasferimento.

Salvalo come `src/PrivateERC20.sol`:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

contract PrivateERC20 is ERC20, Ownable {
    mapping (address => bool) public isPrivateUser;
    uint256 private publicAfterTime;

    constructor(uint256 privateERC20timeInSec) ERC20("PrivateERC20", "PRIV") Ownable(msg.sender) {
        publicAfterTime = block.timestamp + privateERC20timeInSec;
    }

    function addUser(address user) external onlyOwner {
        isPrivateUser[user] = true;
    }

    function isPublic() public view returns (bool) {
        return block.timestamp >= publicAfterTime;
    }

    function _update(address from, address to, uint256 value) internal virtual override {
        require(_validRecipient(to), "PrivateERC20: invalid recipient");

        super._update(from, to, value);
    }

    function _validRecipient(address to) private view returns (bool) {
        if (isPublic()) {
            return true;
        }

        return isPrivateUser[to];
    }
}
```

E ora creiamone un mock. Salvalo come `src/mocks/PrivateERC20Mock.sol`:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {PrivateERC20} from "../PrivateERC20.sol";

contract PrivateERC20Mock is PrivateERC20 {
    bool isPublicConfig;

    constructor() PrivateERC20(0) {}

    function setIsPublic(bool isPublic_) external {
        isPublicConfig = isPublic_;
    }

    function isPublic() public view returns (bool) {
        return isPublicConfig;
    }

    function mint(address to, uint256 amount) external {
        _mint(to, amount);
    }
}
```

Quando esegui `forge build`, riceverai i seguenti messaggi di errore:

- `Error (9456): Overriding function is missing "override" specifier.`
- `Error (4334): Trying to override non-virtual function. Did you forget to add "virtual"?`

A partire da Solidity 0.6, devi aggiungere la parola chiave `virtual` per le funzioni che possono essere sovrascritte e `override` per la funzione che sovrascrive. Quindi aggiungiamole a entrambe le funzioni `isPublic`:

```solidity
// In PrivateERC20.sol
function isPublic() public view virtual returns (bool) {

// In PrivateERC20Mock.sol
function isPublic() public view override returns (bool) {
```

Ora nei tuoi test unitari, puoi usare invece `PrivateERC20Mock`. Quando vuoi testare il comportamento durante il periodo di utilizzo privato, usa `setIsPublic(false)` e allo stesso modo `setIsPublic(true)` per testare il periodo di utilizzo pubblico. Il mock ha anche una funzione `mint`, in modo che i test possano creare saldi senza alcuna configurazione aggiuntiva. Salvalo come `test/PrivateERC20.t.sol` ed esegui `forge test`:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Test} from "forge-std/Test.sol";
import {PrivateERC20} from "../src/PrivateERC20.sol";
import {PrivateERC20Mock} from "../src/mocks/PrivateERC20Mock.sol";

contract PrivateERC20Test is Test {
    PrivateERC20Mock token;
    address alice = makeAddr("alice");

    function setUp() public {
        token = new PrivateERC20Mock();
    }

    function test_PrivatePhaseRejectsUnknownRecipient() public {
        token.setIsPublic(false);

        vm.expectRevert("PrivateERC20: invalid recipient");
        token.mint(alice, 1 ether);
    }

    function test_PrivatePhaseAcceptsPrivateUser() public {
        token.setIsPublic(false);
        token.addUser(alice);

        token.mint(alice, 1 ether);
        assertEq(token.balanceOf(alice), 1 ether);
    }

    function test_PublicPhaseAcceptsAnyRecipient() public {
        token.setIsPublic(true);

        token.mint(alice, 1 ether);
        assertEq(token.balanceOf(alice), 1 ether);
    }

    function test_BecomesPublicAfterTime() public {
        PrivateERC20 realToken = new PrivateERC20(1 days);
        assertFalse(realToken.isPublic());

        vm.warp(block.timestamp + 1 days);
        assertTrue(realToken.isPublic());
    }
}
```

Naturalmente nel nostro esempio, potremmo semplicemente cambiare il tempo di blocco, come fa l'ultimo test con il cheatcode [`vm.warp`](https://www.getfoundry.sh/reference/cheatcodes/warp) di Foundry (in Hardhat, usa gli [helper di rete `time`](https://hardhat.org/docs/plugins/hardhat-network-helpers#increase)). Ma l'idea del mocking dovrebbe essere chiara ora e puoi immaginare scenari in cui non è così facile come far semplicemente avanzare il tempo.

## Creare mock di molti contratti {#mocking-many-contracts}

Può diventare caotico se devi creare un altro contratto per ogni singolo mock. Se questo ti infastidisce, i cheatcode [`vm.mockCall`](https://www.getfoundry.sh/reference/cheatcodes/mock-call) e [`vm.mockCallRevert`](https://www.getfoundry.sh/reference/cheatcodes/mock-call-revert) di Foundry ti permettono di cambiare ciò che un contratto restituisce al volo, anche per un indirizzo che non ha alcun codice:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Test} from "forge-std/Test.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract MockCallTest is Test {
    function test_MockedBalance() public {
        address someToken = makeAddr("someToken");
        address alice = makeAddr("alice");

        vm.mockCall(
            someToken,
            abi.encodeCall(IERC20.balanceOf, (alice)),
            abi.encode(100 ether)
        );

        assertEq(IERC20(someToken).balanceOf(alice), 100 ether);
    }
}
```

Tuttavia, funziona solo per creare mock di chiamate a un altro contratto. `PrivateERC20` chiama `isPublic()` internamente, il che non passa mai attraverso una chiamata esterna, quindi non funzionerebbe per il nostro esempio.

## Il mocking può essere ancora più potente {#mocking-can-be-even-more-powerful}

Le potenzialità del mocking non finiscono qui.

- Aggiungere funzioni: non solo è utile sovrascrivere una funzione specifica, ma anche semplicemente aggiungere funzioni aggiuntive. Un buon esempio per i token è avere semplicemente una funzione `mint` aggiuntiva per consentire a qualsiasi utente di ottenere nuovi token gratuitamente, come quella in `PrivateERC20Mock` qui sopra.
- Utilizzo nelle testnet: quando distribuisci e testi i tuoi contratti sulle testnet insieme alla tua dapp, prendi in considerazione l'uso di una versione mock. Evita di sovrascrivere le funzioni a meno che tu non debba farlo davvero. Dopotutto, vuoi testare la logica reale. Ma aggiungere, ad esempio, una funzione di ripristino può essere utile per riportare semplicemente lo stato del contratto all'inizio, senza richiedere una nuova distribuzione. Ovviamente non vorresti avere una cosa del genere in un contratto sulla Mainnet.
