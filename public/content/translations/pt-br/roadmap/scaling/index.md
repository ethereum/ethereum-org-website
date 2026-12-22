---
title: Escalando o Ethereum
description: "Os rollups agrupam transações fora da cadeia, reduzindo os custos para o usuário. Os blobs, adicionados com o Proto-Danksharding e expandidos com o PeerDAS, tornam os dados que os rollups publicam no Ethereum muito mais baratos."
lang: pt-br
image: /images/roadmap/roadmap-transactions.png
alt: "Roteiro do Ethereum"
template: roadmap
---

O Ethereum é escalado usando [camadas 2](/layer-2/learn/#how-does-layer-2-work) (também conhecidas como rollups), que agrupam transações e enviam o resultado para o Ethereum. Os rollups já tornam as transações mais baratas do que na Rede Principal do Ethereum, e é possível otimizá-los ainda mais para reduzir os custos para os usuários finais. Os rollups também dependem de alguns componentes centralizados que os desenvolvedores podem remover à medida que os rollups amadurecem.

## Tornando os dados mais baratos {#making-data-cheaper}

Os rollups coletam um grande número de transações, as executam e enviam os resultados para o Ethereum. Isso gera muitos dados que precisam estar abertamente disponíveis para que qualquer pessoa possa executar as transações por si mesma e verificar se o operador do rollup foi honesto. Se alguém encontrar uma discrepância, poderá levantar uma contestação.

### Proto-Danksharding {#proto-danksharding}

Historicamente, os dados de rollup têm sido armazenados no Ethereum permanentemente, o que é caro. Mais de 90% do custo de transação que os usuários pagam nos rollups se deve a esse armazenamento de dados. Para reduzir os custos de transação, podemos mover os dados para um novo armazenamento temporário de 'blob'. Os blobs são mais baratos porque não são permanentes; eles são excluídos do Ethereum quando não são mais necessários. O armazenamento de dados de rollup a longo prazo torna-se responsabilidade das pessoas que precisam deles, como operadores de rollup, corretoras (exchanges), serviços de indexação, etc. Adicionar transações de blob ao Ethereum faz parte de uma atualização conhecida como "Proto-Danksharding".

Com o Proto-Danksharding, é possível adicionar muitos blobs aos blocos do Ethereum. Isso permite outro aumento substancial (>100x) na vazão do Ethereum e uma redução nos custos de transação.

### Danksharding {#danksharding}

O segundo estágio da expansão de dados de blob é complicado porque requer novos métodos para verificar se os dados do rollup estão disponíveis na rede e depende de [validadores](/glossary/#validator) separando suas responsabilidades de construção de [bloco](/glossary/#block) e proposta de bloco. Também requer uma maneira de provar criptograficamente que os validadores verificaram pequenos subconjuntos dos dados do blob.

Esta segunda etapa é conhecida como ["danksharding"](/roadmap/danksharding/). Uma primeira forma de [amostragem de disponibilidade de dados (DAS)](/developers/docs/data-availability), que permite que a rede confirme que os dados estão disponíveis amostrando aleatoriamente alguns kilobytes por vez, entrou no ar como [PeerDAS](/roadmap/fusaka/peerdas/) em dezembro de 2025. A [separação propositor-construtor consagrada](/roadmap/pbs/) está programada para a Glamsterdam. Ela traz para o protocolo uma separação que já existe fora dele por meio do MEV-Boost.

<ButtonLink variant="outline-color" href="/roadmap/danksharding/">Mais sobre o danksharding</ButtonLink>

## Descentralizando os rollups {#decentralizing-rollups}

Os [rollups](/layer-2) já estão escalando o Ethereum. Um [rico ecossistema de projetos de rollup](https://ethbeat.org/layer2s/tvs) está permitindo que os usuários façam transações de forma rápida e barata, com uma série de garantias de segurança. No entanto, os rollups foram iniciados usando sequenciadores centralizados (computadores que fazem todo o processamento e agregação de transações antes de enviá-las para o Ethereum). Isso é vulnerável à censura, porque os operadores do sequenciador podem ser sancionados, subornados ou comprometidos de alguma outra forma. Ao mesmo tempo, os [rollups variam](https://ethbeat.org/layer2s/summary) na forma como validam os dados recebidos. A melhor maneira é que os "provadores" (provers) enviem [provas de fraude](/glossary/#fraud-proof) ou provas de validade, mas nem todos os rollups chegaram lá ainda. Mesmo os rollups que usam provas de validade/fraude usam um pequeno grupo de provadores conhecidos. Portanto, o próximo passo crítico na escalabilidade do Ethereum é distribuir a responsabilidade pela execução de sequenciadores e provadores entre mais pessoas.

<ButtonLink variant="outline-color" href="/developers/docs/scaling/">Mais sobre rollups</ButtonLink>

## Escalando a Rede Principal do Ethereum com zkEVMs {#zkevm}

Os rollups não são o único caminho para escalar. Hoje, cada [validador](/glossary/#validator) reexecuta cada transação em cada bloco, o que limita o quanto a Rede Principal do Ethereum pode processar sem aumentar os requisitos de hardware. Com uma zkEVM, um único provador executa o bloco e gera uma [prova de conhecimento zero](/zero-knowledge-proofs/) de que a execução foi correta, e os validadores, em vez disso, verificam essa prova. Verificar uma prova é muito mais barato do que reexecutar, então a Mainnet pode processar mais transações sem forçar os validadores a usar hardware caro.

<ButtonLink variant="outline" href="/roadmap/zkevm/">Mais sobre zkEVM</ButtonLink>

## Progresso atual {#current-progress}

O Proto-Danksharding foi implementado com sucesso como parte da atualização da rede Cancun-Deneb ("Dencun") em março de 2024. Desde a sua implementação, os rollups começaram a utilizar o armazenamento de blob, resultando em custos de transação reduzidos para os usuários e milhões de transações processadas em blobs.

O PeerDAS, uma primeira forma de DAS (amostragem de disponibilidade de dados), entrou no ar com a atualização Fusaka em 3 de dezembro de 2025. Em seguida, duas bifurcações apenas de parâmetros de blob (BPO) aumentaram a capacidade de blobs: BPO1 em 9 de dezembro de 2025 (alvo 10, máx. 15) e BPO2 em 7 de janeiro de 2026 (alvo 14, máx. 21). O trabalho no danksharding completo continua, e a PBS (separação propositor-construtor) consagrada está programada para a [atualização Glamsterdam](/roadmap/glamsterdam/#epbs). A descentralização da infraestrutura de rollup é um processo gradual - existem muitos rollups diferentes que estão construindo sistemas ligeiramente diferentes e se descentralizarão totalmente em ritmos diferentes.

[Mais sobre a atualização da rede Dencun e seu impacto](/roadmap/dencun/)

<QuizWidget quizKey="scaling" />
