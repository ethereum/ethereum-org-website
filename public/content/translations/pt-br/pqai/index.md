---
title: "Como a computação quântica e a IA podem mudar a segurança digital"
metaTitle: "Computação quântica e IA, explicadas com um pagamento"
description: "Acompanhe um pagamento da sua carteira até a rede Ethereum para ver como a computação quântica e a IA apresentam diferentes desafios para a segurança digital."
lang: pt-br
---

Imagine enviar 0,1 ETH para um amigo. Por trás desse simples pagamento, sua carteira prova que você o autorizou e o Ethereum verifica se ele segue as regras.

A computação quântica e a inteligência artificial (IA) podem enfraquecer algumas das premissas de segurança por trás de ambas as etapas. As mesmas questões são importantes para bancos, navegadores e outros serviços digitais.

## Quem autorizou o pagamento? {#authorization}

Sua [carteira](/wallets/) usa uma chave privada para criar uma assinatura digital para a transação. Mude o valor ou o destinatário e a assinatura não corresponderá mais. Outros computadores podem verificá-la sem descobrir sua chave privada.

Para a maioria das contas Ethereum, isso depende de um cálculo que é fácil de fazer em uma direção e extremamente difícil de reverter. Um computador quântico suficientemente poderoso poderia recuperar a chave privada a partir de uma chave pública e usá-la para forjar uma assinatura. A chave pública de uma conta se torna visível assim que ela envia uma transação.

Nenhum computador quântico demonstrado publicamente pode fazer isso com contas Ethereum hoje. A Fundação Ethereum também espera que a IA melhore os métodos usados para atacar a criptografia, mas nenhuma técnica de IA conhecida quebra as assinaturas do Ethereum hoje. Desenvolver e testar novos métodos de assinatura leva tempo, e é por isso que o trabalho já começou.

## O software seguiu as regras? {#software}

Suponha que um aplicativo divida a conta de um jantar. Você aprova um pagamento e um [contrato inteligente](/smart-contracts/) divide o dinheiro entre três amigos. E se um erro de arredondamento deixar algum dinheiro preso no contrato?

Ferramentas de IA podem ajudar as pessoas a procurar erros como esse em milhares de linhas de código. Uma equipe de aplicativo pode testar casos incomuns antes de lançar o software. Um invasor poderia usar ferramentas semelhantes para identificar o mesmo erro em um aplicativo que as pessoas já usam.

Uma assinatura válida diz à rede que você aprovou a transação. Ela não pode dizer se o código faz o que você esperava.

## Por que isso exige coordenação? {#coordination}

Quando sua carteira começa a produzir um novo tipo de assinatura, os computadores que a verificam também precisam entendê-la. Adicionar uma nova assinatura também não é suficiente por si só: a chave original da conta deve ser aposentada para que não possa mais aprovar um pagamento.

É por isso que uma mudança no Ethereum, uma atualização da carteira e uma mudança na sua própria conta podem acontecer em momentos diferentes.

## Saiba mais {#learn-more}

<Grid balanced={2}>

<Card size="lg" title="Computação quântica" description="Alguém poderia forjar a prova de que você aprovou um pagamento?" ctaLabel="Leia sobre resistência quântica" href="/roadmap/security/quantum-resistance/" />

<Card size="lg" title="Inteligência artificial" description="Alguém poderia encontrar um erro no software que processa seu pagamento?" ctaLabel="Leia sobre resiliência à IA" href="/roadmap/security/ai-resilience/" />

</Grid>

Ambos fazem parte do [roteiro de segurança do Ethereum](/roadmap/security/).

## Onde posso acompanhar o trabalho? {#follow}

A maioria dos detentores não tem motivos para mover ETH por causa da computação quântica hoje. Nunca compartilhe sua frase de recuperação com ninguém que ofereça uma atualização e [aprenda a identificar golpes](/security/scams/).

<Card size="lg" title="Acompanhe o trabalho de segurança pós-quântica e de IA do Ethereum" description="Encontre as orientações mais recentes para a sua função, o plano de implementação, pesquisas e respostas para perguntas frequentes em pq.ethereum.org." ctaLabel="Encontre orientações para a sua situação" href="https://pq.ethereum.org/for-you/" />

- [O plano de implementação](https://pq.ethereum.org/plan/)
- [Últimas atualizações](https://pq.ethereum.org/updates/)
- [Perguntas e respostas](https://pq.ethereum.org/faq/)
