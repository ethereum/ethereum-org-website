---
title: Quantum resistance on Ethereum
metaTitle: How Ethereum plans to upgrade accounts, validators and blob verification
description: How Ethereum plans to change account signatures, validator votes and blob verification, and why network upgrades and wallet adoption happen in stages.
lang: en
image: /images/roadmap/roadmap-future.png
alt: "Ethereum roadmap"
template: roadmap
---

<Alert variant="update">
<AlertContent>
<AlertTitle size="lg">What this means for ETH holders</AlertTitle>
<AlertDescription>

No publicly demonstrated quantum computer can forge Ethereum account signatures today. Most holders have no reason to move ETH because of quantum computing. Never share a recovery phrase with anyone offering to upgrade your wallet.

</AlertDescription>
</AlertContent>
</Alert>

## Why does quantum resistance matter? {#why-quantum-resistance-matters}

Ethereum uses cryptography to prove who owns what. When you send a transaction, your wallet signs it with a secret key. Anyone can check the signature, but only the owner of the key can create it. [Validators](/glossary/#validator), the computers that secure Ethereum, sign their votes on new blocks in the same way.

A powerful enough quantum computer could work out a secret key from public information and forge these signatures. Today's quantum computers are far too small and make too many errors to do this. No one knows when a capable machine will exist, but [research estimates of the machine needed to break today's signatures](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) keep getting smaller.

Upgrading early is like changing the locks before anyone has a key that fits. It gives Ethereum time to design, test and roll out new security methods carefully, instead of rushing a change under pressure.

## How is Ethereum preparing? {#the-plan}

Ethereum researchers are working on replacements for vulnerable cryptography, including methods based on hash functions. Ethereum already uses hash functions, which are expected to remain secure against quantum attacks when used with appropriate parameters. The work covers three areas.

### Protecting accounts {#protecting-accounts}

[Frame transactions](/roadmap/hegota/#frame-transactions) would let an account choose how to verify a transaction. This gives wallets a way to introduce new signature schemes. An account owner would still need to adopt one and make sure an old key cannot bypass it. Apps that check signatures independently may need their own updates.

### Protecting the network {#protecting-the-network}

Validators sign votes constantly, so larger post-quantum signatures create a challenge for network bandwidth and verification. Researchers are exploring ways to keep consensus efficient, including combining many signatures into a small proof. The approach and the upgrade in which validators switch are still being decided.

### Protecting scaling networks {#protecting-scaling-networks}

[Layer 2](/layer-2/) networks publish data to Ethereum so anyone can check it. Ethereum uses [KZG commitments](/roadmap/danksharding/#what-is-kzg) to check that blob data matches what a block promises. Researchers are investigating how to replace this check while keeping verification practical for nodes. Each layer 2 network will also need to upgrade its own systems, such as bridges and admin keys.

## How will the transition work? {#timeline}

Teams first test proposed changes on development networks. Once clients agree on the rules, a network upgrade can enable them on Mainnet. Accounts, validators and applications can adopt the new methods at different times.

For example, [EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) in the planned [Hegotá upgrade](/roadmap/hegota/) would allow validators and block builders to register post-quantum public keys. Registration alone does not activate the new signing rules. Consensus clients need to agree on the switch. Network targets are also distinct from the time when each wallet or application will be ready to adopt the changes.

[Track proposals and milestones on the post-quantum plan](https://pq.ethereum.org/plan/)

## What changes for users? {#what-users-need-to-do}

A wallet can support a new signature before you start using it. If you also use a bridge or a shared account, its contracts may check signatures separately. [Find guidance for your situation](https://pq.ethereum.org/for-you/).

## What does a network upgrade guarantee? {#misconceptions}

Adding a signing option does not automatically change the keys that control existing accounts. Decisions about older signing methods also affect people who rarely use their wallets.

## Open questions {#faq}

How should Ethereum handle inactive accounts? What happens to funds in apps that depend on older signatures? [Read the latest answers on accounts, apps and rollups](https://pq.ethereum.org/faq/).

## Learn more {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_: plans, progress and research on Ethereum's post-quantum work
- [PQAI transition tracker](https://forkcast.org/pqai/) - _Forkcast_: live status of each planned upgrade and proposal
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_: why the work is happening now
- [Preparing Ethereum for advanced AI](/roadmap/security/ai-resilience/): how Ethereum is hardening its software and cryptography against advances in AI
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_: estimates of the quantum computer needed to break today's signatures
