---
title: Jinsi ya kuiga mikataba mahiri ya Solidity kwa ajili ya majaribio
description: Kwa nini unapaswa kuifanyia mzaha mikataba yako wakati wa majaribio
author: Markus Waas
lang: sw
tags: ["Solidity", "mikataba mahiri", "majaribio", "kuiga"]
skill: intermediate
breadcrumb: Kuiga mikataba
published: 2020-05-02
source: soliditydeveloper.com
sourceUrl: https://soliditydeveloper.com/mocking-contracts
---

[Vitu vya kuiga (Mock objects)](https://wikipedia.org/wiki/Mock_object) ni muundo wa kawaida wa usanifu katika upangaji unaozingatia vitu (object-oriented programming). Ikitokana na neno la Kifaransa cha kale 'mocquer' lenye maana ya 'kufanyia mzaha', ilibadilika na kuwa 'kuiga kitu halisi' ambacho ndicho hasa tunachofanya katika upangaji. Tafadhali fanyia mzaha mikataba yako mahiri tu ikiwa unataka, lakini iige (mock) kila unapoweza. Inafanya maisha yako kuwa rahisi.

## Kufanya majaribio ya vipengele vya mikataba kwa kutumia vitu vya kuiga {#unit-testing-contracts-with-mocks}

Kuiga mkataba kimsingi inamaanisha kuunda toleo la pili la mkataba huo ambalo linafanya kazi sawa na lile la asili, lakini kwa njia ambayo inaweza kudhibitiwa kwa urahisi na msanidi. Mara nyingi unajikuta na mikataba tata ambapo unataka tu [kufanya majaribio ya vipengele vidogo vya mkataba](/developers/docs/smart-contracts/testing/). Tatizo ni nini ikiwa kufanya majaribio ya sehemu hii ndogo kunahitaji hali maalum sana ya mkataba ambayo ni ngumu kuifikia?

Unaweza kuandika mantiki tata ya usanidi wa majaribio kila wakati ambayo inaleta mkataba katika hali inayohitajika au unaandika kitu cha kuiga. Kuiga mkataba ni rahisi kwa kutumia urithi. Unda tu mkataba wa pili wa kuiga ambao unarithi kutoka kwa ule wa asili. Sasa unaweza kubatilisha vipengele vya utendaji kwenye kitu chako cha kuiga. Hebu tuone hili kwa mfano.

Mifano hapa chini inatumia [Foundry](https://www.getfoundry.sh/introduction/installation) na OpenZeppelin Contracts 5.x. Ili kufuatilia, unda mradi na usakinishe OpenZeppelin:

```sh
forge init private-erc20
cd private-erc20
forge install OpenZeppelin/openzeppelin-contracts
```

Foundry inachukua uwekaji upya wa uingizaji wa `@openzeppelin/contracts/` kutoka kwenye maktaba iliyosakinishwa kiotomatiki.

## Mfano: ERC-20 ya Faragha {#example-private-erc20}

Tunatumia mfano wa mkataba wa ERC-20 ambao una muda wa awali wa faragha. Mmiliki anaweza kusimamia watumiaji wa faragha na hao tu ndio watakaoruhusiwa kupokea tokeni mwanzoni. Baada ya muda fulani kupita, kila mtu ataruhusiwa kutumia tokeni hizo. Ikiwa una hamu ya kujua, tunabatilisha kipengele cha utendaji cha [`_update`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-_update-address-address-uint256-) cha OpenZeppelin Contracts 5.x, ambacho kila kufua, teketeza na hamisho hupitia.

Hifadhi hii kama `src/PrivateERC20.sol`:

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

Na sasa hebu tuige. Hifadhi hii kama `src/mocks/PrivateERC20Mock.sol`:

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

Unapoendesha `forge build`, utapata jumbe zifuatazo za hitilafu:

- `Error (9456): Overriding function is missing "override" specifier.`
- `Error (4334): Trying to override non-virtual function. Did you forget to add "virtual"?`

Tangu Solidity 0.6, inabidi uongeze neno kuu la `virtual` kwa vipengele vya utendaji vinavyoweza kubatilishwa na `override` kwa kipengele cha utendaji kinachobatilisha. Kwa hivyo hebu tuongeze hizo kwenye vipengele vyote viwili vya utendaji vya `isPublic`:

```solidity
// Katika PrivateERC20.sol
function isPublic() public view virtual returns (bool) {

// Katika PrivateERC20Mock.sol
function isPublic() public view override returns (bool) {
```

Sasa katika majaribio yako ya vipengele, unaweza kutumia `PrivateERC20Mock` badala yake. Unapotaka kufanya majaribio ya tabia wakati wa matumizi ya faragha, tumia `setIsPublic(false)` na vivyo hivyo `setIsPublic(true)` kwa kufanya majaribio ya wakati wa matumizi ya umma. Kitu cha kuiga pia kina kipengele cha utendaji cha `mint`, kwa hivyo majaribio yanaweza kuunda salio bila usanidi wowote wa ziada. Hifadhi hii kama `test/PrivateERC20.t.sol` na uendeshe `forge test`:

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

Bila shaka katika mfano wetu, tungeweza tu kubadilisha muda wa kitalu badala yake, kama jaribio la mwisho linavyofanya na cheatcode ya [`vm.warp`](https://www.getfoundry.sh/reference/cheatcodes/warp) ya Foundry (katika Hardhat, tumia [wasaidizi wa mtandao wa `time`](https://hardhat.org/docs/plugins/hardhat-network-helpers#increase)). Lakini wazo la kuiga linapaswa kuwa wazi sasa na unaweza kufikiria matukio ambapo si rahisi kama kusogeza muda mbele tu.

## Kuiga mikataba mingi {#mocking-many-contracts}

Inaweza kuwa vurugu ikiwa itabidi uunde mkataba mwingine kwa kila kitu kimoja cha kuiga. Ikiwa hili linakusumbua, cheatcodes za [`vm.mockCall`](https://www.getfoundry.sh/reference/cheatcodes/mock-call) na [`vm.mockCallRevert`](https://www.getfoundry.sh/reference/cheatcodes/mock-call-revert) za Foundry zinakuruhusu kubadilisha kile ambacho mkataba unarejesha papo hapo, hata kwa anwani ambayo haina msimbo kabisa:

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

Hata hivyo, inafanya kazi tu kwa kuiga miito kwa mkataba mwingine. `PrivateERC20` inaita `isPublic()` kwa ndani, ambayo haipitii kamwe kwenye mwito wa nje, kwa hivyo isingefanya kazi kwa mfano wetu.

## Kuiga kunaweza kuwa na nguvu zaidi {#mocking-can-be-even-more-powerful}

Nguvu za kuiga haziishii hapo.

- Kuongeza vipengele vya utendaji: Sio tu kubatilisha kipengele maalum cha utendaji ni muhimu, lakini pia kuongeza tu vipengele vya ziada vya utendaji. Mfano mzuri kwa tokeni ni kuwa tu na kipengele cha utendaji cha ziada cha `mint` ili kuruhusu mtumiaji yeyote kupata tokeni mpya bila malipo, kama kile kilicho katika `PrivateERC20Mock` hapo juu.
- Matumizi katika mitandao ya majaribio: Unaposambaza na kufanya majaribio ya mikataba yako kwenye mitandao ya majaribio pamoja na dapp yako, fikiria kutumia toleo la kuigwa. Epuka kubatilisha vipengele vya utendaji isipokuwa kama inabidi kweli. Unataka kufanya majaribio ya mantiki halisi baada ya yote. Lakini kuongeza kwa mfano kipengele cha utendaji cha kuweka upya kunaweza kuwa muhimu ambacho kinaweka upya hali ya mkataba hadi mwanzo, hakuna usambazaji mpya unaohitajika. Ni wazi usingependa kuwa na hilo katika mkataba wa Mtandao Mkuu.
