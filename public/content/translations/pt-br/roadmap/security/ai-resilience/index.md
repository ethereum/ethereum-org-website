---
title: "Preparando o Ethereum para IA avançada"
description: "Como os avanços na IA mudam a segurança do Ethereum, o que está e o que não está em risco, e como o protocolo está sendo fortalecido em resposta."
lang: pt-br
image: /images/roadmap/roadmap-security.png
alt: "Roteiro do Ethereum"
template: roadmap
summaryPoints:
  - As ferramentas de IA agora encontram bugs de software mais rápido do que as pessoas conseguem revisá-los, e ajudam tanto invasores quanto defensores
  - A resposta do Ethereum é o fortalecimento, por meio de criptografia conservadora, verificação formal e muitas equipes independentes
  - A IA e a computação quântica não exigem que a maioria dos detentores de ETH faça nada hoje
---

Em apenas alguns anos, os modelos de IA passaram de mal conseguir terminar uma linha de código para encontrar vulnerabilidades reais em alguns dos softwares mais revisados do mundo. Para uma rede construída para proteger valor por décadas, isso muda o cenário de segurança. Esta página explica o que a IA muda para o Ethereum, o que não muda, e como o protocolo está sendo fortalecido em resposta.

A Fundação Ethereum está se preparando para a IA avançada e [a ameaça dos computadores quânticos](/roadmap/security/quantum-resistance/) em conjunto, porque grande parte do mesmo trabalho aborda ambos. O objetivo é um Ethereum que seja "pós-quântico" e "pós-IA": construído para permanecer seguro em um mundo com ambos.

<ExpandableCard title="O Ethereum corre risco com a IA hoje?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked is ethereum at risk from AI today?">

Nenhuma técnica de IA conhecida publicamente pode quebrar as assinaturas que protegem as contas do Ethereum, e a maioria dos detentores de ETH não precisa fazer nada por causa da IA. O risco mais próximo está no software: a IA está tornando os bugs no código mais fáceis de encontrar, e é por isso que as equipes que constroem os clientes e aplicativos do Ethereum estão fortalecendo seus códigos agora. Os pesquisadores também esperam que a IA acelere a pesquisa que pode eventualmente enfraquecer a matemática por trás das assinaturas de hoje. Está planejado que os validadores mudem primeiro para assinaturas seguras contra computadores quânticos. Até que o façam, as penalidades automáticas por votos conflitantes de validadores estão pausadas a partir de 7 de janeiro de 2027, porque uma assinatura de grupo forjada poderia ser usada para penalizar muitos validadores de uma só vez.&#x2060;<sup>[[12]](#further-reading)</sup>

</ExpandableCard>

## O que a IA muda {#what-ai-changes}

A IA afeta a segurança do Ethereum de duas maneiras diferentes: ela acelera a busca por bugs em software e pode acelerar a pesquisa sobre a matemática por trás da [criptografia](/glossary/#cryptography).

### Encontrando bugs em software {#finding-bugs}

Os modelos de IA já estão encontrando bugs em softwares de produção mais rápido do que as pessoas conseguem revisá-los. A Fundação Ethereum observa que isso inclui milhares de bugs no kernel do Linux, uma das bases de código mais examinadas do mundo.&#x2060;<sup>[[1]](#further-reading)</sup>

Tudo construído no Ethereum é software: os clientes que executam a rede, os [contratos inteligentes](/glossary/#smart-contract) a partir dos quais os aplicativos são construídos e as carteiras que as pessoas usam. As mesmas ferramentas que ajudam os invasores a encontrar uma falha também ajudam os defensores. O que importa é quem chega primeiro e com que rapidez a falha é corrigida.

### Enfraquecendo a matemática por trás da criptografia {#weakening-the-math}

A criptografia depende de problemas matemáticos que se acredita serem muito difíceis de resolver. As assinaturas do Ethereum, por exemplo, dependem de problemas envolvendo curvas elípticas. Os modelos de IA estão começando a melhorar algoritmos que resistiram por décadas, e os pesquisadores da Fundação Ethereum não esperam que a matemática por trás da criptografia seja uma exceção.&#x2060;<sup>[[1]](#further-reading)</sup>

Isso não significa que a IA quebrará a criptografia do Ethereum. Como os pesquisadores da Fundação Ethereum colocaram:

> Isso não implica imediatamente que a IA pode ou irá quebrar as suposições de dificuldade nas quais nossa criptografia se baseia.

Mas isso adiciona incerteza sobre por quanto tempo as suposições de hoje se manterão. Ao contrário de um ataque quântico, um algoritmo melhor não precisaria de novos tipos de hardware: ele poderia ser executado nos computadores não quânticos de hoje assim que alguém o encontrasse.

As suposições criptográficas também podem enfraquecer repentinamente. Em dezembro de 2026, pesquisadores da Fundação Ethereum alertaram que a BN254, uma curva elíptica usada por alguns aplicativos de privacidade e sistemas de prova de conhecimento zero, "deve agora ser tratada como insegura, inclusive contra invasores clássicos, não quânticos."&#x2060;<sup>[[2]](#further-reading)</sup> O alerta não disse como a fraqueza foi encontrada. Ele ocorreu dias depois que agências de segurança dos EUA disseram que empresas de IA haviam divulgado descobertas que afetavam algumas criptografias em uso, embora avaliassem que não havia ameaça imediata e generalizada.&#x2060;<sup>[[3]](#further-reading)</sup> O alerta não afeta a segurança do consenso do Ethereum ou de contas comuns, e o ETH e os tokens em carteiras comuns não precisam de nenhuma ação. As pessoas que usam aplicativos que dependem da BN254 devem seguir as orientações desses aplicativos.

## Como o Ethereum está respondendo {#how-ethereum-is-responding}

A resposta do Ethereum à IA não é um recurso único. É um compromisso com o **fortalecimento**: tornar cada camada mais difícil de quebrar, mesmo para um invasor com ferramentas muito melhores.

### Criptografia conservadora {#conservative-cryptography}

A Fundação Ethereum está defendendo uma mudança para a **criptografia baseada em hash**, que depende de algumas das matemáticas mais conservadoras e bem estudadas disponíveis. O Ethereum já depende da segurança das funções de hash. Os novos esquemas de assinatura ainda precisam de uma revisão cuidadosa de como usam essas funções e de como são implementados. Os pesquisadores da Fundação Ethereum recomendam a família Keccak de funções de hash para todo esse trabalho, incluindo a Keccak-256, a função de hash que o Ethereum usa desde o lançamento, porque a Keccak resistiu a anos de tentativas de quebrá-la e ainda tem uma ampla margem de segurança.&#x2060;<sup>[[4]](#further-reading)</sup>

A mesma mudança protege contra computadores quânticos, e é por isso que as duas ameaças compartilham um plano. As assinaturas de validador, as contas de usuário e os dados que os [rollups](/glossary/#rollups) publicam mudariam, embora qual esquema de assinatura as contas usarão ainda esteja sendo decidido. [Como o Ethereum está se preparando para computadores quânticos](/roadmap/security/quantum-resistance/#the-plan) explica cada parte com mais detalhes.

### Verificação formal {#formal-verification}

Os testes podem mostrar que o código funciona nos casos que alguém pensou em testar. A **verificação formal** vai além: ela usa provas matemáticas para mostrar que o código se comporta exatamente como sua especificação diz, o que pode descartar classes inteiras de bugs que a especificação e a prova cobrem. Isso importa mais quando os invasores podem procurar bugs na velocidade da máquina.

Os pesquisadores do Ethereum querem que os componentes principais sejam verificados formalmente. A EthLib é um exemplo: uma biblioteca de blocos de construção do Ethereum, desde funções de hash e assinaturas até regras de consenso, com provas verificadas por máquina.&#x2060;<sup>[[5]](#further-reading)</sup> A Fundação Ethereum também apoia a verificação formal de zkEVMs, os sistemas que provam que as transações do Ethereum foram executadas corretamente, juntamente com os sistemas de prova nos quais eles se baseiam.&#x2060;<sup>[[6]](#further-reading)</sup>

### Segurança antes de recursos {#security-before-features}

A Fundação Ethereum dobrou o tamanho de sua equipe de segurança de protocolo e retirou uma de suas próprias propostas da [atualização Hegotá](/roadmap/hegota/) originalmente planejada para liberar tempo de engenharia para o fortalecimento.&#x2060;<sup>[[1]](#further-reading)</sup> Em dezembro de 2026, ela tornou a segurança pós-quântica e de IA a principal prioridade para todos em sua equipe, "mesmo às custas do progresso em outros roteiros".&#x2060;<sup>[[7]](#further-reading)</sup>

Um protocolo mais simples também dá aos invasores menos com o que trabalhar. [Simplificar o Ethereum](/roadmap/security/#simpler-and-more-efficient-protocol) e remover a dívida técnica faz parte do mesmo esforço.

### Muitas equipes independentes {#independent-teams}

O Ethereum é executado em [vários clientes construídos de forma independente](/developers/docs/nodes-and-clients/client-diversity/), o que ajuda a limitar os danos que um bug em qualquer um deles pode causar. O [programa de recompensas por bugs](/bug-bounty/) recompensa qualquer pessoa que encontre um problema e o relate de forma responsável, e as ferramentas de IA podem ajudar cada uma dessas equipes a encontrar e corrigir problemas mais rapidamente.

## O que isso significa para você {#what-this-means-for-you}

- **Se você possui ETH:** a maioria dos detentores não precisa fazer nada hoje por causa dessas ameaças. Se uma atualização posterior oferecer novas maneiras de proteger sua conta, o suporte variará de acordo com a carteira, portanto, acompanhe os anúncios oficiais da sua carteira. **Nenhuma atualização exigirá que você envie seu ETH para alguém ou compartilhe sua frase de recuperação.** Espere que golpistas usem manchetes sobre IA e criptografia quebrada para criar pânico.
- **Se você executa um validador:** mantenha o software do seu cliente atualizado e [verifique o aviso atual para validadores](/staking/#validator-notice).
- **A IA também mudou os golpes.** Vídeos deepfake, vozes clonadas e chatbots de IA que apontam para sites falsos estão todos em uso hoje. [Aprenda a identificar golpes de cripto](/security/scams/).
- **Se você permitir que agentes de IA usem sua carteira:** dê a eles uma conta separada apenas com os fundos de que precisam e defina limites de gastos. [Aprenda a gerenciar aprovações e delegações](/security/ethereum/#manage-approvals-permits-and-delegations).
- **Se você constrói no Ethereum:** presuma que os invasores têm ferramentas de IA que podem ler seu código mais rápido do que qualquer humano. Use auditorias, métodos formais e recompensas por bugs, e use as mesmas ferramentas de IA para procurar problemas antes que os invasores o façam. Se o seu aplicativo, rollup ou ponte depende de provas BN254, reexamine suas defesas agora.

## Cronograma {#timeline}

A resiliência à IA compartilha seu cronograma com a [mudança para a criptografia segura contra computadores quânticos](/roadmap/security/quantum-resistance/#timeline). Essas são metas para a rede, não compromissos ou prazos para usuários de carteiras, e elas podem mudar.

- **Heze, depois Izar (datas em aberto):** Heze e um complemento da camada de execução permitem que os validadores registrem chaves resistentes a computadores quânticos. Izar está planejada para mudar os validadores para elas&#x2060;<sup>[[11]](#further-reading)</sup>
- **Bogotá (meta de trabalho: final do primeiro trimestre ou início do segundo trimestre de 2027):** esta atualização está planejada para permitir que as contas optem por assinaturas resistentes a computadores quânticos. Os desenvolvedores principais mantiveram essa meta em 29 de dezembro de 2026, mas não é uma data confirmada&#x2060;<sup>[[11]](#further-reading)</sup>
- **Primeiro semestre de 2027 (meta da Ethlabs):** a meta que a Ethlabs definiu em 8 de dezembro de 2026 para uma camada base do Ethereum pós-quântica e com resiliência à IA. Isso não significa que todas as carteiras, aplicativos e redes de camada 2 terão migrado até lá&#x2060;<sup>[[8]](#further-reading)</sup>

<LinkWithArrow href="https://pq.ethereum.org/plan/">Veja as novidades sobre o plano pós-quântico do Ethereum</LinkWithArrow>

## Perguntas frequentes {#faq}

<ExpandableCard title="A IA pode quebrar a criptografia do Ethereum?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked can AI break ethereum's cryptography?">

Não até onde alguém tenha demonstrado. Nenhuma técnica de IA é conhecida publicamente por quebrar as assinaturas que protegem as contas e os validadores do Ethereum, e muitos pesquisadores consideram uma quebra repentina improvável. Eles estão se preparando de qualquer maneira, porque um algoritmo melhor pode aparecer a qualquer momento. Mudar para uma criptografia conservadora baseada em hash reduz esse risco.

</ExpandableCard>

<ExpandableCard title="Por que a IA e a computação quântica são tratadas como um único problema?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked why are AI and quantum treated as one problem?">

Ambos poderiam enfraquecer a matemática na qual as assinaturas de hoje se baseiam, e substituir a criptografia de curva elíptica por criptografia baseada em hash resolve isso para ambos. Tratá-los como um único programa evita duas migrações separadas. O lado do software da ameaça da IA precisa de sua própria resposta: fortalecimento e verificação formal. Alguns pesquisadores veem os dois objetivos como separados em vez de complementares, e apontam que reescrever o software do cliente para uma nova criptografia adiciona um novo código para proteger.&#x2060;<sup>[[9]](#further-reading)</sup>

</ExpandableCard>

<ExpandableCard title="'Pós-IA' significa que o Ethereum está seguro contra qualquer IA futura?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked does post-AI mean safe from any future AI?">

Não. "Pós-IA" é um objetivo, não uma garantia. Os pesquisadores da Ethlabs por trás do plano de 2027 o descrevem como uma criptografia que se baseia no menor número possível de suposições, e um software de cliente fortalecido contra modelos de IA que encontram bugs em escala.&#x2060;<sup>[[10]](#further-reading)</sup> Nenhum sistema pode ser certificado como seguro contra todas as capacidades futuras. O objetivo é tornar o Ethereum o mais difícil possível de quebrar e continuar a melhorá-lo.

</ExpandableCard>

## Leitura adicional {#further-reading}

1. [PQAI #0: Preparando o Ethereum para um mundo pós-quântico e pós-IA](https://blog.ethereum.org/2026/11/23/pqai-0) - _Fundação Ethereum_
2. [Um aviso de segurança sobre a curva BN254](https://blog.ethereum.org/2026/12/06/bn254-security-warning) - _Fundação Ethereum_
3. [Declaração conjunta sobre avanços recentes em capacidades criptográficas e de segurança cibernética](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) - _CISA, NSA e ONCD_
4. [PQAI #1: Um hash para governar todos: Keccak-256 para a era pós-quântica e pós-IA do Ethereum](https://blog.ethereum.org/2026/11/24/pqai-1) - _Fundação Ethereum_
5. [EthLib: primitivas do Ethereum verificadas formalmente](https://github.com/ethereum/EthLib) - _GitHub_
6. [Projeto zkEVM verificado](https://verified-zkevm.org/) - _Fundação Ethereum_
7. [PQAI #2: Modo de Guerra Criptográfica](https://blog.ethereum.org/2026/12/08/pqai-2) - _Fundação Ethereum_
8. [Plano pós-quântico do Ethereum](https://pq.ethereum.org/plan/) - _Fundação Ethereum_
9. [Pensamentos iniciais sobre pqai27](https://hackmd.io/@mikeneuder/thoughts-on-pqai27) - _Mike Neuder_
10. [Uma visão da Ethlabs sobre os cronogramas pós-quânticos e pós-IA](https://ethereum-magicians.org/t/an-ethlabs-view-on-post-quantum-and-post-ai-timelines-pqai27/30351) - _Ethlabs_
11. [Chamada All Core Devs Execution nº 252, 29 de dezembro de 2026](https://forkcast.org/calls/acde/252/) - _Forkcast_
12. [Atualização da camada de consenso para 7 de janeiro de 2027: pausando temporariamente os slashings automáticos de atestadores](https://blog.ethereum.org/2026/12/29/cl-upgrade-jan727) - _Fundação Ethereum_

- [Preparando o Ethereum para computadores quânticos](/roadmap/security/quantum-resistance/)
- [Por que a segurança é importante](/security/)
