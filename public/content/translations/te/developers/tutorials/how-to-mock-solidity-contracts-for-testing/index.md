---
title: "టెస్టింగ్ కోసం Solidity స్మార్ట్ కాంట్రాక్ట్‌లను మాక్ చేయడం ఎలా"
description: "టెస్టింగ్ చేసేటప్పుడు మీరు మీ కాంట్రాక్ట్‌లను ఎందుకు మాక్ చేయాలి"
author: "మార్కస్ వాస్"
lang: te
tags: ["Solidity", "స్మార్ట్ కాంట్రాక్ట్‌లు", "టెస్టింగ్", "మాకింగ్"]
skill: intermediate
breadcrumb: "కాంట్రాక్ట్‌లను మాక్ చేయడం"
published: 2020-05-02
source: soliditydeveloper.com
sourceUrl: https://soliditydeveloper.com/mocking-contracts
---

ఆబ్జెక్ట్-ఓరియెంటెడ్ ప్రోగ్రామింగ్‌లో [మాక్ ఆబ్జెక్ట్‌లు (Mock objects)](https://wikipedia.org/wiki/Mock_object) అనేవి ఒక సాధారణ డిజైన్ ప్యాటర్న్. 'ఎగతాళి చేయడం' అనే అర్థం ఉన్న పాత ఫ్రెంచ్ పదం 'mocquer' నుండి వచ్చి, ఇది 'నిజమైన దేనినైనా అనుకరించడం'గా పరిణామం చెందింది, ప్రోగ్రామింగ్‌లో మనం వాస్తవానికి చేసేది ఇదే. మీకు కావాలంటే మాత్రమే మీ స్మార్ట్ కాంట్రాక్ట్‌లను ఎగతాళి చేయండి, కానీ వీలైనప్పుడల్లా వాటిని మాక్ చేయండి. ఇది మీ పనిని సులభతరం చేస్తుంది.

## మాక్స్‌తో కాంట్రాక్ట్‌లను యూనిట్-టెస్టింగ్ చేయడం {#unit-testing-contracts-with-mocks}

కాంట్రాక్ట్‌ను మాక్ చేయడం అంటే ప్రాథమికంగా ఆ కాంట్రాక్ట్ యొక్క రెండవ వెర్షన్‌ను సృష్టించడం, ఇది అసలు దానిలాగే ప్రవర్తిస్తుంది, కానీ డెవలపర్ సులభంగా నియంత్రించగలిగే విధంగా ఉంటుంది. మీరు తరచుగా సంక్లిష్టమైన కాంట్రాక్ట్‌లను కలిగి ఉంటారు, ఇక్కడ మీరు [కాంట్రాక్ట్ యొక్క చిన్న భాగాలను మాత్రమే యూనిట్-టెస్ట్](/developers/docs/smart-contracts/testing/) చేయాలనుకుంటారు. సమస్య ఏమిటంటే, ఈ చిన్న భాగాన్ని పరీక్షించడానికి చాలా నిర్దిష్టమైన కాంట్రాక్ట్ స్థితి అవసరమైతే, దాన్ని చేరుకోవడం కష్టంగా ఉంటే ఏమి చేయాలి?

కాంట్రాక్ట్‌ను అవసరమైన స్థితికి తీసుకువచ్చే సంక్లిష్టమైన టెస్ట్ సెటప్ లాజిక్‌ను మీరు ప్రతిసారీ వ్రాయవచ్చు లేదా మీరు ఒక మాక్‌ను వ్రాయవచ్చు. ఇన్‌హెరిటెన్స్‌తో కాంట్రాక్ట్‌ను మాక్ చేయడం సులభం. అసలు దాని నుండి ఇన్‌హెరిట్ అయ్యే రెండవ మాక్ కాంట్రాక్ట్‌ను సృష్టించండి. ఇప్పుడు మీరు మీ మాక్‌కి ఫంక్షన్‌లను ఓవర్‌రైడ్ చేయవచ్చు. దీన్ని ఒక ఉదాహరణతో చూద్దాం.

దిగువ ఉదాహరణలు [Foundry](https://www.getfoundry.sh/introduction/installation) మరియు OpenZeppelin Contracts 5.xని ఉపయోగిస్తాయి. దీన్ని అనుసరించడానికి, ఒక ప్రాజెక్ట్‌ను సృష్టించి, OpenZeppelinని ఇన్‌స్టాల్ చేయండి:

```sh
forge init private-erc20
cd private-erc20
forge install OpenZeppelin/openzeppelin-contracts
```

Foundry ఇన్‌స్టాల్ చేయబడిన లైబ్రరీ నుండి `@openzeppelin/contracts/` ఇంపోర్ట్ రీమ్యాపింగ్‌ను స్వయంచాలకంగా తీసుకుంటుంది.

## ఉదాహరణ: ప్రైవేట్ ERC-20 {#example-private-erc20}

మేము ప్రారంభ ప్రైవేట్ సమయాన్ని కలిగి ఉన్న ఉదాహరణ ERC-20 కాంట్రాక్ట్‌ను ఉపయోగిస్తాము. యజమాని ప్రైవేట్ వినియోగదారులను నిర్వహించగలరు మరియు ప్రారంభంలో వారు మాత్రమే టోకెన్‌లను స్వీకరించడానికి అనుమతించబడతారు. కొంత సమయం గడిచిన తర్వాత, ప్రతి ఒక్కరూ టోకెన్‌లను ఉపయోగించడానికి అనుమతించబడతారు. మీకు ఆసక్తి ఉంటే, మేము OpenZeppelin Contracts 5.x యొక్క [`_update`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-_update-address-address-uint256-) ఫంక్షన్‌ను ఓవర్‌రైడ్ చేస్తున్నాము, దీని ద్వారా ప్రతి ముద్రించు, దహనం చేయు మరియు బదిలీ జరుగుతాయి.

దీన్ని `src/PrivateERC20.sol`గా సేవ్ చేయండి:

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

ఇప్పుడు దాన్ని మాక్ చేద్దాం. దీన్ని `src/mocks/PrivateERC20Mock.sol`గా సేవ్ చేయండి:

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

మీరు `forge build`ని రన్ చేసినప్పుడు, మీరు కింది ఎర్రర్ సందేశాలను పొందుతారు:

- `Error (9456): Overriding function is missing "override" specifier.`
- `Error (4334): Trying to override non-virtual function. Did you forget to add "virtual"?`

Solidity 0.6 నుండి, ఓవర్‌రైడ్ చేయగల ఫంక్షన్‌ల కోసం మీరు `virtual` కీవర్డ్‌ను మరియు ఓవర్‌రైడింగ్ ఫంక్షన్ కోసం `override`ని జోడించాలి. కాబట్టి వాటిని రెండు `isPublic` ఫంక్షన్‌లకు జోడిద్దాం:

```solidity
// PrivateERC20.sol లో
function isPublic() public view virtual returns (bool) {

// PrivateERC20Mock.sol లో
function isPublic() public view override returns (bool) {
```

ఇప్పుడు మీ యూనిట్ టెస్ట్‌లలో, మీరు దానికి బదులుగా `PrivateERC20Mock`ని ఉపయోగించవచ్చు. మీరు ప్రైవేట్ వినియోగ సమయంలో ప్రవర్తనను పరీక్షించాలనుకున్నప్పుడు, `setIsPublic(false)`ని ఉపయోగించండి మరియు పబ్లిక్ వినియోగ సమయాన్ని పరీక్షించడానికి `setIsPublic(true)`ని ఉపయోగించండి. మాక్ `mint` ఫంక్షన్‌ను కూడా కలిగి ఉంది, కాబట్టి టెస్ట్‌లు ఎలాంటి అదనపు సెటప్ లేకుండా బ్యాలెన్స్‌లను సృష్టించగలవు. దీన్ని `test/PrivateERC20.t.sol`గా సేవ్ చేసి, `forge test`ని రన్ చేయండి:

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

వాస్తవానికి మా ఉదాహరణలో, చివరి టెస్ట్ Foundry యొక్క [`vm.warp`](https://www.getfoundry.sh/reference/cheatcodes/warp) చీట్‌కోడ్‌తో చేసినట్లుగా, దానికి బదులుగా మనం బ్లాక్ సమయాన్ని మార్చవచ్చు (Hardhatలో, [`time` నెట్‌వర్క్ హెల్పర్‌లను](https://hardhat.org/docs/plugins/hardhat-network-helpers#increase) ఉపయోగించండి). కానీ మాకింగ్ ఆలోచన ఇప్పుడు స్పష్టంగా ఉండాలి మరియు సమయాన్ని ముందుకు తీసుకెళ్లినంత సులభం కాని సందర్భాలను మీరు ఊహించవచ్చు.

## అనేక కాంట్రాక్ట్‌లను మాక్ చేయడం {#mocking-many-contracts}

ప్రతి ఒక్క మాక్ కోసం మీరు మరొక కాంట్రాక్ట్‌ను సృష్టించవలసి వస్తే అది గందరగోళంగా మారుతుంది. ఇది మీకు ఇబ్బంది కలిగిస్తే, Foundry యొక్క [`vm.mockCall`](https://www.getfoundry.sh/reference/cheatcodes/mock-call) మరియు [`vm.mockCallRevert`](https://www.getfoundry.sh/reference/cheatcodes/mock-call-revert) చీట్‌కోడ్‌లు కాంట్రాక్ట్ తిరిగి ఇచ్చే దాన్ని అప్పటికప్పుడే మార్చడానికి మిమ్మల్ని అనుమతిస్తాయి, కోడ్ లేని చిరునామా కోసం కూడా:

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

అయినప్పటికీ, ఇది మరొక కాంట్రాక్ట్‌కు కాల్‌లను మాక్ చేయడానికి మాత్రమే పని చేస్తుంది. `PrivateERC20` అంతర్గతంగా `isPublic()`ని కాల్ చేస్తుంది, ఇది ఎప్పుడూ బాహ్య కాల్ ద్వారా వెళ్లదు, కాబట్టి ఇది మా ఉదాహరణకు పని చేయదు.

## మాకింగ్ మరింత శక్తివంతమైనదిగా ఉంటుంది {#mocking-can-be-even-more-powerful}

మాకింగ్ యొక్క శక్తులు అక్కడితో ముగియవు.

- ఫంక్షన్‌లను జోడించడం: నిర్దిష్ట ఫంక్షన్‌ను ఓవర్‌రైడ్ చేయడం మాత్రమే కాకుండా, అదనపు ఫంక్షన్‌లను జోడించడం కూడా ఉపయోగకరంగా ఉంటుంది. టోకెన్‌ల కోసం ఒక మంచి ఉదాహరణ ఏమిటంటే, పైన ఉన్న `PrivateERC20Mock`లో ఉన్నట్లుగా, ఏ వినియోగదారుకైనా ఉచితంగా కొత్త టోకెన్‌లను పొందేందుకు అనుమతించడానికి అదనపు `mint` ఫంక్షన్‌ను కలిగి ఉండటం.
- టెస్ట్‌నెట్‌లలో వినియోగం: మీరు మీ dappతో పాటు టెస్ట్‌నెట్‌లలో మీ కాంట్రాక్ట్‌లను డిప్లాయ్ చేసి పరీక్షించినప్పుడు, మాక్ చేయబడిన వెర్షన్‌ను ఉపయోగించడాన్ని పరిగణించండి. మీకు నిజంగా అవసరమైతే తప్ప ఫంక్షన్‌లను ఓవర్‌రైడ్ చేయడాన్ని నివారించండి. మీరు అసలు లాజిక్‌ను పరీక్షించాలనుకుంటున్నారు. కానీ ఉదాహరణకు రీసెట్ ఫంక్షన్‌ను జోడించడం ఉపయోగకరంగా ఉంటుంది, ఇది కాంట్రాక్ట్ స్థితిని ప్రారంభానికి రీసెట్ చేస్తుంది, కొత్త డిప్లాయ్‌మెంట్ అవసరం లేదు. స్పష్టంగా మీరు మెయిన్‌నెట్ కాంట్రాక్ట్‌లో దానిని కలిగి ఉండకూడదు.
