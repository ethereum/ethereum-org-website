---
title: "Solidity స్మార్ట్ కాంట్రాక్ట్ నుండి ERC-20 టోకెన్‌ల బదిలీలు మరియు ఆమోదం"
description: "Solidityని ఉపయోగించి ERC-20 టోకెన్ బదిలీలు మరియు ఆమోదాలను నిర్వహించే DEX స్మార్ట్ కాంట్రాక్ట్‌ను రూపొందించండి."
author: "jdourlens"
tags: ["స్మార్ట్ కాంట్రాక్ట్‌లు", "టోకెన్‌లు", "Solidity", "erc-20"]
skill: intermediate
breadcrumb: "ERC-20 బదిలీలు"
lang: te
published: 2020-04-07
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

మునుపటి ట్యుటోరియల్‌లో మనం ఎథీరియం బ్లాక్‌చైన్‌లో [Solidityలో ERC-20 టోకెన్ యొక్క నిర్మాణాన్ని](/developers/tutorials/erc20-annotated-code/) అధ్యయనం చేసాము. ఈ ఆర్టికల్‌లో మనం Solidity భాషను ఉపయోగించి టోకెన్‌తో ఇంటరాక్ట్ అవ్వడానికి స్మార్ట్ కాంట్రాక్ట్‌ను ఎలా ఉపయోగించవచ్చో చూస్తాము.

ఈ స్మార్ట్ కాంట్రాక్ట్ కోసం, మనం కొత్తగా డిప్లాయ్ చేసిన [ERC-20 టోకెన్](/developers/docs/standards/tokens/erc-20/) కోసం వినియోగదారు ఈథర్‌ను ట్రేడ్ చేయగల నిజమైన డమ్మీ వికేంద్రీకృత ఎక్స్ఛేంజ్ (DEX)ని సృష్టిస్తాము.

ఈ ట్యుటోరియల్ కోసం మనం కనీస ERC-20 అమలును బేస్‌గా ఉపయోగిస్తాము. మన DEX దాని కన్స్ట్రక్టర్‌లో కాంట్రాక్ట్ యొక్క ఇన్‌స్టాన్స్‌ను ఇన్‌స్టాన్షియేట్ చేస్తుంది మరియు ఈ ఆపరేషన్‌లను చేస్తుంది:

- టోకెన్‌లను ఈథర్‌కి మార్పిడి చేయడం
- ఈథర్‌ను టోకెన్‌లకు మార్పిడి చేయడం

మన సాధారణ ERC20 కోడ్‌బేస్‌ను జోడించడం ద్వారా మన వికేంద్రీకృత ఎక్స్ఛేంజ్ కోడ్‌ను ప్రారంభిస్తాము:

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

మన కొత్త DEX స్మార్ట్ కాంట్రాక్ట్ ERC-20ని డిప్లాయ్ చేస్తుంది మరియు మొత్తం సరఫరాను పొందుతుంది:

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

కాబట్టి ఇప్పుడు మనకు మన DEX ఉంది మరియు దానికి మొత్తం టోకెన్ రిజర్వ్ అందుబాటులో ఉంది. కాంట్రాక్ట్ రెండు ఫంక్షన్‌లను కలిగి ఉంది:

- `buy`: వినియోగదారు ఈథర్‌ను పంపవచ్చు మరియు బదులుగా టోకెన్‌లను పొందవచ్చు
- `sell`: వినియోగదారు ఈథర్‌ను తిరిగి పొందడానికి టోకెన్‌లను పంపాలని నిర్ణయించుకోవచ్చు

## The buy function {#the-buy-function}

buy ఫంక్షన్‌ను కోడ్ చేద్దాం. మనం ముందుగా సందేశం కలిగి ఉన్న ఈథర్ మొత్తాన్ని తనిఖీ చేయాలి మరియు కాంట్రాక్ట్‌లు తగినన్ని టోకెన్‌లను కలిగి ఉన్నాయని మరియు సందేశంలో కొంత ఈథర్ ఉందని ధృవీకరించాలి. కాంట్రాక్ట్ తగినన్ని టోకెన్‌లను కలిగి ఉంటే అది వినియోగదారుకు టోకెన్‌ల సంఖ్యను పంపుతుంది మరియు `Bought` ఘటనను విడుదల చేస్తుంది.

లోపం ఏర్పడిన సందర్భంలో మనం require ఫంక్షన్‌ను కాల్ చేస్తే, పంపిన ఈథర్ నేరుగా రివర్ట్ చేయబడుతుంది మరియు వినియోగదారుకు తిరిగి ఇవ్వబడుతుంది అని గమనించండి.

విషయాలను సరళంగా ఉంచడానికి, మనం 1 టోకెన్ బేస్ యూనిట్‌ను 1 Weiకి మార్పిడి చేస్తాము. టోకెన్ ఈథర్ లాగా 18 దశాంశాలను కలిగి ఉన్నందున, 1 ఈథర్‌ను పంపడం ద్వారా సరిగ్గా 1 టోకెన్‌ను కొనుగోలు చేయవచ్చు.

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

కొనుగోలు విజయవంతమైన సందర్భంలో మనం లావాదేవీలో రెండు ఘటనలను చూడాలి: టోకెన్ `Transfer` మరియు `Bought` ఘటన.

![లావాదేవీలో రెండు ఘటనలు: Transfer మరియు Bought](./transfer-and-bought-events.png)

## The sell function {#the-sell-function}

విక్రయానికి బాధ్యత వహించే ఫంక్షన్‌కు ముందుగా వినియోగదారు approve ఫంక్షన్‌ను కాల్ చేయడం ద్వారా మొత్తాన్ని ఆమోదించడం అవసరం. బదిలీని ఆమోదించడానికి DEX ద్వారా ఇన్‌స్టాన్షియేట్ చేయబడిన ERC20Basic టోకెన్‌ను వినియోగదారు కాల్ చేయాలి. DEX `token` అని పిలువబడే ERC20Basic కాంట్రాక్ట్‌ను డిప్లాయ్ చేసిన చిరునామాను తిరిగి పొందడానికి ముందుగా DEX కాంట్రాక్ట్ యొక్క `token()` ఫంక్షన్‌ను కాల్ చేయడం ద్వారా దీనిని సాధించవచ్చు. ఆపై మనం దాని `approve` ఫంక్షన్‌ను కాల్ చేస్తాము. ఆ తర్వాత మనం DEX యొక్క `sell` ఫంక్షన్‌ను కాల్ చేయగలుగుతాము మరియు మన టోకెన్‌లను తిరిగి ఈథర్ కోసం మార్పిడి చేయగలుగుతాము.

Remixలో, `token()` ద్వారా తిరిగి ఇవ్వబడిన చిరునామాను కాపీ చేయండి, Deploy & Run ప్యానెల్ యొక్క కాంట్రాక్ట్ జాబితాలో `ERC20Basic`ని ఎంచుకోండి, చిరునామాను **At Address**లో అతికించండి మరియు అక్కడ నుండి `approve`ని కాల్ చేయండి. కమాండ్ లైన్ నుండి, మీరు [Foundry](https://getfoundry.sh/introduction/installation)తో కూడా అదే చేయవచ్చు: ఈ ట్యుటోరియల్ చివర ఉన్న పూర్తి కోడ్‌ను కొత్త ప్రాజెక్ట్ (`forge init dex`)లో `src/DEX.sol`గా సేవ్ చేయండి, ఆపై ప్రత్యేక టెర్మినల్‌లో స్థానిక డెవలప్‌మెంట్ చైన్‌ను ప్రారంభించండి:

```sh
anvil
```

Anvil నిధులు సమకూర్చబడిన పరీక్ష ఖాతాల జాబితాను మరియు వాటి ప్రైవేట్ కీలను ప్రింట్ చేస్తుంది. DEXని డిప్లాయ్ చేయడానికి, టోకెన్‌లను కొనుగోలు చేయడానికి మరియు వాటిని ఖర్చు చేయడానికి DEXని ఆమోదించడానికి వాటిలో రెండింటిని ఉపయోగించండి:

```sh
export RPC_URL=http://127.0.0.1:8545
export ACCOUNT1_KEY=<private key (0) printed by anvil>
export ACCOUNT2_KEY=<private key (1) printed by anvil>

# DEX ను డిప్లాయ్ చేయండి
forge create src/DEX.sol:DEX --rpc-url $RPC_URL --private-key $ACCOUNT1_KEY --broadcast

# పై అవుట్‌పుట్ నుండి "Deployed to" చిరునామాను కాపీ చేయండి
export DEX=<DEX contract address>

# ఈథర్‌ను టోకెన్లకు మార్పిడి చేయడానికి buy ఫంక్షన్‌ను కాల్ చేయండి
# 1ether అనేది 10^18 Wei, కాబట్టి ఇది 1 పూర్తి టోకెన్‌ను కొనుగోలు చేస్తుంది
cast send $DEX "buy()" --value 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# ERC20 టోకెన్ కోసం డిప్లాయ్‌మెంట్ చిరునామాను పొందండి
# అది DEX కాంట్రాక్ట్ సృష్టి సమయంలో డిప్లాయ్ చేయబడింది
export TOKEN=$(cast call $DEX "token()(address)" --rpc-url $RPC_URL)

# టోకెన్ యొక్క approve ఫంక్షన్‌ను కాల్ చేయండి
# dex చిరునామాను స్పెండర్‌గా ఆమోదించండి
# మరియు ఇది మీ టోకెన్లలో ఎన్నింటిని ఖర్చు చేయడానికి అనుమతించబడిందో
cast send $TOKEN "approve(address,uint256)" $DEX 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY
```

ఆపై sell ఫంక్షన్‌ను కాల్ చేసినప్పుడు, కాలర్ చిరునామా నుండి కాంట్రాక్ట్ చిరునామాకు బదిలీ విజయవంతమైందో లేదో మనం తనిఖీ చేస్తాము మరియు ఆపై ఈథర్‌లను కాలర్ చిరునామాకు తిరిగి పంపుతాము. [checks-effects-interactions ప్యాటర్న్](https://docs.soliditylang.org/en/latest/security-considerations.html#use-the-checks-effects-interactions-pattern)ను అనుసరించి, అన్ని తనిఖీలు మరియు స్థితి మార్పుల తర్వాత ఈథర్ చివరగా పంపబడుతుంది. మనం దానిని తక్కువ-స్థాయి `call`తో పంపుతాము మరియు అది విజయవంతమైందో లేదో తనిఖీ చేస్తాము, ఎందుకంటే Solidity యొక్క ఇటీవలి వెర్షన్‌లలో `transfer` నిలిపివేయబడింది.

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

Foundryతో, తిరిగి మార్పిడి చేయడం ఇలా కనిపిస్తుంది:

```sh
cast send $DEX "sell(uint256)" 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# రెండవ ఖాతా యొక్క బ్యాలెన్స్‌లను తనిఖీ చేయండి
export ACCOUNT2=$(cast wallet address --private-key $ACCOUNT2_KEY)
cast call $TOKEN "balanceOf(address)(uint256)" $ACCOUNT2 --rpc-url $RPC_URL
cast balance $ACCOUNT2 --ether --rpc-url $RPC_URL
```

అంతా సరిగ్గా పనిచేస్తే మీరు లావాదేవీలో 2 ఘటనలను (ఒక `Transfer` మరియు `Sold`) చూడాలి మరియు మీ టోకెన్ బ్యాలెన్స్ మరియు ఈథర్ బ్యాలెన్స్ అప్‌డేట్ చేయబడతాయి.

![లావాదేవీలో రెండు ఘటనలు: Transfer మరియు Sold](./transfer-and-sold-events.png)

<Divider />

ఈ ట్యుటోరియల్ నుండి మనం ERC-20 టోకెన్ యొక్క బ్యాలెన్స్ మరియు అనుమతి మొత్తాన్ని ఎలా తనిఖీ చేయాలో మరియు ఇంటర్‌ఫేస్‌ను ఉపయోగించి ERC20 స్మార్ట్ కాంట్రాక్ట్ యొక్క `Transfer` మరియు `TransferFrom`ని ఎలా కాల్ చేయాలో చూశాము.

DEX `transfer` మరియు `transferFrom` ద్వారా తిరిగి ఇవ్వబడిన `bool`ని తనిఖీ చేస్తుందని గమనించండి. ఆచరణలో ఉన్న కొన్ని టోకెన్‌లు ప్రమాణాన్ని ఖచ్చితంగా అనుసరించవు మరియు దేనినీ తిరిగి ఇవ్వవు; మీ కాంట్రాక్ట్ ఏవైనా ERC-20 టోకెన్‌లతో పని చేయాల్సి వచ్చినప్పుడు, OpenZeppelin యొక్క [SafeERC20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) వంటి రాపర్‌ను ఉపయోగించండి.

మీరు లావాదేవీ చేసిన తర్వాత, మీకు ABI ఉన్నంత వరకు, [లావాదేవీ బ్లాక్‌లో చేర్చబడే వరకు వేచి ఉండటానికి](https://viem.sh/docs/actions/public/waitForTransactionReceipt) మరియు టోకెన్ బదిలీలు లేదా ఏవైనా ఇతర ఘటనల ద్వారా రూపొందించబడిన [ఘటనలను డీకోడ్ చేయడానికి](https://viem.sh/docs/contract/parseEventLogs) Viem వంటి JavaScript లైబ్రరీని ఉపయోగించవచ్చు. [ఘటనలతో స్మార్ట్ కాంట్రాక్ట్‌ల నుండి డేటాను లాగింగ్ చేయడం](/developers/tutorials/logging-events-smart-contracts/) కూడా చూడండి.

ట్యుటోరియల్ కోసం పూర్తి కోడ్ ఇక్కడ ఉంది:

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
