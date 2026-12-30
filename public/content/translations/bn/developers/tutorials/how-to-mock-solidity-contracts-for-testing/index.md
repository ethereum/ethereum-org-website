---
title: "টেস্টিংয়ের জন্য কীভাবে Solidity স্মার্ট কন্ট্রাক্ট মক করবেন"
description: "টেস্টিংয়ের সময় কেন আপনার কন্ট্রাক্টগুলো মক করা উচিত"
author: "মার্কাস ওয়াস"
lang: bn
tags:
  - solidity
  - স্মার্ট কন্ট্রাক্ট
  - টেস্টিং
  - মকিং
skill: intermediate
breadcrumb: "কন্ট্রাক্ট মকিং"
published: 2020-05-02
source: soliditydeveloper.com
sourceUrl: https://soliditydeveloper.com/mocking-contracts
---

অবজেক্ট-ওরিয়েন্টেড প্রোগ্রামিংয়ে [মক অবজেক্ট](https://wikipedia.org/wiki/Mock_object) একটি সাধারণ ডিজাইন প্যাটার্ন। প্রাচীন ফরাসি শব্দ 'mocquer' থেকে আসা, যার অর্থ 'মজা করা', এটি বিবর্তিত হয়ে 'বাস্তব কিছুর অনুকরণ করা' অর্থে পরিণত হয়েছে, যা আমরা আসলে প্রোগ্রামিংয়ে করে থাকি। আপনি চাইলে আপনার স্মার্ট কন্ট্রাক্টগুলো নিয়ে মজা করতে পারেন, তবে যখনই সম্ভব সেগুলোকে মক করুন। এটি আপনার কাজকে সহজ করে তোলে।

## মক দিয়ে কন্ট্রাক্টগুলোর ইউনিট-টেস্টিং {#unit-testing-contracts-with-mocks}

একটি কন্ট্রাক্ট মক করার অর্থ হলো মূলত সেই কন্ট্রাক্টের একটি দ্বিতীয় সংস্করণ তৈরি করা, যা আসলটির মতোই আচরণ করে, তবে এমনভাবে যা ডেভেলপার সহজেই নিয়ন্ত্রণ করতে পারেন। প্রায়শই আপনাকে এমন জটিল কন্ট্রাক্ট নিয়ে কাজ করতে হয় যেখানে আপনি কেবল [কন্ট্রাক্টের ছোট অংশগুলোর ইউনিট-টেস্ট](/developers/docs/smart-contracts/testing/) করতে চান। সমস্যা হলো, যদি এই ছোট অংশটি টেস্ট করার জন্য এমন একটি নির্দিষ্ট কন্ট্রাক্ট স্টেটের প্রয়োজন হয় যা অর্জন করা কঠিন?

আপনি প্রতিবার জটিল টেস্ট সেটআপ লজিক লিখতে পারেন যা কন্ট্রাক্টটিকে প্রয়োজনীয় স্টেটে নিয়ে আসে, অথবা আপনি একটি মক লিখতে পারেন। ইনহেরিটেন্সের মাধ্যমে একটি কন্ট্রাক্ট মক করা সহজ। সহজভাবে একটি দ্বিতীয় মক কন্ট্রাক্ট তৈরি করুন যা আসলটি থেকে ইনহেরিট করে। এখন আপনি আপনার মকে ফাংশনগুলো ওভাররাইড করতে পারেন। চলুন একটি উদাহরণের মাধ্যমে এটি দেখি।

নিচের উদাহরণগুলোতে [Foundry](https://www.getfoundry.sh/introduction/installation) এবং OpenZeppelin Contracts 5.x ব্যবহার করা হয়েছে। সাথে সাথে অনুশীলন করতে, একটি প্রজেক্ট তৈরি করুন এবং OpenZeppelin ইনস্টল করুন:

```sh
forge init private-erc20
cd private-erc20
forge install OpenZeppelin/openzeppelin-contracts
```

Foundry স্বয়ংক্রিয়ভাবে ইনস্টল করা লাইব্রেরি থেকে `@openzeppelin/contracts/` ইমপোর্ট রিম্যাপিং নিয়ে নেয়।

## উদাহরণ: প্রাইভেট ERC-20 {#example-private-erc20}

আমরা একটি উদাহরণস্বরূপ ERC-20 কন্ট্রাক্ট ব্যবহার করি যার একটি প্রাথমিক প্রাইভেট সময় রয়েছে। মালিক প্রাইভেট ব্যবহারকারীদের পরিচালনা করতে পারেন এবং শুরুতে কেবল তারাই টোকেন গ্রহণ করার অনুমতি পাবেন। একটি নির্দিষ্ট সময় পার হয়ে গেলে, সবাই টোকেনগুলো ব্যবহার করার অনুমতি পাবে। যদি আপনি কৌতূহলী হন, আমরা OpenZeppelin Contracts 5.x-এর [`_update`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-_update-address-address-uint256-) ফাংশনটি ওভাররাইড করছি, যার মাধ্যমে প্রতিটি মিন্ট, পোড়ানো এবং হস্তান্তর সম্পন্ন হয়।

এটিকে `src/PrivateERC20.sol` হিসেবে সেভ করুন:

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

এবং এখন চলুন এটিকে মক করি। এটিকে `src/mocks/PrivateERC20Mock.sol` হিসেবে সেভ করুন:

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

যখন আপনি `forge build` রান করবেন, আপনি নিচের এরর মেসেজগুলো পাবেন:

- `Error (9456): Overriding function is missing "override" specifier.`
- `Error (4334): Trying to override non-virtual function. Did you forget to add "virtual"?`

Solidity 0.6 থেকে, যে ফাংশনগুলো ওভাররাইড করা যায় সেগুলোর জন্য আপনাকে `virtual` কিওয়ার্ড এবং ওভাররাইডিং ফাংশনের জন্য `override` যোগ করতে হবে। তাই চলুন উভয় `isPublic` ফাংশনে সেগুলো যোগ করি:

```solidity
// PrivateERC20.sol-এ
function isPublic() public view virtual returns (bool) {

// PrivateERC20Mock.sol-এ
function isPublic() public view override returns (bool) {
```

এখন আপনার ইউনিট টেস্টগুলোতে, আপনি এর পরিবর্তে `PrivateERC20Mock` ব্যবহার করতে পারেন। যখন আপনি প্রাইভেট ব্যবহারের সময়ের আচরণ টেস্ট করতে চান, তখন `setIsPublic(false)` ব্যবহার করুন এবং একইভাবে পাবলিক ব্যবহারের সময় টেস্ট করার জন্য `setIsPublic(true)` ব্যবহার করুন। মকটিতে একটি `mint` ফাংশনও রয়েছে, তাই টেস্টগুলো কোনো অতিরিক্ত সেটআপ ছাড়াই ব্যালেন্স তৈরি করতে পারে। এটিকে `test/PrivateERC20.t.sol` হিসেবে সেভ করুন এবং `forge test` রান করুন:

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

অবশ্যই আমাদের উদাহরণে, আমরা এর পরিবর্তে শুধু ব্লক টাইম পরিবর্তন করতে পারতাম, যেমনটি শেষ টেস্টটি Foundry-এর [`vm.warp`](https://www.getfoundry.sh/reference/cheatcodes/warp) চিটকোড দিয়ে করে (Hardhat-এ, [`time` নেটওয়ার্ক হেল্পার](https://hardhat.org/docs/plugins/hardhat-network-helpers#increase) ব্যবহার করুন)। তবে মক করার ধারণাটি এখন পরিষ্কার হওয়া উচিত এবং আপনি এমন পরিস্থিতি কল্পনা করতে পারেন যেখানে কেবল সময় এগিয়ে নেওয়ার মতো বিষয়টি এত সহজ নয়।

## অনেকগুলো কন্ট্রাক্ট মক করা {#mocking-many-contracts}

যদি আপনাকে প্রতিটি মকের জন্য আরেকটি কন্ট্রাক্ট তৈরি করতে হয় তবে এটি বিশৃঙ্খল হয়ে যেতে পারে। যদি এটি আপনার জন্য বিরক্তিকর হয়, তবে Foundry-এর [`vm.mockCall`](https://www.getfoundry.sh/reference/cheatcodes/mock-call) এবং [`vm.mockCallRevert`](https://www.getfoundry.sh/reference/cheatcodes/mock-call-revert) চিটকোডগুলো আপনাকে তাৎক্ষণিকভাবে একটি কন্ট্রাক্ট কী রিটার্ন করবে তা পরিবর্তন করতে দেয়, এমনকি এমন একটি ঠিকানার জন্যও যার কোনো কোডই নেই:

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

যাইহোক, এটি কেবল অন্য কন্ট্রাক্টে কল মক করার জন্যই কাজ করে। `PrivateERC20` অভ্যন্তরীণভাবে `isPublic()`-কে কল করে, যা কখনোই কোনো এক্সটার্নাল কলের মাধ্যমে যায় না, তাই এটি আমাদের উদাহরণের জন্য কাজ করবে না।

## মকিং আরও বেশি শক্তিশালী হতে পারে {#mocking-can-be-even-more-powerful}

মকিংয়ের ক্ষমতা এখানেই শেষ নয়।

- ফাংশন যোগ করা: কেবল একটি নির্দিষ্ট ফাংশন ওভাররাইড করাই কার্যকর নয়, বরং অতিরিক্ত ফাংশন যোগ করাও উপকারী। টোকেনগুলোর জন্য একটি ভালো উদাহরণ হলো একটি অতিরিক্ত `mint` ফাংশন রাখা, যাতে যেকোনো ব্যবহারকারী বিনামূল্যে নতুন টোকেন পেতে পারে, যেমনটি উপরের `PrivateERC20Mock`-এ রয়েছে।
- টেস্টনেটে ব্যবহার: যখন আপনি আপনার dapp-এর সাথে টেস্টনেটগুলোতে আপনার কন্ট্রাক্টগুলো ডিপ্লয় করা এবং টেস্ট করার কাজ করেন, তখন একটি মক করা সংস্করণ ব্যবহার করার কথা বিবেচনা করুন। খুব বেশি প্রয়োজন না হলে ফাংশন ওভাররাইড করা এড়িয়ে চলুন। সর্বোপরি আপনি আসল লজিক টেস্ট করতে চান। তবে উদাহরণস্বরূপ একটি রিসেট ফাংশন যোগ করা কার্যকর হতে পারে যা কেবল কন্ট্রাক্ট স্টেটকে শুরুতে রিসেট করে, কোনো নতুন ডিপ্লয়মেন্টের প্রয়োজন হয় না। স্পষ্টতই আপনি মেইননেট কন্ট্রাক্টে এটি রাখতে চাইবেন না।
