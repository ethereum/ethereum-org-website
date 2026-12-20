---
title: "Árvores Verkle"
description: "Uma descrição de alto nível das árvores Verkle e por que os planos da árvore de estado do Ethereum mudaram para uma árvore binária"
lang: pt-br
template: roadmap
summaryPoints:
  - Descubra o que são as árvores Verkle
  - Leia por que as árvores Verkle foram deixadas de lado em favor de uma árvore binária
---

As árvores Verkle (uma junção de "compromisso de vetor" e "árvores de Merkle") são uma estrutura de dados que pode ser usada para atualizar os nós do [Ethereum](/) para que eles possam parar de armazenar grandes quantidades de dados de estado sem perder a capacidade de validar blocos.

As árvores Verkle foram propostas como a próxima árvore de estado do Ethereum na [EIP-6800](https://eips.ethereum.org/EIPS/eip-6800), mas essa proposta agora está estagnada e foi deixada de lado em favor de uma árvore binária. A proposta atual é uma árvore binária particionada ([EIP-8297](https://eips.ethereum.org/EIPS/eip-8297)), que se baseia em um rascunho anterior de árvore binária ([EIP-7864](https://eips.ethereum.org/EIPS/eip-7864)). A árvore binária busca o mesmo objetivo de testemunhas pequenas para clientes sem estado. Esta página explica como as árvores Verkle funcionam e por que a pesquisa mudou para uma árvore binária.

## Ausência de estado {#statelessness}

As árvores Verkle foram projetadas como um passo no caminho para clientes Ethereum sem estado. Clientes sem estado são aqueles que não precisam armazenar todo o banco de dados de estado para validar os blocos recebidos. Em vez de usar sua própria cópia local do estado do Ethereum para verificar blocos, os clientes sem estado usam uma "testemunha" para os dados de estado que chegam com o bloco. Uma testemunha é uma coleção de partes individuais dos dados de estado que são necessárias para executar um conjunto específico de transações, e uma prova criptográfica de que a testemunha é realmente parte dos dados completos. A testemunha é usada _em vez_ do banco de dados de estado. Para que isso funcione, as testemunhas precisam ser muito pequenas, para que possam ser transmitidas com segurança pela rede a tempo de os validadores as processarem dentro de um slot de 12 segundos. A estrutura atual de dados de estado não é adequada porque as testemunhas são muito grandes. As árvores Verkle foram projetadas para resolver esse problema, permitindo testemunhas pequenas, removendo uma das principais barreiras para clientes sem estado.

<ExpandableCard title="Por que queremos clientes sem estado?" eventCategory="/roadmap/verkle-trees" eventName="clicked why do we want stateless clients?">

Atualmente, os clientes Ethereum usam uma estrutura de dados conhecida como [trie de Merkle Patricia](/developers/docs/data-structures-and-encoding/patricia-merkle-trie/) para armazenar seus dados de estado. As informações sobre contas individuais são armazenadas em folhas na trie, e cada nó de ramificação, que pode ter até 16 filhos, é submetido a hash junto com os hashes de seus filhos, nível por nível, até que reste apenas um único hash. Esse hash final é conhecido como "raiz". Para verificar blocos, os clientes Ethereum executam todas as transações em um bloco e atualizam sua trie de estado local. O bloco é considerado válido se a raiz da árvore local for idêntica à fornecida pelo propositor de bloco, porque quaisquer diferenças na computação feita pelo propositor de bloco e pelo nó validador fariam com que o hash raiz fosse completamente diferente. O problema com isso é que a verificação da blockchain exige que cada nó completo mantenha todo o estado do Ethereum, juntamente com um registro de alterações recentes para que possa lidar com reorganizações da cadeia. Isso exige que os clientes tenham acesso a uma grande quantidade de espaço em disco, o que é uma barreira para a execução de nós completos em hardware barato e de baixo consumo de energia. Uma solução para isso é atualizar a trie de estado para uma estrutura mais eficiente (como uma árvore Verkle ou uma árvore binária) que pode ser resumida usando uma pequena "testemunha" para os dados que pode ser compartilhada em vez dos dados de estado completos. A reformatação dos dados de estado em uma nova estrutura de árvore é um trampolim para a mudança para clientes sem estado.

</ExpandableCard>

## O que é uma testemunha e por que precisamos delas? {#what-is-a-witness}

Verificar um bloco significa reexecutar as transações contidas no bloco, aplicando as alterações à trie de estado do Ethereum e calculando o novo hash raiz. Um bloco verificado é aquele cujo hash raiz de estado computado é o mesmo fornecido com o bloco (porque isso significa que o propositor de bloco realmente fez a computação que diz ter feito). Nos clientes Ethereum de hoje, a atualização do estado requer acesso a toda a trie de estado, que é uma grande estrutura de dados que deve ser armazenada localmente. Uma testemunha contém apenas os fragmentos dos dados de estado que são necessários para executar as transações no bloco. Um validador pode então usar apenas esses fragmentos para verificar se o propositor de bloco executou as transações do bloco e atualizou o estado corretamente. No entanto, isso significa que a testemunha precisa ser transferida entre pares na rede Ethereum com rapidez suficiente para ser recebida e processada por cada nó com segurança dentro de um slot de 12 segundos. Se a testemunha for muito grande, pode levar muito tempo para alguns nós baixá-la e acompanhar a cadeia. Esta é uma força centralizadora porque significa que apenas nós com conexões rápidas de internet podem participar da validação de blocos. Com testemunhas pequenas o suficiente, como as que as árvores Verkle foram projetadas para produzir, um cliente sem estado não precisaria manter o banco de dados de estado completo em seu disco rígido. Ele poderia verificar um bloco usando o bloco, a testemunha de estado que o acompanha e a raiz de estado verificada anteriormente. Infelizmente, as testemunhas que podem ser produzidas a partir da trie de Merkle Patricia hexária de hoje são muito grandes para suportar clientes sem estado.

## Por que as árvores Verkle permitem testemunhas menores? {#why-do-verkle-trees-enable-smaller-witnesses}

A estrutura da trie de Merkle Patricia hexária de hoje torna os tamanhos das testemunhas muito grandes - grandes demais para serem transmitidos com segurança entre pares dentro de um slot de 12 segundos. Isso ocorre porque a testemunha é um caminho que conecta os dados, que são mantidos em folhas, ao hash raiz. Para verificar os dados, é necessário ter não apenas todos os hashes intermediários que conectam cada folha à raiz, mas também todos os nós "irmãos". Cada nó na prova tem um irmão com o qual é submetido a hash para criar o próximo hash na trie. Isso é muita informação. As árvores Verkle foram projetadas para reduzir o tamanho da testemunha encurtando a distância entre as folhas da árvore e sua raiz e removendo a necessidade de fornecer nós irmãos para verificar o hash raiz. Elas fizeram isso substituindo os hashes em uma árvore de Merkle por [compromissos de vetor](https://blog.ethereum.org/2021/12/02/verkle-tree-structure), que tornam nós muito mais amplos eficientes. O design proposto na [EIP-6800](https://eips.ethereum.org/EIPS/eip-6800) usou compromissos de Pedersen, que são baseados em curvas elípticas, e uma única [multiprova](https://dankradfeist.de/ethereum/2021/06/18/pcs-multiproofs.html) compacta poderia cobrir muitos valores acessados de uma só vez.

A prova de abertura é apenas uma parte de uma testemunha. Uma testemunha também contém os próprios valores acessados e os compromissos ao longo de seus caminhos para a raiz, de modo que seu tamanho ainda cresce com a quantidade de estado que um bloco acessa. A EIP-6800 estimou cerca de 200 bytes por conta acessada no caso médio, em comparação com cerca de 3 kB para a trie de Merkle Patricia hexária de hoje, o que teria tornado as testemunhas de clientes sem estado aceitavelmente pequenas.

<ExpandableCard title="Exatamente quanto as árvores Verkle podem reduzir o tamanho da testemunha?" eventCategory="/roadmap/verkle-trees" eventName="clicked exactly how much can Verkle trees reduce witness size?">

O tamanho da testemunha varia dependendo do número de folhas que ela inclui. Supondo que a testemunha cubra 1000 folhas, uma testemunha para a trie de Merkle Patricia hexária de hoje teria cerca de 3,5 MB (supondo 7 níveis para a trie). Uma testemunha para os mesmos dados em uma árvore Verkle (supondo 4 níveis para a árvore) teria cerca de 150 kB - **cerca de 23 vezes menor**. Essa redução no tamanho da testemunha teria tornado as testemunhas de clientes sem estado aceitavelmente pequenas.

</ExpandableCard>

## Qual é a estrutura de uma árvore Verkle? {#what-is-the-structure-of-a-verkle-tree}

As árvores Verkle são pares `(key,value)` onde as chaves são elementos de 32 bytes compostos por um _tronco_ (stem) de 31 bytes e um _sufixo_ de um único byte. Essas chaves são organizadas em nós de _extensão_ e nós _internos_. Os nós de extensão representam um único tronco para 256 filhos com sufixos diferentes. Os nós internos também têm 256 filhos, mas podem ser outros nós de extensão. A principal diferença entre a árvore Verkle e a estrutura da trie de Merkle Patricia é que a árvore Verkle é muito mais plana, o que significa que há menos nós intermediários ligando uma folha à raiz e, portanto, menos dados necessários para gerar uma prova.

<VerkleTreeDiagram />

[Leia mais sobre a estrutura das árvores Verkle](https://blog.ethereum.org/2021/12/02/verkle-tree-structure)

## Progresso atual {#current-progress}

A [EIP-6800](https://eips.ethereum.org/EIPS/eip-6800), a proposta para mover o estado do Ethereum para uma árvore Verkle unificada, agora está estagnada. A proposta atual da árvore de estado é uma árvore binária particionada, especificada na [EIP-8297](https://eips.ethereum.org/EIPS/eip-8297). Ela se baseia na [EIP-7864](https://eips.ethereum.org/EIPS/eip-7864), um rascunho anterior para uma árvore binária unificada. Ambas as EIPs são rascunhos.

As propostas de árvore binária dão duas razões principais para se afastar das árvores Verkle. As árvores Verkle dependem de criptografia de curva elíptica que não é segura contra computadores quânticos, então elas eventualmente precisariam ser substituídas, enquanto uma árvore binária depende apenas de funções de hash. O progresso nos sistemas de prova também reduz a necessidade de provas pequenas e rápidas de gerar que eram a principal vantagem das árvores Verkle. Como cada nó em uma árvore binária tem apenas dois filhos, suas provas também são muito menores do que as provas da trie de Merkle Patricia hexária de hoje.

Na árvore binária particionada, os dados da conta, o armazenamento e o código do contrato vivem todos em uma árvore binária. O espaço de chaves é dividido em zonas para cabeçalhos de conta, código de contrato e armazenamento, e o código de contrato é dividido em pequenos pedaços armazenados na árvore. Ao contrário das mudanças de gás de testemunha da era Verkle propostas na [EIP-4762](https://eips.ethereum.org/EIPS/eip-4762), a EIP-8297 não altera o cronograma de gás.

As equipes de clientes acompanharam essa mudança. O Geth removeu seu código da era Verkle, incluindo a árvore binária unificada anterior e as mudanças de gás de testemunha da [EIP-4762](https://eips.ethereum.org/EIPS/eip-4762), e agora tem uma implementação experimental da árvore binária particionada. Uma implementação experimental para o Erigon está em desenvolvimento.

Mudar para uma nova árvore significa converter todo o estado existente do Ethereum. A [EIP-8347](https://eips.ethereum.org/EIPS/eip-8347) propõe uma migração offline: os clientes convertem o estado em um bloco âncora finalizado para a nova árvore e, em seguida, se atualizam reproduzindo as alterações registradas nas listas de acesso no nível do bloco ([EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)). Uma atualização de rede posterior mudaria então a raiz de estado da trie atual para a árvore binária.

Nenhuma atualização de rede foi agendada para essa mudança. A proposta da árvore de estado não está listada na [meta EIP Hegotá](https://eips.ethereum.org/EIPS/eip-8081).

## Leitura adicional {#further-reading}

- [EIP-8297: Árvore Binária Particionada](https://eips.ethereum.org/EIPS/eip-8297)
- [EIP-8347: Migração de Estado Offline para a PBT](https://eips.ethereum.org/EIPS/eip-8347)
- [EIP-7864: Estado do Ethereum usando uma árvore binária unificada](https://eips.ethereum.org/EIPS/eip-7864)
- [Como Hegotá pode influenciar o roteiro de estado](https://ethresear.ch/t/how-hegota-can-influence-the-state-roadmap/25895)
- [O Futuro do Estado do Ethereum](https://blog.ethereum.org/2025/12/16/future-of-state)
- ["Completando o Círculo: Transição de Árvores Verkle para Binárias no Ethereum" por Guillaume Ballet na EthCC[8]](https://ethcc.io/archives/completing-the-circle-transitioning-from-verkle-to-binary-trees-in-ethereum)

Verkle (histórico):

- [Árvores Verkle para Ausência de Estado](https://verkle.info/)
- [Dankrad Feist explica as árvores Verkle no PEEPanEIP](https://www.youtube.com/watch?v=RGJOQHzg3UQ)
- [Árvores Verkle Para o Resto de Nós](https://web.archive.org/web/20250124132255/https://research.2077.xyz/verkle-trees)
- [Anatomia de Uma Prova Verkle](https://ihagopian.com/posts/anatomy-of-a-verkle-proof)
- [Guillaume Ballet explica as árvores Verkle na ETHGlobal](https://www.youtube.com/watch?v=f7bEtX3Z57o)
- ["Como as árvores Verkle tornam o Ethereum enxuto e eficiente" por Guillaume Ballet na Devcon 6](https://www.youtube.com/watch?v=Q7rStTKwuYs)
- [Piper Merriam sobre clientes sem estado na ETHDenver 2020](https://www.youtube.com/watch?v=0yiZJNciIJ4)
- [Dankrad Feist explica as árvores Verkle e a ausência de estado no podcast Zero Knowledge](https://zeroknowledge.fm/podcast/202/)
- [Vitalik Buterin sobre as árvores Verkle](https://vitalik.eth.limo/general/2021/06/18/verkle.html)
- [Dankrad Feist sobre as árvores Verkle](https://dankradfeist.de/ethereum/2021/06/18/verkle-trie-for-eth1.html)
- [Documentação da EIP da árvore Verkle](https://notes.ethereum.org/@vbuterin/verkle_tree_eip#Illustration)
- [EIP-6800: Estado do Ethereum usando uma árvore Verkle unificada](https://eips.ethereum.org/EIPS/eip-6800)
