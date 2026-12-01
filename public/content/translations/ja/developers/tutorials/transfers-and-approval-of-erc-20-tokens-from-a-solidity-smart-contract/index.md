---
title: "Solidityスマート・コントラクトからのERC-20トークンの送金と承認"
description: "Solidityを使用して、ERC-20トークンの送金と承認を処理するDEXスマート・コントラクトを構築します。"
author: "jdourlens"
tags: ["スマート・コントラクト", "トークン", "Solidity", "erc-20"]
skill: intermediate
breadcrumb: "ERC-20の送金"
lang: ja
published: 2020-04-07
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

前回のチュートリアルでは、イーサリアム・ブロックチェーン上の[SolidityにおけるERC-20トークンの構造](/developers/tutorials/erc20-annotated-code/)について学びました。この記事では、Solidity言語を使用して、スマート・コントラクトからトークンと対話する方法を見ていきます。

このスマート・コントラクトでは、ユーザーがイーサを新しくデプロイされた[ERC-20トークン](/developers/docs/standards/tokens/erc-20/)と取引できる、実際のダミーの分散型取引所 (DEX) を作成します。

このチュートリアルでは、最小限のERC-20実装をベースとして使用します。私たちのDEXは、コンストラクタでコントラクトのインスタンスを生成し、以下の操作を実行します。

- トークンからイーサへの交換
- イーサからトークンへの交換

シンプルなERC20コードベースを追加して、分散型取引所のコードを書き始めましょう。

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

新しいDEXスマート・コントラクトはERC-20をデプロイし、すべての供給量を取得します。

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

これでDEXが完成し、すべてのトークン準備金が利用可能になりました。このコントラクトには2つの関数があります。

- `buy`: ユーザーはイーサを送信し、代わりにトークンを受け取ることができます。
- `sell`: ユーザーはトークンを送信し、イーサを取り戻すことができます。

## buy関数 {#the-buy-function}

buy関数をコーディングしましょう。まず、メッセージに含まれるイーサの量を確認し、コントラクトが十分なトークンを所有していること、およびメッセージにイーサが含まれていることを検証する必要があります。コントラクトが十分なトークンを所有している場合、ユーザーにその数のトークンを送金し、`Bought`イベントを発行します。

エラーが発生した場合にリクワイア関数を呼び出すと、送信されたイーサは直接リバートされ、ユーザーに返還されることに注意してください。

シンプルにするため、1トークンの基本単位を1 Weiと交換します。トークンはイーサと同様に18桁の小数部を持つため、1イーサを送信すると正確に1トークンを購入できます。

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

購入が成功した場合、トランザクション内に2つのイベントが表示されるはずです。トークンの`Transfer`イベントと`Bought`イベントです。

![トランザクション内の2つのイベント: TransferとBought](./transfer-and-bought-events.png)

## sell関数 {#the-sell-function}

売却を担当する関数では、まずユーザーが事前にapprove関数を呼び出して金額を承認していることをリクワイアします。送金を承認するには、DEXによってインスタンス化されたERC20Basicトークンをユーザーが呼び出す必要があります。これを実現するには、まずDEXコントラクトの`token()`関数を呼び出して、DEXが`token`というERC20Basicコントラクトをデプロイしたアドレスを取得します。次に、その`approve`関数を呼び出します。その後、DEXの`sell`関数を呼び出して、トークンをイーサにスワップして戻すことができます。

Remixでは、`token()`が返すアドレスをコピーし、「Deploy & Run」パネルのコントラクトリストで`ERC20Basic`を選択し、**At Address**にアドレスを貼り付けて、そこから`approve`を呼び出します。コマンドラインから[Foundry](https://getfoundry.sh/introduction/installation)を使用して同じことを行うこともできます。このチュートリアルの最後にある完全なコードを新しいプロジェクト（`forge init dex`）の`src/DEX.sol`として保存し、別のターミナルでローカルの開発チェーンを開始します。

```sh
anvil
```

Anvilは、資金が供給されたテストアカウントとその秘密鍵のリストを出力します。そのうちの2つを使用してDEXをデプロイし、トークンを購入して、DEXがそれらを消費することを承認します。

```sh
export RPC_URL=http://127.0.0.1:8545
export ACCOUNT1_KEY=<private key (0) printed by anvil>
export ACCOUNT2_KEY=<private key (1) printed by anvil>

# DEXをデプロイする
forge create src/DEX.sol:DEX --rpc-url $RPC_URL --private-key $ACCOUNT1_KEY --broadcast

# 上の出力から "Deployed to" アドレスをコピーする
export DEX=<DEX contract address>

# イーサをトークンとスワップするためにbuy関数を呼び出す
# 1イーサは10^18 Weiなので、これで1つの完全なトークンを購入する
cast send $DEX "buy()" --value 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# ERC20トークンのデプロイ先アドレスを取得する
# DEXコントラクトの作成中にデプロイされた
export TOKEN=$(cast call $DEX "token()(address)" --rpc-url $RPC_URL)

# トークンのapprove関数を呼び出す
# dexアドレスをspenderとして承認する
# そして、あなたのトークンをいくつ消費できるか
cast send $TOKEN "approve(address,uint256)" $DEX 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY
```

次に、sell関数が呼び出されたときに、呼び出し元のアドレスからコントラクトのアドレスへの送金が成功したかどうかを確認し、イーサを呼び出し元のアドレスに送り返します。イーサは、[Checks-Effects-Interactionsパターン](https://docs.soliditylang.org/en/latest/security-considerations.html#use-the-checks-effects-interactions-pattern)に従い、すべてのチェックと状態の変更が行われた後、最後に送信されます。最近のバージョンのSolidityでは`transfer`が非推奨となっているため、低レベルの`call`を使用して送信し、成功したことを確認します。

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

Foundryを使用した場合、スワップして戻す操作は次のようになります。

```sh
cast send $DEX "sell(uint256)" 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# 2番目のアカウントの残高を確認する
export ACCOUNT2=$(cast wallet address --private-key $ACCOUNT2_KEY)
cast call $TOKEN "balanceOf(address)(uint256)" $ACCOUNT2 --rpc-url $RPC_URL
cast balance $ACCOUNT2 --ether --rpc-url $RPC_URL
```

すべてが機能していれば、トランザクション内に2つのイベント（`Transfer`と`Sold`）が表示され、トークン残高とイーサ残高が更新されるはずです。

![トランザクション内の2つのイベント: TransferとSold](./transfer-and-sold-events.png)

<Divider />

このチュートリアルでは、ERC-20トークンの残高とアローワンスを確認する方法、およびインターフェースを使用してERC20スマート・コントラクトの`Transfer`と`TransferFrom`を呼び出す方法について説明しました。

DEXは、`transfer`および`transferFrom`によって返される`bool`をチェックすることに注意してください。実際に使用されている一部のトークンは標準に正確に従っておらず、何も返しません。コントラクトが任意のERC-20トークンで機能する必要がある場合は、OpenZeppelinの[SafeERC20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20)などのラッパーを使用してください。

トランザクションを作成したら、viemなどのJavaScriptライブラリを使用して、ABIがある限り、[トランザクションがブロックに含まれるのを待機](https://viem.sh/docs/actions/public/waitForTransactionReceipt)したり、トークンの送金やその他のイベントによって生成された[イベントをデコード](https://viem.sh/docs/contract/parseEventLogs)したりできます。[イベントを使用したスマート・コントラクトからのデータのログ記録](/developers/tutorials/logging-events-smart-contracts/)も参照してください。

チュートリアルの完全なコードは以下のとおりです。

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
