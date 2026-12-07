---
title: "Cómo usar Slither para encontrar errores en contratos inteligentes"
description: "Cómo usar Slither para encontrar errores automáticamente en contratos inteligentes"
author: Trailofbits
lang: es
tags: ["Solidity", "contratos inteligentes", "seguridad", "pruebas"]
skill: advanced
breadcrumb: Slither
published: 2020-06-09
source: Building secure contracts
sourceUrl: https://github.com/crytic/slither/tree/master/docs/src/tutorials
---

## Cómo usar Slither {#how-to-use-slither}

El objetivo de este tutorial es mostrar cómo usar Slither para encontrar errores automáticamente en contratos inteligentes.

- [Instalación](#installation)
- [Uso de la línea de comandos](#command-line)
- [Introducción al análisis estático](#static-analysis): Breve introducción al análisis estático
- [API](#api-basics): Descripción de la API de Python

## Instalación {#installation}

Slither requiere Python 3.10 o posterior. Se puede instalar con [uv](https://github.com/astral-sh/uv), con pip dentro de un entorno virtual o usando Docker.

Slither a través de uv:

```sh
uv tool install slither-analyzer
```

Slither a través de pip, dentro de un entorno virtual:

```sh
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install slither-analyzer
```

A menos que su proyecto utilice un [marco de compilación compatible](https://github.com/crytic/crytic-compile) como Foundry o Hardhat, Slither necesita el compilador de Solidity (`solc`). [solc-select](https://github.com/crytic/solc-select) le permite instalar y cambiar entre versiones del compilador. La instalación de pip anterior lo incluye en el entorno virtual; con uv, instálelo con `uv tool install solc-select`. Elija la versión que usan sus contratos, por ejemplo:

```sh
solc-select install 0.8.28
solc-select use 0.8.28
```

Slither a través de Docker:

```sh
docker pull ghcr.io/trailofbits/eth-security-toolbox:nightly
docker run -it -v "$PWD":/share ghcr.io/trailofbits/eth-security-toolbox:nightly
```

_El último comando ejecuta [eth-security-toolbox](https://github.com/trailofbits/eth-security-toolbox) en un contenedor de Docker que tiene acceso a su directorio actual. Puede cambiar los archivos desde su host y ejecutar las herramientas en los archivos desde Docker_

Dentro de Docker, ejecute:

```sh
cd /share
```

La imagen viene con varias versiones de `solc` preinstaladas. Use `solc-select versions` para enumerarlas, y `solc-select install` y `solc-select use` como se muestra arriba para cambiar de versión.

### Ejecutar un script {#running-a-script}

Para ejecutar un script de Python con Python 3:

```sh
python3 script.py
```

### Línea de comandos {#command-line}

**Línea de comandos frente a scripts definidos por el usuario.** Slither viene con un conjunto de detectores predefinidos que encuentran muchos errores comunes. Llamar a Slither desde la línea de comandos ejecutará todos los detectores, sin necesidad de conocimientos detallados de análisis estático:

```sh
slither project_paths
```

Además de los detectores, Slither tiene capacidades de revisión de código a través de sus [impresoras](https://github.com/crytic/slither#printers) y [herramientas](https://github.com/crytic/slither#tools).

## Análisis estático {#static-analysis}

Las capacidades y el diseño del marco de análisis estático de Slither se han descrito en publicaciones de blog ([1](https://blog.trailofbits.com/2018/10/19/slither-a-solidity-static-analysis-framework/), [2](https://blog.trailofbits.com/2019/05/27/slither-the-leading-static-analyzer-for-smart-contracts/)) y en un [artículo académico](https://github.com/trailofbits/publications/blob/master/papers/wetseb19.pdf).

El análisis estático existe en diferentes variantes. Es muy probable que se dé cuenta de que compiladores como [clang](https://clang-analyzer.llvm.org/) y [gcc](https://lwn.net/Articles/806099/) dependen de estas técnicas de investigación, pero también sustentan a ([Infer](https://fbinfer.com/), [CodeClimate](https://codeclimate.com/), [FindBugs](https://findbugs.sourceforge.net/) y herramientas basadas en métodos formales como [Frama-C](https://frama-c.com/) y [Polyspace](https://www.mathworks.com/products/polyspace.html).

No revisaremos exhaustivamente las técnicas de análisis estático ni a los investigadores aquí. En su lugar, nos centraremos en lo que se necesita para comprender cómo funciona Slither para que pueda usarlo de manera más efectiva para encontrar errores y comprender el código.

- [Representación del código](#code-representation)
- [Análisis de código](#analysis)
- [Representación intermedia](#intermediate-representation)

### Representación del código {#code-representation}

A diferencia de un análisis dinámico, que razona sobre una única ruta de ejecución, el análisis estático razona sobre todas las rutas a la vez. Para hacerlo, se basa en una representación de código diferente. Las dos más comunes son el árbol de sintaxis abstracta (AST) y el grafo de flujo de control (CFG).

### Árboles de sintaxis abstracta (AST) {#abstract-syntax-trees-ast}

Los AST se utilizan cada vez que el compilador analiza el código. Probablemente sea la estructura más básica sobre la cual se puede realizar un análisis estático.

En pocas palabras, un AST es un árbol estructurado donde, por lo general, cada hoja contiene una variable o una constante y los nodos internos son operandos u operaciones de flujo de control. Considere el siguiente código:

```solidity
function safeAdd(uint a, uint b) pure internal returns(uint){
    if(a + b <= a){
        revert();
    }
    return a + b;
}
```

El AST correspondiente se muestra en:

![AST](./ast.png)

Slither utiliza el AST exportado por solc.

Aunque es fácil de construir, el AST es una estructura anidada. A veces, no es lo más sencillo de analizar. Por ejemplo, para identificar las operaciones utilizadas por la expresión `a + b <= a`, primero debe analizar `<=` y luego `+`. Un enfoque común es utilizar el llamado patrón de visitante (visitor pattern), que navega por el árbol de forma recursiva. Slither contiene un visitante genérico en [`ExpressionVisitor`](https://github.com/crytic/slither/blob/master/slither/visitors/expression/expression.py).

El siguiente código utiliza `ExpressionVisitor` para detectar si la expresión contiene una suma:

```python
from slither.visitors.expression.expression import ExpressionVisitor
from slither.core.expressions.binary_operation import BinaryOperationType

class HasAddition(ExpressionVisitor):

    def __init__(self, expression):
        # Debe establecerse antes de super().__init__(), que visita la expresión
        self._result = False
        super().__init__(expression)

    def result(self):
        return self._result

    def _post_binary_operation(self, expression):
        if expression.type == BinaryOperationType.ADDITION:
            self._result = True

visitor = HasAddition(expression) # expression es la expresión a probar
print(f'The expression {expression} has a addition: {visitor.result()}')
```

### Grafo de flujo de control (CFG) {#control-flow-graph-cfg}

La segunda representación de código más común es el grafo de flujo de control (CFG). Como su nombre indica, es una representación basada en grafos que expone todas las rutas de ejecución. Cada nodo contiene una o varias instrucciones. Las aristas en el grafo representan las operaciones de flujo de control (if/then/else, bucles, etc.). El CFG de nuestro ejemplo anterior es:

![CFG](./cfg.png)

El CFG es la representación sobre la cual se construyen la mayoría de los análisis.

Existen muchas otras representaciones de código. Cada representación tiene ventajas y desventajas según el análisis que desee realizar.

### Análisis {#analysis}

El tipo de análisis más simple que puede realizar con Slither son los análisis sintácticos.

### Análisis de sintaxis {#syntax-analysis}

Slither puede navegar a través de los diferentes componentes del código y su representación para encontrar inconsistencias y fallas utilizando un enfoque similar a la coincidencia de patrones.

Por ejemplo, los siguientes detectores buscan problemas relacionados con la sintaxis:

- [Ocultamiento de variables de estado (shadowing)](https://github.com/crytic/slither/wiki/Detector-Documentation#state-variable-shadowing): itera sobre todas las variables de estado y comprueba si alguna oculta una variable de un contrato heredado ([state.py#L51-L62](https://github.com/crytic/slither/blob/0441338e055ab7151b30ca69258561a5a793f8ba/slither/detectors/shadowing/state.py#L51-L62))

- [Interfaz ERC-20 incorrecta](https://github.com/crytic/slither/wiki/Detector-Documentation#incorrect-erc20-interface): busca firmas de funciones ERC-20 incorrectas ([incorrect_erc20_interface.py#L34-L55](https://github.com/crytic/slither/blob/0441338e055ab7151b30ca69258561a5a793f8ba/slither/detectors/erc/incorrect_erc20_interface.py#L34-L55))

### Análisis semántico {#semantic-analysis}

A diferencia del análisis de sintaxis, un análisis semántico profundizará y analizará el "significado" del código. Esta familia incluye algunos tipos amplios de análisis. Conducen a resultados más potentes y útiles, pero también son más complejos de escribir.

Los análisis semánticos se utilizan para las detecciones de vulnerabilidades más avanzadas.

#### Análisis de dependencia de datos {#fixed-point-computation}

Se dice que una variable `variable_a` depende de los datos de `variable_b` si hay una ruta por la cual el valor de `variable_a` está influenciado por `variable_b`.

En el siguiente código, `variable_a` depende de `variable_b`:

```solidity
// ...
variable_a = variable_b + 1;
```

Slither viene con capacidades integradas de [dependencia de datos](https://github.com/crytic/slither/wiki/data-dependency), gracias a su representación intermedia (que se analiza en una sección posterior).

Un ejemplo del uso de la dependencia de datos se puede encontrar en el [detector de igualdad estricta peligrosa](https://github.com/crytic/slither/wiki/Detector-Documentation#dangerous-strict-equalities). Aquí Slither buscará una comparación de igualdad estricta con un valor peligroso ([incorrect_strict_equality.py#L86-L87](https://github.com/crytic/slither/blob/6d86220a53603476f9567c3358524ea4db07fb25/slither/detectors/statements/incorrect_strict_equality.py#L86-L87)), e informará al usuario que debe usar `>=` o `<=` en lugar de `==`, para evitar que un atacante atrape el contrato. Entre otros, el detector considerará como peligroso el valor de retorno de una llamada a `balanceOf(address)` ([incorrect_strict_equality.py#L63-L64](https://github.com/crytic/slither/blob/6d86220a53603476f9567c3358524ea4db07fb25/slither/detectors/statements/incorrect_strict_equality.py#L63-L64)), y utilizará el motor de dependencia de datos para rastrear su uso.

#### Cálculo de punto fijo {#fixed-point-computation-2}

Si su análisis navega a través del CFG y sigue las aristas, es probable que vea nodos ya visitados. Por ejemplo, si se presenta un bucle como se muestra a continuación:

```solidity
for(uint i; i < range; ++i){
    variable_a += 1;
}
```

Su análisis necesitará saber cuándo detenerse. Hay dos estrategias principales aquí: (1) iterar sobre cada nodo un número finito de veces, (2) calcular un llamado _punto fijo_ (fixpoint). Un punto fijo básicamente significa que analizar este nodo no proporciona ninguna información significativa.

Un ejemplo de punto fijo utilizado se puede encontrar en los detectores de reentrada: Slither explora los nodos y busca llamadas externas, escrituras y lecturas en el almacenamiento. Una vez que ha alcanzado un punto fijo ([reentrancy.py#L312-L319](https://github.com/crytic/slither/blob/eef5df948b8992eff85786b6b0bb4a193933e2c9/slither/detectors/reentrancy/reentrancy.py#L312-L319)), detiene la exploración y analiza los resultados para ver si hay una reentrada presente, a través de diferentes patrones de reentrada ([reentrancy_benign.py](https://github.com/crytic/slither/blob/b275bcc824b1b932310cf03b6bfb1a1fef0ebae1/slither/detectors/reentrancy/reentrancy_benign.py), [reentrancy_read_before_write.py](https://github.com/crytic/slither/blob/b275bcc824b1b932310cf03b6bfb1a1fef0ebae1/slither/detectors/reentrancy/reentrancy_read_before_write.py), [reentrancy_eth.py](https://github.com/crytic/slither/blob/b275bcc824b1b932310cf03b6bfb1a1fef0ebae1/slither/detectors/reentrancy/reentrancy_eth.py)).

Escribir análisis utilizando un cálculo de punto fijo eficiente requiere una buena comprensión de cómo el análisis propaga su información.

### Representación intermedia {#intermediate-representation}

Una representación intermedia (IR) es un lenguaje destinado a ser más susceptible al análisis estático que el original. Slither traduce Solidity a su propia IR: [SlithIR](https://github.com/crytic/slither/wiki/SlithIR).

Comprender SlithIR no es necesario si solo desea escribir comprobaciones básicas. Sin embargo, será útil si planea escribir análisis semánticos avanzados. Las impresoras de [SlithIR](https://github.com/crytic/slither/wiki/Printer-documentation#slithir) y [SSA](https://github.com/crytic/slither/wiki/Printer-documentation#slithir-ssa) le ayudarán a comprender cómo se traduce el código.

## Conceptos básicos de la API {#api-basics}

Slither tiene una API que le permite explorar los atributos básicos del contrato y sus funciones.

Para cargar una base de código:

```python
from slither import Slither
slither = Slither('/path/to/project')

```

### Explorar contratos y funciones {#exploring-contracts-and-functions}

Un objeto `Slither` tiene:

- `contracts (list(Contract)`: lista de contratos
- `contracts_derived (list(Contract)`: lista de contratos que no son heredados por otro contrato (subconjunto de contratos)
- `get_contract_from_name (str)`: devuelve una lista de los contratos con ese nombre (use `[0]` para el primero)

Un objeto `Contract` tiene:

- `name (str)`: nombre del contrato
- `functions (list(Function))`: lista de funciones
- `modifiers (list(Modifier))`: lista de funciones
- `all_functions_called (list(Function/Modifier))`: lista de todas las funciones internas accesibles por el contrato
- `inheritance (list(Contract))`: lista de contratos heredados
- `get_function_from_signature (str)`: devuelve una función a partir de su firma
- `get_modifier_from_signature (str)`: devuelve un modificador a partir de su firma
- `get_state_variable_from_name (str)`: devuelve una variable de estado a partir de su nombre

Un objeto `Function` o `Modifier` tiene:

- `name (str)`: nombre de la función
- `contract (contract)`: el contrato donde se declara la función
- `nodes (list(Node))`: lista de los nodos que componen el CFG de la función/modificador
- `entry_point (Node)`: punto de entrada del CFG
- `variables_read (list(Variable))`: lista de variables leídas
- `variables_written (list(Variable))`: lista de variables escritas
- `state_variables_read (list(StateVariable))`: lista de variables de estado leídas (subconjunto de `variables_read`)
- `state_variables_written (list(StateVariable))`: lista de variables de estado escritas (subconjunto de `variables_written`)
