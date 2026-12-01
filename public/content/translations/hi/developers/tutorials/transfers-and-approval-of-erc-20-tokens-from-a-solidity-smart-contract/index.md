---
title: "Solidity स्मार्ट अनुबंध से ERC-20 टोकन का ट्रांसफर और स्वीकृति"
description: "Solidity का उपयोग करके एक DEX स्मार्ट अनुबंध बनाएं जो ERC-20 टोकन ट्रांसफर और स्वीकृतियों को संभालता है।"
author: "jdourlens"
tags:
  - स्मार्ट अनुबंध
  - टोकन
  - solidity
  - erc-20
skill: intermediate
breadcrumb: "ERC-20 ट्रांसफर"
lang: hi
published: 2020-04-07
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

पिछले ट्यूटोरियल में हमने इथेरियम ब्लॉकचेन पर [Solidity में एक ERC-20 टोकन की संरचना](/developers/tutorials/erc20-annotated-code/) का अध्ययन किया था। इस लेख में हम देखेंगे कि हम Solidity भाषा का उपयोग करके किसी टोकन के साथ इंटरैक्ट करने के लिए स्मार्ट अनुबंध का उपयोग कैसे कर सकते हैं।

इस स्मार्ट अनुबंध के लिए, हम एक वास्तविक डमी विकेंद्रीकृत एक्सचेंज (DEX) बनाएंगे जहां एक उपयोगकर्ता हमारे नए तैनात किए गए [ERC-20 टोकन](/developers/docs/standards/tokens/erc-20/) के लिए ईथर का व्यापार कर सकता है।

इस ट्यूटोरियल के लिए हम आधार के रूप में एक न्यूनतम ERC-20 कार्यान्वयन का उपयोग करेंगे। हमारा DEX अपने कंस्ट्रक्टर में अनुबंध का एक उदाहरण (instance) बनाएगा और निम्नलिखित कार्य करेगा:

- टोकन को ईथर में बदलना
- ईथर को टोकन में बदलना

हम अपना सरल ERC20 कोडबेस जोड़कर अपने विकेंद्रीकृत एक्सचेंज कोड की शुरुआत करेंगे:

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

हमारा नया DEX स्मार्ट अनुबंध ERC-20 को तैनात करेगा और सभी आपूर्ति प्राप्त करेगा:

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

तो अब हमारे पास हमारा DEX है और इसके पास सभी टोकन रिज़र्व उपलब्ध हैं। अनुबंध में दो फ़ंक्शन हैं:

- `buy`: उपयोगकर्ता ईथर भेज सकता है और बदले में टोकन प्राप्त कर सकता है
- `sell`: उपयोगकर्ता ईथर वापस पाने के लिए टोकन भेजने का निर्णय ले सकता है

## buy फ़ंक्शन {#the-buy-function}

आइए buy फ़ंक्शन को कोड करें। हमें सबसे पहले संदेश में मौजूद ईथर की मात्रा की जांच करनी होगी और यह सत्यापित करना होगा कि अनुबंधों के पास पर्याप्त टोकन हैं और संदेश में कुछ ईथर है। यदि अनुबंध के पास पर्याप्त टोकन हैं तो यह उपयोगकर्ता को टोकन की संख्या भेजेगा और `Bought` इवेंट उत्सर्जित (emit) करेगा।

ध्यान दें कि यदि हम किसी त्रुटि के मामले में require फ़ंक्शन को कॉल करते हैं, तो भेजा गया ईथर सीधे रिवर्ट (revert) कर दिया जाएगा और उपयोगकर्ता को वापस दे दिया जाएगा।

चीजों को सरल रखने के लिए, हम 1 Wei के लिए 1 टोकन बेस यूनिट का आदान-प्रदान करते हैं। चूंकि टोकन में ईथर की तरह 18 दशमलव (decimals) होते हैं, इसलिए 1 ईथर भेजने पर ठीक 1 टोकन खरीदा जाता है।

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

यदि खरीदारी सफल होती है, तो हमें लेन-देन में दो इवेंट देखने चाहिए: टोकन `Transfer` और `Bought` इवेंट।

![लेन-देन में दो इवेंट: Transfer और Bought](./transfer-and-bought-events.png)

## sell फ़ंक्शन {#the-sell-function}

बिक्री (sell) के लिए जिम्मेदार फ़ंक्शन सबसे पहले यह अपेक्षा करेगा कि उपयोगकर्ता ने पहले से ही approve फ़ंक्शन को कॉल करके राशि को स्वीकृति दे दी हो। ट्रांसफर को स्वीकृति देने के लिए उपयोगकर्ता द्वारा DEX द्वारा इंस्टेंटिएट किए गए ERC20Basic टोकन को कॉल करने की आवश्यकता होती है। इसे पहले DEX अनुबंध के `token()` फ़ंक्शन को कॉल करके प्राप्त किया जा सकता है ताकि उस पते को प्राप्त किया जा सके जहां DEX ने `token` नामक ERC20Basic अनुबंध को तैनात किया था। फिर हम इसके `approve` फ़ंक्शन को कॉल करते हैं। इसके बाद हम DEX के `sell` फ़ंक्शन को कॉल करने और ईथर के लिए अपने टोकन को वापस स्वैप करने में सक्षम होते हैं।

Remix में, `token()` द्वारा लौटाए गए पते को कॉपी करें, Deploy & Run पैनल की अनुबंध सूची में `ERC20Basic` चुनें, पते को **At Address** में पेस्ट करें और वहां से `approve` को कॉल करें। कमांड लाइन से, आप [Foundry](https://getfoundry.sh/introduction/installation) के साथ भी ऐसा ही कर सकते हैं: इस ट्यूटोरियल के अंत में दिए गए संपूर्ण कोड को एक नए प्रोजेक्ट (`forge init dex`) में `src/DEX.sol` के रूप में सहेजें, फिर एक अलग टर्मिनल में एक स्थानीय विकास चेन शुरू करें:

```sh
anvil
```

Anvil वित्त पोषित परीक्षण खातों और उनकी निजी कुंजियों की एक सूची प्रिंट करता है। DEX को तैनात करने, टोकन खरीदने और DEX को उन्हें खर्च करने की स्वीकृति देने के लिए उनमें से दो का उपयोग करें:

```sh
export RPC_URL=http://127.0.0.1:8545
export ACCOUNT1_KEY=<private key (0) printed by anvil>
export ACCOUNT2_KEY=<private key (1) printed by anvil>

# DEX को तैनात करें
forge create src/DEX.sol:DEX --rpc-url $RPC_URL --private-key $ACCOUNT1_KEY --broadcast

# ऊपर दिए गए आउटपुट से "Deployed to" पता कॉपी करें
export DEX=<DEX contract address>

# ईथर को टोकन के लिए स्वैप करने के लिए buy फ़ंक्शन को कॉल करें
# 1 ईथर 10^18 Wei है, इसलिए यह 1 पूरा टोकन खरीदता है
cast send $DEX "buy()" --value 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# ERC20 टोकन के लिए तैनाती पता प्राप्त करें
# जिसे DEX अनुबंध निर्माण के दौरान तैनात किया गया था
export TOKEN=$(cast call $DEX "token()(address)" --rpc-url $RPC_URL)

# टोकन के approve फ़ंक्शन को कॉल करें
# dex पते को spender के रूप में स्वीकृति दें
# और इसे आपके कितने टोकन खर्च करने की अनुमति है
cast send $TOKEN "approve(address,uint256)" $DEX 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY
```

फिर जब sell फ़ंक्शन को कॉल किया जाता है, तो हम जांचेंगे कि कॉलर पते से अनुबंध पते पर ट्रांसफर सफल रहा या नहीं और फिर ईथर को कॉलर पते पर वापस भेज देंगे। [checks-effects-interactions पैटर्न](https://docs.soliditylang.org/en/latest/security-considerations.html#use-the-checks-effects-interactions-pattern) का पालन करते हुए, सभी जांचों और स्थिति परिवर्तनों के बाद ईथर को सबसे अंत में भेजा जाता है। हम इसे निम्न-स्तरीय `call` के साथ भेजते हैं और जांचते हैं कि यह सफल हुआ, क्योंकि Solidity के हाल के संस्करणों में `transfer` को हटा दिया गया है।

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

Foundry के साथ, वापस स्वैप करना कुछ इस तरह दिखता है:

```sh
cast send $DEX "sell(uint256)" 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# दूसरे खाते के बैलेंस की जांच करें
export ACCOUNT2=$(cast wallet address --private-key $ACCOUNT2_KEY)
cast call $TOKEN "balanceOf(address)(uint256)" $ACCOUNT2 --rpc-url $RPC_URL
cast balance $ACCOUNT2 --ether --rpc-url $RPC_URL
```

यदि सब कुछ काम करता है तो आपको लेन-देन में 2 इवेंट (एक `Transfer` और `Sold`) देखने चाहिए और आपका टोकन बैलेंस और ईथर बैलेंस अपडेट हो जाना चाहिए।

![लेन-देन में दो इवेंट: Transfer और Sold](./transfer-and-sold-events.png)

<Divider />

इस ट्यूटोरियल से हमने देखा कि ERC-20 टोकन के बैलेंस और व्यय सीमा (allowance) की जांच कैसे करें और इंटरफ़ेस का उपयोग करके ERC20 स्मार्ट अनुबंध के `Transfer` और `TransferFrom` को कैसे कॉल करें।

ध्यान दें कि DEX `transfer` और `transferFrom` द्वारा लौटाए गए `bool` की जांच करता है। व्यवहार में कुछ टोकन मानक का पूरी तरह से पालन नहीं करते हैं और कुछ भी नहीं लौटाते हैं; जब आपके अनुबंध को मनमाने ERC-20 टोकन के साथ काम करना हो, तो OpenZeppelin के [SafeERC20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) जैसे रैपर का उपयोग करें।

एक बार जब आप लेन-देन कर लेते हैं, तो आप Viem जैसी JavaScript लाइब्रेरी का उपयोग [लेन-देन के ब्लॉक में शामिल होने की प्रतीक्षा करने](https://viem.sh/docs/actions/public/waitForTransactionReceipt) और टोकन ट्रांसफर या किसी अन्य इवेंट द्वारा उत्पन्न [इवेंट को डिकोड करने](https://viem.sh/docs/contract/parseEventLogs) के लिए कर सकते हैं, जब तक कि आपके पास ABI हो। [इवेंट के साथ स्मार्ट अनुबंधों से डेटा लॉग करना](/developers/tutorials/logging-events-smart-contracts/) भी देखें।

यहाँ ट्यूटोरियल के लिए संपूर्ण कोड दिया गया है:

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
