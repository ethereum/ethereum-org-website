---
title: "Un Ethereum más seguro"
description: "La hoja de ruta de Ethereum refuerza la producción de bloques y la resistencia a la censura hoy en día, al tiempo que prepara el protocolo para las computadoras cuánticas, los avances en IA y décadas de funcionamiento confiable."
lang: es
image: /images/roadmap/roadmap-security.png
alt: "Hoja de ruta de Ethereum"
template: roadmap
summaryPoints:
  - Las actualizaciones de refuerzo a corto plazo, como la separación proponente-constructor consagrada y las listas de inclusión, están en desarrollo activo
  - Los investigadores están preparando la criptografía y el software de Ethereum para las computadoras cuánticas y los avances en IA
  - La simplificación del protocolo elimina la complejidad y reduce la superficie de ataque de Ethereum
---

Ethereum ya es una plataforma de [contratos inteligentes](/glossary/#smart-contract) muy segura y descentralizada. La hoja de ruta tiene como objetivo mantenerlo así durante décadas al **reforzar la red hoy en día mientras se prepara para amenazas que podrían aparecer solo dentro de unos años**. Las actualizaciones a corto plazo se rastrean en [forkcast.org](https://forkcast.org), y el borrador de la hoja de ruta a más largo plazo se publica en [strawmap.org](https://strawmap.org).

<ExpandableCard title="¿Es seguro Ethereum hoy?" eventCategory="/roadmap/security" eventName="clicked is ethereum secure today?">

Sí. Ethereum ha funcionado continuamente desde 2015 sin tiempo de inactividad. Las mejoras en esta página hacen que una red que ya es segura sea más difícil de atacar, censurar o interrumpir.

</ExpandableCard>

## Construcción de bloques sin necesidad de confianza {#trustless-block-building}

La mayoría de los bloques de Ethereum en la actualidad se ensamblan a través de una división del trabajo: constructores especializados construyen el bloque más valioso que pueden, y el [validador](/glossary/#validator) al que le toca el turno propone la mejor oferta. Esto evita que la construcción profesional de bloques concentre la [participación](/glossary/#staking) entre los operadores más grandes, pero desde 2022 ha dependido de software fuera del protocolo que la red no puede verificar.

**La separación proponente-constructor consagrada (ePBS, o EIP-7732)** traslada esta división al protocolo, eliminando la necesidad de confiar en los retransmisores (relays), los intermediarios externos que actualmente pasan bloques entre constructores y validadores. ePBS es parte de la actualización [Glamsterdam](/roadmap/glamsterdam/), que ha estado activa en la red de prueba Sepolia desde el 6 de octubre de 2026 y en la [red de prueba Hoodi](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule) desde el 15 de diciembre de 2026. [La activación en la Red principal está programada para el 26 de enero de 2027](https://forkcast.org/upgrade/glamsterdam).

<ButtonLink variant="outline" href="/roadmap/pbs/">Más sobre la separación proponente-constructor</ButtonLink>

## Resistencia a la censura {#censorship-resistance}

Una red resistente a la censura significa que nadie puede impedir que una transacción válida llegue a la cadena. Las **listas de inclusión aplicadas por elección de bifurcación (FOCIL, o EIP-7805)** dan a muchos validadores voz y voto sobre lo que debe incluir un bloque: publican listas de transacciones pendientes que el constructor de bloques está obligado a incluir. Ningún actor individual puede dejar fuera su transacción discretamente.

FOCIL se propuso para [Hegotá](/roadmap/hegota/#focil), la actualización combinada planeada originalmente después de Glamsterdam, pero los desarrolladores principales [la rechazaron para Hegotá el 10 de diciembre de 2026](https://forkcast.org/calls/acdc/193/). Continúa la investigación sobre las mempools cifradas, que ocultarían el contenido de las transacciones en espera hasta que se incluyan de forma segura en un bloque.

## Finalidad más rápida {#faster-finality}

Para los usuarios, la [finalidad](/glossary/#finality) es el momento en que una transacción se vuelve permanente, cuando revertirla requeriría que un atacante controle una enorme cantidad de ETH en staking. Hoy en día, la finalidad tarda unos 15 minutos, y **los investigadores quieren reducir ese tiempo drásticamente**. La investigación ha explorado varios diseños, incluyendo la finalidad de un solo slot, la finalidad de tres slots y Minimmit, un protocolo en el que un bloque puede ser finalizado después de una sola ronda de votación. En septiembre de 2026, el grupo de Protocolo de la EF señaló el ["consenso desacoplado"](https://blog.ethereum.org/2026/09/07/protocol-priorities#fast-finality), que separa la finalidad de la producción de bloques, como su dirección de diseño para una finalidad más rápida. Desde entonces, la seguridad poscuántica ha tomado prioridad: en diciembre de 2026, los desarrolladores principales [descartaron el consenso desacoplado a corto plazo](https://forkcast.org/calls/acdc/193/) y [eligieron un cambio poscuántico provisional en la forma en que votan los validadores](https://forkcast.org/calls/acdc/194/) como la característica principal de la próxima actualización Izar. La finalidad en segundos sigue siendo un objetivo a largo plazo en el [strawmap](https://strawmap.org/), y no se ha programado ninguna actualización para acelerar la finalidad.

Como precaución contra las firmas de validadores falsificadas, está programado que las penalizaciones automáticas (recortes) para los validadores que firmen votos conflictivos se pausen en la Red principal desde el 7 de enero de 2027 hasta que la [actualización Izar](/roadmap/security/quantum-resistance/#timeline) traslade a los validadores a firmas seguras contra la computación cuántica ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)). La cantidad de ETH en staking necesaria para finalizar bloques conflictivos no cambia. Los validadores aún pueden perder su participación por proponer dos bloques diferentes para el mismo slot, y la comunidad aún puede penalizar a un atacante a través de una actualización coordinada si así lo acuerda. [Los validadores deben actualizar sus clientes](/staking/#validator-notice) antes del 7 de enero de 2027.

<ButtonLink variant="outline" href="/roadmap/single-slot-finality/">Más sobre la investigación de finalidad más rápida</ButtonLink>

## Validadores resilientes {#resilient-validators}

Un validador suele ser una máquina que posee una clave de firma. La **tecnología de validador distribuido (DVT)** reemplaza esa única máquina con un comité de máquinas que comparten la clave y firman juntas, de modo que si una computadora falla o se roba una clave, no hace caer al validador. DVT está activa en producción y es utilizada por operadores de staking a gran escala. En enero de 2026, Vitalik Buterin propuso una variante simplificada a nivel de protocolo llamada DVT-lite; es una propuesta temprana sin bifurcación programada.

La red también se protege a sí misma a través de la [diversidad de clientes](/developers/docs/nodes-and-clients/client-diversity/): Ethereum se ejecuta en varias implementaciones de software construidas de forma independiente, por lo que un error en un cliente deja al resto de la red en pie.

Dos ideas de investigación anteriores, view-merge y la [elección secreta de líder](/roadmap/secret-leader-election/), ya no son elementos activos de la hoja de ruta.

<ButtonLink variant="outline" href="/staking/dvt/">Más sobre la tecnología de validador distribuido</ButtonLink>

## Resistencia cuántica {#quantum-resistance}

Ethereum utiliza la [criptografía](/glossary/#cryptography) para mantener la red segura y proteger los fondos de los usuarios. Con el tiempo, algunos de estos métodos criptográficos serán **vulnerables a las computadoras cuánticas**, que pueden resolver problemas matemáticos específicos exponencialmente más rápido que las máquinas clásicas.

**Ninguna computadora cuántica puede romper la criptografía de Ethereum hoy en día.** El hardware requerido aún no existe a gran escala. Pero investigaciones recientes sugieren que la brecha se está cerrando más rápido de lo esperado. En marzo de 2026, Google Quantum AI publicó un artículo estimando que romper la criptografía de curva elíptica de 256 bits (el tipo que Ethereum usa para las firmas de cuentas) podría requerir aproximadamente 1,200 cúbits lógicos, unas 20 veces menos que las estimaciones anteriores.

Las transiciones criptográficas tardan años en planificarse y ejecutarse de forma segura, por lo que la preparación se está llevando a cabo ahora, mucho antes de que exista el hardware. Se han identificado cuatro áreas que requieren actualizaciones poscuánticas: firmas de consenso de validadores (BLS), los esquemas de compromiso utilizados para la disponibilidad de datos (KZG), firmas de cuentas (ECDSA) y los sistemas de pruebas de conocimiento cero utilizados por los [rollups](/glossary/#rollups).

La Fundación Ethereum formó un **equipo de Seguridad Poscuántica** dedicado en enero de 2026, y su trabajo se rastrea públicamente en [pq.ethereum.org](https://pq.ethereum.org). El trabajo activo incluye firmas de validadores basadas en hash (leanXMSS) combinadas con una zkVM mínima (leanVM) que agrega de manera eficiente las firmas más grandes seguras contra la computación cuántica, y, a partir de diciembre de 2026, varias redes de prueba poscuánticas.

Las [transacciones de marco (EIP-8141)](https://eips.ethereum.org/EIPS/eip-8141) están [programadas para la actualización planeada de Bogotá](/roadmap/hegota/#frame-transactions). Permitirían a las cuentas elegir cómo verificar las transacciones a través de la [abstracción de cuentas](/roadmap/account-abstraction/) nativa, dando a las billeteras un camino para adoptar firmas seguras contra ataques cuánticos. Ese es un paso, no una migración de toda la red.

Está previsto que los validadores sean los primeros. Con Heze y un complemento de la capa de ejecución, pueden registrar nuevas claves. En Izar, cambiarían a firmas resistentes a ataques cuánticos. Ninguna de las actualizaciones tiene una fecha confirmada. Los cambios opcionales para las cuentas seguirán en Bogotá, en la que los desarrolladores principales están trabajando para finales del primer trimestre o principios del segundo trimestre de 2027. Esa tampoco es una fecha confirmada. [Consulte el cronograma poscuántico completo](/roadmap/security/quantum-resistance/#timeline).

Ethlabs ha establecido un [objetivo de la primera mitad de 2027](https://pq.ethereum.org/plan/) para la transición más amplia. No es una fecha límite para los usuarios de billeteras, y las billeteras, aplicaciones y redes de [capa 2](/layer-2/) adoptarán los nuevos métodos a su propio ritmo.

<ExpandableCard title="¿Pueden las computadoras cuánticas robar mi ETH hoy?" eventCategory="/roadmap/security" eventName="clicked can quantum computers steal my ETH today?">

No. Ninguna computadora cuántica actual puede romper la criptografía de Ethereum. Nadie sabe cuándo existirá una máquina capaz, por lo que Ethereum se está preparando con mucha antelación. Por ahora, la mayoría de los titulares de ETH no necesitan hacer nada debido a la computación cuántica. Se planean nuevas formas de asegurar las cuentas, pero el soporte variará según la billetera, así que siga los anuncios oficiales de su billetera. Si posee una cantidad significativa de ETH o posee claves para otros, [consulte la guía poscuántica más reciente sobre qué hacer ahora](https://pq.ethereum.org/for-you/).

</ExpandableCard>

<ButtonLink variant="outline" href="/roadmap/security/quantum-resistance/">Más sobre la resistencia cuántica</ButtonLink>

## Resiliencia ante la IA {#ai-resilience}

Los modelos de IA ahora encuentran errores en el software de producción más rápido de lo que las personas pueden revisarlos, y están comenzando a mejorar algoritmos de décadas de antigüedad. Eso ejerce presión tanto sobre el software de Ethereum como sobre las matemáticas detrás de su criptografía. A diferencia de un ataque cuántico, un algoritmo mejor no necesitaría nuevos tipos de hardware.

**Ninguna técnica de IA conocida públicamente puede romper las firmas de Ethereum hoy en día.** Pero la Fundación Ethereum ahora trata a la IA como la más urgente de las dos amenazas, y en diciembre de 2026 convirtió la seguridad poscuántica y de IA en la principal prioridad para todo su personal. La respuesta es el refuerzo: un movimiento hacia una criptografía conservadora basada en hash, la verificación formal de los componentes principales y muchos equipos de clientes independientes, para que un error en uno no haga caer la red.

<ButtonLink variant="outline" href="/roadmap/security/ai-resilience/">Más sobre la resiliencia ante la IA</ButtonLink>

## Protocolo más simple y eficiente {#simpler-and-more-efficient-protocol}

La complejidad crea oportunidades para errores y vulnerabilidades. Parte de la hoja de ruta se centra en **simplificar Ethereum y eliminar la deuda técnica** para que el protocolo sea más fácil de mantener, auditar y comprender. Un protocolo más simple también ofrece a los atacantes una menor superficie para explorar.

Implementado hasta ahora:

- **[Pectra (mayo de 2025)](/roadmap/pectra/)**: Introdujo EIP-7702, que permite a las cuentas de propiedad externa delegar en el código de un contrato inteligente, un paso hacia la abstracción de cuentas completa.
- **[Fusaka (diciembre de 2025)](/roadmap/fusaka/)**: Implementó PeerDAS (EIP-7594), que distribuye la carga de trabajo de disponibilidad de datos en toda la red. También aumentó los parámetros de los blobs, expandiendo la capacidad de procesamiento de datos para los rollups.
- **[Dencun (marzo de 2024)](/roadmap/dencun/)**: Introdujo las transacciones de blobs (EIP-4844) para obtener datos de rollups más baratos y restringió `SELFDESTRUCT` (EIP-6780) para eliminar una fuente de complejidad de larga data.
- **[Shapella (abril de 2023)](/staking/withdrawals/)**: Permitió a los validadores retirar ETH en staking (EIP-4895), eliminando una restricción inicial del staking de [prueba de participación](/glossary/#pos).
- **London (agosto de 2021)**: Renovó el sistema de precios del gas con EIP-1559, introduciendo una tarifa base y un mecanismo de quema para lograr costos de transacción más predecibles.

En progreso:

- **[Glamsterdam](/roadmap/glamsterdam/) (activa en Sepolia y Hoodi)**: La actualización incluye ePBS (EIP-7732), listas de acceso a nivel de bloque (EIP-7928) y cambios en los precios del gas. La activación en la Red principal está programada para el 26 de enero de 2027.
- **[Heze, Izar y Bogotá](/roadmap/hegota/#stages) (en planificación)**: Heze y un complemento de la capa de ejecución traen el registro de claves poscuánticas (EIP-8483). Izar traslada a los validadores a firmas poscuánticas. Las transacciones de marco (EIP-8141) siguen en Bogotá. Este trabajo se planeó originalmente como una sola actualización llamada Hegotá. FOCIL (EIP-7805) fue rechazada para Hegotá en diciembre de 2026.
- **En curso**: Los esfuerzos para simplificar la [EVM](/developers/docs/evm/), armonizar las implementaciones de clientes y eliminar gradualmente las características obsoletas continúan en todos los equipos de clientes. El trabajo sobre la [ausencia de estado](/roadmap/statelessness/) (que permite a los participantes verificar la cadena sin almacenar todos sus datos) se está rediseñando en torno a árboles hash binarios seguros contra la computación cuántica, que reemplazarían el diseño anterior del [árbol Verkle](/roadmap/verkle-trees/). El enfoque final aún no se ha confirmado.

## Progreso actual {#current-progress}

A diciembre de 2026:

- **Construcción de bloques y resistencia a la censura**: ePBS y las listas de acceso a nivel de bloque están activas en las redes de prueba Sepolia y Hoodi como parte de Glamsterdam. FOCIL fue rechazada para Hegotá en diciembre de 2026.
- **Finalidad**: La finalidad más rápida ahora viene después del trabajo poscuántico. Los desarrolladores principales descartaron el consenso desacoplado a corto plazo en diciembre de 2026, y no se ha programado ninguna actualización para acelerar la finalidad.
- **Resistencia cuántica**: Continúa el trabajo en las firmas poscuánticas de validadores y las pruebas de consenso. Consulte [cuándo se espera que lleguen los cambios poscuánticos](/roadmap/security/quantum-resistance/#timeline).
- **Simplificación**: Pectra y Fusaka se lanzaron; Glamsterdam y Heze llevan la siguiente ronda de limpiezas.

Ninguna parte de este trabajo está terminada, y todos los plazos son estimaciones que pueden cambiar.

## Lecturas adicionales {#further-reading}

- [Cómo la computación cuántica y la IA podrían cambiar la seguridad digital](/pqai/)
- [Forkcast: Rastreador de actualizaciones de la red Ethereum](https://forkcast.org)
- [Strawmap: un borrador de la hoja de ruta de la capa 1 (L1) de Ethereum](https://strawmap.org) - _EF Architecture_
- [Ethereum poscuántico](https://pq.ethereum.org) - _Fundación Ethereum_
- [Rastreador de la hoja de ruta de Lean Ethereum](https://leanroadmap.org) - _ReamLabs_
- [Prueba de participación y finalidad](/developers/docs/consensus-mechanisms/pos/#finality)
- [La EVM](/developers/docs/evm/)
