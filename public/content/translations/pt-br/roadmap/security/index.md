---
title: Um Ethereum mais seguro
description: "O roteiro do Ethereum fortalece a produção de blocos e a resistência à censura hoje, enquanto prepara o protocolo para computadores quânticos, avanços em IA e décadas de operação confiável."
lang: pt-br
image: /images/roadmap/roadmap-security.png
alt: Roteiro do Ethereum
template: roadmap
summaryPoints:
  - Atualizações de fortalecimento a curto prazo, como a separação propositor-construtor (PBS) consagrada e listas de inclusão, estão em desenvolvimento ativo
  - Pesquisadores estão preparando a criptografia e o software do Ethereum para computadores quânticos e avanços em IA
  - A simplificação do protocolo remove a complexidade e reduz a superfície de ataque do Ethereum
---

O Ethereum já é uma plataforma de [contrato inteligente](/glossary/#smart-contract) descentralizada e muito segura. O roteiro visa mantê-lo assim por décadas, **fortalecendo a rede hoje enquanto se prepara para ameaças que podem aparecer apenas daqui a anos**. As atualizações de curto prazo são acompanhadas no [forkcast.org](https://forkcast.org), e o rascunho do roteiro de longo prazo é publicado no [strawmap.org](https://strawmap.org).

<ExpandableCard title="O Ethereum é seguro hoje?" eventCategory="/roadmap/security" eventName="clicked is ethereum secure today?">

Sim. O Ethereum tem funcionado continuamente desde 2015 sem tempo de inatividade. As melhorias nesta página tornam uma rede já segura mais difícil de atacar, censurar ou interromper.

</ExpandableCard>

## Construção de blocos sem necessidade de confiança {#trustless-block-building}

A maioria dos blocos do Ethereum hoje é montada por meio de uma divisão de trabalho: construtores especializados constroem o bloco mais valioso que podem, e o [validador](/glossary/#validator) cuja vez é propõe a melhor oferta. Isso evita que a construção profissional de blocos concentre o [stake](/glossary/#staking) entre os maiores operadores, mas desde 2022 ela tem dependido de software fora do protocolo que a rede não pode verificar.

A **separação propositor-construtor consagrada (ePBS, ou EIP-7732)** move essa divisão para o protocolo, removendo a necessidade de confiar em retransmissores (relays), os intermediários terceirizados que atualmente passam blocos entre construtores e validadores. A ePBS faz parte da atualização [Glamsterdam](/roadmap/glamsterdam/), que está ativa na rede de teste Sepolia desde 6 de outubro de 2026 e na [rede de teste Hoodi](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule) desde 15 de dezembro de 2026. [A ativação na Mainnet está programada para 26 de janeiro de 2027](https://forkcast.org/upgrade/glamsterdam).

<ButtonLink variant="outline" href="/roadmap/pbs/">Mais sobre a separação propositor-construtor (PBS)</ButtonLink>

## Resistência à censura {#censorship-resistance}

Uma rede resistente à censura significa que ninguém pode impedir que uma transação válida chegue à cadeia. As **listas de inclusão aplicadas por escolha de bifurcação (FOCIL, ou EIP-7805)** dão a muitos validadores uma palavra sobre o que um bloco deve incluir: eles publicam listas de transações pendentes que o construtor de blocos é obrigado a incluir. Nenhum ator individual pode deixar sua transação de fora silenciosamente.

FOCIL foi proposto para [Hegotá](/roadmap/hegota/#focil), a atualização combinada originalmente planejada após Glamsterdam, mas os desenvolvedores principais [o recusaram para Hegotá em 10 de dezembro de 2026](https://forkcast.org/calls/acdc/193/). A pesquisa sobre mempools criptografados, que ocultariam o conteúdo das transações em espera até que fossem incluídas com segurança em um bloco, continua.

## Finalidade mais rápida {#faster-finality}

Para os usuários, a [finalidade](/glossary/#finality) é o momento em que uma transação se torna permanente, quando revertê-la exigiria que um invasor controlasse uma quantidade enorme de ETH em staking. Hoje, a finalidade leva cerca de 15 minutos, e **os pesquisadores querem reduzir isso drasticamente**. A pesquisa explorou vários designs, incluindo finalidade de slot único, finalidade de três slots e Minimmit, um protocolo no qual um bloco pode ser finalizado após uma única rodada de votação. Em setembro de 2026, o cluster de Protocolo da EF nomeou o ["consenso desacoplado"](https://blog.ethereum.org/2026/09/07/protocol-priorities#fast-finality), que separa a finalidade da produção de blocos, como sua direção de design para uma finalidade mais rápida. Desde então, a segurança pós-quântica assumiu a prioridade: em dezembro de 2026, os desenvolvedores principais [descartaram o consenso desacoplado para o curto prazo](https://forkcast.org/calls/acdc/193/) e [escolheram uma mudança pós-quântica provisória na forma como os validadores votam](https://forkcast.org/calls/acdc/194/) como o principal recurso da próxima atualização Izar. A finalidade em segundos continua sendo uma meta de longo prazo no [strawmap](https://strawmap.org/), e nenhuma atualização para acelerar a finalidade foi programada.

Como precaução contra assinaturas de validador forjadas, as penalizações automáticas (slashing) para validadores que assinam votos conflitantes estão programadas para pausar na Mainnet de 7 de janeiro de 2027 até que a [atualização Izar](/roadmap/security/quantum-resistance/#timeline) mova os validadores para assinaturas seguras contra computadores quânticos ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)). A quantidade de ETH em staking necessária para finalizar blocos conflitantes não muda. Os validadores ainda podem perder stake por propor dois blocos diferentes para o mesmo slot, e a comunidade ainda pode penalizar um invasor por meio de uma atualização coordenada, se concordar com isso. [Os validadores precisam atualizar seus clientes](/staking/#validator-notice) antes de 7 de janeiro de 2027.

<ButtonLink variant="outline" href="/roadmap/single-slot-finality/">Mais sobre a pesquisa de finalidade mais rápida</ButtonLink>

## Validadores resilientes {#resilient-validators}

Um validador geralmente é uma máquina que possui uma chave de assinatura. A **tecnologia de validador distribuído (DVT)** substitui essa única máquina por um comitê de máquinas que compartilham a chave e assinam juntas, de modo que a falha de um computador ou o roubo de uma chave não derruba o validador. A DVT está ativa em produção e é usada por operadores de staking em grande escala. Em janeiro de 2026, Vitalik Buterin propôs uma variante simplificada no nível do protocolo chamada DVT-lite; é uma proposta inicial sem bifurcação programada.

A rede também se protege por meio da [diversidade de clientes](/developers/docs/nodes-and-clients/client-diversity/): o Ethereum é executado em várias implementações de software construídas de forma independente, de modo que um bug em um cliente deixa o resto da rede funcionando.

Duas ideias de pesquisa anteriores, view-merge e [eleição secreta de líder](/roadmap/secret-leader-election/), não são mais itens ativos do roteiro.

<ButtonLink variant="outline" href="/staking/dvt/">Mais sobre a tecnologia de validador distribuído</ButtonLink>

## Resistência quântica {#quantum-resistance}

O Ethereum usa [criptografia](/glossary/#cryptography) para manter a rede segura e proteger os fundos dos usuários. Eventualmente, alguns desses métodos criptográficos serão **vulneráveis a computadores quânticos**, que podem resolver problemas matemáticos específicos exponencialmente mais rápido do que as máquinas clássicas.

**Nenhum computador quântico pode quebrar a criptografia do Ethereum hoje.** O hardware necessário ainda não existe em escala. Mas pesquisas recentes sugerem que a lacuna está se fechando mais rápido do que o esperado anteriormente. Em março de 2026, o Google Quantum AI publicou um artigo estimando que quebrar a criptografia de curva elíptica de 256 bits (o tipo que o Ethereum usa para assinaturas de conta) poderia exigir cerca de 1.200 qubits lógicos, cerca de 20 vezes menos do que as estimativas anteriores.

As transições criptográficas levam anos para serem planejadas e executadas com segurança, portanto, a preparação está acontecendo agora, muito antes de o hardware existir. Quatro áreas foram identificadas como exigindo atualizações pós-quânticas: assinaturas de consenso do validador (BLS), os esquemas de compromisso usados para disponibilidade de dados (KZG), assinaturas de conta (ECDSA) e os sistemas de prova de conhecimento zero (ZK-proof) usados por [rollups](/glossary/#rollups).

A Fundação Ethereum formou uma **equipe de Segurança Pós-Quântica** dedicada em janeiro de 2026, e seu trabalho é acompanhado publicamente em [pq.ethereum.org](https://pq.ethereum.org). O trabalho ativo inclui assinaturas de validador baseadas em hash (leanXMSS) combinadas com uma zkVM mínima (leanVM) que agrega as assinaturas maiores seguras contra computadores quânticos de forma eficiente e, a partir de dezembro de 2026, várias redes de teste pós-quânticas.

As [Frame Transactions (EIP-8141)](https://eips.ethereum.org/EIPS/eip-8141) estão [programadas para a atualização planejada Bogotá](/roadmap/hegota/#frame-transactions). Elas permitiriam que as contas escolhessem como verificar transações por meio da [abstração de conta](/roadmap/account-abstraction/) nativa, dando às carteiras um caminho para adotar assinaturas seguras contra computação quântica. Esse é um passo, não uma migração em toda a rede.

Os validadores estão planejados para ir primeiro. Com Heze e uma atualização complementar da camada de execução, eles podem registrar novas chaves. Em Izar, eles mudariam para assinaturas resistentes a computadores quânticos. Nenhuma das atualizações tem uma data confirmada. Mudanças opcionais para contas seguem em Bogotá, para a qual os desenvolvedores principais estão trabalhando para o final do primeiro trimestre ou início do segundo trimestre de 2027. Essa também não é uma data confirmada. [Veja o cronograma pós-quântico completo](/roadmap/security/quantum-resistance/#timeline).

A Ethlabs definiu uma [meta para o primeiro semestre de 2027](https://pq.ethereum.org/plan/) para a transição mais ampla. Não é um prazo para usuários de carteiras, e carteiras, aplicativos e redes de [camada 2](/layer-2/) adotarão os novos métodos em seu próprio ritmo.

<ExpandableCard title="Computadores quânticos podem roubar meu ETH hoje?" eventCategory="/roadmap/security" eventName="clicked can quantum computers steal my ETH today?">

Não. Nenhum computador quântico hoje pode quebrar a criptografia do Ethereum. Ninguém sabe quando uma máquina capaz existirá, então o Ethereum está se preparando com bastante antecedência. Por enquanto, a maioria dos detentores de ETH não precisa fazer nada por causa da computação quântica. Novas maneiras de proteger contas estão planejadas, mas o suporte variará de acordo com a carteira, então acompanhe os anúncios oficiais da sua carteira. Se você possui uma quantidade significativa de ETH ou guarda chaves para outras pessoas, [verifique as orientações pós-quânticas mais recentes sobre o que fazer agora](https://pq.ethereum.org/for-you/).

</ExpandableCard>

<ButtonLink variant="outline" href="/roadmap/security/quantum-resistance/">Mais sobre a resistência quântica</ButtonLink>

## Resiliência à IA {#ai-resilience}

Os modelos de IA agora encontram bugs em softwares de produção mais rápido do que as pessoas podem revisá-los, e estão começando a melhorar algoritmos com décadas de existência. Isso coloca pressão tanto no software do Ethereum quanto na matemática por trás de sua criptografia. Ao contrário de um ataque quântico, um algoritmo melhor não precisaria de novos tipos de hardware.

**Nenhuma técnica de IA conhecida publicamente pode quebrar as assinaturas do Ethereum hoje.** Mas a Fundação Ethereum agora trata a IA como a mais urgente das duas ameaças, e em dezembro de 2026 tornou a segurança pós-quântica e de IA a principal prioridade para toda a sua equipe. A resposta é o fortalecimento: uma mudança para uma criptografia conservadora baseada em hash, verificação formal de componentes principais e muitas equipes de clientes independentes, para que um bug em um não derrube a rede.

<ButtonLink variant="outline" href="/roadmap/security/ai-resilience/">Mais sobre resiliência à IA</ButtonLink>

## Protocolo mais simples e eficiente {#simpler-and-more-efficient-protocol}

A complexidade cria oportunidades para bugs e vulnerabilidades. Parte do roteiro se concentra em **simplificar o Ethereum e remover a dívida técnica** para que o protocolo seja mais fácil de manter, auditar e compreender. Um protocolo mais simples também oferece aos invasores menos superfície para explorar.

Entregue até agora:

- **[Pectra (maio de 2025)](/roadmap/pectra/)**: Introduziu a EIP-7702, que permite que contas de propriedade externa deleguem para o código de um contrato inteligente, um trampolim para a abstração de conta completa.
- **[Fusaka (dezembro de 2025)](/roadmap/fusaka/)**: Implantou o PeerDAS (EIP-7594), que distribui a carga de trabalho de disponibilidade de dados pela rede. Também aumentou os parâmetros de blob, expandindo a vazão de dados para rollups.
- **[Dencun (março de 2024)](/roadmap/dencun/)**: Introduziu transações de blob (EIP-4844) para dados de rollup mais baratos e restringiu o `SELFDESTRUCT` (EIP-6780) para remover uma fonte de complexidade de longa data.
- **[Shapella (abril de 2023)](/staking/withdrawals/)**: Permitiu que os validadores retirassem o ETH em staking (EIP-4895), removendo uma restrição inicial do staking de [Prova de Participação (PoS)](/glossary/#pos).
- **London (agosto de 2021)**: Reformulou a precificação do gás com a EIP-1559, introduzindo uma taxa básica e um mecanismo de queima para custos de transação mais previsíveis.

Em andamento:

- **[Glamsterdam](/roadmap/glamsterdam/) (ativa na Sepolia e Hoodi)**: A atualização inclui ePBS (EIP-7732), listas de acesso no nível do bloco (EIP-7928) e mudanças na precificação do gás. A ativação na Mainnet está programada para 26 de janeiro de 2027.
- **[Heze, Izar e Bogotá](/roadmap/hegota/#stages) (em planejamento)**: Heze e uma atualização complementar da camada de execução trazem o registro de chave pós-quântica (EIP-8483). Izar move os validadores para assinaturas pós-quânticas. Transações de quadro (EIP-8141) seguem em Bogotá. Este trabalho foi originalmente planejado como uma única atualização chamada Hegotá. FOCIL (EIP-7805) foi recusado para Hegotá em dezembro de 2026.
- **Contínuo**: Os esforços para simplificar a [EVM](/developers/docs/evm/), harmonizar as implementações de clientes e eliminar gradualmente os recursos obsoletos continuam nas equipes de clientes. O trabalho na [ausência de estado](/roadmap/statelessness/) (permitindo que os participantes verifiquem a cadeia sem armazenar todos os seus dados) está sendo redesenhado em torno de árvores de hash binárias seguras contra computadores quânticos, que substituiriam o design anterior da [árvore Verkle](/roadmap/verkle-trees/). A abordagem final ainda não foi confirmada.

## Progresso atual {#current-progress}

Em dezembro de 2026:

- **Construção de blocos e resistência à censura**: ePBS e listas de acesso no nível do bloco estão ativas nas redes de teste Sepolia e Hoodi como parte da Glamsterdam. FOCIL foi recusado para Hegotá em dezembro de 2026.
- **Finalidade**: A finalidade mais rápida agora vem após o trabalho pós-quântico. Os desenvolvedores principais descartaram o consenso desacoplado para o curto prazo em dezembro de 2026, e nenhuma atualização para acelerar a finalidade foi programada.
- **Resistência quântica**: O trabalho em assinaturas de validador pós-quânticas e provas de consenso continua. Veja [quando as mudanças pós-quânticas devem chegar](/roadmap/security/quantum-resistance/#timeline).
- **Simplificação**: Pectra e Fusaka foram lançadas; Glamsterdam e Heze trazem a próxima rodada de limpezas.

Nenhuma parte deste trabalho está concluída, e todos os cronogramas são estimativas que podem mudar.

## Leitura adicional {#further-reading}

- [Como a computação quântica e a IA podem mudar a segurança digital](/pqai/)
- [Forkcast: rastreador de atualizações da rede Ethereum](https://forkcast.org)
- [Strawmap: um rascunho do roteiro da camada 1 (L1) do Ethereum](https://strawmap.org) - _Arquitetura da EF_
- [Ethereum Pós-Quântico](https://pq.ethereum.org) - _Fundação Ethereum_
- [Rastreador do roteiro do Lean Ethereum](https://leanroadmap.org) - _ReamLabs_
- [Prova de Participação (PoS) e finalidade](/developers/docs/consensus-mechanisms/pos/#finality)
- [A EVM](/developers/docs/evm/)
