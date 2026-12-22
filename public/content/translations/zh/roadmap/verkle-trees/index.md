---
title: "沃克尔树"
description: "沃克尔树的高级概述，以及为什么以太坊的状态树计划转向了二叉树"
lang: zh
template: roadmap
summaryPoints:
  - 了解什么是沃克尔树
  - 阅读为什么沃克尔树被搁置而转向二叉树
---

沃克尔树（Verkle trees，由“向量承诺（Vector commitment）”和“默克尔树（Merkle Trees）”组合而成）是一种数据结构，可用于升级[以太坊](/)节点，使它们能够停止存储大量状态数据，同时又不会失去验证区块的能力。

沃克尔树曾在 [EIP-6800](https://eips.ethereum.org/EIPS/eip-6800) 中被提议作为以太坊的下一个状态树，但该提案目前处于停滞状态，并已被搁置，转而支持二叉树。当前的提案是分区二叉树（[EIP-8297](https://eips.ethereum.org/EIPS/eip-8297)），它建立在早期的二叉树草案（[EIP-7864](https://eips.ethereum.org/EIPS/eip-7864)）之上。二叉树追求相同的目标，即为无状态客户端提供较小的见证数据。本页面解释了沃克尔树的工作原理以及为什么研究转向了二叉树。

## 无状态 {#statelessness}

沃克尔树被设计为迈向无状态以太坊客户端的一步。无状态客户端是指不需要存储整个状态数据库即可验证传入区块的客户端。无状态客户端不使用其本地的以太坊状态副本来验证区块，而是使用随区块到达的状态数据的“见证数据”。见证数据是执行特定一组交易所需的状态数据的各个片段的集合，以及证明该见证数据确实是完整数据一部分的密码学证明。见证数据被用来<em>代替</em>状态数据库。为了使其发挥作用，见证数据需要非常小，以便它们可以在网络中安全地广播，并及时让验证者在 12 秒的时隙内处理它们。当前的状态数据结构不合适，因为见证数据太大了。沃克尔树旨在通过实现较小的见证数据来解决这个问题，从而消除无状态客户端的主要障碍之一。

<ExpandableCard title="为什么我们需要无状态客户端？" eventCategory="/roadmap/verkle-trees" eventName="clicked why do we want stateless clients?">

以太坊客户端目前使用一种称为[默克尔帕特里夏树](/developers/docs/data-structures-and-encoding/patricia-merkle-trie/)的数据结构来存储其状态数据。有关各个账户的信息存储在树的叶子节点中，每个分支节点（最多可以有 16 个子节点）与其子节点的哈希逐层一起进行哈希处理，直到只剩下一个哈希。这最终的哈希被称为“根”。为了验证区块，以太坊客户端执行区块中的所有交易并更新其本地状态树。如果本地树的根与区块提议者提供的根相同，则该区块被认为是有效的，因为区块提议者和验证节点所做计算的任何差异都会导致根哈希完全不同。这样做的问题在于，验证区块链需要每个全节点维护以太坊的整个状态，以及最近更改的记录，以便它可以处理链重组。这要求客户端能够访问大量的磁盘空间，这是在廉价、低功耗硬件上运行全节点的障碍。解决这个问题的方法是将状态树更新为更高效的结构（例如沃克尔树或二叉树），该结构可以使用数据的较小“见证数据”进行汇总，该见证数据可以共享以代替完整的状态数据。将状态数据重新格式化为新的树结构是向无状态客户端过渡的垫脚石。

</ExpandableCard>

## 什么是见证数据，为什么我们需要它们？ {#what-is-a-witness}

验证区块意味着重新执行区块中包含的交易，将更改应用于以太坊的状态树，并计算新的根哈希。已验证的区块是指其计算出的状态根哈希与区块提供的状态根哈希相同的区块（因为这意味着区块提议者确实执行了他们声称执行的计算）。在当今的以太坊客户端中，更新状态需要访问整个状态树，这是一个必须在本地存储的大型数据结构。见证数据仅包含执行区块中交易所需的状态数据片段。然后，验证者只能使用这些片段来验证区块提议者是否已执行区块交易并正确更新了状态。然而，这意味着见证数据需要在以太坊网络上的对等节点之间足够快地传输，以便每个节点在 12 秒的时隙内安全地接收和处理。如果见证数据太大，某些节点可能需要太长时间才能下载它并跟上链的进度。这是一种中心化力量，因为这意味着只有具有快速互联网连接的节点才能参与验证区块。有了足够小的见证数据（例如沃克尔树旨在生成的见证数据），无状态客户端就不需要在其硬盘驱动器上保留完整的状态数据库。它可以使用区块、随附的状态见证数据和先前验证的状态根来验证区块。不幸的是，从当今的十六叉默克尔帕特里夏树生成的见证数据太大，无法支持无状态客户端。

## 为什么沃克尔树能实现更小的见证数据？ {#why-do-verkle-trees-enable-smaller-witnesses}

当今十六叉默克尔帕特里夏树的结构使得见证数据的大小非常大——大到无法在 12 秒的时隙内安全地在对等节点之间广播。这是因为见证数据是连接保存在叶子节点中的数据与根哈希的路径。为了验证数据，不仅需要拥有连接每个叶子节点到根的所有中间哈希，还需要拥有所有的“兄弟”节点。证明中的每个节点都有一个兄弟节点，它与该兄弟节点一起进行哈希处理，以在树中向上创建下一个哈希。这是大量的数据。沃克尔树旨在通过缩短树的叶子节点与其根之间的距离，并消除提供兄弟节点以验证根哈希的需要，来减小见证数据的大小。它们通过将默克尔树中的哈希替换为[向量承诺](https://blog.ethereum.org/2021/12/02/verkle-tree-structure)来实现这一点，这使得更宽的节点变得高效。[EIP-6800](https://eips.ethereum.org/EIPS/eip-6800) 中提出的设计使用了基于椭圆曲线的 Pedersen 承诺，并且单个紧凑的[多重证明](https://dankradfeist.de/ethereum/2021/06/18/pcs-multiproofs.html)可以一次涵盖许多访问的值。

打开证明只是见证数据的一部分。见证数据还包含访问的值本身以及沿其到根的路径的承诺，因此其大小仍会随着区块访问的状态量而增长。EIP-6800 估计在平均情况下每个访问的账户大约需要 200 字节，而当今的十六叉默克尔帕特里夏树则接近 3 kB，这将使无状态客户端的见证数据小到可以接受的程度。

<ExpandableCard title="沃克尔树究竟能减少多少见证数据大小？" eventCategory="/roadmap/verkle-trees" eventName="clicked exactly how much can Verkle trees reduce witness size?">

见证数据的大小因其包含的叶子节点数量而异。假设见证数据涵盖 1000 个叶子节点，当今十六叉默克尔帕特里夏树的见证数据约为 3.5MB（假设树有 7 层）。沃克尔树中相同数据的见证数据（假设树有 4 层）约为 150 kB——**缩小了约 23 倍**。见证数据大小的这种减小将使无状态客户端的见证数据小到可以接受的程度。

</ExpandableCard>

## 沃克尔树的结构是什么？ {#what-is-the-structure-of-a-verkle-tree}

沃克尔树是 `(key,value)` 对，其中密钥是由 31 字节的<em>主干 (stem)</em> 和单字节的<em>后缀 (suffix)</em> 组成的 32 字节元素。这些密钥被组织成<em>扩展 (extension)</em> 节点和<em>内部 (inner)</em> 节点。扩展节点代表具有不同后缀的 256 个子节点的单个主干。内部节点也有 256 个子节点，但它们可以是其他扩展节点。沃克尔树和默克尔帕特里夏树结构之间的主要区别在于沃克尔树要扁平得多，这意味着连接叶子节点到根的中间节点更少，因此生成证明所需的数据也更少。

<VerkleTreeDiagram />

[阅读更多关于沃克尔树结构的信息](https://blog.ethereum.org/2021/12/02/verkle-tree-structure)

## 当前进展 {#current-progress}

[EIP-6800](https://eips.ethereum.org/EIPS/eip-6800)（将以太坊的状态转移到统一的沃克尔树的提案）目前处于停滞状态。当前的状态树提案是分区二叉树，在 [EIP-8297](https://eips.ethereum.org/EIPS/eip-8297) 中指定。它建立在 [EIP-7864](https://eips.ethereum.org/EIPS/eip-7864)（早期的统一二叉树草案）之上。这两个 EIP 都是草案。

二叉树提案给出了放弃沃克尔树的两个主要原因。沃克尔树依赖于对量子计算机不安全的椭圆曲线密码学，因此它们最终需要被替换，而二叉树仅依赖于哈希函数。证明系统的进步也减少了对小巧、快速生成的证明的需求，而这正是沃克尔树的主要优势。因为二叉树中的每个节点只有两个子节点，所以它的证明也比当今十六叉默克尔帕特里夏树的证明小得多。

在分区二叉树中，账户数据、存储和合约代码都存在于一棵二叉树中。密钥空间被划分为账户头、合约代码和存储的区域，合约代码被分成小块存储在树中。与 [EIP-4762](https://eips.ethereum.org/EIPS/eip-4762) 中提出的沃克尔时代见证数据 Gas 更改不同，EIP-8297 不会更改 Gas 计划。

客户端团队已经跟进了这一变化。Geth 已经移除了其沃克尔时代的代码，包括早期的统一二叉树和来自 [EIP-4762](https://eips.ethereum.org/EIPS/eip-4762) 的见证数据 Gas 更改，现在拥有分区二叉树的实验性实现。Erigon 的实验性实现正在开发中。

迁移到新树意味着转换以太坊所有现有的状态。[EIP-8347](https://eips.ethereum.org/EIPS/eip-8347) 提出了一种离线迁移：客户端将已最终确定的锚点区块处的状态转换为新树，然后通过重放记录在区块级访问列表（[EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)）中的更改来赶上进度。随后的网络升级将把状态根从当前的树切换到二叉树。

目前尚未安排进行此切换的网络升级。状态树提案未列在 [Hegotá 元 EIP](https://eips.ethereum.org/EIPS/eip-8081) 中。

## 延伸阅读 {#further-reading}

- [EIP-8297：分区二叉树](https://eips.ethereum.org/EIPS/eip-8297)
- [EIP-8347：向 PBT 的离线状态迁移](https://eips.ethereum.org/EIPS/eip-8347)
- [EIP-7864：使用统一二叉树的以太坊状态](https://eips.ethereum.org/EIPS/eip-7864)
- [Hegotá 如何影响状态路线图](https://ethresear.ch/t/how-hegota-can-influence-the-state-roadmap/25895)
- [以太坊状态的未来](https://blog.ethereum.org/2025/12/16/future-of-state)
- [Guillaume Ballet 在 EthCC[8] 上的演讲：“完成循环：以太坊中从沃克尔树向二叉树的过渡”](https://ethcc.io/archives/completing-the-circle-transitioning-from-verkle-to-binary-trees-in-ethereum)

沃克尔（历史资料）：

- [用于无状态的沃克尔树](https://verkle.info/)
- [Dankrad Feist 在 PEEPanEIP 上解释沃克尔树](https://www.youtube.com/watch?v=RGJOQHzg3UQ)
- [写给普通人的沃克尔树指南](https://web.archive.org/web/20250124132255/https://research.2077.xyz/verkle-trees)
- [沃克尔证明剖析](https://ihagopian.com/posts/anatomy-of-a-verkle-proof)
- [Guillaume Ballet 在 ETHGlobal 上解释沃克尔树](https://www.youtube.com/watch?v=f7bEtX3Z57o)
- [Guillaume Ballet 在 Devcon 6 上的演讲：“沃克尔树如何让以太坊变得精简高效”](https://www.youtube.com/watch?v=Q7rStTKwuYs)
- [Piper Merriam 在 ETHDenver 2020 上关于无状态客户端的演讲](https://www.youtube.com/watch?v=0yiZJNciIJ4)
- [Dankrad Feist 在 Zero Knowledge 播客上解释沃克尔树和无状态](https://zeroknowledge.fm/podcast/202/)
- [维塔利克·布特林 (Vitalik Buterin) 谈沃克尔树](https://vitalik.eth.limo/general/2021/06/18/verkle.html)
- [Dankrad Feist 谈沃克尔树](https://dankradfeist.de/ethereum/2021/06/18/verkle-trie-for-eth1.html)
- [沃克尔树 EIP 文档](https://notes.ethereum.org/@vbuterin/verkle_tree_eip#Illustration)
- [EIP-6800：使用统一沃克尔树的以太坊状态](https://eips.ethereum.org/EIPS/eip-6800)
