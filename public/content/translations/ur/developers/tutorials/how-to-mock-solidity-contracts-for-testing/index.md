---
title: "ٹیسٹنگ کے لیے ⁦Solidity⁩ سمارٹ کنٹریکٹس کو موک (mock) کیسے کریں"
description: "ٹیسٹنگ کے دوران آپ کو اپنے کنٹریکٹس کا مذاق کیوں اڑانا چاہیے"
author: "مارکس واس"
lang: ur
tags: ["Solidity", "سمارٹ کنٹریکٹس", "ٹیسٹنگ", "موکنگ"]
skill: intermediate
breadcrumb: "کنٹریکٹس کی موکنگ"
published: 2020-05-02
source: soliditydeveloper.com
sourceUrl: https://soliditydeveloper.com/mocking-contracts
---

[موک آبجیکٹس (Mock objects)](https://wikipedia.org/wiki/Mock_object) آبجیکٹ اورینٹڈ پروگرامنگ میں ایک عام ڈیزائن پیٹرن ہیں۔ پرانے فرانسیسی لفظ 'mocquer' سے ماخوذ، جس کا مطلب 'مذاق اڑانا' ہے، یہ 'کسی حقیقی چیز کی نقل کرنے' میں تبدیل ہو گیا جو دراصل ہم پروگرامنگ میں کرتے ہیں۔ براہ کرم اپنے سمارٹ کنٹریکٹس کا مذاق صرف اسی صورت میں اڑائیں اگر آپ چاہیں، لیکن جب بھی ممکن ہو انہیں موک (mock) کریں۔ یہ آپ کی زندگی کو آسان بناتا ہے۔

## موکس (mocks) کے ساتھ کنٹریکٹس کی یونٹ ٹیسٹنگ {#unit-testing-contracts-with-mocks}

کسی کنٹریکٹ کو موک (mock) کرنے کا بنیادی مطلب اس کنٹریکٹ کا ایک دوسرا ورژن بنانا ہے جو بالکل اصل کنٹریکٹ کی طرح برتاؤ کرتا ہے، لیکن اس طریقے سے جسے ڈیولپر آسانی سے کنٹرول کر سکے۔ اکثر آپ کو ایسے پیچیدہ کنٹریکٹس کا سامنا ہوتا ہے جہاں آپ صرف [کنٹریکٹ کے چھوٹے حصوں کی یونٹ ٹیسٹنگ](/developers/docs/smart-contracts/testing/) کرنا چاہتے ہیں۔ مسئلہ یہ ہے کہ کیا ہو اگر اس چھوٹے سے حصے کی ٹیسٹنگ کے لیے ایک بہت ہی مخصوص کنٹریکٹ کی حالت (state) درکار ہو جس تک پہنچنا مشکل ہو؟

آپ ہر بار ایک پیچیدہ ٹیسٹ سیٹ اپ لاجک لکھ سکتے ہیں جو کنٹریکٹ کو مطلوبہ حالت میں لاتا ہے یا آپ ایک موک (mock) لکھ سکتے ہیں۔ وراثت (inheritance) کے ساتھ کنٹریکٹ کو موک کرنا آسان ہے۔ بس ایک دوسرا موک کنٹریکٹ بنائیں جو اصل کنٹریکٹ سے وراثت (inherit) حاصل کرے۔ اب آپ اپنے موک میں فنکشنز کو اوور رائیڈ (override) کر سکتے ہیں۔ آئیے اسے ایک مثال سے دیکھتے ہیں۔

نیچے دی گئی مثالوں میں [Foundry](https://www.getfoundry.sh/introduction/installation) اور <span dir="ltr">OpenZeppelin Contracts 5.x</span> کا استعمال کیا گیا ہے۔ ساتھ چلنے کے لیے، ایک پروجیکٹ بنائیں اور OpenZeppelin انسٹال کریں:

```sh
forge init private-erc20
cd private-erc20
forge install OpenZeppelin/openzeppelin-contracts
```

Foundry خود بخود انسٹال شدہ لائبریری سے `@openzeppelin/contracts/` امپورٹ ری میپنگ (import remapping) کو اٹھا لیتا ہے۔

## مثال: پرائیویٹ ERC20 {#example-private-erc20}

ہم ایک مثال کے طور پر <span dir="ltr">ERC-20</span> کنٹریکٹ استعمال کرتے ہیں جس کا ابتدائی وقت پرائیویٹ ہوتا ہے۔ مالک پرائیویٹ صارفین کا انتظام کر سکتا ہے اور شروع میں صرف انہیں ہی ٹوکنز وصول کرنے کی اجازت ہوگی۔ ایک بار جب ایک خاص وقت گزر جائے گا، تو ہر کسی کو ٹوکنز استعمال کرنے کی اجازت ہوگی۔ اگر آپ جاننا چاہتے ہیں، تو ہم <span dir="ltr">OpenZeppelin Contracts 5.x</span> کے [`_update`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-_update-address-address-uint256-) فنکشن کو اوور رائیڈ کر رہے ہیں، جس سے ہر ڈھالنا (mint)، جلانا (burn) اور منتقلی (transfer) گزرتی ہے۔

اسے `src/PrivateERC20.sol` کے طور پر محفوظ کریں:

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

اور اب آئیے اسے موک (mock) کرتے ہیں۔ اسے `src/mocks/PrivateERC20Mock.sol` کے طور پر محفوظ کریں:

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

جب آپ `forge build` چلاتے ہیں، تو آپ کو درج ذیل ایرر پیغامات ملیں گے:

- `Error (9456): Overriding function is missing "override" specifier.`
- `Error (4334): Trying to override non-virtual function. Did you forget to add "virtual"?`

<span dir="ltr">Solidity 0.6</span> کے بعد سے، آپ کو ان فنکشنز کے لیے `virtual` کا کلیدی لفظ (keyword) شامل کرنا ہوگا جنہیں اوور رائیڈ کیا جا سکتا ہے اور اوور رائیڈ کرنے والے فنکشن کے لیے `override` شامل کرنا ہوگا۔ تو آئیے ان دونوں کو `isPublic` فنکشنز میں شامل کرتے ہیں:

```solidity
// PrivateERC20.sol میں
function isPublic() public view virtual returns (bool) {

// PrivateERC20Mock.sol میں
function isPublic() public view override returns (bool) {
```

اب آپ اپنے یونٹ ٹیسٹس میں اس کے بجائے `PrivateERC20Mock` استعمال کر سکتے ہیں۔ جب آپ پرائیویٹ استعمال کے وقت کے دوران برتاؤ کو ٹیسٹ کرنا چاہتے ہیں، تو `setIsPublic(false)` استعمال کریں اور اسی طرح عوامی استعمال کے وقت کو ٹیسٹ کرنے کے لیے `setIsPublic(true)` استعمال کریں۔ موک میں ایک `mint` فنکشن بھی ہے، تاکہ ٹیسٹس بغیر کسی اضافی سیٹ اپ کے بیلنس بنا سکیں۔ اسے `test/PrivateERC20.t.sol` کے طور پر محفوظ کریں اور `forge test` چلائیں:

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

یقیناً ہماری مثال میں، ہم اس کے بجائے صرف بلاک کا وقت تبدیل کر سکتے ہیں، جیسا کہ آخری ٹیسٹ Foundry کے [`vm.warp`](https://www.getfoundry.sh/reference/cheatcodes/warp) چیٹ کوڈ (cheatcode) کے ساتھ کرتا ہے (Hardhat میں، [`time` نیٹ ورک ہیلپرز](https://hardhat.org/docs/plugins/hardhat-network-helpers#increase) کا استعمال کریں)۔ لیکن موکنگ کا خیال اب واضح ہونا چاہیے اور آپ ایسے منظرناموں کا تصور کر سکتے ہیں جہاں وقت کو آگے بڑھانا اتنا آسان نہیں ہوتا۔

## بہت سے کنٹریکٹس کو موک کرنا {#mocking-many-contracts}

اگر آپ کو ہر ایک موک کے لیے ایک اور کنٹریکٹ بنانا پڑے تو یہ الجھن کا باعث بن سکتا ہے۔ اگر یہ آپ کو پریشان کرتا ہے، تو Foundry کے [`vm.mockCall`](https://www.getfoundry.sh/reference/cheatcodes/mock-call) اور [`vm.mockCallRevert`](https://www.getfoundry.sh/reference/cheatcodes/mock-call-revert) چیٹ کوڈز آپ کو فوری طور پر یہ تبدیل کرنے کی اجازت دیتے ہیں کہ کوئی کنٹریکٹ کیا واپس (return) کرتا ہے، یہاں تک کہ اس پتے (address) کے لیے بھی جس میں کوئی کوڈ بالکل نہ ہو:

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

تاہم، یہ صرف کسی دوسرے کنٹریکٹ کی کالز کو موک کرنے کے لیے کام کرتا ہے۔ `PrivateERC20` اندرونی طور پر `isPublic()` کو کال کرتا ہے، جو کبھی بھی بیرونی کال سے نہیں گزرتا، اس لیے یہ ہماری مثال کے لیے کام نہیں کرے گا۔

## موکنگ اور بھی زیادہ طاقتور ہو سکتی ہے {#mocking-can-be-even-more-powerful}

موکنگ کی طاقتیں یہیں ختم نہیں ہوتیں۔

- فنکشنز شامل کرنا: نہ صرف کسی مخصوص فنکشن کو اوور رائیڈ کرنا مفید ہے، بلکہ اضافی فنکشنز شامل کرنا بھی مفید ہے۔ ٹوکنز کے لیے ایک اچھی مثال صرف ایک اضافی `mint` فنکشن کا ہونا ہے تاکہ کسی بھی صارف کو مفت میں نئے ٹوکنز حاصل کرنے کی اجازت دی جا سکے، جیسا کہ اوپر `PrivateERC20Mock` میں ہے۔
- ٹیسٹ نیٹس (testnets) میں استعمال: جب آپ اپنے dapp کے ساتھ ٹیسٹ نیٹس پر اپنے کنٹریکٹس کو تعینات (deploy) اور ٹیسٹ کرتے ہیں، تو ایک موکڈ (mocked) ورژن استعمال کرنے پر غور کریں۔ فنکشنز کو اوور رائیڈ کرنے سے گریز کریں جب تک کہ آپ کو واقعی ایسا نہ کرنا پڑے۔ آخر کار آپ اصلی لاجک کو ٹیسٹ کرنا چاہتے ہیں۔ لیکن مثال کے طور پر ایک ری سیٹ (reset) فنکشن شامل کرنا مفید ہو سکتا ہے جو کنٹریکٹ کی حالت کو دوبارہ شروع سے سیٹ کر دے، جس کے لیے کسی نئی تعیناتی کی ضرورت نہ ہو۔ ظاہر ہے کہ آپ اسے مین نیٹ کنٹریکٹ میں نہیں رکھنا چاہیں گے۔
