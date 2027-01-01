---
title: Mejorar la experiencia del usuario
description: "Todavía es demasiado complejo usar Ethereum para la mayoría de las personas. Para fomentar la adopción masiva, Ethereum debe reducir drásticamente sus barreras de entrada: los usuarios deben obtener los beneficios del acceso descentralizado, sin permisos y resistente a la censura a Ethereum, pero debe ser tan fluido como usar una aplicación Web2 tradicional."
lang: es
image: /images/roadmap/roadmap-ux.png
alt: "Hoja de ruta de Ethereum"
template: roadmap
---

**El uso de Ethereum debe simplificarse**; desde la gestión de [claves](/glossary/#key) y [billeteras](/glossary/#wallet) hasta el inicio de transacciones. Para facilitar la adopción masiva, Ethereum debe aumentar drásticamente la facilidad de uso, permitiendo a los usuarios experimentar un acceso sin permisos y resistente a la censura a Ethereum con la experiencia fluida de usar aplicaciones [Web2](/glossary/#web2).

## Más allá de las frases semilla {#no-more-seed-phrases}

Las cuentas de Ethereum están protegidas por un par de claves que se utilizan para identificar las cuentas (clave pública) y firmar mensajes (clave privada). Una clave privada es como una contraseña maestra; permite el acceso completo a una cuenta de Ethereum. Esta es una forma diferente de operar para las personas más familiarizadas con los bancos y las aplicaciones Web2 que gestionan las cuentas en nombre del usuario. Para que Ethereum alcance la adopción masiva sin depender de terceros centralizados, debe haber una forma sencilla y fluida para que un usuario asuma la custodia de sus activos y mantenga el control de sus datos sin tener que entender la criptografía de clave pública-privada y la gestión de claves.

La solución a esto es usar billeteras de [contratos inteligentes](/glossary/#smart-contract) para interactuar con Ethereum. Las billeteras de contratos inteligentes crean formas de proteger las cuentas si las claves se pierden o son robadas, oportunidades para una mejor detección y defensa contra el fraude, y permiten que las billeteras obtengan nuevas funcionalidades. Aunque las billeteras de contratos inteligentes existen hoy en día, son difíciles de construir porque el protocolo de Ethereum necesita soportarlas mejor. Este soporte adicional se conoce como abstracción de cuentas.

<ButtonLink variant="outline-color" href="/roadmap/account-abstraction/">Más sobre la abstracción de cuentas</ButtonLink>

Cambiar la forma en que una billetera firma transacciones también plantea una cuestión de diseño. ¿Cómo puede alguien comprobar qué claves siguen controlando su cuenta después de una actualización? Esto es importante cuando las billeteras añaden soporte para [firmas resistentes a ataques cuánticos](/roadmap/security/quantum-resistance/#protecting-accounts).

## Nodos para todos {#nodes-for-everyone}

Los usuarios que ejecutan [nodos](/glossary/#node) no tienen que confiar en terceros para que les proporcionen datos, y pueden interactuar de forma rápida, privada y sin permisos con la [cadena de bloques](/glossary/#blockchain) de Ethereum. Sin embargo, ejecutar un nodo en este momento requiere conocimientos técnicos y un espacio en disco considerable, lo que significa que muchas personas deben confiar en intermediarios en su lugar.

Hay varias actualizaciones que harán que ejecutar nodos sea mucho más fácil y requiera muchos menos recursos. Se espera que el estado de Ethereum pase a una nueva estructura de árbol, propuesta actualmente como un árbol binario particionado en el [EIP-8297](https://eips.ethereum.org/EIPS/eip-8297), que produce pruebas mucho más pequeñas. Además, con la [ausencia de estado](/roadmap/statelessness) o la [caducidad de datos](/roadmap/statelessness/#data-expiry), los nodos de Ethereum no necesitarán almacenar una copia de todos los datos del estado de Ethereum, lo que reducirá drásticamente los requisitos de espacio en el disco duro. Los [nodos ligeros](/developers/docs/nodes-and-clients/light-clients/) ofrecerán muchos de los beneficios de ejecutar un nodo completo, pero pueden ejecutarse fácilmente en teléfonos móviles o dentro de aplicaciones de navegador simples.

<ButtonLink variant="outline" href="/roadmap/statelessness/">Más sobre la ausencia de estado</ButtonLink>

Con estas actualizaciones, las barreras para ejecutar un nodo se reducen prácticamente a cero. Los usuarios se beneficiarán de un acceso seguro y sin permisos a Ethereum sin tener que sacrificar un espacio en disco o CPU notable en su computadora o teléfono móvil, y no tendrán que depender de terceros para obtener datos o acceso a la red cuando usen aplicaciones.

## Progreso actual {#current-progress}

Las billeteras de contratos inteligentes ya están disponibles, pero se requieren más actualizaciones para hacerlas lo más descentralizadas y sin permisos posible. El EIP-4337 es una propuesta madura que no requiere ningún cambio en el protocolo de Ethereum. El contrato inteligente principal requerido para el EIP-4337 se **implementó en marzo de 2023**. El [EIP-7702](/roadmap/pectra/7702/), que permite a las EOA existentes usar código de contratos inteligentes, se lanzó con la actualización Pectra el 7 de mayo de 2025. Las [transacciones de marco](/roadmap/hegota/#frame-transactions) ([EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)), que permiten a una cuenta decidir por sí misma qué cuenta como una transacción válida, están programadas actualmente para la actualización planificada Bogotá.

**La ausencia de estado completa todavía está en fase de investigación** y es probable que falten varios años para su implementación. Hay varios hitos en el camino hacia la ausencia de estado completa, incluida la caducidad de datos, que pueden implementarse antes. Otros elementos de la hoja de ruta, como un nuevo árbol de estado (propuesto actualmente como un árbol binario particionado en el [EIP-8297](https://eips.ethereum.org/EIPS/eip-8297)) y la [separación proponente-constructor](/roadmap/pbs/), deben completarse primero.

Los [árboles Verkle](/roadmap/verkle-trees/) se exploraron para este rol, pero la propuesta del árbol Verkle ([EIP-6800](https://eips.ethereum.org/EIPS/eip-6800)) ahora está estancada. El EIP-8297 sigue siendo un borrador y no se ha programado para una actualización de la red.
