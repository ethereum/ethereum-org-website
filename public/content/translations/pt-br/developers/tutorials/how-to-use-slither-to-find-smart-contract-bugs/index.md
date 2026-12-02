---
title: Como usar o Slither para encontrar bugs em contratos inteligentes
description: Como usar o Slither para encontrar bugs automaticamente em contratos inteligentes
author: Trailofbits
lang: pt-br
tags: ["Solidity", "contratos inteligentes", "segurança", "tes"]
skill: advanced
breadcrumb: Slither
published: 2020-06-09
source: Building secure contracts
sourceUrl: https://github.com/crytic/slither/tree/master/docs/src/tutorials
---

## Como usar o Slither {#how-to-use-slither}

O objetivo deste tutorial é mostrar como usar o Slither para encontrar bugs automaticamente em contratos inteligentes.

- [Instalação](#installation)
- [Uso da linha de comando](#command-line)
- [Introdução à análise estática](#static-analysis): Breve introdução à análise estática
- [API](#api-basics): Descrição da API em Python

## Instalação {#installation}

O Slither requer o Python 3.10 ou posterior. Ele pode ser instalado com o [uv](https://github.com/astral-sh/uv), com o pip dentro de um ambiente virtual ou usando o Docker.

Slither através do uv:

```sh
uv tool install slither-analyzer
```

Slither através do pip, dentro de um ambiente virtual:

```sh
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install slither-analyzer
```

A menos que seu projeto use um [framework de compilação suportado](https://github.com/crytic/crytic-compile), como o Foundry ou o Hardhat, o Slither precisa do compilador Solidity (`solc`). O [solc-select](https://github.com/crytic/solc-select) permite que você instale e alterne entre as versões do compilador. A instalação do pip acima o inclui no ambiente virtual; com o uv, instale-o com `uv tool install solc-select`. Escolha a versão que seus contratos usam, por exemplo:

```sh
solc-select install 0.8.28
solc-select use 0.8.28
```

Slither através do Docker:

```sh
docker pull ghcr.io/trailofbits/eth-security-toolbox:nightly
docker run -it -v "$PWD":/share ghcr.io/trailofbits/eth-security-toolbox:nightly
```

_O último comando executa o [eth-security-toolbox](https://github.com/trailofbits/eth-security-toolbox) em um Docker que tem acesso ao seu diretório atual. Você pode alterar os arquivos do seu host e executar as ferramentas nos arquivos do Docker_

Dentro do Docker, execute:

```sh
cd /share
```

A imagem vem com várias versões do `solc` pré-instaladas. Use `solc-select versions` para listá-las e `solc-select install` e `solc-select use` conforme mostrado acima para alterar as versões.

### Executando um script {#running-a-script}

Para executar um script Python com o Python 3:

```sh
python3 script.py
```

### Linha de comando {#command-line}

**Linha de comando versus scripts definidos pelo usuário.** O Slither vem com um conjunto de detectores predefinidos que encontram muitos bugs comuns. Chamar o Slither a partir da linha de comando executará todos os detectores, sem a necessidade de conhecimento detalhado de análise estática:

```sh
slither project_paths
```

Além dos detectores, o Slither possui recursos de revisão de código por meio de seus [printers](https://github.com/crytic/slither#printers) e [tools](https://github.com/crytic/slither#tools).

## Análise estática {#static-analysis}

Os recursos e o design do framework de análise estática do Slither foram descritos em postagens de blog ([1](https://blog.trailofbits.com/2018/10/19/slither-a-solidity-static-analysis-framework/), [2](https://blog.trailofbits.com/2019/05/27/slither-the-leading-static-analyzer-for-smart-contracts/)) e em um [artigo acadêmico](https://github.com/trailofbits/publications/blob/master/papers/wetseb19.pdf).

A análise estática existe em diferentes formas. Você provavelmente percebe que compiladores como [clang](https://clang-analyzer.llvm.org/) e [gcc](https://lwn.net/Articles/806099/) dependem dessas técnicas de pesquisa, mas ela também sustenta ([Infer](https://fbinfer.com/), [CodeClimate](https://codeclimate.com/), [FindBugs](https://findbugs.sourceforge.net/) e ferramentas baseadas em métodos formais como [Frama-C](https://frama-c.com/) e [Polyspace](https://www.mathworks.com/products/polyspace.html).

Não revisaremos exaustivamente as técnicas de análise estática e pesquisas aqui. Em vez disso, focaremos no que é necessário para entender como o Slither funciona, para que você possa usá-lo de forma mais eficaz para encontrar bugs e entender o código.

- [Representação de código](#code-representation)
- [Análise de código](#analysis)
- [Representação intermediária](#intermediate-representation)

### Representação de código {#code-representation}

Em contraste com uma análise dinâmica, que raciocina sobre um único caminho de execução, a análise estática raciocina sobre todos os caminhos de uma só vez. Para fazer isso, ela depende de uma representação de código diferente. As duas mais comuns são a árvore de sintaxe abstrata (AST) e o grafo de fluxo de controle (CFG).

### Árvores de Sintaxe Abstrata (AST) {#abstract-syntax-trees-ast}

As ASTs são usadas toda vez que o compilador analisa o código. É provavelmente a estrutura mais básica sobre a qual a análise estática pode ser realizada.

Em resumo, uma AST é uma árvore estruturada onde, geralmente, cada folha contém uma variável ou uma constante e os nós internos são operandos ou operações de fluxo de controle. Considere o seguinte código:

```solidity
function safeAdd(uint a, uint b) pure internal returns(uint){
    if(a + b <= a){
        revert();
    }
    return a + b;
}
```

A AST correspondente é mostrada em:

![AST](./ast.png)

O Slither usa a AST exportada pelo solc.

Embora simples de construir, a AST é uma estrutura aninhada. Às vezes, essa não é a mais simples de analisar. Por exemplo, para identificar as operações usadas pela expressão `a + b <= a`, você deve primeiro analisar `<=` e depois `+`. Uma abordagem comum é usar o chamado padrão visitor (visitante), que navega pela árvore recursivamente. O Slither contém um visitor genérico em [`ExpressionVisitor`](https://github.com/crytic/slither/blob/master/slither/visitors/expression/expression.py).

O código a seguir usa `ExpressionVisitor` para detectar se a expressão contém uma adição:

```python
from slither.visitors.expression.expression import ExpressionVisitor
from slither.core.expressions.binary_operation import BinaryOperationType

class HasAddition(ExpressionVisitor):

    def __init__(self, expression):
        # Deve ser definido antes de super().__init__(), que visita a expressão
        self._result = False
        super().__init__(expression)

    def result(self):
        return self._result

    def _post_binary_operation(self, expression):
        if expression.type == BinaryOperationType.ADDITION:
            self._result = True

visitor = HasAddition(expression) # expression é a expressão a ser testada
print(f'The expression {expression} has a addition: {visitor.result()}')
```

### Grafo de Fluxo de Controle (CFG) {#control-flow-graph-cfg}

A segunda representação de código mais comum é o grafo de fluxo de controle (CFG). Como o nome sugere, é uma representação baseada em grafos que expõe todos os caminhos de execução. Cada nó contém uma ou várias instruções. As arestas no grafo representam as operações de fluxo de controle (if/then/else, loop, etc). O CFG do nosso exemplo anterior é:

![CFG](./cfg.png)

O CFG é a representação sobre a qual a maioria das análises é construída.

Muitas outras representações de código existem. Cada representação tem vantagens e desvantagens de acordo com a análise que você deseja realizar.

### Análise {#analysis}

O tipo mais simples de análises que você pode realizar com o Slither são as análises sintáticas.

### Análise de sintaxe {#syntax-analysis}

O Slither pode navegar pelos diferentes componentes do código e sua representação para encontrar inconsistências e falhas usando uma abordagem semelhante à correspondência de padrões (pattern matching).

Por exemplo, os seguintes detectores procuram problemas relacionados à sintaxe:

- [Sombreamento de variável de estado](https://github.com/crytic/slither/wiki/Detector-Documentation#state-variable-shadowing): itera sobre todas as variáveis de estado e verifica se alguma sombreia uma variável de um contrato herdado ([state.py#L51-L62](https://github.com/crytic/slither/blob/0441338e055ab7151b30ca69258561a5a793f8ba/slither/detectors/shadowing/state.py#L51-L62))

- [Interface ERC-20 incorreta](https://github.com/crytic/slither/wiki/Detector-Documentation#incorrect-erc20-interface): procura por assinaturas de função ERC-20 incorretas ([incorrect_erc20_interface.py#L34-L55](https://github.com/crytic/slither/blob/0441338e055ab7151b30ca69258561a5a793f8ba/slither/detectors/erc/incorrect_erc20_interface.py#L34-L55))

### Análise semântica {#semantic-analysis}

Em contraste com a análise de sintaxe, uma análise semântica irá mais fundo e analisará o "significado" do código. Esta família inclui alguns tipos amplos de análises. Elas levam a resultados mais poderosos e úteis, mas também são mais complexas de escrever.

As análises semânticas são usadas para as detecções de vulnerabilidades mais avançadas.

#### Análise de dependência de dados {#fixed-point-computation}

Diz-se que uma variável `variable_a` é dependente de dados de `variable_b` se houver um caminho para o qual o valor de `variable_a` seja influenciado por `variable_b`.

No código a seguir, `variable_a` é dependente de `variable_b`:

```solidity
// ...
variable_a = variable_b + 1;
```

O Slither vem com recursos integrados de [dependência de dados](https://github.com/crytic/slither/wiki/data-dependency), graças à sua representação intermediária (discutida em uma seção posterior).

Um exemplo de uso de dependência de dados pode ser encontrado no [detector de igualdade estrita perigosa](https://github.com/crytic/slither/wiki/Detector-Documentation#dangerous-strict-equalities). Aqui, o Slither procurará por comparação de igualdade estrita com um valor perigoso ([incorrect_strict_equality.py#L86-L87](https://github.com/crytic/slither/blob/6d86220a53603476f9567c3358524ea4db07fb25/slither/detectors/statements/incorrect_strict_equality.py#L86-L87)) e informará ao usuário que ele deve usar `>=` ou `<=` em vez de `==`, para evitar que um invasor prenda o contrato. Entre outros, o detector considerará como perigoso o valor de retorno de uma chamada para `balanceOf(address)` ([incorrect_strict_equality.py#L63-L64](https://github.com/crytic/slither/blob/6d86220a53603476f9567c3358524ea4db07fb25/slither/detectors/statements/incorrect_strict_equality.py#L63-L64)) e usará o mecanismo de dependência de dados para rastrear seu uso.

#### Computação de ponto fixo {#fixed-point-computation-2}

Se a sua análise navegar pelo CFG e seguir as arestas, é provável que você veja nós já visitados. Por exemplo, se um loop for apresentado conforme mostrado abaixo:

```solidity
for(uint i; i < range; ++i){
    variable_a += 1;
}
```

Sua análise precisará saber quando parar. Existem duas estratégias principais aqui: (1) iterar em cada nó um número finito de vezes, (2) calcular o chamado _ponto fixo_ (fixpoint). Um ponto fixo significa basicamente que a análise deste nó não fornece nenhuma informação significativa.

Um exemplo de ponto fixo usado pode ser encontrado nos detectores de reentrada: o Slither explora os nós e procura por chamadas externas, gravação e leitura no armazenamento. Uma vez que atinge um ponto fixo ([reentrancy.py#L312-L319](https://github.com/crytic/slither/blob/eef5df948b8992eff85786b6b0bb4a193933e2c9/slither/detectors/reentrancy/reentrancy.py#L312-L319)), ele interrompe a exploração e analisa os resultados para ver se uma reentrada está presente, por meio de diferentes padrões de reentrada ([reentrancy_benign.py](https://github.com/crytic/slither/blob/b275bcc824b1b932310cf03b6bfb1a1fef0ebae1/slither/detectors/reentrancy/reentrancy_benign.py), [reentrancy_read_before_write.py](https://github.com/crytic/slither/blob/b275bcc824b1b932310cf03b6bfb1a1fef0ebae1/slither/detectors/reentrancy/reentrancy_read_before_write.py), [reentrancy_eth.py](https://github.com/crytic/slither/blob/b275bcc824b1b932310cf03b6bfb1a1fef0ebae1/slither/detectors/reentrancy/reentrancy_eth.py)).

Escrever análises usando computação de ponto fixo eficiente requer um bom entendimento de como a análise propaga suas informações.

### Representação intermediária {#intermediate-representation}

Uma representação intermediária (IR) é uma linguagem destinada a ser mais favorável à análise estática do que a original. O Slither traduz Solidity para sua própria IR: [SlithIR](https://github.com/crytic/slither/wiki/SlithIR).

Entender o SlithIR não é necessário se você quiser apenas escrever verificações básicas. No entanto, será útil se você planeja escrever análises semânticas avançadas. Os printers [SlithIR](https://github.com/crytic/slither/wiki/Printer-documentation#slithir) e [SSA](https://github.com/crytic/slither/wiki/Printer-documentation#slithir-ssa) ajudarão você a entender como o código é traduzido.

## Noções básicas da API {#api-basics}

O Slither possui uma API que permite explorar atributos básicos do contrato e de suas funções.

Para carregar uma base de código:

```python
from slither import Slither
slither = Slither('/path/to/project')

```

### Explorando contratos e funções {#exploring-contracts-and-functions}

Um objeto `Slither` possui:

- `contracts (list(Contract)`: lista de contratos
- `contracts_derived (list(Contract)`: lista de contratos que não são herdados por outro contrato (subconjunto de contratos)
- `get_contract_from_name (str)`: Retorna uma lista dos contratos com esse nome (use `[0]` para o primeiro)

Um objeto `Contract` possui:

- `name (str)`: Nome do contrato
- `functions (list(Function))`: Lista de funções
- `modifiers (list(Modifier))`: Lista de funções
- `all_functions_called (list(Function/Modifier))`: Lista de todas as funções internas alcançáveis pelo contrato
- `inheritance (list(Contract))`: Lista de contratos herdados
- `get_function_from_signature (str)`: Retorna uma Function a partir de sua assinatura
- `get_modifier_from_signature (str)`: Retorna um Modifier a partir de sua assinatura
- `get_state_variable_from_name (str)`: Retorna uma StateVariable a partir de seu nome

Um objeto `Function` ou `Modifier` possui:

- `name (str)`: Nome da função
- `contract (contract)`: O contrato onde a função é declarada
- `nodes (list(Node))`: Lista dos nós que compõem o CFG da função/modificador
- `entry_point (Node)`: Ponto de entrada do CFG
- `variables_read (list(Variable))`: Lista de variáveis lidas
- `variables_written (list(Variable))`: Lista de variáveis gravadas
- `state_variables_read (list(StateVariable))`: Lista de variáveis de estado lidas (subconjunto de `variables_read`)
- `state_variables_written (list(StateVariable))`: Lista de variáveis de estado gravadas (subconjunto de `variables_written`)
