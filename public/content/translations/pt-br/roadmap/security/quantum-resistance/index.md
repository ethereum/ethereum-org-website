---
title: "Preparando o Ethereum para computadores quânticos"
description: "O que os computadores quânticos podem significar para o Ethereum, como o Ethereum está se preparando com segurança pós-quântica, quando as mudanças acontecerão e se você precisa fazer alguma coisa."
lang: pt-br
image: /images/roadmap/roadmap-future.png
alt: "Ethereum roadmap"
template: roadmap
---

<Alert variant="update">
<AlertContent>
<AlertTitle size="lg">A maioria dos detentores de ETH não precisa mover seu ETH hoje por causa da computação quântica</AlertTitle>
<AlertDescription>

Nenhum computador quântico demonstrado publicamente pode quebrar a criptografia do Ethereum. Máquinas mais poderosas poderiam um dia quebrar parte dela, então o Ethereum está se preparando com bastante antecedência.

Está planejado que os validadores mudem primeiro, e as contas poderão aderir mais tarde. [Veja a ordem e as datas planejadas](#timeline). Nenhuma dessas atualizações é um prazo para os usuários de carteiras.

Isso diz respeito apenas a computadores quânticos. Golpes e frases de recuperação roubadas são um risco hoje, então [continue protegendo sua carteira](/security/ethereum/).

</AlertDescription>
</AlertContent>
</Alert>

## Por que a resistência quântica é importante? {#why-quantum-resistance-matters}

O Ethereum usa criptografia para provar quem é dono do quê. Quando você envia uma transação, sua carteira a assina com uma chave secreta. Qualquer pessoa pode verificar a assinatura, mas apenas o proprietário da chave pode criá-la. Os [validadores](/glossary/#validator), os computadores que protegem o Ethereum, assinam seus votos em novos blocos da mesma maneira.

Um computador quântico poderoso o suficiente poderia descobrir uma chave secreta a partir de informações públicas e forjar essas assinaturas. Os computadores quânticos de hoje são muito pequenos e cometem muitos erros para fazer isso. Ninguém sabe quando existirá uma máquina capaz, mas as [estimativas de pesquisa da máquina necessária para quebrar as assinaturas de hoje](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) continuam diminuindo.

Atualizar cedo é como trocar as fechaduras antes que alguém tenha uma chave que sirva. Isso dá ao Ethereum tempo para projetar, testar e implementar novos métodos de segurança com cuidado, em vez de apressar uma mudança sob pressão.

## Como o Ethereum está se preparando? {#the-plan}

O Ethereum planeja substituir as partes em risco por métodos baseados em funções de hash. Este é um tipo de criptografia que o Ethereum já usa e que deve permanecer seguro contra computadores quânticos quando usado com parâmetros grandes o suficiente. O trabalho abrange três áreas.

### Protegendo contas {#protecting-accounts}

Uma atualização planejada permitirá que as carteiras adicionem novos tipos de assinaturas, incluindo aquelas resistentes a computadores quânticos. Um dos objetivos é permitir que as pessoas mantenham uma conta existente e mudem a forma como ela é protegida, em vez de mover cada token para um novo endereço. O suporte variará entre carteiras e tipos de conta. Adicionar um novo tipo de assinatura não é suficiente por si só: a chave original da conta também deve ser aposentada para que não possa contornar a nova. As mudanças [planejadas para a atualização Bogotá](/roadmap/hegota/#other-scheduled-changes) foram projetadas para tornar isso possível. Alguns aplicativos, como protocolos DeFi e pontes, também podem precisar de suas próprias atualizações de segurança.

### Protegendo a rede {#protecting-the-network}

Os validadores mudarão para assinaturas resistentes a computadores quânticos. Elas são muito maiores do que as de hoje, e os validadores assinam votos constantemente. Para manter a rede funcionando sem problemas, os pesquisadores estão construindo uma maneira de combinar muitas assinaturas em uma pequena prova que qualquer pessoa pode verificar. Até que isso esteja pronto, o plano é que [menos validadores votem por vez](#timeline).

### Protegendo redes de escalabilidade {#protecting-scaling-networks}

As redes de [camada 2](/layer-2/) publicam dados no Ethereum para que qualquer pessoa possa verificá-los. O método que o Ethereum usa para verificar esses dados, os [compromissos KZG](/roadmap/danksharding/#what-is-kzg), poderia ser quebrado por um computador quântico, então o plano é substituí-lo. Cada rede de camada 2 também precisará atualizar seus próprios sistemas, como pontes e chaves de administrador.

## Quando as mudanças acontecerão? {#timeline}

As mudanças chegarão passo a passo, por meio de várias atualizações de rede. As atualizações planejadas ainda podem mudar antes de entrarem no ar.

Duas datas estão programadas:

- **7 de janeiro de 2027**: Uma pausa temporária nas penalidades (slashings) de atestadores ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)) entra em vigor na Mainnet às 06:27:35 UTC. É uma precaução que impede que assinaturas forjadas de validadores sejam usadas para penalizar muitos validadores de uma só vez. Operadores de nós e validadores precisam [atualizar seus clientes](/staking/#validator-notice) antes disso.
- **26 de janeiro de 2027**: A [atualização Glamsterdam](/roadmap/glamsterdam/) está programada para a Mainnet.

As atualizações após a Glamsterdam não têm datas confirmadas. O Forkcast projeta o primeiro trimestre de 2027 para Heze e Izar, mas essa é uma estimativa de trabalho, não uma decisão. A partir da [chamada de desenvolvedores principais em 29 de dezembro de 2026](https://forkcast.org/calls/acde/252/), a ordem planejada é:

- **Heze, com uma bifurcação complementar na camada de execução (data em aberto)**: Validadores e construtores de blocos podem registrar chaves resistentes a computadores quânticos, conhecidas como chaves leanXMSS ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)). Isso prepara para a mudança, mas não altera a forma como ninguém assina. A bifurcação complementar ainda não tem nome.
- **Izar (data em aberto)**: Validadores mudam para assinaturas resistentes a computadores quânticos. Os desenvolvedores principais [programaram o PQ Orbit para a Izar](https://forkcast.org/calls/acdc/194/) em 22 de dezembro de 2026. O PQ Orbit ([EIP-8558](https://eips.ethereum.org/EIPS/eip-8558)) é um design provisório e ainda é um rascunho. Sob esse rascunho:
  - Validadores assinam com assinaturas leanXMSS baseadas em hash, que não são combinadas em uma única prova. Para manter os blocos gerenciáveis, apenas os maiores validadores e uma amostra rotativa do restante votam em cada [época](/glossary/#epoch).
  - As chaves de validadores de hoje (BLS) são desativadas. Para permanecer ativo, um validador precisa de um registro de chave finalizado ou de uma consolidação válida em outro validador. Os demais são encerrados. O prazo final de registro e as regras para registro tardio ainda estão em aberto.
  - O comitê de sincronização, do qual os clientes leves dependem hoje, é removido. Seu substituto não foi decidido.
- **Bogotá (meta de trabalho: final do primeiro trimestre ou início do segundo trimestre de 2027)**: Transações de quadro (frame transactions) ([EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)) permitem que as contas optem por assinaturas resistentes a computadores quânticos. As contas não são movidas automaticamente, e as carteiras devem adicionar suporte primeiro. Os desenvolvedores principais mantiveram essa meta na chamada de 29 de dezembro, mas não é uma data confirmada.

Alguns trabalhos ainda não foram atribuídos a uma atualização:

- **Combinação de assinaturas**: Assim que a leanVM, o software que combina muitas assinaturas em uma única prova, estiver pronta, o objetivo é que todos os validadores votem em todas as épocas novamente. A equipe que a está construindo estima que a leanVM estará pronta até o final de julho de 2027, após verificação formal e auditorias. Essa não é uma data de atualização.
- **Assinaturas de dados e de usuários**: Os pesquisadores também planejam substituir os compromissos KZG por compromissos de dados baseados em hash e combinar assinaturas de usuários. Estes podem chegar em atualizações diferentes.

**O que significa "primeiro semestre de 2027"?** É a [meta que a Ethlabs definiu](https://pq.ethereum.org/plan/) para a transição pós-quântica do Ethereum. Não é uma garantia de que todas as partes da rede serão resistentes a computadores quânticos até lá, e não é um prazo para os usuários de carteiras. Carteiras e aplicativos adotarão os novos métodos gradualmente, dependendo de quando cada um adicionar suporte.

## O que os usuários precisam fazer? {#what-users-need-to-do}

**A maioria dos detentores não precisa fazer nada hoje.** Continue usando sua carteira normalmente. Novas formas de proteger uma conta estão planejadas, mas o suporte variará de acordo com a carteira. Acompanhe os anúncios oficiais da sua carteira para descobrir o que ela suportará e quando.

Se você possui uma quantidade significativa de ETH ou guarda chaves para outras pessoas, verifique as orientações mais recentes abaixo antes de alterar sua configuração. Tenha cuidado com qualquer coisa vendida como algo que torna sua conta segura contra computadores quânticos agora.

**Nunca compartilhe sua frase de recuperação** com ninguém que diga que pode tornar sua carteira segura contra computadores quânticos. Isso é um golpe. Ignore qualquer pessoa que peça para você "migrar" ou "registrar" as chaves da sua carteira, ou para enviar seu ETH para algum lugar para atualizá-lo.

<Card size="lg" title="Acompanhe o trabalho pós-quântico do Ethereum" description="pq.ethereum.org acompanha o plano, o progresso e a pesquisa, com guias para detentores, desenvolvedores, stakers e equipes de infraestrutura." ctaLabel="Veja o que isso significa para você" href="https://pq.ethereum.org/for-you/" />

### Se você opera um validador {#validators}

Há atualizações de clientes para instalar antes de 7 de janeiro e 26 de janeiro de 2027: [verifique o aviso para validadores](/staking/#validator-notice).

O registro de chaves pós-quânticas ainda não está ativo, então não há nada para registrar hoje. Sob o rascunho atual da Izar, um validador precisaria de uma chave registrada ou de uma consolidação válida para permanecer ativo. [Veja quem registra uma chave e o que ainda está em aberto](/roadmap/hegota/#registration).

### Se você desenvolve no Ethereum {#developers}

- **Audite todos os lugares onde seus contratos verificam assinaturas**, incluindo `ecrecover`, permissões (permits) e verificadores personalizados. A [EIP-8151](https://eips.ethereum.org/EIPS/eip-8151), planejada para a Bogotá, muda como `ecrecover` trata contas migradas e quanto custa, então não encaminhe um valor fixo de 3.000 de gás. Ela não cobre verificadores de assinaturas personalizados, que você precisa revisar separadamente.
- **Teste permissões de tokens (EIP-2612) e autorizações de transferência (EIP-3009)** em contas migradas.
- **Se seus contratos usam `SELFDESTRUCT`**, verifique a [regra planejada para a Bogotá](/roadmap/hegota/#selfdestruct). Sob o rascunho da EIP-8141, uma conta que envia uma transação de quadro (frame transaction) e se destrói manteria seu nonce, código e armazenamento, enquanto seu saldo ainda é transferido. Outros usos continuariam funcionando como hoje.

[Orientação completa para desenvolvedores e equipes de infraestrutura](https://pq.ethereum.org/for-you/)

## Equívocos comuns {#misconceptions}

- **"Computadores quânticos já podem roubar cripto."** Nenhum computador quântico demonstrado publicamente pode quebrar as assinaturas que protegem as contas do Ethereum.
- **"Computadores quânticos quebrarão todo o Ethereum."** Apenas parte de sua criptografia está em risco. Não se sabe se as funções de hash que os novos métodos do Ethereum usam podem ser quebradas por computadores quânticos.
- **"Todos devem trocar de carteira até o primeiro semestre de 2027."** Não. Essa é a [meta da Ethlabs para a transição da rede](https://pq.ethereum.org/plan/), não um prazo para que carteiras, aplicativos ou usuários façam a transição. [A maioria dos detentores não precisa agir hoje](https://pq.ethereum.org/for-you/).
- **"Preciso comprar uma carteira ou token seguro contra computadores quânticos."** Não há nada que você precise comprar. Desconfie de qualquer pessoa que esteja vendendo um.
- **"Terei que mover todos os meus tokens para um novo endereço."** Não necessariamente. As transações de quadro (frame transactions) visam permitir que contas existentes mudem a forma como são protegidas. Algumas opções, como certas contas inteligentes, usam um novo endereço, então verifique o que sua carteira suporta.

## Perguntas frequentes {#faq}

<ExpandableCard title="O que acontece com as carteiras inativas?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

Esta ainda é uma questão em aberto. Algumas contas não são usadas há anos. Seus proprietários podem não saber que precisam mudar ou podem ter perdido o acesso. A comunidade Ethereum ainda não concordou sobre como lidar com elas. Se você ainda controla uma conta inativa, poderá mudá-la assim que os novos métodos estiverem disponíveis e sua carteira os suportar.

</ExpandableCard>

<ExpandableCard title="Algumas contas estão mais expostas do que outras?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

Sim. Um futuro computador quântico precisaria da chave pública de uma conta para atacá-la, e nem toda conta revelou uma.

Receber ETH não revela a chave pública de uma conta comum do Ethereum. Apenas seu endereço é visível. Enviar uma transação revela a chave pública onchain. Algumas assinaturas offchain, como fazer login em um aplicativo ou aprovar uma permissão de token, também podem revelá-la a quem vir a assinatura, mesmo que a conta nunca tenha enviado uma transação.

Apenas contas cujas chaves públicas nunca foram reveladas têm essa proteção extra. Não é uma solução permanente, porque usar a conta revela a chave.

</ExpandableCard>

<ExpandableCard title="Como saberei quando mudar?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

Acompanhe os anúncios oficiais da sua carteira. O suporte variará, e nem toda carteira o adicionará ao mesmo tempo. Você também pode [acompanhar o progresso e as orientações mais recentes em pq.ethereum.org](https://pq.ethereum.org/for-you/). Desconfie de mensagens inesperadas que o incentivem a agir rapidamente.

</ExpandableCard>

<ExpandableCard title="A EIP-7702 torna minha conta segura contra computadores quânticos?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

Não por si só. Uma delegação da EIP-7702 adiciona código de contrato inteligente à sua conta, mas sua chave original ainda a controla. Uma conta segura contra computadores quânticos precisa de um novo tipo de assinatura e de uma maneira de aposentar a chave antiga.

</ExpandableCard>

<ExpandableCard title="E quanto aos fundos em aplicativos DeFi, pontes ou redes de camada 2?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

Mudar sua conta protege o que essa conta controla. Aplicativos, pontes e redes de camada 2 têm sua própria segurança e a atualizarão separadamente. Acompanhe os anúncios de cada projeto para saber seus planos.

</ExpandableCard>

## Leitura adicional {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_: planos, progresso e pesquisa sobre o trabalho pós-quântico do Ethereum
- [Rastreador de transição PQAI](https://forkcast.org/pqai/) - _Forkcast_: status de atualizações e propostas
- [PQAI #0: Preparando o Ethereum para um mundo pós-quântico e pós-IA](https://blog.ethereum.org/2026/11/23/pqai-0) - _Fundação Ethereum_: por que o trabalho está acontecendo agora
- [Preparando o Ethereum para IA avançada](/roadmap/security/ai-resilience/): como o Ethereum está fortalecendo seu software e criptografia contra os avanços da IA
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_: estimativas do computador quântico necessário para quebrar as assinaturas de hoje
