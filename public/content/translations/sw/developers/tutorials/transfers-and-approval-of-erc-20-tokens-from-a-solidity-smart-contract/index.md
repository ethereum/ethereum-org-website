---
title: Uhamisho na uidhinishaji wa tokeni za ERC-20 kutoka kwenye mkataba mahiri wa Solidity
description: Jenga mkataba mahiri wa DEX unaoshughulikia uhamisho na uidhinishaji wa tokeni za ERC-20 ukitumia Solidity.
author: "jdourlens"
tags: ["mikataba mahiri", "tokeni", "Solidity", "erc-20"]
skill: intermediate
breadcrumb: Uhamisho wa ERC-20
lang: sw
published: 2020-04-07
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

Katika mafunzo yaliyopita tulijifunza [muundo wa tokeni ya ERC-20 katika Solidity](/developers/tutorials/erc20-annotated-code/) kwenye mnyororo wa vitalu wa Ethereum. Katika makala haya tutaona jinsi tunavyoweza kutumia mkataba mahiri kuingiliana na tokeni kwa kutumia lugha ya Solidity.

Kwa mkataba mahiri huu, tutaunda soko la ubadilishanaji lililogatuliwa (DEX) la mfano ambapo mtumiaji anaweza kufanya biashara ya Etha kwa [tokeni yetu ya ERC-20](/developers/docs/standards/tokens/erc-20/) iliyosambazwa hivi karibuni.

Kwa mafunzo haya tutatumia utekelezaji mdogo wa ERC-20 kama msingi. DEX yetu itaunda mfano wa mkataba katika konstrukta yake na kufanya shughuli za:

- kubadilisha tokeni kuwa Etha
- kubadilisha Etha kuwa tokeni

Tutaanza msimbo wetu wa soko la ubadilishanaji lililogatuliwa kwa kuongeza msimbo wetu rahisi wa ERC20:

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

Mkataba mahiri wetu mpya wa DEX utasambaza ERC-20 na kupata usambazaji wote:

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

Kwa hivyo sasa tuna DEX yetu na ina akiba yote ya tokeni inayopatikana. Mkataba una vipengele viwili:

- `buy`: Mtumiaji anaweza kutuma Etha na kupata tokeni kwa kubadilishana
- `sell`: Mtumiaji anaweza kuamua kutuma tokeni ili kupata Etha tena

## Kipengele cha kununua {#the-buy-function}

Hebu tuandike msimbo wa kipengele cha kununua. Kwanza tutahitaji kuangalia kiasi cha Etha ambacho ujumbe una na kuthibitisha kwamba mikataba inamiliki tokeni za kutosha na kwamba ujumbe una Etha ndani yake. Ikiwa mkataba unamiliki tokeni za kutosha utatuma idadi ya tokeni kwa mtumiaji na kutoa tukio la `Bought`.

Kumbuka kwamba ikiwa tutaita kipengele cha hitaji katika hali ya hitilafu Etha iliyotumwa itarejeshwa moja kwa moja na kurudishwa kwa mtumiaji.

Ili kurahisisha mambo, tunabadilisha kipimo 1 cha msingi cha tokeni kwa Wei 1. Kwa kuwa tokeni ina desimali 18, kama Etha, kutuma Etha 1 kunanunua tokeni 1 kamili.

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

Katika hali ambapo ununuzi umefanikiwa tunapaswa kuona matukio mawili katika muamala: Tukio la `Transfer` la tokeni na tukio la `Bought`.

![Matukio mawili katika muamala: Hamisho na Kununuliwa](./transfer-and-bought-events.png)

## Kipengele cha kuuza {#the-sell-function}

Kipengele kinachohusika na uuzaji kwanza kitahitaji mtumiaji awe ameidhinisha kiasi kwa kuita kipengele cha idhinisha mapema. Kuidhinisha hamisho kunahitaji tokeni ya ERC20Basic iliyoundwa na DEX iitwe na mtumiaji. Hili linaweza kufikiwa kwa kuita kwanza kipengele cha `token()` cha mkataba wa DEX ili kupata anwani ambapo DEX ilisambaza mkataba wa ERC20Basic unaoitwa `token`. Kisha tunaita kipengele chake cha `approve`. Kisha tunaweza kuita kipengele cha `sell` cha DEX na kubadilishana tokeni zetu ili kupata Etha.

Katika Remix, nakili anwani iliyorejeshwa na `token()`, chagua `ERC20Basic` katika orodha ya mkataba ya paneli ya Deploy & Run, bandika anwani kwenye **At Address** na uite `approve` kutoka hapo. Kutoka kwenye mstari wa amri, unaweza kufanya vivyo hivyo na [Foundry](https://getfoundry.sh/introduction/installation): hifadhi msimbo kamili mwishoni mwa mafunzo haya kama `src/DEX.sol` katika mradi mpya (`forge init dex`), kisha uanzishe mnyororo wa maendeleo wa ndani katika terminali tofauti:

```sh
anvil
```

Anvil inachapisha orodha ya akaunti za majaribio zilizofadhiliwa na funguo zao za kibinafsi. Tumia mbili kati yao kusambaza DEX, kununua tokeni na kuidhinisha DEX kuzitumia:

```sh
export RPC_URL=http://127.0.0.1:8545
export ACCOUNT1_KEY=<private key (0) printed by anvil>
export ACCOUNT2_KEY=<private key (1) printed by anvil>

# kusambaza DEX
forge create src/DEX.sol:DEX --rpc-url $RPC_URL --private-key $ACCOUNT1_KEY --broadcast

# nakili anwani ya "Deployed to" kutoka kwenye matokeo hapo juu
export DEX=<DEX contract address>

# ita kazi ya buy ili kufanya badilishano la Etha kwa tokeni
# 1ether ni Wei 10^18, hivyo hii inanunua tokeni 1 kamili
cast send $DEX "buy()" --value 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# pata anwani ya usambazaji kwa tokeni ya ERC20
# iliyosambazwa wakati wa uundaji wa mkataba wa DEX
export TOKEN=$(cast call $DEX "token()(address)" --rpc-url $RPC_URL)

# ita kazi ya approve ya tokeni
# idhinisha anwani ya DEX kama mtumiaji
# na ni tokeni zako ngapi inaruhusiwa kutumia
cast send $TOKEN "approve(address,uint256)" $DEX 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY
```

Kisha wakati kipengele cha kuuza kinaitwa, tutaangalia ikiwa hamisho kutoka kwa anwani ya mpigaji hadi anwani ya mkataba lilifanikiwa na kisha kutuma Etha kurudi kwa anwani ya mpigaji. Etha inatumwa mwisho, baada ya ukaguzi wote na mabadiliko ya hali, kufuatia [muundo wa ukaguzi-athari-mwingiliano](https://docs.soliditylang.org/en/latest/security-considerations.html#use-the-checks-effects-interactions-pattern). Tunaituma kwa `call` ya kiwango cha chini na kuangalia kwamba ilifanikiwa, kwa kuwa `transfer` imeachwa kutumika katika matoleo ya hivi karibuni ya Solidity.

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

Ukiwa na Foundry, badilishano la kurudi linaonekana hivi:

```sh
cast send $DEX "sell(uint256)" 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# kagua masalio ya akaunti ya pili
export ACCOUNT2=$(cast wallet address --private-key $ACCOUNT2_KEY)
cast call $TOKEN "balanceOf(address)(uint256)" $ACCOUNT2 --rpc-url $RPC_URL
cast balance $ACCOUNT2 --ether --rpc-url $RPC_URL
```

Ikiwa kila kitu kinafanya kazi unapaswa kuona matukio 2 (`Transfer` na `Sold`) katika muamala na salio lako la tokeni na salio la Etha likisasishwa.

![Matukio mawili katika muamala: Hamisho na Kuuzwa](./transfer-and-sold-events.png)

<Divider />

Kutoka kwa mafunzo haya tuliona jinsi ya kuangalia salio na kibali cha tokeni ya ERC-20 na pia jinsi ya kuita `Transfer` na `TransferFrom` ya mkataba mahiri wa ERC20 kwa kutumia kiolesura.

Kumbuka kwamba DEX inaangalia `bool` iliyorejeshwa na `transfer` na `transferFrom`. Baadhi ya tokeni katika matumizi halisi hazifuati kiwango kikamilifu na hazirejeshi chochote; wakati mkataba wako lazima ufanye kazi na tokeni zozote za ERC-20, tumia kifuniko kama vile [SafeERC20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) ya OpenZeppelin.

Mara tu unapofanya muamala, unaweza kutumia maktaba ya JavaScript kama viem [kusubiri muamala ujumuishwe kwenye kitalu](https://viem.sh/docs/actions/public/waitForTransactionReceipt) na [kusimbua matukio](https://viem.sh/docs/contract/parseEventLogs) yanayotokana na uhamisho wa tokeni au matukio mengine yoyote, mradi tu una ABI. Tazama pia [kuweka kumbukumbu za data kutoka kwa mikataba mahiri na matukio](/developers/tutorials/logging-events-smart-contracts/).

Hapa kuna msimbo kamili wa mafunzo:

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
