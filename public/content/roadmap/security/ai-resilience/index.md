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
  - AI and quantum computing do not require most ETH holders to do anything today
---

In just a few years, AI models have gone from barely finishing a line of code to finding real vulnerabilities in some of the most heavily reviewed software in the world. For a network built to protect value for decades, that changes the security picture. This page explains what AI changes for Ethereum, what it doesn't, and how the protocol is being hardened in response.

The Ethereum Foundation is preparing for advanced AI and [the threat from quantum computers](/roadmap/security/quantum-resistance/) together, because much of the same work addresses both. The goal is an Ethereum that is "post-quantum" and "post-AI": built to stay secure in a world with both.

<ExpandableCard title="Is Ethereum at risk from AI today?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked is ethereum at risk from AI today?">

No publicly known AI technique can break the signatures that protect Ethereum accounts, and most ETH holders don't need to do anything because of AI. The nearer risk is in software: AI is making bugs in code easier to find, which is why the teams that build Ethereum's clients and apps are hardening their code now. Researchers also expect AI to speed up research that could eventually weaken the math behind today's signatures. Validators are planned to move to quantum-safe signatures first. As a precaution, automatic penalties for conflicting validator votes are scheduled to pause on Mainnet from January 7, 2027, because one forged group signature could be used to penalize many validators at once.&#x2060;<sup>[[12]](#further-reading)</sup> The [pause is temporary](/roadmap/security/#faster-finality), but its end date has not yet been confirmed.

</ExpandableCard>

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

Cryptographic assumptions can also weaken suddenly. In December 2026, Ethereum Foundation researchers warned that BN254, an elliptic curve used by some privacy apps and zero-knowledge proof systems, "should now be treated as insecure, including against classical, non-quantum attackers."&#x2060;<sup>[[2]](#further-reading)</sup> The warning didn't say how the weakness was found. It came days after US security agencies said AI companies had disclosed discoveries affecting some cryptography in use, while assessing no immediate, widespread threat.&#x2060;<sup>[[3]](#further-reading)</sup> The warning does not affect the security of Ethereum's consensus or of ordinary accounts, and ETH and tokens in ordinary wallets need no action. People who use apps that rely on BN254 should follow those apps' guidance.

## How Ethereum is responding {#how-ethereum-is-responding}

Ethereum's answer to AI is not a single feature. It's a commitment to **hardening**: making every layer harder to break, even for an attacker with much better tools.

### Conservative cryptography {#conservative-cryptography}

The Ethereum Foundation is advocating a move to **hash-based cryptography**, which relies on some of the most conservative and well-studied math available. Ethereum already depends on the security of hash functions. The new signature schemes still need careful review of how they use those functions and of how they are implemented. Ethereum Foundation researchers recommend the Keccak family of hash functions for all of this work, including Keccak-256, the hash function Ethereum has used since launch, because Keccak has withstood years of attempts to break it and still has a wide safety margin.&#x2060;<sup>[[4]](#further-reading)</sup>

The same move protects against quantum computers, which is why the two threats share one plan. Validator signatures, user accounts and the data that [rollups](/glossary/#rollups) publish would all switch over, though which signature scheme accounts will use is still being decided. [How Ethereum is preparing for quantum computers](/roadmap/security/quantum-resistance/#the-plan) explains each part in more detail.

### Formal verification {#formal-verification}

Testing can show that code works in the cases someone thought to test. **Formal verification** goes further: it uses mathematical proof to show that code behaves exactly as its specification says, which can rule out whole classes of bugs that the specification and proof cover. That matters more when attackers can search for bugs at machine speed.

Ethereum's researchers want core components to be formally verified. EthLib is one example: a library of Ethereum's building blocks, from hash functions and signatures to consensus rules, with machine-checked proofs.&#x2060;<sup>[[5]](#further-reading)</sup> The Ethereum Foundation also supports formal verification of zkEVMs, the systems that prove Ethereum transactions were executed correctly, along with the proof systems they rely on.&#x2060;<sup>[[6]](#further-reading)</sup>

### Security before features {#security-before-features}

The Ethereum Foundation has doubled the size of its protocol security team, and has pulled one of its own proposals out of the originally planned [Hegotá upgrade](/roadmap/hegota/) to free up engineering time for hardening.&#x2060;<sup>[[1]](#further-reading)</sup> In December 2026, it made post-quantum and AI security the top priority for everyone on its staff, "even at the expense of progress on other roadmaps."&#x2060;<sup>[[7]](#further-reading)</sup>

A simpler protocol also gives attackers less to work with. [Simplifying Ethereum](/roadmap/security/#simpler-and-more-efficient-protocol) and removing technical debt is part of the same effort.

### Many independent teams {#independent-teams}

Ethereum runs on [several independently built clients](/developers/docs/nodes-and-clients/client-diversity/), which helps limit the damage a bug in any one of them can do. The [bug bounty program](/bug-bounty/) rewards anyone who finds a problem and reports it responsibly, and AI tools can help every one of these teams find and fix problems faster.

## What this means for you {#what-this-means-for-you}

- **If you hold ETH:** most holders don't need to do anything today because of these threats. If a later upgrade gives you new ways to secure your account, support will vary by wallet, so follow your wallet's official announcements. **No upgrade will ever require you to send your ETH to anyone or share your recovery phrase.** Expect scammers to use headlines about AI and broken cryptography to create panic.
- **If you run a validator:** keep your client software up to date and [check the current notice for validators](/staking/#validator-notice).
- **AI has also changed scams.** Deepfake videos, cloned voices and AI chatbots that point to fake websites are all in use today. [Learn how to spot crypto scams](/security/scams/).
- **If you let AI agents use your wallet:** give them a separate account with only the funds they need, and set spending limits. [Learn how to manage approvals and delegations](/security/ethereum/#manage-approvals-permits-and-delegations).
- **If you build on Ethereum:** assume attackers have AI tools that can read your code faster than any human. Use audits, formal methods and bug bounties, and use the same AI tools to look for problems before attackers do. If your app, rollup or bridge relies on BN254 proofs, re-examine its defenses now.

## Timeline {#timeline}

AI resilience shares its timeline with the [move to quantum-safe cryptography](/roadmap/security/quantum-resistance/#timeline). These are targets for the network, not commitments or deadlines for wallet users, and they may shift.

- **Heze, then Izar (dates open):** Heze and an execution-layer companion let validators register quantum-resistant keys. Izar is planned to switch validators to them&#x2060;<sup>[[11]](#further-reading)</sup>
- **Bogotá (working target: late first quarter or early second quarter of 2027):** this upgrade is planned to let accounts opt in to quantum-resistant signatures. Core developers kept this target on 29 December 2026, but it is not a confirmed date&#x2060;<sup>[[11]](#further-reading)</sup>
- **First half of 2027 (Ethlabs' target):** the target Ethlabs set on 8 December 2026 for a post-quantum, AI-resilient Ethereum base layer. It does not mean that every wallet, app and layer 2 network will have moved by then&#x2060;<sup>[[8]](#further-reading)</sup>

<LinkWithArrow href="https://pq.ethereum.org/plan/">See the latest on Ethereum's post-quantum plan</LinkWithArrow>

## Frequently asked questions {#faq}

<ExpandableCard title="Can AI break Ethereum's cryptography?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked can AI break ethereum's cryptography?">

Not as far as anyone has shown. No AI technique is publicly known to break the signatures that protect Ethereum accounts and validators, and many researchers consider a sudden break unlikely. They are preparing anyway, because a better algorithm could appear at any time. Moving to conservative, hash-based cryptography reduces that risk.

</ExpandableCard>

<ExpandableCard title="Why are AI and quantum computing treated as one problem?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked why are AI and quantum treated as one problem?">

Both could weaken the math that today's signatures rely on, and replacing elliptic-curve cryptography with hash-based cryptography addresses that for both. Treating them as one program avoids two separate migrations. The software side of the AI threat needs its own answer: hardening and formal verification. Some researchers see the two goals as separate rather than complementary, and point out that rewriting client software for new cryptography adds new code to secure.&#x2060;<sup>[[9]](#further-reading)</sup>

</ExpandableCard>

<ExpandableCard title="Does 'post-AI' mean Ethereum is safe from any future AI?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked does post-AI mean safe from any future AI?">

No. "Post-AI" is a goal, not a guarantee. The Ethlabs researchers behind the 2027 plan describe it as cryptography that rests on as few assumptions as possible, and client software hardened against AI models that find bugs at scale.&#x2060;<sup>[[10]](#further-reading)</sup> No system can be certified safe against every future capability. The aim is to make Ethereum as hard to break as possible, and to keep improving it.

</ExpandableCard>

## Further reading {#further-reading}

1. [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_
2. [A security warning about the BN254 curve](https://blog.ethereum.org/2026/12/06/bn254-security-warning) - _Ethereum Foundation_
3. [Joint statement on recent advances in cryptographic and cybersecurity capabilities](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) - _CISA, NSA and ONCD_
4. [PQAI #1: One hash to rule them all: Keccak-256 for Ethereum's post-quantum, post-AI era](https://blog.ethereum.org/2026/11/24/pqai-1) - _Ethereum Foundation_
5. [EthLib: formally verified Ethereum primitives](https://github.com/ethereum/EthLib) - _GitHub_
6. [Verified zkEVM project](https://verified-zkevm.org/) - _Ethereum Foundation_
7. [PQAI #2: Cryptographic War Mode](https://blog.ethereum.org/2026/12/08/pqai-2) - _Ethereum Foundation_
8. [Ethereum's post-quantum plan](https://pq.ethereum.org/plan/) - _Ethereum Foundation_
9. [Initial thoughts on pqai27](https://hackmd.io/@mikeneuder/thoughts-on-pqai27) - _Mike Neuder_
10. [An Ethlabs view on post-quantum and post-AI timelines](https://ethereum-magicians.org/t/an-ethlabs-view-on-post-quantum-and-post-ai-timelines-pqai27/30351) - _Ethlabs_
11. [All Core Devs Execution call #252, 29 December 2026](https://forkcast.org/calls/acde/252/) - _Forkcast_
12. [Consensus layer upgrade for January 7, 2027: temporarily pausing automatic attester slashings](https://blog.ethereum.org/2026/12/29/cl-upgrade-jan727) - _Ethereum Foundation_

- [Preparing Ethereum for quantum computers](/roadmap/security/quantum-resistance/)
- [Why security matters](/security/)
