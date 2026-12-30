---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá es la actualización de Ethereum planeada después de Glamsterdam. Explora los cambios planeados para las billeteras, los validadores y la red, y sigue el progreso de la actualización."
lang: es
template: upgrade
---

Hegotá es la actualización de la red [Ethereum](/) que se espera que siga a [Glamsterdam](/roadmap/glamsterdam/). Su nombre combina "Bogotá" (actualización de la capa de ejecución, nombrada por una ubicación anterior de Devcon) y "Heze" (actualización de la capa de consenso, nombrada por una estrella).

Hegotá se centra en hacer posible que las cuentas pasen a una autenticación resistente a ataques cuánticos y en preparar a los validadores para un cambio posterior en sus firmas. Las transacciones de marco son la característica principal programada para la actualización. La primera red de desarrollo conjunta de la capa de ejecución y la capa de consenso (hegota-devnet-0) [se lanzó el 14 de diciembre de 2026](https://forkcast.org/calls/acdt/107/). Las pruebas están en marcha, y algunas partes de la especificación y el alcance aún se están definiendo.

Hegotá no tiene una fecha confirmada de activación en la Red principal. En su [actualización del 8 de diciembre de 2026](https://blog.ethereum.org/2026/12/08/pqai-2), la Fundación Ethereum abogó por un lanzamiento en el primer trimestre de 2027 para llevar las protecciones poscuánticas a la capa de ejecución. La [hoja de ruta](/roadmap/) muestra la estimación de trabajo actual de [Forkcast](https://forkcast.org/upgrade/hegota/), que puede diferir de ese objetivo. El cambio a firmas de consenso poscuánticas se está diseñando por separado.

## Transacciones de marco {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Las transacciones de marco (EIP-8141) introducen un tipo de transacción que separa los pasos de verificar la autorización, aprobar el pago de gas y llevar a cabo las acciones solicitadas.

La mayoría de las cuentas de Ethereum hoy en día dependen de una firma de una sola clave privada para enviar transacciones. La [abstracción de cuentas](/roadmap/account-abstraction/) ya permite a los usuarios adoptar reglas de billetera más flexibles a través de contratos inteligentes y otras herramientas. Las transacciones de marco se basan en ese trabajo al permitir que las cuentas definan cómo se aprueban las transacciones y cómo se pagan las tarifas dentro del protocolo.

Esto brinda a los desarrolladores de billeteras más flexibilidad para admitir características como la rotación de claves, aprobaciones múltiples, procesamiento por lotes de acciones y el pago de tarifas de transacción en nombre de los usuarios. También proporciona un camino para que las cuentas adopten esquemas de firma diseñados para ser resistentes a ataques cuánticos.

Las billeteras y transacciones existentes no se vuelven automáticamente resistentes a ataques cuánticos cuando se activa Hegotá. Las billeteras deberán admitir el nuevo tipo de transacción y los mecanismos de migración, y las aplicaciones que dependen de la firma de cuenta original pueden necesitar cambios. Para la transición más amplia de la red, consulta el [plan poscuántico de Ethereum](https://pq.ethereum.org/plan/).

## Otros cambios programados {#other-scheduled-changes}

- **Registro de claves poscuánticas (EIP-8483)**: Permite a los [validadores](/glossary/#validator) con credenciales de retiro de la capa de ejecución y a los constructores de bloques registrar material para la autenticación poscuántica antes de una futura actualización de consenso. Registrar una clave no cambia la forma en que los validadores o constructores firman actualmente.
- **No más validadores 0x00 nuevos (EIP-8365)**: Impide que se creen nuevos validadores con las [credenciales de retiro](/staking/withdrawals/) originales `0x00`. Según la especificación actual, el ETH depositado para crear un validador de este tipo no sería recuperable. Los validadores `0x00` existentes pueden seguir validando, recibir recargas y actualizar sus credenciales.
- **Limpieza de la cadena de balizas (EIP-8015)**: Elimina los campos antiguos de depósito y `eth1data` de la cadena de balizas que ya no son necesarios desde que los depósitos se integraron en el protocolo en [Pectra](/roadmap/pectra/).
- **Retiro de la clave original de una cuenta ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Permite que una cuenta que utiliza código de billetera delegado desactive permanentemente el poder de su clave original para enviar transacciones, mientras sigue pudiendo actualizar esa delegación.
- **Restricción de la recuperación de firmas antiguas ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Cambia la forma en que la función de recuperación de firmas del protocolo (`ecrecover`) trata a las cuentas migradas, para que sus claves antiguas no puedan seguir autorizando acciones en las aplicaciones a menos que el código de la cuenta acepte la firma. Algunas aplicaciones que dependen de esta función pueden necesitar cambios.
- **Reserva de una instrucción de la EVM ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Reserva un código de instrucción para extensiones utilizadas por redes EVM fuera de la red principal de Ethereum. No añade ningún comportamiento nuevo a la Red principal.

[Cómo las firmas de los validadores protegen la red](/roadmap/security/quantum-resistance/#protecting-the-network)

## Qué más hay en Hegotá {#scope}

En la [llamada All Core Devs Execution del 17 de diciembre de 2026](https://forkcast.org/calls/acde/251/), los desarrolladores principales programaron el EIP-7851, EIP-8151 y EIP-8163 y rechazaron la mayoría de los demás candidatos, incluida la propuesta de umbral de barrido de validadores (EIP-8148) y dos cambios de la EVM de la revisión de seguridad de Glamsterdam (EIP-8455 y EIP-8456). Aún se están discutiendo verificadores de firmas adicionales y no se incluyen de forma predeterminada.

La primera red de desarrollo de Hegotá prueba las transacciones de marco, el registro de claves poscuánticas, la limpieza de la cadena de balizas, el cambio de validadores `0x00`, el EIP-7851 y el EIP-8151.

Sigue a [Hegotá en Forkcast](https://forkcast.org/upgrade/hegota/) para conocer el estado de inclusión más reciente y los hitos de prueba. Las características programadas son el plan actual; aún pueden cambiar durante las pruebas antes de la activación.

## FOCIL {#focil}

Las listas de inclusión aplicadas por elección de bifurcación (FOCIL, EIP-7805) se propusieron anteriormente como la característica principal de la capa de consenso de Hegotá para mejorar la [resistencia a la censura](/roadmap/security/#censorship-resistance). Los desarrolladores principales [rechazaron FOCIL para Hegotá el 10 de diciembre de 2026](https://forkcast.org/calls/acdc/193/) después de que sus defensores retiraran el apoyo para incluirlo en esta actualización.

## Más información {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota/) — estado en vivo de las propuestas y los hitos de prueba
- [Meta EIP de Hegotá (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) — el alcance técnico de la actualización
- [Especificación técnica del EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) — transacciones de marco
- [Especificación técnica del EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) — registro de material poscuántico
- [Transición poscuántica de Ethereum](https://pq.ethereum.org/transition/) — el trabajo planeado en futuras actualizaciones
- [Hoja de ruta de Ethereum](/roadmap/)
