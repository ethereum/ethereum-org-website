---
title: "Solidity স্মার্ট কন্ট্রাক্ট থেকে ERC-20 টোকেন হস্তান্তর এবং অনুমোদন"
description: "Solidity ব্যবহার করে একটি DEX স্মার্ট কন্ট্রাক্ট তৈরি করুন যা ERC-20 টোকেন হস্তান্তর এবং অনুমোদন পরিচালনা করে।"
author: "jdourlens"
tags: ["স্মার্ট কন্ট্রাক্ট", "টোকেন", "Solidity", "erc-20"]
skill: intermediate
breadcrumb: "ERC-20 হস্তান্তর"
lang: bn
published: 2020-04-07
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

পূর্ববর্তী টিউটোরিয়ালে আমরা ইথেরিয়াম ব্লকচেইনে [Solidity-তে একটি ERC-20 টোকেনের অ্যানাটমি](/developers/tutorials/erc20-annotated-code/) সম্পর্কে জেনেছি। এই আর্টিকেলে আমরা দেখব কীভাবে আমরা Solidity ভাষা ব্যবহার করে একটি টোকেনের সাথে ইন্টারঅ্যাক্ট করার জন্য একটি স্মার্ট কন্ট্রাক্ট ব্যবহার করতে পারি।

এই স্মার্ট কন্ট্রাক্টের জন্য, আমরা একটি ডামি বিকেন্দ্রীভূত এক্সচেঞ্জ (DEX) তৈরি করব যেখানে একজন ব্যবহারকারী আমাদের নতুন ডিপ্লয় করা [ERC-20 টোকেনের](/developers/docs/standards/tokens/erc-20/) বিনিময়ে ইথার ট্রেড করতে পারবেন।

এই টিউটোরিয়ালের জন্য আমরা ভিত্তি হিসেবে একটি ন্যূনতম ERC-20 ইমপ্লিমেন্টেশন ব্যবহার করব। আমাদের DEX এর কনস্ট্রাক্টরে কন্ট্রাক্টের একটি ইনস্ট্যান্স তৈরি করবে এবং নিচের কাজগুলো সম্পাদন করবে:

- টোকেনকে ইথারে এক্সচেঞ্জ করা
- ইথারকে টোকেনে এক্সচেঞ্জ করা

আমরা আমাদের সাধারণ ERC20 কোডবেস যোগ করে আমাদের বিকেন্দ্রীভূত এক্সচেঞ্জ কোড শুরু করব:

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

আমাদের নতুন DEX স্মার্ট কন্ট্রাক্ট ERC-20 ডিপ্লয় করবে এবং সমস্ত সাপ্লাই পাবে:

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

সুতরাং এখন আমাদের কাছে আমাদের DEX আছে এবং এর কাছে সমস্ত টোকেন রিজার্ভ উপলব্ধ রয়েছে। কন্ট্রাক্টটির দুটি ফাংশন রয়েছে:

- `buy`: ব্যবহারকারী ইথার পাঠাতে পারেন এবং বিনিময়ে টোকেন পেতে পারেন
- `sell`: ব্যবহারকারী ইথার ফেরত পেতে টোকেন পাঠানোর সিদ্ধান্ত নিতে পারেন

## buy ফাংশন {#the-buy-function}

চলুন buy ফাংশনটি কোড করি। আমাদের প্রথমে বার্তায় থাকা ইথারের পরিমাণ পরীক্ষা করতে হবে এবং যাচাই করতে হবে যে কন্ট্রাক্টগুলোর কাছে পর্যাপ্ত টোকেন রয়েছে এবং বার্তায় কিছু ইথার রয়েছে। যদি কন্ট্রাক্টের কাছে পর্যাপ্ত টোকেন থাকে তবে এটি ব্যবহারকারীকে টোকেনের সংখ্যা পাঠাবে এবং `Bought` ইভেন্ট এমিট করবে।

মনে রাখবেন যে যদি আমরা কোনো ত্রুটির ক্ষেত্রে রিকোয়ার ফাংশন কল করি, তবে পাঠানো ইথার সরাসরি রিভার্ট হয়ে যাবে এবং ব্যবহারকারীকে ফেরত দেওয়া হবে।

বিষয়গুলো সহজ রাখার জন্য, আমরা 1 Wei-এর বিনিময়ে 1 টোকেন বেস ইউনিট এক্সচেঞ্জ করি। যেহেতু টোকেনটির ইথারের মতো 18টি ডেসিমাল রয়েছে, তাই 1 ইথার পাঠালে ঠিক 1টি টোকেন কেনা যায়।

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

যদি কেনা সফল হয় তবে আমাদের ট্রানজ্যাকশনে দুটি ইভেন্ট দেখতে পাওয়া উচিত: টোকেন `Transfer` এবং `Bought` ইভেন্ট।

![ট্রানজ্যাকশনে দুটি ইভেন্ট: Transfer এবং Bought](./transfer-and-bought-events.png)

## sell ফাংশন {#the-sell-function}

বিক্রির জন্য দায়ী ফাংশনটি প্রথমে ব্যবহারকারীকে আগে থেকে approve ফাংশন কল করে পরিমাণটি অনুমোদন করতে রিকোয়ার করবে। হস্তান্তর অনুমোদন করার জন্য ব্যবহারকারীকে DEX দ্বারা ইনস্ট্যান্সিয়েট করা ERC20Basic টোকেন কল করতে হবে। এটি প্রথমে DEX কন্ট্রাক্টের `token()` ফাংশন কল করে অর্জন করা যেতে পারে, যাতে DEX যেখানে `token` নামক ERC20Basic কন্ট্রাক্ট ডিপ্লয় করেছে সেই ঠিকানাটি পুনরুদ্ধার করা যায়। তারপর আমরা এর `approve` ফাংশন কল করি। এরপর আমরা DEX-এর `sell` ফাংশন কল করতে এবং ইথারের বিনিময়ে আমাদের টোকেনগুলো সোয়াপ করতে সক্ষম হই।

Remix-এ, `token()` দ্বারা রিটার্ন করা ঠিকানাটি কপি করুন, Deploy & Run প্যানেলের কন্ট্রাক্ট তালিকা থেকে `ERC20Basic` নির্বাচন করুন, ঠিকানাটি **At Address**-এ পেস্ট করুন এবং সেখান থেকে `approve` কল করুন। কমান্ড লাইন থেকে, আপনি [Foundry](https://getfoundry.sh/introduction/installation) ব্যবহার করে একই কাজ করতে পারেন: এই টিউটোরিয়ালের শেষে থাকা সম্পূর্ণ কোডটি একটি নতুন প্রজেক্টে (`forge init dex`) `src/DEX.sol` হিসেবে সেভ করুন, তারপর একটি আলাদা টার্মিনালে একটি লোকাল ডেভেলপমেন্ট চেইন শুরু করুন:

```sh
anvil
```

Anvil ফান্ডেড টেস্ট অ্যাকাউন্ট এবং তাদের প্রাইভেট কীগুলোর একটি তালিকা প্রিন্ট করে। DEX ডিপ্লয় করতে, টোকেন কিনতে এবং DEX-কে সেগুলো খরচ করার অনুমোদন দিতে এর মধ্যে দুটি ব্যবহার করুন:

```sh
export RPC_URL=http://127.0.0.1:8545
export ACCOUNT1_KEY=<private key (0) printed by anvil>
export ACCOUNT2_KEY=<private key (1) printed by anvil>

# DEX ডিপ্লয় করুন
forge create src/DEX.sol:DEX --rpc-url $RPC_URL --private-key $ACCOUNT1_KEY --broadcast

# উপরের আউটপুট থেকে "Deployed to" ঠিকানা কপি করুন
export DEX=<DEX contract address>

# টোকেন এর জন্য ইথার সোয়াপ করতে buy ফাংশন কল করুন
# 1ether হলো 10^18 Wei, তাই এটি 1টি পূর্ণ টোকেন কেনে
cast send $DEX "buy()" --value 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# ERC20 টোকেন এর জন্য ডিপ্লয়মেন্ট ঠিকানা নিন
# যা DEX কন্ট্রাক্ট তৈরির সময় ডিপ্লয় করা হয়েছিল
export TOKEN=$(cast call $DEX "token()(address)" --rpc-url $RPC_URL)

# টোকেন এর approve ফাংশন কল করুন
# spender হিসেবে dex ঠিকানা অনুমোদন করুন
# এবং এটি আপনার কতগুলো টোকেন খরচ করার অনুমতিপ্রাপ্ত
cast send $TOKEN "approve(address,uint256)" $DEX 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY
```

তারপর যখন sell ফাংশন কল করা হয়, আমরা পরীক্ষা করব যে কলার ঠিকানা থেকে কন্ট্রাক্ট ঠিকানায় হস্তান্তর সফল হয়েছে কিনা এবং তারপর কলার ঠিকানায় ইথার ফেরত পাঠাব। [checks-effects-interactions প্যাটার্ন](https://docs.soliditylang.org/en/latest/security-considerations.html#use-the-checks-effects-interactions-pattern) অনুসরণ করে সমস্ত চেক এবং স্টেট পরিবর্তনের পরে ইথার সবার শেষে পাঠানো হয়। আমরা এটি একটি লো-লেভেল `call` দিয়ে পাঠাই এবং পরীক্ষা করি যে এটি সফল হয়েছে কিনা, কারণ Solidity-এর সাম্প্রতিক সংস্করণগুলোতে `transfer` ডেপ্রিকেটেড করা হয়েছে।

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

Foundry-এর সাথে, সোয়াপ ব্যাক দেখতে এরকম হয়:

```sh
cast send $DEX "sell(uint256)" 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# দ্বিতীয় অ্যাকাউন্টের ব্যালেন্স চেক করুন
export ACCOUNT2=$(cast wallet address --private-key $ACCOUNT2_KEY)
cast call $TOKEN "balanceOf(address)(uint256)" $ACCOUNT2 --rpc-url $RPC_URL
cast balance $ACCOUNT2 --ether --rpc-url $RPC_URL
```

যদি সবকিছু ঠিকঠাক কাজ করে তবে আপনার ট্রানজ্যাকশনে 2টি ইভেন্ট (একটি `Transfer` এবং `Sold`) দেখতে পাওয়া উচিত এবং আপনার টোকেন ব্যালেন্স ও ইথার ব্যালেন্স আপডেট হওয়া উচিত।

![ট্রানজ্যাকশনে দুটি ইভেন্ট: Transfer এবং Sold](./transfer-and-sold-events.png)

<Divider />

এই টিউটোরিয়াল থেকে আমরা দেখেছি কীভাবে একটি ERC-20 টোকেনের ব্যালেন্স এবং অ্যালাউন্স পরীক্ষা করতে হয় এবং ইন্টারফেস ব্যবহার করে একটি ERC20 স্মার্ট কন্ট্রাক্টের `Transfer` এবং `TransferFrom` কল করতে হয়।

মনে রাখবেন যে DEX `transfer` এবং `transferFrom` দ্বারা রিটার্ন করা `bool` পরীক্ষা করে। বাস্তবে কিছু টোকেন স্ট্যান্ডার্ডটি হুবহু অনুসরণ করে না এবং কিছুই রিটার্ন করে না; যখন আপনার কন্ট্রাক্টকে যেকোনো আরবিট্রারি ERC-20 টোকেনের সাথে কাজ করতে হবে, তখন OpenZeppelin-এর [SafeERC20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20)-এর মতো একটি র‍্যাপার ব্যবহার করুন।

একবার আপনি একটি ট্রানজ্যাকশন করলে, আপনি Viem-এর মতো একটি JavaScript লাইব্রেরি ব্যবহার করে [ট্রানজ্যাকশনটি একটি ব্লকে অন্তর্ভুক্ত হওয়ার জন্য অপেক্ষা করতে পারেন](https://viem.sh/docs/actions/public/waitForTransactionReceipt) এবং টোকেন হস্তান্তর বা অন্য কোনো ইভেন্ট দ্বারা জেনারেট করা [ইভেন্টগুলো ডিকোড করতে পারেন](https://viem.sh/docs/contract/parseEventLogs), যতক্ষণ আপনার কাছে ABI থাকে। [ইভেন্টগুলোর সাথে স্মার্ট কন্ট্রাক্ট থেকে ডেটা লগিং](/developers/tutorials/logging-events-smart-contracts/) সম্পর্কেও দেখুন।

এখানে টিউটোরিয়ালের সম্পূর্ণ কোড দেওয়া হলো:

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
