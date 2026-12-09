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
<AlertTitle size="lg">Your ETH is safe today. You don't need to do anything.</AlertTitle>
<AlertDescription>

No publicly demonstrated quantum computer can break Ethereum's cryptography. More powerful machines could one day break some of it, so Ethereum is preparing well in advance.

The Ethereum Foundation [aims](https://x.com/ethereumfndn/status/2128199550837948711) to have the network ready for quantum-resistant security by the end of 2027. Wallets, apps and users will move to the new methods after that.

</AlertDescription>
</AlertContent>
</Alert>

## Why does quantum resistance matter? {#why-quantum-resistance-matters}

Ethereum uses cryptography to prove who owns what. When you send a transaction, your wallet signs it with a secret key. Anyone can check the signature, but only the owner of the key can create it. [Validators](/glossary/#validator), the computers that secure Ethereum, sign their votes on new blocks in the same way.

A powerful enough quantum computer could work out a secret key from public information and forge these signatures. Today's quantum computers are far too small and make too many errors to do this. No one knows when a capable machine will exist, but [research estimates](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) of the size it would need keep getting smaller.

Upgrading early is like changing the locks before anyone has a key that fits. It gives Ethereum time to design, test and roll out new security methods carefully, instead of rushing a change under pressure.

## How is Ethereum preparing? {#the-plan}

Ethereum plans to replace the parts at risk with methods based on hash functions. This is a type of cryptography that Ethereum already uses, and that quantum computers are not known to break. The work covers three areas.

### Protecting accounts {#protecting-accounts}

A planned upgrade will let wallets add new types of signatures, including quantum-resistant ones. The aim is that you keep your existing account and switch how it is secured, instead of moving every token to a new address. Some apps, such as DeFi protocols and bridges, may also need their own security updates.

### Protecting the network {#protecting-the-network}

Validators will move to quantum-resistant signatures. These are much larger than today's, and validators sign votes constantly. To keep the network running smoothly, researchers are building a way to combine many signatures into one small proof that anyone can check.

### Protecting scaling networks {#protecting-scaling-networks}

[Layer 2](/layer-2/) networks publish data to Ethereum so anyone can check it. The method Ethereum uses to verify that data could be broken by a quantum computer, so it will be replaced. Each layer 2 network will also need to upgrade its own systems, such as bridges and admin keys.

## When will the changes happen? {#timeline}

The changes will arrive step by step, through several network upgrades. Planned upgrades can still change before they go live.

- **Now**: Researchers and several independent teams are building and testing the new methods on test networks.
- **Next**: Upgrades add the new methods gradually. The first step, letting wallets adopt new signature types, is scheduled for the [Hegotá](/roadmap/hegota/) upgrade.
- **By the end of 2027**: The Ethereum Foundation's goal is for the network to be ready. That means validators use quantum-resistant signatures, and every account has a way to switch. The target is ambitious and may change.
- **After that**: Wallets, apps and users move to the new methods. This will take time, and there is no fixed date.

## Do I need to do anything? {#what-users-need-to-do}

**No general wallet migration is needed today.** Keep using your wallet as usual and follow security advice from trusted sources. When the new methods are ready, wallet providers are expected to explain how to switch.

**Never share your recovery phrase** with anyone who says they can make your wallet quantum-safe. That is a scam.

<Card size="lg" title="Follow Ethereum's post-quantum work" description="pq.ethereum.org tracks the plan, progress and research. Developers, stakers and infrastructure teams can follow the technical work there." ctaLabel="Visit pq.ethereum.org" href="https://pq.ethereum.org" />

## Common misconceptions {#misconceptions}

- **"Quantum computers can already steal crypto."** No publicly demonstrated quantum computer can break the signatures that protect Ethereum accounts.
- **"Quantum computers will break all of Ethereum."** Only some of its cryptography is at risk. The hash functions that Ethereum's new methods use are not known to be breakable by quantum computers.
- **"Ethereum will be fully quantum-resistant at the end of 2027."** 2027 is the goal for network readiness. Wallets, apps and users will switch after that.
- **"I need to buy a quantum-safe wallet or token."** There is nothing to buy or move today.
- **"I will have to move all my tokens to a new address."** The plan is to let you keep your account and change how it is secured.

## Frequently asked questions {#faq}

<ExpandableCard title="What happens to inactive wallets?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

This is still an open question. Some accounts have not been used for years. Their owners may not know they need to switch, or may have lost access. The Ethereum community has not yet agreed how to handle them. If you have an inactive account you still control, you will be able to switch it once the new methods are available.

</ExpandableCard>

<ExpandableCard title="Are some accounts more exposed than others?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

Yes, slightly. When an account sends its first transaction, its public key becomes visible onchain. A future quantum computer would need that public key to attack the account. Accounts that have only received funds show just their address, which gives some extra protection. All accounts should still switch to the new methods once they are available, but you don't need to do anything now.

</ExpandableCard>

<ExpandableCard title="How will I know when to switch?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

Your wallet provider is expected to tell you once the new methods are available. You can also follow progress on [pq.ethereum.org](https://pq.ethereum.org). Be wary of unexpected messages that urge you to act quickly.

</ExpandableCard>

<ExpandableCard title="What about funds in DeFi apps, bridges or layer 2 networks?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

Switching your account protects what that account controls. Apps, bridges and layer 2 networks have their own security and will update it separately. Follow each project's own announcements for its plans.

</ExpandableCard>

## Learn more {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_: plans, progress and research on Ethereum's post-quantum work
- [PQAI transition tracker](https://forkcast.org/pqai/) - _Forkcast_: live status of each planned upgrade and proposal
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_: why the work is happening now
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_: estimates of the quantum computer needed to break today's signatures
