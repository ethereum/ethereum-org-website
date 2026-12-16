---
title: "⁦Solidity⁩ سمارٹ کنٹریکٹ سے ⁦ERC-20⁩ ٹوکنز کی منتقلی اور منظوری"
description: "ایک ⁦DEX⁩ سمارٹ کنٹریکٹ بنائیں جو ⁦Solidity⁩ کا استعمال کرتے ہوئے ⁦ERC-20⁩ ٹوکن کی منتقلی اور منظوریوں کو سنبھالتا ہو۔"
author: jdourlens
tags:
  - سمارٹ کنٹریکٹس
  - ٹوکنز
  - solidity
  - erc-20
skill: intermediate
breadcrumb: "⁦ERC-20⁩ کی منتقلی"
lang: ur
published: 2020-04-07
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

پچھلے ٹیوٹوریل میں ہم نے ایتھیریم بلاک چین پر [<span dir="ltr">Solidity</span> میں <span dir="ltr">ERC-20</span> ٹوکن کی ساخت](/developers/tutorials/erc20-annotated-code/) کا مطالعہ کیا تھا۔ اس مضمون میں ہم دیکھیں گے کہ ہم <span dir="ltr">Solidity</span> زبان کا استعمال کرتے ہوئے کسی ٹوکن کے ساتھ تعامل کرنے کے لیے سمارٹ کنٹریکٹ کا استعمال کیسے کر سکتے ہیں۔

اس سمارٹ کنٹریکٹ کے لیے، ہم ایک حقیقی فرضی غیر مرکزی تبادلہ (DEX) بنائیں گے جہاں صارف ہمارے نئے تعینات کردہ [<span dir="ltr">ERC-20</span> ٹوکن](/developers/docs/standards/tokens/erc-20/) کے بدلے ایتھر کا تبادلہ کر سکتا ہے۔

اس ٹیوٹوریل کے لیے ہم ایک کم از کم <span dir="ltr">ERC-20</span> کے نفاذ کو بنیاد کے طور پر استعمال کریں گے۔ ہمارا <span dir="ltr">DEX</span> اپنے کنسٹرکٹر میں کنٹریکٹ کا ایک انسٹینس (<span dir="ltr">instance</span>) بنائے گا اور درج ذیل کام انجام دے گا:

- ٹوکنز کو ایتھر میں تبدیل کرنا
- ایتھر کو ٹوکنز میں تبدیل کرنا

ہم اپنے سادہ <span dir="ltr">ERC20</span> کوڈ بیس کو شامل کر کے اپنے غیر مرکزی تبادلے کا کوڈ شروع کریں گے:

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

ہمارا نیا <span dir="ltr">DEX</span> سمارٹ کنٹریکٹ <span dir="ltr">ERC-20</span> کو تعینات کرے گا اور تمام سپلائی حاصل کرے گا:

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

تو اب ہمارے پاس اپنا <span dir="ltr">DEX</span> ہے اور اس کے پاس تمام ٹوکن ریزرو دستیاب ہے۔ کنٹریکٹ میں دو فنکشنز ہیں:

- `buy`: صارف ایتھر بھیج سکتا ہے اور بدلے میں ٹوکن حاصل کر سکتا ہے
- `sell`: صارف ایتھر واپس حاصل کرنے کے لیے ٹوکن بھیجنے کا فیصلہ کر سکتا ہے

## <span dir="ltr">buy</span> فنکشن {#the-buy-function}

آئیے <span dir="ltr">buy</span> فنکشن کا کوڈ لکھتے ہیں۔ ہمیں سب سے پہلے پیغام میں موجود ایتھر کی مقدار کو چیک کرنے کی ضرورت ہوگی اور اس بات کی تصدیق کرنی ہوگی کہ کنٹریکٹس کے پاس کافی ٹوکنز ہیں اور پیغام میں کچھ ایتھر موجود ہے۔ اگر کنٹریکٹ کے پاس کافی ٹوکنز ہیں تو یہ صارف کو ٹوکنز کی تعداد بھیجے گا اور `Bought` ایونٹ جاری کرے گا۔

نوٹ کریں کہ اگر ہم کسی خرابی کی صورت میں <span dir="ltr">require</span> فنکشن کو کال کرتے ہیں تو بھیجا گیا ایتھر براہ راست ریورٹ (<span dir="ltr">revert</span>) ہو جائے گا اور صارف کو واپس دے دیا جائے گا۔

چیزوں کو سادہ رکھنے کے لیے، ہم 1 ٹوکن بیس یونٹ کا تبادلہ <span dir="ltr">1 wei</span> کے لیے کرتے ہیں۔ چونکہ ٹوکن میں ایتھر کی طرح 18 <span dir="ltr">decimals</span> ہوتے ہیں، اس لیے 1 ایتھر بھیجنے سے بالکل 1 ٹوکن خریدا جاتا ہے۔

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

اس صورت میں جہاں خریداری کامیاب ہوتی ہے ہمیں ٹرانزیکشن میں دو ایونٹس دیکھنے چاہئیں: ٹوکن کا `Transfer` اور `Bought` ایونٹ۔

![ٹرانزیکشن میں دو ایونٹس: Transfer اور Bought](./transfer-and-bought-events.png)

## <span dir="ltr">sell</span> فنکشن {#the-sell-function}

فروخت کے لیے ذمہ دار فنکشن سب سے پہلے صارف سے یہ تقاضا کرے گا کہ اس نے پہلے سے <span dir="ltr">approve</span> فنکشن کو کال کر کے رقم منظور کر لی ہو۔ منتقلی کو منظور کرنے کے لیے ضروری ہے کہ <span dir="ltr">DEX</span> کے ذریعے بنائے گئے <span dir="ltr">ERC20Basic</span> ٹوکن کو صارف کے ذریعے کال کیا جائے۔ یہ سب سے پہلے <span dir="ltr">DEX</span> کنٹریکٹ کے `token()` فنکشن کو کال کر کے حاصل کیا جا سکتا ہے تاکہ وہ پتہ بازیافت کیا جا سکے جہاں <span dir="ltr">DEX</span> نے `token` نامی <span dir="ltr">ERC20Basic</span> کنٹریکٹ تعینات کیا تھا۔ پھر ہم اس کے `approve` فنکشن کو کال کرتے ہیں۔ اس کے بعد ہم <span dir="ltr">DEX</span> کے `sell` فنکشن کو کال کرنے اور اپنے ٹوکنز کا ایتھر کے لیے واپس تبادلہ کرنے کے قابل ہو جاتے ہیں۔

<span dir="ltr">Remix</span> میں، `token()` کے ذریعے واپس کیے گئے پتے کو کاپی کریں، <span dir="ltr">Deploy & Run</span> پینل کی کنٹریکٹ لسٹ میں `ERC20Basic` کو منتخب کریں، پتے کو **<span dir="ltr">At Address</span>** میں پیسٹ کریں اور وہاں سے `approve` کو کال کریں۔ کمانڈ لائن سے، آپ [<span dir="ltr">Foundry</span>](https://getfoundry.sh/introduction/installation) کے ساتھ بھی ایسا ہی کر سکتے ہیں: اس ٹیوٹوریل کے آخر میں موجود مکمل کوڈ کو ایک نئے پروجیکٹ (`forge init dex`) میں `src/DEX.sol` کے طور پر محفوظ کریں، پھر ایک الگ ٹرمینل میں مقامی ڈیولپمنٹ چین شروع کریں:

```sh
anvil
```

<span dir="ltr">Anvil</span> فنڈڈ ٹیسٹ اکاؤنٹس اور ان کی پرائیویٹ کیز کی فہرست پرنٹ کرتا ہے۔ ان میں سے دو کا استعمال <span dir="ltr">DEX</span> کو تعینات کرنے، ٹوکن خریدنے اور <span dir="ltr">DEX</span> کو انہیں خرچ کرنے کی منظوری دینے کے لیے کریں:

```sh
export RPC_URL=http://127.0.0.1:8545
export ACCOUNT1_KEY=<private key (0) printed by anvil>
export ACCOUNT2_KEY=<private key (1) printed by anvil>

# DEX تعینات کریں
forge create src/DEX.sol:DEX --rpc-url $RPC_URL --private-key $ACCOUNT1_KEY --broadcast

# اوپر دیے گئے آؤٹ پٹ سے "Deployed to" پتہ کاپی کریں
export DEX=<DEX contract address>

# ایتھر کا ٹوکنز سے تبادلہ کرنے کے لیے buy فنکشن کو کال کریں
# 1ether 10^18 Wei ہے، اس لیے یہ 1 مکمل ٹوکن خریدتا ہے
cast send $DEX "buy()" --value 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# ERC20 ٹوکن کے لیے تعیناتی کا پتہ حاصل کریں
# جو DEX کنٹریکٹ بنانے کے دوران تعینات کیا گیا تھا
export TOKEN=$(cast call $DEX "token()(address)" --rpc-url $RPC_URL)

# ٹوکن کے approve فنکشن کو کال کریں
# dex پتے کو بطور خرچ کنندہ منظور کریں
# اور اسے آپ کے کتنے ٹوکنز خرچ کرنے کی اجازت ہے
cast send $TOKEN "approve(address,uint256)" $DEX 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY
```

پھر جب <span dir="ltr">sell</span> فنکشن کو کال کیا جاتا ہے، تو ہم چیک کریں گے کہ آیا کال کرنے والے کے پتے سے کنٹریکٹ کے پتے پر منتقلی کامیاب رہی اور پھر ایتھرز کو کال کرنے والے کے پتے پر واپس بھیج دیں گے۔ ایتھر کو سب سے آخر میں بھیجا جاتا ہے، تمام چیکس اور حالت کی تبدیلیوں کے بعد، [<span dir="ltr">checks-effects-interactions pattern</span>](https://docs.soliditylang.org/en/latest/security-considerations.html#use-the-checks-effects-interactions-pattern) کی پیروی کرتے ہوئے۔ ہم اسے نچلی سطح کے `call` کے ساتھ بھیجتے ہیں اور چیک کرتے ہیں کہ یہ کامیاب ہوا، کیونکہ <span dir="ltr">Solidity</span> کے حالیہ ورژنز میں `transfer` کو متروک (deprecated) کر دیا گیا ہے۔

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

<span dir="ltr">Foundry</span> کے ساتھ، واپس تبادلہ کچھ اس طرح لگتا ہے:

```sh
cast send $DEX "sell(uint256)" 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# دوسرے اکاؤنٹ کے بیلنس چیک کریں
export ACCOUNT2=$(cast wallet address --private-key $ACCOUNT2_KEY)
cast call $TOKEN "balanceOf(address)(uint256)" $ACCOUNT2 --rpc-url $RPC_URL
cast balance $ACCOUNT2 --ether --rpc-url $RPC_URL
```

اگر سب کچھ کام کرتا ہے تو آپ کو ٹرانزیکشن میں 2 ایونٹس (ایک `Transfer` اور `Sold`) دیکھنے چاہئیں اور آپ کا ٹوکن بیلنس اور ایتھر بیلنس اپ ڈیٹ ہو جانا چاہیے۔

![ٹرانزیکشن میں دو ایونٹس: Transfer اور Sold](./transfer-and-sold-events.png)

<Divider />

اس ٹیوٹوریل سے ہم نے دیکھا کہ کسی <span dir="ltr">ERC-20</span> ٹوکن کا بیلنس اور الاؤنس کیسے چیک کیا جاتا ہے اور انٹرفیس کا استعمال کرتے ہوئے کسی <span dir="ltr">ERC20</span> سمارٹ کنٹریکٹ کے `Transfer` اور `TransferFrom` کو کیسے کال کیا جاتا ہے۔

نوٹ کریں کہ <span dir="ltr">DEX</span> `transfer` اور `transferFrom` کے ذریعے واپس کیے گئے `bool` کو چیک کرتا ہے۔ عملی استعمال میں کچھ ٹوکنز معیار کی بالکل پیروی نہیں کرتے اور کچھ بھی واپس نہیں کرتے؛ جب آپ کے کنٹریکٹ کو صوابدیدی (arbitrary) <span dir="ltr">ERC-20</span> ٹوکنز کے ساتھ کام کرنا ہو، تو ایک ریپر (wrapper) استعمال کریں جیسے کہ <span dir="ltr">OpenZeppelin</span> کا [<span dir="ltr">SafeERC20</span>](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20)۔

ایک بار جب آپ ٹرانزیکشن کر لیتے ہیں، تو آپ <span dir="ltr">Viem</span> جیسی <span dir="ltr">JavaScript</span> لائبریری کا استعمال کر سکتے ہیں تاکہ [ٹرانزیکشن کے بلاک میں شامل ہونے کا انتظار کیا جا سکے](https://viem.sh/docs/actions/public/waitForTransactionReceipt) اور ٹوکن کی منتقلی یا کسی دوسرے ایونٹس کے ذریعے تیار کردہ [ایونٹس کو ڈی کوڈ کیا جا سکے](https://viem.sh/docs/contract/parseEventLogs)، جب تک کہ آپ کے پاس <span dir="ltr">ABI</span> موجود ہو۔ مزید دیکھیں [ایونٹس کے ساتھ سمارٹ کنٹریکٹس سے ڈیٹا لاگ کرنا](/developers/tutorials/logging-events-smart-contracts/)۔

یہاں ٹیوٹوریل کا مکمل کوڈ ہے:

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
