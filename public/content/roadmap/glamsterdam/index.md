---
title: Glamsterdam
description: "Glamsterdam is Ethereum's next upgrade after Fusaka. Learn how it plans to scale layer 1 with parallel processing, ePBS and fairer state pricing."
lang: en
template: upgrade
---

<Alert variant="update">
<AlertContent>
<AlertDescription>
The Glamsterdam upgrade is only a single step in Ethereum's long-term development goals. Learn more about [the protocol roadmap](/roadmap/) and [previous upgrades](/ethereum-forks/).
</AlertDescription>
</AlertContent>
</Alert>

[Ethereum's](/) upcoming Glamsterdam upgrade is designed to clear the path for the next generation of scaling. Glamsterdam is named from the combination of "Amsterdam" (execution layer upgrade, named after a previous Devconnect location) and "Gloas" (consensus layer upgrade, named after a star).

Glamsterdam has been live on the Sepolia testnet since October 6, 2026. The [Ethereum Foundation announcement](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule#glamsterdam-activation) confirms Hoodi activation for **December 15, 2026 at 19:12:24 UTC** (epoch 143,616). Hoodi's block gas limit is scheduled to rise to 200 million at the same epoch, matching Sepolia. Core developers have **tentatively set Mainnet activation for January 26, 2027**, if the Hoodi upgrade goes smoothly. Follow the [Glamsterdam timeline on Forkcast](https://forkcast.org/upgrade/glamsterdam) for progress.

Following the progress made in the [Fusaka](/roadmap/fusaka/) upgrade, Glamsterdam focuses on scaling the L1 by reorganizing how the network processes transactions and manages its growing database, fundamentally updating how Ethereum creates and verifies blocks.

While Fusaka focused on foundational refinements, Glamsterdam advances the "Scale L1" and "Scale Blobs" objectives by enshrining the separation of duties between different network participants, and introducing more efficient ways to handle data to prepare the [state](/glossary/#state) for high-throughput parallelization.

These improvements ensure Ethereum remains fast, affordable, and decentralized as it handles more activity, while keeping hardware requirements manageable for people running [nodes](/glossary/#node) at home.

<VideoWatch slug="ethereum-evolution-glamsterdam" />

## Improvements in Glamsterdam {#improvements-in-glamsterdam}

<Alert variant="info">
<AlertContent>
<AlertDescription>
This page covers selected Glamsterdam changes, including the scheduled [increase to maximum contract size (EIP-7954)](https://eips.ethereum.org/EIPS/eip-7954). For the full set of scheduled changes and supporting proposals, see the [Glamsterdam meta EIP](https://eips.ethereum.org/EIPS/eip-7773) and [Forkcast's EIP tracker](https://forkcast.org/upgrade/glamsterdam).
</AlertDescription>
</AlertContent>
</Alert>

The Glamsterdam upgrade centers on three main goals:

- Speeding up processing (parallelization): Reorganizing how the network records data dependencies, so that it can safely process many transactions at the same time instead of in a slow, one-by-one sequence.
- Expanding capacity: Splitting up the heavy lifting of creating and verifying blocks, giving the network more time to propagate larger amounts of data without slowing down.
- Preventing database bloat (sustainability): Adjusting network fees to accurately reflect the long-term hardware cost of storing new data, unblocking future gas limit increases while preventing hardware performance degradation.

In short, Glamsterdam will introduce structural changes to ensure that as the network increases capacity, it remains sustainable and performance stays high.

## Scale L1 & parallel processing {#scale-l1}

Meaningful L1 scaling requires moving away from off-protocol trust assumptions and serial execution constraints. Glamsterdam addresses this by enshrining separation of certain block-building duties and introducing new data structures that allow the network to prepare for parallel processing.

### Headliner: Enshrined Proposer-Builder Separation (ePBS) {#epbs}

<EipTag upgrade="glamsterdam" id={7732} />

- Removes off-protocol trust assumptions and reliance on third-party relays
- Supports L1 scaling by allowing much larger payloads through extended propagation windows
- Introduces trustless builder payments directly into the protocol 
- Requires architectural updates for staking pools to enable trustless monitoring, though overall staking user experience is improved by a refined builder selection process

Currently, the process of proposing and building blocks includes a hand-off between block proposers and block builders. The relationship between proposers and builders isn't part of the core Ethereum protocol, so it relies on trusted third-party middleware, software (relays), and off-protocol trust between entities.

The out-of-protocol relationship between proposers and builders also creates a "hot path" during block validation that forces [validators](/glossary/#validator) to rush through transaction broadcasting and execution in a tight 2-second window, limiting how much data the network can handle.

**Enshrined Proposer-Builder Separation (ePBS, or EIP-7732)** formally separates the job of the proposer (who selects the consensus block) from the builder (who assembles the execution payload), enshrining this hand-off directly into the protocol. 

Building the trustless exchange of a block payload for payment directly into the protocol removes the need for third-party middleware (like MEV-Boost). However, builders and proposers might still choose to use off-protocol relays or middleware for complex features that are not yet part of the core protocol. 

To address the "hot path" bottleneck, ePBS also introduces the Payload Timeliness Committee (PTC) and a dual-deadline logic, allowing validators to attest to the consensus block and the execution payload timeliness separately to maximize throughput.

<VideoWatch slug="proposer-builder-separation" />

Separating the proposer and builder roles at the protocol level expands the propagation window (or the time available to spread data across the network) from 2 seconds to about 9 seconds.

By replacing off-protocol middleware and relays with in-protocol mechanics, ePBS reduces trust dependencies and allows Ethereum to safely process much larger amounts of data (like more blobs for [layer 2s](/glossary/#layer-2)) without stressing the network.

**Resources**: [EIP-7732 technical specification](https://eips.ethereum.org/EIPS/eip-7732)

### Headliner: Block-Level Access Lists (BALs) {#bals}

<EipTag upgrade="glamsterdam" id={7928} />

- Eliminates sequential processing bottlenecks by providing an upfront map of all transaction dependencies, setting the stage for validators to process many transactions in parallel instead of one by one
- Allows nodes to update their records by reading the final results without needing to replay every transaction (executionless sync), making it much faster to sync a node to the network
- Eliminates guesswork, allowing validators to pre-load all necessary data at once instead of discovering it step-by-step, which makes validation much faster

Today's Ethereum is like a single-lane road; because the network doesn't know what data a transaction will need or change (like which accounts a transaction will touch) until a transaction has been run, validators must process transactions one by one in a strict, sequential line. If they tried to process the transactions all at once, without knowing these dependencies, two transactions might accidentally try to change the exact same data at the same time, causing errors.

**Block-Level Access Lists (BALs, or EIP-7928)** function like a map for the network, detailing which parts of the database will be accessed before the work begins. The execution layer stores the full Block Access List, including every account change that the transactions will touch, along with the final results of those changes (all state accesses and post-execution values). To keep blocks lightweight, the block header contains a new field with a unique digital fingerprint (the hash record) of this list.

Because they give instant visibility into which transactions don't overlap, BALs allow nodes to perform parallel disk reads, fetching information for many transactions simultaneously. The network can safely group unrelated transactions and process them in parallel.

As the BAL includes the final results of transactions (the post-execution values), when the network's nodes need to sync to the network's current state, they can copy those final results to update their records. Validators no longer have to replay all the complicated transactions from scratch to know what happened, making it faster and easier for new nodes to join the network.

The parallel disk reads enabled by BALs will be a significant step toward a future where Ethereum can process many transactions at once, significantly increasing the network's speed.

#### eth/71 Block Access List Exchange {#bale}

<EipTag upgrade="glamsterdam" id={8159} />

Block Access List Exchange (eth/71 or EIP-8159) is the direct networking companion to block-level access lists. While BALs unlock parallel execution, eth/71 upgrades the peer-to-peer protocol to allow nodes to actually share these lists over the network. Now required for all execution layer clients, the block access list exchange will enable faster syncing and allow nodes to perform executionless state updates.

**Resources**:

- [EIP-7928 technical specification](https://eips.ethereum.org/EIPS/eip-7928)
- [EIP-8159 technical specification](https://eips.ethereum.org/EIPS/eip-8159)

## Network sustainability {#network-sustainability}

As the Ethereum network grows faster, it's important to ensure that the cost of using it matches the wear-and-tear on the hardware that runs Ethereum. The network needs to increase its overall capacity limits in order to safely scale and process more transactions.

### State creation gas cost increase {#state-creation-gas-cost-increase}

<EipTag upgrade="glamsterdam" id={8037} />

- Ensures that the fees to create new accounts or smart contracts accurately reflect the long-term burden they place on Ethereum's database
- Sets a fixed **cost per state byte (CPSB)** using a model that targets 120 GiB of state growth per year at a 150 million block gas limit and expected usage
- Meters state creation separately from execution within a single transaction gas limit

Adding new accounts, tokens, and [smart contracts](/glossary/#smart-contract) creates permanent data (known as "state") that every computer running the network must store indefinitely. The current fees to add or read this data are inconsistent and don't necessarily reflect the actual, long-term storage burden they place on the network's hardware.

Some actions that create state on Ethereum, like creating new accounts or deploying large smart contracts, have been relatively low-cost compared to the permanent storage space they take up on the network's nodes, for example, contract deployment is significantly cheaper per byte than creating storage slots.

As Ethereum raises the block gas limit, underpriced state creation could cause the database to grow faster than node operators can keep up with.

**State creation gas cost increase (EIP-8037)** makes the cost of creating permanent data more closely reflect how much data an operation adds. The modeled growth target is not a storage cap or a prediction for every gas limit. The 200 million limit announced for Hoodi is a testnet setting, not a mainnet minimum. After reviewing how the repricing affects existing contracts, core developers decided to proceed without changing the protocol rules.

A transaction still has one gas limit. EIP-8037 accounts for execution and new state separately: creating state draws first from a reserved portion of the transaction's gas, while execution has its own cap. The increase in maximum contract size comes from [EIP-7954](https://eips.ethereum.org/EIPS/eip-7954), not from the gas reserve.

Pricing data storage more accurately and predictably will help Ethereum safely increase its speed and capacity without bloating the database. This sustainability will allow node operators to continue using (relatively) affordable hardware for years to come, keeping home staking accessible to maintain the network's decentralization.

**Resources**: [EIP-8037 technical specification](https://eips.ethereum.org/EIPS/eip-8037)

### State-access gas cost update {#state-access-gas-cost-update}

<EipTag upgrade="glamsterdam" id={8038} />

- Increases the gas costs for when applications read or update information permanently stored on Ethereum (state-access opcodes) to accurately match the compute work these commands require
- Strengthens network resilience by preventing denial-of-service attacks that exploit artificially cheap data-reading operations

As Ethereum's state has grown, the act of searching for and reading old data ("state access") has become heavier and slower for nodes to process. The fees for these actions have remained the same even though it is now slightly more expensive to look up information (in terms of compute power).

As a result, some specific commands are currently underpriced relative to the work they force a node to do. `EXTCODESIZE` and `EXTCODECOPY` are underpriced, for example, because they require two separate database reads—one for the account object, and a second for the actual code size or bytecode.

**State-access gas cost update (or EIP-8038)** increases the gas constants for state-access opcodes, like looking up account and contract data, to align with modern hardware performance and state size.

Aligning the cost of state-access also helps make Ethereum more resilient. Because these heavy data-reading actions are artificially cheap, a malicious attacker could spam the network with thousands of complex data requests in a single block before hitting the network's fee limit, potentially causing the network to stall or crash (a denial-of-service attack). Even without malicious intent, developers are not economically encouraged to build efficient applications if reading network data is too cheap.

By pricing state-access actions more accurately Ethereum can be more resilient against accidental or intentional slowdowns, while aligning network costs with hardware load proves a more sustainable foundation for future gas limit increases.

**Resources**: [EIP-8038 technical specification](https://eips.ethereum.org/EIPS/eip-8038)

## Network resilience {#network-resilience}

Refinements to validator duties and exit processes ensure network stability during mass-slashing events and speed up how quickly stakers can move their stake. These improvements make the network more stable and ensure that all participants, large and small, are treated fairly.

### Exclude slashed validators from proposing {#exclude-slashed-validators}

<EipTag upgrade="glamsterdam" id={8045} />

- Stops penalized (slashed) validators from being selected to propose future blocks, eliminating guaranteed missed slots
- Keeps Ethereum running smoothly and dependably, preventing severe stalls in the case of a mass slashing event

Currently, even if a validator is slashed (penalized for breaking the rules or not operating as expected), the system might still pick them to lead a block in the near future when it generates future proposer lookaheads.

Because blocks from slashed proposers are automatically rejected as invalid, this causes the network to miss slots and delays network recovery during mass slashing events.

**Exclude slashed validators from proposing (or EIP-8045)** simply filters out slashed validators from being selected for future duties. This improves chain resilience by ensuring only healthy validators are selected to propose blocks, maintaining quality of service during network disruptions.

**Resources**: [EIP-8045 technical specification](https://eips.ethereum.org/EIPS/eip-8045)

### Increase exit and consolidation churn {#increase-exit-and-consolidation-churn}

<EipTag upgrade="glamsterdam" id={8061} />

- Significantly reduces staking withdrawal times by letting exit capacity scale with the total amount of ETH staked, instead of being capped at a fixed rate
- Gives validator consolidations their own dedicated queue capacity, speeding up the transition to larger, more efficient validators
- Maintains network security through carefully analyzed safety parameters

Ethereum's churn limit is a safety limit on the rate at which validators can enter, exit, or merge (consolidate) their staked ETH, to ensure the network's security is never destabilized. Today, exits and activations share a single capped limit, so during periods of high demand stakers can face long waits to withdraw their ETH. Consolidations, where validators merge into larger ones with up to 2,048 ETH (enabled by the [Pectra upgrade](/roadmap/pectra)), also compete for this limited capacity, meaning consolidating the full validator set would take years at the current rate.

**Increase exit and consolidation churn (or EIP-8061)** reorganizes these limits into separate lanes:

- Validator activations keep their existing capped limit, unchanged
- Exits are no longer capped and instead scale with the total amount of ETH staked
- Consolidations get their own dedicated capacity, roughly half the size of the combined activation-exit limit

At current staking levels, this increases exit capacity by roughly 4x and consolidation capacity by roughly 2x, meaning stakers can withdraw their ETH much faster during high-demand periods and the network transitions more quickly to a smaller, more efficient validator set.

Because stake can move in and out of the network faster, the change roughly halves the time a node can remain offline before it needs a recent trusted checkpoint to safely rejoin the network (the weak subjectivity period, from about 15.7 days to about 7 days). This trade-off was carefully analyzed to ensure network security is maintained.

**Resources**: [EIP-8061 technical specification](https://eips.ethereum.org/EIPS/eip-8061)

## Improve user & developer experience {#improve-user-developer-experience}

Ethereum's Glamsterdam upgrade aims to improve the user experience, enhance data discoverability, and handle rising message sizes to prevent sync failures. This makes it easier to track what's happening onchain while preventing technical hiccups as the network scales.

### Resource-based intrinsic transaction gas {#reduce-intrinsic-transaction-gas-costs}

<EipTag upgrade="glamsterdam" id={2780} />

- Splits the flat base cost of every transaction into separate charges for the work the transaction actually causes
- Keeps a standard ETH transfer between existing accounts at 21,000 gas
- Makes a transfer that creates a new account pay for that account, raising its cost to about 204,600 gas

Today every Ethereum transaction pays the same flat base cost of 21,000 gas, whether it is a simple payment or creates a new account that every node must store forever. **Resource-based intrinsic transaction gas (or EIP-2780)** breaks that flat cost into its parts: verifying the sender's signature and updating their account, touching the recipient, and writing the recipient's new balance. For an ETH transfer to an existing account these still add up to 21,000 gas, so everyday payments cost the same as before.

The difference is in transfers that create a new account. Sending ETH to an address that has never held anything adds a permanent new record to Ethereum's state. Under EIP-2780, that transfer also pays the [state creation charge](#state-creation-gas-cost-increase) set by EIP-8037, currently 183,600 gas, for a total of about 204,600 gas, roughly ten times a standard transfer. The charge follows EIP-8037's cost per state byte, so it can change if that price is updated.

**What this means for wallets and apps**: the new-account charge is applied after a transaction is accepted, not in the check that decides whether it is valid. A transfer to a new address sent with too little gas is still included in a block, but no ETH moves and the sender loses the fee. Wallets, exchanges and apps that use a fixed gas limit such as 21,000, or assume that a mined transfer always succeeded, need to estimate gas for each transfer instead.

**Resources**: [EIP-2780 technical specification](https://eips.ethereum.org/EIPS/eip-2780)

### Deterministic Factory Predeploy {#deterministic-factory-predeploy}

<EipTag upgrade="glamsterdam" id={7997} />

- Gives developers a native way to deploy applications and smart contract wallets to the exact same address across multiple chains
- Allows users to have the same smart wallet address on multiple layer 2 (L2) networks, reducing cognitive load, reducing confusion, and reducing the risk of accidental loss of funds
- Replaces the workarounds developers currently use to achieve this parity, making it easier and more secure to build multi-chain wallets and apps

If a user has a smart contract wallet today with accounts across multiple Ethereum Virtual Machine (EVM)-compatible chains, they often end up with a completely different address on different networks. This is not only confusing, but can lead to accidental loss of funds.

**Deterministic Factory Predeploy (or EIP-7997)** gives developers a native, built-in way to deploy their decentralized applications and smart contract wallets to the exact same address across multiple EVM chains, including Ethereum Mainnet, layer 2 (L2) networks, and more. If adopted, it would allow user to have the exact same address on every participating chain, significantly reducing cognitive load and the potential for user error.

Deterministic Factory Predeploy works by permanently placing a minimal, specialized factory program at an identical location (specifically, address 0x12) on every participating EVM-compatible chain. Its goal is to provide a universal, standard factory contract that can be adopted by any EVM-compatible network; as long as an EVM chain participates and adopts this standard, developers will be able to use it to deploy their smart contracts to the exact same address on that network.

This standardization simplifies building and managing cross-chain applications for developers and the broader ecosystem. Developers no longer have to build custom, chain-specific code to link their software together across different networks, instead using this universal factory to generate the exact same address for their application everywhere. In addition, block explorers, tracking services, and wallets can more easily identify and link these applications and accounts across various chains, creating a more unified and seamless multi-chain environment for all Ethereum-based participants.

**Resources**: [EIP-7997 technical specification](https://eips.ethereum.org/EIPS/eip-7997)

### ETH transfers and burns emit a log {#eth-transfers-and-burns-emit-a-log}

<EipTag upgrade="glamsterdam" id={7708} />

- Automatically generates a permanent record (log) every time ETH is transferred or burned
- Fixes a historical blind spot that allows apps, exchanges, and bridges to dependably detect user deposits without ad-hoc tracing tools

Unlike tokens (ERC-20s), regular ETH transfers between smart contracts don't emit a clear receipt (standard log), making them difficult for exchanges and apps to track.

ETH transfers and burns emit a log (or EIP-7708) makes it mandatory for the network to emit a standard log event every time a non-zero amount of ETH is moved or burned.

This will make it much easier and more reliable for wallets, exchanges, and bridge operators to accurately track deposits and movements without custom tooling.

**Resources**: [EIP-7708 technical specification](https://eips.ethereum.org/EIPS/eip-7708)

### eth/70 partial block receipt lists {#eth-70-partial-block-receipt-lists}

<EipTag upgrade="glamsterdam" id={7975} />

As we increase the amount of work Ethereum can do, the lists of receipts for those actions (the data records of these transactions) are getting so large that they could potentially cause the network's nodes to fail when trying to sync data with one another.

Now a requirement for all execution layer clients, eth/70 partial block receipt lists (or EIP-7975) introduces a new way for nodes to talk to each other (eth/70) that allows these large lists to be broken into smaller, more manageable pieces. eth/70 introduces a pagination system for the network's communication protocol that allows nodes to break block receipt lists down and safely request the data in smaller, more manageable chunks.

This change would prevent network sync failures during periods of heavy activity. Ultimately, it paves the way for Ethereum to increase its block capacity, and process more transactions per block in the future, without overwhelming the physical hardware syncing the chain.

**Resources**: [EIP-7975 technical specification](https://eips.ethereum.org/EIPS/eip-7975)

## Further reading {#further-reading}

- [Ethereum roadmap](/roadmap/)
- [Forkcast: Glamsterdam](https://forkcast.org/upgrade/glamsterdam)
- [Glamsterdam Meta EIP](https://eips.ethereum.org/EIPS/eip-7773)
- [Protocol Priorities Update for 2026 blog announcement](https://blog.ethereum.org/2026/02/18/protocol-priorities-update-2026)
- [The Daily Gwei Refuel podcast - Post-quantum Ethereum, Glamsterdam is coming](https://www.youtube.com/watch?v=qx9sd50uQjQ)

## FAQ {#faq}

### How can ETH be converted after the Glamsterdam hard fork? {#how-can-eth-be-converted-after-the-hardfork}

- **No Action Required for Your ETH**: There is no need to convert or upgrade your ETH following the Glamsterdam upgrade. Your account balances will remain the same, and the ETH you currently hold will remain accessible in its existing form after the hard fork.
- **Beware of scams!** <Emoji text="⚠️" /> **anyone instructing you to "upgrade" your ETH is trying to scam you.** There is nothing you need to do in relation to this upgrade. Your assets will stay completely unaffected. Remember, staying informed is the best defense against scams.

[More on recognizing and avoiding scams](/security/scams/)

### Does the Glamsterdam upgrade affect all Ethereum nodes and validators? {#does-the-glamsterdam-upgrade-affect-all-ethereum-nodes-and-validators}

Yes, the Glamsterdam upgrade requires updates to both [execution clients and consensus clients](/developers/docs/nodes-and-clients/). Because this upgrade introduces Enshrined Proposer-Builder Separation (ePBS), node operators will need to ensure their clients are updated to handle the new ways blocks are built, validated, and attested to by the network.

All main Ethereum clients will release versions supporting the hard fork marked as high priority. You can keep up with when these releases will be available in client GitHub repos, their [Discord channels](https://ethstaker.org/support), the [EthStaker Discord](https://dsc.gg/ethstaker), or by subscribing to the Ethereum blog for protocol updates.

To maintain synchronization with the Ethereum network post-upgrade, node operators must ensure they are running a supported client version. Note that the information about client releases is time-sensitive, and users should refer to the latest updates for the most current details.

### As a staker, what do I need to do for the Glamsterdam upgrade? {#as-a-staker-what-do-i-need-to-do-for-the-glamsterdam-upgrade}

If you stake on Hoodi, update both your execution and consensus clients before activation. Use the [Hoodi-compatible releases and operator guidance](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule#client-releases). This testnet announcement requires no action from mainnet stakers. Follow [Protocol Announcements on the EF Blog](https://blog.ethereum.org/category/protocol) for the separate mainnet announcement.

To validate your setup before Glamsterdam gets activated on Mainnet, you can run a validator on testnets. Testnet forks are also announced in the mailing list and blog.

### What improvements will Glamsterdam include for L1 scaling? {#what-improvements-will-glamsterdam-include-for-l1-scaling}

The headline feature is ePBS (EIP-7732), which separates the heavy task of validating network transactions from the task of reaching consensus. This expands the data propagation window from 2 seconds to roughly 9 seconds, unblocking Ethereum's ability to safely handle much higher transaction throughput and accommodate more data blobs for layer 2 networks.

### Will Glamsterdam lower fees on Ethereum (layer 1)? {#will-glamsterdam-lower-fees-on-ethereum-layer-1}

Not directly. Under [resource-based intrinsic transaction gas (EIP-2780)](#reduce-intrinsic-transaction-gas-costs), a standard ETH transfer between existing accounts still costs 21,000 gas. Actions that create new state, like sending ETH to a brand-new address, become more expensive, because they now pay for the permanent data they add.

Over the longer term, Glamsterdam introduces Block-Level Access Lists (BALs). This enables parallel processing and prepares the L1 to safely handle higher overall gas limits in the future, which will likely reduce per-transaction gas costs as capacity grows.

### Will there be any changes to my existing smart contracts post-Glamsterdam? {#will-my-smart-contracts-change}

Glamsterdam changes gas costs for some operations. Contracts and tools that rely on fixed gas stipends, hardcoded limits, or assumptions about remaining gas may need changes. Test critical paths and gas estimation on Sepolia or on Hoodi after activation. The [Glamsterdam repricing impact guide](https://blog.ethereum.org/2026/08/24/glamsterdam-repricing-testing#impact) explains what to check.

The upgrade also includes changes for contract developers:

- [EIP-7954](https://eips.ethereum.org/EIPS/eip-7954) raises the maximum deployed contract code size from 24 KiB to 64 KiB.
- Deterministic factory predeploy (or EIP-7997) introduces a universal, built-in factory contract. It allows developers to deploy their applications and smart contract wallets to the exact same address across all participating EVM chains.
- If your app relies on complex tracing to find ETH transfers, ETH transfers and burns emit a log (or EIP-7708) will allow you to switch to using logs for more simple and reliable accounting.
- State creation gas cost increase (or EIP-8037) and state-access gas cost update (or EIP-8038) introduce new sustainability models that will change certain contract deployment costs, as creating new accounts or permanent storage will have a new standardized fixed fee based on the size of the data created.

### How will Glamsterdam affect node storage and hardware requirements? {#how-will-glamsterdam-affect-node-storage-and-hardware-requirements}

Scheduled Glamsterdam changes address state growth and make it easier for nodes to handle larger blocks:

- [EIP-8037](#state-creation-gas-cost-increase) raises the cost of adding permanent data. Its pricing is modeled on 120 GiB of state growth per year at a 150 million block gas limit and expected usage; actual growth depends on the gas limit and network activity.
- eth/70 partial block receipt lists (or EIP-7975) allows nodes to request paginated block receipts, which breaks data-heavy block receipt lists into smaller chunks to prevent crashes and syncs as Ethereum scales.
