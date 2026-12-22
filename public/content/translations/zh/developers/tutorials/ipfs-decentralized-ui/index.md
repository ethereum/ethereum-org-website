---
title: "用于去中心化用户界面的 IPFS"
description: "本教程向读者介绍如何使用 IPFS 存储去中心化应用 (dapp) 的用户界面。尽管应用的数据和业务逻辑是去中心化的，但如果没有抗审查的用户界面，用户仍然可能失去对它的访问权限。"
author: "奥里·波梅兰茨"
tags:
  - ipfs
  - dapps
  - 前端
skill: beginner
breadcrumb: "用于 dapp UI 的 IPFS"
lang: zh
published: 2024-06-29
---

你编写了一个出色的新 dapp。你甚至为它编写了一个[用户界面](/developers/tutorials/creating-a-wagmi-ui-for-your-contract/)。但现在你担心有人会试图通过关闭你的用户界面（它只是云端的一台服务器）来审查它。在本教程中，你将学习如何通过将用户界面部署到<strong>[星际文件系统 (IPFS)](https://docs.ipfs.tech/)</strong> 上来避免审查，这样任何感兴趣的人都可以将其固定在服务器上以供将来访问。

你可以使用第三方托管服务来完成所有工作。本教程面向那些希望充分了解自己所做工作的人，即使这需要做更多的工作。

## 在本地开始 {#getting-started-locally}

有多个[第三方 IPFS 提供商](https://docs.ipfs.tech/how-to/work-with-pinning-services/#use-a-third-party-pinning-service)，但最好从在本地运行 IPFS 进行测试开始。

1. 安装 [IPFS 用户界面](https://docs.ipfs.tech/install/ipfs-desktop/#install-instructions)。

2. 创建一个包含你网站的目录。如果你使用的是 [Vite](https://vite.dev/)，请使用相对资产路径构建网站。网关在 `/ipfs/<CID>/` 下提供你的网站，因此默认的绝对路径 (`/assets/...`) 将无法加载。在你的 Vite 项目中运行此命令：

   ```sh
   pnpm vite build --base=./
   ```

   输出位于 `dist` 目录中。或者，在 `vite.config.ts` 中设置 `base: './'`。

3. 在 IPFS Desktop 中，点击 **Import > Folder** 并选择你在上一步中创建的目录。

4. 选择你刚刚上传的文件夹，然后点击 **Rename**。给它起一个更有意义的名字。

5. 再次选择它并点击 **Share link**。将 URL 复制到剪贴板。该链接类似于 `https://ipfs.io/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`。公共网关（如 `ipfs.io`）有速率限制，并且可能会屏蔽某些内容，因此请使用你的本地网关进行测试。

6. 点击 **Status**。展开 **Advanced** 选项卡以查看网关地址。例如，在我的系统上，地址是 `http://127.0.0.1:8080`。

7. 将链接步骤中的路径与网关地址结合起来，以找到你的地址。例如，对于上面的示例，URL 是 `http://127.0.0.1:8080/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`。在浏览器中打开该 URL 以查看你的网站。

## 上传 {#uploading}

现在你可以使用 IPFS 在本地提供文件，但这并不是很令人兴奋。下一步是让你在离线时也能让全世界访问它们。

有许多著名的[固定服务 (pinning services)](https://docs.ipfs.tech/concepts/persistence/#pinning-services)。选择其中一个。无论你使用哪种服务，你都需要创建一个账户，并在你的 IPFS Desktop 中向其提供**内容标识符 (CID)**。

就我个人而言，我发现 [4EVERLAND](https://docs.4everland.org/storage/4ever-pin/guides) 是最容易使用的。以下是它的使用说明：

1. 浏览到[仪表板](https://dashboard.4everland.org/overview)并使用你的钱包登录。

2. 在左侧边栏中点击 **Storage > 4EVER Pin**。

3. 点击 **Upload > Selected CID**。为你的内容命名，并提供来自 IPFS Desktop 的 CID。CID 要么是版本 0 的 CID，以 `Qm` 开头（例如，`QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`），要么是[版本 1 的 CID](https://docs.ipfs.tech/concepts/content-addressing/#version-1-v1)，通常以 `bafy` 开头（例如，`bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im`）。

4. 初始状态为 **Queued**。重新加载，直到它变为 **Pinned**。

5. 点击你的 CID 以获取链接。你可以在[这里](https://bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im.ipfs.dweb.link/)查看我的应用。

6. 免费账户的存储空间和固定时长有限。请查看 [4EVERLAND 定价](https://docs.4everland.org/get-started/billing-and-pricing)以了解当前条款。

## 从 IPFS 使用 {#using-from-ipfs}

此时，你拥有一个指向提供你的 IPFS 内容的中心化网关的链接。简而言之，你的用户界面可能更安全一些，但它仍然不抗审查。为了实现真正的抗审查，用户需要[直接从浏览器](https://docs.ipfs.tech/install/ipfs-companion/#prerequisites)使用 IPFS。

一旦你安装了它（并且桌面版 IPFS 正在运行），你就可以在任何网关上访问 `/ipfs/<CID>`（例如，`http://127.0.0.1:8080/ipfs/<CID>`），你将以去中心化的方式获取该内容。

## 缺点 {#drawbacks}

你无法可靠地删除 IPFS 文件，因此只要你还在修改用户界面，最好要么保持其中心化，要么使用[星际名称系统 (IPNS)](https://docs.ipfs.tech/concepts/ipns/#mutability-in-ipfs)，这是一个在 IPFS 之上提供可变性的系统。当然，任何可变的东西都可能被审查，在 IPNS 的情况下，可以通过向拥有对应私钥的人施压来实现。

此外，一些包在 IPFS 上存在问题，因此如果你的网站非常复杂，这可能不是一个好的解决方案。当然，任何依赖服务器集成的应用都不能仅仅通过将客户端放在 IPFS 上来实现去中心化。

## 通过 ENS 提高可发现性 {#discoverability}

你可以将 ENS 名称（如 vitalik.eth）的[内容哈希](https://docs.ens.domains/ensip/7)设置为你的 IPFS CID。然后，用户可以通过支持 ENS 的网关（如 [eth.limo](https://eth.limo/)，例如 `https://vitalik.eth.limo`）访问你的网站，或者直接在解析 ENS 名称的浏览器中访问。请记住，更新内容哈希是一笔链上交易，因此你的用户界面的每个新版本都需要进行一次交易。

## 结论 {#conclusion}

正如以太坊让你能够去中心化 dapp 的数据库和业务逻辑方面一样，IPFS 让你能够去中心化用户界面。这让你能够切断针对你 dapp 的又一个攻击向量。

[在这里查看我的更多作品](https://cryptodocguy.pro/)。
