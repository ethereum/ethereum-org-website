---
title: Hegotá
metaTitle: Heze-Bogotá (Hegotá)
description: "Hegotá is the Ethereum upgrade planned after Glamsterdam. Learn about its headliner FOCIL for censorship resistance and frame transactions for accounts."
lang: en
template: upgrade
---

Hegotá is the [Ethereum](/) network upgrade expected to follow [Glamsterdam](/roadmap/glamsterdam/). It is named from the combination of "Bogotá" (execution layer upgrade, named after a previous Devcon location) and "Heze" (consensus layer upgrade, named after a star).

Fork-choice enforced inclusion lists (FOCIL) and frame transactions are [currently scheduled for inclusion](https://eips.ethereum.org/EIPS/eip-8081). The rest of the scope is still being decided, and no activation dates have been set.

## Headliner: FOCIL {#focil}

<EipTag upgrade="hegota" id={7805} />

Fork-choice enforced inclusion lists (FOCIL, or EIP-7805) is about [censorship resistance](/roadmap/security/#censorship-resistance): making sure that a valid transaction gets into a block even if the people building blocks would rather leave it out.

Today a single [validator](/glossary/#validator) proposes each block, either building it locally or sourcing it from a specialized builder. This gives whoever builds the block discretion over which transactions it contains.

FOCIL gives other validators a say. Each member of a selected committee publishes a list from their view of pending transactions. Attesting validators check that the block includes eligible transactions from the lists they received in time. Core developers are [revisiting FOCIL's scope and inclusion](https://forkcast.org/calls/acdc/192/), but its scheduled status has not changed.

## Frame transactions {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Frame transactions (EIP-8141) let an [account](/glossary/#account) decide for itself what counts as a valid transaction, instead of the protocol insisting on one fixed signature scheme.

Today every transaction is authorised the same way: one signature, from one key. [Smart contract accounts](/roadmap/account-abstraction/) work around that by routing transactions through extra infrastructure, which costs gas and adds moving parts that can fail.

A frame transaction moves the check into the account itself. The account runs its own verification logic, so capabilities that currently need that extra infrastructure — social recovery, spending limits, requiring several approvals, letting somebody else pay the gas — become things the protocol supports directly.

Because the account chooses its own rules, it can also choose a signature scheme that a quantum computer could not break. That makes this a step towards [quantum resistance](/roadmap/security/#quantum-resistance) as well as better wallets.

## What else is in Hegotá {#scope}

Not decided yet. FOCIL and frame transactions are the two changes scheduled so far; dozens more have been proposed and none of them are settled. This page will stay short until the scope firms up — for the current state of the discussion, see the resources below.

Proposals currently considered for inclusion include EIP-3298, EIP-4758, EIP-5920, EIP-7668, EIP-7709, EIP-7906, EIP-7979, EIP-8015, EIP-8077, EIP-8116, EIP-8131, EIP-8151, EIP-8163, EIP-8250, EIP-8253, EIP-8272, EIP-8279, EIP-8298, and EIP-8360. Being considered means client teams are evaluating a proposal, not that it will ship in Hegotá.

After Ethlabs [withdrew Quick Slots (EIP-8198)](https://ethereum-magicians.org/t/an-ethlabs-view-on-post-quantum-and-post-ai-timelines-pqai27/30351) to focus on post-quantum work, core developers [recorded it as declined for Hegotá on November 12, 2026](https://forkcast.org/calls/acdc/191/). The draft meta EIP still lists it as considered. Core developers are also discussing whether to remove other features from Hegotá to free up engineering time for post-quantum security.

## Further reading {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota) — live status of every proposal
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081)
- [EIP-7805 technical specification](https://eips.ethereum.org/EIPS/eip-7805)
- [EIP-8141 technical specification](https://eips.ethereum.org/EIPS/eip-8141)
- [Ethereum roadmap](/roadmap/)
