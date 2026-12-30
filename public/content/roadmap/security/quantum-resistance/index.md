---
title: Preparing Ethereum for quantum computers
description: What quantum computers could mean for Ethereum, how Ethereum is preparing with post-quantum security, when the changes will happen, and whether you need to do anything.
lang: en
image: /images/roadmap/roadmap-future.png
alt: "Ethereum roadmap"
template: roadmap
---

<Alert variant="update">
<AlertContent>
<AlertTitle size="lg">Your ETH is safe today. Most holders don't need to do anything yet.</AlertTitle>
<AlertDescription>

No publicly demonstrated quantum computer can break Ethereum's cryptography. More powerful machines could one day break some of it, so Ethereum is preparing well in advance.

As of December 2026, the [target in Ethereum's post-quantum plan](https://pq.ethereum.org/plan/) is the first half of 2027 for a post-quantum Ethereum base layer. This is a target for the network, not a deadline for wallet users. Wallets, apps and users will move over time.

</AlertDescription>
</AlertContent>
</Alert>

## Why does quantum resistance matter? {#why-quantum-resistance-matters}

Ethereum uses cryptography to prove who owns what. When you send a transaction, your wallet signs it with a secret key. Anyone can check the signature, but only the owner of the key can create it. [Validators](/glossary/#validator), the computers that secure Ethereum, sign their votes on new blocks in the same way.

A powerful enough quantum computer could work out a secret key from public information and forge these signatures. Today's quantum computers are far too small and make too many errors to do this. No one knows when a capable machine will exist, but [research estimates of the machine needed to break today's signatures](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) keep getting smaller.

Upgrading early is like changing the locks before anyone has a key that fits. It gives Ethereum time to design, test and roll out new security methods carefully, instead of rushing a change under pressure.

## How is Ethereum preparing? {#the-plan}

Ethereum plans to replace the parts at risk with methods based on hash functions. This is a type of cryptography that Ethereum already uses, and that is expected to stay secure against quantum computers when used with large enough parameters. The work covers three areas.

### Protecting accounts {#protecting-accounts}

A planned upgrade will let wallets add new types of signatures, including quantum-resistant ones. The aim is that you keep your existing account and switch how it is secured, instead of moving every token to a new address. Adding a new signature type is not enough on its own: the account's original key also has to be retired so it cannot bypass the new one. Changes [scheduled for the Bogotá upgrade](/roadmap/hegota/#other-scheduled-changes) are designed to make that possible. Some apps, such as DeFi protocols and bridges, may also need their own security updates.

### Protecting the network {#protecting-the-network}

Validators will move to quantum-resistant signatures. These are much larger than today's, and validators sign votes constantly. To keep the network running smoothly, researchers are building a way to combine many signatures into one small proof that anyone can check. Until that is ready, the plan is for [fewer validators to vote at a time](#timeline).

### Protecting scaling networks {#protecting-scaling-networks}

[Layer 2](/layer-2/) networks publish data to Ethereum so anyone can check it. The method Ethereum uses to verify that data, [KZG commitments](/roadmap/danksharding/#what-is-kzg), could be broken by a quantum computer, so it will be replaced. Each layer 2 network will also need to upgrade its own systems, such as bridges and admin keys.

## When will the changes happen? {#timeline}

The changes will arrive step by step, through several network upgrades. Planned upgrades can still change before they go live.

As of December 2026, [Ethereum's post-quantum plan](https://pq.ethereum.org/plan/) and recent core developer decisions set out these steps:

- **Now (December 2026)**: Research and client teams are testing the new methods on several post-quantum test networks, including one that runs the validator design planned for Izar.
- **7 January 2027**: A temporary pause on attester slashings ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)) takes effect. It is a precaution that stops forged validator signatures from being used to penalize many validators at once. Validators need to [update their clients](/staking/#validator-notice) before then.
- **26 January 2027**: The [Glamsterdam upgrade](/roadmap/glamsterdam/) is scheduled for Mainnet.
- **Heze, with a small execution-layer fork alongside it (after Glamsterdam, no confirmed date)**: Validators can register quantum-resistant keys, known as leanXMSS keys ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)). On 29 December 2026, core developers [moved this step ahead of Izar and Bogotá](https://forkcast.org/calls/acde/252/). The contract that accepts registrations may be deployed earlier. Registering is required before Izar, not optional.
- **Izar (no confirmed date)**: On 22 December 2026, core developers [scheduled PQ Orbit for Izar](https://forkcast.org/calls/acdc/194/). PQ Orbit ([EIP-8558](https://eips.ethereum.org/EIPS/eip-8558)) is an interim design that moves validators to quantum-resistant signatures. The earliest target discussed is late January or early February 2027, which some staking operators say is too soon. The design is still a draft, and its final parameters are not set. Under the current plan:
  - Validators sign with hash-based leanXMSS signatures, which are not combined into a single proof. To keep blocks manageable, only the largest validators and a rotating sample of the rest vote in each [epoch](/glossary/#epoch).
  - Today's validator keys (BLS) are switched off, and validators without a registered quantum-resistant key are exited. Registration may close a few days before Izar; the cutoff is still being discussed.
  - The sync committee, which light clients rely on today, is removed. Its replacement has not been decided.
- **Bogotá (target)**: Frame transactions ([EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)) let accounts opt in to quantum-safe signatures without changing address. Wallets must support them first. Bogotá is targeted for the end of the first quarter or early second quarter of 2027, with no confirmed date.
- **A later upgrade (not named yet)**: Once leanVM, the software that combines many signatures into one proof, is ready, the plan is for all validators to vote in every epoch again. Hash-based data sampling (leanDA) would replace KZG commitments, and user signatures would be combined too. The target for leanVM is the end of July 2027, after formal verification and audits.
- **First half of 2027 (target)**: A post-quantum Ethereum base layer, the target Ethlabs set on 8 December 2026.
- **After that**: Wallets, apps and users move to the new methods. This will take time, and there is no fixed date.

Every date after Glamsterdam is a target that may change, and none of these upgrades is a deadline for wallet users.

## Do I need to do anything? {#what-users-need-to-do}

**Most holders don't need to do anything today.** Keep using your wallet as usual. When the new methods are ready, wallet providers are expected to explain how to switch.

If you hold a significant amount of ETH, or hold keys for others, check the latest guidance below before changing your setup. Be careful with anything sold as making your account quantum-safe now.

**Never share your recovery phrase** with anyone who says they can make your wallet quantum-safe. That is a scam. Ignore anyone asking you to "migrate" or "register" your wallet keys, or to send your ETH somewhere to upgrade it.

<Card size="lg" title="Follow Ethereum's post-quantum work" description="pq.ethereum.org tracks the plan, progress and research, with guides for holders, developers, stakers and infrastructure teams." ctaLabel="See what it means for you" href="https://pq.ethereum.org/for-you/" />

### If you run a validator {#validators}

**Every validator must register a post-quantum key before Izar, or it will be exited.** Registration is not live yet. There are client updates to install in January 2027: [check the notice for validators](/staking/#validator-notice).

### If you build on Ethereum {#developers}

- **Audit every place your contracts verify signatures**, including `ecrecover`, permits and custom verifiers. [EIP-8151](https://eips.ethereum.org/EIPS/eip-8151), scheduled for Bogotá, changes how `ecrecover` treats migrated accounts and what it costs, so don't forward a fixed 3,000 gas.
- **Test token permits (EIP-2612) and transfer authorizations (EIP-3009)** against migrated accounts.
- **If your contracts use `SELFDESTRUCT`**, check the [rule planned for Bogotá](/roadmap/hegota/#selfdestruct). It changes what happens when the account sending a frame transaction destroys itself. Other uses, such as sweeping deposits, keep working as they do today.

[Full guidance for developers and infrastructure teams](https://pq.ethereum.org/for-you/)

## Common misconceptions {#misconceptions}

- **"Quantum computers can already steal crypto."** No publicly demonstrated quantum computer can break the signatures that protect Ethereum accounts.
- **"Quantum computers will break all of Ethereum."** Only some of its cryptography is at risk. The hash functions that Ethereum's new methods use are not known to be breakable by quantum computers.
- **"Everyone must switch wallets by the first half of 2027."** No. [Ethereum's post-quantum plan](https://pq.ethereum.org/plan/) sets a target for Ethereum's base layer, not a deadline for all wallets, apps or users to switch. [Most holders do not need to act today](https://pq.ethereum.org/for-you/).
- **"I need to buy a quantum-safe wallet or token."** There is nothing you need to buy. Be wary of anyone selling one.
- **"I will have to move all my tokens to a new address."** The plan is to let you keep your account and change how it is secured.

## Frequently asked questions {#faq}

<ExpandableCard title="What happens to inactive wallets?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

This is still an open question. Some accounts have not been used for years. Their owners may not know they need to switch, or may have lost access. The Ethereum community has not yet agreed how to handle them. If you have an inactive account you still control, you will be able to switch it once the new methods are available.

</ExpandableCard>

<ExpandableCard title="Are some accounts more exposed than others?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

Yes, slightly. When an account sends its first transaction, its public key becomes visible onchain. A future quantum computer would need that public key to attack the account. Accounts that have only received funds, and never had a signature published onchain (such as a token permit), show just their address, which gives some extra protection. That protection ends the first time the account sends a transaction. All accounts should still switch to the new methods once they are available.

</ExpandableCard>

<ExpandableCard title="How will I know when to switch?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

Your wallet provider is expected to tell you once the new methods are available. You can also [follow progress and the latest guidance on pq.ethereum.org](https://pq.ethereum.org/for-you/). Be wary of unexpected messages that urge you to act quickly.

</ExpandableCard>

<ExpandableCard title="Does EIP-7702 make my account quantum-safe?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

Not on its own. An EIP-7702 delegation adds smart contract code to your account, but your original key still controls it. A quantum-safe account needs a new signature type and a way to retire the old key.

</ExpandableCard>

<ExpandableCard title="What about funds in DeFi apps, bridges or layer 2 networks?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

Switching your account protects what that account controls. Apps, bridges and layer 2 networks have their own security and will update it separately. Follow each project's own announcements for its plans.

</ExpandableCard>

## Learn more {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_: plans, progress and research on Ethereum's post-quantum work
- [PQAI transition tracker](https://forkcast.org/pqai/) - _Forkcast_: live status of each planned upgrade and proposal
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_: why the work is happening now
- [Preparing Ethereum for advanced AI](/roadmap/security/ai-resilience/): how Ethereum is hardening its software and cryptography against advances in AI
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_: estimates of the quantum computer needed to break today's signatures
