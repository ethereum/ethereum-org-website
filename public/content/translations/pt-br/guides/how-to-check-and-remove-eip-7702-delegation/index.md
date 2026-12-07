---
title: "Como verificar e remover uma delegação EIP-7702"
description: "Um guia passo a passo para delegações EIP-7702: verifique se a sua conta Ethereum executa o código de um contrato inteligente, decida se é seguro e remova-o."
lang: pt-br
---

Desde a [atualização Pectra](/roadmap/pectra/) em maio de 2025, uma conta Ethereum comum pode transferir seu comportamento para um [contrato inteligente](/glossary/#smart-contract). Isso é chamado de **delegação EIP-7702**. As carteiras usam isso para recursos úteis, como o processamento em lote de várias ações em uma única transação ou permitir que outra pessoa pague o seu [gás](/glossary/#gas). Mas uma única assinatura também pode dar a um contrato o controle sobre tudo na sua conta.

Este guia mostra como verificar se a sua conta tem uma delegação, como decidir se é uma que você espera e como removê-la.

## O que realmente é uma delegação {#what-a-delegation-is}

Pense nisso como uma procuração. Sua conta mantém seu endereço, seu saldo e sua chave privada, mas sempre que é chamada, ou recebe ETH, ela executa o código do contrato para o qual você delegou.

Vale a pena saber três coisas desde o início:

- **Ela permanece ativa.** Uma delegação não expira. Ela permanece até que você a substitua ou a limpe.
- **Ela pode se aplicar a mais de uma rede.** Algumas delegações são assinadas para funcionar em todas as redes que suportam a EIP-7702, não apenas naquela que você estava usando.
- **Sua chave privada ainda funciona.** Delegar não bloqueia o seu acesso. Sua chave ainda pode substituir ou limpar a delegação, desde que ninguém mais a tenha.

## Passo 1: Verifique sua conta {#step-1-check-your-account}

1. Pesquise seu endereço em um explorador de blocos, como o [Blockscout](https://eth.blockscout.com/) ou o [Etherscan](https://etherscan.io/). O [Revoke.cash](https://revoke.cash/) também lista delegações em várias redes na sua aba "Delegations", mas não pode removê-las.
2. Na página do endereço, procure por uma linha mostrando um endereço delegado ou "EIP-7702". Se estiver lá, sua conta está delegada, e o nome ou endereço mostrado é o contrato que sua conta agora executa.
3. **Repita isso em todas as redes que você usa**, incluindo aquelas onde seu saldo está vazio no momento. Uma delegação lá pode pegar qualquer coisa que você enviar em seguida. Uma delegação em uma rede não aparecerá no explorador de outra rede.

Se não houver delegação, não há nada para remover nessa rede.

Se você preferir não depender dos rótulos de um explorador: o código de uma conta delegada tem 23 bytes de comprimento, `0xef0100` seguido pelo endereço de 20 bytes do contrato para o qual ela delega. Uma conta comum sem delegação não tem nenhum código. Os desenvolvedores podem ler esse código diretamente com o método JSON-RPC [`eth_getCode`](/developers/docs/apis/json-rpc/#eth-getcode).

## Passo 2: Decida se você espera por isso {#step-2-decide-whether-you-expect-it}

Pergunte a si mesmo:

- **Você ativou conscientemente um recurso de "conta inteligente" na sua carteira?** Se sim, sua carteira deve reconhecer o contrato que ela configurou.
- **O explorador o nomeia com o nome da sua carteira?** Os exploradores rotulam contratos de carteiras comuns pelo nome. Um nome que corresponda à sua carteira é um bom sinal. Um contrato sem nome ou não verificado não é. O ethereum.org também mantém uma pequena lista de [implementações conhecidas](/roadmap/pectra/7702/#known-implementations) que foram auditadas.
- **Um site pediu para você assinar isso?** Sob o padrão EIP-7702, os aplicativos não devem pedir que você assine uma delegação, e as carteiras não devem permitir que eles façam isso. Um site pedindo por uma é um sinal de alerta.

Toda delegação precisa da assinatura da sua chave privada. Se você não reconhece o contrato e não o configurou através da sua carteira, ou você assinou algo sem perceber o que era, ou outra pessoa tem a sua chave. **Se você não puder descartar a segunda opção, vá direto para o Passo 4.** Remover a delegação não ajudará enquanto um invasor ainda tiver a sua chave.

## Passo 3: Remova a delegação {#step-3-remove-the-delegation}

Você remove uma delegação assinando uma nova que aponta para o **endereço zero** (`0x0000000000000000000000000000000000000000`). Isso limpa o código da sua conta e a torna uma conta comum novamente.

1. **Use a opção na sua carteira.** Algumas carteiras chamam isso de "remover delegação", "revogar" ou "mudar para uma conta padrão". Se a sua não oferecer isso, pergunte ao provedor da sua carteira. Remova uma delegação apenas de dentro da sua carteira: um site que se oferece para fazer isso pedindo uma assinatura é um golpe.
2. **Não recarregue uma conta comprometida para pagar a taxa.** Um contrato delegado malicioso é executado toda vez que sua conta recebe ETH, então ele pode ser escrito para pegar esse ETH imediatamente. Se a conta não tiver ETH para a taxa e você não puder adicionar um pouco com segurança, trate-a como perdida e vá para o Passo 4.
3. **Confirme se funcionou.** Procure seu endereço novamente. O endereço delegado deve ter sumido.
4. **Repita em todas as redes afetadas.**

## Passo 4: Quando removê-la não é suficiente {#step-4-when-removing-it-isnt-enough}

Remover uma delegação apenas corrige a delegação. Mova seus fundos para uma **nova carteira com uma nova frase de recuperação** se:

- você não se lembra de ter assinado nada que configuraria essa delegação,
- você digitou sua frase de recuperação ou chave privada em qualquer site ou aplicativo,
- os fundos continuam saindo da sua conta depois que a delegação foi removida, ou
- você não consegue remover a delegação.

Em seguida, verifique sua conta antiga para aprovações de token também, usando nosso guia sobre [como revogar o acesso de contratos inteligentes](/guides/how-to-revoke-token-access/).

## Como evitar isso no futuro {#how-to-avoid-this}

- **Nunca assine uma delegação que um site pedir.** Em vez disso, use os próprios recursos de conta inteligente da sua carteira.
- **Leia todas as solicitações de assinatura.** Se a sua carteira mostrar um contrato que você não reconhece, ou disser que você está alterando o código da sua conta, pare.
- **Use uma carteira de hardware para qualquer valor considerável.** As [diretrizes de carteira de hardware](/roadmap/pectra/7702/#hardware-wallet-guidelines) do ethereum.org dizem que as carteiras de hardware não devem expor delegações arbitrárias e devem usar uma lista de contratos delegadores confiáveis.

<br />

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
<div>Quer aprender mais?</div>
<ButtonLink href="/guides/">
Veja nossos outros guias
</ButtonLink>
</AlertContent>
</Alert>

## Perguntas frequentes {#frequently-asked-questions}

### Remover uma delegação custa dinheiro? {#does-removing-a-delegation-cost-money}

Sim, uma pequena taxa de rede, como qualquer transação. Quem envia a transação paga por ela.

### Remover uma delegação afetará meus tokens ou NFTs? {#will-removing-a-delegation-affect-my-assets}

Não. Seus ativos permanecem na sua conta. Você perde apenas os recursos que o contrato delegado estava fornecendo.

### Eu removi a delegação. Ainda preciso revogar as aprovações de token? {#do-i-still-need-to-revoke-approvals}

Possivelmente. Uma delegação e uma aprovação de token são coisas diferentes, então verifique ambas.

### Alguém pode delegar minha conta sem a minha assinatura? {#can-someone-delegate-without-my-signature}

Não. Toda delegação deve ser assinada com a chave privada da sua conta. Se você encontrar uma que não esperava, ou você assinou algo sem perceber o que era, ou a sua chave está exposta.
