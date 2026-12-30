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
<AlertTitle size="lg">Most ETH holders do not need to move their ETH today because of quantum computing</AlertTitle>
<AlertDescription>

No publicly demonstrated quantum computer can break Ethereum's cryptography. More powerful machines could one day break some of it, so Ethereum is preparing well in advance.

Validators are planned to move first, and accounts will be able to opt in later. [See the planned order and dates](#timeline). None of these upgrades is a deadline for wallet users.

This is about quantum computers only. Scams and stolen recovery phrases are a risk today, so [keep protecting your wallet](/security/ethereum/).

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

A planned upgrade will let wallets add new types of signatures, including quantum-resistant ones. One aim is to let people keep an existing account and change how it is secured, instead of moving every token to a new address. Support will vary between wallets and account types. Adding a new signature type is not enough on its own: the account's original key also has to be retired so it cannot bypass the new one. Changes [planned for the Bogotá upgrade](/roadmap/hegota/#other-scheduled-changes) are designed to make that possible. Some apps, such as DeFi protocols and bridges, may also need their own security updates.

### Protecting the network {#protecting-the-network}

Validators will move to quantum-resistant signatures. These are much larger than today's, and validators sign votes constantly. To keep the network running smoothly, researchers are building a way to combine many signatures into one small proof that anyone can check. Until that is ready, the plan is for [fewer validators to vote at a time](#timeline).

### Protecting scaling networks {#protecting-scaling-networks}

[Layer 2](/layer-2/) networks publish data to Ethereum so anyone can check it. The method Ethereum uses to verify that data, [KZG commitments](/roadmap/danksharding/#what-is-kzg), could be broken by a quantum computer, so the plan is to replace it. Each layer 2 network will also need to upgrade its own systems, such as bridges and admin keys.

## When will the changes happen? {#timeline}

The changes will arrive step by step, through several network upgrades. Planned upgrades can still change before they go live.

Two dates are scheduled:

- **7 January 2027**: A temporary pause on attester slashings ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)) takes effect on Mainnet at 06:27:35 UTC. It is a precaution that stops forged validator signatures from being used to penalize many validators at once. Node operators and validators need to [update their clients](/staking/#validator-notice) before then.
- **26 January 2027**: The [Glamsterdam upgrade](/roadmap/glamsterdam/) is scheduled for Mainnet.

The upgrades after Glamsterdam do not have confirmed dates. Forkcast projects the first quarter of 2027 for Heze and Izar, but that is a working estimate, not a decision. As of the [core developer call on 29 December 2026](https://forkcast.org/calls/acde/252/), the planned order is:

- **Heze, with an execution-layer companion (date open)**: Validators and block builders can register quantum-resistant keys, known as leanXMSS keys ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)). This prepares for the switch, but does not change how anyone signs. The companion fork does not have a name yet.
- **Izar (date open)**: Validators switch to quantum-resistant signatures. Core developers [scheduled PQ Orbit for Izar](https://forkcast.org/calls/acdc/194/) on 22 December 2026. PQ Orbit ([EIP-8558](https://eips.ethereum.org/EIPS/eip-8558)) is an interim design, and it is still a draft. Under that draft:
  - Validators sign with hash-based leanXMSS signatures, which are not combined into a single proof. To keep blocks manageable, only the largest validators and a rotating sample of the rest vote in each [epoch](/glossary/#epoch).
  - Today's validator keys (BLS) are switched off. To stay active, a validator needs a finalized key registration or a valid consolidation into another validator. Others are exited. The registration cutoff and the rules for late registration are still open.
  - The sync committee, which light clients rely on today, is removed. Its replacement has not been decided.
- **Bogotá (working target: late first quarter or early second quarter of 2027)**: Frame transactions ([EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)) let accounts opt in to quantum-resistant signatures. Accounts are not moved automatically, and wallets must add support first. Core developers kept this target at the 29 December call, but it is not a confirmed date.

Some work is not assigned to an upgrade yet:

- **Combining signatures**: Once leanVM, the software that combines many signatures into one proof, is ready, the aim is for all validators to vote in every epoch again. The team building it estimates that leanVM will be ready by the end of July 2027, after formal verification and audits. That is not an upgrade date.
- **Data and user signatures**: Researchers also plan to replace KZG commitments with hash-based data commitments, and to combine user signatures. These could arrive in different upgrades.

**What does "first half of 2027" mean?** It is the [target that Ethlabs has set](https://pq.ethereum.org/plan/) for Ethereum's post-quantum transition. It is not a guarantee that every part of the network will be quantum-resistant by then, and it is not a deadline for wallet users. Wallets and apps will adopt the new methods gradually, depending on when each one adds support.

## Do I need to do anything? {#what-users-need-to-do}

**Most holders don't need to do anything today.** Keep using your wallet as usual. New ways to secure an account are planned, but support will vary by wallet. Follow your wallet's official announcements to find out what it will support and when.

If you hold a significant amount of ETH, or hold keys for others, check the latest guidance below before changing your setup. Be careful with anything sold as making your account quantum-safe now.

**Never share your recovery phrase** with anyone who says they can make your wallet quantum-safe. That is a scam. Ignore anyone asking you to "migrate" or "register" your wallet keys, or to send your ETH somewhere to upgrade it.

<Card size="lg" title="Follow Ethereum's post-quantum work" description="pq.ethereum.org tracks the plan, progress and research, with guides for holders, developers, stakers and infrastructure teams." ctaLabel="See what it means for you" href="https://pq.ethereum.org/for-you/" />

### If you run a validator {#validators}

There are client updates to install before 7 January and 26 January 2027: [check the notice for validators](/staking/#validator-notice).

Post-quantum key registration is not live yet, so there is nothing to register today. Under the current Izar draft, a validator would need a registered key or a valid consolidation to stay active. [See who registers a key and what is still open](/roadmap/hegota/#registration).

### If you build on Ethereum {#developers}

- **Audit every place your contracts verify signatures**, including `ecrecover`, permits and custom verifiers. [EIP-8151](https://eips.ethereum.org/EIPS/eip-8151), planned for Bogotá, changes how `ecrecover` treats migrated accounts and what it costs, so don't forward a fixed 3,000 gas. It does not cover custom signature verifiers, which you need to review separately.
- **Test token permits (EIP-2612) and transfer authorizations (EIP-3009)** against migrated accounts.
- **If your contracts use `SELFDESTRUCT`**, check the [rule planned for Bogotá](/roadmap/hegota/#selfdestruct). Under the EIP-8141 draft, an account that sends a frame transaction and destroys itself would keep its nonce, code and storage, while its balance is still transferred. Other uses would keep working as they do today.

[Full guidance for developers and infrastructure teams](https://pq.ethereum.org/for-you/)

## Common misconceptions {#misconceptions}

- **"Quantum computers can already steal crypto."** No publicly demonstrated quantum computer can break the signatures that protect Ethereum accounts.
- **"Quantum computers will break all of Ethereum."** Only some of its cryptography is at risk. The hash functions that Ethereum's new methods use are not known to be breakable by quantum computers.
- **"Everyone must switch wallets by the first half of 2027."** No. That is [Ethlabs' target for the network's transition](https://pq.ethereum.org/plan/), not a deadline for wallets, apps or users to switch. [Most holders do not need to act today](https://pq.ethereum.org/for-you/).
- **"I need to buy a quantum-safe wallet or token."** There is nothing you need to buy. Be wary of anyone selling one.
- **"I will have to move all my tokens to a new address."** Not necessarily. Frame transactions aim to let existing accounts change how they are secured. Some options, such as certain smart accounts, use a new address, so check what your wallet supports.

## Frequently asked questions {#faq}

<ExpandableCard title="What happens to inactive wallets?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

This is still an open question. Some accounts have not been used for years. Their owners may not know they need to switch, or may have lost access. The Ethereum community has not yet agreed how to handle them. If you still control an inactive account, you may be able to switch it once the new methods are available and your wallet supports them.

</ExpandableCard>

<ExpandableCard title="Are some accounts more exposed than others?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

Yes. A future quantum computer would need an account's public key to attack it, and not every account has revealed one.

Receiving ETH does not reveal the public key of an ordinary Ethereum account. Only its address is visible. Sending a transaction reveals the public key onchain. Some offchain signatures, such as signing in to an app or approving a token permit, can also reveal it to whoever sees the signature, even if the account has never sent a transaction.

Only accounts whose public keys have never been revealed have this extra protection. It is not a permanent solution, because using the account reveals the key.

</ExpandableCard>

<ExpandableCard title="How will I know when to switch?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

Follow your wallet's official announcements. Support will vary, and not every wallet will add it at the same time. You can also [follow progress and the latest guidance on pq.ethereum.org](https://pq.ethereum.org/for-you/). Be wary of unexpected messages that urge you to act quickly.

</ExpandableCard>

<ExpandableCard title="Does EIP-7702 make my account quantum-safe?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

Not on its own. An EIP-7702 delegation adds smart contract code to your account, but your original key still controls it. A quantum-safe account needs a new signature type and a way to retire the old key.

</ExpandableCard>

<ExpandableCard title="What about funds in DeFi apps, bridges or layer 2 networks?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

Switching your account protects what that account controls. Apps, bridges and layer 2 networks have their own security and will update it separately. Follow each project's own announcements for its plans.

</ExpandableCard>

## Learn more {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_: plans, progress and research on Ethereum's post-quantum work
- [PQAI transition tracker](https://forkcast.org/pqai/) - _Forkcast_: status of upgrades and proposals
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_: why the work is happening now
- [Preparing Ethereum for advanced AI](/roadmap/security/ai-resilience/): how Ethereum is hardening its software and cryptography against advances in AI
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_: estimates of the quantum computer needed to break today's signatures
