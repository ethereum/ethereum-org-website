---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá é a atualização do Ethereum planejada após a Glamsterdam. Saiba mais sobre as transações de quadro, que permitem que as contas adotem novos tipos de assinatura, e as outras mudanças programadas até o momento."
lang: pt-br
template: upgrade
---

Hegotá é a atualização da rede [Ethereum](/) que deve seguir a [Glamsterdam](/roadmap/glamsterdam/). Seu nome vem da combinação de "Bogotá" (atualização da camada de execução, nomeada em homenagem a um local anterior da Devcon) e "Heze" (atualização da camada de consenso, nomeada em homenagem a uma estrela).

A Hegotá está em fase inicial de planejamento. Quatro mudanças estão programadas para inclusão até o momento, lideradas pelas transações de quadro, mas o escopo completo e as datas de ativação ainda não foram decididos.

Em uma [atualização de 8 de dezembro](https://blog.ethereum.org/2026/12/08/pqai-2), a Fundação Ethereum disse que é a favor de focar no primeiro trimestre de 2027 para a Hegotá na Mainnet, para trazer proteções pós-quânticas para a camada de execução do Ethereum. Uma proposta separada para proteção pós-quântica na camada de consenso no mesmo trimestre ainda está sendo desenvolvida. Essas são metas, não datas de ativação confirmadas.

## Transações de quadro {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

As transações de quadro (EIP-8141) permitem que uma [conta](/glossary/#account) decida por si mesma o que conta como uma transação válida, em vez de o protocolo insistir em um esquema de assinatura fixo.

Hoje, toda transação é autorizada da mesma forma: uma assinatura, de uma chave. As [contas de contrato inteligente](/roadmap/account-abstraction/) contornam isso roteando as transações por meio de uma infraestrutura extra, o que custa gás e adiciona partes móveis que podem falhar.

Uma transação de quadro move a verificação para a própria conta. A conta executa sua própria lógica de verificação, de modo que os recursos que atualmente precisam dessa infraestrutura extra — recuperação social, limites de gastos, exigência de várias aprovações, permitir que outra pessoa pague o gás — tornam-se coisas que o protocolo suporta diretamente.

Como a conta escolhe suas próprias regras, ela também pode escolher um esquema de assinatura que um computador quântico não conseguiria quebrar. Isso torna este um passo em direção à [resistência quântica](/roadmap/security/#quantum-resistance), bem como a melhores carteiras.

## Outras mudanças programadas {#other-scheduled-changes}

- **Registro de chave pós-quântica (EIP-8483)**: Permite que [validadores](/glossary/#validator) e construtores de blocos registrem uma chave pública resistente a computadores quânticos antes de uma futura mudança para assinaturas pós-quânticas. O registro de uma chave não ativa nada por si só.
- **Nenhum novo validador 0x00 (EIP-8365)**: Impede que novos validadores sejam criados com as [credenciais de saque](/staking/withdrawals/) `0x00` originais. Após a atualização, um depósito que criaria um não cria um validador, e os desenvolvedores principais [concordaram que seu ETH seria queimado](https://forkcast.org/calls/acdc/193/). Os validadores `0x00` existentes continuam funcionando e ainda podem atualizar suas credenciais.
- **Limpeza da Beacon Chain (EIP-8015)**: Remove campos antigos de depósito e `eth1data` da Beacon Chain que não são mais necessários desde que os depósitos foram movidos para o protocolo na [Pectra](/roadmap/pectra/).

## O que mais há na Hegotá {#scope}

O escopo completo ainda não foi decidido. Os desenvolvedores principais [pretendem finalizá-lo em dezembro de 2026](https://forkcast.org/calls/acde/250/). Consulte os recursos abaixo para ver o status de cada proposta.

As propostas atualmente consideradas para inclusão incluem EIP-3298, EIP-4758, EIP-5920, EIP-7668, EIP-7709, EIP-7906, EIP-7979, EIP-8077, EIP-8116, EIP-8131, EIP-8148, EIP-8151, EIP-8163, EIP-8250, EIP-8253, EIP-8272, EIP-8279, EIP-8298 e EIP-8360. Ser considerada significa que as equipes de clientes estão avaliando uma proposta, não que ela será lançada na Hegotá.

## Destaque principal: FOCIL {#focil}

As listas de inclusão aplicadas por escolha de bifurcação (FOCIL, ou EIP-7805) foram propostas como o destaque da camada de consenso da Hegotá. Os desenvolvedores principais [recusaram a FOCIL para a Hegotá em 10 de dezembro de 2026](https://forkcast.org/calls/acdc/193/) depois que seus defensores retiraram seu apoio, portanto, ela não faz mais parte desta atualização.

A FOCIL trata da [resistência à censura](/roadmap/security/#censorship-resistance): garantir que uma transação válida entre em um bloco, mesmo que as pessoas que constroem os blocos prefiram deixá-la de fora. Ela distribuiria essa decisão entre muitos validadores. Cada membro de um comitê proporia uma lista de transações que deveriam ser incluídas, e as regras do protocolo obrigariam o construtor de blocos a honrar essas listas.

## Leitura adicional {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota) — status ao vivo de cada proposta
- [Meta EIP da Hegotá (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081)
- [Especificação técnica da EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)
- [Especificação técnica da EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)
- [Especificação técnica da EIP-7805](https://eips.ethereum.org/EIPS/eip-7805)
- [Roteiro do Ethereum](/roadmap/)
