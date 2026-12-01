---
title: "تحويلات وموافقة الرموز المميزة ⁦ERC-20⁩ من عقد ذكي بلغة ⁦Solidity⁩"
description: "بناء عقد ذكي لمنصة تداول لامركزية (DEX) يتعامل مع تحويلات وموافقات الرموز المميزة ⁦ERC-20⁩ باستخدام ⁦Solidity⁩."
author: "jdourlens"
tags: ["العقود الذكية", "الرموز المميزة", "Solidity", "erc-20"]
skill: intermediate
breadcrumb: "تحويلات ⁦ERC-20⁩"
lang: ar
published: 2020-04-07
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

في البرنامج التعليمي السابق، درسنا [تشريح الرمز المميز ⁦<span dir="ltr">ERC-20</span>⁩ في ⁦Solidity⁩](/developers/tutorials/erc20-annotated-code/) على سلسلة كتل إيثيريوم. في هذه المقالة، سنرى كيف يمكننا استخدام عقد ذكي للتفاعل مع رمز مميز باستخدام لغة <span dir="ltr">Solidity</span>.

بالنسبة لهذا العقد الذكي، سننشئ منصة تداول لامركزية (DEX) تجريبية فعلية حيث يمكن للمستخدم تداول إيثر مقابل [الرمز المميز ⁦<span dir="ltr">ERC-20</span>⁩](/developers/docs/standards/tokens/erc-20/) المنشور حديثًا.

في هذا البرنامج التعليمي، سنستخدم تنفيذًا مبسطًا لـ <span dir="ltr">ERC-20</span> كأساس. ستقوم منصة التداول اللامركزية (DEX) الخاصة بنا بإنشاء مثيل للعقد في المُنشئ الخاص بها وتنفيذ عمليات:

- مبادلة الرموز المميزة بإيثر
- مبادلة إيثر برموز مميزة

سنبدأ كود منصة التداول اللامركزية الخاصة بنا بإضافة قاعدة كود <span dir="ltr">ERC20</span> البسيطة الخاصة بنا:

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

سيقوم العقد الذكي الجديد لمنصة التداول اللامركزية (DEX) بنشر <span dir="ltr">ERC-20</span> والحصول على كل المعروض:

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

لدينا الآن منصة التداول اللامركزية (DEX) الخاصة بنا ولديها كل احتياطي الرموز المميزة المتاح. يحتوي العقد على دالتين:

- `buy`: يمكن للمستخدم إرسال إيثر والحصول على رموز مميزة في المقابل
- `sell`: يمكن للمستخدم أن يقرر إرسال رموز مميزة لاسترداد إيثر

## دالة الشراء {#the-buy-function}

دعونا نكتب كود دالة الشراء. سنحتاج أولاً إلى التحقق من مقدار إيثر الذي تحتويه الرسالة والتحقق من أن العقد يمتلك ما يكفي من الرموز المميزة وأن الرسالة تحتوي على بعض إيثر. إذا كان العقد يمتلك ما يكفي من الرموز المميزة، فسيرسل عدد الرموز المميزة إلى المستخدم ويُصدر حدث `Bought`.

لاحظ أنه إذا استدعينا دالة <span dir="ltr">require</span> في حالة حدوث خطأ، فسيتم التراجع عن إيثر المُرسل مباشرةً وإعادته إلى المستخدم.

لتبسيط الأمور، نقوم بمبادلة وحدة أساسية واحدة من الرمز المميز مقابل <span dir="ltr">1 Wei</span>. نظرًا لأن الرمز المميز يحتوي على <span dir="ltr">18</span> منزلة عشرية، مثل إيثر، فإن إرسال <span dir="ltr">1</span> إيثر يشتري رمزًا مميزًا واحدًا بالضبط.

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

في حالة نجاح عملية الشراء، يجب أن نرى حدثين في المعاملة: حدث `Transfer` للرمز المميز وحدث `Bought`.

![حدثان في المعاملة: <span dir="ltr">Transfer</span> و <span dir="ltr">Bought</span>](./transfer-and-bought-events.png)

## دالة البيع {#the-sell-function}

ستشترط الدالة المسؤولة عن البيع أولاً أن يكون المستخدم قد وافق على المبلغ عن طريق استدعاء دالة <span dir="ltr">approve</span> مسبقًا. تتطلب الموافقة على التحويل أن يقوم المستخدم باستدعاء الرمز المميز <span dir="ltr">ERC20Basic</span> الذي تم إنشاء مثيل له بواسطة منصة التداول اللامركزية (DEX). يمكن تحقيق ذلك عن طريق استدعاء دالة `token()` الخاصة بعقد منصة التداول اللامركزية (DEX) أولاً لاسترداد العنوان الذي نشرت فيه منصة التداول اللامركزية (DEX) عقد <span dir="ltr">ERC20Basic</span> المسمى `token`. ثم نستدعي دالة `approve` الخاصة به. بعد ذلك، نتمكن من استدعاء دالة `sell` الخاصة بمنصة التداول اللامركزية (DEX) ومبادلة رموزنا المميزة مرة أخرى مقابل إيثر.

في <span dir="ltr">Remix</span>، انسخ العنوان الذي أرجعته `token()`، وحدد `ERC20Basic` في قائمة العقود في لوحة <span dir="ltr">Deploy & Run</span>، والصق العنوان في **<span dir="ltr">At Address</span>** واستدعِ `approve` من هناك. من سطر الأوامر، يمكنك القيام بالشيء نفسه باستخدام [<span dir="ltr">Foundry</span>](https://getfoundry.sh/introduction/installation): احفظ الكود الكامل في نهاية هذا البرنامج التعليمي باسم `src/DEX.sol` في مشروع جديد (`forge init dex`)، ثم ابدأ سلسلة تطوير محلية في وحدة طرفية منفصلة:

```sh
anvil
```

تطبع <span dir="ltr">Anvil</span> قائمة بحسابات الاختبار الممولة ومفاتيحها الخاصة. استخدم اثنين منها لنشر منصة التداول اللامركزية (DEX)، وشراء الرموز المميزة، والموافقة لمنصة التداول اللامركزية (DEX) على إنفاقها:

```sh
export RPC_URL=http://127.0.0.1:8545
export ACCOUNT1_KEY=<private key (0) printed by anvil>
export ACCOUNT2_KEY=<private key (1) printed by anvil>

# نشر DEX
forge create src/DEX.sol:DEX --rpc-url $RPC_URL --private-key $ACCOUNT1_KEY --broadcast

# انسخ عنوان "Deployed to" من المخرجات أعلاه
export DEX=<DEX contract address>

# استدعِ دالة buy لمبادلة إيثر برموز مميزة
# 1 إيثر يساوي 10^18 Wei، لذا هذا يشتري 1 رمز مميز كامل
cast send $DEX "buy()" --value 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# احصل على عنوان النشر للرمز المميز ERC20
# الذي تم نشره أثناء إنشاء عقد DEX
export TOKEN=$(cast call $DEX "token()(address)" --rpc-url $RPC_URL)

# استدعِ دالة approve الخاصة بالرمز المميز
# الموافقة على عنوان dex كمنفق
# وكم عدد الرموز المميزة الخاصة بك المسموح له بإنفاقها
cast send $TOKEN "approve(address,uint256)" $DEX 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY
```

ثم عند استدعاء دالة البيع، سنتحقق مما إذا كان التحويل من عنوان المتصل إلى عنوان العقد ناجحًا ثم نرسل إيثر مرة أخرى إلى عنوان المتصل. يتم إرسال إيثر أخيرًا، بعد جميع الفحوصات وتغييرات الحالة، باتباع [نمط الفحوصات-التأثيرات-التفاعلات (<span dir="ltr">checks-effects-interactions</span>)](https://docs.soliditylang.org/en/latest/security-considerations.html#use-the-checks-effects-interactions-pattern). نرسله باستخدام `call` منخفض المستوى ونتحقق من نجاحه، حيث تم إيقاف استخدام `transfer` في الإصدارات الحديثة من <span dir="ltr">Solidity</span>.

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

باستخدام <span dir="ltr">Foundry</span>، تبدو المبادلة العكسية هكذا:

```sh
cast send $DEX "sell(uint256)" 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# تحقق من أرصدة الحساب الثاني
export ACCOUNT2=$(cast wallet address --private-key $ACCOUNT2_KEY)
cast call $TOKEN "balanceOf(address)(uint256)" $ACCOUNT2 --rpc-url $RPC_URL
cast balance $ACCOUNT2 --ether --rpc-url $RPC_URL
```

إذا سار كل شيء على ما يرام، يجب أن ترى حدثين (`Transfer` و `Sold`) في المعاملة وتحديث رصيد الرمز المميز ورصيد إيثر الخاصين بك.

![حدثان في المعاملة: <span dir="ltr">Transfer</span> و <span dir="ltr">Sold</span>](./transfer-and-sold-events.png)

<Divider />

من هذا البرنامج التعليمي، رأينا كيف نتحقق من الرصيد والسماحية لرمز مميز <span dir="ltr">ERC-20</span> وأيضًا كيفية استدعاء `Transfer` و `TransferFrom` لعقد ذكي <span dir="ltr">ERC20</span> باستخدام الواجهة.

لاحظ أن منصة التداول اللامركزية (DEX) تتحقق من `bool` الذي أرجعته `transfer` و `transferFrom`. بعض الرموز المميزة في الممارسة العملية لا تتبع المعيار بدقة ولا تُرجع شيئًا؛ عندما يجب أن يعمل عقدك مع رموز مميزة <span dir="ltr">ERC-20</span> عشوائية، استخدم غلافًا (wrapper) مثل [<span dir="ltr">SafeERC20</span>](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) الخاص بـ <span dir="ltr">OpenZeppelin</span>.

بمجرد إجراء معاملة، يمكنك استخدام مكتبة <span dir="ltr">JavaScript</span> مثل <span dir="ltr">Viem</span> لـ [انتظار تضمين المعاملة في كتلة](https://viem.sh/docs/actions/public/waitForTransactionReceipt) و [فك تشفير الأحداث](https://viem.sh/docs/contract/parseEventLogs) الناتجة عن تحويلات الرموز المميزة أو أي أحداث أخرى، طالما أن لديك <span dir="ltr">ABI</span>. راجع أيضًا [تسجيل البيانات من العقود الذكية باستخدام الأحداث](/developers/tutorials/logging-events-smart-contracts/).

إليك الكود الكامل للبرنامج التعليمي:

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
