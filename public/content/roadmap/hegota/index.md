---
title: "Hegotá: from one upgrade to several"
metaTitle: "Hegotá: the revised Heze, Izar and Bogotá plan"
description: "Hegotá was the original plan for a single Ethereum upgrade combining Heze and Bogotá. See why core developers separated the work, and what Heze, Izar and Bogotá are each planned to bring."
lang: en
template: upgrade
---

Hegotá was originally planned as a single [Ethereum](/) network upgrade combining Heze and Bogotá. On December 29, 2026, core developers [agreed to separate validator key registration from frame transactions](https://forkcast.org/calls/acde/252/), so validators can transition first. The revised plan consists of Heze and an execution-layer companion, followed by Izar and later Bogotá.

The name "Hegotá" combined "Heze" (the consensus layer upgrade, named after a star) and "Bogotá" (the execution layer upgrade, named after a previous Devcon location). It now describes the original plan, not an upcoming network activation. All of these upgrades would come after [Glamsterdam](/roadmap/glamsterdam/), which is scheduled for Mainnet on January 26, 2027.

## The revised plan {#stages}

1. **Heze, with an execution-layer companion**: lets validators and block builders [register post-quantum keys](#heze). The companion fork does not have a name yet. No Mainnet date is set: [Forkcast](https://forkcast.org/upgrade/heze/) projects the first quarter of 2027 as a working estimate, not a decision.
2. **Izar**: [moves validators to post-quantum signatures](/roadmap/security/quantum-resistance/#timeline) with an interim design called PQ Orbit. It is likely to change only the consensus layer. No Mainnet date is set: [Forkcast](https://forkcast.org/upgrade/izar/) also projects the first quarter of 2027, after Heze, as a working estimate.
3. **Bogotá**: brings [frame transactions](#frame-transactions) and related account changes to the execution layer. At the December 29 call, core developers kept a working target of late in the first quarter or early in the second quarter of 2027. That is not a confirmed date. A matching consensus layer upgrade is expected, but its name and contents are not settled.

## Changes planned for Heze and its companion {#heze}

Post-quantum key registration (EIP-8483) needs changes on both layers, and is the only EIP planned for the execution-layer companion. The other changes are on the consensus layer.

- **Post-quantum key registration ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483))**: Gives [validators](/glossary/#validator) and block builders a way to register post-quantum keys before they are needed. This is preparation, not the switch itself: registering a key does not change how anyone signs today.
- **No new 0x00 validators ([EIP-8365](https://eips.ethereum.org/EIPS/eip-8365))**: Stops deposits from creating new validators with the original `0x00` [withdrawal credentials](/developers/docs/consensus-mechanisms/pos/withdrawal-credentials/). The rule applies when a deposit is processed, so it also covers deposits still waiting when the upgrade activates. Under the current specification, ETH in a rejected deposit is not recoverable. Existing `0x00` validators are not affected: they can keep validating, receive top-ups and switch to execution withdrawal credentials.
- **Beacon chain cleanup ([EIP-8015](https://eips.ethereum.org/EIPS/eip-8015))**: Removes old deposit and `eth1data` fields from the beacon chain that are no longer needed since deposits moved into the protocol in [Pectra](/roadmap/pectra/).

### Who registers a key {#registration}

Two roles are involved, and they can belong to different people:

- **The operator** runs the validator, and prepares the new post-quantum key.
- **The withdrawal address controller** authorizes the registration. It has to be sent from the address in the validator's withdrawal credentials.

Validators with `0x01` or `0x02` withdrawal credentials can register. Validators that still have `0x00` credentials must switch to execution withdrawal credentials first.

What happens to validators that don't register is decided by Izar, not Heze. The [current Izar draft (EIP-8558)](https://eips.ethereum.org/EIPS/eip-8558) would keep a validator active only if it has a finalized registration or a valid consolidation into another validator. Others would be exited. An exited validator with `0x00` credentials has no withdrawal address, so its funds would stay locked. The registration cutoff and the rules for late registration are still open.

Registration is not live yet. [Check the notice for validators](/staking/#validator-notice).

## Frame transactions, planned for Bogotá {#frame-transactions}

<EipTag upgrade="bogota" id={8141} />

Frame transactions (EIP-8141) introduce a transaction type that separates the steps of checking authorization, approving gas payment and carrying out the requested actions.

Most Ethereum accounts today rely on a signature from a single private key to submit transactions. [Account abstraction](/roadmap/account-abstraction/) already lets users adopt more flexible wallet rules through smart contracts and other tools. Frame transactions build on that work by allowing accounts to define how transactions are approved and how fees are paid within the protocol.

This gives wallet developers more flexibility to support features such as key rotation, multiple approvals, batching actions and paying transaction fees on behalf of users. It also provides a path for accounts to adopt signature schemes designed to resist quantum attacks.

Existing wallets and transactions do not automatically become quantum-resistant when Bogotá activates. Accounts have to opt in, wallets need to support the new transaction type and migration mechanisms, and applications that rely on the original account signature may need changes. For the broader network transition, see [Ethereum's post-quantum plan](https://pq.ethereum.org/plan/).

## Other changes planned for Bogotá {#other-scheduled-changes}

Adopting a new signature type and retiring the old key are separate steps. An account's original key can be used in transactions and in contracts that check signatures, and each path has its own proposal.

- **Retiring an account's original key ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Lets an account that uses delegated wallet code permanently turn off its original key's power to send transactions, while still being able to update that delegation.
- **Restricting old signature recovery ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Changes how the protocol's signature recovery function (`ecrecover`) treats migrated accounts, so their old keys cannot keep authorizing actions in applications that rely on it. Contracts with their own signature verification code are not covered and need separate attention.
- **Reserving an EVM instruction ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Reserves an instruction code for extensions used by EVM networks outside Ethereum Mainnet. It adds no new behavior to Mainnet.

A further proposal, VOUCH ([EIP-8565](https://eips.ethereum.org/EIPS/eip-8565)), would let a migrated account approve single signatures for contracts that only accept `ecrecover`. It is being tested on a development network, but is not confirmed for an upgrade.

### What happens to SELFDESTRUCT {#selfdestruct}

This change does not remove `SELFDESTRUCT`. Core developers [dropped a plan to deactivate it](https://forkcast.org/calls/acde/252/) (EIP-4758) from this upgrade. Instead, the [EIP-8141 draft](https://eips.ethereum.org/EIPS/eip-8141) adds one narrower rule, which is not live: if the account sending a frame transaction calls `SELFDESTRUCT`, it would keep its nonce, code and storage, while its balance would still go to the beneficiary. Every other account would behave as it does today.

## Scope decisions and testing {#scope}

Older sources still describe Hegotá as one upgrade, including the [Hegotá meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081), which predates the December 29 decision. Where they differ from [the revised plan](#stages), the core developer call is more recent. Forkcast now tracks [Heze](https://forkcast.org/upgrade/heze/), [Izar](https://forkcast.org/upgrade/izar/) and [Bogotá](https://forkcast.org/upgrade/bogota/) as separate upgrades.

At the [All Core Devs Execution call on December 17, 2026](https://forkcast.org/calls/acde/251/), core developers scheduled EIP-7851, EIP-8151 and EIP-8163 and declined most other candidates, including the validator sweep-threshold proposal (EIP-8148) and two EVM changes from the Glamsterdam security review (EIP-8455 and EIP-8456). Additional signature verifiers are still being discussed and are not included by default. Core developers have proposed freezing the Bogotá specification around a workshop on January 16–18, 2027.

The first joint execution and consensus layer development network (hegota-devnet-0) [launched on December 14, 2026](https://forkcast.org/calls/acdt/107/). It tests frame transactions, post-quantum key registration, the beacon chain cleanup, the `0x00` validator change, EIP-7851 and EIP-8151. A second, [hegota-devnet-1](https://dora.hegota-devnet-1.ethpandaops.io/), launched on December 29, 2026. Both were named before the plan changed.

Scheduled features are the current plan. They can still change during testing before activation.

## Why FOCIL is no longer planned for Hegotá {#focil}

Fork-choice enforced inclusion lists (FOCIL, EIP-7805) were previously proposed as Hegotá's consensus-layer headline feature to improve [censorship resistance](/roadmap/security/#censorship-resistance). Core developers [declined FOCIL for Hegotá on December 10, 2026](https://forkcast.org/calls/acdc/193/) after its champions withdrew support for including it in this upgrade.

## Further reading {#further-reading}

- [All Core Devs Execution call #252](https://forkcast.org/calls/acde/252/) — the December 29, 2026 decision to separate the upgrades
- [EIP-8483 technical specification](https://eips.ethereum.org/EIPS/eip-8483) — post-quantum material registration
- [EIP-8558 technical specification](https://eips.ethereum.org/EIPS/eip-8558) — PQ Orbit, the draft design for Izar
- [EIP-8141 technical specification](https://eips.ethereum.org/EIPS/eip-8141) — frame transactions
- Forkcast: [Heze](https://forkcast.org/upgrade/heze/), [Izar](https://forkcast.org/upgrade/izar/) and [Bogotá](https://forkcast.org/upgrade/bogota/) — proposals and testing milestones for each upgrade
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) — the scope of the original combined upgrade
- [Ethereum's post-quantum transition](https://pq.ethereum.org/transition/) — the work planned across future upgrades
- [Ethereum roadmap](/roadmap/)
