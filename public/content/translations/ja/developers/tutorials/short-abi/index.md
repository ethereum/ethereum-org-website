---
title: "コールデータ最適化のための短いABI"
description: "オプティミスティック・ロールアップ向けのスマートコントラクトの最適化"
author: "オリ・ポメランツ"
lang: ja
tags: ["レイヤー2"]
skill: intermediate
breadcrumb: "短いABI"
published: 2022-04-01
---

## はじめに {#introduction}

この記事では、[オプティミスティック・ロールアップ](/developers/docs/scaling/optimistic-rollups)、そこでのトランザクションのコスト、そしてその異なるコスト構造がイーサリアム・メインネットとは異なる最適化をどのように要求するかについて学びます。
また、この最適化を実装する方法についても学びます。

### 情報開示 {#full-disclosure}

私は[オプティミズム](https://www.optimism.io/)のフルタイム従業員であるため、この記事の例はオプティミズム上で実行されます。
しかし、ここで説明する手法は他のロールアップでも同様に機能するはずです。

### 用語 {#terminology}

ロールアップについて議論する際、「レイヤー1 (L1)」という用語は、本番のイーサリアム・ネットワークであるメインネットを指すために使用されます。
「レイヤー2 (L2)」という用語は、セキュリティをL1に依存しつつ、処理の大部分をオフチェーンで行うロールアップやその他のシステムを指すために使用されます。

## L2トランザクションのコストをさらに削減するにはどうすればよいか？ {#how-can-we-further-reduce-the-cost-of-l2-transactions}

[オプティミスティック・ロールアップ](/developers/docs/scaling/optimistic-rollups)は、誰もが履歴をたどって現在の状態が正しいことを検証できるように、すべての過去のトランザクションの記録を保存する必要があります。
この記事が書かれた時点では、イーサリアム・メインネットにデータを取り込む最も安価な方法は、コールデータとして書き込むことでした。
このソリューションは、[Optimism](https://docs.optimism.io/op-stack/protocol/overview)と[Arbitrum](https://docs.arbitrum.io/welcome/arbitrum-gentle-introduction)の両方で採用されました。
デンクン・アップグレード（2024年3月）以降、ロールアップはこのデータを代わりに[ブロブ](/roadmap/danksharding/)に投稿できるようになり、はるかに安価になりました。

### L2トランザクションのコスト {#cost-of-l2-transactions}

L2トランザクションのコストは、次の2つの要素で構成されています。

1. L2での処理（通常は非常に安価）
2. L1でのストレージ（メインネットのガスコストに連動）

私が2022年にこの記事を書いたとき、OptimismでのL2ガスのコストは0.001 [Gwei](/developers/docs/gas/#what-is-gas)でした。
一方、L1ガスのコストは約40 Gweiでした。

コールデータの1バイトは、4ガス（ゼロの場合）または16ガス（その他の値の場合）のコストがかかります。
EVMで最もコストのかかる操作の1つは、ストレージへの書き込みです。
L2で32バイトのワードをストレージに書き込む最大コストは22100ガスです。当時はこれが22.1 Gweiでした。
したがって、コールデータのゼロバイトを1つでも節約できれば、約200バイトをストレージに書き込んでもお釣りがくる計算になります。

#### 2024年におけるL2コストの変化 {#how-l2-costs-changed-in-2024}

OP Stackの[L1データ手数料](https://docs.optimism.io/op-stack/transactions/fees#l1-data-fee)の計算式は、この記事が書かれてから2回変更されました。

- [Ecotoneアップグレード](https://docs.optimism.io/op-stack/transactions/fees#ecotone)（2024年3月）により、OP Stackチェーンはトランザクションデータをブロブに投稿するようになりました。ブロブの価格は、別の（そして通常ははるかに低い）ブロブ基本料金によって決定されます。
- [Fjordアップグレード](https://docs.optimism.io/op-stack/transactions/fees#fjord)（2024年7月）により、L1データ手数料は[FastLZ](https://github.com/ariya/FastLZ)圧縮後のトランザクションサイズの推定値に基づいて計算されるようになり、トランザクションあたり最小100バイトとなりました（[仕様を参照](https://specs.optimism.io/protocol/fjord/exec-engine.html)）。

これにより、この記事の残りの部分における分析は、次の3つの点で変わります。

1. ゼロバイトは圧縮率が高いため、ほぼ無料になります。
   以下の1バイトあたり4ガスおよび16ガスという数値は、L1コールデータのコストであり、現在のOP Stackチェーンでトランザクションデータに対して支払うコストではありません。
2. 最小値である100バイトを下回る場合、コールデータを短くしてもコストは節約できません。
   たとえば、2026年10月のOP Mainnetでは、標準的なERC-20の`transfer`（68バイトのコールデータ）と、この記事で紹介する23バイトの短いバージョンは、まったく同じL1データ手数料（最小値である約1 Gwei（10<sup>-9</sup> ETH））を支払うことになります。
3. ブロブのスペースは安価であるため、現在ではL2の実行手数料がL1のデータ手数料を上回ることがよくあります。
   L2のガス価格が0.001 Gweiの場合、1000ガスのコストは1 Gweiとなり、L1データ手数料全体と同じになります。そのため、プロキシ・コントラクトを経由するための追加の実行ガスは、節約できるバイト数よりも高くつく可能性があります。

原則は依然として有効です。圧縮後のバイト数が少ないほど、L1データ手数料は低くなります。
短いABIは、圧縮しにくいデータが大量に含まれるトランザクションや、L1データが高価なチェーンまたは時期に最も意味を持ちます。
特定のトランザクションがいくら支払うかを確認するには、未署名のトランザクションを使用して[`GasPriceOracle`の事前デプロイ](https://specs.optimism.io/protocol/predeploys.html#gaspriceoracle)で`getL1Fee`を呼び出します。
たとえば、[Foundry](https://getfoundry.sh/introduction/installation/)の`cast`を使用する場合は次のようになります。

```sh
TX=$(cast mktx --raw-unsigned --from <your address> --chain 10 --nonce 0 --gas-limit 100000 \
  --priority-gas-price 1000000 --gas-price 1000000 <destination address> <calldata>)
cast call 0x420000000000000000000000000000000000000F "getL1Fee(bytes)(uint256)" $TX --rpc-url https://mainnet.optimism.io
```

結果はWeiで表示されます。

### ABI {#the-abi}

トランザクションの大部分は、外部所有アカウントからコントラクトにアクセスします。
ほとんどのコントラクトはSolidityで書かれており、[アプリケーション・バイナリ・インターフェース (ABI)](https://docs.soliditylang.org/en/latest/abi-spec.html#formal-specification-of-the-encoding)に従ってデータフィールドを解釈します。

しかし、ABIはL1向けに設計されたものであり、L1ではコールデータの1バイトのコストが約4回の算術演算と同じです。一方、L2では（2022年の価格で）コールデータの1バイトのコストが1000回以上の算術演算に相当します。
コールデータは次のように分割されます。

| セクション | 長さ | バイト | 無駄なバイト | 無駄なガス | 必要なバイト | 必要なガス |
| ------------------- | -----: | ----: | -----------: | ---------: | --------------: | ------------: |
| 関数セレクタ |      4 |   0-3 |            3 |         48 |               1 |            16 |
| ゼロ |     12 |  4-15 |           12 |         48 |               0 |             0 |
| 宛先アドレス |     20 | 16-35 |            0 |          0 |              20 |           320 |
| 金額 |     32 | 36-67 |           17 |         68 |              15 |           240 |
| 合計 |     68 |       |              |        164 |                 |           576 |

説明：

- **関数セレクタ**: コントラクトの関数は256個未満であるため、1バイトで区別できます。
  これらのバイトは通常ゼロではないため、[16ガスのコストがかかります](https://eips.ethereum.org/EIPS/eip-2028)。
- **ゼロ**: 20バイトのアドレスを保持するのに32バイトのワードは必要ないため、これらのバイトは常にゼロになります。
  ゼロを保持するバイトには4ガスのコストがかかります（[イエロー・ペーパー](https://ethereum.github.io/yellowpaper/paper.pdf)の付録G、27ページの`G`<sub>`txdatazero`</sub>の値を参照）。
- **金額**: このコントラクトで`decimals`が18（通常の値）であり、送金するトークンの最大量が10<sup>18</sup>であると仮定すると、最大量は10<sup>36</sup>になります。
  256<sup>15</sup> &gt; 10<sup>36</sup>であるため、15バイトで十分です。

L1での164ガスの無駄は通常無視できます。トランザクションには少なくとも[21,000ガス](https://yakkomajuri.medium.com/blockchain-definition-of-the-week-ethereum-gas-2f976af774ed)のコストがかかるため、0.8%の追加は問題になりません。
しかし、2022年のL2では状況が異なりました。トランザクションのコストのほぼすべてがL1への書き込みでした。
トランザクションのコールデータに加えて、109バイトのトランザクションヘッダー（宛先アドレス、署名など）があります。
したがって、合計コストは`109*16+576+164=2484`となり、そのうちの約6.6%を無駄にしていることになります。

## 宛先を制御できない場合のコスト削減 {#reducing-costs-when-you-dont-control-the-destination}

宛先コントラクトを制御できないと仮定しても、[これ](https://github.com/qbzzt/ethereum.org-20220330-shortABI)に似たソリューションを使用できます。

これを実行するには、[Node.js](https://nodejs.org/)とgitが必要です。

```sh
git clone https://github.com/qbzzt/ethereum.org-20220330-shortABI.git
cd ethereum.org-20220330-shortABI
npm install
npx hardhat test
```

テストではコントラクトをHardhatの組み込みローカルネットワークにデプロイするため、ETHは必要ありません。
リポジトリはHardhat 2.9を使用しているため、現在のバージョンのNode.jsではNode.jsのバージョンがサポートされていないという警告が出ますが、テストは引き続きパスします。

関連するファイルを見ていきましょう。

### Token.sol {#token-sol}

[これが宛先コントラクトです](https://github.com/qbzzt/ethereum.org-20220330-shortABI/blob/master/contracts/Token.sol)。
これは標準的なERC-20コントラクトであり、1つの追加機能があります。
この`faucet`関数を使用すると、どのユーザーでも使用するためのトークンを取得できます。
本番環境のERC-20コントラクトでは使い物にならなくなりますが、テストを容易にするためだけにERC-20が存在する場合は便利です。

```solidity
    /**
     * @dev 呼び出し元に遊ぶための1000トークンを与えます
     */
    function faucet() external {
        _mint(msg.sender, 1000);
    }   // function faucet
```

### CalldataInterpreter.sol {#calldatainterpreter-sol}

[これは、トランザクションがより短いコールデータで呼び出すことを想定しているコントラクトです](https://github.com/qbzzt/ethereum.org-20220330-shortABI/blob/master/contracts/CalldataInterpreter.sol)。
1行ずつ見ていきましょう。

```solidity
//SPDX-License-Identifier: Unlicense
pragma solidity ^0.8.0;


import { OrisUselessToken } from "./Token.sol";
```

トークン関数をどのように呼び出すかを知る必要があります。

```solidity
contract CalldataInterpreter {

    OrisUselessToken public immutable token;
```

プロキシの対象となるトークンのアドレスです。

```solidity

    /**
     * @dev トークンアドレスを指定する
     * @param tokenAddr_ ERC-20コントラクトアドレス
     */
    constructor(
        address tokenAddr_
    )  {
        token = OrisUselessToken(tokenAddr_);
    }   // コンストラクタ
```

指定する必要があるパラメータはトークンのアドレスのみです。

```solidity
    function calldataVal(uint startByte, uint length)
        private pure returns (uint) {
```

コールデータから値を読み取ります。

```solidity
        uint _retVal;

        require(length < 0x21,
            "calldataVal length limit is 32 bytes");

        require(length + startByte <= msg.data.length,
            "calldataVal trying to read beyond calldatasize");
```

1つの32バイト（256ビット）のワードをメモリにロードし、目的のフィールドの一部ではないバイトを削除します。
このアルゴリズムは32バイトより長い値には機能せず、もちろんコールデータの末尾を超えて読み取ることはできません。
L1ではガスを節約するためにこれらのテストをスキップする必要があるかもしれませんが、L2ではガスが非常に安価であるため、考えられるあらゆる健全性チェックを有効にすることができます。

```solidity
        assembly {
            _retVal := calldataload(startByte)
        }
```

`fallback()`への呼び出しからデータをコピーすることもできましたが（以下を参照）、EVMのアセンブリ言語である[Yul](https://docs.soliditylang.org/en/v0.8.12/yul.html)を使用する方が簡単です。

ここでは、[CALLDATALOADオペコード](https://www.evm.codes/#35)を使用して、バイト`startByte`から`startByte+31`をスタックに読み込みます。
一般的に、Yulにおけるオペコードの構文は`<opcode name>(<first stack value, if any>,<second stack value, if any>...)`です。

```solidity

        _retVal = _retVal >> (256-length*8);
```

最上位の`length`バイトのみがフィールドの一部であるため、[右シフト](https://en.wikipedia.org/wiki/Logical_shift)して他の値を取り除きます。
これには、値をフィールドの右側に移動させるという追加の利点があるため、値に256<sup>何か</sup>を掛けたものではなく、値そのものになります。

```solidity

        return _retVal;
    }


    fallback() external {
```

Solidityコントラクトへの呼び出しがどの関数シグネチャとも一致しない場合、[`fallback()`関数](https://docs.soliditylang.org/en/v0.8.12/contracts.html#fallback-function)が呼び出されます（存在すると仮定した場合）。
`CalldataInterpreter`の場合、他の`external`関数や`public`関数がないため、<em>あらゆる</em>呼び出しがここに到達します。

```solidity
        uint _func;

        _func = calldataVal(0, 1);
```

コールデータの最初のバイトを読み取ります。これにより、関数がわかります。
ここで関数が利用できない理由は2つあります。

1. `pure`または`view`である関数は、状態を変更せず、（オフチェーンで呼び出された場合）ガスのコストがかかりません。
   これらのガスコストを削減しようとすることは無意味です。
2. [`msg.sender`](https://docs.soliditylang.org/en/v0.8.12/units-and-global-variables.html#block-and-transaction-properties)に依存する関数。
   `msg.sender`の値は、呼び出し元ではなく`CalldataInterpreter`のアドレスになります。

残念ながら、[ERC-20の仕様を見ると](https://eips.ethereum.org/EIPS/eip-20)、標準関数は`transfer`の1つしか残りません（`transferFrom`を呼び出すことができるため）。
テストトークンには`faucet`もありますが、呼び出し元にトークンを送金し返すことができるため、これをサポートできます。

```solidity

        // 次を使用してトークンの状態変更メソッドを呼び出す
        // コールデータからの情報

        // フォーセット
        if (_func == 1) {
```

`faucet()`への呼び出し。パラメータはありません。

```solidity
            token.faucet();
            token.transfer(msg.sender,
                token.balanceOf(address(this)));
        }
```

`token.faucet()`を呼び出した後、トークンを取得します。しかし、プロキシ・コントラクトとして、私たちはトークンを**必要**としません。
私たちを呼び出したEOA（外部所有アカウント）またはコントラクトが必要としています。
そのため、すべてのトークンを呼び出し元に送金します。

```solidity
        // 送金（そのためのアローワンスがあると仮定する）
        if (_func == 2) {
```

トークンの送金には、宛先アドレスと金額の2つのパラメータが必要です。

```solidity
            token.transferFrom(
                msg.sender,
```

呼び出し元が所有するトークンのみを送金できるようにします。

```solidity
                address(uint160(calldataVal(1, 20))),
```

宛先アドレスはバイト#1から始まります（バイト#0は関数です）。
アドレスとして、長さは20バイトです。

```solidity
                calldataVal(21, 2)
```

この特定のコントラクトでは、誰かが送金したいと思うトークンの最大数が2バイト（65536未満）に収まると仮定しています。

```solidity
            );
        }
```

全体として、送金には23バイトのコールデータが必要です。

| セクション | 長さ | バイト |
| ------------------- | -----: | ----: |
| 関数セレクタ |      1 |     0 |
| 宛先アドレス |     20 |  1-20 |
| 金額 |      2 | 21-22 |

```solidity
    }   // fallback

}       // コントラクト CalldataInterpreter
```

### test.js {#test-js}

[このJavaScriptの単体テスト](https://github.com/qbzzt/ethereum.org-20220330-shortABI/blob/master/test/test.js)は、このメカニズムの使用方法（および正しく機能することの検証方法）を示しています。
[chai](https://www.chaijs.com/)と[ethers](https://docs.ethers.org/v5/)を理解していると仮定し、コントラクトに特に関連する部分のみを説明します。

```js
const { expect } = require("chai");

describe("CalldataInterpreter", function () {
  it("Should let us use tokens", async function () {
    const Token = await ethers.getContractFactory("OrisUselessToken")
    const token = await Token.deploy()
    await token.deployed()
    console.log("Token addr:", token.address)

    const Cdi = await ethers.getContractFactory("CalldataInterpreter")
    const cdi = await Cdi.deploy(token.address)
    await cdi.deployed()
    console.log("CalldataInterpreter addr:", cdi.address)

    const signer = await ethers.getSigner()
```

両方のコントラクトをデプロイすることから始めます。

```javascript
    // 遊ぶためのトークンを取得します
    const faucetTx = {
```

ABIに従っていないため、トランザクションを作成するために通常使用する高レベルの関数（`token.faucet()`など）を使用することはできません。
代わりに、自分でトランザクションを構築して送信する必要があります。

```javascript
      to: cdi.address,
      data: "0x01"
```

トランザクションに提供する必要があるパラメータは2つあります。

1. `to`、宛先アドレス。
   これはコールデータ・インタープリター・コントラクトです。
2. `data`、送信するコールデータ。
   フォーセット呼び出しの場合、データは1バイトの`0x01`です。

```javascript

    }
    await (await signer.sendTransaction(faucetTx)).wait()
```

すでに宛先（`faucetTx.to`）を指定しており、トランザクションに署名する必要があるため、[署名者の`sendTransaction`メソッド](https://docs.ethers.org/v5/api/signer/#Signer-sendTransaction)を呼び出します。

```javascript
// faucetがトークンを正しく提供するか確認します
expect(await token.balanceOf(signer.address)).to.equal(1000)
```

ここで残高を検証します。
`view`関数でガスを節約する必要はないため、通常通り実行します。

```javascript
// CDIにアローワンスを与えます（承認はプロキシできません）
const approveTX = await token.approve(cdi.address, 10000)
await approveTX.wait()
expect(await token.allowance(signer.address, cdi.address)).to.equal(10000)
```

送金できるように、コールデータ・インタープリターにアローワンスを与えます。

```javascript
// トークンを送金します
const destAddr = "0xf5a6ead936fb47f342bb63e676479bddf26ebe1d"
const transferTx = {
  to: cdi.address,
  data: "0x02" + destAddr.slice(2, 42) + "0100",
}
```

送金トランザクションを作成します。最初のバイトは「0x02」で、その後に宛先アドレス、最後に金額（0x0100、10進数で256）が続きます。

```javascript
    await (await signer.sendTransaction(transferTx)).wait()

    // トークンが256個減っていることを確認します
    expect (await token.balanceOf(signer.address)).to.equal(1000-256)

    // そして宛先がそれらを受け取ったことを確認します
    expect (await token.balanceOf(destAddr)).to.equal(256)
  })    // it
})      // describe
```

## 宛先コントラクトを制御できる場合のコスト削減 {#reducing-the-cost-when-you-do-control-the-destination-contract}

宛先コントラクトを制御できる場合は、コールデータ・インタープリターを信頼しているため、`msg.sender`のチェックをバイパスする関数を作成できます。
[これがどのように機能するかの例は、こちらの`control-contract`ブランチで確認できます](https://github.com/qbzzt/ethereum.org-20220330-shortABI/tree/control-contract)。
これを実行するには、先ほどクローンしたリポジトリでそのブランチに切り替え、テストを再度実行します。

```sh
git checkout control-contract
npx hardhat test
```

コントラクトが外部トランザクションにのみ応答する場合であれば、1つのコントラクトを持つだけで済むかもしれません。
しかし、それでは[コンポーザビリティ](/developers/docs/smart-contracts/composability/)が損なわれます。
通常のERC-20呼び出しに応答するコントラクトと、短いコールデータを持つトランザクションに応答する別のコントラクトを用意する方がはるかに優れています。

### Token.sol {#token-sol-2}

この例では、`Token.sol`を変更できます。
これにより、プロキシのみが呼び出すことができるいくつかの関数を持つことができます。
新しい部分は次のとおりです。

```solidity
    // CalldataInterpreterのアドレスを指定できる唯一のアドレス
    address owner;

    // CalldataInterpreterのアドレス
    address proxy = address(0);
```

ERC-20コントラクトは、承認されたプロキシのIDを知る必要があります。
しかし、まだ値がわからないため、コンストラクタでこの変数を設定することはできません。
プロキシはコンストラクタでトークンのアドレスを期待するため、このコントラクトが最初にインスタンス化されます。

```solidity
    /**
     * @dev ERC-20のコンストラクタを呼び出します。
     */
    constructor(
    ) ERC20("Oris useless token-2", "OUT-2") {
        owner = msg.sender;
    }
```

作成者のアドレス（`owner`と呼ばれる）は、プロキシを設定できる唯一のアドレスであるため、ここに保存されます。

```solidity
    /**
     * @dev プロキシ（CalldataInterpreter）のアドレスを設定します。
     * オーナーによって1回だけ呼び出すことができます
     */
    function setProxy(address _proxy) external {
        require(msg.sender == owner, "Can only be called by owner");
        require(proxy == address(0), "Proxy is already set");

        proxy = _proxy;
    }    // function setProxy
```

プロキシはセキュリティチェックをバイパスできるため、特権アクセスを持ちます。
プロキシを信頼できるようにするために、`owner`のみがこの関数を呼び出せるようにし、しかも1回だけにします。
`proxy`が実際の値（ゼロではない）を持つと、その値は変更できないため、所有者が悪意を持ったり、ニーモニックが漏洩したりしても、安全です。

```solidity
    /**
     * @dev 一部の関数はプロキシによってのみ呼び出すことができます。
     */
    modifier onlyProxy {
```

これは[`modifier`関数](https://www.tutorialspoint.com/solidity/solidity_function_modifiers.htm)であり、他の関数の動作を変更します。

```solidity
      require(msg.sender == proxy);
```

まず、プロキシから呼び出されたこと、そして他の誰からも呼び出されていないことを検証します。
そうでない場合は、`revert`します。

```solidity
      _;
    }
```

そうであれば、変更する関数を実行します。

```solidity
   /* プロキシが実際にアカウントのプロキシとして機能できるようにする関数 */

    function transferProxy(address from, address to, uint256 amount)
        public virtual onlyProxy() returns (bool)
    {
        _transfer(from, to, amount);
        return true;
    }

    function approveProxy(address from, address spender, uint256 amount)
        public virtual onlyProxy() returns (bool)
    {
        _approve(from, spender, amount);
        return true;
    }

    function transferFromProxy(
        address spender,
        address from,
        address to,
        uint256 amount
    ) public virtual onlyProxy() returns (bool)
    {
        _spendAllowance(from, spender, amount);
        _transfer(from, to, amount);
        return true;
    }
```

これらは、通常、トークンを送金したりアローワンスを承認したりするエンティティから直接メッセージが来ることを必要とする3つの操作です。
ここでは、これらの操作のプロキシバージョンを用意しています。これは次のことを行います。

1. `onlyProxy()`によって変更され、他の誰もそれらを制御できないようにします。
2. 通常は`msg.sender`となるアドレスを、追加のパラメータとして取得します。

### CalldataInterpreter.sol {#calldatainterpreter-sol-2}

コールデータ・インタープリターは、プロキシされた関数が`msg.sender`パラメータを受け取り、`transfer`のアローワンスが不要であることを除いて、上記のものとほぼ同じです。

```solidity
        // 送金（アローワンスは不要です）
        if (_func == 2) {
            token.transferProxy(
                msg.sender,
                address(uint160(calldataVal(1, 20))),
                calldataVal(21, 2)
            );
        }

        // approve
        if (_func == 3) {
            token.approveProxy(
                msg.sender,
                address(uint160(calldataVal(1, 20))),
                calldataVal(21, 2)
            );
        }

        // transferFrom
        if (_func == 4) {
            token.transferFromProxy(
                msg.sender,
                address(uint160(calldataVal( 1, 20))),
                address(uint160(calldataVal(21, 20))),
                calldataVal(41, 2)
            );
        }
```

### Test.js {#test-js-2}

以前のテストコードと今回のテストコードの間には、いくつかの変更点があります。

```js
const Cdi = await ethers.getContractFactory("CalldataInterpreter")
const cdi = await Cdi.deploy(token.address)
await cdi.deployed()
await token.setProxy(cdi.address)
```

どのプロキシを信頼するかをERC-20コントラクトに伝える必要があります。

```js
console.log("CalldataInterpreter addr:", cdi.address)

// アローワンスを検証するために2つの署名者が必要です
const signers = await ethers.getSigners()
const signer = signers[0]
const poorSigner = signers[1]
```

`approve()`と`transferFrom()`をチェックするには、2番目の署名者が必要です。
トークンを一切受け取らないため、これを`poorSigner`と呼びます（もちろん、ETHを持っている必要はあります）。

```js
// トークンを送金します
const destAddr = "0xf5a6ead936fb47f342bb63e676479bddf26ebe1d"
const transferTx = {
  to: cdi.address,
  data: "0x02" + destAddr.slice(2, 42) + "0100",
}
await (await signer.sendTransaction(transferTx)).wait()
```

ERC-20コントラクトはプロキシ（`cdi`）を信頼しているため、送金を中継するためのアローワンスは必要ありません。

```js
// 承認とtransferFrom
const approveTx = {
  to: cdi.address,
  data: "0x03" + poorSigner.address.slice(2, 42) + "00FF",
}
await (await signer.sendTransaction(approveTx)).wait()

const destAddr2 = "0xE1165C689C0c3e9642cA7606F5287e708d846206"

const transferFromTx = {
  to: cdi.address,
  data: "0x04" + signer.address.slice(2, 42) + destAddr2.slice(2, 42) + "00FF",
}
await (await poorSigner.sendTransaction(transferFromTx)).wait()

// approve / transferFrom の組み合わせが正しく行われたか確認します
expect(await token.balanceOf(destAddr2)).to.equal(255)
```

2つの新しい関数をテストします。
`transferFromTx`には、アローワンスの付与者と受信者の2つのアドレスパラメータが必要であることに注意してください。

## まとめ {#conclusion}

[Optimism](https://docs.optimism.io/op-stack/transactions/fees#fjord)と[Arbitrum](https://docs.arbitrum.io/how-arbitrum-works/deep-dives/gas-and-fees)は現在、トランザクションのコストを削減するために、L1に書き込むデータを圧縮し、圧縮後のサイズに基づいて各トランザクションに課金しています。
しかし、汎用的なソリューションを模索するインフラストラクチャ・プロバイダーとして、私たちの能力には限界があります。
dapp開発者であるあなたはアプリケーション固有の知識を持っているため、私たちが汎用的なソリューションで行うよりもはるかにうまくコールデータを最適化できます。
この記事が、あなたのニーズに合った理想的なソリューションを見つけるのに役立つことを願っています。

[私の他の記事はこちらをご覧ください](https://cryptodocguy.pro/)。

