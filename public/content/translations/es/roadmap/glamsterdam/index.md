---
title: Glamsterdam
description: "Glamsterdam es la próxima actualización de Ethereum después de Fusaka. Descubra cómo planea escalar la capa 1 con procesamiento en paralelo, ePBS y precios de estado más justos."
lang: es
template: upgrade
---

<Alert variant="update">
<AlertContent>
<AlertDescription>
La actualización Glamsterdam es solo un paso en los objetivos de desarrollo a largo plazo de Ethereum. Obtenga más información sobre [la hoja de ruta del protocolo](/roadmap/) y [las actualizaciones anteriores](/ethereum-forks/).
</AlertDescription>
</AlertContent>
</Alert>

La próxima actualización Glamsterdam de [Ethereum](/) está diseñada para despejar el camino hacia la próxima generación de escalabilidad. Glamsterdam recibe su nombre de la combinación de "Amsterdam" (actualización de la capa de ejecución, nombrada por una ubicación anterior de Devconnect) y "Gloas" (actualización de la capa de consenso, nombrada por una estrella).

Glamsterdam ha estado activa en la red de prueba Sepolia desde el 6 de octubre de 2026. El [anuncio de la Fundación Ethereum](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule#glamsterdam-activation) confirma la activación de Hoodi para el **15 de diciembre de 2026 a las 19:12:24 UTC** (época 143.616). Está programado que el límite de gas del bloque de Hoodi aumente a 200 millones en la misma época, igualando a Sepolia. Los desarrolladores principales han **programado tentativamente la activación en la Red principal para el 26 de enero de 2027**, si la actualización Hoodi se desarrolla sin problemas. Siga el [cronograma de Glamsterdam en Forkcast](https://forkcast.org/upgrade/glamsterdam) para conocer el progreso.

Tras el progreso logrado en la actualización [Fusaka](/roadmap/fusaka/), Glamsterdam se centra en escalar la capa 1 (L1) reorganizando cómo la red procesa las transacciones y gestiona su creciente base de datos, actualizando fundamentalmente cómo Ethereum crea y verifica los bloques.

Mientras que Fusaka se centró en refinamientos fundamentales, Glamsterdam avanza en los objetivos de "Escalar la L1" y "Escalar los blobs" al consagrar la separación de funciones entre los diferentes participantes de la red, e introducir formas más eficientes de manejar los datos para preparar el [estado](/glossary/#state) para la paralelización de alta capacidad de procesamiento.

Estas mejoras garantizan que Ethereum siga siendo rápido, asequible y descentralizado a medida que maneja más actividad, al tiempo que mantiene los requisitos de hardware manejables para las personas que ejecutan [nodos](/glossary/#node) en casa.

<VideoWatch slug="ethereum-evolution-glamsterdam" />

## Mejoras en Glamsterdam {#improvements-in-glamsterdam}

<Alert variant="info">
<AlertContent>
<AlertDescription>
Esta página cubre cambios seleccionados de Glamsterdam, incluido el [aumento programado del tamaño máximo del contrato (EIP-7954)](https://eips.ethereum.org/EIPS/eip-7954). Para ver el conjunto completo de cambios programados y propuestas de apoyo, consulte la [EIP meta de Glamsterdam](https://eips.ethereum.org/EIPS/eip-7773) y el [rastreador de EIP de Forkcast](https://forkcast.org/upgrade/glamsterdam).
</AlertDescription>
</AlertContent>
</Alert>

La actualización Glamsterdam se centra en tres objetivos principales:

- Acelerar el procesamiento (paralelización): Reorganizar cómo la red registra las dependencias de datos, para que pueda procesar de forma segura muchas transacciones al mismo tiempo en lugar de en una secuencia lenta, una por una.
- Ampliar la capacidad: Dividir el trabajo pesado de crear y verificar bloques, dando a la red más tiempo para propagar mayores cantidades de datos sin ralentizarse.
- Prevenir la sobrecarga de la base de datos (sostenibilidad): Ajustar las tarifas de la red para reflejar con precisión el costo de hardware a largo plazo de almacenar nuevos datos, desbloqueando futuros aumentos del límite de gas mientras se previene la degradación del rendimiento del hardware.

En resumen, Glamsterdam introducirá cambios estructurales para garantizar que a medida que la red aumente su capacidad, siga siendo sostenible y el rendimiento se mantenga alto.

## Escalar la L1 y procesamiento en paralelo {#scale-l1}

El escalado significativo de la capa 1 (L1) requiere alejarse de los supuestos de confianza fuera del protocolo y de las restricciones de ejecución en serie. Glamsterdam aborda esto al consagrar la separación de ciertas funciones de construcción de bloques e introducir nuevas estructuras de datos que permiten a la red prepararse para el procesamiento en paralelo.

### Destacado: Separación proponente-constructor consagrada (ePBS) {#epbs}

<EipTag upgrade="glamsterdam" id={7732} />

- Elimina los supuestos de confianza fuera del protocolo y la dependencia de retransmisores (relays) de terceros
- Apoya el escalado de la L1 al permitir cargas útiles mucho más grandes a través de ventanas de propagación extendidas
- Introduce pagos a constructores sin necesidad de confianza directamente en el protocolo 
- Requiere actualizaciones arquitectónicas para los grupos de staking para permitir el monitoreo sin necesidad de confianza, aunque la experiencia general del usuario de staking mejora mediante un proceso refinado de selección de constructores

Actualmente, el proceso de proponer y construir bloques incluye un traspaso entre los proponentes de bloques y los constructores de bloques. La relación entre proponentes y constructores no forma parte del protocolo central de Ethereum, por lo que depende de middleware de terceros de confianza, software (retransmisores) y confianza fuera del protocolo entre entidades.

La relación fuera del protocolo entre proponentes y constructores también crea una "ruta crítica" (hot path) durante la validación de bloques que obliga a los [validadores](/glossary/#validator) a apresurarse en la transmisión y ejecución de transacciones en una estrecha ventana de 2 segundos, limitando la cantidad de datos que la red puede manejar.

La **separación proponente-constructor consagrada (ePBS, o EIP-7732)** separa formalmente el trabajo del proponente (quien selecciona el bloque de consenso) del constructor (quien ensambla la carga útil de ejecución), consagrando este traspaso directamente en el protocolo. 

Integrar el intercambio sin necesidad de confianza de una carga útil de bloque por un pago directamente en el protocolo elimina la necesidad de middleware de terceros (como MEV-Boost). Sin embargo, los constructores y proponentes aún podrían optar por usar retransmisores o middleware fuera del protocolo para características complejas que aún no forman parte del protocolo central. 

Para abordar el cuello de botella de la "ruta crítica", ePBS también introduce el Comité de Puntualidad de la Carga Útil (PTC) y una lógica de doble fecha límite, lo que permite a los validadores dar fe del bloque de consenso y de la puntualidad de la carga útil de ejecución por separado para maximizar la capacidad de procesamiento.

<VideoWatch slug="proposer-builder-separation" />

Separar los roles de proponente y constructor a nivel de protocolo amplía la ventana de propagación (o el tiempo disponible para difundir datos a través de la red) de 2 segundos a aproximadamente 9 segundos.

Al reemplazar el middleware y los retransmisores fuera del protocolo con mecánicas dentro del protocolo, ePBS reduce las dependencias de confianza y permite a Ethereum procesar de forma segura cantidades mucho mayores de datos (como más blobs para las [capas 2](/glossary/#layer-2)) sin estresar la red.

**Recursos**: [Especificación técnica de la EIP-7732](https://eips.ethereum.org/EIPS/eip-7732)

### Destacado: Listas de acceso a nivel de bloque (BAL) {#bals}

<EipTag upgrade="glamsterdam" id={7928} />

- Elimina los cuellos de botella del procesamiento secuencial al proporcionar un mapa inicial de todas las dependencias de las transacciones, preparando el escenario para que los validadores procesen muchas transacciones en paralelo en lugar de una por una
- Permite a los nodos actualizar sus registros leyendo los resultados finales sin necesidad de reproducir cada transacción (sincronización sin ejecución), lo que hace que sea mucho más rápido sincronizar un nodo con la red
- Elimina las conjeturas, permitiendo a los validadores precargar todos los datos necesarios a la vez en lugar de descubrirlos paso a paso, lo que hace que la validación sea mucho más rápida

El Ethereum actual es como una carretera de un solo carril; debido a que la red no sabe qué datos necesitará o cambiará una transacción (como qué cuentas tocará una transacción) hasta que se haya ejecutado, los validadores deben procesar las transacciones una por una en una línea estricta y secuencial. Si intentaran procesar las transacciones todas a la vez, sin conocer estas dependencias, dos transacciones podrían intentar accidentalmente cambiar exactamente los mismos datos al mismo tiempo, causando errores.

Las **Listas de acceso a nivel de bloque (BAL, o EIP-7928)** funcionan como un mapa para la red, detallando a qué partes de la base de datos se accederá antes de que comience el trabajo. La capa de ejecución almacena la Lista de Acceso del Bloque completa, incluyendo cada cambio de cuenta que tocarán las transacciones, junto con los resultados finales de esos cambios (todos los accesos al estado y los valores posteriores a la ejecución). Para mantener los bloques ligeros, el encabezado del bloque contiene un nuevo campo con una huella digital única (el registro hash) de esta lista.

Debido a que brindan visibilidad instantánea sobre qué transacciones no se superponen, las BAL permiten a los nodos realizar lecturas de disco en paralelo, obteniendo información para muchas transacciones simultáneamente. La red puede agrupar de forma segura transacciones no relacionadas y procesarlas en paralelo.

Como la BAL incluye los resultados finales de las transacciones (los valores posteriores a la ejecución), cuando los nodos de la red necesitan sincronizarse con el estado actual de la red, pueden copiar esos resultados finales para actualizar sus registros. Los validadores ya no tienen que reproducir todas las transacciones complicadas desde cero para saber qué sucedió, lo que hace que sea más rápido y fácil para los nuevos nodos unirse a la red.

Las lecturas de disco en paralelo habilitadas por las BAL serán un paso significativo hacia un futuro en el que Ethereum pueda procesar muchas transacciones a la vez, aumentando significativamente la velocidad de la red.

#### Intercambio de listas de acceso de bloques eth/71 {#bale}

<EipTag upgrade="glamsterdam" id={8159} />

El Intercambio de listas de acceso de bloques (eth/71 o EIP-8159) es el complemento de red directo para las listas de acceso a nivel de bloque. Mientras que las BAL desbloquean la ejecución en paralelo, eth/71 actualiza el protocolo entre pares para permitir que los nodos realmente compartan estas listas a través de la red. Ahora requerido para todos los clientes de la capa de ejecución, el intercambio de listas de acceso de bloques permitirá una sincronización más rápida y permitirá a los nodos realizar actualizaciones de estado sin ejecución.

**Recursos**:

- [Especificación técnica de la EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)
- [Especificación técnica de la EIP-8159](https://eips.ethereum.org/EIPS/eip-8159)

## Sostenibilidad de la red {#network-sustainability}

A medida que la red Ethereum crece más rápido, es importante garantizar que el costo de usarla coincida con el desgaste del hardware que ejecuta Ethereum. La red necesita aumentar sus límites de capacidad general para escalar de forma segura y procesar más transacciones.

### Aumento del costo de gas de creación de estado {#state-creation-gas-cost-increase}

<EipTag upgrade="glamsterdam" id={8037} />

- Garantiza que las tarifas para crear nuevas cuentas o contratos inteligentes reflejen con precisión la carga a largo plazo que imponen a la base de datos de Ethereum
- Establece un **costo fijo por byte de estado (CPSB)** utilizando un modelo que apunta a 120 GiB de crecimiento del estado por año con un límite de gas del bloque de 150 millones y el uso esperado.
- Mide la creación de estado por separado de la ejecución dentro de un único límite de gas de transacción.

Agregar nuevas cuentas, tokens y [contratos inteligentes](/glossary/#smart-contract) crea datos permanentes (conocidos como "estado") que cada computadora que ejecuta la red debe almacenar indefinidamente. Las tarifas actuales para agregar o leer estos datos son inconsistentes y no reflejan necesariamente la carga de almacenamiento real a largo plazo que imponen al hardware de la red.

Algunas acciones que crean estado en Ethereum, como crear nuevas cuentas o desplegar grandes contratos inteligentes, han sido de costo relativamente bajo en comparación con el espacio de almacenamiento permanente que ocupan en los nodos de la red; por ejemplo, el despliegue de contratos es significativamente más barato por byte que la creación de ranuras de almacenamiento.

A medida que Ethereum aumenta el límite de gas del bloque, la creación de estado a bajo precio podría hacer que la base de datos crezca más rápido de lo que los operadores de nodos pueden soportar.

El **Aumento del costo de gas de creación de estado (EIP-8037)** hace que el costo de crear datos permanentes refleje más fielmente la cantidad de datos que agrega una operación. El objetivo de crecimiento modelado no es un límite de almacenamiento ni una predicción para cada límite de gas. El límite de 200 millones anunciado para Hoodi es una configuración de la red de prueba, no un mínimo de la Red principal. Después de revisar cómo la reevaluación de precios afecta a los contratos existentes, los desarrolladores principales decidieron proceder sin cambiar las reglas del protocolo.

Una transacción todavía tiene un límite de gas. La EIP-8037 contabiliza la ejecución y el nuevo estado por separado: la creación de estado se extrae primero de una porción reservada del gas de la transacción, mientras que la ejecución tiene su propio límite. El aumento en el tamaño máximo del contrato proviene de la [EIP-7954](https://eips.ethereum.org/EIPS/eip-7954), no de la reserva de gas.

Fijar el precio del almacenamiento de datos de manera más precisa y predecible ayudará a Ethereum a aumentar de forma segura su velocidad y capacidad sin sobrecargar la base de datos. Esta sostenibilidad permitirá a los operadores de nodos continuar usando hardware (relativamente) asequible en los próximos años, manteniendo accesible el staking en casa para mantener la descentralización de la red.

**Recursos**: [Especificación técnica de la EIP-8037](https://eips.ethereum.org/EIPS/eip-8037)

### Actualización del costo de gas de acceso al estado {#state-access-gas-cost-update}

<EipTag upgrade="glamsterdam" id={8038} />

- Aumenta los costos de gas para cuando las aplicaciones leen o actualizan información almacenada permanentemente en Ethereum (códigos de operación de acceso al estado) para que coincidan con precisión con el trabajo de cómputo que requieren estos comandos
- Fortalece la resiliencia de la red al prevenir ataques de denegación de servicio que explotan operaciones de lectura de datos artificialmente baratas

A medida que el estado de Ethereum ha crecido, el acto de buscar y leer datos antiguos ("acceso al estado") se ha vuelto más pesado y lento de procesar para los nodos. Las tarifas por estas acciones han permanecido iguales a pesar de que ahora es un poco más costoso buscar información (en términos de poder de cómputo).

Como resultado, algunos comandos específicos actualmente tienen un precio inferior al trabajo que obligan a realizar a un nodo. `EXTCODESIZE` y `EXTCODECOPY` tienen un precio inferior, por ejemplo, porque requieren dos lecturas de base de datos separadas: una para el objeto de la cuenta y una segunda para el tamaño del código real o el código de bytes.

La **Actualización del costo de gas de acceso al estado (o EIP-8038)** aumenta las constantes de gas para los códigos de operación de acceso al estado, como la búsqueda de datos de cuentas y contratos, para alinearse con el rendimiento del hardware moderno y el tamaño del estado.

Alinear el costo del acceso al estado también ayuda a hacer que Ethereum sea más resiliente. Debido a que estas pesadas acciones de lectura de datos son artificialmente baratas, un atacante malintencionado podría inundar la red con miles de solicitudes de datos complejas en un solo bloque antes de alcanzar el límite de tarifas de la red, lo que podría causar que la red se detenga o colapse (un ataque de denegación de servicio). Incluso sin intenciones maliciosas, los desarrolladores no se ven incentivados económicamente a construir aplicaciones eficientes si leer datos de la red es demasiado barato.

Al fijar el precio de las acciones de acceso al estado con mayor precisión, Ethereum puede ser más resiliente contra ralentizaciones accidentales o intencionales, mientras que alinear los costos de la red con la carga del hardware demuestra ser una base más sostenible para futuros aumentos del límite de gas.

**Recursos**: [Especificación técnica de la EIP-8038](https://eips.ethereum.org/EIPS/eip-8038)

## Resiliencia de la red {#network-resilience}

Los refinamientos en las funciones de los validadores y los procesos de salida garantizan la estabilidad de la red durante eventos de recortes masivos y aceleran la rapidez con la que los participantes pueden mover su participación. Estas mejoras hacen que la red sea más estable y garantizan que todos los participantes, grandes y pequeños, reciban un trato justo.

### Excluir a los validadores penalizados de proponer {#exclude-slashed-validators}

<EipTag upgrade="glamsterdam" id={8045} />

- Evita que los validadores penalizados (recortados) sean seleccionados para proponer bloques futuros, eliminando los slots perdidos garantizados
- Mantiene a Ethereum funcionando sin problemas y de manera confiable, previniendo paradas severas en el caso de un evento de recorte masivo

Actualmente, incluso si un validador es penalizado (recortado por romper las reglas o no operar como se esperaba), el sistema aún podría elegirlo para liderar un bloque en el futuro cercano cuando genera previsiones de proponentes futuros.

Debido a que los bloques de proponentes penalizados se rechazan automáticamente como inválidos, esto hace que la red pierda slots y retrasa la recuperación de la red durante eventos de recortes masivos.

**Excluir a los validadores penalizados de proponer (o EIP-8045)** simplemente filtra a los validadores penalizados para que no sean seleccionados para funciones futuras. Esto mejora la resiliencia de la cadena al garantizar que solo se seleccionen validadores saludables para proponer bloques, manteniendo la calidad del servicio durante las interrupciones de la red.

**Recursos**: [Especificación técnica de la EIP-8045](https://eips.ethereum.org/EIPS/eip-8045)

### Aumentar el límite de rotación de salidas y consolidaciones {#increase-exit-and-consolidation-churn}

<EipTag upgrade="glamsterdam" id={8061} />

- Reduce significativamente los tiempos de retiro de staking al permitir que la capacidad de salida escale con la cantidad total de ETH en staking, en lugar de estar limitada a una tasa fija
- Otorga a las consolidaciones de validadores su propia capacidad de cola dedicada, acelerando la transición hacia validadores más grandes y eficientes
- Mantiene la seguridad de la red a través de parámetros de seguridad cuidadosamente analizados

El límite de rotación de Ethereum es un límite de seguridad sobre la tasa a la que los validadores pueden entrar, salir o fusionar (consolidar) su ETH en staking, para garantizar que la seguridad de la red nunca se desestabilice. Hoy en día, las salidas y activaciones comparten un único límite máximo, por lo que durante los períodos de alta demanda, los participantes pueden enfrentar largas esperas para retirar su ETH. Las consolidaciones, donde los validadores se fusionan en otros más grandes con hasta 2,048 ETH (habilitadas por la [actualización Pectra](/roadmap/pectra)), también compiten por esta capacidad limitada, lo que significa que consolidar el conjunto completo de validadores llevaría años al ritmo actual.

**Aumentar el límite de rotación de salidas y consolidaciones (o EIP-8061)** reorganiza estos límites en carriles separados:

- Las activaciones de validadores mantienen su límite máximo existente, sin cambios
- Las salidas ya no están limitadas y, en cambio, escalan con la cantidad total de ETH en staking
- Las consolidaciones obtienen su propia capacidad dedicada, aproximadamente la mitad del tamaño del límite combinado de activación-salida

En los niveles actuales de staking, esto aumenta la capacidad de salida en aproximadamente 4 veces y la capacidad de consolidación en aproximadamente 2 veces, lo que significa que los participantes pueden retirar su ETH mucho más rápido durante los períodos de alta demanda y la red hace la transición más rápidamente a un conjunto de validadores más pequeño y eficiente.

Debido a que la participación puede entrar y salir de la red más rápido, el cambio reduce aproximadamente a la mitad el tiempo que un nodo puede permanecer desconectado antes de necesitar un punto de control de confianza reciente para volver a unirse a la red de forma segura (el período de subjetividad débil, de aproximadamente 15.7 días a aproximadamente 7 días). Esta compensación se analizó cuidadosamente para garantizar que se mantenga la seguridad de la red.

**Recursos**: [Especificación técnica de la EIP-8061](https://eips.ethereum.org/EIPS/eip-8061)

## Mejorar la experiencia del usuario y del desarrollador {#improve-user-developer-experience}

La actualización Glamsterdam de Ethereum tiene como objetivo mejorar la experiencia del usuario, mejorar la capacidad de descubrimiento de datos y manejar el aumento del tamaño de los mensajes para evitar fallas de sincronización. Esto hace que sea más fácil rastrear lo que sucede en cadena mientras se previenen contratiempos técnicos a medida que la red escala.

### Gas de transacción intrínseco basado en recursos {#reduce-intrinsic-transaction-gas-costs}

<EipTag upgrade="glamsterdam" id={2780} />

- Divide el costo base fijo de cada transacción en cargos separados por el trabajo que la transacción realmente causa
- Mantiene una transferencia estándar de ETH entre cuentas existentes en 21.000 gas
- Hace que una transferencia que crea una nueva cuenta pague por esa cuenta, elevando su costo a unos 204.600 gas

Hoy en día, cada transacción de Ethereum paga el mismo costo base fijo de 21.000 gas, ya sea un pago simple o la creación de una nueva cuenta que cada nodo debe almacenar para siempre. El **Gas de transacción intrínseco basado en recursos (o EIP-2780)** desglosa ese costo fijo en sus partes: verificar la firma del remitente y actualizar su cuenta, acceder al destinatario y escribir el nuevo saldo del destinatario. Para una transferencia de ETH a una cuenta existente, estos siguen sumando 21.000 gas, por lo que los pagos diarios cuestan lo mismo que antes.

La diferencia radica en las transferencias que crean una nueva cuenta. Enviar ETH a una dirección que nunca ha tenido nada agrega un nuevo registro permanente al estado de Ethereum. Bajo la EIP-2780, esa transferencia también paga el [cargo por creación de estado](#state-creation-gas-cost-increase) establecido por la EIP-8037, actualmente de 183.600 gas, para un total de aproximadamente 204.600 gas, casi diez veces más que una transferencia estándar. El cargo sigue el costo por byte de estado de la EIP-8037, por lo que puede cambiar si se actualiza ese precio.

**Lo que esto significa para las billeteras y aplicaciones**: el cargo por cuenta nueva se aplica después de que se acepta una transacción, no en la comprobación que decide si es válida. Una transferencia a una nueva dirección enviada con muy poco gas aún se incluye en un bloque, pero no se mueve ningún ETH y el remitente pierde la tarifa. Las billeteras, los intercambios y las aplicaciones que utilizan un límite de gas fijo como 21.000, o que asumen que una transferencia minada siempre tuvo éxito, deben estimar el gas para cada transferencia en su lugar.

**Recursos**: [Especificación técnica de la EIP-2780](https://eips.ethereum.org/EIPS/eip-2780)

### Despliegue previo de fábrica determinista {#deterministic-factory-predeploy}

<EipTag upgrade="glamsterdam" id={7997} />

- Brinda a los desarrolladores una forma nativa de desplegar aplicaciones y billeteras de contratos inteligentes en exactamente la misma dirección en múltiples cadenas
- Permite a los usuarios tener la misma dirección de billetera inteligente en múltiples redes de capa 2 (L2), reduciendo la carga cognitiva, la confusión y el riesgo de pérdida accidental de fondos
- Reemplaza las soluciones alternativas que los desarrolladores usan actualmente para lograr esta paridad, haciendo que sea más fácil y seguro construir billeteras y aplicaciones multicadena

Si un usuario tiene hoy una billetera de contrato inteligente con cuentas en múltiples cadenas compatibles con la Máquina Virtual de Ethereum (EVM), a menudo termina con una dirección completamente diferente en diferentes redes. Esto no solo es confuso, sino que puede provocar la pérdida accidental de fondos.

El **Despliegue previo de fábrica determinista (o EIP-7997)** brinda a los desarrolladores una forma nativa e integrada de desplegar sus aplicaciones descentralizadas y billeteras de contratos inteligentes en exactamente la misma dirección en múltiples cadenas EVM, incluida la red principal de Ethereum, redes de capa 2 (L2) y más. Si se adopta, permitiría al usuario tener exactamente la misma dirección en cada cadena participante, reduciendo significativamente la carga cognitiva y el potencial de error del usuario.

El Despliegue previo de fábrica determinista funciona colocando permanentemente un programa de fábrica mínimo y especializado en una ubicación idéntica (específicamente, la dirección 0x12) en cada cadena compatible con EVM participante. Su objetivo es proporcionar un contrato de fábrica universal y estándar que pueda ser adoptado por cualquier red compatible con EVM; siempre que una cadena EVM participe y adopte este estándar, los desarrolladores podrán usarlo para desplegar sus contratos inteligentes en exactamente la misma dirección en esa red.

Esta estandarización simplifica la construcción y gestión de aplicaciones intercadena para los desarrolladores y el ecosistema en general. Los desarrolladores ya no tienen que escribir código personalizado y específico de la cadena para vincular su software a través de diferentes redes, sino que utilizan esta fábrica universal para generar exactamente la misma dirección para su aplicación en todas partes. Además, los exploradores de bloques, los servicios de seguimiento y las billeteras pueden identificar y vincular más fácilmente estas aplicaciones y cuentas a través de varias cadenas, creando un entorno multicadena más unificado y fluido para todos los participantes basados en Ethereum.

**Recursos**: [Especificación técnica de la EIP-7997](https://eips.ethereum.org/EIPS/eip-7997)

### Las transferencias y quemas de ETH emiten un registro {#eth-transfers-and-burns-emit-a-log}

<EipTag upgrade="glamsterdam" id={7708} />

- Genera automáticamente un registro permanente (log) cada vez que se transfiere o quema ETH
- Soluciona un punto ciego histórico que permite a las aplicaciones, intercambios y puentes detectar de manera confiable los depósitos de los usuarios sin herramientas de rastreo ad-hoc

A diferencia de los tokens (ERC-20), las transferencias regulares de ETH entre contratos inteligentes no emiten un recibo claro (registro estándar), lo que dificulta su seguimiento para los intercambios y las aplicaciones.

Las transferencias y quemas de ETH emiten un registro (o EIP-7708) hace que sea obligatorio para la red emitir un evento de registro estándar cada vez que se mueve o quema una cantidad de ETH distinta de cero.

Esto hará que sea mucho más fácil y confiable para las billeteras, los intercambios y los operadores de puentes rastrear con precisión los depósitos y movimientos sin herramientas personalizadas.

**Recursos**: [Especificación técnica de la EIP-7708](https://eips.ethereum.org/EIPS/eip-7708)

### Listas parciales de recibos de bloques eth/70 {#eth-70-partial-block-receipt-lists}

<EipTag upgrade="glamsterdam" id={7975} />

A medida que aumentamos la cantidad de trabajo que Ethereum puede hacer, las listas de recibos de esas acciones (los registros de datos de estas transacciones) se están volviendo tan grandes que podrían causar que los nodos de la red fallen al intentar sincronizar datos entre sí.

Ahora un requisito para todos los clientes de la capa de ejecución, las listas parciales de recibos de bloques eth/70 (o EIP-7975) introducen una nueva forma para que los nodos se comuniquen entre sí (eth/70) que permite dividir estas grandes listas en partes más pequeñas y manejables. eth/70 introduce un sistema de paginación para el protocolo de comunicación de la red que permite a los nodos desglosar las listas de recibos de bloques y solicitar de forma segura los datos en fragmentos más pequeños y manejables.

Este cambio evitaría fallas de sincronización de la red durante períodos de gran actividad. En última instancia, allana el camino para que Ethereum aumente su capacidad de bloques y procese más transacciones por bloque en el futuro, sin abrumar el hardware físico que sincroniza la cadena.

**Recursos**: [Especificación técnica de la EIP-7975](https://eips.ethereum.org/EIPS/eip-7975)

## Lecturas adicionales {#further-reading}

- [Hoja de ruta de Ethereum](/roadmap/)
- [Forkcast: Glamsterdam](https://forkcast.org/upgrade/glamsterdam)
- [Meta EIP de Glamsterdam](https://eips.ethereum.org/EIPS/eip-7773)
- [Anuncio en el blog de la actualización de prioridades del protocolo para 2026](https://blog.ethereum.org/2026/02/18/protocol-priorities-update-2026)
- [Podcast The Daily Gwei Refuel - Ethereum poscuántico, Glamsterdam se acerca](https://www.youtube.com/watch?v=qx9sd50uQjQ)

## Preguntas frecuentes {#faq}

### ¿Cómo se puede convertir ETH después de la bifurcación dura Glamsterdam? {#how-can-eth-be-converted-after-the-hardfork}

- **No se requiere ninguna acción para su ETH**: No hay necesidad de convertir o actualizar su ETH después de la actualización Glamsterdam. Los saldos de su cuenta seguirán siendo los mismos, y el ETH que posee actualmente seguirá siendo accesible en su forma existente después de la bifurcación dura.
- **¡Cuidado con las estafas!** <Emoji text="⚠️" /> **cualquiera que le indique que "actualice" su ETH está intentando estafarle.** No hay nada que deba hacer en relación con esta actualización. Sus activos permanecerán completamente inalterados. Recuerde, mantenerse informado es la mejor defensa contra las estafas.

[Más sobre cómo reconocer y evitar estafas](/security/scams/)

### ¿La actualización Glamsterdam afecta a todos los nodos y validadores de Ethereum? {#does-the-glamsterdam-upgrade-affect-all-ethereum-nodes-and-validators}

Sí, la actualización Glamsterdam requiere actualizaciones tanto para los [clientes de ejecución como para los clientes de consenso](/developers/docs/nodes-and-clients/). Debido a que esta actualización introduce la Separación proponente-constructor consagrada (ePBS), los operadores de nodos deberán asegurarse de que sus clientes estén actualizados para manejar las nuevas formas en que la red construye, valida y da fe de los bloques.

Todos los principales clientes de Ethereum lanzarán versiones compatibles con la bifurcación dura marcadas como de alta prioridad. Puede mantenerse al tanto de cuándo estarán disponibles estos lanzamientos en los repositorios de GitHub de los clientes, sus [canales de Discord](https://ethstaker.org/support), el [Discord de EthStaker](https://dsc.gg/ethstaker), o suscribiéndose al blog de Ethereum para recibir actualizaciones del protocolo.

Para mantener la sincronización con la red Ethereum después de la actualización, los operadores de nodos deben asegurarse de estar ejecutando una versión de cliente compatible. Tenga en cuenta que la información sobre los lanzamientos de clientes es sensible al tiempo, y los usuarios deben consultar las últimas actualizaciones para obtener los detalles más actuales.

### Como participante (staker), ¿qué debo hacer para la actualización Glamsterdam? {#as-a-staker-what-do-i-need-to-do-for-the-glamsterdam-upgrade}

Si hace staking en Hoodi, actualice tanto sus clientes de ejecución como de consenso antes de la activación. Utilice las [versiones compatibles con Hoodi y la guía para operadores](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule#client-releases). Este anuncio de la red de prueba no requiere ninguna acción por parte de los participantes de la Red principal. Siga los [Anuncios del protocolo en el blog de la EF](https://blog.ethereum.org/category/protocol) para el anuncio separado de la Red principal.

Para validar su configuración antes de que Glamsterdam se active en la Red principal, puede ejecutar un validador en redes de prueba. Las bifurcaciones de las redes de prueba también se anuncian en la lista de correo y en el blog.

### ¿Qué mejoras incluirá Glamsterdam para el escalado de la L1? {#what-improvements-will-glamsterdam-include-for-l1-scaling}

La característica principal es ePBS (EIP-7732), que separa la pesada tarea de validar las transacciones de la red de la tarea de alcanzar el consenso. Esto amplía la ventana de propagación de datos de 2 segundos a aproximadamente 9 segundos, desbloqueando la capacidad de Ethereum para manejar de forma segura una capacidad de procesamiento de transacciones mucho mayor y acomodar más blobs de datos para las redes de capa 2.

### ¿Glamsterdam reducirá las tarifas en Ethereum (capa 1)? {#will-glamsterdam-lower-fees-on-ethereum-layer-1}

No directamente. Bajo el [gas de transacción intrínseco basado en recursos (EIP-2780)](#reduce-intrinsic-transaction-gas-costs), una transferencia estándar de ETH entre cuentas existentes sigue costando 21.000 gas. Las acciones que crean un nuevo estado, como enviar ETH a una dirección completamente nueva, se vuelven más caras, porque ahora pagan por los datos permanentes que agregan.

A más largo plazo, Glamsterdam introduce las Listas de acceso a nivel de bloque (BALs). Esto permite el procesamiento en paralelo y prepara a la L1 para manejar de manera segura límites de gas generales más altos en el futuro, lo que probablemente reducirá los costos de gas por transacción a medida que crezca la capacidad.

### ¿Habrá algún cambio en mis contratos inteligentes existentes después de Glamsterdam? {#will-my-smart-contracts-change}

Glamsterdam cambia los costos de gas para algunas operaciones. Los contratos y herramientas que dependen de estipendios de gas fijos, límites codificados o suposiciones sobre el gas restante pueden necesitar cambios. Pruebe las rutas críticas y la estimación de gas en Sepolia o en Hoodi después de la activación. La [guía de impacto de la reevaluación de precios de Glamsterdam](https://blog.ethereum.org/2026/08/24/glamsterdam-repricing-testing#impact) explica qué verificar.

La actualización también incluye cambios para los desarrolladores de contratos:

- La [EIP-7954](https://eips.ethereum.org/EIPS/eip-7954) aumenta el tamaño máximo del código del contrato desplegado de 24 KiB a 64 KiB.
- El despliegue previo de fábrica determinista (o EIP-7997) introduce un contrato de fábrica universal e integrado. Permite a los desarrolladores desplegar sus aplicaciones y billeteras de contratos inteligentes en exactamente la misma dirección en todas las cadenas EVM participantes.
- Si su aplicación depende de un rastreo complejo para encontrar transferencias de ETH, Las transferencias y quemas de ETH emiten un registro (o EIP-7708) le permitirá cambiar al uso de registros para una contabilidad más simple y confiable.
- El aumento del costo de gas de creación de estado (o EIP-8037) y la actualización del costo de gas de acceso al estado (o EIP-8038) introducen nuevos modelos de sostenibilidad que cambiarán ciertos costos de despliegue de contratos, ya que la creación de nuevas cuentas o almacenamiento permanente tendrá una nueva tarifa fija estandarizada basada en el tamaño de los datos creados.

### ¿Cómo afectará Glamsterdam al almacenamiento de los nodos y a los requisitos de hardware? {#how-will-glamsterdam-affect-node-storage-and-hardware-requirements}

Los cambios programados de Glamsterdam abordan el crecimiento del estado y facilitan que los nodos manejen bloques más grandes:

- La [EIP-8037](#state-creation-gas-cost-increase) aumenta el costo de agregar datos permanentes. Su precio está modelado en 120 GiB de crecimiento del estado por año con un límite de gas del bloque de 150 millones y el uso esperado; el crecimiento real depende del límite de gas y la actividad de la red.
- Las listas parciales de recibos de bloques eth/70 (o EIP-7975) permiten a los nodos solicitar recibos de bloques paginados, lo que divide las listas de recibos de bloques con gran cantidad de datos en fragmentos más pequeños para evitar bloqueos y problemas de sincronización a medida que Ethereum escala.
