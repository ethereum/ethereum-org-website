---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá é a atualização do Ethereum planejada após a Glamsterdam. Explore as mudanças planejadas para carteiras, validadores e a rede, e acompanhe o progresso da atualização."
lang: pt-br
template: upgrade
---

Hegotá é a atualização da rede [Ethereum](/) que deve seguir a [Glamsterdam](/roadmap/glamsterdam/). Seu nome combina "Bogotá" (atualização da camada de execução, nomeada em homenagem a um local anterior da Devcon) e "Heze" (atualização da camada de consenso, nomeada em homenagem a uma estrela).

A Hegotá foca em possibilitar que as contas mudem para uma autenticação resistente a computadores quânticos e em preparar os validadores para uma mudança posterior em suas assinaturas. As transações de quadro (frame transactions) são o principal recurso programado para a atualização. A primeira rede de desenvolvimento conjunta das camadas de execução e de consenso (hegota-devnet-0) [foi lançada em 14 de dezembro de 2026](https://forkcast.org/calls/acdt/107/). Os testes estão em andamento, e algumas partes da especificação e do escopo ainda estão sendo definidas.

A Hegotá não tem uma data confirmada de ativação na Mainnet. Em sua [atualização de 8 de dezembro de 2026](https://blog.ethereum.org/2026/12/08/pqai-2), a Fundação Ethereum defendeu um lançamento no primeiro trimestre de 2027 para trazer proteções pós-quânticas à camada de execução. O [roteiro](/roadmap/) exibe a estimativa de trabalho atual do [Forkcast](https://forkcast.org/upgrade/hegota/), que pode diferir dessa meta. A mudança para assinaturas de consenso pós-quânticas está sendo projetada separadamente.

## Transações de quadro {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

As transações de quadro (EIP-8141) introduzem um tipo de transação que separa as etapas de verificação de autorização, aprovação do pagamento de gás e execução das ações solicitadas.

A maioria das contas do Ethereum hoje depende de uma assinatura de uma única chave privada para enviar transações. A [abstração de conta](/roadmap/account-abstraction/) já permite que os usuários adotem regras de carteira mais flexíveis por meio de contratos inteligentes e outras ferramentas. As transações de quadro se baseiam nesse trabalho, permitindo que as contas definam como as transações são aprovadas e como as taxas são pagas dentro do protocolo.

Isso dá aos desenvolvedores de carteiras mais flexibilidade para suportar recursos como rotação de chaves, múltiplas aprovações, processamento em lote de ações e pagamento de taxas de transação em nome dos usuários. Também fornece um caminho para que as contas adotem esquemas de assinatura projetados para resistir a ataques quânticos.

As carteiras e transações existentes não se tornam automaticamente resistentes a computadores quânticos quando a Hegotá é ativada. As carteiras precisarão suportar o novo tipo de transação e os mecanismos de migração, e os aplicativos que dependem da assinatura original da conta podem precisar de alterações. Para a transição mais ampla da rede, consulte o [plano pós-quântico do Ethereum](https://pq.ethereum.org/plan/).

## Outras mudanças programadas {#other-scheduled-changes}

- **Registro de chave pós-quântica (EIP-8483)**: Permite que [validadores](/glossary/#validator) com credenciais de saque da camada de execução e construtores de blocos registrem material para autenticação pós-quântica antes de uma futura atualização de consenso. Registrar uma chave não altera a forma como os validadores ou construtores assinam atualmente.
- **Sem novos validadores 0x00 (EIP-8365)**: Impede que novos validadores sejam criados com as `0x00` [credenciais de saque](/staking/withdrawals/) originais. Sob a especificação atual, o ETH depositado para criar tal validador não seria recuperável. Os validadores `0x00` existentes podem continuar validando, receber recargas e atualizar suas credenciais.
- **Limpeza da Beacon Chain (EIP-8015)**: Remove campos antigos de depósito e `eth1data` da Beacon Chain que não são mais necessários desde que os depósitos foram movidos para o protocolo na [Pectra](/roadmap/pectra/).
- **Aposentadoria da chave original de uma conta ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Permite que uma conta que usa código de carteira delegado desative permanentemente o poder de sua chave original de enviar transações, enquanto ainda pode atualizar essa delegação.
- **Restrição da recuperação de assinaturas antigas ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Altera como a função de recuperação de assinatura do protocolo (`ecrecover`) trata as contas migradas, para que suas chaves antigas não possam continuar autorizando ações em aplicativos, a menos que o código da conta aceite a assinatura. Alguns aplicativos que dependem dessa função podem precisar de alterações.
- **Reserva de uma instrução da EVM ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Reserva um código de instrução para extensões usadas por redes EVM fora da Rede Principal do Ethereum. Isso não adiciona nenhum novo comportamento à Mainnet.

[Como as assinaturas de validadores protegem a rede](/roadmap/security/quantum-resistance/#protecting-the-network)

## O que mais há na Hegotá {#scope}

Na [chamada All Core Devs Execution em 17 de dezembro de 2026](https://forkcast.org/calls/acde/251/), os desenvolvedores principais agendaram a EIP-7851, EIP-8151 e EIP-8163 e recusaram a maioria dos outros candidatos, incluindo a proposta de limite de varredura do validador (EIP-8148) e duas alterações da EVM da revisão de segurança da Glamsterdam (EIP-8455 e EIP-8456). Verificadores de assinatura adicionais ainda estão sendo discutidos e não estão incluídos por padrão.

A primeira devnet da Hegotá testa as transações de quadro, o registro de chave pós-quântica, a limpeza da Beacon Chain, a mudança de validador `0x00`, a EIP-7851 e a EIP-8151.

Acompanhe a [Hegotá no Forkcast](https://forkcast.org/upgrade/hegota/) para obter o status de inclusão mais recente e os marcos de teste. Os recursos agendados são o plano atual; eles ainda podem mudar durante os testes antes da ativação.

## FOCIL {#focil}

As listas de inclusão aplicadas por escolha de bifurcação (FOCIL, EIP-7805) foram propostas anteriormente como o principal recurso da camada de consenso da Hegotá para melhorar a [resistência à censura](/roadmap/security/#censorship-resistance). Os desenvolvedores principais [recusaram a FOCIL para a Hegotá em 10 de dezembro de 2026](https://forkcast.org/calls/acdc/193/) depois que seus defensores retiraram o apoio para incluí-la nesta atualização.

## Leitura adicional {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota/) — status ao vivo das propostas e marcos de teste
- [Meta EIP da Hegotá (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) — o escopo técnico da atualização
- [Especificação técnica da EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) — transações de quadro
- [Especificação técnica da EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) — registro de material pós-quântico
- [Transição pós-quântica do Ethereum](https://pq.ethereum.org/transition/) — o trabalho planejado para futuras atualizações
- [Roteiro do Ethereum](/roadmap/)
