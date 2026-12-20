---
title: Hegotá
metaTitle: Heze-Bogotá (Hegotá)
description: "Hegotá is the Ethereum upgrade planned after Glamsterdam. Explore the changes planned for wallets, validators and the network, and follow the upgrade's progress."
lang: en
template: upgrade
---

Hegotá is the [Ethereum](/) network upgrade expected to follow [Glamsterdam](/roadmap/glamsterdam/). Its name combines "Bogotá" (execution layer upgrade, named after a previous Devcon location) and "Heze" (consensus layer upgrade, named after a star).

Hegotá focuses on making it possible for accounts to move to quantum-resistant authentication and preparing validators for a later change to their signatures. Frame transactions are the main feature scheduled for the upgrade. The first joint execution and consensus layer development network (hegota-devnet-0) [launched on December 14, 2026](https://forkcast.org/calls/acdt/107/). Testing is underway, and some parts of the specification and scope are still being settled.

Hegotá does not have a confirmed mainnet activation date. In its [December 8, 2026 update](https://blog.ethereum.org/2026/12/08/pqai-2), the Ethereum Foundation advocated a first-quarter 2027 release to bring post-quantum protections to the execution layer. The [roadmap](/roadmap/) displays the current working estimate from [Forkcast](https://forkcast.org/upgrade/hegota/), which can differ from that target. The switch to post-quantum consensus signatures is being designed separately.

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

[How validator signatures protect the network](/roadmap/security/quantum-resistance/#protecting-the-network)

## What else is in Hegotá {#scope}

The [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) records the proposals scheduled for the fork. The [December 17, 2026 All Core Devs Execution agenda](https://github.com/ethereum/pm/issues/2336) proposed narrowing the scope and adding the following changes:

- **Retiring an account's original key ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Would let delegated wallet code permanently disable the original key's transaction authority while retaining the ability to update the wallet's code delegation.
- **Restricting old signature recovery ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Would change how the protocol's signature recovery function works for migrated accounts, helping prevent their old keys from authorizing actions in applications. Some applications that depend on this function may need adaptations.
- **Reserving an EVM instruction ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Would reserve an instruction code for extensions used by EVM networks outside Ethereum mainnet.

The first Hegotá devnet includes EIP-7851 and EIP-8151 for testing. Additional signature verifiers and two EVM changes arising from the Glamsterdam security review ([EIP-8455](https://eips.ethereum.org/EIPS/eip-8455) and [EIP-8456](https://eips.ethereum.org/EIPS/eip-8456)) were also on the agenda. A proposal to drop most other candidates, including the separate validator sweep-threshold proposal (EIP-8148), was under consideration. These agenda items should not be read as final inclusion decisions.

Follow [Hegotá on Forkcast](https://forkcast.org/upgrade/hegota/) for the latest inclusion status and testing milestones. Scheduled features are the current plan; they remain subject to testing and changes before activation.

## Why FOCIL is no longer planned for Hegotá {#focil}

Fork-choice enforced inclusion lists (FOCIL, EIP-7805) were previously proposed as Hegotá's consensus-layer headline feature to improve [censorship resistance](/roadmap/security/#censorship-resistance). Core developers [declined FOCIL for Hegotá on December 10, 2026](https://forkcast.org/calls/acdc/193/) after its champions withdrew support for inclusion in this upgrade. This decision applies to Hegotá's scope.

## Further reading {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota/) — live status of proposals and testing milestones
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) — the upgrade's technical scope
- [EIP-8141 technical specification](https://eips.ethereum.org/EIPS/eip-8141) — frame transactions
- [EIP-8483 technical specification](https://eips.ethereum.org/EIPS/eip-8483) — post-quantum material registration
- [Ethereum's post-quantum transition](https://pq.ethereum.org/transition/) — the work planned across future upgrades
- [Ethereum roadmap](/roadmap/)
