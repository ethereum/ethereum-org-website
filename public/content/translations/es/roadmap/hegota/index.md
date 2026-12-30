---
title: "Hegotá: de una actualización a varias"
metaTitle: "Hegotá: el plan revisado de Heze, Izar y Bogotá"
description: "Hegotá era el plan original para una única actualización de Ethereum que combinaba Heze y Bogotá. Descubre por qué los desarrolladores principales separaron el trabajo y qué se planea que aporten Heze, Izar y Bogotá."
lang: es
template: upgrade
---

Hegotá se planeó originalmente como una única actualización de la red [Ethereum](/) que combinaba Heze y Bogotá. El 29 de diciembre de 2026, los desarrolladores principales [acordaron separar el registro de claves de validadores de las transacciones de marco](https://forkcast.org/calls/acde/252/), para que los validadores puedan hacer la transición primero. El plan revisado consiste en Heze y un complemento de la capa de ejecución, seguido de Izar y, más tarde, Bogotá.

El nombre "Hegotá" combinaba "Heze" (la actualización de la capa de consenso, nombrada por una estrella) y "Bogotá" (la actualización de la capa de ejecución, nombrada por una ubicación anterior de Devcon). Ahora describe el plan original, no una próxima activación de la red. Todas estas actualizaciones vendrían después de [Glamsterdam](/roadmap/glamsterdam/), que está programada para la Red principal el 26 de enero de 2027.

## El plan revisado {#stages}

1. **Heze, con un complemento de la capa de ejecución**: permite a los validadores y constructores de bloques [registrar claves poscuánticas](#heze). La bifurcación complementaria aún no tiene nombre. No hay una fecha establecida para la Red principal: [Forkcast](https://forkcast.org/upgrade/heze/) proyecta el primer trimestre de 2027 como una estimación de trabajo, no como una decisión.
2. **Izar**: [pasa a los validadores a firmas poscuánticas](/roadmap/security/quantum-resistance/#timeline) con un diseño provisional llamado PQ Orbit. Es probable que solo cambie la capa de consenso. No hay una fecha establecida para la Red principal: [Forkcast](https://forkcast.org/upgrade/izar/) también proyecta el primer trimestre de 2027, después de Heze, como una estimación de trabajo.
3. **Bogotá**: trae las [transacciones de marco](#frame-transactions) y los cambios de cuenta relacionados a la capa de ejecución. En la llamada del 29 de diciembre, los desarrolladores principales mantuvieron un objetivo de trabajo para finales del primer trimestre o principios del segundo trimestre de 2027. Esa no es una fecha confirmada. Se espera una actualización correspondiente de la capa de consenso, pero su nombre y contenido no están definidos.

## Cambios planeados para Heze y su complemento {#heze}

El registro de claves poscuánticas (EIP-8483) necesita cambios en ambas capas, y es el único EIP planeado para el complemento de la capa de ejecución. Los demás cambios están en la capa de consenso.

- **Registro de claves poscuánticas ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483))**: Ofrece a los [validadores](/glossary/#validator) y a los constructores de bloques una forma de registrar claves poscuánticas antes de que sean necesarias. Esto es una preparación, no el cambio en sí: registrar una clave no cambia la forma en que nadie firma actualmente.
- **No más validadores 0x00 nuevos ([EIP-8365](https://eips.ethereum.org/EIPS/eip-8365))**: Impide que los depósitos creen nuevos validadores con las [credenciales de retiro](/developers/docs/consensus-mechanisms/pos/withdrawal-credentials/) originales `0x00`. La regla se aplica cuando se procesa un depósito, por lo que también cubre los depósitos que aún están en espera cuando se activa la actualización. Según la especificación actual, el ETH en un depósito rechazado no es recuperable. Los validadores `0x00` existentes no se ven afectados: pueden seguir validando, recibir recargas y cambiar a credenciales de retiro de ejecución.
- **Limpieza de la cadena de balizas ([EIP-8015](https://eips.ethereum.org/EIPS/eip-8015))**: Elimina los campos antiguos de depósito y `eth1data` de la cadena de balizas que ya no son necesarios desde que los depósitos se integraron en el protocolo en [Pectra](/roadmap/pectra/).

### Quién registra una clave {#registration}

Hay dos roles involucrados, y pueden pertenecer a personas diferentes:

- **El operador** ejecuta el validador y prepara la nueva clave poscuántica.
- **El controlador de la dirección de retiro** autoriza el registro. Tiene que enviarse desde la dirección en las credenciales de retiro del validador.

Los validadores con credenciales de retiro `0x01` o `0x02` pueden registrarse. Los validadores que aún tienen credenciales `0x00` deben cambiar primero a credenciales de retiro de ejecución.

Lo que sucede con los validadores que no se registran lo decide Izar, no Heze. El [borrador actual de Izar (EIP-8558)](https://eips.ethereum.org/EIPS/eip-8558) mantendría un validador activo solo si tiene un registro finalizado o una consolidación válida en otro validador. Los demás serían retirados. Un validador retirado con credenciales `0x00` no tiene dirección de retiro, por lo que sus fondos permanecerían bloqueados. La fecha límite de registro y las reglas para el registro tardío aún están abiertas.

El registro aún no está activo. [Consulta el aviso para validadores](/staking/#validator-notice).

## Transacciones de marco, previstas para Bogotá {#frame-transactions}

<EipTag upgrade="bogota" id={8141} />

Las transacciones de marco (EIP-8141) introducen un tipo de transacción que separa los pasos de verificar la autorización, aprobar el pago de gas y llevar a cabo las acciones solicitadas.

La mayoría de las cuentas de Ethereum hoy en día dependen de una firma de una sola clave privada para enviar transacciones. La [abstracción de cuentas](/roadmap/account-abstraction/) ya permite a los usuarios adoptar reglas de billetera más flexibles a través de contratos inteligentes y otras herramientas. Las transacciones de marco se basan en ese trabajo al permitir que las cuentas definan cómo se aprueban las transacciones y cómo se pagan las tarifas dentro del protocolo.

Esto brinda a los desarrolladores de billeteras más flexibilidad para admitir características como la rotación de claves, aprobaciones múltiples, procesamiento por lotes de acciones y el pago de tarifas de transacción en nombre de los usuarios. También proporciona un camino para que las cuentas adopten esquemas de firma diseñados para ser resistentes a ataques cuánticos.

Las billeteras y transacciones existentes no se vuelven automáticamente resistentes a ataques cuánticos cuando se activa Bogotá. Las cuentas tienen que optar por participar, las billeteras deberán admitir el nuevo tipo de transacción y los mecanismos de migración, y las aplicaciones que dependen de la firma de cuenta original pueden necesitar cambios. Para la transición más amplia de la red, consulta el [plan poscuántico de Ethereum](https://pq.ethereum.org/plan/).

## Otros cambios previstos para Bogotá {#other-scheduled-changes}

Adoptar un nuevo tipo de firma y retirar la clave antigua son pasos separados. La clave original de una cuenta se puede usar en transacciones y en contratos que verifican firmas, y cada ruta tiene su propia propuesta.

- **Retiro de la clave original de una cuenta ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Permite que una cuenta que utiliza código de billetera delegado desactive permanentemente el poder de su clave original para enviar transacciones, mientras sigue pudiendo actualizar esa delegación.
- **Restricción de la recuperación de firmas antiguas ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Cambia la forma en que la función de recuperación de firmas del protocolo (`ecrecover`) trata a las cuentas migradas, para que sus claves antiguas no puedan seguir autorizando acciones en las aplicaciones que dependen de ella. Los contratos con su propio código de verificación de firmas no están cubiertos y necesitan atención por separado.
- **Reserva de una instrucción de la EVM ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Reserva un código de instrucción para extensiones utilizadas por redes EVM fuera de la red principal de Ethereum. No añade ningún comportamiento nuevo a la Red principal.

Una propuesta adicional, VOUCH ([EIP-8565](https://eips.ethereum.org/EIPS/eip-8565)), permitiría a una cuenta migrada aprobar firmas individuales para contratos que solo aceptan `ecrecover`. Se está probando en una red de desarrollo, pero no está confirmada para una actualización.

### Qué sucede con SELFDESTRUCT {#selfdestruct}

Este cambio no elimina `SELFDESTRUCT`. Los desarrolladores principales [descartaron un plan para desactivarlo](https://forkcast.org/calls/acde/252/) (EIP-4758) de esta actualización. En su lugar, el [borrador del EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) añade una regla más estricta, que no está activa: si la cuenta que envía una transacción de marco llama a `SELFDESTRUCT`, mantendría su nonce, código y almacenamiento, mientras que su saldo seguiría yendo al beneficiario. Todas las demás cuentas se comportarían como lo hacen hoy.

## Decisiones sobre el alcance y pruebas {#scope}

Las fuentes más antiguas todavía describen a Hegotá como una sola actualización, incluido el [Meta EIP de Hegotá (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081), que es anterior a la decisión del 29 de diciembre. En los casos en que difieren del [plan revisado](#stages), la llamada de los desarrolladores principales es más reciente. Forkcast ahora rastrea a [Heze](https://forkcast.org/upgrade/heze/), [Izar](https://forkcast.org/upgrade/izar/) y [Bogotá](https://forkcast.org/upgrade/bogota/) como actualizaciones separadas.

En la [llamada All Core Devs Execution del 17 de diciembre de 2026](https://forkcast.org/calls/acde/251/), los desarrolladores principales programaron el EIP-7851, EIP-8151 y EIP-8163 y rechazaron la mayoría de los demás candidatos, incluida la propuesta de umbral de barrido de validadores (EIP-8148) y dos cambios de la EVM de la revisión de seguridad de Glamsterdam (EIP-8455 y EIP-8456). Aún se están discutiendo verificadores de firmas adicionales y no se incluyen de forma predeterminada. Los desarrolladores principales han propuesto congelar la especificación de Bogotá en torno a un taller del 16 al 18 de enero de 2027.

La primera red de desarrollo conjunta de la capa de ejecución y la capa de consenso (hegota-devnet-0) [se lanzó el 14 de diciembre de 2026](https://forkcast.org/calls/acdt/107/). Prueba las transacciones de marco, el registro de claves poscuánticas, la limpieza de la cadena de balizas, el cambio de validadores `0x00`, el EIP-7851 y el EIP-8151. Una segunda, [hegota-devnet-1](https://dora.hegota-devnet-1.ethpandaops.io/), se lanzó el 29 de diciembre de 2026. Ambas fueron nombradas antes de que el plan cambiara.

Las características programadas son el plan actual. Aún pueden cambiar durante las pruebas antes de la activación.

## FOCIL {#focil}

Las listas de inclusión aplicadas por elección de bifurcación (FOCIL, EIP-7805) se propusieron anteriormente como la característica principal de la capa de consenso de Hegotá para mejorar la [resistencia a la censura](/roadmap/security/#censorship-resistance). Los desarrolladores principales [rechazaron FOCIL para Hegotá el 10 de diciembre de 2026](https://forkcast.org/calls/acdc/193/) después de que sus defensores retiraran el apoyo para incluirlo en esta actualización.

## Más información {#further-reading}

- [Llamada All Core Devs Execution n.º 252](https://forkcast.org/calls/acde/252/) — la decisión del 29 de diciembre de 2026 de separar las actualizaciones
- [Especificación técnica del EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) — registro de material poscuántico
- [Especificación técnica del EIP-8558](https://eips.ethereum.org/EIPS/eip-8558) — PQ Orbit, el diseño en borrador para Izar
- [Especificación técnica del EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) — transacciones de marco
- Forkcast: [Heze](https://forkcast.org/upgrade/heze/), [Izar](https://forkcast.org/upgrade/izar/) y [Bogotá](https://forkcast.org/upgrade/bogota/) — propuestas e hitos de prueba para cada actualización
- [Meta EIP de Hegotá (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) — el alcance de la actualización combinada original
- [Transición poscuántica de Ethereum](https://pq.ethereum.org/transition/) — el trabajo planeado en futuras actualizaciones
- [Hoja de ruta de Ethereum](/roadmap/)
