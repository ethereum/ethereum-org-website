---
title: Improving user experience
description: It is still too complex to use Ethereum for most people. To encourage mass adoption, Ethereum must drastically lower its barriers to entry - users must get the benefits of decentralized, permissionless and censorship resistant access to Ethereum but it must be as frictionless as using a traditional web2 app.
lang: en
image: /images/roadmap/roadmap-ux.png
alt: "Ethereum roadmap"
template: roadmap
---

**Using Ethereum needs to be simplified**; from managing [keys](/glossary/#key) and [wallets](/glossary/#wallet) to initiating transactions. To facilitate mass adoption, Ethereum must drastically increase the ease of use, allowing users to experience permissionless and censorship-resistant access to Ethereum with the frictionless experience of using [Web2](/glossary/#web2) apps.

## Beyond seed phrases {#no-more-seed-phrases}

Ethereum accounts are protected by a pair of keys used to identify accounts (public key) and sign messages (private key). A private key is like a master password; it allows complete access to an Ethereum account. This is a different way of operating for people more familiar with banks and Web2 apps which manage accounts on a user's behalf. For Ethereum to reach mass adoption without relying on centralized third parties, there must be a straightforward, frictionless way for a user to take custody of their assets and keep control of their data without having to understand public-private key cryptography and key management.

The solution to this is using [smart contract](/glossary/#smart-contract) wallets to interact with Ethereum. Smart contract wallets create ways to protect accounts if the keys are lost or stolen, opportunities for better fraud detection and defense, and allow wallets to get new functionality. Although smart contract wallets exist today, they are awkward to build because the Ethereum protocol needs to support them better. This additional support is known as account abstraction.

<ButtonLink variant="outline" href="/roadmap/account-abstraction/">More on account abstraction</ButtonLink>

Changing the way a wallet signs transactions also raises a design question. How can someone check which keys still control their account after an upgrade? That matters when wallets add support for [quantum-resistant signatures](/roadmap/security/quantum-resistance/#protecting-accounts).

## Nodes for everyone {#nodes-for-everyone}

Users running [nodes](/glossary/#node) do not have to trust third parties to provide them with data, and they can interact quickly, privately, and permissionlessly with the Ethereum [blockchain](/glossary/#blockchain). However, running a node right now requires technical knowledge and substantial disk space, meaning many people must trust intermediaries instead.

There are several upgrades that will make running nodes far easier and far less resource intensive. Ethereum's state is expected to move to a new tree structure, currently proposed as a partitioned binary tree in [EIP-8297](https://eips.ethereum.org/EIPS/eip-8297), that produces much smaller proofs. Also, with [statelessness](/roadmap/statelessness) or [data expiry](/roadmap/statelessness/#data-expiry), Ethereum nodes will not need to store a copy of the entire Ethereum state data, drastically reducing hard disk space requirements. [Light nodes](/developers/docs/nodes-and-clients/light-clients/) will offer many benefits of running a full node but can run easily on mobile phones or inside simple browser apps.

<ButtonLink variant="outline" href="/roadmap/statelessness/">More on statelessness</ButtonLink>

With these upgrades, the barriers to running a node are reduced to effectively zero. Users will benefit from secure, permissionless access to Ethereum without having to sacrifice noticeable disk space or CPU on their computer or mobile phone, and will not have to rely on third parties for data or network access when they use apps.

## Current progress {#current-progress}

Smart contract wallets are already available, but more upgrades are required to make them as decentralized and permissionless as possible. EIP-4337 is a mature proposal that does not require any changes to Ethereum's protocol. The main smart contract required for EIP-4337 was **deployed in March 2023**. [EIP-7702](/roadmap/pectra/7702/), which lets existing EOAs use smart contract code, went live with the Pectra upgrade on May 7, 2025. [Frame transactions](/roadmap/hegota/#frame-transactions) ([EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)), which let an account decide for itself what counts as a valid transaction, are currently scheduled for Bogotá, the execution-layer part of the Hegotá upgrade.

**Full statelessness is still in the research phase** and is likely several years away from being implemented. There are several milestones on the road to full statelessness, including data expiry, that may be implemented sooner. Other roadmap items, such as a new state tree (currently proposed as a partitioned binary tree in [EIP-8297](https://eips.ethereum.org/EIPS/eip-8297)) and [Proposer-builder separation](/roadmap/pbs/) need to be completed first.

[Verkle trees](/roadmap/verkle-trees/) were explored for this role, but the Verkle tree proposal ([EIP-6800](https://eips.ethereum.org/EIPS/eip-6800)) is now stagnant. EIP-8297 is still a draft and has not been scheduled for a network upgrade.
