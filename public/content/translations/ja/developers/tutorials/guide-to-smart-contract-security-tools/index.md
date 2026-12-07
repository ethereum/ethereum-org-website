---
title: "スマート・コントラクトのセキュリティツールのガイド"
description: "3つの異なるテストおよびプログラム分析手法の概要"
author: "Trailofbits"
lang: ja
tags: ["Solidity", "スマート・コントラクト", "セキュリティ"]
skill: intermediate
breadcrumb: "セキュリティツール"
published: 2020-09-07
source: Building secure contracts
sourceUrl: https://github.com/crytic/building-secure-contracts/tree/master/program-analysis
---

ここでは、3つの特徴的なテストおよびプログラム分析手法を使用します。

- **[Slither](/developers/tutorials/how-to-use-slither-to-find-smart-contract-bugs/)を使用した静的分析。** プログラムのすべてのパスが近似され、さまざまなプログラム表現（制御フローグラフなど）を通じて同時に分析されます。
- **[Echidna](/developers/tutorials/how-to-use-echidna-to-test-smart-contracts/)**（または同じチームによる新しいファザーである[Medusa](https://github.com/crytic/medusa)）**を使用したファジング。** コードは、トランザクションの疑似乱数生成によって実行されます。ファザーは、特定のプロパティに違反するトランザクションのシーケンスを見つけようとします。
- **[hevm](https://hevm.dev/)を使用したシンボリック実行。** 形式的検証手法の1つで、各実行パスを数式に変換し、その上で制約をチェックできます。hevmはFoundryのテストをシンボリックに実行でき、Echidnaは`verification`[テストモード](https://github.com/crytic/echidna#testing-modes)でこれを使用します。

各手法には利点と落とし穴があり、[特定のケース](#determining-security-properties)で役立ちます。

| 手法 | ツール | 用途 | 速度 | 見逃されるバグ | 誤報 |
| ------------------ | --------- | ----------------------------- | ------- | ----------- | ------------ |
| 静的分析 | Slither | CLIおよびスクリプト | 数秒 | 中 | 低 |
| ファジング | Echidna | Solidityのプロパティ | 数分 | 低 | なし |
| シンボリック実行 | hevm | Solidityのプロパティおよびテスト | 数時間 | なし\* | なし |

\* タイムアウトせずにすべてのパスが探索された場合

<strong>Slither</strong>は数秒でコントラクトを分析しますが、静的分析は誤報につながる可能性があり、複雑なチェック（算術チェックなど）には適していません。組み込みの検出器にボタン1つでアクセスするにはCLI経由で、ユーザー定義のチェックにはAPI経由でSlitherを実行します。

<strong>Echidna</strong>は数分間実行する必要があり、真陽性のみを生成します。Echidnaは、Solidityで記述されたユーザー提供のセキュリティプロパティをチェックします。ランダムな探索に基づいているため、バグを見逃す可能性があります。

hevmを使用した**シンボリック実行**は、「最も重い」分析を実行します。Echidnaと同様に、ユーザー提供のプロパティをチェックします。実行にはより多くの時間が必要であり、複雑なコードではタイムアウトしたり、決定的な結果が返されなかったりする可能性がありますが、完了するとプロパティの妥当性を証明でき、誤報を報告することはありません。Solidityコンパイラに組み込まれている[SMTChecker](https://docs.soliditylang.org/en/latest/smtchecker.html)は、`assert`ステートメントをチェックするためのもう1つの形式的検証オプションです。

## 推奨されるワークフロー {#suggested-workflow}

Slitherの組み込み検出器から始めて、単純なバグが現在存在しないこと、または後で導入されないことを確認します。Slitherを使用して、継承、変数の依存関係、および構造上の問題に関連するプロパティをチェックします。コードベースが大きくなるにつれて、Echidnaを使用して状態マシンのより複雑なプロパティをテストします。再びSlitherを使用して、関数がオーバーライドされるのを防ぐなど、Solidityでは利用できない保護のためのカスタムチェックを開発します。最後に、シンボリック実行を使用して、算術演算などの重要なセキュリティプロパティのターゲットを絞った検証を実行します。

- SlitherのCLIを使用して、一般的な問題を検出する
- Echidnaを使用して、コントラクトの高度なセキュリティプロパティをテストする
- Slitherを使用して、カスタムの静的チェックを記述する
- 重要なセキュリティプロパティの詳細な保証が必要になったら、hevmを使用する

**単体テストに関する注意**。高品質のソフトウェアを構築するには、単体テストが必要です。ただし、これらの手法はセキュリティの欠陥を見つけるのに最適ではありません。これらは通常、コードの肯定的な動作（つまり、コードが通常のコンテキストで期待どおりに機能すること）をテストするために使用されますが、セキュリティの欠陥は、開発者が考慮しなかったエッジケースに存在する傾向があります。数十のスマート・コントラクトのセキュリティレビューの調査では、クライアントのコードで見つかった[セキュリティの欠陥の数や重大度に単体テストのカバレッジは影響しませんでした](https://blog.trailofbits.com/2019/08/08/246-findings-from-our-smart-contract-audits-an-executive-summary/)。

## セキュリティプロパティの決定 {#determining-security-properties}

コードを効果的にテストおよび検証するには、注意が必要な領域を特定する必要があります。セキュリティに費やせるリソースは限られているため、労力を最適化するには、コードベースの脆弱な部分や価値の高い部分をスコープすることが重要です。脅威モデリングが役立ちます。以下のレビューを検討してください。

- [迅速なリスク評価 (Rapid Risk Assessments)](https://infosec.mozilla.org/guidelines/risk/rapid_risk_assessment.html)（時間が限られている場合に推奨されるアプローチ）
- [データ中心システムの脅威モデリングガイド](https://csrc.nist.gov/pubs/sp/800/154/ipd)（別名 NIST 800-154）
- [Shostackの脅威モデリング](https://www.amazon.com/Threat-Modeling-Designing-Adam-Shostack/dp/1118809998)
- [STRIDE](<https://wikipedia.org/wiki/STRIDE_(security)>) / [DREAD](<https://wikipedia.org/wiki/DREAD_(risk_assessment_model)>)
- [PASTA](https://wikipedia.org/wiki/Threat_model#P.A.S.T.A.)
- [アサーションの使用](https://blog.regehr.org/archives/1091)

### コンポーネント {#components}

何をチェックしたいかを知ることも、適切なツールを選択するのに役立ちます。

スマート・コントラクトに頻繁に関連する幅広い領域には、次のものがあります。

- **状態マシン。** ほとんどのコントラクトは状態マシンとして表現できます。（1）無効な状態に到達できないこと、（2）状態が有効な場合は到達できること、（3）コントラクトをトラップする状態がないことを確認することを検討してください。

  - Echidna（またはMedusa）は、状態マシンの仕様をテストするのに適したツールです。その後、hevmは最も重要な遷移を検証できます。

- **アクセス制御。** システムに特権ユーザー（所有者、コントローラーなど）がいる場合は、（1）各ユーザーが許可されたアクションのみを実行できること、および（2）どのユーザーもより特権のあるユーザーからのアクションをブロックできないことを確認する必要があります。

  - Slither、Echidna、およびhevmは、正しいアクセス制御をチェックできます。たとえば、Slitherは、ホワイトリストに登録された関数のみにonlyOwner修飾子がないことをチェックできます。Echidnaとhevmは、コントラクトが特定の状態に達した場合にのみ付与される権限など、より複雑なアクセス制御に役立ちます。

- **算術演算。** 算術演算の健全性をチェックすることは重要です。Solidity 0.8.0以降、算術演算は[デフォルトでチェックされ](https://docs.soliditylang.org/en/latest/control-structures.html#checked-or-unchecked-arithmetic)、オーバーフロー/アンダーフロー時にリバートされますが、それでもすべての`unchecked`ブロックを確認し、丸めの問題、精度の低下、コントラクトをトラップする欠陥など、他の算術上の欠陥を考慮する必要があります。

  - ここでは、hevmを使用したシンボリック実行が最適な選択です。算術演算がSMTソルバーの範囲外である場合は、Echidnaを使用できます。

- **継承の正確性。** Solidityのコントラクトは多重継承に大きく依存しています。シャドウイング関数に`super`呼び出しがない、C3線形化の順序が誤って解釈されるなどの間違いが簡単に導入される可能性があります。

  - Slitherは、これらの問題の検出を確実にするためのツールです。

- **外部との相互作用。** コントラクトは相互に作用し、一部の外部コントラクトは信頼すべきではありません。たとえば、コントラクトが外部のオラクルに依存している場合、利用可能なオラクルの半分が侵害されても安全なままでしょうか？

  - Echidnaとhevmは、コントラクトとの外部との相互作用をテストするための最適な選択肢です。信頼できない外部コントラクトの代わりとして、モックコントラクトを使用します。

- **標準への準拠。** イーサリアムの標準（ERC-20など）には、設計上の欠陥の歴史があります。構築の基盤としている標準の制限に注意してください。
  - Slither、Echidna、およびhevmは、特定の標準からの逸脱を検出するのに役立ちます。

### ツール選択のチートシート {#tool-selection-cheatsheet}

| コンポーネント | ツール | 例 |
| ----------------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 状態マシン | Echidna、hevm | |
| アクセス制御 | Slither、Echidna、hevm | [Slitherの演習2](https://github.com/crytic/slither/blob/master/docs/src/tutorials/exercise2.md)、[Echidnaの演習2](https://github.com/crytic/building-secure-contracts/blob/master/program-analysis/echidna/exercises/Exercise-2.md) |
| 算術演算 | hevm、Echidna | [Echidnaの演習1](https://github.com/crytic/building-secure-contracts/blob/master/program-analysis/echidna/exercises/Exercise-1.md)、[hevm Forgeテストチュートリアル](https://hevm.dev/std-test-tutorial.html) |
| 継承の正確性 | Slither | [Slitherの演習1](https://github.com/crytic/slither/blob/master/docs/src/tutorials/exercise1.md) |
| 外部との相互作用 | Echidna、hevm | |
| 標準への準拠 | Slither、Echidna、hevm | [`slither-erc`](https://github.com/crytic/slither/wiki/ERC-Conformance) |

目標に応じて他の領域もチェックする必要がありますが、これらの大まかな重点領域は、あらゆるスマート・コントラクトシステムにとって良い出発点となります。

私たちの公開監査には、検証済みまたはテスト済みのプロパティの例が含まれています。実際のセキュリティプロパティを確認するには、以下のレポートの`Automated Testing and Verification`セクションを読むことを検討してください。

- [0x](https://github.com/trailofbits/publications/blob/master/reviews/0x-protocol.pdf)
- [Balancer](https://github.com/trailofbits/publications/blob/master/reviews/BalancerCore.pdf)
