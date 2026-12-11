---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá es la actualización de Ethereum planeada después de Glamsterdam. Obtén más información sobre las transacciones de marco, que permiten a las cuentas adoptar nuevos tipos de firmas, y los demás cambios programados hasta ahora."
lang: es
template: upgrade
---

Hegotá es la actualización de la red [Ethereum](/) que se espera que siga a [Glamsterdam](/roadmap/glamsterdam/). Su nombre proviene de la combinación de "Bogotá" (actualización de la capa de ejecución, nombrada por una ubicación anterior de Devcon) y "Heze" (actualización de la capa de consenso, nombrada por una estrella).

Hegotá se encuentra en las primeras fases de planificación. Hasta ahora hay cuatro cambios programados para su inclusión, encabezados por las transacciones de marco, pero aún no se han decidido el alcance completo ni las fechas de activación.

En una [actualización del 8 de diciembre](https://blog.ethereum.org/2026/12/08/pqai-2), la Fundación Ethereum dijo que es partidaria de apuntar al primer trimestre de 2027 para Hegotá en la Red principal, con el fin de llevar protecciones poscuánticas a la capa de ejecución de Ethereum. Aún se está desarrollando una propuesta separada para la protección poscuántica en la capa de consenso en el mismo trimestre. Estos son objetivos, no fechas de activación confirmadas.

## Transacciones de marco {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Las transacciones de marco (EIP-8141) permiten que una [cuenta](/glossary/#account) decida por sí misma qué cuenta como una transacción válida, en lugar de que el protocolo insista en un esquema de firma fijo.

Hoy en día, cada transacción se autoriza de la misma manera: una firma, de una clave. Las [cuentas de contratos inteligentes](/roadmap/account-abstraction/) evitan esto enrutando las transacciones a través de infraestructura adicional, lo que cuesta gas y añade partes móviles que pueden fallar.

Una transacción de marco traslada la comprobación a la propia cuenta. La cuenta ejecuta su propia lógica de verificación, por lo que las capacidades que actualmente necesitan esa infraestructura adicional (recuperación social, límites de gasto, requerir varias aprobaciones, permitir que otra persona pague el gas) se convierten en cosas que el protocolo soporta directamente.

Debido a que la cuenta elige sus propias reglas, también puede elegir un esquema de firma que una computadora cuántica no podría romper. Eso hace que esto sea un paso hacia la [resistencia cuántica](/roadmap/security/#quantum-resistance), así como hacia mejores billeteras.

## Otros cambios programados {#other-scheduled-changes}

- **Registro de claves poscuánticas (EIP-8483)**: permite a los [validadores](/glossary/#validator) y constructores de bloques registrar una clave pública resistente a ataques cuánticos antes de un futuro cambio a firmas poscuánticas. Registrar una clave no activa nada por sí solo.
- **No más validadores 0x00 nuevos (EIP-8365)**: impide que se creen nuevos validadores con las [credenciales de retiro](/staking/withdrawals/) originales `0x00`. Después de la actualización, un depósito que crearía uno no crea un validador, y los desarrolladores principales [acordaron que su ETH se quemaría](https://forkcast.org/calls/acdc/193/). Los validadores `0x00` existentes siguen funcionando y aún pueden actualizar sus credenciales.
- **Limpieza de la cadena de balizas (EIP-8015)**: elimina los campos antiguos de depósitos y `eth1data` de la cadena de balizas que ya no son necesarios desde que los depósitos se trasladaron al protocolo en [Pectra](/roadmap/pectra/).

## Qué más hay en Hegotá {#scope}

Aún no se ha decidido el alcance completo. Los desarrolladores principales [tienen como objetivo finalizarlo en diciembre de 2026](https://forkcast.org/calls/acde/250/). Consulta los recursos a continuación para conocer el estado de cada propuesta.

Las propuestas que actualmente se consideran para su inclusión incluyen EIP-3298, EIP-4758, EIP-5920, EIP-7668, EIP-7709, EIP-7906, EIP-7979, EIP-8077, EIP-8116, EIP-8131, EIP-8148, EIP-8151, EIP-8163, EIP-8250, EIP-8253, EIP-8272, EIP-8279, EIP-8298 y EIP-8360. Que se considere significa que los equipos de clientes están evaluando una propuesta, no que se lanzará en Hegotá.

## Característica principal: FOCIL {#focil}

Las listas de inclusión forzadas por la elección de bifurcación (FOCIL, o EIP-7805) se propusieron como la característica principal de la capa de consenso de Hegotá. Los desarrolladores principales [rechazaron FOCIL para Hegotá el 10 de diciembre de 2026](https://forkcast.org/calls/acdc/193/) después de que sus defensores retiraran su apoyo, por lo que ya no forma parte de esta actualización.

FOCIL trata sobre la [resistencia a la censura](/roadmap/security/#censorship-resistance): asegurarse de que una transacción válida entre en un bloque incluso si las personas que construyen los bloques prefieren dejarla fuera. Distribuiría esa decisión entre muchos validadores. Un comité propondría una lista de transacciones que deberían incluirse, y las reglas del protocolo obligarían al constructor de bloques a respetar esas listas.

## Más información {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota): estado en vivo de cada propuesta
- [Meta EIP de Hegotá (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081)
- [Especificación técnica de EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)
- [Especificación técnica del EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)
- [Especificación técnica del EIP-7805](https://eips.ethereum.org/EIPS/eip-7805)
- [Hoja de ruta de Ethereum](/roadmap/)
