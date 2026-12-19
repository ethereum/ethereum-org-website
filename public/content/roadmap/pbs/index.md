---
title: Proposer-builder separation
description: Learn how and why Ethereum validators split block building from block proposing, and how enshrined PBS (ePBS) brings this into the protocol.
lang: en
template: roadmap
---

In [Ethereum](/), a validator is selected to propose a block in each slot. A proposer can build the block locally or source one from a specialized builder. This split is called **proposer-builder separation (PBS)**. On mainnet today, validators can use [MEV-Boost](https://github.com/flashbots/mev-boost) to receive bids through relays outside the Ethereum protocol.

This is an important upgrade for several reasons. First, it creates opportunities to prevent transaction censorship at the protocol level. Second, it prevents hobbyist validators from being out-competed by institutional players that can better optimize the profitability of their block building. Third, it helps with scaling Ethereum by enabling the Danksharding upgrades.

## PBS and censorship resistance {#pbs-and-censorship-resistance}

Separating block building from block proposing does not prevent censorship by itself. Inclusion lists are one way to make it harder for builders to omit valid transactions.

Under fork-choice enforced inclusion lists ([FOCIL](/roadmap/hegota/#focil), [EIP-7805](https://eips.ethereum.org/EIPS/eip-7805)), a committee of validators publishes lists of transactions from their local transaction pools. Attesting validators check that the block includes eligible transactions from the lists they received in time. FOCIL is currently scheduled for the Hegotá upgrade, which follows Glamsterdam.

[Encrypted mempools](https://www.youtube.com/watch?v=fHDjgFcha0M&list=PLpktWkixc1gUqkyc1-iE6TT0RWQTBJELe&index=3) could also make it impossible for builders and proposers to know which transactions they are including in a block until after the block was already broadcast.

<ExpandableCard title="What kinds of censorship does PBS solve?" eventCategory="/roadmap/pbs" eventName="clicked what kinds of censorship does PBS solve?">

Powerful organizations can pressure validators to censor transactions to or from certain addresses. Validators comply with this pressure by detecting blacklisted addresses in their transaction pool and omitting them from the blocks they propose. After PBS this will no longer be possible because block proposers will not know which transactions they are broadcasting in their blocks. It might be important for certain individuals or apps to comply with censorship rules, for example when it is made law in their region. In these cases, compliance happens at the application level, while the protocol remains permissionless and censorship free.

</ExpandableCard>

## PBS and MEV {#pbs-and-mev}

**Maximum extractable value (MEV)** refers to validators maximizing their profitability by favorably ordering transactions. Common examples include arbitraging swaps on decentralized exchanges (e.g., frontrunning a large sale or purchase) or identifying opportunities to liquidate DeFi positions. Maximizing MEV requires sophisticated technical know-how and custom software appended to normal validators, making it much more likely that institutional operators outperform individuals and hobbyist validators at MEV extraction. This means staking returns are likely to be higher with centralized operators, creating a centralizing force that disincentivizes home staking.

PBS solves this problem by reconfiguring the economics of MEV. Instead of the block proposer doing their own MEV searching, they simply pick a block from many offered to them by block builders. The block builders might have done sophisticated MEV extraction, but the reward for it goes to the block proposer. This means that even if a small pool of specialized block builders dominate MEV extraction, the reward for it could go to any validator on the network, including individual home stakers.

<ExpandableCard title="Why is it OK to centralize block building?" eventCategory="/roadmap/pbs" eventName="clicked why is it OK to centralize block building?">

Individuals could be incentivized to stake with pools rather than on their own due to the enhanced rewards offered by sophisticated MEV strategies. Separating the block building from the block proposal means that the MEV extracted will be distributed over more validators rather than centralizing with the most effective MEV searcher. At the same time, allowing specialized block builders to exist takes the burden of block building away from individuals, and also prevents individuals from stealing MEV for themselves, while maximizing the number of individual, independent validators that can check the blocks are honest. The important concept is "prover-verifier asymmetry" which refers to the idea that centralized block production is fine as long as there is a robust and maximally decentralized network of validators able to prove the blocks are honest. Decentralization is a means, not an end goal - what we want are honest blocks.
</ExpandableCard>

## PBS and Danksharding {#pbs-and-danksharding}

Danksharding is the way Ethereum will scale to >100,000 transactions per second and minimize fees for rollup users. It relies upon PBS because it adds to the workload for block builders, who will have to handle much larger amounts of blob data in every slot. This will probably require specialized builders that can dedicate fairly substantial hardware to the task. However, in the current situation block building could become increasingly centralized around more sophisticated and powerful operators anyway due to MEV extraction. Proposer-builder separation is a way to embrace this reality and prevent it from exerting centralizing force on block validation (the important part) or the distribution of staking rewards. A great side-benefit is that the specialized block builders are also willing and able to take on the extra data work that Danksharding requires.

## Current progress {#current-progress}

Enshrined proposer-builder separation (ePBS, [EIP-7732](https://eips.ethereum.org/EIPS/eip-7732)) brings this separation into the protocol. It is a headlining feature of the [Glamsterdam upgrade](/roadmap/glamsterdam/#epbs), which has been live on Sepolia since October 6, 2026. Activation on Hoodi is [scheduled for December 15, 2026 at 19:12 UTC](https://github.com/eth-clients/hoodi/pull/35). No mainnet date has been set.

## Further Reading {#further-reading}

- [State of research: censorship resistance under PBS](https://notes.ethereum.org/@vbuterin/pbs_censorship_resistance)
- [PBS-friendly fee market designs](https://ethresear.ch/t/proposer-block-builder-separation-friendly-fee-market-designs/9725)
- [PBS and censorship resistance](https://notes.ethereum.org/@fradamt/H1TsYRfJc#Secondary-auctions)
- [Inclusion lists](https://notes.ethereum.org/@fradamt/forward-inclusion-lists)
- [EIP-7732: Enshrined Proposer-Builder Separation](https://eips.ethereum.org/EIPS/eip-7732)
- [EIP-7805: Fork-choice enforced Inclusion Lists (FOCIL)](https://eips.ethereum.org/EIPS/eip-7805)
