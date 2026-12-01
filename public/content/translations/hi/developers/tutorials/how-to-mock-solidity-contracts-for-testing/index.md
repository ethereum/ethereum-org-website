---
title: "परीक्षण के लिए Solidity स्मार्ट अनुबंधों को मॉक कैसे करें"
description: "परीक्षण करते समय आपको अपने अनुबंधों का मज़ाक क्यों उड़ाना चाहिए"
author: "मार्कस वास"
lang: hi
tags: ["Solidity", "स्मार्ट अनुबंध", "परीक्षण", "मॉकिंग"]
skill: intermediate
breadcrumb: "अनुबंधों को मॉक करना"
published: 2020-05-02
source: soliditydeveloper.com
sourceUrl: https://soliditydeveloper.com/mocking-contracts
---

[मॉक ऑब्जेक्ट्स (Mock objects)](https://wikipedia.org/wiki/Mock_object) ऑब्जेक्ट-ओरिएंटेड प्रोग्रामिंग में एक सामान्य डिज़ाइन पैटर्न हैं। पुराने फ्रांसीसी शब्द 'mocquer' से आने वाले, जिसका अर्थ 'मज़ाक उड़ाना' है, यह 'किसी वास्तविक चीज़ की नकल करने' के रूप में विकसित हुआ, जो वास्तव में हम प्रोग्रामिंग में कर रहे हैं। कृपया केवल तभी अपने स्मार्ट अनुबंधों का मज़ाक उड़ाएं जब आप चाहें, लेकिन जब भी संभव हो उन्हें मॉक (mock) करें। यह आपके जीवन को आसान बनाता है।

## मॉक्स के साथ अनुबंधों की यूनिट-टेस्टिंग {#unit-testing-contracts-with-mocks}

किसी अनुबंध को मॉक करने का मूल अर्थ उस अनुबंध का एक दूसरा संस्करण बनाना है जो मूल अनुबंध के समान ही व्यवहार करता है, लेकिन इस तरह से जिसे डेवलपर द्वारा आसानी से नियंत्रित किया जा सके। आप अक्सर ऐसे जटिल अनुबंधों के साथ समाप्त होते हैं जहां आप केवल [अनुबंध के छोटे हिस्सों का यूनिट-परीक्षण](/developers/docs/smart-contracts/testing/) करना चाहते हैं। समस्या यह है कि क्या होगा यदि इस छोटे से हिस्से के परीक्षण के लिए एक बहुत ही विशिष्ट अनुबंध स्थिति की आवश्यकता होती है जिसमें पहुंचना मुश्किल है?

आप हर बार जटिल परीक्षण सेटअप लॉजिक लिख सकते हैं जो अनुबंध को आवश्यक स्थिति में लाता है या आप एक मॉक लिख सकते हैं। इनहेरिटेंस (inheritance) के साथ किसी अनुबंध को मॉक करना आसान है। बस एक दूसरा मॉक अनुबंध बनाएं जो मूल अनुबंध से इनहेरिट करता हो। अब आप अपने मॉक में फ़ंक्शंस को ओवरराइड कर सकते हैं। आइए इसे एक उदाहरण से समझते हैं।

नीचे दिए गए उदाहरण [Foundry](https://www.getfoundry.sh/introduction/installation) और OpenZeppelin Contracts 5.x का उपयोग करते हैं। साथ-साथ चलने के लिए, एक प्रोजेक्ट बनाएं और OpenZeppelin इंस्टॉल करें:

```sh
forge init private-erc20
cd private-erc20
forge install OpenZeppelin/openzeppelin-contracts
```

Foundry इंस्टॉल की गई लाइब्रेरी से `@openzeppelin/contracts/` इंपोर्ट रीमैपिंग को स्वचालित रूप से चुन लेता है।

## उदाहरण: प्राइवेट ERC20 {#example-private-erc20}

हम एक उदाहरण ERC-20 अनुबंध का उपयोग करते हैं जिसमें एक प्रारंभिक निजी समय (private time) होता है। मालिक निजी उपयोगकर्ताओं को प्रबंधित कर सकता है और शुरुआत में केवल उन्हें ही टोकन प्राप्त करने की अनुमति होगी। एक निश्चित समय बीत जाने के बाद, सभी को टोकन का उपयोग करने की अनुमति होगी। यदि आप उत्सुक हैं, तो हम OpenZeppelin Contracts 5.x के [`_update`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-_update-address-address-uint256-) फ़ंक्शन को ओवरराइड कर रहे हैं, जिससे होकर हर मिंट, बर्न और ट्रांसफर गुजरता है।

इसे `src/PrivateERC20.sol` के रूप में सहेजें:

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

और अब आइए इसे मॉक करें। इसे `src/mocks/PrivateERC20Mock.sol` के रूप में सहेजें:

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

जब आप `forge build` चलाते हैं, तो आपको निम्नलिखित त्रुटि संदेश मिलेंगे:

- `Error (9456): Overriding function is missing "override" specifier.`
- `Error (4334): Trying to override non-virtual function. Did you forget to add "virtual"?`

Solidity 0.6 के बाद से, आपको उन फ़ंक्शंस के लिए `virtual` कीवर्ड जोड़ना होगा जिन्हें ओवरराइड किया जा सकता है और ओवरराइड करने वाले फ़ंक्शन के लिए `override` जोड़ना होगा। तो आइए उन्हें दोनों `isPublic` फ़ंक्शंस में जोड़ें:

```solidity
// PrivateERC20.sol में
function isPublic() public view virtual returns (bool) {

// PrivateERC20Mock.sol में
function isPublic() public view override returns (bool) {
```

अब अपने यूनिट परीक्षणों में, आप इसके बजाय `PrivateERC20Mock` का उपयोग कर सकते हैं। जब आप निजी उपयोग के समय के दौरान व्यवहार का परीक्षण करना चाहते हैं, तो `setIsPublic(false)` का उपयोग करें और इसी तरह सार्वजनिक उपयोग के समय का परीक्षण करने के लिए `setIsPublic(true)` का उपयोग करें। मॉक में एक `mint` फ़ंक्शन भी है, इसलिए परीक्षण बिना किसी अतिरिक्त सेटअप के बैलेंस बना सकते हैं। इसे `test/PrivateERC20.t.sol` के रूप में सहेजें और `forge test` चलाएं:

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

बेशक हमारे उदाहरण में, हम इसके बजाय केवल ब्लॉक समय बदल सकते हैं, जैसा कि अंतिम परीक्षण Foundry के [`vm.warp`](https://www.getfoundry.sh/reference/cheatcodes/warp) चीटकोड के साथ करता है (Hardhat में, [`time` नेटवर्क हेल्पर्स](https://hardhat.org/docs/plugins/hardhat-network-helpers#increase) का उपयोग करें)। लेकिन मॉकिंग का विचार अब स्पष्ट होना चाहिए और आप ऐसे परिदृश्यों की कल्पना कर सकते हैं जहां यह केवल समय को आगे बढ़ाने जितना आसान नहीं है।

## कई अनुबंधों को मॉक करना {#mocking-many-contracts}

यदि आपको हर एक मॉक के लिए एक और अनुबंध बनाना पड़े तो यह अव्यवस्थित हो सकता है। यदि यह आपको परेशान करता है, तो Foundry के [`vm.mockCall`](https://www.getfoundry.sh/reference/cheatcodes/mock-call) और [`vm.mockCallRevert`](https://www.getfoundry.sh/reference/cheatcodes/mock-call-revert) चीटकोड आपको यह बदलने देते हैं कि कोई अनुबंध तुरंत क्या लौटाता है, यहां तक कि उस पते के लिए भी जिसमें कोई कोड नहीं है:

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

हालाँकि, यह केवल किसी अन्य अनुबंध के कॉल को मॉक करने के लिए काम करता है। `PrivateERC20` आंतरिक रूप से `isPublic()` को कॉल करता है, जो कभी भी बाहरी कॉल से नहीं गुजरता है, इसलिए यह हमारे उदाहरण के लिए काम नहीं करेगा।

## मॉकिंग और भी अधिक शक्तिशाली हो सकती है {#mocking-can-be-even-more-powerful}

मॉकिंग की शक्तियां यहीं समाप्त नहीं होती हैं।

- फ़ंक्शंस जोड़ना: न केवल किसी विशिष्ट फ़ंक्शन को ओवरराइड करना उपयोगी है, बल्कि अतिरिक्त फ़ंक्शंस जोड़ना भी उपयोगी है। टोकन के लिए एक अच्छा उदाहरण केवल एक अतिरिक्त `mint` फ़ंक्शन होना है जो किसी भी उपयोगकर्ता को मुफ्त में नए टोकन प्राप्त करने की अनुमति देता है, जैसे कि ऊपर `PrivateERC20Mock` में है।
- टेस्टनेट में उपयोग: जब आप अपने dapp के साथ टेस्टनेट पर अपने अनुबंधों को तैनात करते हैं और उनका परीक्षण करते हैं, तो एक मॉक किए गए संस्करण का उपयोग करने पर विचार करें। जब तक आपको वास्तव में आवश्यकता न हो, फ़ंक्शंस को ओवरराइड करने से बचें। आखिरकार आप वास्तविक लॉजिक का परीक्षण करना चाहते हैं। लेकिन उदाहरण के लिए एक रीसेट फ़ंक्शन जोड़ना उपयोगी हो सकता है जो अनुबंध की स्थिति को शुरुआत में रीसेट कर देता है, किसी नई तैनाती की आवश्यकता नहीं होती है। स्पष्ट रूप से आप इसे मेननेट अनुबंध में नहीं रखना चाहेंगे।
