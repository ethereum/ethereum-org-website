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
<AlertTitle size="lg">Seu ETH está seguro hoje. A maioria dos detentores não precisa fazer nada ainda.</AlertTitle>
<AlertDescription>

Nenhum computador quântico demonstrado publicamente pode quebrar a criptografia do Ethereum. Máquinas mais poderosas poderiam um dia quebrar parte dela, então o Ethereum está se preparando com bastante antecedência.

A partir de dezembro de 2026, a [meta no plano pós-quântico do Ethereum](https://pq.ethereum.org/plan/) é o primeiro semestre de 2027 para uma camada base do Ethereum pós-quântica. Esta é uma meta para a rede, não um prazo para os usuários de carteiras. Carteiras, aplicativos e usuários farão a transição ao longo do tempo.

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

Uma atualização planejada permitirá que as carteiras adicionem novos tipos de assinaturas, incluindo aquelas resistentes a computadores quânticos. O objetivo é que você mantenha sua conta existente e mude a forma como ela é protegida, em vez de mover cada token para um novo endereço. Adicionar um novo tipo de assinatura não é suficiente por si só: a chave original da conta também deve ser aposentada para que não possa contornar a nova. As mudanças [programadas para a atualização Hegotá](/roadmap/hegota/#other-scheduled-changes) foram projetadas para tornar isso possível. Alguns aplicativos, como protocolos DeFi e pontes, também podem precisar de suas próprias atualizações de segurança.

### Protegendo a rede {#protecting-the-network}

Os validadores mudarão para assinaturas resistentes a computadores quânticos. Elas são muito maiores do que as de hoje, e os validadores assinam votos constantemente. Para manter a rede funcionando sem problemas, os pesquisadores estão construindo uma maneira de combinar muitas assinaturas em uma pequena prova que qualquer pessoa pode verificar.

### Protegendo redes de escalabilidade {#protecting-scaling-networks}

As redes de [camada 2](/layer-2/) publicam dados no Ethereum para que qualquer pessoa possa verificá-los. O método que o Ethereum usa para verificar esses dados, os [compromissos KZG](/roadmap/danksharding/#what-is-kzg), poderia ser quebrado por um computador quântico, então ele será substituído. Cada rede de camada 2 também precisará atualizar seus próprios sistemas, como pontes e chaves de administrador.

## Quando as mudanças acontecerão? {#timeline}

As mudanças chegarão passo a passo, por meio de várias atualizações de rede. As atualizações planejadas ainda podem mudar antes de entrarem no ar.

A partir de dezembro de 2026, o [plano pós-quântico do Ethereum](https://pq.ethereum.org/plan/) estabelece as seguintes etapas:

- **Agora**: Equipes de pesquisa e de clientes estão testando os novos métodos em redes de teste.
- **Primeiro trimestre de 2027 (favorável)**: A [atualização da rede Hegotá](/roadmap/hegota/) está programada para permitir que as contas optem por assinaturas seguras contra computadores quânticos. A Fundação Ethereum é a favor de lançá-la neste trimestre, mas os desenvolvedores principais não definiram uma data. As carteiras precisarão suportar os novos métodos antes que as pessoas possam usá-los.
- **Assinaturas de validadores (ainda não escolhido)**: A Hegotá está programada para permitir que os validadores registrem chaves resistentes a computadores quânticos junto com as atuais ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)). Registrar uma chave não muda nada por si só, mas cada validador precisará registrar uma antes da mudança. Como os validadores farão a transição e se isso acontecerá na Izar ou em uma atualização posterior, ainda está sendo decidido.
- **Primeiro semestre de 2027 (meta)**: Uma camada base do Ethereum pós-quântica, a meta que a Ethlabs definiu em 8 de dezembro de 2026.
- **Depois disso**: Carteiras, aplicativos e usuários mudam para os novos métodos. Isso levará tempo e não há uma data fixa.

Nenhuma dessas atualizações tem uma data confirmada ainda, e nenhuma é um prazo para os usuários de carteiras.

## O que os usuários precisam fazer? {#what-users-need-to-do}

**A maioria dos detentores não precisa fazer nada hoje.** Continue usando sua carteira normalmente. Quando os novos métodos estiverem prontos, espera-se que os provedores de carteira expliquem como fazer a mudança.

Se você possui uma quantidade significativa de ETH ou guarda chaves para outras pessoas, verifique as orientações mais recentes abaixo antes de alterar sua configuração. Tenha cuidado com qualquer coisa vendida como algo que torna sua conta segura contra computadores quânticos agora.

**Nunca compartilhe sua frase de recuperação** com ninguém que diga que pode tornar sua carteira segura contra computadores quânticos. Isso é um golpe. Ignore qualquer pessoa que peça para você "migrar" ou "registrar" as chaves da sua carteira, ou para enviar seu ETH para algum lugar para atualizá-lo.

<Card size="lg" title="Acompanhe o trabalho pós-quântico do Ethereum" description="pq.ethereum.org acompanha o plano, o progresso e a pesquisa, com guias para detentores, desenvolvedores, stakers e equipes de infraestrutura." ctaLabel="Veja o que isso significa para você" href="https://pq.ethereum.org/for-you/" />

## Equívocos comuns {#misconceptions}

- **"Computadores quânticos já podem roubar cripto."** Nenhum computador quântico demonstrado publicamente pode quebrar as assinaturas que protegem as contas do Ethereum.
- **"Computadores quânticos quebrarão todo o Ethereum."** Apenas parte de sua criptografia está em risco. Não se sabe se as funções de hash que os novos métodos do Ethereum usam podem ser quebradas por computadores quânticos.
- **"Todos devem trocar de carteira até o primeiro semestre de 2027."** Não. O [plano pós-quântico do Ethereum](https://pq.ethereum.org/plan/) define uma meta para a camada base do Ethereum, não um prazo para que todas as carteiras, aplicativos ou usuários façam a transição. [A maioria dos detentores não precisa agir hoje](https://pq.ethereum.org/for-you/).
- **"Preciso comprar uma carteira ou token seguro contra computadores quânticos."** Não há nada que você precise comprar. Desconfie de qualquer pessoa que esteja vendendo um.
- **"Terei que mover todos os meus tokens para um novo endereço."** O plano é permitir que você mantenha sua conta e mude a forma como ela é protegida.

## Perguntas frequentes {#faq}

<ExpandableCard title="O que acontece com as carteiras inativas?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

Esta ainda é uma questão em aberto. Algumas contas não são usadas há anos. Seus proprietários podem não saber que precisam mudar ou podem ter perdido o acesso. A comunidade Ethereum ainda não concordou sobre como lidar com elas. Se você tiver uma conta inativa que ainda controla, poderá mudá-la assim que os novos métodos estiverem disponíveis.

</ExpandableCard>

<ExpandableCard title="Algumas contas estão mais expostas do que outras?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

Sim, um pouco. Quando uma conta envia sua primeira transação, sua chave pública se torna visível onchain. Um futuro computador quântico precisaria dessa chave pública para atacar a conta. Contas que apenas receberam fundos e nunca tiveram uma assinatura publicada onchain (como uma permissão de token) mostram apenas seu endereço, o que oferece uma proteção extra. Essa proteção termina na primeira vez que a conta envia uma transação. Todas as contas ainda devem mudar para os novos métodos assim que estiverem disponíveis.

</ExpandableCard>

<ExpandableCard title="Como saberei quando mudar?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

Espera-se que seu provedor de carteira avise você assim que os novos métodos estiverem disponíveis. Você também pode [acompanhar o progresso e as orientações mais recentes em pq.ethereum.org](https://pq.ethereum.org/for-you/). Desconfie de mensagens inesperadas que o incentivem a agir rapidamente.

</ExpandableCard>

<ExpandableCard title="A EIP-7702 torna minha conta segura contra computadores quânticos?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

Não por si só. Uma delegação da EIP-7702 adiciona código de contrato inteligente à sua conta, mas sua chave original ainda a controla. Uma conta segura contra computadores quânticos precisa de um novo tipo de assinatura e de uma maneira de aposentar a chave antiga.

</ExpandableCard>

<ExpandableCard title="E quanto aos fundos em aplicativos DeFi, pontes ou redes de camada 2?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

Mudar sua conta protege o que essa conta controla. Aplicativos, pontes e redes de camada 2 têm sua própria segurança e a atualizarão separadamente. Acompanhe os anúncios de cada projeto para saber seus planos.

</ExpandableCard>

## Leitura adicional {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_: planos, progresso e pesquisa sobre o trabalho pós-quântico do Ethereum
- [Rastreador de transição PQAI](https://forkcast.org/pqai/) - _Forkcast_: status ao vivo de cada atualização e proposta planejada
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_: por que o trabalho está acontecendo agora
- [Preparando o Ethereum para IA avançada](/roadmap/security/ai-resilience/): como o Ethereum está fortalecendo seu software e criptografia contra os avanços da IA
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_: estimativas do computador quântico necessário para quebrar as assinaturas de hoje
