---
title: "zkEVM para verificação de bloco da L1"
description: "Aprenda como as provas de conhecimento zero podem verificar a execução de blocos do Ethereum, permitindo maior vazão e menores requisitos para validadores."
lang: pt-br
template: roadmap
---

A zkEVM é uma tecnologia que usa [provas de conhecimento zero](/zero-knowledge-proofs/) para verificar a execução de blocos do Ethereum. Em vez de exigir que cada [validador](/glossary/#validator) reexecute todas as transações em um bloco, um único ator especializado (chamado de "provador") executa o bloco e gera uma prova criptográfica de que a execução foi correta. Qualquer nó pode então verificar essa prova — um processo que é ordens de magnitude mais barato do que reexecutar todas as transações.

<Alert variant="info">
<AlertEmoji text="💡" />
<AlertContent>
<AlertTitle>Não confundir com rollups de zkEVM</AlertTitle>
<AlertDescription>
Esta página discute o uso da zkEVM para verificar a execução de blocos da camada 1 (L1) do Ethereum. Para rollups de zkEVM que usam provas ZK para escalar o Ethereum como soluções de camada 2 (L2), consulte [rollups de conhecimento zero](/developers/docs/scaling/zk-rollups/).
</AlertDescription>
</AlertContent>
</Alert>

## O problema da reexecução {#reexecution-problem}

Hoje, o Ethereum usa um modelo de verificação "N-de-N": cada validador deve reexecutar independentemente cada transação em cada bloco para verificar se as mudanças de estado propostas estão corretas. Embora essa abordagem seja maximamente sem necessidade de confiança, ela cria um gargalo fundamental.

O problema é que a vazão do Ethereum é limitada pelo que o validador médio pode processar. Aumentar o [limite de gas](/glossary/#gas-limit) permitiria mais transações por bloco, mas também aumentaria os requisitos de hardware para os validadores. Isso ameaça a descentralização — se executar um validador exigir hardware caro, menos pessoas poderão participar da segurança da rede.

A zkEVM oferece uma saída para esse dilema. Ao mudar de "todos reexecutam" para "um prova, todos verificam", o Ethereum pode aumentar com segurança o limite de gas sem aumentar os requisitos de hardware do validador.

## Como funciona a verificação da L1 com zkEVM {#how-it-works}

A verificação da zkEVM transforma a validação de bloco em um modelo "1-de-N":

1. **Execução**: Um provador executa todas as transações em um bloco, rastreando cada mudança de estado
2. **Prova**: O provador gera uma prova criptográfica (um [SNARK ou STARK](/zero-knowledge-proofs/#types-of-zero-knowledge-proofs)) que atesta a correção da execução
3. **Verificação**: Os validadores eventualmente verificariam a prova em vez de reexecutar as transações — isso é drasticamente mais barato do que a reexecução completa

A garantia de segurança permanece a mesma: se a execução foi incorreta, nenhuma prova válida pode ser gerada. Em vez de cada nó fazer computação cara, apenas o provador faria — e a verificação é barata o suficiente para não restringir o limite de gas.

### zkEVMs do Tipo 1 {#type-1-zkevm}

As zkEVMs são classificadas em tipos com base em sua compatibilidade com o Ethereum:

- **Tipo 1**: Totalmente equivalente ao Ethereum. Sem modificações na EVM, de modo que qualquer bloco do Ethereum pode ser provado exatamente como é
- **Tipos 2-4**: Fazem várias concessões, modificando o comportamento da EVM para facilitar a prova

Para a verificação da camada 1 (L1), o Tipo 1 é essencial. A zkEVM deve ser capaz de provar qualquer bloco válido do Ethereum, incluindo casos extremos e blocos históricos. Qualquer desvio do comportamento exato do Ethereum criaria problemas de consenso.

A pesquisa de zkEVM da Fundação Ethereum concentra-se em implementações do Tipo 1 que são totalmente compatíveis com a execução existente do Ethereum.

## Benefícios para o Ethereum {#benefits}

### Maior vazão {#higher-throughput}

Quando a verificação é barata, o limite de gas pode aumentar com segurança. Isso expande a capacidade da rede e ajuda a estabilizar as taxas durante períodos de alta demanda. O limite de gas atual é parcialmente restrito pelo hardware do validador — a zkEVM remove essa restrição.

### Descentralização mais forte {#stronger-decentralization}

Com a verificação da zkEVM, os validadores só precisam verificar provas em vez de executar transações. Isso reduz drasticamente os requisitos de hardware para executar um validador, permitindo que mais pessoas participem da segurança da rede. Uma maior diversidade de validadores fortalece a resistência à censura e a resiliência do Ethereum.

Note que a própria prova requer recursos computacionais significativos, maiores do que os do hardware atual do validador. No entanto, ao contrário da validação, a prova não precisa ser descentralizada da mesma maneira: apenas uma prova correta é necessária por bloco, e qualquer um pode verificá-la rapidamente. A pesquisa em mercados de provadores, agregação de provas e aceleração de hardware visa garantir que a prova permaneça competitiva e acessível, em vez de concentrada entre alguns grandes operadores.

### Finalidade previsível {#predictable-finality}

A verificação de provas opera em tempo constante, independentemente da complexidade do bloco. Isso torna o tempo de atestação mais previsível e reduz as atestações perdidas que podem ocorrer quando os validadores têm dificuldade para processar blocos complexos a tempo.

## Desafios da prova em tempo real {#realtime-proving}

O principal desafio para a verificação da L1 com zkEVM é a velocidade. Os blocos do Ethereum são produzidos a cada 12 segundos, o que significa que as provas precisam ser geradas em um período semelhante para serem úteis para o consenso.

A prova tornou-se muito mais rápida: vários provadores de zkVM acompanhados no [Ethproofs](https://ethproofs.org/) demonstraram provar blocos da Mainnet em menos de 10 segundos. No entanto, o tempo de prova não é o mesmo que estar pronto para o consenso. Para que as provas sejam importantes para o consenso, elas também devem ser produzidas de forma confiável para cada bloco, compartilhadas pela rede e verificadas a tempo. A pesquisa agora concentra-se em fechar essa lacuna e em tornar a prova em tempo real acessível para ser executada, por meio de:

- **Paralelização**: Distribuição do trabalho de prova em várias máquinas
- **Hardware especializado**: Design de circuitos e hardware otimizados para provas ZK
- **Melhorias algorítmicas**: Sistemas de prova e designs de circuitos mais eficientes
- **Prova incremental**: Geração de provas à medida que as transações são executadas, em vez de depois

## Pesquisa e implementações atuais {#current-research}

A [equipe de zkEVM](https://zkevm.ethereum.foundation/) da Fundação Ethereum lidera este trabalho. As principais linhas de pesquisa incluem:

- **Prova em tempo real**: Geração de provas completas de blocos dentro de slots de 12 segundos
- **Integração de clientes**: Padronização de interfaces entre clientes de execução e provadores
- **Incentivos econômicos**: Design de mercados de provadores sustentáveis e estruturas de taxas

### Provas de execução opcionais {#optional-execution-proofs}

A equipe de zkEVM propôs a [EIP-8025](https://eips.ethereum.org/EIPS/eip-8025) (Provas de Execução Opcionais) como um primeiro passo para substituir a reexecução por provas. Os provadores que optam por participar geram provas da execução de cada bloco e as compartilham na rede. Os nós que optam por verificá-las podem checar uma prova sem o estado da camada de execução, mas nesta fase opcional eles [ainda reexecutam cada bloco](https://eips.ethereum.org/EIPS/eip-8025#consensus-layer). Uma prova verificada é apenas um sinal extra: ela não determina a escolha da bifurcação, e os validadores não devem atrasar a validação de bloco ou a atestação enquanto esperam por uma. A EIP-8025 não altera as regras de validade do consenso. Permitir que as provas substituam a reexecução seria um passo posterior que precisa de uma proposta separada.

A EIP-8025 foi proposta para a atualização Hegotá, mas foi recusada para inclusão, conforme registrado na EIP de planejamento da Hegotá ([EIP-8081](https://eips.ethereum.org/EIPS/eip-8081)). Ela permanece como um rascunho e não faz parte de nenhuma atualização programada.

### Status de implementação {#implementations}

O [rastreador de zkVM da Fundação Ethereum](https://zkevm.ethereum.foundation/track) lista as zkVMs que atendem aos seus critérios de prontidão, que incluem ser de código aberto e ser uma máquina RISC-V de 64 bits que passa em seus testes de conformidade ISA. Em dezembro de 2026, ele lista:

| Implementação | Arquitetura |
|----------------|--------------|
| [LambdaVM](https://github.com/yetanotherco/lambda_vm) | RV64IM_Zicclsm |
| [OpenVM](https://github.com/openvm-org/openvm) | RV64IM_Zicclsm |
| [ZisK](https://github.com/0xPolygonHermez/zisk) | RV64IMFDAC_Zicclsm |

Estas usam máquinas virtuais baseadas em RISC-V para executar o bytecode da EVM e, em seguida, gerar provas ZK de execução correta. Os resultados de testes atualizados estão no rastreador, e o desempenho de prova para estas e outras zkVMs é acompanhado no [Ethproofs](https://ethproofs.org/).

## Como a zkEVM se encaixa com outras atualizações {#related-upgrades}

A verificação da L1 com zkEVM se conecta com vários outros itens do roteiro do Ethereum:

- **Nova árvore de estado**: Uma árvore binária particionada ([EIP-8297](https://eips.ethereum.org/EIPS/eip-8297)), proposta no lugar do design anterior da [árvore Verkle](/roadmap/verkle-trees/), permitiria testemunhas menores para verificação sem estado e foi projetada para ser mais fácil de provar
- **[Ausência de estado](/roadmap/statelessness/)**: A zkEVM é um facilitador fundamental — com provas ZK de execução, os nós não precisam do estado completo para verificar blocos
- **[PBS](/roadmap/pbs/)**: O PBS consagrado ([ePBS](/roadmap/glamsterdam/#epbs)), incluído na atualização Glamsterdam, reestrutura o slot para que os provadores tenham mais tempo entre a disponibilização de um bloco e o prazo de atestação. Os construtores de blocos também poderiam integrar a geração de provas, ou um mercado de provadores separado poderia surgir
- **[Finalidade mais rápida](/roadmap/single-slot-finality/)**: A geração mais rápida de provas poderia suportar uma finalidade mais rápida com garantias criptográficas

<Alert variant="warning">
<AlertEmoji text="🧪" />
<AlertContent>
<AlertDescription>
A verificação da L1 com zkEVM está em pesquisa ativa e ainda não foi integrada aos clientes de produção do Ethereum. As provas de execução opcionais (EIP-8025) foram propostas como um primeiro passo, mas não estão programadas para uma atualização da rede.
</AlertDescription>
</AlertContent>
</Alert>

## Leitura adicional {#further-reading}

- [zkEVM Foundation](https://zkevm.ethereum.foundation) - Hub oficial de pesquisa de zkEVM da Fundação Ethereum
- [Ethproofs](https://ethproofs.org/) - Acompanhe a corrida para provar o Ethereum em tempo real
- [EIP-8025: Provas de Execução Opcionais](https://eips.ethereum.org/EIPS/eip-8025) - Especificação técnica
- [EIP-8025: trazendo provas de execução opcionais para a Hegotá](https://zkevm.ethereum.foundation/blog/eip-8025-optional-execution-proofs-hegota) - Equipe de zkEVM da EF
- [zkevm.fyi](https://zkevm.fyi) - Livro técnico sobre zkEVM para a L1
- [Especificações da zkEVM da PSE](https://github.com/privacy-scaling-explorations/zkevm-specs) - Especificações técnicas
- [The Verge](https://vitalik.eth.limo/general/2024/10/23/futures4.html) - Visão geral de Vitalik sobre as melhorias de verificação
- [Blog da zkEVM da EF](https://zkevm.ethereum.foundation/blog) - Análise de desempenho da equipe da EF
