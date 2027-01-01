---
title: "分散型ユーザーインターフェースのためのIPFS"
description: "このチュートリアルでは、IPFSを使用してdappのユーザーインターフェースを保存する方法を説明します。アプリケーションのデータとビジネスロジックが分散化されていても、検閲耐性のあるユーザーインターフェースがなければ、ユーザーはアクセスを失う可能性があります。"
author: "オリ・ポメランツ"
tags: ["ipfs", "dapps", "フロントエンド"]
skill: beginner
breadcrumb: "dapp UIのためのIPFS"
lang: ja
published: 2024-06-29
---

あなたは素晴らしい新しいdappを作成しました。そのための[ユーザーインターフェース](/developers/tutorials/creating-a-wagmi-ui-for-your-contract/)も作成しました。しかし今、クラウド上の1つのサーバーにすぎないユーザーインターフェースをダウンさせることで、誰かがそれを検閲しようとするのではないかと心配しています。このチュートリアルでは、ユーザーインターフェースを<strong>[interplanetary file system (IPFS)](https://docs.ipfs.tech/)</strong>に配置して検閲を回避し、興味のある人が将来のアクセスのためにサーバーにピン留めできるようにする方法を学びます。

サードパーティのホスティングサービスを使用して、すべての作業を行うこともできます。このチュートリアルは、たとえ手間がかかっても、自分が何をしているのかを理解するのに十分な作業を行いたい人向けです。

## ローカルでの開始 {#getting-started-locally}

複数の[サードパーティのIPFSプロバイダー](https://docs.ipfs.tech/how-to/work-with-pinning-services/#use-a-third-party-pinning-service)がありますが、テストのためにローカルでIPFSを実行することから始めるのが最善です。

1. [IPFSユーザーインターフェース](https://docs.ipfs.tech/install/ipfs-desktop/#install-instructions)をインストールします。

2. ウェブサイトのディレクトリを作成します。[Vite](https://vite.dev/)を使用している場合は、相対アセットパスを使用してサイトをビルドします。ゲートウェイは`/ipfs/<CID>/`の下でサイトを提供するため、デフォルトの絶対パス（`/assets/...`）は読み込まれません。Viteプロジェクトで次のコマンドを実行します。

   ```sh
   pnpm vite build --base=./
   ```

   出力は`dist`ディレクトリにあります。または、`vite.config.ts`で`base: './'`を設定します。

3. IPFS Desktopで、**Import > Folder**をクリックし、前の手順で作成したディレクトリを選択します。

4. アップロードしたばかりのフォルダーを選択し、**Rename**をクリックします。より意味のある名前を付けます。

5. もう一度選択し、**Share link**をクリックします。URLをクリップボードにコピーします。リンクは`https://ipfs.io/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`のようになります。`ipfs.io`などのパブリックゲートウェイはレート制限があり、一部のコンテンツをブロックする可能性があるため、テストにはローカルゲートウェイを使用してください。

6. <strong>Status</strong>をクリックします。**Advanced**タブを展開して、ゲートウェイアドレスを確認します。たとえば、私のシステムではアドレスは`http://127.0.0.1:8080`です。

7. リンク手順のパスとゲートウェイアドレスを組み合わせて、アドレスを見つけます。たとえば、上記の例の場合、URLは`http://127.0.0.1:8080/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`になります。ブラウザでそのURLを開いて、サイトを表示します。

## アップロード {#uploading}

これで、IPFSを使用してローカルでファイルを提供できるようになりましたが、これだけではあまり面白くありません。次のステップは、オフラインのときでも世界中から利用できるようにすることです。

よく知られている[ピン留めサービス](https://docs.ipfs.tech/concepts/persistence/#pinning-services)がいくつかあります。そのうちの1つを選択してください。どのサービスを使用する場合でも、アカウントを作成し、IPFSデスクトップの<strong>content identifier (CID)</strong>を提供する必要があります。

個人的には、[4EVERLAND](https://docs.4everland.org/storage/4ever-pin/guides)が最も使いやすいと感じました。手順は次のとおりです。

1. [ダッシュボード](https://dashboard.4everland.org/overview)にアクセスし、ウォレットでログインします。

2. 左側のサイドバーで**Storage > 4EVER Pin**をクリックします。

3. <strong>Upload > Selected CID</strong>をクリックします。コンテンツに名前を付け、IPFSデスクトップからCIDを提供します。CIDは、`Qm`で始まるバージョン0のCID（たとえば、`QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`）、または通常`bafy`で始まる[バージョン1のCID](https://docs.ipfs.tech/concepts/content-addressing/#version-1-v1)（たとえば、`bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im`）のいずれかです。

4. 初期ステータスは**Queued**です。**Pinned**に変わるまでリロードします。

5. CIDをクリックしてリンクを取得します。私のアプリケーションは[こちら](https://bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im.ipfs.dweb.link/)で確認できます。

6. 無料アカウントには、ストレージとピン留め期間に制限があります。現在の条件については、[4EVERLANDの料金](https://docs.4everland.org/get-started/billing-and-pricing)を確認してください。

## IPFSからの使用 {#using-from-ipfs}

この時点で、IPFSコンテンツを提供する中央集権型ゲートウェイへのリンクが作成されました。つまり、ユーザーインターフェースは少し安全になったかもしれませんが、まだ検閲耐性はありません。真の検閲耐性を実現するには、ユーザーが[ブラウザから直接](https://docs.ipfs.tech/install/ipfs-companion/#prerequisites)IPFSを使用する必要があります。

それをインストールし（デスクトップIPFSが機能している状態で）、任意のゲートウェイ（たとえば、`http://127.0.0.1:8080/ipfs/<CID>`）の`/ipfs/<CID>`にアクセスすると、分散型の方法で提供されるコンテンツを取得できます。

## 欠点 {#drawbacks}

IPFSファイルを確実に削除することはできないため、ユーザーインターフェースを変更している間は、中央集権型のままにしておくか、IPFS上で可変性を提供するシステムである[interplanetary name system (IPNS)](https://docs.ipfs.tech/concepts/ipns/#mutability-in-ipfs)を使用するのがおそらく最善です。もちろん、可変なものはすべて検閲される可能性があります。IPNSの場合、対応する秘密鍵を持つ人に圧力をかけることで検閲が行われます。

さらに、一部のパッケージはIPFSで問題が発生するため、ウェブサイトが非常に複雑な場合、これは良い解決策ではないかもしれません。そしてもちろん、サーバー統合に依存するものは、クライアント側をIPFSに配置するだけでは分散化できません。

## ENSによる発見可能性 {#discoverability}

ENS名（vitalik.ethなど）の[コンテンツハッシュ](https://docs.ens.domains/ensip/7)をIPFS CIDに設定できます。これにより、ユーザーは[eth.limo](https://eth.limo/)などのENS対応ゲートウェイ（たとえば、`https://vitalik.eth.limo`）を介して、またはENS名を解決するブラウザで直接サイトにアクセスできるようになります。コンテンツハッシュの更新はオンチェーントランザクションであるため、ユーザーインターフェースの新しいバージョンごとにトランザクションが必要になることに注意してください。

## まとめ {#conclusion}

イーサリアムがdappのデータベースとビジネスロジックの側面を分散化できるようにするのと同様に、IPFSはユーザーインターフェースを分散化できるようにします。これにより、dappに対する攻撃ベクトルをもう1つ遮断できます。

[私の他の作品はこちらをご覧ください](https://cryptodocguy.pro/)。
