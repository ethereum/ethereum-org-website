---
title: "كيفية محاكاة العقود الذكية في ⁦Solidity⁩ للاختبار"
description: "لماذا يجب عليك السخرية من عقودك عند الاختبار"
author: "ماركوس واس"
lang: ar
tags: ["Solidity", "العقود الذكية", "الاختبار", "المحاكاة"]
skill: intermediate
breadcrumb: "محاكاة العقود"
published: 2020-05-02
source: soliditydeveloper.com
sourceUrl: https://soliditydeveloper.com/mocking-contracts
---

تُعد [الكائنات الوهمية (Mock objects)](https://wikipedia.org/wiki/Mock_object) نمط تصميم شائع في البرمجة كائنية التوجه. تأتي من الكلمة الفرنسية القديمة "mocquer" والتي تعني "السخرية من"، وتطورت لتعني "تقليد شيء حقيقي" وهو في الواقع ما نفعله في البرمجة. يرجى السخرية من عقودك الذكية فقط إذا كنت ترغب في ذلك، ولكن قم بمحاكاتها كلما استطعت. فهذا يجعل حياتك أسهل.

## اختبار الوحدات للعقود باستخدام المحاكاة {#unit-testing-contracts-with-mocks}

محاكاة العقد تعني أساسًا إنشاء نسخة ثانية من ذلك العقد تتصرف بشكل مشابه جدًا للنسخة الأصلية، ولكن بطريقة يمكن للمطور التحكم فيها بسهولة. غالبًا ما ينتهي بك الأمر بعقود معقدة حيث ترغب فقط في [إجراء اختبار الوحدة لأجزاء صغيرة من العقد](/developers/docs/smart-contracts/testing/). المشكلة هي ماذا لو كان اختبار هذا الجزء الصغير يتطلب حالة عقد محددة للغاية يصعب الوصول إليها؟

يمكنك كتابة منطق إعداد اختبار معقد في كل مرة يضع العقد في الحالة المطلوبة أو يمكنك كتابة محاكاة. محاكاة العقد سهلة باستخدام الوراثة. ببساطة قم بإنشاء عقد محاكاة ثانٍ يرث من العقد الأصلي. الآن يمكنك تجاوز الدوال في محاكاتك. دعنا نرى ذلك بمثال.

تستخدم الأمثلة أدناه [Foundry](https://www.getfoundry.sh/introduction/installation) وعقود OpenZeppelin <span dir="ltr">5.x</span>. للمتابعة، قم بإنشاء مشروع وتثبيت OpenZeppelin:

```sh
forge init private-erc20
cd private-erc20
forge install OpenZeppelin/openzeppelin-contracts
```

يلتقط Foundry إعادة تعيين الاستيراد `@openzeppelin/contracts/` من المكتبة المثبتة تلقائيًا.

## مثال: <span dir="ltr">ERC-20</span> خاص {#example-private-erc20}

نستخدم مثالًا لعقد <span dir="ltr">ERC-20</span> يحتوي على وقت خاص أولي. يمكن للمالك إدارة المستخدمين الخاصين وسيُسمح لهؤلاء فقط بتلقي الرموز في البداية. بمجرد مرور وقت معين، سيُسمح للجميع باستخدام الرموز. إذا كنت مهتمًا، فنحن نتجاوز الدالة [`_update`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-_update-address-address-uint256-) من عقود OpenZeppelin <span dir="ltr">5.x</span>، والتي يمر عبرها كل سك وحرق وتحويل.

احفظ هذا كـ `src/PrivateERC20.sol`:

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

والآن دعنا نحاكيه. احفظ هذا كـ `src/mocks/PrivateERC20Mock.sol`:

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

عند تشغيل `forge build`، ستحصل على رسائل الخطأ التالية:

- `Error (9456): Overriding function is missing "override" specifier.`
- `Error (4334): Trying to override non-virtual function. Did you forget to add "virtual"?`

منذ إصدار Solidity <span dir="ltr">0.6</span>، يجب عليك إضافة الكلمة المفتاحية `virtual` للدوال التي يمكن تجاوزها و `override` للدالة المتجاوزة. لذا دعنا نضيفها إلى كلتا دالتي `isPublic`:

```solidity
// في PrivateERC20.sol
function isPublic() public view virtual returns (bool) {

// في PrivateERC20Mock.sol
function isPublic() public view override returns (bool) {
```

الآن في اختبارات الوحدة الخاصة بك، يمكنك استخدام `PrivateERC20Mock` بدلاً من ذلك. عندما تريد اختبار السلوك خلال وقت الاستخدام الخاص، استخدم `setIsPublic(false)` وبالمثل `setIsPublic(true)` لاختبار وقت الاستخدام العام. تحتوي المحاكاة أيضًا على دالة `mint`، بحيث يمكن للاختبارات إنشاء أرصدة دون أي إعداد إضافي. احفظ هذا كـ `test/PrivateERC20.t.sol` وقم بتشغيل `forge test`:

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

بالطبع في مثالنا، يمكننا فقط تغيير وقت الكتلة بدلاً من ذلك، كما يفعل الاختبار الأخير باستخدام رمز الغش [`vm.warp`](https://www.getfoundry.sh/reference/cheatcodes/warp) الخاص بـ Foundry (في Hardhat، استخدم [مساعدي شبكة `time`](https://hardhat.org/docs/plugins/hardhat-network-helpers#increase)). ولكن يجب أن تكون فكرة المحاكاة واضحة الآن ويمكنك تخيل سيناريوهات حيث لا يكون الأمر سهلاً مثل مجرد تقديم الوقت.

## محاكاة العديد من العقود {#mocking-many-contracts}

يمكن أن يصبح الأمر فوضويًا إذا كان عليك إنشاء عقد آخر لكل محاكاة على حدة. إذا كان هذا يزعجك، فإن رموز الغش [`vm.mockCall`](https://www.getfoundry.sh/reference/cheatcodes/mock-call) و [`vm.mockCallRevert`](https://www.getfoundry.sh/reference/cheatcodes/mock-call-revert) الخاصة بـ Foundry تتيح لك تغيير ما يعيده العقد أثناء التشغيل، حتى بالنسبة لعنوان لا يحتوي على أي كود على الإطلاق:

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

ومع ذلك، فإنه يعمل فقط لمحاكاة الاستدعاءات لعقد آخر. يستدعي `PrivateERC20` `isPublic()` داخليًا، والذي لا يمر أبدًا عبر استدعاء خارجي، لذلك لن ينجح في مثالنا.

## يمكن أن تكون المحاكاة أكثر قوة {#mocking-can-be-even-more-powerful}

لا تنتهي قوى المحاكاة عند هذا الحد.

- إضافة دوال: ليس فقط تجاوز دالة معينة هو المفيد، ولكن أيضًا مجرد إضافة دوال إضافية. مثال جيد للرموز هو مجرد وجود دالة `mint` إضافية للسماح لأي مستخدم بالحصول على رموز جديدة مجانًا، مثل تلك الموجودة في `PrivateERC20Mock` أعلاه.
- الاستخدام في شبكات الاختبار: عندما تقوم بنشر واختبار عقودك على شبكات الاختبار مع dapp الخاص بك، فكر في استخدام نسخة محاكاة. تجنب تجاوز الدوال إلا إذا كنت مضطرًا لذلك حقًا. فأنت تريد اختبار المنطق الحقيقي في النهاية. ولكن إضافة دالة إعادة تعيين على سبيل المثال يمكن أن يكون مفيدًا حيث تقوم ببساطة بإعادة تعيين حالة العقد إلى البداية، دون الحاجة إلى نشر جديد. من الواضح أنك لن ترغب في وجود ذلك في عقد على الشبكة الرئيسية.
