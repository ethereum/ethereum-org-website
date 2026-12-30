---
title: "Solidity 스마트 컨트랙트에서 ERC-20 토큰 전송 및 승인"
description: "Solidity를 사용하여 ERC-20 토큰 전송 및 승인을 처리하는 DEX 스마트 컨트랙트를 구축합니다."
author: "jdourlens"
tags: ["스마트 컨트랙트", "토큰", "Solidity", "erc-20"]
skill: intermediate
breadcrumb: "ERC-20 전송"
lang: ko
published: 2020-04-07
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

이전 튜토리얼에서는 이더리움 블록체인에서 [Solidity로 작성된 ERC-20 토큰의 구조](/developers/tutorials/erc20-annotated-code/)를 살펴보았습니다. 이 글에서는 Solidity 언어를 사용하여 스마트 컨트랙트로 토큰과 상호 작용하는 방법을 알아보겠습니다.

이 스마트 컨트랙트를 위해, 사용자가 이더를 새로 배포된 [ERC-20 토큰](/developers/docs/standards/tokens/erc-20/)으로 거래할 수 있는 실제 더미 탈중앙화 거래소(DEX)를 만들 것입니다.

이 튜토리얼에서는 최소한의 ERC-20 구현을 기본으로 사용합니다. 우리의 DEX는 생성자에서 컨트랙트 인스턴스를 인스턴스화하고 다음 작업을 수행합니다.

- 토큰을 이더로 교환
- 이더를 토큰으로 교환

간단한 ERC20 코드베이스를 추가하여 탈중앙화 거래소 코드를 시작하겠습니다.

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

새로운 DEX 스마트 컨트랙트는 ERC-20을 배포하고 모든 공급량을 가져옵니다.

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

이제 DEX가 준비되었고 모든 토큰 예비량을 사용할 수 있습니다. 이 컨트랙트에는 두 가지 함수가 있습니다.

- `buy`: 사용자는 이더를 보내고 그 대가로 토큰을 받을 수 있습니다.
- `sell`: 사용자는 토큰을 보내고 이더를 돌려받기로 결정할 수 있습니다.

## buy 함수 {#the-buy-function}

buy 함수를 코딩해 보겠습니다. 먼저 메시지에 포함된 이더의 양을 확인하고 컨트랙트가 충분한 토큰을 소유하고 있는지, 메시지에 이더가 포함되어 있는지 확인해야 합니다. 컨트랙트가 충분한 토큰을 소유하고 있다면 사용자에게 해당 수량의 토큰을 보내고 `Bought` 이벤트를 발생시킵니다.

오류가 발생하여 require문을 호출하는 경우, 전송된 이더는 즉시 되돌려져(revert) 사용자에게 반환된다는 점에 유의하세요.

간단하게 하기 위해 1 토큰 기본 단위를 1 Wei로 교환합니다. 토큰은 이더와 마찬가지로 18자리의 소수점을 가지므로 1 이더를 보내면 정확히 1 토큰을 구매하게 됩니다.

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

구매가 성공적인 경우 트랜잭션에서 두 가지 이벤트를 볼 수 있습니다. 토큰 `Transfer` 이벤트와 `Bought` 이벤트입니다.

![트랜잭션의 두 가지 이벤트: Transfer 및 Bought](./transfer-and-bought-events.png)

## sell 함수 {#the-sell-function}

판매를 담당하는 함수는 먼저 사용자가 사전에 approve 함수를 호출하여 금액을 승인하도록 요구합니다. 전송을 승인하려면 사용자가 DEX에 의해 인스턴스화된 ERC20Basic 토큰을 호출해야 합니다. 이는 먼저 DEX 컨트랙트의 `token()` 함수를 호출하여 DEX가 `token`이라는 ERC20Basic 컨트랙트를 배포한 주소를 검색함으로써 달성할 수 있습니다. 그런 다음 해당 컨트랙트의 `approve` 함수를 호출합니다. 그 후 DEX의 `sell` 함수를 호출하여 토큰을 다시 이더로 스왑할 수 있습니다.

Remix에서는 `token()`가 반환한 주소를 복사하고, Deploy & Run 패널의 컨트랙트 목록에서 `ERC20Basic`를 선택한 다음, <strong>At Address</strong>에 주소를 붙여넣고 거기서 `approve`를 호출합니다. 명령줄에서는 [Foundry](https://getfoundry.sh/introduction/installation)를 사용하여 동일한 작업을 수행할 수 있습니다. 이 튜토리얼 끝에 있는 전체 코드를 새 프로젝트(`forge init dex`)에 `src/DEX.sol`로 저장한 다음, 별도의 터미널에서 로컬 개발 체인을 시작합니다.

```sh
anvil
```

Anvil은 자금이 지원된 테스트 계정과 해당 프라이빗 키 목록을 출력합니다. 그 중 두 개를 사용하여 DEX를 배포하고, 토큰을 구매하고, DEX가 토큰을 사용하도록 승인합니다.

```sh
export RPC_URL=http://127.0.0.1:8545
export ACCOUNT1_KEY=<private key (0) printed by anvil>
export ACCOUNT2_KEY=<private key (1) printed by anvil>

# DEX를 배포합니다
forge create src/DEX.sol:DEX --rpc-url $RPC_URL --private-key $ACCOUNT1_KEY --broadcast

# 위의 출력에서 "Deployed to" 주소를 복사합니다
export DEX=<DEX contract address>

# 이더를 토큰으로 스왑하기 위해 buy 함수를 호출합니다
# 1 이더는 10^18 Wei이므로, 이는 1개의 온전한 토큰을 구매합니다
cast send $DEX "buy()" --value 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# ERC20 토큰의 배포 주소를 가져옵니다
# DEX 컨트랙트 생성 중에 배포된 것입니다
export TOKEN=$(cast call $DEX "token()(address)" --rpc-url $RPC_URL)

# 토큰의 approve 함수를 호출합니다
# dex 주소를 spender로 승인합니다
# 그리고 얼마나 많은 토큰을 소비하도록 허용할지
cast send $TOKEN "approve(address,uint256)" $DEX 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY
```

그런 다음 sell 함수가 호출되면 호출자 주소에서 컨트랙트 주소로의 전송이 성공했는지 확인한 다음 이더를 호출자 주소로 다시 보냅니다. 이더는 [checks-effects-interactions 패턴](https://docs.soliditylang.org/en/latest/security-considerations.html#use-the-checks-effects-interactions-pattern)에 따라 모든 검사 및 상태 변경이 완료된 후 마지막에 전송됩니다. 최신 버전의 Solidity에서는 `transfer`가 더 이상 사용되지 않으므로 저수준 `call`를 사용하여 전송하고 성공했는지 확인합니다.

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

Foundry를 사용한 스왑 백은 다음과 같습니다.

```sh
cast send $DEX "sell(uint256)" 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# 두 번째 계정의 잔액을 확인합니다
export ACCOUNT2=$(cast wallet address --private-key $ACCOUNT2_KEY)
cast call $TOKEN "balanceOf(address)(uint256)" $ACCOUNT2 --rpc-url $RPC_URL
cast balance $ACCOUNT2 --ether --rpc-url $RPC_URL
```

모든 것이 작동하면 트랜잭션에서 2개의 이벤트(`Transfer` 및 `Sold`)가 표시되고 토큰 잔액과 이더 잔액이 업데이트되어야 합니다.

![트랜잭션의 두 가지 이벤트: Transfer 및 Sold](./transfer-and-sold-events.png)

<Divider />

이 튜토리얼에서는 ERC-20 토큰의 잔액과 허용량을 확인하는 방법과 인터페이스를 사용하여 ERC20 스마트 컨트랙트의 `Transfer` 및 `TransferFrom`를 호출하는 방법을 살펴보았습니다.

DEX는 `transfer` 및 `transferFrom`가 반환하는 `bool`를 확인한다는 점에 유의하세요. 실제 환경의 일부 토큰은 표준을 정확히 따르지 않고 아무것도 반환하지 않습니다. 컨트랙트가 임의의 ERC-20 토큰과 작동해야 하는 경우 OpenZeppelin의 [SafeERC20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20)과 같은 래퍼를 사용하세요.

트랜잭션을 수행한 후에는 ABI가 있는 한 Viem과 같은 JavaScript 라이브러리를 사용하여 [트랜잭션이 블록에 포함될 때까지 기다리고](https://viem.sh/docs/actions/public/waitForTransactionReceipt) 토큰 전송 또는 기타 이벤트에 의해 생성된 [이벤트를 디코딩](https://viem.sh/docs/contract/parseEventLogs)할 수 있습니다. [이벤트를 사용하여 스마트 컨트랙트에서 데이터 로깅하기](/developers/tutorials/logging-events-smart-contracts/)도 참조하세요.

다음은 튜토리얼의 전체 코드입니다.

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
