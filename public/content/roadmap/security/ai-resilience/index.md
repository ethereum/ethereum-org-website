---
title: Preparing Ethereum for advanced AI
description: How advances in AI change Ethereum's security, what is and isn't at risk, and how the protocol is being hardened in response.
lang: en
image: /images/roadmap/roadmap-security.png
alt: "Ethereum roadmap"
template: roadmap
summaryPoints:
  - AI tools now find software bugs faster than people can review them, and they help attackers and defenders alike
  - Ethereum's response is hardening, through conservative cryptography, formal verification and many independent teams
  - Your ETH is safe today, and you don't need to do anything
---

In just a few years, AI models have gone from barely finishing a line of code to finding real vulnerabilities in some of the most heavily reviewed software in the world. For a network built to protect value for decades, that changes the security picture. This page explains what AI changes for Ethereum, what it doesn't, and how the protocol is being hardened in response.

The Ethereum Foundation treats this alongside the threat from [quantum computers](/roadmap/security/quantum-resistance/), because much of the same work addresses both. Together, the effort is known as **PQAI**: making Ethereum post-quantum and "post-AI".

<ExpandableCard title="Is Ethereum at risk from AI today?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked is ethereum at risk from AI today?">

No publicly known AI technique can break Ethereum's signatures today, and there is nothing you need to do. The work on this page prepares Ethereum for attackers who have better tools, before they can use them. When an upgrade needs anything from you, your wallet will guide you through it.

</ExpandableCard>

## What AI changes {#what-ai-changes}

AI affects Ethereum's security in two different ways: it speeds up the search for bugs in software, and it may speed up research into the math behind [cryptography](/glossary/#cryptography).

### Finding bugs in software {#finding-bugs}

AI models are already finding bugs in production software faster than people can review them. The Ethereum Foundation [points out](https://blog.ethereum.org/2026/11/23/pqai-0) that this includes thousands of bugs in the Linux kernel, one of the most scrutinized codebases in the world.

Everything built on Ethereum is software: the clients that run the network, the [smart contracts](/glossary/#smart-contract) that apps are built from, and the wallets people use. The same tools that help attackers find a flaw also help defenders find it first. What matters is who finds it first, and how quickly it gets fixed.

### Pressure on the math {#pressure-on-the-math}

Cryptography relies on math problems that are believed to be very hard to solve. Ethereum's signatures, for example, rely on problems involving elliptic curves. AI models are starting to improve on algorithms that have stood for decades, and Ethereum Foundation researchers [don't expect](https://blog.ethereum.org/2026/11/23/pqai-0) the math behind cryptography to be an exception.

That doesn't mean AI will break Ethereum's cryptography. The Ethereum Foundation's researchers put it carefully: it "does not immediately imply that AI can or will break the hardness assumptions that our cryptography relies on." But it adds uncertainty about how long today's assumptions will hold. Unlike a quantum attack, a better algorithm wouldn't need new kinds of hardware: it could run on existing classical computers as soon as someone found it.

Cryptographic assumptions can also weaken suddenly, whatever the cause. In December 2026, Ethereum Foundation researchers [warned](https://blog.ethereum.org/2026/12/06/bn254-security-warning) that BN254, an elliptic curve used by some privacy apps and zero-knowledge proof systems, "should now be treated as insecure, including against classical, non-quantum attackers." The warning didn't say how the weakness was found. Ethereum itself is not at risk, and ETH and tokens in ordinary wallets need no action. Rollups, bridges and apps that rely on BN254 proofs were urged to re-examine their defenses.

## How Ethereum is responding {#how-ethereum-is-responding}

Ethereum's answer to AI is not a single feature. It's a commitment to **hardening**: making every layer harder to break, even for an attacker with much better tools.

### Conservative cryptography {#conservative-cryptography}

The Ethereum Foundation is advocating a move to **hash-based cryptography**, which relies on some of the most conservative and well-studied math available. Ethereum already depends on the security of hash functions, so this adds no new assumption. Ethereum Foundation researchers [recommend Keccak-256](https://blog.ethereum.org/2026/11/24/pqai-1), the hash Ethereum has used since launch, as the single hash for this work, because of its long record of cryptanalysis and its security margin.

The same move protects against quantum computers, which is why the two threats share one plan. Validator signatures, user accounts and the data that [rollups](/glossary/#rollups) publish would all switch over, though which signature scheme accounts will use is still being decided. The [quantum resistance page](/roadmap/security/quantum-resistance/) explains each layer in detail.

### Formal verification {#formal-verification}

Testing can show that code works in the cases someone thought to test. **Formal verification** goes further: it uses mathematical proof to show that code behaves exactly as its specification says, which rules out whole classes of bugs at once. That matters more when attackers can search for bugs at machine speed.

Ethereum's researchers want core components to be formally verified against a specification. EthLib is one example: Ethereum's consensus, execution and cryptographic building blocks written as a single formally specified library in the Lean 4 proof language. The Ethereum Foundation also supports [formal verification across the zkEVM stack](https://verified-zkevm.org/), including the proof systems that post-quantum signature aggregation will rely on.

### Security before features {#security-before-features}

The Ethereum Foundation has doubled the size of its protocol security team. Some proposals, such as Quick Slots, have been withdrawn from the Hegotá upgrade to free up engineering time for hardening. In December 2026, the Ethereum Foundation [said](https://blog.ethereum.org/2026/12/08/pqai-2) that PQAI is now the top priority for everyone on its staff, "even at the expense of progress on other roadmaps."

A simpler protocol also gives attackers less to work with. [Simplifying Ethereum](/roadmap/security/#simpler-and-more-efficient-protocol) and removing technical debt is part of the same effort.

### Many independent teams {#independent-teams}

Ethereum runs on several independently built [clients](/developers/docs/nodes-and-clients/client-diversity/), so a bug in one doesn't take down the whole network. The aim is for security findings to be reproduced independently before they're trusted, and the [bug bounty program](/bug-bounty/) rewards anyone who finds a problem and reports it responsibly. AI tools can help every one of these teams find and fix problems faster.

## What this means for you {#what-this-means-for-you}

- **If you hold ETH:** there is nothing you need to do today. When an upgrade needs anything from you, your wallet will guide you through it. **No upgrade will ever require you to send your ETH to anyone or share your recovery phrase.** Expect scammers to use headlines about AI and broken cryptography to create panic.
- **AI has also changed scams.** Deepfake videos, cloned voices and AI chatbots that point to fake websites are all in use today. [Learn how to spot crypto scams](/security/scams/).
- **If you let AI agents use your wallet:** give them a separate account with only the funds they need, and set spending limits. [Learn how to manage approvals and delegations](/security/ethereum/#manage-approvals-permits-and-delegations).
- **If you build on Ethereum:** assume attackers have AI tools that can read your code faster than any human. Use audits, formal methods and bug bounties, and use the same AI tools to look for problems before attackers do.

## Timeline {#timeline}

The work on AI resilience shares a timeline with the move to [quantum-safe cryptography](/roadmap/security/quantum-resistance/). Ethereum Foundation researchers are aiming for the first half of 2027, an ambitious target with a timeline review planned for January 2027. The Ethereum Foundation [favors](https://blog.ethereum.org/2026/12/08/pqai-2) shipping the Hegotá upgrade in the first quarter of 2027, which would let user accounts move to quantum-safe signatures. Ways to bring validators across on the same timeline are still being explored. These are targets, not commitments, and they may shift. Follow the latest at [pq.ethereum.org](https://pq.ethereum.org).

## Frequently asked questions {#faq}

<ExpandableCard title="Can AI break Ethereum's cryptography?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked can AI break ethereum's cryptography?">

Not as far as anyone has shown. No AI technique is publicly known to break the signatures that protect Ethereum accounts and validators, and many researchers consider a sudden break unlikely. They are preparing anyway, because a better algorithm could appear at any time and wouldn't need new kinds of hardware. Moving to conservative, hash-based cryptography reduces that risk.

</ExpandableCard>

<ExpandableCard title="Why are AI and quantum computing treated as one problem?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked why are AI and quantum treated as one problem?">

Both could weaken the math that today's signatures rely on, and replacing elliptic-curve cryptography with hash-based cryptography addresses that for both. Treating them as one program avoids two separate migrations. The software side of the AI threat needs its own answer, hardening and formal verification, and some researchers argue the two goals can pull against each other, for example when rushing new cryptography adds new code to secure.

</ExpandableCard>

<ExpandableCard title="Does AI help defenders too?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked does AI help defenders too?">

Yes. The same tools that help attackers find bugs also help defenders, auditors and client teams find and fix them first. AI can also make formal verification faster to do. The goal of hardening is to make sure defenders get there first.

</ExpandableCard>

<ExpandableCard title="Does 'post-AI' mean Ethereum is safe from any future AI?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked does post-AI mean safe from any future AI?">

No. "Post-AI" is a goal, not a guarantee: critical code backed by formal proofs, security findings that others have reproduced, and many independent client teams. No system can be certified safe against every future capability. The aim is to make Ethereum as hard to break as possible, and to keep improving it.

</ExpandableCard>

## Further reading {#further-reading}

- [Mission PQAI: futureproofing Ethereum for the post-quantum and AI era](https://pq.ethereum.org) - _Ethereum Foundation_
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_
- [PQAI #1: One hash to rule them all: Keccak-256 for Ethereum's post-quantum, post-AI era](https://blog.ethereum.org/2026/11/24/pqai-1) - _Ethereum Foundation_
- [PQAI #2: Cryptographic War Mode](https://blog.ethereum.org/2026/12/08/pqai-2) - _Ethereum Foundation_
- [A security warning about the BN254 curve](https://blog.ethereum.org/2026/12/06/bn254-security-warning) - _Ethereum Foundation_
- [An Ethlabs view on post-quantum and post-AI timelines](https://ethereum-magicians.org/t/an-ethlabs-view-on-post-quantum-and-post-ai-timelines-pqai27/30351) - _Ethlabs_
- [Initial thoughts on pqai27](https://hackmd.io/@mikeneuder/thoughts-on-pqai27) - _Mike Neuder_
- [Verified zkEVM project](https://verified-zkevm.org/) - _Ethereum Foundation_
- [Quantum resistance](/roadmap/security/quantum-resistance/)
- [Why security matters](/security/)
