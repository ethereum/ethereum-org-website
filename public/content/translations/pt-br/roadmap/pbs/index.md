---
title: Separação propositor-construtor
description: "Aprenda como e por que os validadores do Ethereum separam a construção de blocos da proposta de blocos, e como a PBS consagrada (ePBS) traz isso para o protocolo."
lang: pt-br
template: roadmap
---

No [Ethereum](/), um validador é selecionado para propor um bloco em cada slot. Um proponente pode construir o bloco localmente ou obter um de um construtor especializado. Essa divisão é chamada de **separação propositor-construtor (PBS)**. Na Mainnet hoje, os validadores podem usar o [MEV-Boost](https://github.com/flashbots/mev-boost) para receber lances por meio de retransmissores fora do protocolo Ethereum.

Trazer a PBS para o protocolo (ePBS) é importante por vários motivos. Primeiro, ela pode trabalhar em conjunto com listas de inclusão para resistir à censura de transações no nível do protocolo. Segundo, evita que validadores amadores sejam superados por participantes institucionais que podem otimizar melhor a lucratividade de sua construção de blocos. Terceiro, ajuda a escalar o Ethereum ao possibilitar as atualizações do danksharding.

## PBS e resistência à censura {#pbs-and-censorship-resistance}

Separar a construção de blocos da proposta de blocos não impede a censura por si só. As listas de inclusão são uma maneira de dificultar que os construtores omitam transações válidas.

Sob as listas de inclusão aplicadas por escolha de bifurcação ([FOCIL](/roadmap/hegota/#focil), [EIP-7805](https://eips.ethereum.org/EIPS/eip-7805)), um comitê de validadores publica listas de transações de seus pools de transações locais. Os validadores atestadores verificam se o bloco inclui transações elegíveis das listas que receberam a tempo. A FOCIL foi proposta para a atualização Hegotá, mas os desenvolvedores principais a recusaram para a Hegotá em dezembro de 2026.

[Mempools criptografadas](https://www.youtube.com/watch?v=fHDjgFcha0M&list=PLpktWkixc1gUqkyc1-iE6TT0RWQTBJELe&index=3) também poderiam tornar impossível para construtores e proponentes saberem quais transações estão incluindo em um bloco até depois que o bloco já tenha sido transmitido.

<ExpandableCard title="Quais tipos de censura a PBS resolve?" eventCategory="/roadmap/pbs" eventName="clicked what kinds of censorship does PBS solve?">

Organizações poderosas podem pressionar os validadores a censurar transações de ou para determinados endereços. Os validadores cedem a essa pressão detectando endereços na lista negra em seu pool de transações e omitindo-os dos blocos que propõem. Após a separação propositor-construtor (PBS), isso não será mais possível porque os propositores de blocos não saberão quais transações estão transmitindo em seus blocos. Pode ser importante para certos indivíduos ou aplicativos cumprir as regras de censura, por exemplo, quando isso se torna lei em sua região. Nesses casos, a conformidade acontece no nível do aplicativo, enquanto o protocolo permanece não permissionado e livre de censura.

</ExpandableCard>

## PBS e MEV {#pbs-and-mev}

O **valor máximo extraível (MEV)** refere-se aos validadores maximizando sua lucratividade ao ordenar transações de forma favorável. Exemplos comuns incluem a arbitragem de trocas em corretoras descentralizadas (por exemplo, antecipar-se a uma grande venda ou compra) ou identificar oportunidades para liquidar posições de finanças descentralizadas (DeFi). Maximizar o MEV exige conhecimento técnico sofisticado e software personalizado anexado a validadores normais, tornando muito mais provável que operadores institucionais superem indivíduos e validadores amadores na extração de MEV. Isso significa que os retornos de staking provavelmente serão maiores com operadores centralizados, criando uma força centralizadora que desincentiva o staking doméstico.

A PBS resolve esse problema reconfigurando a economia do MEV. Em vez de o propositor de bloco fazer sua própria busca de MEV, ele simplesmente escolhe um bloco entre muitos oferecidos a ele por construtores de blocos. Os construtores de blocos podem ter feito uma extração sofisticada de MEV, mas a recompensa por isso vai para o propositor de bloco. Isso significa que, mesmo que um pequeno grupo de construtores de blocos especializados domine a extração de MEV, a recompensa por isso pode ir para qualquer validador na rede, incluindo stakers domésticos individuais.

<ExpandableCard title="Por que não há problema em centralizar a construção de blocos?" eventCategory="/roadmap/pbs" eventName="clicked why is it OK to centralize block building?">

Indivíduos poderiam ser incentivados a fazer staking com pools em vez de por conta própria devido às recompensas aprimoradas oferecidas por estratégias sofisticadas de MEV. Separar a construção de blocos da proposta de bloco significa que o MEV extraído será distribuído por mais validadores em vez de se centralizar com o buscador de MEV mais eficaz. Ao mesmo tempo, permitir a existência de construtores de blocos especializados tira o fardo da construção de blocos dos indivíduos e também evita que os indivíduos roubem MEV para si mesmos, enquanto maximiza o número de validadores individuais e independentes que podem verificar se os blocos são honestos. O conceito importante é a "assimetria provador-verificador", que se refere à ideia de que a produção centralizada de blocos é aceitável, desde que haja uma rede robusta e maximamente descentralizada de validadores capazes de provar que os blocos são honestos. A descentralização é um meio, não um objetivo final - o que queremos são blocos honestos.
</ExpandableCard>

## PBS e danksharding {#pbs-and-danksharding}

O danksharding é a maneira como o Ethereum escalará para >100.000 transações por segundo e minimizará as taxas para usuários de rollup. Ele depende da PBS porque aumenta a carga de trabalho para os construtores de blocos, que terão que lidar com quantidades muito maiores de dados de blob em cada slot. Isso provavelmente exigirá construtores especializados que possam dedicar um hardware bastante substancial à tarefa. No entanto, na situação atual, a construção de blocos poderia se tornar cada vez mais centralizada em torno de operadores mais sofisticados e poderosos de qualquer maneira devido à extração de MEV. A separação propositor-construtor é uma maneira de abraçar essa realidade e evitar que ela exerça força centralizadora na validação de bloco (a parte importante) ou na distribuição de recompensas de staking. Um grande benefício adicional é que os construtores de blocos especializados também estão dispostos e aptos a assumir o trabalho extra de dados que o danksharding exige.

## Progresso atual {#current-progress}

A separação propositor-construtor consagrada (ePBS, [EIP-7732](https://eips.ethereum.org/EIPS/eip-7732)) traz essa separação para o protocolo. É um recurso de destaque da [atualização Glamsterdam](/roadmap/glamsterdam/#epbs). Consulte a [página da Glamsterdam](/roadmap/glamsterdam/) para ver o cronograma atual da rede de teste e da Mainnet.

## Leitura adicional {#further-reading}

- [Estado da pesquisa: resistência à censura sob a PBS](https://notes.ethereum.org/@vbuterin/pbs_censorship_resistance)
- [Designs de mercado de taxas amigáveis à PBS](https://ethresear.ch/t/proposer-block-builder-separation-friendly-fee-market-designs/9725)
- [PBS e resistência à censura](https://notes.ethereum.org/@fradamt/H1TsYRfJc#Secondary-auctions)
- [Listas de inclusão](https://notes.ethereum.org/@fradamt/forward-inclusion-lists)
- [EIP-7732: Separação propositor-construtor consagrada](https://eips.ethereum.org/EIPS/eip-7732)
- [EIP-7805: Listas de inclusão aplicadas por escolha de bifurcação (FOCIL)](https://eips.ethereum.org/EIPS/eip-7805)
