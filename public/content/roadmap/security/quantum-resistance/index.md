---
title: Post-quantum cryptography on Ethereum
description: How Ethereum is preparing for quantum computers, what is at risk, what is changing and when, and what you need to do.
lang: en
image: /images/roadmap/roadmap-future.png
alt: "Ethereum roadmap"
template: roadmap
summaryPoints:
  - Your ETH is safe today. No quantum computer known today can break Ethereum's cryptography
  - You do not need to change your wallet now. When a step is needed, your wallet will guide you
  - Ethereum is preparing early and aims to be ready for quantum-resistant security by the end of 2027
---

<Alert variant="update">
<AlertContent>
<AlertDescription>

**Your ETH is safe today, and you do not need to move or change your wallet now.** No quantum computer known today can break the cryptography that protects Ethereum. In the future, quantum computers could break some of it.

Ethereum is preparing in advance, because upgrading a global network takes years. The Ethereum Foundation [aims](https://x.com/ethereumfndn/status/2128199550837948711) to make Ethereum ready for quantum-resistant security by the end of 2027. The timeline is ambitious and may change.

</AlertDescription>
</AlertContent>
</Alert>

## Why does Ethereum need quantum-resistant security? {#why-quantum-resistant-security}

[Cryptography](/glossary/#cryptography) keeps Ethereum secure. It proves that a transaction really came from the owner of an account. It lets [validators](/glossary/#validator), the computers that secure the network, agree on which blocks are valid. It also lets anyone check the data that layer 2 networks publish to Ethereum.

Several important parts of Ethereum use cryptography that powerful quantum computers could eventually break. These include transaction signatures, validator signatures, and some systems used by scaling networks. Other methods, particularly those based on secure hash functions, are more resistant to known quantum attacks. Ethereum's plan is built on these hash-based methods.

Preparation has to start years before an attack becomes practical. Every part of Ethereum that uses the older cryptography needs new code. That code has to be designed, tested and run by many independent teams. Wallets and apps then need to adopt it, and people need time to move their accounts.

### When could quantum computers become a threat? {#when-will-quantum-computers-threaten-ethereum}

**No one knows, and estimates vary.** Most point to the end of this decade at the earliest. Today's quantum computers are far too small and unreliable to break Ethereum's cryptography, and no one has publicly shown a machine that can.

Research estimates describe what a future machine might need, not what exists today. In March 2026, Google Quantum AI [estimated](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) that breaking the elliptic-curve cryptography used for Ethereum accounts could take fewer than 1,200 logical qubits, running on fewer than 500,000 physical qubits. That is about 20 times fewer physical qubits than earlier estimates. A logical qubit is a group of physical qubits that work together to correct errors. Today's largest machines have at most a few thousand physical qubits, and these still make many errors. Google plans to move its own systems to quantum-resistant cryptography by 2029.

Governments are also setting deadlines. A draft transition plan from the U.S. National Institute of Standards and Technology (NIST) would stop approving ECDSA, the signature method Ethereum accounts use, for U.S. federal systems after 2035. These are policy deadlines for adopting new standards. They are not predictions of when a quantum computer will break anything.

### Why the timeline moved forward {#why-the-timeline-moved}

Until late 2026, Ethereum's plan targeted about 2029. Two developments brought it forward.

**AI is making progress harder to predict.** AI models already find bugs in software faster than people can review them, and they are starting to improve on long-standing mathematical results. This does not mean AI will break the mathematics behind cryptography. It does make it harder to say when a break could happen. Ethereum researchers now call the effort PQAI: post-quantum and post-AI. "Post-AI" is a goal for resilience, not a guarantee.

**Recent research supports a careful approach.** In late November 2026, Anthropic published research on structured lattices, the mathematics behind some newer cryptography standards. It does not break those standards in practice today. Ethereum's plan relies on hash functions instead.

Neither development is a quantum attack on Ethereum. Moving early is a precaution.

## How is Ethereum preparing? {#the-plan}

Ethereum's preparation covers three areas. Each one is explained in more detail in the [technical section](#technical-details).

### Protecting wallets and accounts {#protecting-accounts}

**What needs protecting**: Every transaction is signed with a key that proves it came from the account owner. A powerful quantum computer could forge today's account signatures.

**What is changing**: A planned Ethereum upgrade will make it easier for wallets to adopt new security methods, including quantum-resistant signatures. Existing accounts will need a safe way to switch from their old keys.

**Why it matters**: This lets people keep their existing accounts. You generally won't need to move every token or NFT separately.

### Protecting the network {#protecting-the-network}

**What needs protecting**: Validators constantly sign votes about which blocks are valid. These signatures use cryptography that a quantum computer could break.

**What is changing**: Ethereum plans to introduce new, quantum-resistant signatures for validators. Because these signatures are larger, researchers are also developing a way to combine them efficiently.

**Why it matters**: Hundreds of thousands of validators vote all the time. Without a way to combine their signatures, the network would become slower and more expensive to run.

### Protecting scaling networks {#protecting-scaling-networks}

**What needs protecting**: Layer 2 networks publish their transaction data to Ethereum so anyone can check it. Ethereum verifies this data with a method that relies on elliptic curves.

**What is changing**: Ethereum plans to upgrade how it verifies the data used by layer 2 networks, replacing methods that future quantum computers could break. This work is still being developed and tested.

**Why it matters**: Many people use Ethereum through layer 2 networks. Those networks will also need to upgrade their own systems, such as admin keys, bridges and proof systems.

### Shared foundations {#shared-foundations}

Ethereum researchers recommend building the new cryptography around Keccak, a well-studied family of cryptographic functions that Ethereum already uses. This would reduce the need to introduce entirely new foundations for the network's security.

Because AI tools now find software bugs quickly, the new code is also being checked with formal verification, which means mathematically checking that software behaves as intended. Several independent teams build their own versions of Ethereum's software, so a bug in one does not have to affect the whole network.

### What is agreed and what is still open {#decided-and-open}

Ethereum researchers have agreed on several important directions, but some implementation details and upgrade decisions are still being worked out.

- **Agreed direction**: Replace elliptic-curve cryptography with hash-based methods for accounts, validators and data.
- **Recommended by researchers**: Keccak-based cryptographic functions as the shared foundation.
- **Scheduled**: Frame transactions, which let accounts adopt new signature methods, are scheduled for the Hegotá upgrade.
- **Proposed**: Registering new validator keys in Hegotá, so a later upgrade can use them.
- **Still open**: The signature method for accounts, the design validators will use to reach agreement, whether the network can handle the larger signatures at full scale, the final contents of Hegotá, and what to do about accounts that have not been used for a long time.

## When will the changes happen? {#timeline}

Research and testing are underway now. Upgrade dates are not set, and the plan may change.

| Stage | What happens | Status |
|-------|--------------|--------|
| Now | Research, specifications and test networks run by several independent teams | Underway |
| Hegotá upgrade (2027) | Frame transactions, so wallets can adopt new signature methods. Validators may start registering new keys. | Frame transactions scheduled. Other items proposed. Final contents to be decided on 17 December 2026. No date set. |
| Later upgrades | Quantum-resistant transactions, validator votes and data verification | Planned, not scheduled |
| End of 2027 | Network ready for quantum-resistant security | Ethereum Foundation goal, to be reviewed in January 2027 |
| After that | Wallets, apps and existing accounts move to the new methods | Ongoing, no fixed date |

The upgrade-by-upgrade plan and a log of recent decisions are in the [technical section](#migration-milestones).

## What should I do? {#what-users-need-to-do}

**Everyday users**: No general wallet migration is required today. Keep using your wallet as usual, and follow updates from trusted sources such as your wallet provider and [pq.ethereum.org](https://pq.ethereum.org). Never share your recovery phrase with anyone who says they can make your wallet quantum-safe. When the new methods are ready, your wallet will offer a way to switch.

**Users of some privacy apps**: This is separate from quantum computing, and more urgent. In December 2026, the Ethereum Foundation [warned](https://blog.ethereum.org/2026/12/06/bn254-security-warning) that BN254, a type of cryptography used by Tornado Cash and some other privacy apps, should now be treated as insecure against ordinary computers. If you use one of these apps, follow the advisory. ETH and tokens in ordinary wallets are not affected.

**Stakers**: Follow how validator signatures will change. The proposed validator keys require extra care with backups. Using the same key incorrectly on multiple machines could weaken its security, so staking software will need to handle this safely.

**Developers**: Check where your contracts and apps rely on today's signatures or elliptic curves, and follow the [proposals](#proposals-to-follow) that affect you.

**Wallet and infrastructure teams**: Prepare for new signature methods and for helping users move existing accounts.

There is more detail for each group in the [technical section](#who-is-affected).

## Technical details and research {#technical-details}

This section is for readers who want the full technical picture, with links to the underlying research and proposals.

### Cryptography Ethereum uses today {#why-post-quantum-matters}

- **ECDSA (secp256k1)**: Signs transactions from standard accounts.
- **BLS signatures (BLS12-381)**: Used by validators in [proof-of-stake](/glossary/#pos). Many BLS signatures can be combined into one.
- **KZG polynomial commitments**: Verify [blob](/glossary/#proto-danksharding) data, so nodes can check that data is available without downloading all of it.
- **Zero-knowledge proof systems**: Used by rollups and apps to prove that a computation was done correctly.

ECDSA, BLS and KZG rely on elliptic curves. A large quantum computer running [Shor's algorithm](https://en.wikipedia.org/wiki/Shor%27s_algorithm) could solve the mathematical problems behind them. Zero-knowledge proof systems vary. Those built on elliptic-curve pairings, which include many SNARKs, are vulnerable. Hash-based systems such as STARKs are believed to resist known quantum attacks.

### Account signatures: ECDSA {#eoa-signatures}

**Why it is vulnerable**: When an account sends a transaction, its public key becomes visible onchain. A large quantum computer could use that public key to work out the private key and forge signatures.

**Accounts that have never sent a transaction**: Only the address, a hash of the public key, is visible. This gives some extra protection, but these accounts should still move to new signatures eventually.

**The approach**: Rather than one network-wide switch, Ethereum plans to give each account the ability to adopt new signature methods. [EIP-8141](https://eips.ethereum.org/EIPS/eip-8141), frame transactions, is scheduled for the Hegotá upgrade and builds on [account abstraction](/roadmap/account-abstraction/), which gives accounts more flexible rules. Proposals for the account signature currently center on leanSPHINCS, a hash-based scheme, but the choice is not final. A proposal for lattice-based ML-DSA precompiles ([EIP-8355](https://eips.ethereum.org/EIPS/eip-8355)) was declined for Hegotá. Companion proposals ([EIP-8298](https://eips.ethereum.org/EIPS/eip-8298) and [EIP-8151](https://eips.ethereum.org/EIPS/eip-8151)) would let an existing account switch to a quantum-resistant method and stop its old ECDSA key from authorizing anything.

**What migration protects**: Moving your account to quantum-resistant signatures will help protect the assets you control through that account. You generally won't need to move every token or NFT separately. However, some applications, including DeFi protocols and bridges, may need additional security upgrades. For example, a contract that still accepts your old ECDSA signature, such as a token permit checked with `ecrecover`, keeps that path open until the contract or the protocol closes it.

### Validator signatures: BLS, leanXMSS and leanVM {#consensus-bls}

**Why it is vulnerable**: BLS signatures rely on elliptic-curve pairings, which a quantum computer could break.

**The approach**: Validators will move to **leanXMSS**, a hash-based signature scheme. Hash-based signatures rely only on the security of hash functions, which quantum computers weaken but are not known to break. leanXMSS signatures are about 2,400 bytes, compared with 96 bytes for BLS. To keep this manageable, **leanVM**, a minimal zero-knowledge virtual machine, combines many signatures into one proof. In the [leanVM benchmarks](https://github.com/leanEthereum/leanVM), 1,300 leanXMSS signatures, about 3 MB in total, are combined into a proof of about 204 KiB.

**Key registration**: Validators will register their new keys before they are used. [EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) is proposed for Hegotá, and [EIP-8450](https://eips.ethereum.org/EIPS/eip-8450) is a related draft. Registering a key does not switch anything on.

**Still being decided**: Two designs for how validators reach agreement are being developed in parallel. One makes today's protocol, Gasper, quantum-resistant. That is likely the smaller change, but it may need more compromises. The other is a new "decoupled" design, which many researchers favor as the long-term end state. In November 2026, core developers dropped a decoupled design that kept BLS signatures. The choice between the two quantum-resistant paths is still open.

<ExpandableCard title="Why can't Ethereum just replace BLS with a quantum-resistant scheme?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked why cant ethereum just replace BLS?">

BLS signatures can be combined: hundreds of thousands of them can become one small signature. Quantum-resistant signatures do not have an obvious equivalent, and they are much larger. Simply swapping one for the other would make the network significantly slower and more expensive. That is why researchers are building leanVM, which uses zero-knowledge proofs to combine quantum-resistant signatures efficiently.

</ExpandableCard>

### Data commitments: KZG {#data-availability-kzg}

KZG commitments rely on cryptography that future quantum computers could break. Ethereum plans to replace them with a quantum-resistant alternative based on hash functions. This work is still being developed and tested. A draft proposal, [EIP-8479](https://forkcast.org/eips/8479), describes hash-based commitments with STARK proofs for data sampling. Once quantum-resistant transactions are available, rollups could also post their data inside those transactions instead of blobs, at a higher cost.

KZG also uses a [trusted setup](/roadmap/danksharding/#what-is-kzg), a ceremony in which many people contributed random values. The setup protects against a different risk: someone learning the secret created during the ceremony. It does not make KZG resistant to quantum computers.

### Zero-knowledge proofs and BN254 {#zk-proofs}

Proof systems built on elliptic-curve pairings will need to be replaced over time. STARKs, which rely on hash functions, are already used by several rollups and are believed to resist known quantum attacks.

Separately, in December 2026 the Ethereum Foundation [advised](https://blog.ethereum.org/2026/12/06/bn254-security-warning) that BN254, a curve used by some SNARK-based applications, should now be treated as insecure even against ordinary (classical) computers. This affects specific applications, such as Tornado Cash and some other privacy tools, and rollups, bridges and apps that verify BN254 proofs should review their defenses. It is not evidence that quantum computers can attack Ethereum, and Ethereum L1 is not at risk from it.

### Signature sizes and stateful keys {#signature-sizes}

Quantum-resistant signatures are much larger than the ones Ethereum uses today, which is why combining them matters.

| Signature | Used for | Size |
|-----------|----------|------|
| ECDSA (secp256k1) | Accounts today | 65 bytes |
| BLS (BLS12-381) | Validators today | 96 bytes |
| leanXMSS | Validators, quantum-resistant | 2,404 bytes |
| leanSPHINCS | Accounts, quantum-resistant candidate | 7,740 bytes |

leanXMSS keys are stateful: they must track which signatures have already been used. If the same key signs from two machines, a one-time signature can be reused and the key can be compromised. Restoring a key from a backup is therefore not the same as safely continuing to sign, and staking setups with backups and failover need to account for this ([EIP-8310](https://eips.ethereum.org/EIPS/eip-8310)).

### Keccak-based hash functions {#keccak}

In November 2026, Ethereum Foundation researchers [recommended](https://blog.ethereum.org/2026/11/24/pqai-1) a family of functions built on the Keccak-f[1600] permutation for Ethereum's hash-based cryptography: Keccak-256 for standard hashing, a Keccak duplex sponge for Fiat-Shamir transformations, and SHAKE256 for pseudorandom generation and key derivation. They compared it with Poseidon, Poseidon2, BLAKE3, BLAKE2 and SHA2-256, and chose Keccak for its long record of public cryptanalysis, its security margin, and because Ethereum already uses Keccak-256 for addresses and state. No fork or date is set for this change.

### What the 2027 goal means {#what-the-target-means}

The Ethereum Foundation is aiming to make Ethereum ready for a quantum-resistant future by the end of 2027. This would give the network and its users a path to stronger protection. The timeline is ambitious and may change, and wallets and applications will still need to adopt the improvements.

It helps to separate four things:

- **Network readiness**: Validator consensus is quantum-resistant, and every account has a working way to switch to quantum-resistant signatures. [pq.ethereum.org](https://pq.ethereum.org) calls this "readiness". Running quantum-resistant transactions and data at full network scale is a further step, which the [pqai27 proposal](https://ethereum-magicians.org/t/an-ethlabs-view-on-post-quantum-and-post-ai-timelines-pqai27/30351) treats as a stretch goal for 2027.
- **Protocol upgrades**: Readiness arrives through several network upgrades, each decided separately by core developers.
- **Wallet and application adoption**: Wallets, apps, custodians, rollups and bridges each have to support the new methods.
- **Account migration**: People have to move their existing accounts. No protocol date can guarantee this step.

### Upgrade-by-upgrade plan {#migration-milestones}

Quantum-resistant cryptography is expected to arrive over several network upgrades. I* and J* are placeholder names for the upgrades after Hegotá. The contents and order may change.

| Upgrade | What it would introduce | Status |
|---------|-------------------------|--------|
| Hegotá | Frame transactions (EIP-8141), so accounts can adopt new signature methods. Validator key registration (EIP-8483), so validators can register new keys ahead of time. | Frame transactions scheduled. Key registration proposed. |
| I* | Quantum-resistant transactions with leanSPHINCS. leanVM proofs for validator signatures. | Planned |
| J* | Validator votes signed with leanXMSS. Quantum-resistant data sampling for blobs. A fully hash-based Ethereum. | Planned |

You can follow each step on [Forkcast's PQAI tracker](https://forkcast.org/pqai/) and at [pq.ethereum.org](https://pq.ethereum.org).

### Recent decisions {#recent-decisions}

| When | What | Status |
|------|------|--------|
| January 2026 | Ethereum Foundation forms a dedicated Post-Quantum team | Done |
| October 2026 | Second annual post-quantum research week in Cambridge, UK | Done |
| November 2026 | At Devcon, December 2028 is put forward as a target. Ethlabs publishes [pqai27](https://ethereum-magicians.org/t/an-ethlabs-view-on-post-quantum-and-post-ai-timelines-pqai27/30351), a proposal to reach readiness in 2027. | Done |
| 12 November 2026 | Validator key registration (EIP-8483) is proposed for Hegotá | Done |
| 24 November 2026 | EF researchers [recommend Keccak](https://blog.ethereum.org/2026/11/24/pqai-1) for Ethereum's hash-based cryptography | Done |
| 2 December 2026 | The Ethereum Foundation [sets the goal](https://x.com/ethereumfndn/status/2128199550837948711) of helping Ethereum reach post-quantum security before the end of 2027 | Done |
| 3 December 2026 | All six execution client teams prefer removing FOCIL from Hegotá, to free up time for this work | Formal decision expected 10 December |
| 17 December 2026 | Core developers decide the final contents of Hegotá | Scheduled |
| January 2027 | Timeline review | Scheduled |
| 26 January 2027 | [Glamsterdam](/roadmap/glamsterdam/) mainnet upgrade (not a quantum-resistance upgrade) | Target, if the 15 December testnet upgrade goes well |

### Exposed public keys and inactive accounts {#account-migration}

"Harvest now, decrypt later" describes recording encrypted data today in order to decrypt it once a powerful quantum computer exists. This mainly threatens private communications, such as messages and web traffic.

Ethereum faces a related but different risk. Ethereum signatures do not hide data. Instead, any account that has sent a transaction has its public key permanently visible onchain. A future quantum computer could use that public key to forge signatures and move funds. Recording a public key now does not give an attacker anything until such a machine exists, but the keys cannot be hidden again, which is why accounts need a way to switch before then.

Accounts that have not been used for a long time are an open question. Their owners may not know they need to move, or may have lost access. The Ethereum community has not yet agreed how to handle them.

### Details for each group {#who-is-affected}

[pq.ethereum.org](https://pq.ethereum.org) keeps a checklist for each group.

| Who | What changes | What to do now |
|-----|--------------|----------------|
| ETH holders and app users | Later, your wallet will offer to move your account to quantum-resistant signatures. | Nothing. Be wary of anything sold as making your account quantum-safe today. |
| Wallet and multisig teams | Frame transactions let an account adopt a new signature scheme, but do not choose one or move anyone automatically. Hash-based keys are stateful, so restoring a seed is not the same as safely continuing to sign. | Prototype account migration on frame transactions, and design recovery and backups for stateful keys. |
| App and smart contract developers | Contracts that still accept an account's old ECDSA signature, such as token permits through `ecrecover`, keep a legacy path open. Larger signatures could raise gas costs. | List every place your contracts verify a signature, and don't assume an account is controlled by a single ECDSA key. |
| Rollups, L2s and bridges | Blob commitments move from KZG to hash-based commitments. Sequencer and admin keys, bridges, cross-chain messaging and, for zk-rollups, the proof system all need upgrading. | Map every key that controls large amounts of value, and check which proofs and contracts rely on today's curves, including BN254. |
| Tooling, library and infrastructure providers | Code built around ECDSA and BLS key and signature sizes needs rework. Signatures get much larger and verification gets heavier. | Find where your code assumes today's sizes and formats, and plan for signature aggregation and Keccak-based functions. |
| Client developers | New signature, key registration and aggregation code, formally specified and verified. | Implement against [EthLib](https://github.com/ethereum/EthLib) and the specification tests, and join the test networks. |
| Staking pools and operators | Every validator registers a new key. Stateful keys change failover, because two machines signing with one key can compromise it. | Plan key generation, registration, rotation and failover for stateful keys. |
| Solo stakers and home node operators | The same key change, plus larger signatures that need watching for hardware and bandwidth. | Nothing yet. Follow EIP-8483 and EIP-8450 to see how key registration will work. |
| DAOs, protocol admins, exchanges and custodians | Long-lived governance, upgrade and admin keys that control a lot of value are among the biggest risks. | List the keys that can upgrade, pause or move funds, plan how each one rotates, and ask your wallet and multisig providers about their plans. |

### Proposals to follow {#proposals-to-follow}

These Ethereum Improvement Proposals (EIPs) carry the work. Status is as of December 2026. "Considered" and "Proposed" mean core developers are discussing them for an upgrade, not that they will ship. Live status is on [Forkcast](https://forkcast.org/pqai/).

| EIP | What it does | Status |
|-----|--------------|--------|
| [EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) | Frame transactions: accounts choose their own signature rules | Scheduled for Hegotá |
| [EIP-8298](https://eips.ethereum.org/EIPS/eip-8298) | Lets an existing account adopt new code, part of moving it off ECDSA | Considered for Hegotá |
| [EIP-8151](https://eips.ethereum.org/EIPS/eip-8151) | Restricts `ecrecover` for accounts with code, closing the old-key path in contracts | Considered for Hegotá |
| [EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) | Validators register quantum-resistant key material | Proposed for Hegotá |
| [EIP-8365](https://eips.ethereum.org/EIPS/eip-8365) | Stops new validators using old BLS withdrawal credentials | Considered for Hegotá |
| [EIP-8450](https://eips.ethereum.org/EIPS/eip-8450) | Quantum-resistant consensus key registry | Draft |
| [EIP-8310](https://eips.ethereum.org/EIPS/eip-8310) | Keystore format for stateful keys | Draft |
| [EIP-8292](https://eips.ethereum.org/EIPS/eip-8292) | Quantum-resistant attestation aggregators | Draft |
| [EIP-8288](https://eips.ethereum.org/EIPS/eip-8288) | Combining signatures and proofs in the mempool | Draft |
| [EIP-8479](https://forkcast.org/eips/8479) | Quantum-resistant data sampling (PeerDAS) with hash-based commitments | Draft |
| [EIP-8355](https://eips.ethereum.org/EIPS/eip-8355) | Precompiles for ML-DSA, a lattice-based signature | Declined for Hegotá |

### NIST standards {#nist-standards}

In August 2024, NIST [finalized three post-quantum cryptography standards](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards). They give the technology industry a shared set of vetted algorithms.

| Standard | Name | Type | Use case |
|----------|------|------|----------|
| FIPS 203 | ML-KEM | Lattice-based | Key encapsulation (key exchange) |
| FIPS 204 | ML-DSA (Dilithium) | Lattice-based | Digital signatures |
| FIPS 205 | SLH-DSA (SPHINCS+) | Hash-based | Digital signatures |

Ethereum's plan follows the hash-based path: leanSPHINCS builds on SPHINCS+, and leanXMSS is also hash-based. Both are adapted to the needs of a decentralized network, where signature size and combining signatures matter.

NIST's draft transition plan, [IR 8547](https://csrc.nist.gov/pubs/ir/8547/ipd), would deprecate ECDSA at the 112-bit security level after 2030 and disallow ECDSA for U.S. federal systems after 2035. These are standards-policy milestones, not predictions of when quantum computers will break cryptography.

### Research and current activity {#ef-approach}

The Ethereum Foundation formed a dedicated Post-Quantum team in January 2026, led by Thomas Coratger. In December 2026 it put its full weight behind reaching post-quantum security before the end of 2027, and it has doubled the size of its protocol security team. The work is tracked publicly at [pq.ethereum.org](https://pq.ethereum.org).

- **Test networks**: Client teams test quantum-resistant consensus on shared development networks, with each round larger than the last. Teams involved include Lighthouse, Grandine, Zeam, Ream Labs and PierTwo.
- **Public calls**: Post-quantum consensus (PQ-CL) and execution (PQ-EL) breakout calls run alongside the All Core Devs calls. Agendas and recordings are public in the [ethereum/pm repository](https://github.com/ethereum/pm).
- **Open-source implementations**: leanXMSS, leanVM, leanSpec (Python), leanSig (Rust) and leanMultisig are available under the [leanEthereum GitHub organization](https://github.com/leanEthereum).
- **Poseidon Cryptanalysis Initiative**: A bounty program for attacks on the Poseidon hash function, with a budget of $992,000. It has been [paused since 1 August 2026](https://www.poseidon-initiative.info/). Its findings informed the decision to use Keccak instead.
- **Research week**: The second annual post-quantum research week took place in Cambridge, UK, in October 2026. [Recordings are public](https://pq.ethereum.org/cambridge).

## Frequently asked questions {#faq}

<ExpandableCard title="Are my ETH and tokens safe today?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are my ETH and tokens safe today?">

No quantum computer known today can break the cryptography that protects them. Later, moving your account to quantum-resistant signatures will help protect the assets you control through that account, and you generally won't need to move every token or NFT separately. Some applications, including DeFi protocols and bridges, may need their own security upgrades.

If you use Tornado Cash or another app that relies on BN254, read the [BN254 advisory](https://blog.ethereum.org/2026/12/06/bn254-security-warning). That issue is separate from quantum computing.

</ExpandableCard>

<ExpandableCard title="Do I need to change my wallet?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked do I need to change my wallet?">

Not now. No general wallet migration is required today. When quantum-resistant signatures are available, your wallet will offer a way to switch. Be careful with anyone who offers to make your wallet quantum-safe today, and never share your recovery phrase.

</ExpandableCard>

<ExpandableCard title="Can quantum computers steal ETH today?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked can quantum computers steal my ETH today?">

No. No publicly demonstrated quantum computer can break Ethereum's account cryptography. Research estimates describe what a future machine might need, not what exists today.

</ExpandableCard>

<ExpandableCard title="What happens to inactive wallets?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

This is still an open question. Accounts that have not been used for a long time may belong to people who do not know they need to switch, or who have lost access. The Ethereum community has not yet agreed how to handle them. If you have an inactive account you still control, you will be able to move it once the new methods are available.

</ExpandableCard>

<ExpandableCard title="When will Ethereum become quantum-resistant?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked when will Ethereum be quantum-resistant?">

The Ethereum Foundation is aiming to make Ethereum ready for a quantum-resistant future by the end of 2027. That means the network and its users would have a path to stronger protection. The timeline is ambitious and may change, and a review is planned for January 2027. Wallets and applications will still need to adopt the improvements, and people will need to move their accounts, which will take longer.

</ExpandableCard>

<ExpandableCard title="Will layer 2 networks need to upgrade?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked will layer 2 networks need to upgrade?">

Yes. Ethereum plans to upgrade how it verifies the data that layer 2 networks publish. Each layer 2 network also needs to upgrade its own systems, including admin keys, bridges, cross-chain messaging and, for some, the proof system it uses. Follow your layer 2 network's own announcements for its plans.

</ExpandableCard>

<ExpandableCard title="Does the BN254 warning affect my ETH?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does BN254 affect my ETH?">

No. ETH and tokens held in ordinary wallets are not affected, and Ethereum L1 is not at risk. The warning applies to applications that verify proofs on the BN254 curve, such as Tornado Cash and some other privacy tools. It concerns attacks by ordinary computers, not quantum computers. If you use one of these apps, follow that application's guidance and the [Ethereum Foundation's advice](https://blog.ethereum.org/2026/12/06/bn254-security-warning). Expect fake sites and fake recovery services.

</ExpandableCard>

## Further reading {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_
- [Post-quantum breakout calls and agendas](https://github.com/ethereum/pm) - _ethereum/pm_
- [Hegotá upgrade tracker](https://forkcast.org/upgrade/hegota/) - _Forkcast_
- [leanVM](https://github.com/leanEthereum/leanVM) and [leanEthereum repositories](https://github.com/leanEthereum) - _Lean Ethereum_
- [EthLib: formal specification of Ethereum's primitives](https://github.com/ethereum/EthLib) - _Ethereum Foundation_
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
