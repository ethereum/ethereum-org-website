---
title: Implantando seu primeiro contrato inteligente
description: "Uma introdução à implantação do seu primeiro contrato inteligente em uma blockchain Ethereum simulada no Remix"
author: "jdourlens"
tags: ["contratos inteligentes", "Remix", "Solidity", "implantação"]
skill: beginner
breadcrumb: Implantar primeiro contrato
lang: pt-br
published: 2020-04-03
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

Imagino que você esteja tão animado quanto nós para [implantar](/developers/docs/smart-contracts/deploying/) e interagir com seu primeiro [contrato inteligente](/developers/docs/smart-contracts/) na blockchain Ethereum.

Não se preocupe, como é o nosso primeiro contrato inteligente, nós o implantaremos em uma blockchain simulada que é executada dentro do seu navegador, para que não custe nada para você implantar e brincar o quanto quiser com ele. Não é uma [rede](/developers/docs/networks/) real: nada do que você faz lá é compartilhado com mais ninguém.

## Escrevendo nosso contrato {#writing-our-contract}

O primeiro passo é [visitar o Remix](https://remix.ethereum.org/) e criar um novo arquivo. Na parte superior esquerda da interface do Remix, adicione um novo arquivo e insira o nome de arquivo que você deseja.

![Adicionando um novo arquivo na interface do Remix](./remix.png)

No novo arquivo, colaremos o seguinte código.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Counter {

    // Variável pública do tipo unsigned int para guardar o número de contagens
    uint256 public count = 0;

    // Função que incrementa nosso contador
    function increment() public {
        count += 1;
    }

    // Getter desnecessário para obter o valor da contagem
    function getCount() public view returns (uint256) {
        return count;
    }

}
```

Se você está acostumado a programar, pode adivinhar facilmente o que este programa faz. Aqui está uma explicação linha por linha:

- Linha 4: Definimos um contrato com o nome `Counter`.
- Linha 7: Nosso contrato armazena um número inteiro sem sinal chamado `count` começando em 0.
- Linha 10: A primeira função modificará o estado do contrato e `increment()` nossa variável `count`.
- Linha 15: A segunda função é apenas um getter para poder ler o valor da variável `count` fora do contrato inteligente. Observe que, como definimos nossa variável `count` como pública, isso não é necessário, mas é mostrado como um exemplo.

Isso é tudo para o nosso primeiro contrato inteligente simples. Como você deve saber, ele se parece com uma classe de linguagens de POO (Programação Orientada a Objetos) como Java ou C++. Agora é hora de brincar com nosso contrato.

## Implantando nosso contrato {#deploying-our-contract}

Como escrevemos nosso primeiro contrato inteligente, agora vamos implantá-lo na blockchain para podermos brincar com ele.

[Implantar o contrato inteligente na blockchain](/developers/docs/smart-contracts/deploying/) é, na verdade, apenas enviar uma transação contendo o código do contrato inteligente compilado sem especificar nenhum destinatário.

Primeiro, vamos [compilar o contrato](/developers/docs/smart-contracts/compiling/) clicando no ícone de compilação no lado esquerdo:

![O ícone de compilação na barra de ferramentas do Remix](./remix-compile-button.png)

Em seguida, clique no botão de compilação:

![O botão de compilação no compilador Solidity do Remix](./remix-compile.png)

Você pode optar por selecionar a opção "Auto compile" para que o contrato seja sempre compilado quando você salvar o conteúdo no editor de texto.

Em seguida, navegue até a tela "deploy and run transactions":

![O ícone de implantação na barra de ferramentas do Remix](./remix-deploy.png)

Quando estiver na tela "deploy and run transactions", verifique se o nome do seu contrato aparece e clique em Deploy. Como você pode ver na parte superior do painel, o ambiente atual é "Remix VM" (seguido pelo nome de uma atualização de rede, por exemplo, "Remix VM (Fusaka)"). Isso significa que implantaremos e interagiremos com nosso contrato inteligente em uma blockchain simulada no seu navegador, para podermos testar mais rápido e sem taxas. Para implantar em uma rede real, como uma rede de teste, você escolheria um ambiente diferente, por exemplo, uma carteira de navegador.

![O botão de implantação no compilador Solidity do Remix](./remix-deploy-button.png)

Depois de clicar no botão "Deploy", você verá seu contrato aparecer na parte inferior. Clique na seta à esquerda para expandi-lo e vermos o conteúdo do nosso contrato. Esta é a nossa variável `count`, nossa função `increment()` e o getter `getCount()`.

Se você clicar no botão `count` ou `getCount`, ele recuperará o conteúdo da variável `count` do contrato e o exibirá. Como ainda não chamamos a função `increment`, ele deve exibir 0.

![O botão de função no compilador Solidity do Remix](./remix-function-button.png)

Vamos agora chamar a função `increment` clicando no botão. Você verá logs das transações que são feitas aparecendo na parte inferior da janela. Você verá que os logs são diferentes quando você pressiona o botão para recuperar os dados em vez do botão `increment`. Isso ocorre porque a leitura de dados na blockchain não precisa de nenhuma transação (gravação) ou taxas. Porque apenas modificar o estado da blockchain requer fazer uma transação:

![Um log de transações](./transaction-log.png)

Depois de pressionar o botão de incremento que gerará uma transação para chamar nossa função `increment()`, se clicarmos novamente nos botões count ou getCount, leremos o estado recém-atualizado do nosso contrato inteligente com a variável count sendo maior que 0.

![Estado recém-atualizado do contrato inteligente](./updated-state.png)

No próximo tutorial, abordaremos [como você pode adicionar eventos aos seus contratos inteligentes](/developers/tutorials/logging-events-smart-contracts/). Registrar eventos em log é uma maneira conveniente de depurar seu contrato inteligente e entender o que está acontecendo ao chamar uma função.
