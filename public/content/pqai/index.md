---
title: How quantum computing and AI could change digital security
metaTitle: Quantum computing and AI explained through an Ethereum payment
description: Follow a payment from your wallet to the Ethereum network to see how quantum computing and AI pose different challenges for digital security.
lang: en
template: static
---

<FeaturedText>Imagine sending a friend 0.1 ETH. Behind that simple payment, your wallet proves you authorized it and Ethereum checks that it follows the rules.</FeaturedText>

Quantum computing and artificial intelligence (AI) are changing the security assumptions that make both of these steps possible. The same questions matter for banks, browsers and other digital services.

<ButtonLink href="https://pq.ethereum.org/">Explore Ethereum's post-quantum and AI security work</ButtonLink>

<Grid columns={2}>

<Card size="lg" title="Quantum computing" description="Could someone forge the proof that you approved a payment?" ctaLabel="Quantum resistance roadmap" href="/roadmap/security/quantum-resistance/" />

<Card size="lg" title="Artificial intelligence" description="Could someone find a mistake in the software that processes your payment?" ctaLabel="AI resilience roadmap" href="/roadmap/security/ai-resilience/" />

</Grid>

## Who authorized the payment? {#authorization}

Your [wallet](/wallets/) uses a private key to create a digital signature for the transaction. Change the amount or recipient and the signature no longer matches. Other computers can check it without learning your private key.

For most Ethereum accounts, this relies on a calculation that is easy to do in one direction and extremely difficult to reverse. A sufficiently powerful quantum computer could recover the private key from a public key and use it to forge a signature.

No publicly demonstrated quantum computer can do this to Ethereum accounts today. Developing and testing new signing methods takes time, which is why the work has already started.

## Did the software follow the rules? {#software}

Suppose an app splits a dinner bill. You approve one payment and a [smart contract](/smart-contracts/) divides the money among three friends. What if a rounding error leaves some money stuck in the contract?

AI tools can help people look for mistakes like this across thousands of lines of code. An app team can test unusual cases before releasing software. An attacker could use similar tools to spot the same mistake in an app that people already use.

A valid signature tells the network you approved the transaction. It cannot tell you whether the code does what you expected.

## Why does this take coordination? {#coordination}

When your wallet starts producing a new kind of signature, the computers checking it need to understand it too. If you use a shared account, everyone who helps manage it needs to know which keys can still approve a payment.

This is why a change to Ethereum, a wallet update and a change to your own account can happen at different times.

[Explore the Ethereum security roadmap](/roadmap/security/)

## Where can I follow the work? {#follow}

Most holders have no reason to move ETH because of quantum computing today. Never share your recovery phrase with anyone offering an upgrade.

<Card size="lg" title="Follow Ethereum's post-quantum and AI security work" description="Find the latest guidance for your role, the implementation plan, research and answers to common questions on pq.ethereum.org." ctaLabel="Find guidance for your situation" href="https://pq.ethereum.org/for-you/" />

- [The implementation plan](https://pq.ethereum.org/plan/)
- [Latest updates](https://pq.ethereum.org/updates/)
- [Questions and answers](https://pq.ethereum.org/faq/)
