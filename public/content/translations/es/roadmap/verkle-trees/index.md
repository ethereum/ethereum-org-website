---
title: "Árboles Verkle"
description: "Una descripción de alto nivel de los árboles Verkle y por qué los planes del árbol de estado de Ethereum pasaron a un árbol binario"
lang: es
template: roadmap
summaryPoints:
  - Descubra qué son los árboles Verkle
  - Lea por qué los árboles Verkle se dejaron de lado a favor de un árbol binario
---

Los árboles Verkle (un acrónimo de "compromiso de vector" y "árboles de Merkle") son una estructura de datos que se puede utilizar para actualizar los nodos de [Ethereum](/) para que puedan dejar de almacenar grandes cantidades de datos de estado sin perder la capacidad de validar bloques.

Los árboles Verkle se propusieron como el próximo árbol de estado de Ethereum en la [EIP-6800](https://eips.ethereum.org/EIPS/eip-6800), pero esa propuesta ahora está estancada y se ha dejado de lado a favor de un árbol binario. La propuesta actual es un árbol binario particionado ([EIP-8297](https://eips.ethereum.org/EIPS/eip-8297)), que se basa en un borrador anterior de árbol binario ([EIP-7864](https://eips.ethereum.org/EIPS/eip-7864)). El árbol binario persigue el mismo objetivo de testigos pequeños para clientes sin estado. Esta página explica cómo funcionan los árboles Verkle y por qué la investigación pasó a un árbol binario.

## Ausencia de estado {#statelessness}

Los árboles Verkle se diseñaron como un paso en el camino hacia los clientes de Ethereum sin estado. Los clientes sin estado son aquellos que no tienen que almacenar toda la base de datos de estado para validar los bloques entrantes. En lugar de usar su propia copia local del estado de Ethereum para verificar bloques, los clientes sin estado usan un "testigo" de los datos de estado que llega con el bloque. Un testigo es una colección de piezas individuales de los datos de estado que se requieren para ejecutar un conjunto particular de transacciones, y una prueba criptográfica de que el testigo es realmente parte de los datos completos. El testigo se usa _en lugar_ de la base de datos de estado. Para que esto funcione, los testigos deben ser muy pequeños, de modo que puedan transmitirse de manera segura a través de la red a tiempo para que los validadores los procesen dentro de un slot de 12 segundos. La estructura de datos de estado actual no es adecuada porque los testigos son demasiado grandes. Los árboles Verkle se diseñaron para resolver este problema al permitir testigos pequeños, eliminando una de las principales barreras para los clientes sin estado.

<ExpandableCard title="¿Por qué queremos clientes sin estado?" eventCategory="/roadmap/verkle-trees" eventName="clicked why do we want stateless clients?">

Actualmente, los clientes de Ethereum utilizan una estructura de datos conocida como [trie de Merkle Patricia](/developers/docs/data-structures-and-encoding/patricia-merkle-trie/) para almacenar sus datos de estado. La información sobre las cuentas individuales se almacena en las hojas del trie, y cada nodo de rama, que puede tener hasta 16 hijos, se hashea junto con los hashes de sus hijos, nivel por nivel, hasta que solo queda un único hash. Este hash final se conoce como la "raíz". Para verificar los bloques, los clientes de Ethereum ejecutan todas las transacciones en un bloque y actualizan su trie de estado local. El bloque se considera válido si la raíz del árbol local es idéntica a la proporcionada por el proponente de bloque, porque cualquier diferencia en el cálculo realizado por el proponente de bloque y el nodo validador haría que el hash raíz fuera completamente diferente. El problema con esto es que verificar la cadena de bloques requiere que cada nodo completo mantenga todo el estado de Ethereum, junto con un registro de los cambios recientes para que pueda manejar las reorganizaciones de la cadena. Esto requiere que los clientes tengan acceso a una gran cantidad de espacio en disco, lo que es una barrera para ejecutar nodos completos en hardware barato y de bajo consumo. Una solución a esto es actualizar el trie de estado a una estructura más eficiente (como un árbol Verkle o un árbol binario) que se pueda resumir utilizando un pequeño "testigo" de los datos que se pueda compartir en lugar de los datos de estado completos. Reformatear los datos de estado en una nueva estructura de árbol es un paso previo para pasar a clientes sin estado.

</ExpandableCard>

## ¿Qué es un testigo y por qué los necesitamos? {#what-is-a-witness}

Verificar un bloque significa volver a ejecutar las transacciones contenidas en el bloque, aplicar los cambios al trie de estado de Ethereum y calcular el nuevo hash raíz. Un bloque verificado es aquel cuyo hash raíz de estado calculado es el mismo que el proporcionado con el bloque (porque esto significa que el proponente de bloque realmente hizo el cálculo que dice haber hecho). En los clientes de Ethereum actuales, actualizar el estado requiere acceso a todo el trie de estado, que es una gran estructura de datos que debe almacenarse localmente. Un testigo solo contiene los fragmentos de los datos de estado que se requieren para ejecutar las transacciones en el bloque. Un validador entonces solo puede usar esos fragmentos para verificar que el proponente de bloque ha ejecutado las transacciones del bloque y actualizado el estado correctamente. Sin embargo, esto significa que el testigo debe transferirse entre pares en la red Ethereum lo suficientemente rápido como para ser recibido y procesado por cada nodo de manera segura dentro de un slot de 12 segundos. Si el testigo es demasiado grande, a algunos nodos podría llevarles demasiado tiempo descargarlo y mantenerse al día con la cadena. Esta es una fuerza centralizadora porque significa que solo los nodos con conexiones rápidas a Internet pueden participar en la validación de bloques. Con testigos lo suficientemente pequeños, como los que los árboles Verkle fueron diseñados para producir, un cliente sin estado no necesitaría mantener la base de datos de estado completa en su disco duro. Podría verificar un bloque utilizando el bloque, el testigo de estado que lo acompaña y la raíz de estado verificada previamente. Desafortunadamente, los testigos que se pueden producir a partir del trie de Merkle Patricia hexario actual son demasiado grandes para admitir clientes sin estado.

## ¿Por qué los árboles Verkle permiten testigos más pequeños? {#why-do-verkle-trees-enable-smaller-witnesses}

La estructura del trie de Merkle Patricia hexario actual hace que los tamaños de los testigos sean muy grandes: demasiado grandes para transmitirse de manera segura entre pares dentro de un slot de 12 segundos. Esto se debe a que el testigo es una ruta que conecta los datos, que se encuentran en las hojas, con el hash raíz. Para verificar los datos es necesario tener no solo todos los hashes intermedios que conectan cada hoja con la raíz, sino también todos los nodos "hermanos". Cada nodo en la prueba tiene un hermano con el que se hashea para crear el siguiente hash en el trie. Esto es una gran cantidad de datos. Los árboles Verkle se diseñaron para reducir el tamaño del testigo acortando la distancia entre las hojas del árbol y su raíz y eliminando la necesidad de proporcionar nodos hermanos para verificar el hash raíz. Lo hicieron reemplazando los hashes en un árbol de Merkle con [compromisos vectoriales](https://blog.ethereum.org/2021/12/02/verkle-tree-structure), que hacen que los nodos mucho más anchos sean eficientes. El diseño propuesto en la [EIP-6800](https://eips.ethereum.org/EIPS/eip-6800) utilizaba compromisos de Pedersen, que se basan en curvas elípticas, y una única [prueba múltiple](https://dankradfeist.de/ethereum/2021/06/18/pcs-multiproofs.html) compacta podía cubrir muchos valores accedidos a la vez.

La prueba de apertura es solo una parte de un testigo. Un testigo también contiene los propios valores accedidos y los compromisos a lo largo de sus rutas hacia la raíz, por lo que su tamaño aún crece con la cantidad de estado al que accede un bloque. La EIP-6800 estimó alrededor de 200 bytes por cuenta accedida en el caso promedio, en comparación con cerca de 3 kB para el trie de Merkle Patricia hexario actual, lo que habría hecho que los testigos de los clientes sin estado fueran aceptablemente pequeños.

<ExpandableCard title="¿Exactamente cuánto pueden reducir los árboles Verkle el tamaño del testigo?" eventCategory="/roadmap/verkle-trees" eventName="clicked exactly how much can Verkle trees reduce witness size?">

El tamaño del testigo varía según la cantidad de hojas que incluya. Suponiendo que el testigo cubra 1000 hojas, un testigo para el trie de Merkle Patricia hexario actual sería de aproximadamente 3,5 MB (suponiendo 7 niveles en el trie). Un testigo para los mismos datos en un árbol Verkle (suponiendo 4 niveles en el árbol) sería de aproximadamente 150 kB: **aproximadamente 23 veces más pequeño**. Esta reducción en el tamaño del testigo habría hecho que los testigos de los clientes sin estado fueran aceptablemente pequeños.

</ExpandableCard>

## ¿Cuál es la estructura de un árbol Verkle? {#what-is-the-structure-of-a-verkle-tree}

Los árboles Verkle son pares `(key,value)` donde las claves son elementos de 32 bytes compuestos por un _tallo_ (stem) de 31 bytes y un _sufijo_ de un solo byte. Estas claves se organizan en nodos de _extensión_ y nodos _internos_. Los nodos de extensión representan un solo tallo para 256 hijos con diferentes sufijos. Los nodos internos también tienen 256 hijos, pero pueden ser otros nodos de extensión. La principal diferencia entre el árbol Verkle y la estructura del trie de Merkle Patricia es que el árbol Verkle es mucho más plano, lo que significa que hay menos nodos intermedios que vinculan una hoja a la raíz y, por lo tanto, se requieren menos datos para generar una prueba.

<VerkleTreeDiagram />

[Lea más sobre la estructura de los árboles Verkle](https://blog.ethereum.org/2021/12/02/verkle-tree-structure)

## Progreso actual {#current-progress}

La [EIP-6800](https://eips.ethereum.org/EIPS/eip-6800), la propuesta para mover el estado de Ethereum a un árbol Verkle unificado, ahora está estancada. La propuesta actual del árbol de estado es un árbol binario particionado, especificado en la [EIP-8297](https://eips.ethereum.org/EIPS/eip-8297). Se basa en la [EIP-7864](https://eips.ethereum.org/EIPS/eip-7864), un borrador anterior para un árbol binario unificado. Ambas EIP son borradores.

Las propuestas de árboles binarios dan dos razones principales para alejarse de los árboles Verkle. Los árboles Verkle dependen de la criptografía de curva elíptica que no es segura contra las computadoras cuánticas, por lo que eventualmente tendrían que ser reemplazados, mientras que un árbol binario depende solo de funciones hash. El progreso en los sistemas de prueba también reduce la necesidad de pruebas pequeñas y rápidas de generar que eran la principal ventaja de los árboles Verkle. Debido a que cada nodo en un árbol binario tiene solo dos hijos, sus pruebas también son mucho más pequeñas que las pruebas del trie de Merkle Patricia hexario actual.

En el árbol binario particionado, los datos de la cuenta, el almacenamiento y el código del contrato viven en un solo árbol binario. El espacio de claves se divide en zonas para encabezados de cuentas, código de contrato y almacenamiento, y el código de contrato se divide en pequeños fragmentos almacenados en el árbol. A diferencia de los cambios de gas de testigos de la era Verkle propuestos en la [EIP-4762](https://eips.ethereum.org/EIPS/eip-4762), la EIP-8297 no cambia el programa de gas.

Los equipos de clientes han seguido este cambio. Geth ha eliminado su código de la era Verkle, incluido el árbol binario unificado anterior y los cambios de gas de testigos de la [EIP-4762](https://eips.ethereum.org/EIPS/eip-4762), y ahora tiene una implementación experimental del árbol binario particionado. Una implementación experimental para Erigon está en desarrollo.

Pasar a un nuevo árbol significa convertir todo el estado existente de Ethereum. La [EIP-8347](https://eips.ethereum.org/EIPS/eip-8347) propone una migración fuera de línea: los clientes convierten el estado en un bloque ancla finalizado al nuevo árbol, luego se ponen al día reproduciendo los cambios registrados en las listas de acceso a nivel de bloque ([EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)). Una actualización de red posterior cambiaría la raíz de estado del trie actual al árbol binario.

No se ha programado ninguna actualización de red para este cambio. La propuesta del árbol de estado no figura en la [meta EIP de Hegotá](https://eips.ethereum.org/EIPS/eip-8081).

## Lecturas adicionales {#further-reading}

- [EIP-8297: Árbol binario particionado](https://eips.ethereum.org/EIPS/eip-8297)
- [EIP-8347: Migración de estado fuera de línea al PBT](https://eips.ethereum.org/EIPS/eip-8347)
- [EIP-7864: Estado de Ethereum utilizando un árbol binario unificado](https://eips.ethereum.org/EIPS/eip-7864)
- [Cómo Hegotá puede influir en la hoja de ruta del estado](https://ethresear.ch/t/how-hegota-can-influence-the-state-roadmap/25895)
- [El futuro del estado de Ethereum](https://blog.ethereum.org/2025/12/16/future-of-state)
- ["Completando el círculo: Transición de árboles Verkle a binarios en Ethereum" por Guillaume Ballet en EthCC[8]](https://ethcc.io/archives/completing-the-circle-transitioning-from-verkle-to-binary-trees-in-ethereum)

Verkle (histórico):

- [Árboles Verkle para la ausencia de estado](https://verkle.info/)
- [Dankrad Feist explica los árboles Verkle en PEEPanEIP](https://www.youtube.com/watch?v=RGJOQHzg3UQ)
- [Árboles Verkle para el resto de nosotros](https://web.archive.org/web/20250124132255/https://research.2077.xyz/verkle-trees)
- [Anatomía de una prueba Verkle](https://ihagopian.com/posts/anatomy-of-a-verkle-proof)
- [Guillaume Ballet explica los árboles Verkle en ETHGlobal](https://www.youtube.com/watch?v=f7bEtX3Z57o)
- ["Cómo los árboles Verkle hacen que Ethereum sea ágil y eficiente" por Guillaume Ballet en Devcon 6](https://www.youtube.com/watch?v=Q7rStTKwuYs)
- [Piper Merriam sobre clientes sin estado en ETHDenver 2020](https://www.youtube.com/watch?v=0yiZJNciIJ4)
- [Dankrad Feist explica los árboles Verkle y la ausencia de estado en el podcast Zero Knowledge](https://zeroknowledge.fm/podcast/202/)
- [Vitalik Buterin sobre los árboles Verkle](https://vitalik.eth.limo/general/2021/06/18/verkle.html)
- [Dankrad Feist sobre los árboles Verkle](https://dankradfeist.de/ethereum/2021/06/18/verkle-trie-for-eth1.html)
- [Documentación de la EIP del árbol Verkle](https://notes.ethereum.org/@vbuterin/verkle_tree_eip#Illustration)
- [EIP-6800: Estado de Ethereum utilizando un árbol Verkle unificado](https://eips.ethereum.org/EIPS/eip-6800)
