---
title: "Solidity स्मार्ट कॉन्ट्रॅक्टमधून ERC-20 टोकन्सचे हस्तांतरण आणि मंजुरी"
description: "Solidity वापरून ERC-20 टोकन हस्तांतरण आणि मंजुरी हाताळणारे DEX स्मार्ट कॉन्ट्रॅक्ट तयार करा."
author: "jdourlens"
tags: ["स्मार्ट कॉन्ट्रॅक्ट्स", "टोकन्स", "Solidity", "erc-20"]
skill: intermediate
breadcrumb: "ERC-20 हस्तांतरण"
lang: mr
published: 2020-04-07
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

मागील ट्युटोरिअलमध्ये आपण इथेरियम ब्लॉकचेनवरील [Solidity मधील ERC-20 टोकनची रचना](/developers/tutorials/erc20-annotated-code/) अभ्यासली. या लेखामध्ये आपण Solidity भाषेचा वापर करून टोकनशी संवाद साधण्यासाठी स्मार्ट कॉन्ट्रॅक्टचा वापर कसा करू शकतो हे पाहणार आहोत.

या स्मार्ट कॉन्ट्रॅक्टसाठी, आपण एक वास्तविक डमी विकेंद्रित एक्सचेंज (DEX) तयार करू जिथे वापरकर्ता आपल्या नव्याने प्रस्थापित केलेल्या [ERC-20 टोकन](/developers/docs/standards/tokens/erc-20/) साठी इथरचा व्यापार करू शकेल.

या ट्युटोरिअलसाठी आपण बेस म्हणून किमान ERC-20 अंमलबजावणी वापरू. आमचा DEX त्याच्या कन्स्ट्रक्टरमध्ये कॉन्ट्रॅक्टचा एक इन्स्टन्स तयार करेल आणि खालील ऑपरेशन्स करेल:

- टोकन्सची इथरमध्ये अदलाबदल करणे
- इथरची टोकन्समध्ये अदलाबदल करणे

आपण आपला साधा ERC20 कोडबेस जोडून आपल्या विकेंद्रित एक्सचेंजचा कोड सुरू करू:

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

आपले नवीन DEX स्मार्ट कॉन्ट्रॅक्ट ERC-20 प्रस्थापित करेल आणि सर्व पुरवठा मिळवेल:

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

तर आता आपल्याकडे आपला DEX आहे आणि त्यात सर्व टोकन रिझर्व्ह उपलब्ध आहे. कॉन्ट्रॅक्टमध्ये दोन फंक्शन्स आहेत:

- `buy`: वापरकर्ता इथर पाठवू शकतो आणि बदल्यात टोकन्स मिळवू शकतो
- `sell`: वापरकर्ता इथर परत मिळवण्यासाठी टोकन्स पाठवण्याचा निर्णय घेऊ शकतो

## buy फंक्शन {#the-buy-function}

चला buy फंक्शन कोड करूया. आपल्याला प्रथम संदेशामध्ये असलेल्या इथरची रक्कम तपासावी लागेल आणि कॉन्ट्रॅक्ट्सकडे पुरेशी टोकन्स आहेत आणि संदेशामध्ये काही इथर आहे याची पडताळणी करावी लागेल. जर कॉन्ट्रॅक्टकडे पुरेशी टोकन्स असतील तर ते वापरकर्त्याला टोकन्सची संख्या पाठवेल आणि `Bought` घटना उत्सर्जित (emit) करेल.

लक्षात घ्या की त्रुटीच्या बाबतीत आपण require फंक्शन कॉल केल्यास पाठवलेले इथर थेट रिव्हर्ट केले जाईल आणि वापरकर्त्याला परत दिले जाईल.

गोष्टी सोप्या ठेवण्यासाठी, आपण 1 Wei साठी 1 टोकन बेस युनिटची अदलाबदल करतो. टोकनमध्ये इथरप्रमाणेच 18 दशांश (decimals) असल्याने, 1 इथर पाठवल्यास नक्की 1 टोकन खरेदी केले जाते.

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

खरेदी यशस्वी झाल्यास आपल्याला व्यवहारामध्ये दोन घटना दिसल्या पाहिजेत: टोकन `Transfer` आणि `Bought` घटना.

![व्यवहारामधील दोन घटना: Transfer आणि Bought](./transfer-and-bought-events.png)

## sell फंक्शन {#the-sell-function}

विक्रीसाठी जबाबदार असलेल्या फंक्शनला प्रथम वापरकर्त्याने approve फंक्शन कॉल करून रक्कम मंजूर करणे आवश्यक असेल. हस्तांतरण मंजूर करण्यासाठी वापरकर्त्याद्वारे DEX ने इन्स्टन्शिएट केलेल्या ERC20Basic टोकनला कॉल करणे आवश्यक आहे. हे साध्य करण्यासाठी प्रथम DEX कॉन्ट्रॅक्टच्या `token()` फंक्शनला कॉल करून DEX ने `token` नावाचे ERC20Basic कॉन्ट्रॅक्ट कुठे प्रस्थापित केले आहे तो पत्ता मिळवता येतो. त्यानंतर आपण त्याच्या `approve` फंक्शनला कॉल करतो. त्यानंतर आपण DEX च्या `sell` फंक्शनला कॉल करू शकतो आणि इथरसाठी आपल्या टोकन्सची परत अदलाबदल करू शकतो.

Remix मध्ये, `token()` द्वारे परत केलेला पत्ता कॉपी करा, Deploy & Run पॅनेलमधील कॉन्ट्रॅक्ट सूचीमध्ये `ERC20Basic` निवडा, तो पत्ता **At Address** मध्ये पेस्ट करा आणि तेथून `approve` कॉल करा. कमांड लाइनवरून, तुम्ही [Foundry](https://getfoundry.sh/introduction/installation) सह हेच करू शकता: या ट्युटोरिअलच्या शेवटी असलेला संपूर्ण कोड नवीन प्रोजेक्टमध्ये (`forge init dex`) `src/DEX.sol` म्हणून सेव्ह करा, त्यानंतर एका वेगळ्या टर्मिनलमध्ये स्थानिक डेव्हलपमेंट चेन सुरू करा:

```sh
anvil
```

Anvil फंडेड टेस्ट खात्यांची आणि त्यांच्या प्रायव्हेट कीजची सूची प्रिंट करते. DEX प्रस्थापित करण्यासाठी, टोकन्स खरेदी करण्यासाठी आणि DEX ला ते खर्च करण्यासाठी मंजूर करण्यासाठी त्यापैकी दोन वापरा:

```sh
export RPC_URL=http://127.0.0.1:8545
export ACCOUNT1_KEY=<private key (0) printed by anvil>
export ACCOUNT2_KEY=<private key (1) printed by anvil>

# DEX प्रस्थापित करा
forge create src/DEX.sol:DEX --rpc-url $RPC_URL --private-key $ACCOUNT1_KEY --broadcast

# वरील आउटपुटमधून "Deployed to" पत्ता कॉपी करा
export DEX=<DEX contract address>

# इथरची टोकनसाठी अदलाबदल करण्यासाठी buy फंक्शनला कॉल करा
# 1ether म्हणजे 10^18 Wei आहे, त्यामुळे याने 1 पूर्ण टोकन खरेदी केले जाते
cast send $DEX "buy()" --value 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# ERC20 टोकनसाठी प्रस्थापना पत्ता मिळवा
# जे DEX कॉन्ट्रॅक्ट तयार करताना प्रस्थापित केले गेले होते
export TOKEN=$(cast call $DEX "token()(address)" --rpc-url $RPC_URL)

# टोकनच्या approve फंक्शनला कॉल करा
# dex पत्ता spender म्हणून मंजूर करा
# आणि त्याला तुमचे किती टोकन खर्च करण्याची परवानगी आहे
cast send $TOKEN "approve(address,uint256)" $DEX 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY
```

त्यानंतर जेव्हा sell फंक्शन कॉल केले जाते, तेव्हा आपण कॉलरच्या पत्त्यावरून कॉन्ट्रॅक्टच्या पत्त्यावर हस्तांतरण यशस्वी झाले की नाही हे तपासू आणि नंतर कॉलरच्या पत्त्यावर इथर परत पाठवू. [checks-effects-interactions पॅटर्न](https://docs.soliditylang.org/en/latest/security-considerations.html#use-the-checks-effects-interactions-pattern) चे अनुसरण करून, सर्व तपासण्या आणि स्थिती बदलांनंतर इथर सर्वात शेवटी पाठवले जाते. आपण ते लो-लेव्हल `call` सह पाठवतो आणि ते यशस्वी झाले की नाही हे तपासतो, कारण Solidity च्या अलीकडील आवृत्त्यांमध्ये `transfer` कालबाह्य (deprecated) केले गेले आहे.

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

Foundry सह, परत अदलाबदल (swap back) याप्रमाणे दिसते:

```sh
cast send $DEX "sell(uint256)" 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# दुसऱ्या खात्याची शिल्लक तपासा
export ACCOUNT2=$(cast wallet address --private-key $ACCOUNT2_KEY)
cast call $TOKEN "balanceOf(address)(uint256)" $ACCOUNT2 --rpc-url $RPC_URL
cast balance $ACCOUNT2 --ether --rpc-url $RPC_URL
```

जर सर्वकाही व्यवस्थित काम करत असेल तर तुम्हाला व्यवहारामध्ये 2 घटना (एक `Transfer` आणि `Sold`) दिसल्या पाहिजेत आणि तुमचा टोकन बॅलन्स आणि इथर बॅलन्स अपडेट झालेला दिसेल.

![व्यवहारामधील दोन घटना: Transfer आणि Sold](./transfer-and-sold-events.png)

<Divider />

या ट्युटोरिअलमधून आपण ERC-20 टोकनचा बॅलन्स आणि मंजुरी कशी तपासायची आणि इंटरफेस वापरून ERC20 स्मार्ट कॉन्ट्रॅक्टचे `Transfer` आणि `TransferFrom` कसे कॉल करायचे हे पाहिले.

लक्षात घ्या की DEX `transfer` आणि `transferFrom` द्वारे परत केलेले `bool` तपासतो. व्यवहारात (in the wild) काही टोकन्स मानकांचे तंतोतंत पालन करत नाहीत आणि काहीही परत करत नाहीत; जेव्हा तुमच्या कॉन्ट्रॅक्टला अनियंत्रित (arbitrary) ERC-20 टोकन्ससह काम करावे लागते, तेव्हा OpenZeppelin च्या [SafeERC20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) सारखे रॅपर वापरा.

एकदा तुम्ही व्यवहार केल्यानंतर, जोपर्यंत तुमच्याकडे ABI आहे, तोपर्यंत तुम्ही Viem सारख्या JavaScript लायब्ररीचा वापर करून [व्यवहार ब्लॉकमध्ये समाविष्ट होण्याची प्रतीक्षा करू शकता](https://viem.sh/docs/actions/public/waitForTransactionReceipt) आणि टोकन हस्तांतरण किंवा इतर कोणत्याही घटनांद्वारे व्युत्पन्न केलेल्या [घटना डिकोड करू शकता](https://viem.sh/docs/contract/parseEventLogs). [घटनांसह स्मार्ट कॉन्ट्रॅक्ट्समधून डेटा लॉग करणे](/developers/tutorials/logging-events-smart-contracts/) देखील पहा.

ट्युटोरिअलसाठी संपूर्ण कोड येथे आहे:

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
