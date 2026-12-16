---
title: Glamsterdam
description: "Glamsterdam é a próxima atualização do Ethereum após Fusaka. Saiba como ela planeja escalar a camada 1 com processamento paralelo, ePBS e precificação de estado mais justa."
lang: pt-br
template: upgrade
---

<Alert variant="update">
<AlertContent>
<AlertDescription>
A atualização Glamsterdam é apenas um único passo nos objetivos de desenvolvimento de longo prazo do Ethereum. Saiba mais sobre [o roteiro do protocolo](/roadmap/) e [atualizações anteriores](/ethereum-forks/).
</AlertDescription>
</AlertContent>
</Alert>

A próxima atualização Glamsterdam do [Ethereum](/) foi projetada para abrir caminho para a próxima geração de escalabilidade. Glamsterdam recebe esse nome a partir da combinação de "Amsterdam" (atualização da camada de execução, nomeada em homenagem a um local anterior da Devconnect) e "Gloas" (atualização da camada de consenso, nomeada em homenagem a uma estrela).

Glamsterdam está ativa na rede de teste Sepolia desde 6 de outubro de 2026. O [anúncio da Fundação Ethereum](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule#glamsterdam-activation) confirma a ativação do Hoodi para **15 de dezembro de 2026 às 19:12:24 UTC** (época 143.616). O limite de gas do bloco do Hoodi está programado para subir para 200 milhões na mesma época, igualando-se à Sepolia. Os desenvolvedores principais **definiram provisoriamente a ativação na Mainnet para 26 de janeiro de 2027**, se a atualização Hoodi ocorrer sem problemas. Acompanhe a [linha do tempo do Glamsterdam no Forkcast](https://forkcast.org/upgrade/glamsterdam) para ver o progresso.

Seguindo o progresso feito na atualização [Fusaka](/roadmap/fusaka/), Glamsterdam foca em escalar a camada 1 (L1) reorganizando como a rede processa transações e gerencia seu banco de dados crescente, atualizando fundamentalmente como o Ethereum cria e verifica blocos.

Enquanto Fusaka focou em refinamentos fundamentais, Glamsterdam avança os objetivos de "Escalar a L1" e "Escalar Blobs" ao consagrar a separação de funções entre diferentes participantes da rede e introduzir maneiras mais eficientes de lidar com dados para preparar o [estado](/glossary/#state) para paralelização de alta vazão.

Essas melhorias garantem que o Ethereum permaneça rápido, acessível e descentralizado à medida que lida com mais atividades, mantendo os requisitos de hardware gerenciáveis para pessoas que executam [nós](/glossary/#node) em casa.

<VideoWatch slug="ethereum-evolution-glamsterdam" />

## Melhorias no Glamsterdam {#improvements-in-glamsterdam}

<Alert variant="info">
<AlertContent>
<AlertDescription>
Esta página cobre as alterações selecionadas do Glamsterdam, incluindo o [aumento programado para o tamanho máximo do contrato (EIP-7954)](https://eips.ethereum.org/EIPS/eip-7954). Para o conjunto completo de alterações programadas e propostas de suporte, consulte a [meta EIP do Glamsterdam](https://eips.ethereum.org/EIPS/eip-7773) e o [rastreador de EIPs do Forkcast](https://forkcast.org/upgrade/glamsterdam).
</AlertDescription>
</AlertContent>
</Alert>

A atualização Glamsterdam concentra-se em três objetivos principais:

- Acelerar o processamento (paralelização): Reorganizar como a rede registra dependências de dados, para que possa processar com segurança muitas transações ao mesmo tempo, em vez de em uma sequência lenta, uma a uma.
- Expandir a capacidade: Dividir o trabalho pesado de criar e verificar blocos, dando à rede mais tempo para propagar quantidades maiores de dados sem desacelerar.
- Prevenir o inchaço do banco de dados (sustentabilidade): Ajustar as taxas da rede para refletir com precisão o custo de hardware a longo prazo de armazenar novos dados, desbloqueando futuros aumentos no limite de gas enquanto previne a degradação do desempenho do hardware.

Em resumo, Glamsterdam introduzirá mudanças estruturais para garantir que, à medida que a rede aumenta a capacidade, ela permaneça sustentável e o desempenho continue alto.

## Escalar a L1 e processamento paralelo {#scale-l1}

O dimensionamento significativo da L1 exige o afastamento de premissas de confiança fora do protocolo e restrições de execução em série. Glamsterdam aborda isso consagrando a separação de certas funções de construção de blocos e introduzindo novas estruturas de dados que permitem que a rede se prepare para o processamento paralelo.

### Destaque: Separação Propositor-Construtor Consagrada (ePBS) {#epbs}

<EipTag upgrade="glamsterdam" id={7732} />

- Remove premissas de confiança fora do protocolo e a dependência de retransmissores (relays) de terceiros
- Suporta o dimensionamento da L1 permitindo cargas de execução muito maiores por meio de janelas de propagação estendidas
- Introduz pagamentos de construtores sem necessidade de confiança diretamente no protocolo 
- Exige atualizações arquitetônicas para pools de staking para permitir o monitoramento sem necessidade de confiança, embora a experiência geral do usuário de staking seja melhorada por um processo refinado de seleção de construtores

Atualmente, o processo de propor e construir blocos inclui uma transferência entre propositores de blocos e construtores de blocos. O relacionamento entre proponentes e construtores não faz parte do protocolo principal do Ethereum, portanto, depende de middleware de terceiros confiáveis, software (retransmissores) e confiança fora do protocolo entre as entidades.

O relacionamento fora do protocolo entre proponentes e construtores também cria um "caminho crítico" (hot path) durante a validação de bloco que força os [validadores](/glossary/#validator) a se apressarem na transmissão e execução de transações em uma janela apertada de 2 segundos, limitando a quantidade de dados que a rede pode lidar.

A **Separação Propositor-Construtor Consagrada (ePBS, ou EIP-7732)** separa formalmente o trabalho do proponente (que seleciona o bloco de consenso) do construtor (que monta a carga de execução), consagrando essa transferência diretamente no protocolo. 

Construir a troca sem necessidade de confiança de uma carga de bloco por pagamento diretamente no protocolo remove a necessidade de middleware de terceiros (como o MEV-Boost). No entanto, construtores e proponentes ainda podem optar por usar retransmissores ou middleware fora do protocolo para recursos complexos que ainda não fazem parte do protocolo principal. 

Para resolver o gargalo do "caminho crítico", o ePBS também introduz o Comitê de Pontualidade de Carga (PTC) e uma lógica de prazo duplo, permitindo que os validadores atestem o bloco de consenso e a pontualidade da carga de execução separadamente para maximizar a vazão.

<VideoWatch slug="proposer-builder-separation" />

Separar as funções de proponente e construtor no nível do protocolo expande a janela de propagação (ou o tempo disponível para espalhar dados pela rede) de 2 segundos para cerca de 9 segundos.

Ao substituir middleware e retransmissores fora do protocolo por mecânicas dentro do protocolo, o ePBS reduz as dependências de confiança e permite que o Ethereum processe com segurança quantidades muito maiores de dados (como mais blobs para [camadas 2 (L2)](/glossary/#layer-2)) sem sobrecarregar a rede.

**Recursos**: [Especificação técnica da EIP-7732](https://eips.ethereum.org/EIPS/eip-7732)

### Destaque: Listas de Acesso em Nível de Bloco (BALs) {#bals}

<EipTag upgrade="glamsterdam" id={7928} />

- Elimina gargalos de processamento sequencial fornecendo um mapa antecipado de todas as dependências de transação, preparando o terreno para que os validadores processem muitas transações em paralelo em vez de uma a uma
- Permite que os nós atualizem seus registros lendo os resultados finais sem precisar reproduzir cada transação (sincronização sem execução), tornando muito mais rápido sincronizar um nó com a rede
- Elimina adivinhações, permitindo que os validadores pré-carreguem todos os dados necessários de uma vez em vez de descobri-los passo a passo, o que torna a validação muito mais rápida

O Ethereum de hoje é como uma estrada de pista única; como a rede não sabe quais dados uma transação precisará ou alterará (como quais contas uma transação tocará) até que uma transação seja executada, os validadores devem processar as transações uma a uma em uma linha estrita e sequencial. Se eles tentassem processar as transações todas de uma vez, sem conhecer essas dependências, duas transações poderiam acidentalmente tentar alterar exatamente os mesmos dados ao mesmo tempo, causando erros.

As **Listas de Acesso em Nível de Bloco (BALs, ou EIP-7928)** funcionam como um mapa para a rede, detalhando quais partes do banco de dados serão acessadas antes do trabalho começar. A camada de execução armazena a Lista de Acesso de Bloco completa, incluindo cada alteração de conta que as transações tocarão, juntamente com os resultados finais dessas alterações (todos os acessos de estado e valores pós-execução). Para manter os blocos leves, o cabeçalho do bloco contém um novo campo com uma impressão digital única (o registro de hash) desta lista.

Como elas dão visibilidade instantânea sobre quais transações não se sobrepõem, as BALs permitem que os nós realizem leituras de disco paralelas, buscando informações para muitas transações simultaneamente. A rede pode agrupar com segurança transações não relacionadas e processá-las em paralelo.

Como a BAL inclui os resultados finais das transações (os valores pós-execução), quando os nós da rede precisam sincronizar com o estado atual da rede, eles podem copiar esses resultados finais para atualizar seus registros. Os validadores não precisam mais reproduzir todas as transações complicadas do zero para saber o que aconteceu, tornando mais rápido e fácil para novos nós se juntarem à rede.

As leituras de disco paralelas habilitadas pelas BALs serão um passo significativo em direção a um futuro onde o Ethereum poderá processar muitas transações de uma vez, aumentando significativamente a velocidade da rede.

#### eth/71 Troca de Lista de Acesso de Bloco {#bale}

<EipTag upgrade="glamsterdam" id={8159} />

A Troca de Lista de Acesso de Bloco (eth/71 ou EIP-8159) é a companheira de rede direta das listas de acesso em nível de bloco. Enquanto as BALs desbloqueiam a execução paralela, a eth/71 atualiza o protocolo ponto a ponto para permitir que os nós realmente compartilhem essas listas pela rede. Agora exigida para todos os clientes da camada de execução, a troca de lista de acesso de bloco permitirá uma sincronização mais rápida e permitirá que os nós realizem atualizações de estado sem execução.

**Recursos**:

- [Especificação técnica da EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)
- [Especificação técnica da EIP-8159](https://eips.ethereum.org/EIPS/eip-8159)

## Sustentabilidade da rede {#network-sustainability}

À medida que a rede Ethereum cresce mais rápido, é importante garantir que o custo de usá-la corresponda ao desgaste do hardware que executa o Ethereum. A rede precisa aumentar seus limites gerais de capacidade para escalar com segurança e processar mais transações.

### Aumento do custo de gas para criação de estado {#state-creation-gas-cost-increase}

<EipTag upgrade="glamsterdam" id={8037} />

- Garante que as taxas para criar novas contas ou contratos inteligentes reflitam com precisão o fardo de longo prazo que eles colocam no banco de dados do Ethereum
- Define um **custo fixo por byte de estado (CPSB)** usando um modelo que visa 120 GiB de crescimento de estado por ano em um limite de gas de bloco de 150 milhões e uso esperado
- Mede a criação de estado separadamente da execução dentro de um único limite de gas de transação

Adicionar novas contas, tokens e [contratos inteligentes](/glossary/#smart-contract) cria dados permanentes (conhecidos como "estado") que todo computador executando a rede deve armazenar indefinidamente. As taxas atuais para adicionar ou ler esses dados são inconsistentes e não refletem necessariamente o fardo real de armazenamento a longo prazo que eles colocam no hardware da rede.

Algumas ações que criam estado no Ethereum, como criar novas contas ou implantar grandes contratos inteligentes, têm tido um custo relativamente baixo em comparação com o espaço de armazenamento permanente que ocupam nos nós da rede; por exemplo, a implantação de contrato é significativamente mais barata por byte do que a criação de slots de armazenamento.

À medida que o Ethereum aumenta o limite de gas do bloco, a criação de estado subprecificada pode fazer com que o banco de dados cresça mais rápido do que os operadores de nós conseguem acompanhar.

O **Aumento do custo de gás para criação de estado (EIP-8037)** faz com que o custo de criação de dados permanentes reflita mais de perto a quantidade de dados que uma operação adiciona. A meta de crescimento modelada não é um limite de armazenamento ou uma previsão para cada limite de gas. O limite de 200 milhões anunciado para a Hoodi é uma configuração de rede de teste, não um mínimo da Mainnet. Após revisar como a reprecificação afeta os contratos existentes, os desenvolvedores principais decidiram prosseguir sem alterar as regras do protocolo.

Uma transação ainda tem um limite de gas. A EIP-8037 contabiliza a execução e o novo estado separadamente: a criação de estado é extraída primeiro de uma parte reservada do gás da transação, enquanto a execução tem seu próprio limite. O aumento no tamanho máximo do contrato vem da [EIP-7954](https://eips.ethereum.org/EIPS/eip-7954), não da reserva de gás.

Precificar o armazenamento de dados de forma mais precisa e previsível ajudará o Ethereum a aumentar com segurança sua velocidade e capacidade sem inchar o banco de dados. Essa sustentabilidade permitirá que os operadores de nós continuem usando hardware (relativamente) acessível por muitos anos, mantendo o staking doméstico acessível para manter a descentralização da rede.

**Recursos**: [Especificação técnica da EIP-8037](https://eips.ethereum.org/EIPS/eip-8037)

### Atualização do custo de gás para acesso de estado {#state-access-gas-cost-update}

<EipTag upgrade="glamsterdam" id={8038} />

- Aumenta os custos de gás para quando os aplicativos leem ou atualizam informações armazenadas permanentemente no Ethereum (códigos de operação de acesso de estado) para corresponder com precisão ao trabalho de computação que esses comandos exigem
- Fortalece a resiliência da rede prevenindo ataques de negação de serviço que exploram operações de leitura de dados artificialmente baratas

À medida que o estado do Ethereum cresceu, o ato de pesquisar e ler dados antigos ("acesso de estado") tornou-se mais pesado e lento para os nós processarem. As taxas para essas ações permaneceram as mesmas, embora agora seja um pouco mais caro procurar informações (em termos de poder de computação).

Como resultado, alguns comandos específicos estão atualmente subprecificados em relação ao trabalho que forçam um nó a fazer. `EXTCODESIZE` e `EXTCODECOPY` estão subprecificados, por exemplo, porque exigem duas leituras de banco de dados separadas — uma para o objeto da conta e uma segunda para o tamanho real do código ou bytecode.

A **Atualização do custo de gás para acesso de estado (ou EIP-8038)** aumenta as constantes de gás para códigos de operação de acesso de estado, como pesquisar dados de contas e contratos, para se alinhar com o desempenho do hardware moderno e o tamanho do estado.

Alinhar o custo do acesso de estado também ajuda a tornar o Ethereum mais resiliente. Como essas ações pesadas de leitura de dados são artificialmente baratas, um invasor mal-intencionado poderia enviar spam para a rede com milhares de solicitações de dados complexas em um único bloco antes de atingir o limite de taxas da rede, potencialmente fazendo com que a rede trave ou falhe (um ataque de negação de serviço). Mesmo sem intenção maliciosa, os desenvolvedores não são economicamente encorajados a construir aplicativos eficientes se a leitura de dados da rede for muito barata.

Ao precificar as ações de acesso de estado com mais precisão, o Ethereum pode ser mais resiliente contra lentidões acidentais ou intencionais, enquanto alinhar os custos da rede com a carga de hardware prova ser uma base mais sustentável para futuros aumentos no limite de gas.

**Recursos**: [Especificação técnica da EIP-8038](https://eips.ethereum.org/EIPS/eip-8038)

## Resiliência da rede {#network-resilience}

Refinamentos nas funções dos validadores e nos processos de saída garantem a estabilidade da rede durante eventos de penalização em massa e aceleram a rapidez com que os stakers podem mover seu stake. Essas melhorias tornam a rede mais estável e garantem que todos os participantes, grandes e pequenos, sejam tratados de forma justa.

### Excluir validadores penalizados de propor {#exclude-slashed-validators}

<EipTag upgrade="glamsterdam" id={8045} />

- Impede que validadores penalizados (slashed) sejam selecionados para propor blocos futuros, eliminando slots perdidos garantidos
- Mantém o Ethereum funcionando de forma suave e confiável, prevenindo travamentos severos no caso de um evento de penalização em massa

Atualmente, mesmo que um validador seja penalizado (punido por quebrar as regras ou não operar como esperado), o sistema ainda pode escolhê-lo para liderar um bloco no futuro próximo quando gera previsões de proponentes futuros.

Como os blocos de proponentes penalizados são automaticamente rejeitados como inválidos, isso faz com que a rede perca slots e atrasa a recuperação da rede durante eventos de penalização em massa.

**Excluir validadores penalizados de propor (ou EIP-8045)** simplesmente filtra os validadores penalizados para que não sejam selecionados para funções futuras. Isso melhora a resiliência da cadeia garantindo que apenas validadores saudáveis sejam selecionados para propor blocos, mantendo a qualidade do serviço durante interrupções na rede.

**Recursos**: [Especificação técnica da EIP-8045](https://eips.ethereum.org/EIPS/eip-8045)

### Aumentar a rotatividade de saída e consolidação {#increase-exit-and-consolidation-churn}

<EipTag upgrade="glamsterdam" id={8061} />

- Reduz significativamente os tempos de saque de staking permitindo que a capacidade de saída escale com a quantidade total de ETH em stake, em vez de ser limitada a uma taxa fixa
- Dá às consolidações de validadores sua própria capacidade de fila dedicada, acelerando a transição para validadores maiores e mais eficientes
- Mantém a segurança da rede por meio de parâmetros de segurança cuidadosamente analisados

O limite de rotatividade do Ethereum é um limite de segurança na taxa em que os validadores podem entrar, sair ou fundir (consolidar) seu ETH em stake, para garantir que a segurança da rede nunca seja desestabilizada. Hoje, saídas e ativações compartilham um único limite máximo, então, durante períodos de alta demanda, os stakers podem enfrentar longas esperas para sacar seu ETH. As consolidações, onde os validadores se fundem em validadores maiores com até 2.048 ETH (habilitadas pela [atualização Pectra](/roadmap/pectra)), também competem por essa capacidade limitada, o que significa que consolidar o conjunto completo de validadores levaria anos na taxa atual.

**Aumentar a rotatividade de saída e consolidação (ou EIP-8061)** reorganiza esses limites em faixas separadas:

- As ativações de validadores mantêm seu limite máximo existente, inalterado
- As saídas não são mais limitadas e, em vez disso, escalam com a quantidade total de ETH em stake
- As consolidações ganham sua própria capacidade dedicada, com cerca de metade do tamanho do limite combinado de ativação-saída

Nos níveis atuais de staking, isso aumenta a capacidade de saída em cerca de 4x e a capacidade de consolidação em cerca de 2x, o que significa que os stakers podem sacar seu ETH muito mais rápido durante períodos de alta demanda e a rede transita mais rapidamente para um conjunto de validadores menor e mais eficiente.

Como o stake pode entrar e sair da rede mais rápido, a mudança reduz pela metade o tempo que um nó pode permanecer offline antes de precisar de um ponto de verificação confiável recente para se juntar novamente à rede com segurança (o período de subjetividade fraca, de cerca de 15,7 dias para cerca de 7 dias). Essa compensação foi cuidadosamente analisada para garantir que a segurança da rede seja mantida.

**Recursos**: [Especificação técnica da EIP-8061](https://eips.ethereum.org/EIPS/eip-8061)

## Melhorar a experiência do usuário e do desenvolvedor {#improve-user-developer-experience}

A atualização Glamsterdam do Ethereum visa melhorar a experiência do usuário, aprimorar a descoberta de dados e lidar com o aumento do tamanho das mensagens para evitar falhas de sincronização. Isso torna mais fácil rastrear o que está acontecendo onchain enquanto previne contratempos técnicos à medida que a rede escala.

### Gás de transação intrínseco baseado em recursos {#reduce-intrinsic-transaction-gas-costs}

<EipTag upgrade="glamsterdam" id={2780} />

- Divide o custo base fixo de cada transação em cobranças separadas para o trabalho que a transação realmente causa
- Mantém uma transferência padrão de ETH entre contas existentes em 21.000 de gás
- Faz com que uma transferência que cria uma nova conta pague por essa conta, aumentando seu custo para cerca de 204.600 de gás

Hoje, toda transação no Ethereum paga o mesmo custo base fixo de 21.000 de gás, seja um simples pagamento ou a criação de uma nova conta que todo nó deve armazenar para sempre. O **Gás de transação intrínseco baseado em recursos (ou EIP-2780)** divide esse custo fixo em suas partes: verificar a assinatura do remetente e atualizar sua conta, interagir com o destinatário e gravar o novo saldo do destinatário. Para uma transferência de ETH para uma conta existente, isso ainda soma 21.000 de gás, então os pagamentos do dia a dia custam o mesmo que antes.

A diferença está nas transferências que criam uma nova conta. Enviar ETH para um endereço que nunca teve nada adiciona um novo registro permanente ao estado do Ethereum. Sob a EIP-2780, essa transferência também paga a [cobrança de criação de estado](#state-creation-gas-cost-increase) definida pela EIP-8037, atualmente 183.600 de gás, totalizando cerca de 204.600 de gás, aproximadamente dez vezes uma transferência padrão. A cobrança segue o custo por byte de estado da EIP-8037, então pode mudar se esse preço for atualizado.

**O que isso significa para carteiras e aplicativos**: a cobrança de nova conta é aplicada após uma transação ser aceita, não na verificação que decide se ela é válida. Uma transferência para um novo endereço enviada com muito pouco gás ainda é incluída em um bloco, mas nenhum ETH é movido e o remetente perde a taxa. Carteiras, exchanges e aplicativos que usam um limite de gas fixo, como 21.000, ou assumem que uma transferência minerada sempre foi bem-sucedida, precisam estimar o gás para cada transferência.

**Recursos**: [Especificação técnica da EIP-2780](https://eips.ethereum.org/EIPS/eip-2780)

### Pré-implantação de Fábrica Determinística {#deterministic-factory-predeploy}

<EipTag upgrade="glamsterdam" id={7997} />

- Dá aos desenvolvedores uma maneira nativa de implantar aplicativos e carteiras de contratos inteligentes exatamente no mesmo endereço em várias cadeias
- Permite que os usuários tenham o mesmo endereço de carteira inteligente em várias redes de camada 2 (L2), reduzindo a carga cognitiva, reduzindo a confusão e reduzindo o risco de perda acidental de fundos
- Substitui as soluções alternativas que os desenvolvedores usam atualmente para alcançar essa paridade, tornando mais fácil e seguro construir carteiras e aplicativos multi-chain

Se um usuário tem uma carteira de contrato inteligente hoje com contas em várias cadeias compatíveis com a Máquina Virtual Ethereum (EVM), ele frequentemente acaba com um endereço completamente diferente em redes diferentes. Isso não é apenas confuso, mas pode levar à perda acidental de fundos.

A **Pré-implantação de Fábrica Determinística (ou EIP-7997)** dá aos desenvolvedores uma maneira nativa e integrada de implantar seus aplicativos descentralizados e carteiras de contratos inteligentes exatamente no mesmo endereço em várias cadeias EVM, incluindo a Rede Principal do Ethereum, redes de camada 2 (L2) e muito mais. Se adotada, permitiria que o usuário tivesse exatamente o mesmo endereço em cada cadeia participante, reduzindo significativamente a carga cognitiva e o potencial de erro do usuário.

A Pré-implantação de Fábrica Determinística funciona colocando permanentemente um programa de fábrica mínimo e especializado em um local idêntico (especificamente, o endereço 0x12) em cada cadeia compatível com EVM participante. Seu objetivo é fornecer um contrato de fábrica universal e padrão que possa ser adotado por qualquer rede compatível com EVM; desde que uma cadeia EVM participe e adote esse padrão, os desenvolvedores poderão usá-lo para implantar seus contratos inteligentes exatamente no mesmo endereço nessa rede.

Essa padronização simplifica a construção e o gerenciamento de aplicativos cross-chain para desenvolvedores e o ecossistema mais amplo. Os desenvolvedores não precisam mais construir código personalizado e específico da cadeia para vincular seus softwares em redes diferentes, em vez disso, usam essa fábrica universal para gerar exatamente o mesmo endereço para seu aplicativo em todos os lugares. Além disso, exploradores de blocos, serviços de rastreamento e carteiras podem identificar e vincular mais facilmente esses aplicativos e contas em várias cadeias, criando um ambiente multi-chain mais unificado e contínuo para todos os participantes baseados no Ethereum.

**Recursos**: [Especificação técnica da EIP-7997](https://eips.ethereum.org/EIPS/eip-7997)

### Transferências e queimas de ETH emitem um log {#eth-transfers-and-burns-emit-a-log}

<EipTag upgrade="glamsterdam" id={7708} />

- Gera automaticamente um registro permanente (log) toda vez que ETH é transferido ou queimado
- Corrige um ponto cego histórico que permite que aplicativos, exchanges e pontes detectem de forma confiável os depósitos dos usuários sem ferramentas de rastreamento ad-hoc

Ao contrário dos tokens (ERC-20s), as transferências regulares de ETH entre contratos inteligentes não emitem um recibo claro (log padrão), tornando-as difíceis de rastrear para exchanges e aplicativos.

Transferências e queimas de ETH emitem um log (ou EIP-7708) torna obrigatório que a rede emita um evento de log padrão toda vez que uma quantidade diferente de zero de ETH for movida ou queimada.

Isso tornará muito mais fácil e confiável para carteiras, exchanges e operadores de pontes rastrearem com precisão depósitos e movimentos sem ferramentas personalizadas.

**Recursos**: [Especificação técnica da EIP-7708](https://eips.ethereum.org/EIPS/eip-7708)

### eth/70 listas parciais de recibos de bloco {#eth-70-partial-block-receipt-lists}

<EipTag upgrade="glamsterdam" id={7975} />

À medida que aumentamos a quantidade de trabalho que o Ethereum pode fazer, as listas de recibos para essas ações (os registros de dados dessas transações) estão ficando tão grandes que poderiam potencialmente fazer com que os nós da rede falhassem ao tentar sincronizar dados uns com os outros.

Agora um requisito para todos os clientes da camada de execução, as listas parciais de recibos de bloco eth/70 (ou EIP-7975) introduzem uma nova maneira de os nós conversarem entre si (eth/70) que permite que essas grandes listas sejam divididas em pedaços menores e mais gerenciáveis. A eth/70 introduz um sistema de paginação para o protocolo de comunicação da rede que permite que os nós dividam as listas de recibos de bloco e solicitem os dados com segurança em pedaços menores e mais gerenciáveis.

Essa mudança evitaria falhas de sincronização da rede durante períodos de atividade intensa. Em última análise, ela abre caminho para que o Ethereum aumente sua capacidade de bloco e processe mais transações por bloco no futuro, sem sobrecarregar o hardware físico que sincroniza a cadeia.

**Recursos**: [Especificação técnica da EIP-7975](https://eips.ethereum.org/EIPS/eip-7975)

## Leitura adicional {#further-reading}

- [Roteiro do Ethereum](/roadmap/)
- [Forkcast: Glamsterdam](https://forkcast.org/upgrade/glamsterdam)
- [Meta EIP do Glamsterdam](https://eips.ethereum.org/EIPS/eip-7773)
- [Anúncio no blog sobre a Atualização de Prioridades do Protocolo para 2026](https://blog.ethereum.org/2026/02/18/protocol-priorities-update-2026)
- [Podcast The Daily Gwei Refuel - Ethereum pós-quântico, Glamsterdam está chegando](https://www.youtube.com/watch?v=qx9sd50uQjQ)

## Perguntas frequentes {#faq}

### Como o ETH pode ser convertido após a bifurcação rígida Glamsterdam? {#how-can-eth-be-converted-after-the-hardfork}

- **Nenhuma ação é necessária para o seu ETH**: Não há necessidade de converter ou atualizar seu ETH após a atualização Glamsterdam. Os saldos da sua conta permanecerão os mesmos, e o ETH que você possui atualmente permanecerá acessível em sua forma existente após a bifurcação rígida.
- **Cuidado com golpes!** <Emoji text="⚠️" /> **qualquer pessoa instruindo você a "atualizar" seu ETH está tentando aplicar um golpe.** Não há nada que você precise fazer em relação a esta atualização. Seus ativos permanecerão completamente inalterados. Lembre-se, manter-se informado é a melhor defesa contra golpes.

[Mais sobre como reconhecer e evitar golpes](/security/scams/)

### A atualização Glamsterdam afeta todos os nós e validadores do Ethereum? {#does-the-glamsterdam-upgrade-affect-all-ethereum-nodes-and-validators}

Sim, a atualização Glamsterdam exige atualizações tanto para [clientes de execução quanto para clientes de consenso](/developers/docs/nodes-and-clients/). Como esta atualização introduz a Separação Propositor-Construtor Consagrada (ePBS), os operadores de nós precisarão garantir que seus clientes estejam atualizados para lidar com as novas maneiras como os blocos são construídos, validados e atestados pela rede.

Todos os principais clientes do Ethereum lançarão versões com suporte à bifurcação rígida marcadas como de alta prioridade. Você pode acompanhar quando esses lançamentos estarão disponíveis nos repositórios do GitHub dos clientes, em seus [canais do Discord](https://ethstaker.org/support), no [Discord do EthStaker](https://dsc.gg/ethstaker), ou assinando o blog do Ethereum para atualizações do protocolo.

Para manter a sincronização com a rede Ethereum pós-atualização, os operadores de nós devem garantir que estão executando uma versão de cliente suportada. Observe que as informações sobre os lançamentos de clientes são sensíveis ao tempo, e os usuários devem consultar as atualizações mais recentes para obter os detalhes mais atuais.

### Como staker, o que preciso fazer para a atualização Glamsterdam? {#as-a-staker-what-do-i-need-to-do-for-the-glamsterdam-upgrade}

Se você faz staking na Hoodi, atualize seus clientes de execução e de consenso antes da ativação. Use os [lançamentos compatíveis com a Hoodi e as orientações para operadores](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule#client-releases). Este anúncio da rede de teste não exige nenhuma ação dos stakers da Mainnet. Acompanhe os [Anúncios do Protocolo no Blog da EF](https://blog.ethereum.org/category/protocol) para o anúncio separado da Mainnet.

Para validar sua configuração antes que o Glamsterdam seja ativado na Mainnet, você pode executar um validador em redes de teste. As bifurcações de redes de teste também são anunciadas na lista de e-mails e no blog.

### Quais melhorias o Glamsterdam incluirá para o dimensionamento da L1? {#what-improvements-will-glamsterdam-include-for-l1-scaling}

O recurso de destaque é o ePBS (EIP-7732), que separa a pesada tarefa de validar transações da rede da tarefa de alcançar consenso. Isso expande a janela de propagação de dados de 2 segundos para cerca de 9 segundos, desbloqueando a capacidade do Ethereum de lidar com segurança com uma vazão de transações muito maior e acomodar mais blobs de dados para redes de camada 2 (L2).

### O Glamsterdam reduzirá as taxas no Ethereum (camada 1)? {#will-glamsterdam-lower-fees-on-ethereum-layer-1}

Não diretamente. Sob o [gás de transação intrínseco baseado em recursos (EIP-2780)](#reduce-intrinsic-transaction-gas-costs), uma transferência padrão de ETH entre contas existentes ainda custa 21.000 de gás. Ações que criam um novo estado, como enviar ETH para um endereço totalmente novo, tornam-se mais caras, porque agora pagam pelos dados permanentes que adicionam.

A longo prazo, o Glamsterdam introduz Listas de Acesso em Nível de Bloco (BALs). Isso permite o processamento paralelo e prepara a L1 para lidar com segurança com limites de gas gerais mais altos no futuro, o que provavelmente reduzirá os custos de gás por transação à medida que a capacidade crescer.

### Haverá alguma mudança nos meus contratos inteligentes existentes pós-Glamsterdam? {#will-my-smart-contracts-change}

Glamsterdam altera os custos de gás para algumas operações. Contratos e ferramentas que dependem de estipêndios de gás fixos, limites codificados ou suposições sobre o gás restante podem precisar de alterações. Teste caminhos críticos e estimativa de gás na Sepolia ou na Hoodi após a ativação. O [guia de impacto da reprecificação do Glamsterdam](https://blog.ethereum.org/2026/08/24/glamsterdam-repricing-testing#impact) explica o que verificar.

A atualização também inclui mudanças para desenvolvedores de contratos:

- A [EIP-7954](https://eips.ethereum.org/EIPS/eip-7954) aumenta o tamanho máximo do código de contrato implantado de 24 KiB para 64 KiB.
- A pré-implantação de fábrica determinística (ou EIP-7997) introduz um contrato de fábrica universal e integrado. Ela permite que os desenvolvedores implantem seus aplicativos e carteiras de contratos inteligentes exatamente no mesmo endereço em todas as cadeias EVM participantes.
- Se o seu aplicativo depende de rastreamento complexo para encontrar transferências de ETH, Transferências e queimas de ETH emitem um log (ou EIP-7708) permitirá que você mude para o uso de logs para uma contabilidade mais simples e confiável.
- O aumento do custo de gás para criação de estado (ou EIP-8037) e a atualização do custo de gás para acesso de estado (ou EIP-8038) introduzem novos modelos de sustentabilidade que mudarão certos custos de implantação de contratos, já que a criação de novas contas ou armazenamento permanente terá uma nova taxa fixa padronizada com base no tamanho dos dados criados.

### Como o Glamsterdam afetará o armazenamento do nó e os requisitos de hardware? {#how-will-glamsterdam-affect-node-storage-and-hardware-requirements}

As alterações programadas do Glamsterdam abordam o crescimento do estado e tornam mais fácil para os nós lidarem com blocos maiores:

- A [EIP-8037](#state-creation-gas-cost-increase) aumenta o custo de adicionar dados permanentes. Sua precificação é modelada em 120 GiB de crescimento de estado por ano em um limite de gas de bloco de 150 milhões e uso esperado; o crescimento real depende do limite de gas e da atividade da rede.
- As listas parciais de recibos de bloco eth/70 (ou EIP-7975) permitem que os nós solicitem recibos de bloco paginados, o que divide listas de recibos de bloco pesadas em dados em pedaços menores para evitar travamentos e falhas de sincronização à medida que o Ethereum escala.
