---
title: Post-quantum cryptography on Ethereum
description: How Ethereum is preparing for the post-quantum era, what is vulnerable, and what is being built to protect it.
lang: en
image: /images/roadmap/roadmap-future.png
alt: "Ethereum roadmap"
template: roadmap
summaryPoints:
  - Quantum computers will eventually threaten the cryptography Ethereum uses today
  - The Ethereum Foundation is advocating a move to hash-based cryptography, with an ambitious target of the first half of 2027
  - Your funds are safe today and wallet software will guide you through future migration
---

Quantum computers will eventually be able to break the cryptographic methods that secure Ethereum and most other digital systems today. This page explains what that means, how the network is proactively developing improvements to mitigate this risk, and what you need to know.

The same upgrades also prepare Ethereum for [advances in AI](/roadmap/security/ai-resilience/), which could speed up attacks on today's cryptography without new kinds of hardware. Together, the effort is known as **PQAI**: making Ethereum post-quantum and "post-AI".

## Why post-quantum cryptography matters {#why-post-quantum-matters}

Ethereum relies on several forms of [cryptography](/glossary/#cryptography) to keep the network secure and protect user funds. The most important are:

- **Elliptic curve digital signature algorithm (ECDSA)**: The cryptography used to sign transactions. Your Ethereum account's security depends on this.
- **BLS signatures**: Used by [validators](/glossary/#validator) to reach [consensus](/glossary/#consensus) on the state of the network.
- **KZG polynomial commitments**: Used for [data availability](/glossary/#data-availability) in Ethereum's scaling roadmap.
- **ZK-proof systems**: Used by rollups and other applications to verify computations offchain.

All of these rely on mathematical structures, such as Abelian groups, that are hard for classical computers but can be solved efficiently by a quantum computer using [Shor's algorithm](https://en.wikipedia.org/wiki/Shor%27s_algorithm).

### When will quantum computers threaten Ethereum? {#when-will-quantum-computers-threaten-ethereum}

In March 2026, Google Quantum AI published research estimating that breaking 256-bit elliptic curve cryptography (the type Ethereum uses for account signatures) could require roughly 1,200 logical qubits. Previous estimates put this number much higher. Google has set a 2029 internal deadline for migrating its own systems to post-quantum cryptography.

Current quantum hardware is far from this scale, operating with a few thousand noisy physical qubits. Logical qubits (which correct for errors and perform reliable computation) require many physical qubits each. **The gap between current hardware and what is needed to break Ethereum's cryptography remains significant, but it is narrowing faster than many expected.** Notably, the U.S. National Institute of Standards and Technology (NIST) anticipates deprecating ECDSA by 2030 and disallowing it by 2035.

This is not an imminent threat from quantum computers. But cryptographic transitions take years, and Ethereum is designed to last for decades. Advances in AI add a second reason not to wait: a better algorithm against today's cryptography could run on existing classical computers as soon as someone found it. In late 2026 the Ethereum Foundation made this work its top priority, and its researchers are aiming for the first half of 2027.

## Four areas vulnerable to quantum attack {#four-vulnerable-areas}

In February 2026, Vitalik Buterin [published a roadmap](https://x.com/VitalikButerin/status/2027075026378543132) identifying four distinct areas of Ethereum's cryptography that need post-quantum upgrades. Each has different challenges and different solution paths.

### 1. Consensus-layer BLS signatures {#consensus-bls}

**What it does**: Ethereum's [proof-of-stake](/glossary/#pos) protocol uses BLS signatures to aggregate votes from hundreds of thousands of validators. BLS allows many signatures to be combined into one, keeping the network efficient.

**Why it is vulnerable**: BLS signatures rely on elliptic curve pairings, which a quantum computer could break.

**The approach**: The Lean Consensus roadmap includes developing two complementary tools:
- **leanXMSS**: Ethereum will replace BLS signatures with leanXMSS, a hash-based signature scheme for validators. Hash-based signatures are considered quantum-safe because they rely only on the security of hash functions, which quantum computers weaken but do not break.
- **leanVM**: A minimal zkVM (zero-knowledge virtual machine) for SNARK-based signature aggregation. Because hash-based signatures are significantly larger (thousands of bytes compared to 96 bytes for BLS), switching to leanXMSS would produce significantly more data per slot. To solve this, leanVM acts as an aggregation engine, compressing many signatures into one compact proof. This preserves the efficiency benefits of combining many signatures into one, even after switching to quantum-safe schemes.

<ExpandableCard title="Why can't Ethereum just replace BLS with a quantum-safe scheme?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked why cant ethereum just replace BLS?">

The aggregation property that makes BLS efficient (combining hundreds of thousands of signatures into one) does not have an obvious quantum-safe equivalent. Post-quantum signatures are also much larger than BLS signatures. Simply swapping one for the other would make Ethereum's consensus layer significantly slower and more expensive. That is why the team is building leanVM, a tool that uses zero-knowledge proofs to aggregate quantum-safe signatures efficiently.

</ExpandableCard>

### 2. Data availability: KZG commitments {#data-availability-kzg}

**What it does**: KZG polynomial commitments ensure that data (particularly [blob](/glossary/#proto-danksharding) data from rollups) is available on the network without requiring every node to download all of it.

**Why it is vulnerable**: KZG commitments rely on elliptic curve pairings, the same mathematical structure that quantum computers can attack.

**Current mitigation**: KZG commitments use a "trusted setup" where many participants contributed randomness. As long as at least one participant was honest and discarded their secret, the setup is secure, even against quantum computers attempting to reverse-engineer it after the fact.

**Long-term solution**: Replace KZG with hash-based commitments, proven with STARKs, which rely on hash functions rather than elliptic curves. A draft proposal (EIP-8479) describes how this would work for data availability sampling. It is still being researched for efficiency and practicality at Ethereum's scale.

### 3. Account signatures: ECDSA {#eoa-signatures}

**What it does**: Every standard Ethereum account (externally owned account, or [EOA](/glossary/#eoa)) uses ECDSA on the secp256k1 curve to sign transactions. This is what protects your funds.

**Why it is vulnerable**: For any account that has sent a transaction, the public key is exposed onchain. A quantum computer could derive the private key from this exposed public key data.

**Important nuance**: Accounts that have only received ether and never sent a transaction have not exposed their public key. Only the address (a hash of the public key) is visible, which provides some additional protection.

**The approach**: Rather than a single protocol-wide switch, Ethereum plans to use [account abstraction](/roadmap/account-abstraction/) to give users **signature agility**. Frame transactions (EIP-8141), scheduled for the [Hegotá](/roadmap/hegota/) upgrade, let an account adopt a new signature scheme without waiting for the entire protocol to change. They don't choose a scheme or move anyone automatically: wallets would offer the switch. Which post-quantum signature scheme accounts will use is still being decided.

Moving an account fully also means retiring its old key. Apps and contracts that still accept the old ECDSA signature, such as token permits, would otherwise leave a way in. EIP-8151, being considered for Hegotá, would close the paths that go through `ecrecover`; contracts with their own ECDSA verifiers need their own fixes.

<ExpandableCard title="Does EIP-7702 make my account quantum-safe?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

Not on its own. An EIP-7702 delegation adds smart contract code to your account, but your original ECDSA key still controls it. A quantum-safe account needs a new signature scheme and a way to retire the old key.

</ExpandableCard>

### 4. Application-layer ZK-proofs {#zk-proofs}

**What it does**: Proof systems are used by L2 rollups to verify computations without re-executing them, and, where an application implements the zero-knowledge property, to prove statements without revealing the private inputs behind them.

**Why it is vulnerable**: Many popular ZK-proof systems (SNARKs using elliptic curve pairings) rely on quantum-vulnerable assumptions.

**The approach**: STARKs, which rely on hash functions rather than elliptic curves, are already quantum-resistant and are used by several rollups. Natural ecosystem adoption of STARK-based systems is already providing post-quantum security at the application layer.

## NIST standards {#nist-standards}

In August 2024, the U.S. National Institute of Standards and Technology (NIST) [finalized three post-quantum cryptography standards](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards). These matter because they give the entire technology industry, including Ethereum, a shared set of vetted algorithms to build on rather than each project inventing its own.

| Standard | Name | Type | Use case |
|----------|------|------|----------|
| FIPS 203 | ML-KEM | Lattice-based | Key encapsulation (key exchange) |
| FIPS 204 | ML-DSA (Dilithium) | Lattice-based | Digital signatures |
| FIPS 205 | SLH-DSA (SPHINCS+) | Hash-based | Digital signatures |

These standards provide a foundation for the broader industry's post-quantum transition. Ethereum's work builds on and extends these, with particular focus on the unique challenges of a decentralized network where efficiency and aggregation matter.

## The Ethereum Foundation's approach {#ef-approach}

The Ethereum Foundation formed a dedicated Post-Quantum Security team in January 2026, led by Thomas Coratger. In November 2026 it [set out a plan](https://blog.ethereum.org/2026/11/23/pqai-0) to move every layer of Ethereum to hash-based cryptography, citing AI as a more urgent risk than quantum computers. It doubled its protocol security team, and in December 2026 it [made this work](https://blog.ethereum.org/2026/12/08/pqai-2) the top priority for everyone on its staff. Progress is tracked publicly at [pq.ethereum.org](https://pq.ethereum.org).

### Current activity (as of December 2026) {#current-activity}

- **Devnets**: Test networks are prototyping each part of the move. pq-devnet-1 replaced validators' BLS signatures with hash-based XMSS signatures aggregated by leanVM, and the Daisugi devnet was the first to make user transactions quantum-safe.
- **One hash**: Ethereum Foundation researchers [recommend Keccak-256](https://blog.ethereum.org/2026/11/24/pqai-1), already used across Ethereum, as the single hash function for its hash-based cryptography.
- **Hegotá scope**: Frame transactions (EIP-8141) are scheduled for Hegotá. Client teams are deciding how much else the upgrade should carry, including validator post-quantum key registration (EIP-8483).
- **Formal verification**: Researchers want core components formally verified against their specifications, so whole classes of bugs are ruled out before launch.
- **Open-source implementations**: leanSpec, leanSig, leanVM and related tools are available under the [leanEthereum GitHub organization](https://github.com/leanEthereum).
- **NIST alignment**: Ethereum's work builds on the post-quantum cryptography standards finalized by NIST in August 2024, such as SLH-DSA, a hash-based signature standard.

### Migration milestones {#migration-milestones}

The work is planned as a series of upgrades that introduce post-quantum cryptography step by step. Hegotá comes first: frame transactions are scheduled for it, and a post-quantum key registry for validators is proposed. Later upgrades would bring native post-quantum transactions, post-quantum validator signatures (leanXMSS) and post-quantum data availability sampling, ending with a fully hash-based base layer. Beyond Hegotá, none of these upgrades has a date or a settled scope, and names and ordering may change. [pq.ethereum.org](https://pq.ethereum.org) tracks the latest proposed sequence.

**Target**: Ethereum Foundation researchers are aiming for the first half of 2027, an ambitious target with a timeline review planned for January 2027. The Ethereum Foundation [favors](https://blog.ethereum.org/2026/12/08/pqai-2) shipping Hegotá in the first quarter of 2027, which would let user accounts move to quantum-safe signatures. Ways to bring validators across on the same timeline are still being explored. Wallets, apps, bridges and custodians will need time to migrate after that, and no protocol date can guarantee they do. Follow the [latest plan at pq.ethereum.org](https://pq.ethereum.org).

## What do users need to do? {#what-users-need-to-do}

**Right now: nothing.** Your funds are safe. No quantum computer today can threaten Ethereum's cryptography. **Ignore anyone who asks you to "migrate" or "register" your wallet keys, or to send your ETH somewhere to upgrade it.** These are scams.

**In the future**: Once wallets support post-quantum signatures, you will want to move your account to them. Broad support is expected after the Hegotá upgrade, and some smart account wallets may offer it earlier. Your wallet will guide you through this transition.

If your account has never sent a transaction (meaning your public key has not been exposed onchain), it has an additional layer of protection. But all accounts should eventually migrate.

The question of how to handle dormant wallets (accounts whose owners may not be aware of the need to migrate) is an open governance topic. The Ethereum community has not yet reached consensus on this.

## Frequently asked questions {#faq}

<ExpandableCard title="Can quantum computers steal my ETH today?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked can quantum computers steal my ETH today?">

**No.** No quantum computer today can break Ethereum's cryptography. Current quantum hardware is far from the scale needed. The work described on this page is preparation for the future, not a response to an active threat.

</ExpandableCard>

<ExpandableCard title="When could quantum computers become a threat?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked when could quantum computers become a threat?">

Estimates vary. Google's March 2026 research suggests the hardware needed to break 256-bit elliptic curve cryptography could arrive sometime around the end of this decade at the earliest, but significant engineering challenges remain. Most researchers consider a realistic threat to be several years away at minimum. The honest answer is that no one knows the exact timeline, which is precisely why preparing now is important.

</ExpandableCard>

<ExpandableCard title="Will I need to do anything to protect my wallet?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked will I need to do anything?">

Eventually, yes. Once post-quantum signature schemes are available on Ethereum, users will want to migrate their accounts. Wallet software will likely handle this transition for you. For now, there is nothing you need to do. When action is needed, the Ethereum community and wallet developers will provide clear guidance and tools.

</ExpandableCard>

<ExpandableCard title="What about my tokens, NFTs, and DeFi positions?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about tokens NFTs DeFi?">

Assets on Ethereum are controlled by account signatures. Once your account is migrated to a quantum-safe signature scheme, everything in that account is protected. You do not need to migrate each asset individually. Smart contracts that hold funds (like DeFi protocols) may need their own upgrades depending on what cryptographic primitives they use internally.

</ExpandableCard>

<ExpandableCard title="Is Ethereum behind other blockchains on this?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked is Ethereum behind?">

No. Ethereum has one of the most structured post-quantum programs of any blockchain: a dedicated team, funded research, weekly devnets, and a published migration roadmap, treating quantum computing as a first-class design constraint. No blockchain has completed a full post-quantum transition yet. According to Ethereum Foundation estimates, Ethereum's quantum-vulnerable dormant fund exposure is approximately 0.1%, drastically lower than other major blockchain networks.

</ExpandableCard>

<ExpandableCard title="What is 'harvest now, decrypt later'?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what is harvest now decrypt later?">

"Harvest now, decrypt later" is an attack where someone records encrypted data today, then decrypts it later once a powerful enough quantum computer exists. It mainly threatens confidentiality, not ownership. Recording Ethereum transactions today doesn't let anyone steal funds retroactively, and past transactions stay valid. It does apply to encrypted data around Ethereum, such as private messages, privacy tools and custody systems.

For signatures, the risk is forward-looking: once a powerful enough quantum computer exists, an exposed public key (from any account that has sent a transaction) could be used to sign new transactions. That is why accounts need to move to quantum-safe signatures before such a computer exists.

</ExpandableCard>

## Further reading {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_
- [PQAI #2: Cryptographic War Mode](https://blog.ethereum.org/2026/12/08/pqai-2) - _Ethereum Foundation_
- [Preparing Ethereum for advanced AI](/roadmap/security/ai-resilience/)
- [Post-Quantum Cryptography Project](https://pse.dev/projects/post-quantum-cryptography) - _Privacy Stewards of Ethereum (PSE)_
- [NIST Post-Quantum Cryptography standards](https://csrc.nist.gov/projects/post-quantum-cryptography) - _NIST_
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_
- [Quantum frontiers may be closer than they appear](https://blog.google/innovation-and-ai/technology/safety-security/cryptography-migration-timeline/) - _Google_
- [KZG and trusted setups](/roadmap/danksharding/#what-is-kzg)
- [Lean Week Cambridge (2025) leanVM + PQ workshop resources](https://github.com/leanEthereum/pm/blob/main/workshops-and-interops/2025/lean-week-cambridge/index.md) - _Lean Ethereum_
- [PQ Transaction Signatures ACD Breakout Calls](https://youtube.com/playlist?list=PLJqWcTqh_zKEOum3uR0odkH59fmGUYuZB) - _Ethereum Foundation_
- [PQ Interop ACD Breakout Calls](https://youtube.com/playlist?list=PLJqWcTqh_zKF_Q9HNXBLW_AtktsjToTIu) - _Ethereum Foundation_
- [Lean Ethereum & Post-Quantum Security YouTube Playlist](https://youtube.com/playlist?list=PLJqWcTqh_zKGGuO_q1dgYLsfUoX1sNhWM) - _Ethereum Foundation_
- [Panel interview post-quantum resistance](https://youtu.be/5DRDjeMmOPw) - _Bankless Podcast_
- [Account abstraction on Ethereum](/roadmap/account-abstraction/)
- [strawmap.org](https://strawmap.org/) - _EF Architecture_
- [Superpositioned: Analysis of the Quantum Computing Industry](https://www.superpositioned.co/) - _Saneel Sreeni_
