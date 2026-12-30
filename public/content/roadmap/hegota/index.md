---
title: Hegotá
metaTitle: Heze-Bogotá (Hegotá)
description: "Hegotá is the Ethereum upgrade planned after Glamsterdam, now shipping in stages. Explore the changes planned for wallets, validators and the network, and follow the upgrade's progress."
lang: en
template: upgrade
---

Hegotá is the [Ethereum](/) network upgrade planned to follow [Glamsterdam](/roadmap/glamsterdam/). Its name combines "Heze" (consensus layer upgrade, named after a star) and "Bogotá" (execution layer upgrade, named after a previous Devcon location).

Hegotá focuses on preparing validators for quantum-resistant signatures and making it possible for accounts to move to quantum-resistant authentication. It was planned as a single upgrade. On December 29, 2026, core developers [decided to ship it in stages](https://forkcast.org/calls/acde/252/), so that validators can move first.

## How Hegotá ships in stages {#stages}

1. **Heze, with a small execution-layer fork alongside it**: lets validators [register post-quantum keys](#heze). The execution-layer fork does not have a name yet, and no date is confirmed.
2. **Izar**: a separate upgrade that [switches validators to post-quantum signatures](/roadmap/security/quantum-resistance/#timeline).
3. **Bogotá**: brings [frame transactions](#frame-transactions) and related account changes. Bogotá is targeted for the end of the first quarter or early second quarter of 2027, with no confirmed date. Core developers aim to freeze its specification around a workshop on January 16–18, 2027.

## Frame transactions {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Frame transactions (EIP-8141) introduce a transaction type that separates the steps of checking authorization, approving gas payment and carrying out the requested actions.

Most Ethereum accounts today rely on a signature from a single private key to submit transactions. [Account abstraction](/roadmap/account-abstraction/) already lets users adopt more flexible wallet rules through smart contracts and other tools. Frame transactions build on that work by allowing accounts to define how transactions are approved and how fees are paid within the protocol.

This gives wallet developers more flexibility to support features such as key rotation, multiple approvals, batching actions and paying transaction fees on behalf of users. It also provides a path for accounts to adopt signature schemes designed to resist quantum attacks.

Existing wallets and transactions do not automatically become quantum-resistant when Bogotá activates. Wallets will need to support the new transaction type and migration mechanisms, and applications that rely on the original account signature may need changes. For the broader network transition, see [Ethereum's post-quantum plan](https://pq.ethereum.org/plan/).

## Other changes scheduled for Bogotá {#other-scheduled-changes}

- **Retiring an account's original key ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Lets an account that uses delegated wallet code permanently turn off its original key's power to send transactions, while still being able to update that delegation.
- **Restricting old signature recovery ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Changes how the protocol's signature recovery function (`ecrecover`) treats migrated accounts, so their old keys cannot keep authorizing actions in applications unless the account's code accepts the signature. Some applications that depend on this function may need changes.
- **Reserving an EVM instruction ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Reserves an instruction code for extensions used by EVM networks outside Ethereum Mainnet. It adds no new behavior to Mainnet.

### What happens to SELFDESTRUCT {#selfdestruct}

`SELFDESTRUCT` is not being removed. Core developers [dropped a plan to deactivate it](https://forkcast.org/calls/acde/252/) (EIP-4758) because contracts that use it to sweep deposits could have lost funds. Instead, [EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) adds one restriction: if the account sending a frame transaction destroys itself, it keeps its nonce, code and storage, and its balance goes to the beneficiary. Every other account behaves as it does today.

## Changes scheduled for Heze {#heze}

Post-quantum key registration also needs the small execution-layer fork that ships alongside Heze. The other changes are on the consensus layer.

- **Post-quantum key registration (EIP-8483)**: Lets [validators](/glossary/#validator) with execution-layer withdrawal credentials and block builders register material for post-quantum authentication ahead of Izar. Registering a key does not change how they sign today, but every validator must register before Izar or it will be exited.
- **No new 0x00 validators (EIP-8365)**: Stops new validators from being created with the original `0x00` [withdrawal credentials](/staking/withdrawals/). Under the current specification, ETH deposited to create such a validator would not be recoverable. Existing `0x00` validators can keep validating, receive top-ups and update their credentials.
- **Beacon chain cleanup (EIP-8015)**: Removes old deposit and `eth1data` fields from the beacon chain that are no longer needed since deposits moved into the protocol in [Pectra](/roadmap/pectra/).

[How validator signatures protect the network](/roadmap/security/quantum-resistance/#protecting-the-network)

## What else is in Hegotá {#scope}

At the [All Core Devs Execution call on December 17, 2026](https://forkcast.org/calls/acde/251/), core developers scheduled EIP-7851, EIP-8151 and EIP-8163 and declined most other candidates, including the validator sweep-threshold proposal (EIP-8148) and two EVM changes from the Glamsterdam security review (EIP-8455 and EIP-8456). Additional signature verifiers are still being discussed and are not included by default.

The first joint execution and consensus layer development network (hegota-devnet-0) [launched on December 14, 2026](https://forkcast.org/calls/acdt/107/). It tests frame transactions, post-quantum key registration, the beacon chain cleanup, the `0x00` validator change, EIP-7851 and EIP-8151. A second, [hegota-devnet-1](https://dora.hegota-devnet-1.ethpandaops.io/), launched on December 29, 2026.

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
