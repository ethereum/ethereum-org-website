---
title: Hegotá
metaTitle: Heze-Bogotá (Hegotá)
description: "Hegotá is the Ethereum upgrade planned after Glamsterdam. Explore the changes planned for wallets, validators and the network, and follow the upgrade's progress."
lang: en
template: upgrade
---

Hegotá is the [Ethereum](/) network upgrade expected to follow [Glamsterdam](/roadmap/glamsterdam/). Its name combines "Bogotá" (execution layer upgrade, named after a previous Devcon location) and "Heze" (consensus layer upgrade, named after a star).

Hegotá focuses on making it possible for accounts to move to quantum-resistant authentication and preparing validators for a later change to their signatures. Frame transactions are the main feature scheduled for the upgrade. The first joint execution and consensus layer development network (hegota-devnet-0) [launched on December 14, 2026](https://forkcast.org/calls/acdt/107/). Testing is underway, and some parts of the specification and scope are still being settled.

The Ethereum Foundation [favors](https://blog.ethereum.org/2026/12/08/pqai-2) shipping Hegotá in the first quarter of 2027, while [Forkcast's working estimate](https://forkcast.org/upgrade/hegota/) points to the second quarter. No date is confirmed. Core developers are also [discussing whether to move frame transactions to a separate, later upgrade](https://forkcast.org/calls/acdt/109/).

The switch to post-quantum validator signatures is [scheduled for Izar](/roadmap/security/quantum-resistance/#timeline), the upgrade after Hegotá.

## Frame transactions {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Frame transactions (EIP-8141) introduce a transaction type that separates the steps of checking authorization, approving gas payment and carrying out the requested actions.

Most Ethereum accounts today rely on a signature from a single private key to submit transactions. [Account abstraction](/roadmap/account-abstraction/) already lets users adopt more flexible wallet rules through smart contracts and other tools. Frame transactions build on that work by allowing accounts to define how transactions are approved and how fees are paid within the protocol.

This gives wallet developers more flexibility to support features such as key rotation, multiple approvals, batching actions and paying transaction fees on behalf of users. It also provides a path for accounts to adopt signature schemes designed to resist quantum attacks.

Existing wallets and transactions do not automatically become quantum-resistant when Hegotá activates. Wallets will need to support the new transaction type and migration mechanisms, and applications that rely on the original account signature may need changes. For the broader network transition, see [Ethereum's post-quantum plan](https://pq.ethereum.org/plan/).

## Other scheduled changes {#other-scheduled-changes}

- **Post-quantum key registration (EIP-8483)**: Lets [validators](/glossary/#validator) with execution-layer withdrawal credentials and block builders register material for post-quantum authentication ahead of a future consensus upgrade. Registering a key does not change how validators or builders currently sign.
- **No new 0x00 validators (EIP-8365)**: Stops new validators from being created with the original `0x00` [withdrawal credentials](/staking/withdrawals/). Under the current specification, ETH deposited to create such a validator would not be recoverable. Existing `0x00` validators can keep validating, receive top-ups and update their credentials.
- **Beacon chain cleanup (EIP-8015)**: Removes old deposit and `eth1data` fields from the beacon chain that are no longer needed since deposits moved into the protocol in [Pectra](/roadmap/pectra/).
- **Retiring an account's original key ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Lets an account that uses delegated wallet code permanently turn off its original key's power to send transactions, while still being able to update that delegation.
- **Restricting old signature recovery ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Changes how the protocol's signature recovery function (`ecrecover`) treats migrated accounts, so their old keys cannot keep authorizing actions in applications unless the account's code accepts the signature. Some applications that depend on this function may need changes.
- **Reserving an EVM instruction ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Reserves an instruction code for extensions used by EVM networks outside Ethereum Mainnet. It adds no new behavior to Mainnet.

[How validator signatures protect the network](/roadmap/security/quantum-resistance/#protecting-the-network)

## What else is in Hegotá {#scope}

At the [All Core Devs Execution call on December 17, 2026](https://forkcast.org/calls/acde/251/), core developers scheduled EIP-7851, EIP-8151 and EIP-8163 and declined most other candidates, including the validator sweep-threshold proposal (EIP-8148) and two EVM changes from the Glamsterdam security review (EIP-8455 and EIP-8456). Additional signature verifiers are still being discussed and are not included by default.

The first Hegotá devnet tests frame transactions, post-quantum key registration, the beacon chain cleanup, the `0x00` validator change, EIP-7851 and EIP-8151.

Follow [Hegotá on Forkcast](https://forkcast.org/upgrade/hegota/) for the latest inclusion status and testing milestones. Scheduled features are the current plan; they can still change during testing before activation.

## Why FOCIL is no longer planned for Hegotá {#focil}

Fork-choice enforced inclusion lists (FOCIL, EIP-7805) were previously proposed as Hegotá's consensus-layer headline feature to improve [censorship resistance](/roadmap/security/#censorship-resistance). Core developers [declined FOCIL for Hegotá on December 10, 2026](https://forkcast.org/calls/acdc/193/) after its champions withdrew support for including it in this upgrade.

## Further reading {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota/) — live status of proposals and testing milestones
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) — the upgrade's technical scope
- [EIP-8141 technical specification](https://eips.ethereum.org/EIPS/eip-8141) — frame transactions
- [EIP-8483 technical specification](https://eips.ethereum.org/EIPS/eip-8483) — post-quantum material registration
- [Ethereum's post-quantum transition](https://pq.ethereum.org/transition/) — the work planned across future upgrades
- [Ethereum roadmap](/roadmap/)
