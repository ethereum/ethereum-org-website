---
title: How quantum computing and AI could change digital security
metaTitle: Quantum computing and AI explained through an Ethereum payment
description: Follow a payment from your wallet to the Ethereum network to see how quantum computing and AI pose different challenges for digital security.
lang: en
template: static
---

Imagine sending a friend 0.1 ETH. You check the address, confirm the amount and tap send. A few seconds later, your friend sees the payment.

Behind that tap are two questions. How can anyone tell that you authorized the payment? And how can computers around the world agree that the payment followed the rules?

Quantum computing and artificial intelligence (AI) put pressure on different parts of that process. The distinction matters for everything from a payment between friends to the way banks and browsers protect information.

## Who authorized the payment? {#authorization}

Your [wallet](/wallets/) uses a private key to create a digital signature for the transaction. Change the amount or the recipient and the signature no longer matches. Other computers can check it without learning your private key.

For most Ethereum accounts, this works because a calculation that is easy to do in one direction is extraordinarily difficult to reverse. A sufficiently powerful quantum computer could reverse it, recover a private key from a public key and sign a different payment.

No publicly demonstrated quantum computer can do this to Ethereum accounts today. Designing and testing new ways to sign takes time, which is why the work has already started.

[Explore quantum resistance on the Ethereum roadmap](/roadmap/security/quantum-resistance/)

## Did the software follow the rules? {#software}

Suppose you send that payment through an app that splits a dinner bill. You sign once and a [smart contract](/smart-contracts/) divides the money among three friends. What if a rounding error leaves some money stuck in the contract?

AI tools can help people look for mistakes like this across thousands of lines of code. The people who maintain an app can use those tools to test unusual cases before releasing it. Someone else could use them to spot the same mistake in an app that people already use.

A valid signature tells the network you approved the transaction. It cannot tell you whether the code does what you expected.

[Explore AI resilience on the Ethereum roadmap](/roadmap/security/ai-resilience/)

## Why does this take coordination? {#coordination}

Think back to that first payment. If your wallet starts producing a new kind of signature, the computers checking it need to understand it too. And if you use a shared account, everyone who helps manage it needs to know which keys can still approve a payment.

That is why a change to Ethereum, a wallet update and a change to your own account can happen at different times.

## Where can I follow the work? {#follow}

Most holders have no reason to move ETH because of quantum computing today. Never share your recovery phrase with anyone offering an upgrade.

- [Find guidance for holders, builders and node operators](https://pq.ethereum.org/for-you/)
- [Follow the implementation plan](https://pq.ethereum.org/plan/)
- [Explore the Ethereum Foundation’s work on quantum computing and AI](https://pq.ethereum.org/)
