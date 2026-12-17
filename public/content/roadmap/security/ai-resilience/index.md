---
title: AI resilience on Ethereum
metaTitle: How Ethereum is hardening its protocol against AI
description: How Ethereum client teams use testing, formal verification, conservative cryptography and protocol simplification to strengthen the network as AI capabilities advance.
lang: en
image: /images/roadmap/roadmap-security.png
alt: "Ethereum roadmap"
template: roadmap
summaryPoints:
  - AI tools now find software bugs faster than people can review them, and they help attackers and defenders alike
  - Ethereum's response is hardening, through conservative cryptography, formal verification and many independent teams
  - Client teams can improve testing and verification between network upgrades
---

Ethereum relies on independently developed programs called clients to agree on which blocks are valid. If a new tool finds a bug in one client, how quickly can teams check the others and release a fix? This is one reason the [security roadmap](/roadmap/security/) covers both software and cryptography.

## What AI changes {#what-ai-changes}

AI affects Ethereum's security in two different ways: it speeds up the search for bugs in software, and it may speed up research into the math behind [cryptography](/glossary/#cryptography).

### Finding bugs in software {#finding-bugs}

AI models are already finding bugs in production software faster than people can review them. The Ethereum Foundation notes that this includes thousands of bugs in the Linux kernel, one of the most scrutinized codebases in the world.&#x2060;<sup>[[1]](#further-reading)</sup>

Everything built on Ethereum is software: the clients that run the network, the [smart contracts](/glossary/#smart-contract) that apps are built from, and the wallets people use. The same tools that help attackers find a flaw also help defenders. What matters is who gets there first, and how quickly the flaw gets fixed.

### Weakening the math behind cryptography {#weakening-the-math}

Cryptography relies on math problems that are believed to be very hard to solve. Ethereum's signatures, for example, rely on problems involving elliptic curves. AI models are starting to improve on algorithms that have stood for decades, and Ethereum Foundation researchers don't expect the math behind cryptography to be an exception.&#x2060;<sup>[[1]](#further-reading)</sup>

That doesn't mean AI will break Ethereum's cryptography. As the Ethereum Foundation's researchers put it:

> This does not immediately imply that AI can or will break the hardness assumptions that our cryptography relies on.

But it adds uncertainty about how long today's assumptions will hold. Unlike a quantum attack, a better algorithm wouldn't need new kinds of hardware: it could run on today's non-quantum computers as soon as someone found it.

Cryptographic assumptions can also weaken suddenly. In December 2026, Ethereum Foundation researchers warned that BN254, an elliptic curve used by some privacy apps and zero-knowledge proof systems, "should now be treated as insecure, including against classical, non-quantum attackers."&#x2060;<sup>[[2]](#further-reading)</sup> The warning didn't say how the weakness was found. It came days after US security agencies said AI companies had disclosed discoveries affecting some cryptography in use, while assessing no immediate, widespread threat.&#x2060;<sup>[[3]](#further-reading)</sup> The BN254 warning does not affect Ethereum L1 or ETH and tokens in ordinary wallets. Anyone using applications that rely on the curve should review the guidance from those applications.

## How Ethereum is responding {#how-ethereum-is-responding}

Ethereum's answer to AI is not a single feature. It's a commitment to **hardening**: making every layer harder to break, even for an attacker with much better tools.

### Conservative cryptography {#conservative-cryptography}

The Ethereum Foundation is advocating a move to **hash-based cryptography**, which relies on some of the most conservative and well-studied math available. Ethereum already relies on hash functions. The new schemes must also be assessed for how they use those functions and for implementation risks. Ethereum Foundation researchers recommend Keccak-256, the hash function Ethereum has used since launch, for all of this work, because it has withstood years of attempts to break it and still has a wide safety margin.&#x2060;<sup>[[4]](#further-reading)</sup>

The same move protects against quantum computers, which is why the two threats share one plan. Validator signatures, user accounts and the data that [rollups](/glossary/#rollups) publish would all switch over, though which signature scheme accounts will use is still being decided. [How Ethereum is preparing for quantum computers](/roadmap/security/quantum-resistance/#the-plan) explains each part in more detail.

### Formal verification {#formal-verification}

Testing can show that code works in the cases someone thought to test. **Formal verification** goes further: it uses mathematical proof to show that code behaves exactly as its specification says, which can rule out classes of bugs covered by that specification and proof. That matters more when attackers can search for bugs at machine speed.

Ethereum's researchers want core components to be formally verified. EthLib is one example: a library of Ethereum's building blocks, from hash functions and signatures to consensus rules, with machine-checked proofs.&#x2060;<sup>[[5]](#further-reading)</sup> The Ethereum Foundation also supports formal verification of zkEVMs, the systems that prove Ethereum transactions were executed correctly, along with the proof systems they rely on.&#x2060;<sup>[[6]](#further-reading)</sup>

### Security before features {#security-before-features}

The Ethereum Foundation has doubled the size of its protocol security team, and has pulled one of its own proposals out of the [Hegotá upgrade](/roadmap/hegota/) to free up engineering time for hardening.&#x2060;<sup>[[1]](#further-reading)</sup> In December 2026, it made post-quantum and AI security the top priority for everyone on its staff, "even at the expense of progress on other roadmaps."&#x2060;<sup>[[7]](#further-reading)</sup>

A simpler protocol also gives attackers less to work with. [Simplifying Ethereum](/roadmap/security/#simpler-and-more-efficient-protocol) and removing technical debt is part of the same effort.

### Many independent teams {#independent-teams}

Ethereum runs on [several independently built clients](/developers/docs/nodes-and-clients/client-diversity/), which helps limit the impact of a bug in one implementation. The [bug bounty program](/bug-bounty/) rewards anyone who finds a problem and reports it responsibly, and AI tools can help every one of these teams find and fix problems faster.

## What this means for you {#what-this-means-for-you}

A protocol upgrade can change how nodes check transactions. It cannot tell whether a message asking you to sign came from someone you trust. [Learn how to spot scams](/security/scams/) or [find guidance for your role](https://pq.ethereum.org/for-you/).

## Which changes need a network upgrade? {#timeline}

A client team can add a regression test or fix an implementation bug while keeping the same rules. Changing which signatures every node must accept requires coordination across clients through a [network upgrade](/roadmap/security/quantum-resistance/#timeline).

[Follow implementation milestones](https://pq.ethereum.org/plan/) or [read recent decisions](https://pq.ethereum.org/updates/).

## Questions about AI and cryptography {#faq}

AI-assisted software testing and [quantum resistance](/roadmap/security/quantum-resistance/) address different risks. They overlap when researchers reconsider which mathematical assumptions Ethereum can rely on. [Explore questions about both risks](https://pq.ethereum.org/faq/).

## Further reading {#further-reading}

1. [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_
2. [A security warning about the BN254 curve](https://blog.ethereum.org/2026/12/06/bn254-security-warning) - _Ethereum Foundation_
3. [Joint statement on recent advances in cryptographic and cybersecurity capabilities](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) - _CISA, NSA and ONCD_
4. [PQAI #1: One hash to rule them all: Keccak-256 for Ethereum's post-quantum, post-AI era](https://blog.ethereum.org/2026/11/24/pqai-1) - _Ethereum Foundation_
5. [EthLib: formally verified Ethereum primitives](https://github.com/ethereum/EthLib) - _GitHub_
6. [Verified zkEVM project](https://verified-zkevm.org/) - _Ethereum Foundation_
7. [PQAI #2: Cryptographic War Mode](https://blog.ethereum.org/2026/12/08/pqai-2) - _Ethereum Foundation_
8. [Ethereum's post-quantum roadmap](https://pq.ethereum.org/plan/) - _Ethereum Foundation_
9. [Initial thoughts on pqai27](https://hackmd.io/@mikeneuder/thoughts-on-pqai27) - _Mike Neuder_
10. [An Ethlabs view on post-quantum and post-AI timelines](https://ethereum-magicians.org/t/an-ethlabs-view-on-post-quantum-and-post-ai-timelines-pqai27/30351) - _Ethlabs_

- [Preparing Ethereum for quantum computers](/roadmap/security/quantum-resistance/)
- [Why security matters](/security/)
