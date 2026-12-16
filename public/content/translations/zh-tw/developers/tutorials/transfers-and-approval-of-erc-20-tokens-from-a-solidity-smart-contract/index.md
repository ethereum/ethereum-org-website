---
title: "從 Solidity 智能合約轉帳與授權 ERC-20 代幣"
description: "使用 Solidity 構建一個處理 ERC-20 代幣轉帳與授權的去中心化交易所 (DEX) 智能合約。"
author: "jdourlens"
tags: ["智能合約", "代幣", "Solidity", "erc-20"]
skill: intermediate
breadcrumb: "ERC-20 轉帳"
lang: zh-tw
published: 2020-04-07
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

在先前的教學中，我們學習了以太坊區塊鏈上 [Solidity 中 ERC-20 代幣的剖析](/developers/tutorials/erc20-annotated-code/)。在本文中，我們將了解如何使用 Solidity 語言透過智能合約與代幣進行互動。

對於這個智能合約，我們將建立一個真正的測試用去中心化交易所，使用者可以在其中將以太幣兌換為我們新部署的 [ERC-20 代幣](/developers/docs/standards/tokens/erc-20/)。

在本教學中，我們將使用一個最小化的 ERC-20 實作作為基礎。我們的去中心化交易所 (DEX) 將在其建構函式中實例化該合約的實例，並執行以下操作：

- 將代幣兌換為以太幣
- 將以太幣兌換為代幣

我們將透過加入簡單的 ERC20 程式碼庫來開始編寫去中心化交易所程式碼：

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

我們新的 DEX 智能合約將部署 ERC-20 並取得所有供應量：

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

現在我們有了 DEX，並且它擁有所有可用的代幣儲備。該合約有兩個函式：

- `buy`：使用者可以發送以太幣並獲得代幣作為交換
- `sell`：使用者可以決定發送代幣以換回以太幣

## 購買函式 {#the-buy-function}

讓我們編寫 buy 函式。我們首先需要檢查訊息包含的以太幣數量，並驗證合約擁有足夠的代幣，且訊息中包含一些以太幣。如果合約擁有足夠的代幣，它會將相應數量的代幣發送給使用者，並觸發 `Bought` 事件。

請注意，如果在發生錯誤的情況下呼叫 require 函式，發送的以太幣將直接被還原並退還給使用者。

為了保持簡單，我們將 1 個代幣基本單位兌換為 1 Wei。由於代幣與以太幣一樣有 18 位小數，因此發送 1 顆以太幣剛好可以購買 1 個代幣。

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

在購買成功的情況下，我們應該會在交易中看到兩個事件：代幣的 `Transfer` 事件和 `Bought` 事件。

![交易中的兩個事件：Transfer 和 Bought](./transfer-and-bought-events.png)

## 出售函式 {#the-sell-function}

負責出售的函式首先會要求使用者事先呼叫 approve 函式來授權該金額。授權轉帳需要使用者呼叫由 DEX 實例化的 ERC20Basic 代幣。這可以透過首先呼叫 DEX 合約的 `token()` 函式來取得 DEX 部署名為 `token` 的 ERC20Basic 合約的地址來實現。然後我們呼叫其 `approve` 函式。接著我們就能夠呼叫 DEX 的 `sell` 函式，並將我們的代幣兌換回以太幣。

在 Remix 中，複製 `token()` 回傳的地址，在「Deploy & Run」面板的合約清單中選擇 `ERC20Basic`，將地址貼上到 **At Address** 中，然後從那裡呼叫 `approve`。在命令列中，你可以使用 [Foundry](https://getfoundry.sh/introduction/installation) 執行相同的操作：將本教學最後的完整程式碼儲存為新專案 (`forge init dex`) 中的 `src/DEX.sol`，然後在獨立的終端機中啟動本地開發鏈：

```sh
anvil
```

Anvil 會印出已注資的測試帳戶及其私鑰的清單。使用其中兩個帳戶來部署 DEX、購買代幣並授權 DEX 花費它們：

```sh
export RPC_URL=http://127.0.0.1:8545
export ACCOUNT1_KEY=<private key (0) printed by anvil>
export ACCOUNT2_KEY=<private key (1) printed by anvil>

# 部署 DEX
forge create src/DEX.sol:DEX --rpc-url $RPC_URL --private-key $ACCOUNT1_KEY --broadcast

# 從上方的輸出複製 "Deployed to" 地址
export DEX=<DEX contract address>

# 呼叫 buy 函式以將以太幣兌換為代幣
# 1ether 是 10^18 Wei，因此這會購買 1 個完整的代幣
cast send $DEX "buy()" --value 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# 取得 ERC20 代幣的部署地址
# 這是在 DEX 合約建立期間部署的
export TOKEN=$(cast call $DEX "token()(address)" --rpc-url $RPC_URL)

# 呼叫代幣的 approve 函式
# 授權 dex 地址作為 spender
# 以及允許它花費你多少代幣
cast send $TOKEN "approve(address,uint256)" $DEX 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY
```

然後當呼叫 sell 函式時，我們將檢查從呼叫者地址到合約地址的轉帳是否成功，然後將以太幣發送回呼叫者地址。遵循[檢查-生效-互動模式 (checks-effects-interactions pattern)](https://docs.soliditylang.org/en/latest/security-considerations.html#use-the-checks-effects-interactions-pattern)，以太幣會在所有檢查和狀態變更之後最後發送。我們使用低階的 `call` 發送它並檢查是否成功，因為 `transfer` 在最近版本的 Solidity 中已被棄用。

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

使用 Foundry，兌換回來的過程如下所示：

```sh
cast send $DEX "sell(uint256)" 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# 檢查第二個帳戶的餘額
export ACCOUNT2=$(cast wallet address --private-key $ACCOUNT2_KEY)
cast call $TOKEN "balanceOf(address)(uint256)" $ACCOUNT2 --rpc-url $RPC_URL
cast balance $ACCOUNT2 --ether --rpc-url $RPC_URL
```

如果一切正常，你應該會在交易中看到 2 個事件（一個 `Transfer` 和 `Sold`），並且你的代幣餘額和以太幣餘額已更新。

![交易中的兩個事件：Transfer 和 Sold](./transfer-and-sold-events.png)

<Divider />

從本教學中，我們了解了如何檢查 ERC-20 代幣的餘額和授權額度，以及如何使用介面呼叫 ERC20 智能合約的 `Transfer` 和 `TransferFrom`。

請注意，DEX 會檢查 `transfer` 和 `transferFrom` 回傳的 `bool`。在實際應用中，有些代幣並未完全遵循標準且不回傳任何內容；當你的合約必須與任意 ERC-20 代幣一起運作時，請使用包裝器，例如 OpenZeppelin 的 [SafeERC20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20)。

一旦你進行了交易，只要你有 ABI，就可以使用像 Viem 這樣的 JavaScript 函式庫來[等待交易被包含在區塊中](https://viem.sh/docs/actions/public/waitForTransactionReceipt)，並[解碼由代幣轉帳或任何其他事件產生的事件](https://viem.sh/docs/contract/parseEventLogs)。另請參閱[使用事件記錄智能合約中的資料](/developers/tutorials/logging-events-smart-contracts/)。

以下是本教學的完整程式碼：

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
