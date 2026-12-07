---
title: Post-quantum cryptography on Ethereum
description: Ethereum's plan and timeline for post-quantum security, what is vulnerable, and what you need to do.
lang: en
image: /images/roadmap/roadmap-future.png
alt: "Ethereum roadmap"
template: roadmap
summaryPoints:
  - No quantum computer can break Ethereum today, but Ethereum is not yet quantum-resistant
  - The Ethereum Foundation's target is post-quantum security before the end of 2027, replacing elliptic curves with hash-based cryptography
  - Your funds are safe today and there is nothing you need to do yet
---

**Is Ethereum quantum-resistant? Not yet, but it has a plan and a deadline.** No quantum computer today can break Ethereum's cryptography, and your funds are safe.

Ethereum is replacing the elliptic-curve cryptography it uses today with hash-based cryptography, and in December 2026 the Ethereum Foundation [set a goal](https://x.com/ethereumfndn/status/2128199550837948711) of reaching post-quantum security **before the end of 2027**. It is a goal, not a confirmed upgrade date.

This page lays out the plan, the timeline as it stands today, what is vulnerable and why, and what you need to do.

## The plan {#the-plan}

The upgrade changes three parts of Ethereum, and hardens all of them:

- **Consensus**: Validators sign with hash-based keys (leanXMSS), so [finality](/glossary/#finality) no longer depends on elliptic curves. A minimal zkVM, leanVM, combines their larger signatures into small proofs.
- **User accounts**: [Frame transactions](https://eips.ethereum.org/EIPS/eip-8141) let every account choose its own signature rules. That gives each account a route to a hash-based signature, and then a way to retire its old key.
- **Data**: [Blobs](/glossary/#proto-danksharding) switch from KZG commitments to hash-based commitments.
- **All layers**: Client code is hardened with formal verification and independent client teams, because AI tools now find software bugs faster than people can review them.

The hash-based parts use a single hash function, Keccak-256, which Ethereum already relies on for addresses and state. Building on hashes adds no new security assumption to Ethereum.

### What is decided, and what is still open {#decided-and-open}

The direction is settled. What remains is partly engineering and partly design choices that have not been made yet.

**Decided**

- Hash-based cryptography replaces elliptic curves across consensus, accounts and data.
- Keccak-256 is the recommended hash for all of it.
- Validators will sign with leanXMSS, and leanVM will combine their signatures.
- Frame transactions (EIP-8141), the route for accounts, are scheduled for the Hegotá upgrade.

**Still open**

- How to make consensus post-quantum: upgrade today's protocol (Gasper) or move to a new design.
- The signature scheme for accounts. Proposals center on leanSPHINCS, but the choice is not final.
- Whether the network can carry the larger signatures and proofs at full scale. Devnets are testing this now.
- What else stays in Hegotá, to be decided on 17 December 2026.
- How to handle dormant wallets, and getting every wallet, app, custodian, rollup and bridge to move its users across.

Whatever is decided, every piece has to be formally verified and tested across independent client teams before it ships.

### What the 2027 target means {#what-the-target-means}

The roadmap at [pq.ethereum.org](https://pq.ethereum.org) separates two outcomes:

- **Ready**: Consensus is post-quantum, and every user has a working route to move their account to post-quantum signatures. If today's cryptography broke earlier than expected, Ethereum could switch over and keep running, at reduced capacity.
- **Full capacity**: Post-quantum transactions and blob data run at full network scale. The pqai27 proposal treats this as a stretch goal for 2027.

No protocol date can guarantee the last step: wallets, apps, custodians, rollups and bridges all have to move their users across.

## Timeline {#timeline}

These are the dates as of December 2026. Everything after today is a target or a plan, not a commitment, and the dates may change.

| When | What | Status |
|------|------|--------|
| January 2026 | Ethereum Foundation forms a dedicated Post-Quantum team | Done |
| October 2026 | Second annual post-quantum research week in Cambridge, UK | Done |
| November 2026 | At Devcon, December 2028 is put forward as a target. Ethlabs publishes [pqai27](https://ethereum-magicians.org/t/an-ethlabs-view-on-post-quantum-and-post-ai-timelines-pqai27/30351), a proposal to reach post-quantum security in 2027 | Done |
| 12 November 2026 | Validator post-quantum key registration ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)) is proposed for Hegotá | Done |
| 24 November 2026 | EF researchers [recommend Keccak-256](https://blog.ethereum.org/2026/11/24/pqai-1) as the single hash for Ethereum's hash-based cryptography | Done |
| 2 December 2026 | The Ethereum Foundation [commits](https://x.com/ethereumfndn/status/2128199550837948711) to helping Ethereum reach post-quantum security before the end of 2027 | Done |
| 3 December 2026 | All six execution client teams prefer removing FOCIL from Hegotá, to free up time for post-quantum work | Formal decision expected 10 December |
| 17 December 2026 | Core developers decide the final scope of Hegotá | Scheduled |
| January 2027 | Timeline review | Scheduled |
| 26 January 2027 | [Glamsterdam](/roadmap/glamsterdam/) mainnet upgrade (not a post-quantum upgrade) | Target, if the 15 December testnet upgrade goes cleanly |
| 2027 | Hegotá: frame transactions and validator key registration | Planned, no date set |
| After Hegotá | I* and J*: post-quantum transactions, consensus and data | Planned |
| December 2027 | Post-quantum security | Target |

### Migration milestones {#migration-milestones}

Post-quantum cryptography arrives over several network upgrades. I* and J* are placeholder names for the upgrades after Hegotá. The contents and ordering may change.

| Upgrade | What it introduces |
|---------|--------------------|
| Hegotá | **Frame transactions** (EIP-8141): accounts can set their own signature rules, the route to post-quantum account signatures. **Post-quantum key registration** (EIP-8483): validators register post-quantum keys ahead of time, for a later upgrade to use. Registering does not switch anything on. |
| I* | **Post-quantum transactions** with leanSPHINCS, a hash-based signature scheme. **leanVM proofs** on the consensus layer. |
| J* | **Post-quantum attestations**: validators vote with leanXMSS signatures. **Post-quantum data sampling** for blobs. A fully hash-based Ethereum. |

You can follow each step on [Forkcast's PQAI tracker](https://forkcast.org/pqai/) and at [pq.ethereum.org](https://pq.ethereum.org).

## Why post-quantum cryptography matters {#why-post-quantum-matters}

Ethereum relies on several forms of [cryptography](/glossary/#cryptography) to keep the network secure and protect user funds. The most important are:

- **Elliptic curve digital signature algorithm (ECDSA)**: The cryptography used to sign transactions. Your Ethereum account's security depends on this.
- **BLS signatures**: Used by [validators](/glossary/#validator) to reach [consensus](/glossary/#consensus) on the state of the network.
- **KZG polynomial commitments**: Used for [data availability](/glossary/#data-availability) in Ethereum's scaling roadmap.
- **ZK-proof systems**: Used by rollups and other applications to verify computations offchain.

All of these rely on mathematical structures, such as Abelian groups, that are hard for classical computers but can be solved efficiently by a quantum computer using [Shor's algorithm](https://en.wikipedia.org/wiki/Shor%27s_algorithm).

### When will quantum computers threaten Ethereum? {#when-will-quantum-computers-threaten-ethereum}

**Probably not before the end of this decade, but no one can say for sure.** The earliest serious estimates point to around 2030, and AI-driven research makes any date harder to call. That uncertainty is why Ethereum is moving now rather than waiting.

In March 2026, Google Quantum AI published research estimating that breaking 256-bit elliptic curve cryptography (the type Ethereum uses for account signatures) could require roughly 1,200 logical qubits. Previous estimates put this number much higher. Google has set a 2029 internal deadline for migrating its own systems to post-quantum cryptography.

Current quantum hardware is far from this scale, operating with a few thousand noisy physical qubits. Logical qubits (which correct for errors and perform reliable computation) require many physical qubits each. **The gap between current hardware and what is needed to break Ethereum's cryptography remains significant, but it is narrowing faster than many expected.** Notably, the U.S. National Institute of Standards and Technology (NIST) anticipates deprecating ECDSA by 2030 and disallowing it by 2035.

This is not an imminent threat. But cryptographic transitions take years, and Ethereum's security model is designed to last centuries. Ethereum's response is the **Lean Ethereum** roadmap, a deliberate, multi-year mission to rebuild Ethereum around primitives that will survive any cryptographic threat.

### Why the timeline moved forward {#why-the-timeline-moved}

Until late 2026, the plan targeted about 2029. Two things brought it forward:

- **AI is speeding up every threat at once.** AI models already find bugs in production software faster than people can review them, and are starting to improve on decades-old algorithms. That does not mean AI will break the maths behind cryptography, but it makes it much harder to say when any break could arrive. The effort is now called **PQAI**: post-quantum and post-AI.
- **New cryptography research landed in weeks, not years.** In late November 2026, Anthropic published research on structured lattices, the maths behind the lattice-based NIST standards. It does not break those schemes in practice today, and Ethereum's plan is built on hash-based cryptography instead. On 6 December 2026, the Ethereum Foundation [warned that the BN254 curve](https://blog.ethereum.org/2026/12/06/bn254-security-warning), used by some zero-knowledge applications, should be treated as insecure even against ordinary computers. Ethereum L1 and ETH in ordinary wallets are not affected.

"Post-AI" is a resilience goal, not a guarantee. It means resting on as few cryptographic assumptions as possible and hardening the code that runs the network. It does not mean any system is safe from every future capability.

## Four areas vulnerable to quantum attack {#four-vulnerable-areas}

In February 2026, Vitalik Buterin [published a roadmap](https://x.com/VitalikButerin/status/2027075026378543132) identifying four distinct areas of Ethereum's cryptography that need post-quantum upgrades. Each has different challenges and different solution paths.

### 1. Consensus-layer BLS signatures {#consensus-bls}

**What it does**: Ethereum's [proof-of-stake](/glossary/#pos) protocol uses BLS signatures to aggregate votes from hundreds of thousands of validators. BLS allows many signatures to be combined into one, keeping the network efficient.

**Why it is vulnerable**: BLS signatures rely on elliptic curve pairings, which a quantum computer could break.

**The approach**: The Lean Consensus roadmap includes developing two complementary tools:
- **leanXMSS**: Ethereum will replace BLS signatures with leanXMSS, a hash-based signature scheme for validators. Hash-based signatures are considered quantum-safe because they rely only on the security of hash functions, which quantum computers weaken but do not break.
- **leanVM**: A minimal zkVM (zero-knowledge virtual machine) for SNARK-based signature aggregation. Because hash-based signatures are significantly larger (about 2,400 bytes for leanXMSS compared to 96 bytes for BLS), switching to leanXMSS would produce significantly more data per slot. To solve this, leanVM acts as an aggregation engine, compressing the data by 250x. This preserves the efficiency benefits of combining many signatures into one, even after switching to quantum-safe schemes.

Validators will register their post-quantum keys ahead of time (EIP-8483, proposed for Hegotá), so a later upgrade can switch consensus over to them.

<ExpandableCard title="Why can't Ethereum just replace BLS with a quantum-safe scheme?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked why cant ethereum just replace BLS?">

The aggregation property that makes BLS efficient (combining hundreds of thousands of signatures into one) does not have an obvious quantum-safe equivalent. Post-quantum signatures are also much larger than BLS signatures. Simply swapping one for the other would make Ethereum's consensus layer significantly slower and more expensive. That is why the team is building leanVM, a tool that uses zero-knowledge proofs to aggregate quantum-safe signatures efficiently.

</ExpandableCard>

### 2. Data availability: KZG commitments {#data-availability-kzg}

**What it does**: KZG polynomial commitments ensure that data (particularly [blob](/glossary/#proto-danksharding) data from rollups) is available on the network without requiring every node to download all of it.

**Why it is vulnerable**: KZG commitments rely on elliptic curve pairings, the same mathematical structure that quantum computers can attack.

**Current mitigation**: KZG commitments use a "trusted setup" where many participants contributed randomness. As long as at least one participant was honest and discarded their secret, the setup is secure, even against quantum computers attempting to reverse-engineer it after the fact.

**Long-term solution**: Replace KZG with hash-based commitments, using STARK proofs for data availability. A draft proposal for post-quantum data sampling (EIP-8479) still needs prototypes and benchmarks. Until it ships, rollups can still be post-quantum secure by posting their data inside post-quantum transactions, at a higher cost.

### 3. Account signatures: ECDSA {#eoa-signatures}

**What it does**: Every standard Ethereum account (externally owned account, or [EOA](/glossary/#eoa)) uses ECDSA on the secp256k1 curve to sign transactions. This is what protects your funds.

**Why it is vulnerable**: For any account that has sent a transaction, the public key is exposed onchain. A quantum computer could derive the private key from this exposed public key data.

**Important nuance**: Accounts that have only received ether and never sent a transaction have not exposed their public key. Only the address (a hash of the public key) is visible, which provides some additional protection.

**The approach**: Rather than a single protocol-wide migration, Ethereum plans to use [account abstraction](/roadmap/account-abstraction/) (specifically EIP-8141, frame transactions, scheduled for inclusion in the Hegotá upgrade) to give users **signature agility**. Individual accounts could switch to a post-quantum signature scheme without waiting for the entire protocol to change. Proposals currently center on leanSPHINCS, a hash-based scheme, but the choice is not final. Companion proposals would let an existing account move to a post-quantum scheme and then stop its old ECDSA key from authorizing anything.

This is a pragmatic approach. Users and wallets that want post-quantum protection early can adopt it voluntarily, while the broader migration happens over time.

### 4. Application-layer ZK-proofs {#zk-proofs}

**What it does**: Proof systems are used by L2 rollups to verify computations without re-executing them, and, where an application implements the zero-knowledge property, to prove statements without revealing the private inputs behind them.

**Why it is vulnerable**: Many popular ZK-proof systems (SNARKs using elliptic curve pairings) rely on quantum-vulnerable assumptions. One of these curves, BN254, is now considered unsafe even without a quantum computer. In December 2026 the Ethereum Foundation [advised](https://blog.ethereum.org/2026/12/06/bn254-security-warning) Tornado Cash users to calmly withdraw their funds, and rollups, bridges and apps that use BN254 proofs to review their defenses.

**The approach**: STARKs, which rely on hash functions rather than elliptic curves, are already quantum-resistant and are used by several rollups. Natural ecosystem adoption of STARK-based systems is already providing post-quantum security at the application layer.

## NIST standards {#nist-standards}

In August 2024, the U.S. National Institute of Standards and Technology (NIST) [finalized three post-quantum cryptography standards](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards). These matter because they give the entire technology industry, including Ethereum, a shared set of vetted algorithms to build on rather than each project inventing its own.

| Standard | Name | Type | Use case |
|----------|------|------|----------|
| FIPS 203 | ML-KEM | Lattice-based | Key encapsulation (key exchange) |
| FIPS 204 | ML-DSA (Dilithium) | Lattice-based | Digital signatures |
| FIPS 205 | SLH-DSA (SPHINCS+) | Hash-based | Digital signatures |

These standards provide a foundation for the broader industry's post-quantum transition. Ethereum's plan follows the hash-based path (leanSPHINCS builds on SPHINCS+, and leanXMSS is also hash-based), with particular focus on the unique challenges of a decentralized network where efficiency and aggregation matter.

## The Ethereum Foundation's approach {#ef-approach}

The Ethereum Foundation formed a dedicated Post-Quantum Security team in January 2026, led by Thomas Coratger. In December 2026 it put its full weight behind post-quantum security before the end of 2027, and it has doubled the size of its protocol security team. The work is tracked publicly at [pq.ethereum.org](https://pq.ethereum.org).

### Current activity (as of December 2026) {#current-activity}

- **Post-quantum devnets**: Client teams test post-quantum consensus on shared development networks, with each round larger than the last. Teams involved include Lighthouse, Grandine, Zeam, Ream Labs, and PierTwo.
- **Public calls**: Post-quantum consensus (PQ-CL) and execution (PQ-EL) breakout calls run alongside the All Core Devs calls. Agendas and recordings are public in the [ethereum/pm repository](https://github.com/ethereum/pm).
- **Poseidon Prize**: A $1 million research prize targeting improvements in hash-based cryptographic primitives.
- **Open-source implementations**: leanXMSS, leanVM, leanSpec (Python), leanSig (Rust), and leanMultisig are all available under the [leanEthereum GitHub organization](https://github.com/leanEthereum).
- **2nd Annual PQ Research Retreat**: Held in October 2026 in Cambridge, UK. [Recordings are public](https://pq.ethereum.org/cambridge).
- **NIST Alignment**: Ethereum's signature work follows the hash-based family that NIST standardized as SLH-DSA (FIPS 205).

## What do users need to do? {#what-users-need-to-do}

**Right now: nothing.** Your funds are safe. No quantum computer today can threaten Ethereum's cryptography.

**Watch out for scams.** Ignore anyone asking you to "migrate" or "register" your wallet keys today. No such step exists yet, and when one does, it will come through your wallet software.

**In the future**: Once post-quantum signature schemes are widely supported on Ethereum (expected after frame transactions arrive with the Hegotá upgrade), you will want to migrate your account to quantum-safe signatures. Wallet software will guide you through this transition.

If your account has never sent a transaction (meaning your public key has not been exposed onchain), it has an additional layer of protection. But all accounts should eventually migrate.

The question of how to handle dormant wallets (accounts whose owners may not be aware of the need to migrate) is an open governance topic. The Ethereum community has not yet reached consensus on this.

## Frequently asked questions {#faq}

<ExpandableCard title="Can quantum computers steal my ETH today?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked can quantum computers steal my ETH today?">

**No.** No quantum computer today can break Ethereum's cryptography. Current quantum hardware is far from the scale needed. The work described on this page is preparation for the future, not a response to an active threat.

</ExpandableCard>

<ExpandableCard title="When will Ethereum be quantum-resistant?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked when will Ethereum be quantum-resistant?">

The Ethereum Foundation's target is post-quantum security before the end of 2027. That means post-quantum consensus and a working route for every account to move to post-quantum signatures. Running at full capacity with post-quantum transactions and data may take longer, and every wallet and app still has to move its users across. A timeline review is planned for January 2027.

</ExpandableCard>

<ExpandableCard title="Why did the target move from 2029 to 2027?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked why did the target move?">

Estimates of the quantum hardware needed to break elliptic curves keep shrinking, and AI is speeding up both bug-finding and mathematical research. Neither threat can be dated with confidence, so the Ethereum community chose to move now while the cost of changing course is lowest. Core developers are cutting other features from the Hegotá upgrade to make room for the work.

</ExpandableCard>

<ExpandableCard title="When could quantum computers become a threat?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked when could quantum computers become a threat?">

Estimates vary. Google's March 2026 research suggests the hardware needed to break 256-bit elliptic curve cryptography could arrive sometime around the end of this decade at the earliest, but significant engineering challenges remain. Most researchers consider a realistic threat to be several years away at minimum. The honest answer is that no one knows the exact timeline, which is precisely why preparing now is important.

</ExpandableCard>

<ExpandableCard title="Will I need to do anything to protect my wallet?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked will I need to do anything?">

Eventually, yes. Once post-quantum signature schemes are available on Ethereum, users will want to migrate their accounts. Wallet software will likely handle this transition for you. For now, there is nothing you need to do. When action is needed, the Ethereum community and wallet developers will provide clear guidance and tools.

</ExpandableCard>

<ExpandableCard title="Does the BN254 warning affect my ETH?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does BN254 affect my ETH?">

No. ETH and tokens held in ordinary wallets are not affected, and Ethereum L1 is not at risk. The warning applies to applications that verify proofs on the BN254 curve, such as Tornado Cash and some other privacy tools. If you use one of them, follow that application's guidance and the [Ethereum Foundation's advice](https://blog.ethereum.org/2026/12/06/bn254-security-warning). Expect fake sites and fake recovery services.

</ExpandableCard>

<ExpandableCard title="What about my tokens, NFTs, and DeFi positions?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about tokens NFTs DeFi?">

Assets on Ethereum are controlled by account signatures. Once your account is migrated to a quantum-safe signature scheme, everything in that account is protected. You do not need to migrate each asset individually. Smart contracts that hold funds (like DeFi protocols) may need their own upgrades depending on what cryptographic primitives they use internally.

</ExpandableCard>

<ExpandableCard title="Is Ethereum behind other blockchains on this?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked is Ethereum behind?">

No. Ethereum has one of the most structured post-quantum programs of any blockchain: a dedicated team, funded research, weekly devnets, and a published migration roadmap, treating quantum computing as a first-class design constraint. No blockchain has completed a full post-quantum transition yet. According to Ethereum Foundation estimates, Ethereum's quantum-vulnerable dormant fund exposure is approximately 0.1%, drastically lower than other major blockchain networks.

</ExpandableCard>

<ExpandableCard title="What is 'harvest now, decrypt later'?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what is harvest now decrypt later?">

"Harvest now, decrypt later" is an attack where someone records encrypted data or exposed public keys today, then breaks the encryption later once a powerful enough quantum computer exists. For Ethereum, this is most relevant to accounts whose public keys are already exposed onchain (any account that has sent a transaction). This is one reason the community treats post-quantum migration as time-sensitive even though the quantum threat is not yet immediate.

</ExpandableCard>

## Further reading {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_
- [PQAI #1: Keccak-256 for Ethereum's post-quantum, post-AI era](https://blog.ethereum.org/2026/11/24/pqai-1) - _Ethereum Foundation_
- [A security warning about the BN254 curve](https://blog.ethereum.org/2026/12/06/bn254-security-warning) - _Ethereum Foundation_
- [PQAI transition tracker](https://forkcast.org/pqai/) - _Forkcast_
- [An Ethlabs view on post-quantum and post-AI timelines: pqai27](https://ethereum-magicians.org/t/an-ethlabs-view-on-post-quantum-and-post-ai-timelines-pqai27/30351) - _Ethlabs_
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
