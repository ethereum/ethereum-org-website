---
title: "初めてのスマート・コントラクトのデプロイ"
description: "Remix上のシミュレートされたイーサリアムブロックチェーンに初めてのスマート・コントラクトをデプロイするための入門"
author: "jdourlens"
tags: ["スマート・コントラクト", "Remix", "Solidity", "デプロイ"]
skill: beginner
breadcrumb: "初めてのコントラクトのデプロイ"
lang: ja
published: 2020-04-03
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

イーサリアムブロックチェーン上で初めての[スマート・コントラクト](/developers/docs/smart-contracts/)を[デプロイ](/developers/docs/smart-contracts/deploying/)し、操作することに、あなたも私たちと同じようにワクワクしていることでしょう。

心配はいりません。これは初めてのスマート・コントラクトなので、ブラウザ内で実行されるシミュレートされたブロックチェーンにデプロイします。そのため、デプロイに費用はかからず、好きなだけ試すことができます。これは実際の[ネットワーク](/developers/docs/networks/)ではないため、そこでの操作が他の人と共有されることはありません。

## Writing our contract {#writing-our-contract}

最初のステップは、[Remixにアクセス](https://remix.ethereum.org/)して新しいファイルを作成することです。Remixインターフェースの左上部分で新しいファイルを追加し、任意のファイル名を入力します。

![Remixインターフェースでの新しいファイルの追加](./remix.png)

新しいファイルに、以下のコードを貼り付けます。

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Counter {

    // カウント数を保持するためのunsigned int型のパブリック変数
    uint256 public count = 0;

    // カウンターをインクリメントする関数
    function increment() public {
        count += 1;
    }

    // カウント値を取得するための不要なゲッター
    function getCount() public view returns (uint256) {
        return count;
    }

}
```

プログラミングに慣れている方なら、このプログラムが何をするのか簡単に推測できるでしょう。以下は行ごとの説明です。

- 4行目: `Counter`という名前のコントラクトを定義します。
- 7行目: コントラクトは、0から始まる`count`という名前の符号なし整数を1つ保存します。
- 10行目: 最初の関数はコントラクトの状態を変更し、変数`count`を`increment()`(インクリメント)します。
- 15行目: 2番目の関数は、スマート・コントラクトの外部から`count`変数の値を読み取るための単なるゲッターです。`count`変数をpublicとして定義したため、これは必須ではありませんが、例として示しています。

初めてのシンプルなスマート・コントラクトについては以上です。ご存知かもしれませんが、JavaやC++などのOOP(オブジェクト指向プログラミング)言語のクラスに似ています。それでは、コントラクトを動かしてみましょう。

## Deploying our contract {#deploying-our-contract}

初めてのスマート・コントラクトを作成したので、次はそれをブロックチェーンにデプロイして動かせるようにします。

[スマート・コントラクトをブロックチェーンにデプロイする](/developers/docs/smart-contracts/deploying/)とは、実際には、コンパイルされたスマート・コントラクトのコードを含むトランザクションを、受信者を指定せずに送信することです。

まず、左側のコンパイルアイコンをクリックして[コントラクトをコンパイル](/developers/docs/smart-contracts/compiling/)します。

![Remixツールバーのコンパイルアイコン](./remix-compile-button.png)

次に、コンパイルボタンをクリックします。

![Remix Solidityコンパイラのコンパイルボタン](./remix-compile.png)

「Auto compile」オプションを選択すると、テキストエディタで内容を保存したときに常にコントラクトがコンパイルされるようになります。

その後、「deploy and run transactions」画面に移動します。

![Remixツールバーのデプロイアイコン](./remix-deploy.png)

「deploy and run transactions」画面に移動したら、コントラクト名が表示されていることを再確認し、「Deploy」をクリックします。パネルの上部を見るとわかるように、現在の環境は「Remix VM」(その後にネットワークアップグレードの名前、例えば「Remix VM (Fusaka)」が続きます)です。これは、より速く、手数料なしでテストできるように、ブラウザ内でシミュレートされたブロックチェーン上でスマート・コントラクトをデプロイし、操作することを意味します。テストネットなどの実際のネットワークにデプロイするには、ブラウザウォレットなど、別の環境を選択します。

![Remix Solidityコンパイラのデプロイボタン](./remix-deploy-button.png)

「Deploy」ボタンをクリックすると、下部にコントラクトが表示されます。左側の矢印をクリックして展開し、コントラクトの内容を確認します。ここには、変数`count`、`increment()`関数、およびゲッター`getCount()`があります。

`count`または`getCount`ボタンをクリックすると、実際にコントラクトの`count`変数の内容を取得して表示します。まだ`increment`関数を呼び出していないため、0が表示されるはずです。

![Remix Solidityコンパイラの関数ボタン](./remix-function-button.png)

それでは、ボタンをクリックして`increment`関数を呼び出してみましょう。ウィンドウの下部に、実行されたトランザクションのログが表示されます。`increment`ボタンの代わりにデータを取得するボタンを押したときとは、ログが異なることがわかるでしょう。これは、ブロックチェーン上のデータを読み取る際には、トランザクション(書き込み)や手数料が必要ないためです。ブロックチェーンの状態を変更する場合にのみ、トランザクションを作成する必要があります。

![トランザクションのログ](./transaction-log.png)

インクリメントボタンを押して`increment()`関数を呼び出すトランザクションを生成した後、countまたはgetCountボタンを再度クリックすると、count変数が0より大きくなった、新しく更新されたスマート・コントラクトの状態を読み取ることができます。

![新しく更新されたスマート・コントラクトの状態](./updated-state.png)

次のチュートリアルでは、[スマート・コントラクトにイベントを追加する方法](/developers/tutorials/logging-events-smart-contracts/)について説明します。イベントのログ記録は、スマート・コントラクトをデバッグし、関数を呼び出している間に何が起こっているかを理解するための便利な方法です。
