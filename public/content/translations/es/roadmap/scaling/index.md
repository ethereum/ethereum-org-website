---
title: Escalar Ethereum
description: "Los rollups agrupan transacciones fuera de la cadena, lo que reduce los costos para el usuario. Los blobs, añadidos con Proto-Danksharding y ampliados con PeerDAS, hacen que los datos que los rollups publican en Ethereum sean mucho más baratos."
lang: es
image: /images/roadmap/roadmap-transactions.png
alt: "Hoja de ruta de Ethereum"
template: roadmap
---

Ethereum se escala utilizando [capas 2](/layer-2/learn/#how-does-layer-2-work) (también conocidas como rollups), que agrupan transacciones y envían el resultado a Ethereum. Los rollups ya hacen que las transacciones sean más baratas que en la red principal de Ethereum, y es posible optimizarlos aún más para reducir los costos para los usuarios finales. Los rollups también dependen de algunos componentes centralizados que los desarrolladores pueden eliminar a medida que los rollups maduran.

## Abaratar los datos {#making-data-cheaper}

Los rollups recopilan un gran número de transacciones, las ejecutan y envían los resultados a Ethereum. Esto genera una gran cantidad de datos que deben estar disponibles abiertamente para que cualquiera pueda ejecutar las transacciones por sí mismo y verificar que el operador del rollup fue honesto. Si alguien encuentra una discrepancia, puede presentar una impugnación.

### Proto-Danksharding {#proto-danksharding}

Históricamente, los datos de los rollups se han almacenado en Ethereum de forma permanente, lo cual es costoso. Más del 90% del costo de transacción que pagan los usuarios en los rollups se debe a este almacenamiento de datos. Para reducir los costos de transacción, podemos trasladar los datos a un nuevo almacenamiento temporal de 'blobs'. Los blobs son más baratos porque no son permanentes; se eliminan de Ethereum una vez que ya no son necesarios. El almacenamiento a largo plazo de los datos de los rollups se convierte en responsabilidad de las personas que los necesitan, como los operadores de rollups, los intercambios (exchanges), los servicios de indexación, etc. Añadir transacciones de blobs a Ethereum es parte de una actualización conocida como "Proto-Danksharding".

Con Proto-Danksharding, es posible añadir muchos blobs a los bloques de Ethereum. Esto permite otro aumento sustancial (>100x) en la capacidad de procesamiento de Ethereum y una reducción en los costos de transacción.

### Danksharding {#danksharding}

La segunda etapa de la expansión de los datos de los blobs es complicada porque requiere nuevos métodos para comprobar que los datos de los rollups están disponibles en la red y depende de que los [validadores](/glossary/#validator) separen sus responsabilidades de construcción de [bloques](/glossary/#block) y de propuesta de bloques. También requiere una forma de probar criptográficamente que los validadores han verificado pequeños subconjuntos de los datos de los blobs.

Este segundo paso se conoce como ["danksharding"](/roadmap/danksharding/). Una primera forma de [muestreo de disponibilidad de datos (DAS)](/developers/docs/data-availability), que permite a la red confirmar que los datos están disponibles mediante el muestreo aleatorio de unos pocos kilobytes a la vez, se lanzó como [PeerDAS](/roadmap/fusaka/peerdas/) en diciembre de 2025. La [separación proponente-constructor consagrada](/roadmap/pbs/) está programada para Glamsterdam. Esto introduce en el protocolo una separación que ya existe fuera de él a través de MEV-Boost.

<ButtonLink variant="outline-color" href="/roadmap/danksharding/">Más sobre danksharding</ButtonLink>

## Descentralización de los rollups {#decentralizing-rollups}

Los [rollups](/layer-2) ya están escalando Ethereum. Un [rico ecosistema de proyectos de rollups](https://ethbeat.org/layer2s/tvs) está permitiendo a los usuarios realizar transacciones de forma rápida y barata, con una serie de garantías de seguridad. Sin embargo, los rollups se han puesto en marcha utilizando secuenciadores centralizados (computadoras que realizan todo el procesamiento y agregación de transacciones antes de enviarlas a Ethereum). Esto es vulnerable a la censura, porque los operadores del secuenciador pueden ser sancionados, sobornados o comprometidos de alguna otra manera. Al mismo tiempo, los [rollups varían](https://ethbeat.org/layer2s/summary) en la forma en que validan los datos entrantes. La mejor manera es que los "probadores" (provers) envíen [pruebas de fraude](/glossary/#fraud-proof) o pruebas de validez, pero no todos los rollups han llegado a ese punto todavía. Incluso aquellos rollups que sí utilizan pruebas de validez/fraude emplean un pequeño grupo de probadores conocidos. Por lo tanto, el siguiente paso crítico para escalar Ethereum es distribuir la responsabilidad de ejecutar secuenciadores y probadores entre más personas.

<ButtonLink variant="outline-color" href="/developers/docs/scaling/">Más sobre los rollups</ButtonLink>

## Escalar la red principal de Ethereum con zkEVM {#zkevm}

Los rollups no son el único camino para escalar. Hoy en día, cada [validador](/glossary/#validator) vuelve a ejecutar cada transacción en cada bloque, lo que limita cuánto puede procesar la red principal de Ethereum sin aumentar los requisitos de hardware. Con una zkEVM, un único probador ejecuta el bloque y genera una [prueba de conocimiento cero](/zero-knowledge-proofs/) de que la ejecución fue correcta, y los validadores verifican esa prueba en su lugar. Verificar una prueba es mucho más barato que volver a ejecutar, por lo que la Red principal puede procesar más transacciones sin obligar a los validadores a usar hardware costoso.

<ButtonLink variant="outline" href="/roadmap/zkevm/">Más sobre zkEVM</ButtonLink>

## Progreso actual {#current-progress}

Proto-Danksharding se implementó con éxito como parte de la actualización de la red Cancun-Deneb ("Dencun") en marzo de 2024. Desde su implementación, los rollups han comenzado a utilizar el almacenamiento de blobs, lo que ha resultado en una reducción de los costos de transacción para los usuarios y millones de transacciones procesadas en blobs.

PeerDAS, una primera forma de DAS (muestreo de disponibilidad de datos), se lanzó con la actualización Fusaka el 3 de diciembre de 2025. Dos bifurcaciones de solo parámetros de blobs (BPO) aumentaron luego la capacidad de los blobs: BPO1 el 9 de diciembre de 2025 (objetivo 10, máximo 15) y BPO2 el 7 de enero de 2026 (objetivo 14, máximo 21). El trabajo en el danksharding completo continúa, y la PBS (separación proponente-constructor) consagrada está programada para la [actualización Glamsterdam](/roadmap/glamsterdam/#epbs). La descentralización de la infraestructura de los rollups es un proceso gradual: hay muchos rollups diferentes que están construyendo sistemas ligeramente distintos y se descentralizarán por completo a diferentes ritmos.

[Más sobre la actualización Dencun de la red y su impacto](/roadmap/dencun/)

<QuizWidget quizKey="scaling" />
