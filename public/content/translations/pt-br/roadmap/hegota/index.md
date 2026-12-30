---
title: "Hegotá: de uma atualização para várias"
metaTitle: "Hegotá: o plano revisado da Heze, Izar e Bogotá"
description: "A Hegotá era o plano original para uma única atualização do Ethereum combinando a Heze e a Bogotá. Veja por que os desenvolvedores principais separaram o trabalho e o que está planejado para a Heze, a Izar e a Bogotá trazerem."
lang: pt-br
template: upgrade
---

A Hegotá foi originalmente planejada como uma única atualização da rede [Ethereum](/) combinando a Heze e a Bogotá. Em 29 de dezembro de 2026, os desenvolvedores principais [concordaram em separar o registro de chaves de validadores das transações de quadro](https://forkcast.org/calls/acde/252/), para que os validadores possam fazer a transição primeiro. O plano revisado consiste na Heze e em uma atualização complementar da camada de execução, seguidas pela Izar e, posteriormente, pela Bogotá.

O nome "Hegotá" combinava "Heze" (a atualização da camada de consenso, nomeada em homenagem a uma estrela) e "Bogotá" (a atualização da camada de execução, nomeada em homenagem a um local anterior da Devcon). Agora, ele descreve o plano original, não uma ativação de rede futura. Todas essas atualizações viriam após a [Glamsterdam](/roadmap/glamsterdam/), que está programada para a Mainnet em 26 de janeiro de 2027.

## O plano revisado {#stages}

1. **Heze, com uma atualização complementar da camada de execução**: permite que validadores e construtores de blocos [registrem chaves pós-quânticas](#heze). A bifurcação complementar ainda não tem nome. Nenhuma data para a Mainnet foi definida: o [Forkcast](https://forkcast.org/upgrade/heze/) projeta o primeiro trimestre de 2027 como uma estimativa de trabalho, não uma decisão.
2. **Izar**: [muda os validadores para assinaturas pós-quânticas](/roadmap/security/quantum-resistance/#timeline) com um design provisório chamado PQ Orbit. É provável que altere apenas a camada de consenso. Nenhuma data para a Mainnet foi definida: o [Forkcast](https://forkcast.org/upgrade/izar/) também projeta o primeiro trimestre de 2027, após a Heze, como uma estimativa de trabalho.
3. **Bogotá**: traz as [transações de quadro](#frame-transactions) e as alterações de conta relacionadas para a camada de execução. Na chamada de 29 de dezembro, os desenvolvedores principais mantiveram uma meta de trabalho para o final do primeiro trimestre ou início do segundo trimestre de 2027. Essa não é uma data confirmada. Espera-se uma atualização correspondente da camada de consenso, mas seu nome e conteúdo não estão definidos.

## Mudanças planejadas para a Heze e sua atualização complementar {#heze}

O registro de chave pós-quântica (EIP-8483) precisa de mudanças em ambas as camadas e é a única EIP planejada para a atualização complementar da camada de execução. As outras mudanças são na camada de consenso.

- **Registro de chave pós-quântica ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483))**: Dá aos [validadores](/glossary/#validator) e construtores de blocos uma maneira de registrar chaves pós-quânticas antes que sejam necessárias. Esta é uma preparação, não a mudança em si: registrar uma chave não altera a forma como ninguém assina atualmente.
- **Sem novos validadores 0x00 ([EIP-8365](https://eips.ethereum.org/EIPS/eip-8365))**: Impede que depósitos criem novos validadores com as [credenciais de saque](/developers/docs/consensus-mechanisms/pos/withdrawal-credentials/) originais `0x00`. A regra se aplica quando um depósito é processado, portanto, também abrange depósitos que ainda estão aguardando quando a atualização for ativada. Sob a especificação atual, o ETH em um depósito rejeitado não é recuperável. Os validadores `0x00` existentes não são afetados: eles podem continuar validando, receber recargas e mudar para credenciais de saque da camada de execução.
- **Limpeza da Beacon Chain ([EIP-8015](https://eips.ethereum.org/EIPS/eip-8015))**: Remove campos antigos de depósito e `eth1data` da Beacon Chain que não são mais necessários desde que os depósitos foram movidos para o protocolo na [Pectra](/roadmap/pectra/).

### Quem registra uma chave {#registration}

Dois papéis estão envolvidos e podem pertencer a pessoas diferentes:

- **O operador** executa o validador e prepara a nova chave pós-quântica.
- **O controlador do endereço de saque** autoriza o registro. Ele deve ser enviado a partir do endereço nas credenciais de saque do validador.

Validadores com credenciais de saque `0x01` ou `0x02` podem se registrar. Validadores que ainda têm credenciais `0x00` devem mudar para credenciais de saque da camada de execução primeiro.

O que acontece com os validadores que não se registram é decidido pela Izar, não pela Heze. O [rascunho atual da Izar (EIP-8558)](https://eips.ethereum.org/EIPS/eip-8558) manteria um validador ativo apenas se ele tiver um registro finalizado ou uma consolidação válida em outro validador. Os demais seriam encerrados. Um validador encerrado com credenciais `0x00` não tem endereço de saque, então seus fundos ficariam bloqueados. O prazo final de registro e as regras para registro tardio ainda estão em aberto.

O registro ainda não está ativo. [Verifique o aviso para validadores](/staking/#validator-notice).

## Transações de quadro, planejadas para a Bogotá {#frame-transactions}

<EipTag upgrade="bogota" id={8141} />

As transações de quadro (EIP-8141) introduzem um tipo de transação que separa as etapas de verificação de autorização, aprovação do pagamento de gás e execução das ações solicitadas.

A maioria das contas do Ethereum hoje depende de uma assinatura de uma única chave privada para enviar transações. A [abstração de conta](/roadmap/account-abstraction/) já permite que os usuários adotem regras de carteira mais flexíveis por meio de contratos inteligentes e outras ferramentas. As transações de quadro se baseiam nesse trabalho, permitindo que as contas definam como as transações são aprovadas e como as taxas são pagas dentro do protocolo.

Isso dá aos desenvolvedores de carteiras mais flexibilidade para suportar recursos como rotação de chaves, múltiplas aprovações, processamento em lote de ações e pagamento de taxas de transação em nome dos usuários. Também fornece um caminho para que as contas adotem esquemas de assinatura projetados para resistir a ataques quânticos.

As carteiras e transações existentes não se tornam automaticamente resistentes a computadores quânticos quando a Bogotá é ativada. As contas precisam aderir, as carteiras precisarão suportar o novo tipo de transação e os mecanismos de migração, e os aplicativos que dependem da assinatura original da conta podem precisar de alterações. Para a transição mais ampla da rede, consulte o [plano pós-quântico do Ethereum](https://pq.ethereum.org/plan/).

## Outras mudanças planejadas para a Bogotá {#other-scheduled-changes}

Adotar um novo tipo de assinatura e aposentar a chave antiga são etapas separadas. A chave original de uma conta pode ser usada em transações e em contratos que verificam assinaturas, e cada caminho tem sua própria proposta.

- **Aposentadoria da chave original de uma conta ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Permite que uma conta que usa código de carteira delegado desative permanentemente o poder de sua chave original de enviar transações, enquanto ainda pode atualizar essa delegação.
- **Restrição da recuperação de assinaturas antigas ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Altera como a função de recuperação de assinatura do protocolo (`ecrecover`) trata as contas migradas, para que suas chaves antigas não possam continuar autorizando ações em aplicativos que dependem dela. Contratos com seu próprio código de verificação de assinatura não são cobertos e precisam de atenção separada.
- **Reserva de uma instrução da EVM ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Reserva um código de instrução para extensões usadas por redes EVM fora da Rede Principal do Ethereum. Isso não adiciona nenhum novo comportamento à Mainnet.

Uma proposta adicional, VOUCH ([EIP-8565](https://eips.ethereum.org/EIPS/eip-8565)), permitiria que uma conta migrada aprovasse assinaturas únicas para contratos que aceitam apenas `ecrecover`. Ela está sendo testada em uma rede de desenvolvimento, mas não está confirmada para uma atualização.

### O que acontece com a SELFDESTRUCT {#selfdestruct}

Esta mudança não remove a `SELFDESTRUCT`. Os desenvolvedores principais [abandonaram um plano para desativá-la](https://forkcast.org/calls/acde/252/) (EIP-4758) desta atualização. Em vez disso, o [rascunho da EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) adiciona uma regra mais restrita, que não está ativa: se a conta que envia uma transação de quadro chamar a `SELFDESTRUCT`, ela manteria seu nonce, código e armazenamento, enquanto seu saldo ainda iria para o beneficiário. Todas as outras contas se comportariam como fazem hoje.

## Decisões sobre o escopo e testes {#scope}

Fontes mais antigas ainda descrevem a Hegotá como uma única atualização, incluindo a [Meta EIP da Hegotá (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081), que antecede a decisão de 29 de dezembro. Onde elas diferem do [plano revisado](#stages), a chamada dos desenvolvedores principais é mais recente. O Forkcast agora rastreia a [Heze](https://forkcast.org/upgrade/heze/), a [Izar](https://forkcast.org/upgrade/izar/) e a [Bogotá](https://forkcast.org/upgrade/bogota/) como atualizações separadas.

Na [chamada All Core Devs Execution em 17 de dezembro de 2026](https://forkcast.org/calls/acde/251/), os desenvolvedores principais agendaram a EIP-7851, EIP-8151 e EIP-8163 e recusaram a maioria dos outros candidatos, incluindo a proposta de limite de varredura do validador (EIP-8148) e duas alterações da EVM da revisão de segurança da Glamsterdam (EIP-8455 e EIP-8456). Verificadores de assinatura adicionais ainda estão sendo discutidos e não estão incluídos por padrão. Os desenvolvedores principais propuseram congelar a especificação da Bogotá em torno de um workshop de 16 a 18 de janeiro de 2027.

A primeira rede de desenvolvimento conjunta das camadas de execução e de consenso (hegota-devnet-0) [foi lançada em 14 de dezembro de 2026](https://forkcast.org/calls/acdt/107/). Ela testa as transações de quadro, o registro de chave pós-quântica, a limpeza da Beacon Chain, a mudança de validador `0x00`, a EIP-7851 e a EIP-8151. Uma segunda, a [hegota-devnet-1](https://dora.hegota-devnet-1.ethpandaops.io/), foi lançada em 29 de dezembro de 2026. Ambas foram nomeadas antes da mudança do plano.

Os recursos agendados são o plano atual. Eles ainda podem mudar durante os testes antes da ativação.

## FOCIL {#focil}

As listas de inclusão aplicadas por escolha de bifurcação (FOCIL, EIP-7805) foram propostas anteriormente como o principal recurso da camada de consenso da Hegotá para melhorar a [resistência à censura](/roadmap/security/#censorship-resistance). Os desenvolvedores principais [recusaram a FOCIL para a Hegotá em 10 de dezembro de 2026](https://forkcast.org/calls/acdc/193/) depois que seus defensores retiraram o apoio para incluí-la nesta atualização.

## Leitura adicional {#further-reading}

- [Chamada All Core Devs Execution #252](https://forkcast.org/calls/acde/252/) — a decisão de 29 de dezembro de 2026 de separar as atualizações
- [Especificação técnica da EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) — registro de material pós-quântico
- [Especificação técnica da EIP-8558](https://eips.ethereum.org/EIPS/eip-8558) — PQ Orbit, o rascunho de design para a Izar
- [Especificação técnica da EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) — transações de quadro
- Forkcast: [Heze](https://forkcast.org/upgrade/heze/), [Izar](https://forkcast.org/upgrade/izar/) e [Bogotá](https://forkcast.org/upgrade/bogota/) — propostas e marcos de teste para cada atualização
- [Meta EIP da Hegotá (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) — o escopo da atualização combinada original
- [Transição pós-quântica do Ethereum](https://pq.ethereum.org/transition/) — o trabalho planejado para futuras atualizações
- [Roteiro do Ethereum](/roadmap/)
