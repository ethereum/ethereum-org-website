---
title: "टेस्टिंगसाठी Solidity स्मार्ट कॉन्ट्रॅक्ट्स मॉक कसे करावे"
description: "टेस्टिंग करताना तुम्ही तुमच्या कॉन्ट्रॅक्ट्सची खिल्ली का उडवावी"
author: "मार्कस वास"
lang: mr
tags:
  - solidity
  - स्मार्ट कॉन्ट्रॅक्ट्स
  - टेस्टिंग
  - मॉकिंग
skill: intermediate
breadcrumb: "मॉकिंग कॉन्ट्रॅक्ट्स"
published: 2020-05-02
source: soliditydeveloper.com
sourceUrl: https://soliditydeveloper.com/mocking-contracts
---

[मॉक ऑब्जेक्ट्स](https://wikipedia.org/wiki/Mock_object) हे ऑब्जेक्ट-ओरिएंटेड प्रोग्रामिंगमधील एक सामान्य डिझाइन पॅटर्न आहे. 'खिल्ली उडवणे' असा अर्थ असलेल्या 'mocquer' या जुन्या फ्रेंच शब्दावरून आलेला हा शब्द 'एखाद्या खऱ्या गोष्टीची नक्कल करणे' असा विकसित झाला, जे आपण प्रोग्रामिंगमध्ये प्रत्यक्षात करत असतो. कृपया तुम्हाला हवे असेल तरच तुमच्या स्मार्ट कॉन्ट्रॅक्ट्सची खिल्ली उडवा, परंतु जेव्हा शक्य असेल तेव्हा त्यांना मॉक करा. यामुळे तुमचे काम सोपे होते.

## मॉक्ससह कॉन्ट्रॅक्ट्सचे युनिट-टेस्टिंग {#unit-testing-contracts-with-mocks}

कॉन्ट्रॅक्ट मॉक करणे म्हणजे मूलत: त्या कॉन्ट्रॅक्टची दुसरी आवृत्ती तयार करणे जी मूळ कॉन्ट्रॅक्टसारखीच वागते, परंतु अशा प्रकारे की ती डेव्हलपरद्वारे सहजपणे नियंत्रित केली जाऊ शकते. तुम्हाला अनेकदा गुंतागुंतीचे कॉन्ट्रॅक्ट्स मिळतात जिथे तुम्हाला फक्त [कॉन्ट्रॅक्टच्या छोट्या भागांची युनिट-टेस्ट](/developers/docs/smart-contracts/testing/) करायची असते. समस्या अशी आहे की जर या छोट्या भागाची चाचणी करण्यासाठी अत्यंत विशिष्ट कॉन्ट्रॅक्ट स्थिती आवश्यक असेल जी मिळवणे कठीण आहे, तर काय?

तुम्ही प्रत्येक वेळी गुंतागुंतीचे टेस्ट सेटअप लॉजिक लिहू शकता जे कॉन्ट्रॅक्टला आवश्यक स्थितीत आणते किंवा तुम्ही एक मॉक लिहू शकता. इनहेरिटन्ससह कॉन्ट्रॅक्ट मॉक करणे सोपे आहे. फक्त एक दुसरे मॉक कॉन्ट्रॅक्ट तयार करा जे मूळ कॉन्ट्रॅक्टमधून इनहेरिट करते. आता तुम्ही तुमच्या मॉकमध्ये फंक्शन्स ओव्हरराइड करू शकता. आपण हे एका उदाहरणासह पाहूया.

खालील उदाहरणे [Foundry](https://www.getfoundry.sh/introduction/installation) आणि OpenZeppelin Contracts 5.x वापरतात. सोबत अनुसरण करण्यासाठी, एक प्रोजेक्ट तयार करा आणि OpenZeppelin इन्स्टॉल करा:

```sh
forge init private-erc20
cd private-erc20
forge install OpenZeppelin/openzeppelin-contracts
```

Foundry इन्स्टॉल केलेल्या लायब्ररीमधून `@openzeppelin/contracts/` इम्पोर्ट रीमॅपिंग आपोआप घेते.

## उदाहरण: खाजगी ERC-20 {#example-private-erc20}

आपण एक उदाहरण ERC-20 कॉन्ट्रॅक्ट वापरतो ज्यामध्ये सुरुवातीची खाजगी वेळ असते. मालक खाजगी वापरकर्त्यांचे व्यवस्थापन करू शकतो आणि सुरुवातीला फक्त त्यांनाच टोकन्स प्राप्त करण्याची परवानगी असेल. एकदा ठराविक वेळ निघून गेल्यावर, सर्वांना टोकन्स वापरण्याची परवानगी दिली जाईल. जर तुम्हाला उत्सुकता असेल, तर आपण OpenZeppelin Contracts 5.x चे [`_update`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-_update-address-address-uint256-) फंक्शन ओव्हरराइड करत आहोत, ज्यामधून प्रत्येक मिंट, जाळणे आणि हस्तांतरण जाते.

हे `src/PrivateERC20.sol` म्हणून सेव्ह करा:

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

आणि आता आपण ते मॉक करूया. हे `src/mocks/PrivateERC20Mock.sol` म्हणून सेव्ह करा:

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

जेव्हा तुम्ही `forge build` रन करता, तेव्हा तुम्हाला खालील एरर मेसेजेस मिळतील:

- `Error (9456): Overriding function is missing "override" specifier.`
- `Error (4334): Trying to override non-virtual function. Did you forget to add "virtual"?`

Solidity 0.6 पासून, तुम्हाला ओव्हरराइड केल्या जाऊ शकणाऱ्या फंक्शन्ससाठी `virtual` कीवर्ड आणि ओव्हरराइड करणाऱ्या फंक्शनसाठी `override` जोडावा लागतो. तर आपण ते दोन्ही `isPublic` फंक्शन्समध्ये जोडूया:

```solidity
// PrivateERC20.sol मध्ये
function isPublic() public view virtual returns (bool) {

// PrivateERC20Mock.sol मध्ये
function isPublic() public view override returns (bool) {
```

आता तुमच्या युनिट टेस्ट्समध्ये, तुम्ही त्याऐवजी `PrivateERC20Mock` वापरू शकता. जेव्हा तुम्हाला खाजगी वापराच्या वेळेतील वर्तनाची चाचणी करायची असेल, तेव्हा `setIsPublic(false)` वापरा आणि त्याचप्रमाणे सार्वजनिक वापराच्या वेळेची चाचणी करण्यासाठी `setIsPublic(true)` वापरा. मॉकमध्ये `mint` फंक्शन देखील आहे, त्यामुळे टेस्ट्स कोणत्याही अतिरिक्त सेटअपशिवाय बॅलन्सेस तयार करू शकतात. हे `test/PrivateERC20.t.sol` म्हणून सेव्ह करा आणि `forge test` रन करा:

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

अर्थात आपल्या उदाहरणात, आपण त्याऐवजी फक्त ब्लॉक वेळ बदलू शकलो असतो, जसे की शेवटची टेस्ट Foundry च्या [`vm.warp`](https://www.getfoundry.sh/reference/cheatcodes/warp) चीटकोडसह करते (Hardhat मध्ये, [`time` नेटवर्क हेल्पर्स](https://hardhat.org/docs/plugins/hardhat-network-helpers#increase) वापरा). परंतु मॉकिंगची कल्पना आता स्पष्ट झाली असावी आणि तुम्ही अशा परिस्थितींची कल्पना करू शकता जिथे फक्त वेळ पुढे नेण्याइतके ते सोपे नसते.

## अनेक कॉन्ट्रॅक्ट्स मॉक करणे {#mocking-many-contracts}

जर तुम्हाला प्रत्येक मॉकसाठी दुसरे कॉन्ट्रॅक्ट तयार करावे लागले तर ते गोंधळाचे होऊ शकते. जर तुम्हाला याचा त्रास होत असेल, तर Foundry चे [`vm.mockCall`](https://www.getfoundry.sh/reference/cheatcodes/mock-call) आणि [`vm.mockCallRevert`](https://www.getfoundry.sh/reference/cheatcodes/mock-call-revert) चीटकोड्स तुम्हाला कॉन्ट्रॅक्ट काय परत करते ते ऑन-द-फ्लाय बदलू देतात, अगदी अशा पत्त्यासाठी देखील ज्यामध्ये कोणताही कोड नाही:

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

तथापि, हे फक्त दुसऱ्या कॉन्ट्रॅक्टच्या कॉल्सना मॉक करण्यासाठी कार्य करते. `PrivateERC20` अंतर्गत `isPublic()` ला कॉल करते, जे कधीही बाह्य कॉलद्वारे जात नाही, त्यामुळे ते आपल्या उदाहरणासाठी कार्य करणार नाही.

## मॉकिंग आणखी शक्तिशाली असू शकते {#mocking-can-be-even-more-powerful}

मॉकिंगची शक्ती तिथेच संपत नाही.

- फंक्शन्स जोडणे: केवळ विशिष्ट फंक्शन ओव्हरराइड करणे उपयुक्त नाही, तर अतिरिक्त फंक्शन्स जोडणे देखील उपयुक्त आहे. टोकन्ससाठी एक चांगले उदाहरण म्हणजे कोणत्याही वापरकर्त्याला विनामूल्य नवीन टोकन्स मिळवण्याची परवानगी देण्यासाठी अतिरिक्त `mint` फंक्शन असणे, जसे की वरील `PrivateERC20Mock` मध्ये आहे.
- टेस्टनेट्समध्ये वापर: जेव्हा तुम्ही तुमच्या dapp सोबत टेस्टनेट्सवर तुमचे कॉन्ट्रॅक्ट्स प्रस्थापित करता आणि त्यांची चाचणी करता, तेव्हा मॉक केलेल्या आवृत्तीचा वापर करण्याचा विचार करा. जोपर्यंत तुम्हाला खरोखरच आवश्यकता नसेल तोपर्यंत फंक्शन्स ओव्हरराइड करणे टाळा. शेवटी तुम्हाला खऱ्या लॉजिकची चाचणी करायची असते. परंतु उदाहरणार्थ रीसेट फंक्शन जोडणे उपयुक्त ठरू शकते जे फक्त कॉन्ट्रॅक्ट स्थिती सुरुवातीला रीसेट करते, कोणत्याही नवीन प्रस्थापनेची आवश्यकता नाही. साहजिकच तुम्हाला ते मुख्यनेट कॉन्ट्रॅक्टमध्ये नको असेल.
