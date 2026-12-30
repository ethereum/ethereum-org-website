---
title: "从 Solidity 智能合约转账和授权 ERC-20 代币"
description: "使用 Solidity 构建一个处理 ERC-20 代币转账和授权的 DEX 智能合约。"
author: "jdourlens"
tags: ["智能合约", "代币", "Solidity", "erc-20"]
skill: intermediate
breadcrumb: "ERC-20 转账"
lang: zh
published: 2020-04-07
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

在上一篇教程中，我们学习了以太坊区块链上 [Solidity 中 ERC-20 代币的剖析](/developers/tutorials/erc20-annotated-code/)。在本文中，我们将了解如何使用 Solidity 语言通过智能合约与代币进行交互。

对于这个智能合约，我们将创建一个真正的模拟去中心化交易所，用户可以在其中用以太币交易我们新部署的 [ERC-20 代币](/developers/docs/standards/tokens/erc-20/)。

在本教程中，我们将使用一个最小化的 ERC-20 实现作为基础。我们的 DEX 将在其构造函数中实例化该合约的一个实例，并执行以下操作：

- 将代币兑换为以太币
- 将以太币兑换为代币

我们将通过添加简单的 ERC-20 代码库来开始编写我们的去中心化交易所代码：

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

我们新的 DEX 智能合约将部署 ERC-20 并获取所有供应量：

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

现在我们有了 DEX，并且它拥有所有可用的代币储备。该合约有两个函数：

- `buy`：用户可以发送以太币并获得代币作为交换
- `sell`：用户可以决定发送代币以换回以太币

## buy（购买）函数 {#the-buy-function}

让我们编写 buy 函数。我们首先需要检查消息中包含的以太币数量，并验证合约拥有足够的代币，以及消息中包含一些以太币。如果合约拥有足够的代币，它将向用户发送相应数量的代币并触发 `Bought` 事件。

请注意，如果在发生错误时调用 require 函数，发送的以太币将被直接回退并退还给用户。

为了保持简单，我们将 1 个代币基本单位兑换为 1 Wei。由于代币与以太币一样有 18 位小数，因此发送 1 个以太币正好可以购买 1 个代币。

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

在购买成功的情况下，我们应该在交易中看到两个事件：代币的 `Transfer` 事件和 `Bought` 事件。

![交易中的两个事件：Transfer 和 Bought](./transfer-and-bought-events.png)

## sell（出售）函数 {#the-sell-function}

负责出售的函数首先要求用户事先调用 approve 函数来授权金额。授权转账要求用户调用由 DEX 实例化的 ERC20Basic 代币。这可以通过首先调用 DEX 合约的 `token()` 函数来检索 DEX 部署名为 `token` 的 ERC20Basic 合约的地址来实现。然后我们调用其 `approve` 函数。接着我们就可以调用 DEX 的 `sell` 函数并将我们的代币兑换回以太币。

在 Remix 中，复制 `token()` 返回的地址，在 Deploy & Run 面板的合约列表中选择 `ERC20Basic`，将地址粘贴到 **At Address** 中，然后从那里调用 `approve`。在命令行中，你可以使用 [Foundry](https://getfoundry.sh/introduction/installation) 执行相同的操作：将本教程末尾的完整代码保存为新项目（`forge init dex`）中的 `src/DEX.sol`，然后在单独的终端中启动本地开发链：

```sh
anvil
```

Anvil 会打印出有资金的测试账户及其私钥的列表。使用其中两个账户来部署 DEX、购买代币并授权 DEX 使用它们：

```sh
export RPC_URL=http://127.0.0.1:8545
export ACCOUNT1_KEY=<private key (0) printed by anvil>
export ACCOUNT2_KEY=<private key (1) printed by anvil>

# 部署DEX
forge create src/DEX.sol:DEX --rpc-url $RPC_URL --private-key $ACCOUNT1_KEY --broadcast

# 从上面的输出中复制“Deployed to”地址
export DEX=<DEX contract address>

# 调用buy函数将以太币兑换为代币
# 1以太币是10^18 Wei，因此这将购买1个完整的代币
cast send $DEX "buy()" --value 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# 获取ERC20代币的部署地址
# 在DEX合约创建期间部署的
export TOKEN=$(cast call $DEX "token()(address)" --rpc-url $RPC_URL)

# 调用代币的approve函数
# 授权dex地址作为spender
# 以及允许它花费你的多少代币
cast send $TOKEN "approve(address,uint256)" $DEX 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY
```

然后，当调用 sell 函数时，我们将检查从调用者地址到合约地址的转账是否成功，然后将以太币发送回调用者地址。遵循[检查-生效-交互模式 (checks-effects-interactions pattern)](https://docs.soliditylang.org/en/latest/security-considerations.html#use-the-checks-effects-interactions-pattern)，以太币在所有检查和状态更改之后最后发送。我们使用低级 `call` 发送它并检查其是否成功，因为 `transfer` 在最近的 Solidity 版本中已被弃用。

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

使用 Foundry，兑换回来的过程如下所示：

```sh
cast send $DEX "sell(uint256)" 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# 检查第二个账户的余额
export ACCOUNT2=$(cast wallet address --private-key $ACCOUNT2_KEY)
cast call $TOKEN "balanceOf(address)(uint256)" $ACCOUNT2 --rpc-url $RPC_URL
cast balance $ACCOUNT2 --ether --rpc-url $RPC_URL
```

如果一切正常，你应该在交易中看到 2 个事件（一个 `Transfer` 和 `Sold`），并且你的代币余额和以太币余额已更新。

![交易中的两个事件：Transfer 和 Sold](./transfer-and-sold-events.png)

<Divider />

通过本教程，我们了解了如何检查 ERC-20 代币的余额和授权额度，以及如何使用接口调用 ERC-20 智能合约的 `Transfer` 和 `TransferFrom`。

请注意，DEX 会检查 `transfer` 和 `transferFrom` 返回的 `bool`。实际使用中的一些代币并不完全遵循标准，并且不返回任何内容；当你的合约必须与任意 ERC-20 代币一起工作时，请使用包装器，例如 OpenZeppelin 的 [SafeERC20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20)。

一旦你进行了一笔交易，只要你有 ABI，你就可以使用像 viem 这样的 JavaScript 库来[等待交易被包含在区块中](https://viem.sh/docs/actions/public/waitForTransactionReceipt)，并[解码由代币转账或任何其他事件生成的事件](https://viem.sh/docs/contract/parseEventLogs)。另请参阅[使用事件记录智能合约数据](/developers/tutorials/logging-events-smart-contracts/)。

以下是本教程的完整代码：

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
