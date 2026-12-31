---
title: A more secure Ethereum
description: Ethereum's roadmap hardens block production and censorship resistance today while preparing the protocol for quantum computers, advances in AI and decades of reliable operation.
lang: en
image: /images/roadmap/roadmap-security.png
alt: "Ethereum roadmap"
template: roadmap
summaryPoints:
  - Near-term hardening upgrades like enshrined proposer-builder separation and inclusion lists are in active development
  - Researchers are preparing Ethereum's cryptography and software for quantum computers and advances in AI
  - Protocol simplification removes complexity and shrinks Ethereum's attack surface
---

Ethereum is already a very secure, decentralized [smart contract](/glossary/#smart-contract) platform. The roadmap aims to keep it that way for decades by **hardening the network today while preparing for threats that may only appear years from now**. Near-term upgrades are tracked at [forkcast.org](https://forkcast.org), and the longer-range draft roadmap is published at [strawmap.org](https://strawmap.org).

<ExpandableCard title="Is Ethereum secure today?" eventCategory="/roadmap/security" eventName="clicked is ethereum secure today?">

Yes. Ethereum has run continuously since 2015 without downtime. The improvements on this page make an already secure network harder to attack, censor, or disrupt.

</ExpandableCard>

## Trustless block building {#trustless-block-building}

Most Ethereum blocks today are assembled through a division of labor: specialized builders construct the most valuable block they can, and the [validator](/glossary/#validator) whose turn it is proposes the best offer. This keeps professional block building from concentrating [stake](/glossary/#staking) among the largest operators, but since 2022 it has relied on off-protocol software the network cannot verify.

**Enshrined proposer-builder separation (ePBS, or EIP-7732)** moves this split into the protocol, removing the need to trust relays, the third-party middlemen that currently pass blocks between builders and validators. ePBS is part of the [Glamsterdam](/roadmap/glamsterdam/) upgrade, which has been live on the Sepolia testnet since October 6, 2026 and on the [Hoodi testnet](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule) since December 15, 2026. [Mainnet activation is scheduled for January 26, 2027](https://forkcast.org/upgrade/glamsterdam).

<ButtonLink variant="outline" href="/roadmap/pbs/">More on proposer-builder separation</ButtonLink>

## Censorship resistance {#censorship-resistance}

A censorship-resistant network means nobody can stop a valid transaction from reaching the chain. **Fork-choice enforced inclusion lists (FOCIL, or EIP-7805)** give many validators a say in what a block must include: they publish lists of pending transactions that the block builder is required to include. No single actor can quietly leave your transaction out.

FOCIL was proposed for [Hegotá](/roadmap/hegota/#focil), the combined upgrade originally planned after Glamsterdam, but core developers [declined it for Hegotá on December 10, 2026](https://forkcast.org/calls/acdc/193/). Research into encrypted mempools, which would hide the contents of waiting transactions until they are safely included in a block, continues.

## Faster finality {#faster-finality}

For users, [finality](/glossary/#finality) is the moment a transaction becomes permanent, when reversing it would require an attacker to control an enormous amount of staked ETH. Today finality takes about 15 minutes, and **researchers want to shrink that dramatically**. Research has explored several designs, including single-slot finality, three-slot finality and Minimmit, a protocol in which a block can be finalized after a single round of voting. In September 2026, the EF Protocol cluster named ["decoupled consensus"](https://blog.ethereum.org/2026/09/07/protocol-priorities#fast-finality), which separates finality from block production, as its design direction for faster finality. Post-quantum security has since taken priority: in December 2026, core developers [ruled out decoupled consensus for the near term](https://forkcast.org/calls/acdc/193/) and [chose an interim post-quantum change to how validators vote](https://forkcast.org/calls/acdc/194/) as the main feature of the upcoming Izar upgrade. Finality in seconds remains a long-range goal on the [strawmap](https://strawmap.org/), and no upgrade to speed up finality has been scheduled.

As a precaution against forged validator signatures, automatic penalties (attester slashing) for validators who sign conflicting votes are scheduled to pause on Mainnet from January 7, 2027 at 06:27:35 UTC ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)). The pause is temporary, but its end date has not yet been confirmed. The published EIP describes ending the pause with the [Izar upgrade](/roadmap/security/quantum-resistance/#timeline), but a [December 30, 2026 change to the Izar development specification](https://github.com/ethereum/consensus-specs/pull/6135) keeps attester slashing disabled, with its return planned for a later upgrade. The amount of staked ETH needed to finalize conflicting blocks does not change. Validators can still lose stake for proposing two different blocks for the same slot, and the community can still penalize an attacker through a coordinated upgrade if it agrees to. [Validators need to update their clients](/staking/#validator-notice) before January 7, 2027 and keep slashing protection enabled.

<ButtonLink variant="outline" href="/roadmap/single-slot-finality/">More on faster finality research</ButtonLink>

## Resilient validators {#resilient-validators}

A validator is usually one machine holding one signing key. **Distributed validator technology (DVT)** replaces that single machine with a committee of machines that share the key and sign together, so one computer failing or one key being stolen does not take the validator down. DVT is live in production and used by staking operators at scale. In January 2026, Vitalik Buterin proposed a simplified protocol-level variant called DVT-lite; it is an early proposal with no scheduled fork.

The network also protects itself through [client diversity](/developers/docs/nodes-and-clients/client-diversity/): Ethereum runs on several independently built software implementations, so a bug in one client leaves the rest of the network standing.

Two earlier research ideas, view-merge and [secret leader election](/roadmap/secret-leader-election/), are no longer active roadmap items.

<ButtonLink variant="outline" href="/staking/dvt/">More on distributed validator technology</ButtonLink>

## Quantum resistance {#quantum-resistance}

Ethereum uses [cryptography](/glossary/#cryptography) to keep the network secure and protect user funds. Eventually, some of these cryptographic methods will be **vulnerable to quantum computers**, which can solve specific mathematical problems exponentially faster than classical machines.

**No quantum computer can break Ethereum's cryptography today.** The hardware required does not yet exist at scale. But recent research suggests the gap is closing faster than previously expected. In March 2026, Google Quantum AI published a paper estimating that breaking 256-bit elliptic curve cryptography (the type Ethereum uses for account signatures) could require roughly 1,200 logical qubits, about 20 times fewer than earlier estimates.

Cryptographic transitions take years to plan and execute safely, so preparation is happening now, long before the hardware exists. Four areas have been identified as requiring post-quantum upgrades: validator consensus signatures (BLS), the commitment schemes used for data availability (KZG), account signatures (ECDSA), and the ZK-proof systems used by [rollups](/glossary/#rollups).

The Ethereum Foundation formed a dedicated **Post-Quantum Security team** in January 2026, and its work is tracked publicly at [pq.ethereum.org](https://pq.ethereum.org). Active work includes hash-based validator signatures (leanXMSS) paired with a minimal zkVM (leanVM) that aggregates the larger quantum-safe signatures efficiently, and, as of December 2026, several post-quantum test networks.

[Frame Transactions (EIP-8141)](https://eips.ethereum.org/EIPS/eip-8141) are [scheduled for the planned Bogotá upgrade](/roadmap/hegota/#frame-transactions). They would let accounts choose how to verify transactions through native [account abstraction](/roadmap/account-abstraction/), giving wallets a path to adopt quantum-safe signatures. That is one step, not a network-wide migration.

Validators are planned to go first. With Heze and an execution-layer companion, they can register new keys. In Izar, they would switch to quantum-resistant signatures. Neither upgrade has a confirmed date. Opt-in changes for accounts follow in Bogotá, which core developers are working toward for late in the first quarter or early in the second quarter of 2027. That is not a confirmed date either. [See the full post-quantum timeline](/roadmap/security/quantum-resistance/#timeline).

Ethlabs has set a [target of the first half of 2027](https://pq.ethereum.org/plan/) for the wider transition. It is not a deadline for wallet users, and wallets, apps and [layer 2](/layer-2/) networks will adopt the new methods at their own pace.

<ExpandableCard title="Can quantum computers steal my ETH today?" eventCategory="/roadmap/security" eventName="clicked can quantum computers steal my ETH today?">

No. No quantum computer today can break Ethereum's cryptography. No one knows when a capable machine will exist, so Ethereum is preparing well in advance. For now, most ETH holders do not need to do anything because of quantum computing. New ways to secure accounts are planned, but support will vary by wallet, so follow your wallet's official announcements. If you hold a significant amount of ETH or hold keys for others, [check the latest post-quantum guidance for what to do now](https://pq.ethereum.org/for-you/).

</ExpandableCard>

<ButtonLink variant="outline" href="/roadmap/security/quantum-resistance/">More on quantum resistance</ButtonLink>

## AI resilience {#ai-resilience}

AI models now find bugs in production software faster than people can review them, and they are starting to improve on decades-old algorithms. That puts pressure on both Ethereum's software and the math behind its cryptography. Unlike a quantum attack, a better algorithm would need no new kinds of hardware.

**No publicly known AI technique can break Ethereum's signatures today.** But the Ethereum Foundation now treats AI as the more urgent of the two threats, and in December 2026 it made post-quantum and AI security the top priority for its whole staff. The response is hardening: a move to conservative, hash-based cryptography, formal verification of core components, and many independent client teams, so that a bug in one doesn't take down the network.

<ButtonLink variant="outline" href="/roadmap/security/ai-resilience/">More on AI resilience</ButtonLink>

## Simpler and more efficient protocol {#simpler-and-more-efficient-protocol}

Complexity creates opportunities for bugs and vulnerabilities. Part of the roadmap focuses on **simplifying Ethereum and removing technical debt** so the protocol is easier to maintain, audit, and reason about. A simpler protocol also gives attackers less surface to probe.

Delivered so far:

- **[Pectra (May 2025)](/roadmap/pectra/)**: Introduced EIP-7702, which lets externally owned accounts delegate to smart contract code, a stepping stone toward full account abstraction.
- **[Fusaka (December 2025)](/roadmap/fusaka/)**: Deployed PeerDAS (EIP-7594), which distributes the data availability workload across the network. Also increased blob parameters, expanding data throughput for rollups.
- **[Dencun (March 2024)](/roadmap/dencun/)**: Introduced blob transactions (EIP-4844) for cheaper rollup data and restricted `SELFDESTRUCT` (EIP-6780) to remove a long-standing source of complexity.
- **[Shapella (April 2023)](/staking/withdrawals/)**: Enabled validators to withdraw staked ETH (EIP-4895), removing an early constraint of [proof-of-stake](/glossary/#pos) staking.
- **London (August 2021)**: Overhauled gas pricing with EIP-1559, introducing a base fee and burn mechanism for more predictable transaction costs.

In progress:

- **[Glamsterdam](/roadmap/glamsterdam/) (live on Sepolia and Hoodi)**: The upgrade includes ePBS (EIP-7732), block-level access lists (EIP-7928), and changes to gas pricing. Mainnet activation is scheduled for January 26, 2027.
- **[Heze, Izar and Bogotá](/roadmap/hegota/#stages) (in planning)**: Heze and an execution-layer companion bring post-quantum key registration (EIP-8483). Izar moves validators to post-quantum signatures. Frame transactions (EIP-8141) follow in Bogotá. This work was originally planned as one upgrade called Hegotá. FOCIL (EIP-7805) was declined for Hegotá in December 2026.
- **Ongoing**: Efforts to simplify the [EVM](/developers/docs/evm/), harmonize client implementations, and phase out deprecated features continue across client teams. Work on [statelessness](/roadmap/statelessness/) (letting participants verify the chain without storing all of its data) is being redesigned around quantum-safe binary hash trees, which would replace the earlier [Verkle tree](/roadmap/verkle-trees/) design. The final approach is yet to be confirmed.

## Current progress {#current-progress}

As of December 2026:

- **Block building and censorship resistance**: ePBS and block-level access lists are live on the Sepolia and Hoodi testnets as part of Glamsterdam. FOCIL was declined for Hegotá in December 2026.
- **Finality**: Faster finality now comes after post-quantum work. Core developers ruled out decoupled consensus for the near term in December 2026, and no upgrade to speed up finality has been scheduled.
- **Quantum resistance**: Work on post-quantum validator signatures and consensus proofs continues. See [when the post-quantum changes are expected to arrive](/roadmap/security/quantum-resistance/#timeline).
- **Simplification**: Pectra and Fusaka shipped; Glamsterdam and Heze carry the next round of cleanups.

No part of this work is finished, and all timelines are estimates that may shift.

## Further reading {#further-reading}

- [How quantum computing and AI could change digital security](/pqai/)
- [Forkcast: Ethereum network upgrade tracker](https://forkcast.org)
- [Strawmap: a draft Ethereum L1 roadmap](https://strawmap.org) - _EF Architecture_
- [Post-Quantum Ethereum](https://pq.ethereum.org) - _Ethereum Foundation_
- [Lean Ethereum roadmap tracker](https://leanroadmap.org) - _ReamLabs_
- [Proof-of-stake and finality](/developers/docs/consensus-mechanisms/pos/#finality)
- [The EVM](/developers/docs/evm/)
