---
title: "Um guia para ferramentas de segurança de contratos inteligentes"
description: "Uma visão geral de três diferentes técnicas de teste e análise de programas"
author: "Trailofbits"
lang: pt-br
tags: ["Solidity", "contratos inteligentes", "segurança"]
skill: intermediate
breadcrumb: "Ferramentas de segurança"
published: 2020-09-07
source: Building secure contracts
sourceUrl: https://github.com/crytic/building-secure-contracts/tree/master/program-analysis
---

Vamos usar três técnicas distintas de teste e análise de programas:

- **Análise estática com o [Slither](/developers/tutorials/how-to-use-slither-to-find-smart-contract-bugs/).** Todos os caminhos do programa são aproximados e analisados ao mesmo tempo, por meio de diferentes apresentações do programa (por exemplo, grafo de fluxo de controle).
- **Fuzzing com o [Echidna](/developers/tutorials/how-to-use-echidna-to-test-smart-contracts/)** (ou [Medusa](https://github.com/crytic/medusa), um fuzzer mais recente da mesma equipe). O código é executado com uma geração pseudoaleatória de transações. O fuzzer tentará encontrar uma sequência de transações que viole uma determinada propriedade.
- **Execução simbólica com o [hevm](https://hevm.dev/).** Uma técnica de verificação formal, que traduz cada caminho de execução em uma fórmula matemática, sobre a qual restrições podem ser verificadas. O hevm pode executar testes do Foundry simbolicamente, e o Echidna o utiliza para seu [modo de teste](https://github.com/crytic/echidna#testing-modes) `verification`.

Cada técnica tem vantagens e armadilhas, e será útil em [casos específicos](#determining-security-properties):

| Técnica | Ferramenta | Uso | Velocidade | Bugs não detectados | Falsos alarmes |
| ------------------ | --------- | ----------------------------- | ------- | ----------- | ------------ |
| Análise Estática | Slither | CLI e scripts | segundos | moderado | baixo |
| Fuzzing | Echidna | Propriedades em Solidity | minutos | baixo | nenhum |
| Execução Simbólica | hevm | Propriedades e testes em Solidity | horas | nenhum\* | nenhum |

\* se todos os caminhos forem explorados sem tempo limite (timeout)

O **Slither** analisa contratos em segundos, no entanto, a análise estática pode levar a falsos alarmes e será menos adequada para verificações complexas (por exemplo, verificações aritméticas). Execute o Slither via CLI para acesso rápido a detectores integrados ou via API para verificações definidas pelo usuário.

O **Echidna** precisa ser executado por vários minutos e produzirá apenas verdadeiros positivos. O Echidna verifica propriedades de segurança fornecidas pelo usuário, escritas em Solidity. Ele pode não detectar bugs, pois é baseado em exploração aleatória.

A **execução simbólica** com o hevm realiza a análise "mais pesada". Assim como o Echidna, ele verifica propriedades fornecidas pelo usuário. Ele precisará de mais tempo para ser executado, e códigos complexos podem fazer com que ele atinja o tempo limite ou retorne um resultado inconclusivo, mas quando concluído, pode provar a validade de uma propriedade e não relatará falsos alarmes. O [SMTChecker](https://docs.soliditylang.org/en/latest/smtchecker.html) integrado ao compilador Solidity é outra opção de verificação formal para verificar instruções `assert`.

## Fluxo de trabalho sugerido {#suggested-workflow}

Comece com os detectores integrados do Slither para garantir que nenhum bug simples esteja presente agora ou seja introduzido posteriormente. Use o Slither para verificar propriedades relacionadas a herança, dependências de variáveis e problemas estruturais. À medida que a base de código cresce, use o Echidna para testar propriedades mais complexas da máquina de estado. Volte ao Slither para desenvolver verificações personalizadas para proteções indisponíveis no Solidity, como proteção contra a substituição (override) de uma função. Por fim, use a execução simbólica para realizar a verificação direcionada de propriedades críticas de segurança, por exemplo, operações aritméticas.

- Use a CLI do Slither para detectar problemas comuns
- Use o Echidna para testar propriedades de segurança de alto nível do seu contrato
- Use o Slither para escrever verificações estáticas personalizadas
- Use o hevm quando quiser uma garantia aprofundada de propriedades críticas de segurança

**Uma observação sobre testes unitários**. Testes unitários são necessários para criar software de alta qualidade. No entanto, essas técnicas não são as mais adequadas para encontrar falhas de segurança. Eles são normalmente usados para testar comportamentos positivos do código (ou seja, o código funciona conforme o esperado no contexto normal), enquanto as falhas de segurança tendem a residir em casos extremos que os desenvolvedores não consideraram. Em nosso estudo de dezenas de revisões de segurança de contratos inteligentes, [a cobertura de testes unitários não teve efeito sobre o número ou a gravidade das falhas de segurança](https://blog.trailofbits.com/2019/08/08/246-findings-from-our-smart-contract-audits-an-executive-summary/) que encontramos no código de nossos clientes.

## Determinando propriedades de segurança {#determining-security-properties}

Para testar e verificar seu código de forma eficaz, você deve identificar as áreas que precisam de atenção. Como os recursos gastos em segurança são limitados, definir o escopo das partes fracas ou de alto valor da sua base de código é importante para otimizar seu esforço. A modelagem de ameaças pode ajudar. Considere revisar:

- [Avaliações Rápidas de Risco](https://infosec.mozilla.org/guidelines/risk/rapid_risk_assessment.html) (nossa abordagem preferida quando o tempo é curto)
- [Guia para Modelagem de Ameaças de Sistemas Centrados em Dados](https://csrc.nist.gov/pubs/sp/800/154/ipd) (também conhecido como NIST 800-154)
- [Modelagem de ameaças de Shostack](https://www.amazon.com/Threat-Modeling-Designing-Adam-Shostack/dp/1118809998)
- [STRIDE](<https://wikipedia.org/wiki/STRIDE_(security)>) / [DREAD](<https://wikipedia.org/wiki/DREAD_(risk_assessment_model)>)
- [PASTA](https://wikipedia.org/wiki/Threat_model#P.A.S.T.A.)
- [Uso de asserções](https://blog.regehr.org/archives/1091)

### Componentes {#components}

Saber o que você deseja verificar também o ajudará a selecionar a ferramenta certa.

As áreas amplas que são frequentemente relevantes para contratos inteligentes incluem:

- **Máquina de estado.** A maioria dos contratos pode ser representada como uma máquina de estado. Considere verificar se (1) nenhum estado inválido pode ser alcançado, (2) se um estado for válido, ele pode ser alcançado e (3) nenhum estado aprisiona o contrato.

  - O Echidna (ou Medusa) é a ferramenta preferida para testar especificações de máquina de estado. O hevm pode então verificar as transições mais críticas.

- **Controles de acesso.** Se o seu sistema tiver usuários privilegiados (por exemplo, um proprietário, controladores, ...), você deve garantir que (1) cada usuário possa executar apenas as ações autorizadas e (2) nenhum usuário possa bloquear ações de um usuário com mais privilégios.

  - Slither, Echidna e hevm podem verificar os controles de acesso corretos. Por exemplo, o Slither pode verificar se apenas funções na lista de permissões não possuem o modificador onlyOwner. O Echidna e o hevm são úteis para controles de acesso mais complexos, como uma permissão concedida apenas se o contrato atingir um determinado estado.

- **Operações aritméticas.** Verificar a solidez das operações aritméticas é fundamental. Desde o Solidity 0.8.0, a aritmética é [verificada por padrão](https://docs.soliditylang.org/en/latest/control-structures.html#checked-or-unchecked-arithmetic) e reverte em overflow/underflow, mas você ainda deve revisar cada bloco `unchecked` e considerar outras falhas aritméticas, incluindo problemas de arredondamento, perda de precisão e falhas que aprisionam o contrato.

  - A execução simbólica com o hevm é a melhor escolha aqui. O Echidna pode ser usado se a aritmética estiver fora do escopo do solucionador SMT.

- **Correção de herança.** Os contratos em Solidity dependem fortemente de herança múltipla. Erros como uma função de sombreamento (shadowing) sem uma chamada `super` e ordem de linearização c3 mal interpretada podem ser facilmente introduzidos.

  - O Slither é a ferramenta para garantir a detecção desses problemas.

- **Interações externas.** Os contratos interagem entre si, e alguns contratos externos não devem ser confiáveis. Por exemplo, se o seu contrato depende de oráculos externos, ele permanecerá seguro se metade dos oráculos disponíveis for comprometida?

  - O Echidna e o hevm são a melhor escolha para testar interações externas com seus contratos. Use contratos simulados (mocks) para substituir os contratos externos nos quais você não confia.

- **Conformidade com padrões.** Os padrões do Ethereum (por exemplo, ERC-20) têm um histórico de falhas em seu design. Esteja ciente das limitações do padrão no qual você está construindo.
  - Slither, Echidna e hevm ajudarão você a detectar desvios de um determinado padrão.

### Folha de dicas para seleção de ferramentas {#tool-selection-cheatsheet}

| Componente | Ferramentas | Exemplos |
| ----------------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Máquina de estado | Echidna, hevm | |
| Controle de acesso | Slither, Echidna, hevm | [Exercício 2 do Slither](https://github.com/crytic/slither/blob/master/docs/src/tutorials/exercise2.md), [Exercício 2 do Echidna](https://github.com/crytic/building-secure-contracts/blob/master/program-analysis/echidna/exercises/Exercise-2.md) |
| Operações aritméticas | hevm, Echidna | [Exercício 1 do Echidna](https://github.com/crytic/building-secure-contracts/blob/master/program-analysis/echidna/exercises/Exercise-1.md), [Tutorial de teste do hevm Forge](https://hevm.dev/std-test-tutorial.html) |
| Correção de herança | Slither | [Exercício 1 do Slither](https://github.com/crytic/slither/blob/master/docs/src/tutorials/exercise1.md) |
| Interações externas | Echidna, hevm | |
| Conformidade com padrões | Slither, Echidna, hevm | [`slither-erc`](https://github.com/crytic/slither/wiki/ERC-Conformance) |

Outras áreas precisarão ser verificadas dependendo de seus objetivos, mas essas áreas de foco mais amplas são um bom começo para qualquer sistema de contratos inteligentes.

Nossas auditorias públicas contêm exemplos de propriedades verificadas ou testadas. Considere ler as seções `Automated Testing and Verification` dos seguintes relatórios para revisar propriedades de segurança do mundo real:

- [0x](https://github.com/trailofbits/publications/blob/master/reviews/0x-protocol.pdf)
- [Balancer](https://github.com/trailofbits/publications/blob/master/reviews/BalancerCore.pdf)
