---
title: Hegotá
metaTitle: Heze-Bogotá (Hegotá)
description: "Hegotá is the Ethereum upgrade planned after Glamsterdam. Learn about frame transactions, which let accounts adopt new signature types, and the other changes scheduled so far."
lang: en
template: upgrade
---

Hegotá is the [Ethereum](/) network upgrade expected to follow [Glamsterdam](/roadmap/glamsterdam/). It is named from the combination of "Bogotá" (execution layer upgrade, named after a previous Devcon location) and "Heze" (consensus layer upgrade, named after a star).

Hegotá is in early planning. Four changes are scheduled for inclusion so far, led by frame transactions, but the full scope and activation dates have not been decided.

In a [December 8 update](https://blog.ethereum.org/2026/12/08/pqai-2), the Ethereum Foundation said it favors targeting the first quarter of 2027 for Hegotá on mainnet, to bring post-quantum protections to Ethereum's execution layer. A separate proposal for post-quantum protection on the consensus layer in the same quarter is still being developed. These are goals, not confirmed activation dates.

## Frame transactions {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Frame transactions (EIP-8141) let an [account](/glossary/#account) decide for itself what counts as a valid transaction, instead of the protocol insisting on one fixed signature scheme.

Today every transaction is authorised the same way: one signature, from one key. [Smart contract accounts](/roadmap/account-abstraction/) work around that by routing transactions through extra infrastructure, which costs gas and adds moving parts that can fail.

A frame transaction moves the check into the account itself. The account runs its own verification logic, so capabilities that currently need that extra infrastructure — social recovery, spending limits, requiring several approvals, letting somebody else pay the gas — become things the protocol supports directly.

Because the account chooses its own rules, it can also choose a signature scheme that a quantum computer could not break. That makes this a step towards [quantum resistance](/roadmap/security/#quantum-resistance) as well as better wallets.

## Other scheduled changes {#other-scheduled-changes}

- **Post-quantum key registration (EIP-8483)**: Lets [validators](/glossary/#validator) and block builders register a quantum-resistant public key ahead of a future switch to post-quantum signatures. Registering a key activates nothing on its own.
- **No new 0x00 validators (EIP-8365)**: Stops new validators from being created with the original `0x00` [withdrawal credentials](/staking/withdrawals/). After the upgrade, a deposit that would create one does not create a validator, and core developers [agreed that its ETH would be burned](https://forkcast.org/calls/acdc/193/). Existing `0x00` validators keep working and can still update their credentials.
- **Beacon chain cleanup (EIP-8015)**: Removes old deposit and `eth1data` fields from the beacon chain that are no longer needed since deposits moved into the protocol in [Pectra](/roadmap/pectra/).

[How validator signatures protect the network](/roadmap/security/quantum-resistance/#protecting-the-network)

## What else is in Hegotá {#scope}

The full scope is not decided yet. Core developers [aim to finalize it in December 2026](https://forkcast.org/calls/acde/250/). See the resources below for the status of each proposal.

Proposals currently considered for inclusion include EIP-3298, EIP-4758, EIP-5920, EIP-7668, EIP-7709, EIP-7906, EIP-7979, EIP-8077, EIP-8116, EIP-8131, EIP-8148, EIP-8151, EIP-8163, EIP-8250, EIP-8253, EIP-8272, EIP-8279, EIP-8298 and EIP-8360. Being considered means client teams are evaluating a proposal, not that it will ship in Hegotá.

## FOCIL {#focil}

Fork-choice enforced inclusion lists (FOCIL, or EIP-7805) were proposed as Hegotá's consensus-layer headliner. Core developers [declined FOCIL for Hegotá on December 10, 2026](https://forkcast.org/calls/acdc/193/) after its champions withdrew their support, so it is no longer part of this upgrade.

FOCIL is about [censorship resistance](/roadmap/security/#censorship-resistance): making sure that a valid transaction gets into a block even if the people building blocks would rather leave it out. It would spread that decision across many validators. A committee would each propose a list of transactions that ought to be included, and the rules of the protocol would oblige the block builder to honour those lists.

## Further reading {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota) — live status of every proposal
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081)
- [EIP-8141 technical specification](https://eips.ethereum.org/EIPS/eip-8141)
- [EIP-8483 technical specification](https://eips.ethereum.org/EIPS/eip-8483)
- [EIP-7805 technical specification](https://eips.ethereum.org/EIPS/eip-7805)
- [Ethereum roadmap](/roadmap/)
