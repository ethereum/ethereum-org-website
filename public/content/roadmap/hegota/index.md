---
title: Hegotá
metaTitle: Heze-Bogotá (Hegotá)
description: "Hegotá is the Ethereum upgrade planned after Glamsterdam. Learn about frame transactions for accounts and the proposed FOCIL change for censorship resistance."
lang: en
template: upgrade
---

Hegotá is the [Ethereum](/) network upgrade expected to follow [Glamsterdam](/roadmap/glamsterdam/). It is named from the combination of "Bogotá" (execution layer upgrade, named after a previous Devcon location) and "Heze" (consensus layer upgrade, named after a star).

Hegotá is in early planning. Frame transactions are scheduled for inclusion, but the full scope and activation dates have not been decided.

In a [December 8 update](https://blog.ethereum.org/2026/12/08/pqai-2), the Ethereum Foundation said it favors targeting the first quarter of 2027 for Hegotá on mainnet, to bring post-quantum protections to Ethereum's execution layer. A separate proposal for post-quantum protection on the consensus layer in the same quarter is still being developed. These are goals, not confirmed activation dates.

## FOCIL {#focil}

<EipTag upgrade="hegota" id={7805} />

FOCIL is still [listed for Hegotá](https://eips.ethereum.org/EIPS/eip-8081#eips-scheduled-for-inclusion), but its inclusion is under review. Client teams are [prioritizing post-quantum changes in the next development network](https://github.com/ethereum/forkcast/blob/main/public/artifacts/acdt/2026-12-07_106/key_decisions.json). That testing plan does not decide what will ship on mainnet.

Fork-choice enforced inclusion lists (FOCIL, or EIP-7805) is about [censorship resistance](/roadmap/security/#censorship-resistance): making sure that a valid transaction gets into a block even if the people building blocks would rather leave it out.

Today a single [validator](/glossary/#validator) builds each block and decides which transactions it contains. Anyone who can influence enough block builders can therefore delay a transaction, and a user has no way to force the issue other than waiting and hoping.

FOCIL spreads that decision across many validators. A committee each proposes a list of transactions that ought to be included, and the rules of the protocol oblige the block builder to honour those lists. Censoring a transaction stops being something one party can do alone.

## Frame transactions {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Frame transactions (EIP-8141) let an [account](/glossary/#account) decide for itself what counts as a valid transaction, instead of the protocol insisting on one fixed signature scheme.

Today every transaction is authorised the same way: one signature, from one key. [Smart contract accounts](/roadmap/account-abstraction/) work around that by routing transactions through extra infrastructure, which costs gas and adds moving parts that can fail.

A frame transaction moves the check into the account itself. The account runs its own verification logic, so capabilities that currently need that extra infrastructure — social recovery, spending limits, requiring several approvals, letting somebody else pay the gas — become things the protocol supports directly.

Because the account chooses its own rules, it can also choose a signature scheme that a quantum computer could not break. That makes this a step towards [quantum resistance](/roadmap/security/#quantum-resistance) as well as better wallets.

## What else is in Hegotá {#scope}

The full scope is not decided yet. See the resources below for the status of each proposal.

Proposals currently considered for inclusion include EIP-3298, EIP-7668, EIP-7906, EIP-7979, EIP-8015, EIP-8131, EIP-8163, EIP-8198, EIP-8250, EIP-8253, EIP-8272, EIP-8279, and EIP-8365. Being considered means client teams are evaluating a proposal, not that it will ship in Hegotá.

## Further reading {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota) — live status of every proposal
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081)
- [EIP-7805 technical specification](https://eips.ethereum.org/EIPS/eip-7805)
- [EIP-8141 technical specification](https://eips.ethereum.org/EIPS/eip-8141)
- [Ethereum roadmap](/roadmap/)
