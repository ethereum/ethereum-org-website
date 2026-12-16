---
title: Adding wallets
description: The policy we use when adding a wallet to ethereum.org
lang: en
---

We want to make sure we show a variety of wallets covering the feature-rich landscape of wallets so that users can navigate Ethereum in a confident manner.

Anyone is free to suggest adding a wallet on ethereum.org. If there's a wallet that we have missed, please suggest it!

Wallets are currently listed on:

- [ethereum.org/wallets/find-wallet/](/wallets/find-wallet/)

Wallets are rapidly changing in Ethereum. We've tried to create a fair framework for consideration on ethereum.org but the listing criteria will change and evolve over time.

## The decision framework {#the-decision-framework}

### Criteria for inclusion: the must-haves {#the-must-haves}

- **A security-tested product** - whether through audit, an internal security team, open sourced coded, or some other method, your wallet's security must be reliable. This reduces the risk to our users and shows us that you take security seriously.
- **A wallet that has been “live” for over six months OR released by a group with a reputable track record** - this is another indication of security. Six months is a good time frame for critical bugs and exploitations to have been found. We ask six months to help filter out forks that are quickly abandoned as projects.
- **Worked on by an active team** - this helps to ensure quality and that a user will get support for their queries.
- **Honest and accurate listing information** - it is expected that any suggested listings from projects come with honest and accurate information. Products that falsify listing information, such as declaring your product is “open source” when it is not, will be removed.
- **Clear pricing** - paid wallets, including subscription-based ones, can be listed. Any fees users pay to use the wallet must be stated clearly in the listing information.
- **Point of contact** - A point of contact for the wallet will greatly help us get accurate information when changes are made. This will keep updating ethereum.org manageable when gathering future information.
- **Supports Ethereum's current fee market** - your wallet must support dynamic transaction fees for the account and transaction mechanisms it uses on Ethereum Mainnet, and must not rely exclusively on legacy `gasPrice` transactions. This may be satisfied through EIP-1559 transactions, EIP-7702, or ERC-4337 account abstraction.
- **Good user experience** - While UX is subjective, if several core team members test the product and find it difficult to use, we reserve the right to reject the wallet and will instead provide useful suggestions to improve. This is done to protect our user base that is mostly comprised of beginners.
- **Ethereum focused** - A wallet must provide a primary Ethereum-focused experience. This means Ethereum (or any L2) is set as the default network, ERC assets are properly supported, and features are aligned with the Ethereum ecosystem. Wallets that prioritize in the UI alternative layer 1s will not be listed. 

### Product removals {#product-removals}

- **Updated information** - Wallet providers are responsible for resubmitting their wallet information every 6 months to ensure validity and relevance of provided information (even if there are no changes to their product). If the product team fails to do so, ethereum.org may remove the project from the page. 

### Other criteria: the nice-to-haves {#the-nice-to-haves}

- **Globally accessible** - your wallet doesn’t have geographic limitations or KYC requirements that exclude certain people from accessing your service.
- **Available in multiple languages** - your wallet is translated into multiple languages allowing users around the world to access it.
- **Open source** - your whole project’s codebase (not just modules) should be accessible and you should accept PR’s from the wider community.
- **Non-custodial** - users control their funds. If your product disappears, users can still access and move their funds.
- **Hardware wallet support** - users can connect their hardware wallet to sign transactions.
- **WalletConnect** - users can connect to dapps using WalletConnect.
- **Importing Ethereum RPC endpoints** - users can import node RPC data, allowing them to connect to a node of their choice, or other EVM compatible networks.
- **NFTs** - users are able to view and interact with their NFTs in the wallet.
- **Connect to Ethereum applications** - users are able to connect to and use Ethereum applications.
- **Staking** - users are able to stake directly through the wallet.
- **Swaps** - users are able to swap tokens through the wallet.
- **Multichain networks** - your wallet supports users accessing multiple blockchain networks by default.
- **Layer 2 networks** - your wallet supports users accessing layer 2 networks by default.
- **Customize gas fees** - your wallet allows users to adjust their transaction fees or priority.
- **ENS support** - your wallet allows users to send transactions to ENS names.
- **ERC-20 support** - your wallet allows users to import ERC-20 token contracts, or automatically queries and displays ERC-20 tokens.
- **Buy crypto** - your wallet supports users directly purchasing and onboarding to crypto.
- **Sell for fiat** - your wallet supports users selling and withdrawing to fiat directly to card or a bank account.
- **Multisig** - your wallet supports multiple signatures to sign a transaction.
- **Social recovery** - your wallet supports guardians and a user can recover their wallet if they lose their seed phrase using these guardians.
- **Dedicated support team** - your wallet has a dedicated support team where users can go to when experiencing issues.
- **Educational resources/documentation** - your product should have a well-designed onboarding experience to help and educate users. Or evidence of how-to content like articles or videos.

## Adding a wallet {#adding-a-wallet}

If you want to add a wallet to ethereum.org, create an issue on GitHub. The wallet description you give in the issue is shown on the wallet's page, so keep it to one or two factual sentences.

<ButtonLink href="https://github.com/ethereum/ethereum-org-website/issues/new?assignees=&labels=wallet+%3Apurse%3A&template=suggest_wallet.yaml">
  Create an issue
</ButtonLink>

## Maintenance {#maintenance}

As is the fluid nature of Ethereum, teams and products come and go and innovation happens daily, so we'll undertake routine checks of our content to:

- ensure that all wallets and dapps listed still fulfill our criteria
- verify there aren't products that have been suggested that meet more of our criteria than the ones currently listed

Some wallet attributes, such as ERC-5792 support, are taken from [Walletbeat](https://github.com/walletbeat/walletbeat) where it rates the wallet. If one of these values is wrong, please submit a correction to Walletbeat; we periodically re-sync from it. Wallets that Walletbeat doesn't cover are updated through the regular 6-month resubmission.

ethereum.org is maintained by the open source community & we rely on the community to help keep this up to date. If you notice any information about listed wallets that needs to be updated, please [open an issue](https://github.com/ethereum/ethereum-org-website/issues/new?assignees=&labels=wallet+%3Apurse%3A&template=suggest_wallet.yaml) or [pull request](https://github.com/ethereum/ethereum-org-website/pulls)!


## Terms of use {#terms-of-use}

Please also refer to our [terms of use](/terms-of-use/). Information on ethereum.org is provided solely for general information purposes.
