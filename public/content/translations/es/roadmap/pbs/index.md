---
title: Separación proponente-constructor
description: "Aprende cómo y por qué los validadores de Ethereum separan la construcción de bloques de la propuesta de bloques, y cómo la PBS consagrada (ePBS) integra esto en el protocolo."
lang: es
template: roadmap
---

En [Ethereum](/), se selecciona un validador para proponer un bloque en cada slot. Un proponente puede construir el bloque localmente u obtener uno de un constructor especializado. Esta división se llama **separación proponente-constructor (PBS)**. En la Red principal hoy en día, los validadores pueden usar [MEV-Boost](https://github.com/flashbots/mev-boost) para recibir ofertas a través de retransmisores fuera del protocolo de Ethereum.

Integrar la PBS en el protocolo (ePBS) es importante por varias razones. En primer lugar, puede funcionar junto con las listas de inclusión para resistir la censura de transacciones a nivel del protocolo. En segundo lugar, evita que los validadores aficionados se vean superados por actores institucionales que pueden optimizar mejor la rentabilidad de su construcción de bloques. En tercer lugar, ayuda a escalar Ethereum al habilitar las actualizaciones de danksharding.

## PBS y resistencia a la censura {#pbs-and-censorship-resistance}

Separar la construcción de bloques de la propuesta de bloques no previene la censura por sí solo. Las listas de inclusión son una forma de dificultar que los constructores omitan transacciones válidas.

Bajo las listas de inclusión aplicadas por la elección de bifurcación ([FOCIL](/roadmap/hegota/#focil), [EIP-7805](https://eips.ethereum.org/EIPS/eip-7805)), un comité de validadores publica listas de transacciones de sus pools de transacciones locales. Los validadores que atestiguan comprueban que el bloque incluya transacciones elegibles de las listas que recibieron a tiempo. FOCIL se propuso para la actualización Hegotá, pero los desarrolladores principales la rechazaron para Hegotá en diciembre de 2026.

Las [mempools encriptadas](https://www.youtube.com/watch?v=fHDjgFcha0M&list=PLpktWkixc1gUqkyc1-iE6TT0RWQTBJELe&index=3) también podrían hacer imposible que los constructores y proponentes sepan qué transacciones están incluyendo en un bloque hasta después de que el bloque ya haya sido difundido.

<ExpandableCard title="¿Qué tipos de censura resuelve PBS?" eventCategory="/roadmap/pbs" eventName="clicked what kinds of censorship does PBS solve?">

Las organizaciones poderosas pueden presionar a los validadores para que censuren transacciones hacia o desde ciertas direcciones. Los validadores ceden a esta presión detectando direcciones en listas negras en su pool de transacciones y omitiéndolas de los bloques que proponen. Después de la PBS, esto ya no será posible porque los proponentes de bloques no sabrán qué transacciones están difundiendo en sus bloques. Podría ser importante para ciertos individuos o aplicaciones cumplir con las reglas de censura, por ejemplo, cuando se convierte en ley en su región. En estos casos, el cumplimiento ocurre a nivel de la aplicación, mientras que el protocolo sigue siendo sin permisos y libre de censura.

</ExpandableCard>

## PBS y MEV {#pbs-and-mev}

El **valor máximo extraíble (MEV)** se refiere a los validadores que maximizan su rentabilidad ordenando favorablemente las transacciones. Ejemplos comunes incluyen el arbitraje de intercambios en exchanges descentralizados (por ejemplo, adelantarse a una gran venta o compra) o identificar oportunidades para liquidar posiciones de finanzas descentralizadas (DeFi). Maximizar el MEV requiere conocimientos técnicos sofisticados y software personalizado añadido a los validadores normales, lo que hace mucho más probable que los operadores institucionales superen a los individuos y validadores aficionados en la extracción de MEV. Esto significa que los retornos del staking probablemente sean mayores con operadores centralizados, creando una fuerza centralizadora que desincentiva el staking en casa.

La PBS resuelve este problema reconfigurando la economía del MEV. En lugar de que el proponente de bloque haga su propia búsqueda de MEV, simplemente elige un bloque de los muchos que le ofrecen los constructores de bloques. Los constructores de bloques podrían haber realizado una extracción sofisticada de MEV, pero la recompensa por ello va al proponente de bloque. Esto significa que incluso si un pequeño grupo de constructores de bloques especializados domina la extracción de MEV, la recompensa por ello podría ir a cualquier validador en la red, incluidos los stakers individuales en casa.

<ExpandableCard title="¿Por qué está bien centralizar la construcción de bloques?" eventCategory="/roadmap/pbs" eventName="clicked why is it OK to centralize block building?">

Los individuos podrían verse incentivados a hacer staking con pools en lugar de hacerlo por su cuenta debido a las mayores recompensas que ofrecen las estrategias sofisticadas de MEV. Separar la construcción de bloques de la propuesta de bloques significa que el MEV extraído se distribuirá entre más validadores en lugar de centralizarse en el buscador de MEV más efectivo. Al mismo tiempo, permitir que existan constructores de bloques especializados quita la carga de la construcción de bloques a los individuos, y también evita que los individuos roben MEV para sí mismos, mientras maximiza el número de validadores individuales e independientes que pueden comprobar que los bloques son honestos. El concepto importante es la "asimetría probador-verificador", que se refiere a la idea de que la producción centralizada de bloques está bien siempre y cuando haya una red robusta y máximamente descentralizada de validadores capaces de probar que los bloques son honestos. La descentralización es un medio, no un objetivo final: lo que queremos son bloques honestos.
</ExpandableCard>

## PBS y danksharding {#pbs-and-danksharding}

El danksharding es la forma en que Ethereum escalará a >100.000 transacciones por segundo y minimizará las tarifas para los usuarios de rollups. Depende de la PBS porque aumenta la carga de trabajo para los constructores de bloques, quienes tendrán que manejar cantidades mucho mayores de datos de blobs en cada slot. Esto probablemente requerirá constructores especializados que puedan dedicar un hardware bastante sustancial a la tarea. Sin embargo, en la situación actual, la construcción de bloques podría volverse cada vez más centralizada en torno a operadores más sofisticados y poderosos de todos modos debido a la extracción de MEV. La separación proponente-constructor es una forma de aceptar esta realidad y evitar que ejerza una fuerza centralizadora sobre la validación de bloques (la parte importante) o la distribución de las recompensas de staking. Un gran beneficio adicional es que los constructores de bloques especializados también están dispuestos y son capaces de asumir el trabajo de datos adicional que requiere el danksharding.

## Progreso actual {#current-progress}

La separación proponente-constructor consagrada (ePBS, [EIP-7732](https://eips.ethereum.org/EIPS/eip-7732)) integra esta separación en el protocolo. Es una característica principal de la [actualización Glamsterdam](/roadmap/glamsterdam/#epbs). Consulta la [página de Glamsterdam](/roadmap/glamsterdam/) para ver el cronograma actual de la red de prueba y la Red principal.

## Más información {#further-reading}

- [Estado de la investigación: resistencia a la censura bajo la PBS](https://notes.ethereum.org/@vbuterin/pbs_censorship_resistance)
- [Diseños de mercado de tarifas amigables con la PBS](https://ethresear.ch/t/proposer-block-builder-separation-friendly-fee-market-designs/9725)
- [PBS y resistencia a la censura](https://notes.ethereum.org/@fradamt/H1TsYRfJc#Secondary-auctions)
- [Listas de inclusión](https://notes.ethereum.org/@fradamt/forward-inclusion-lists)
- [EIP-7732: Separación proponente-constructor consagrada](https://eips.ethereum.org/EIPS/eip-7732)
- [EIP-7805: Listas de inclusión aplicadas por la elección de bifurcación (FOCIL)](https://eips.ethereum.org/EIPS/eip-7805)
