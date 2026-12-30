---
title: "Preparando a Ethereum para las computadoras cuánticas"
description: "Lo que las computadoras cuánticas podrían significar para Ethereum, cómo se está preparando Ethereum con seguridad poscuántica, cuándo ocurrirán los cambios y si necesitas hacer algo."
lang: es
image: /images/roadmap/roadmap-future.png
alt: "Hoja de ruta de Ethereum"
template: roadmap
---

<Alert variant="update">
<AlertContent>
<AlertTitle size="lg">La mayoría de los titulares de ETH no necesitan mover sus ETH hoy debido a la computación cuántica</AlertTitle>
<AlertDescription>

Ninguna computadora cuántica demostrada públicamente puede romper la criptografía de Ethereum. Máquinas más potentes podrían algún día romper parte de ella, por lo que Ethereum se está preparando con mucha antelación.

Está previsto que los validadores hagan la transición primero, y las cuentas podrán optar por hacerlo más adelante. [Consulta el orden y las fechas planificadas](#timeline). Ninguna de estas actualizaciones es una fecha límite para los usuarios de billeteras.

Esto se trata solo de computadoras cuánticas. Las estafas y el robo de frases de recuperación son un riesgo hoy en día, así que [sigue protegiendo tu billetera](/security/ethereum/).

</AlertDescription>
</AlertContent>
</Alert>

## ¿Por qué es importante la resistencia cuántica? {#why-quantum-resistance-matters}

Ethereum utiliza criptografía para demostrar quién es dueño de qué. Cuando envías una transacción, tu billetera la firma con una clave secreta. Cualquiera puede verificar la firma, pero solo el propietario de la clave puede crearla. Los [validadores](/glossary/#validator), las computadoras que protegen a Ethereum, firman sus votos sobre nuevos bloques de la misma manera.

Una computadora cuántica lo suficientemente potente podría descifrar una clave secreta a partir de información pública y falsificar estas firmas. Las computadoras cuánticas actuales son demasiado pequeñas y cometen demasiados errores para hacer esto. Nadie sabe cuándo existirá una máquina capaz, pero [las estimaciones de investigación sobre la máquina necesaria para romper las firmas actuales](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) son cada vez menores.

Actualizar temprano es como cambiar las cerraduras antes de que alguien tenga una llave que encaje. Le da a Ethereum tiempo para diseñar, probar e implementar nuevos métodos de seguridad cuidadosamente, en lugar de apresurar un cambio bajo presión.

## ¿Cómo se está preparando Ethereum? {#the-plan}

Ethereum planea reemplazar las partes en riesgo con métodos basados en funciones hash. Este es un tipo de criptografía que Ethereum ya utiliza, y que se espera que se mantenga segura contra las computadoras cuánticas cuando se usa con parámetros lo suficientemente grandes. El trabajo abarca tres áreas.

### Proteger las cuentas {#protecting-accounts}

Una actualización planificada permitirá a las billeteras agregar nuevos tipos de firmas, incluidas las resistentes a ataques cuánticos. Un objetivo es permitir que las personas conserven una cuenta existente y cambien cómo está protegida, en lugar de mover cada token a una nueva dirección. La compatibilidad variará entre billeteras y tipos de cuentas. Agregar un nuevo tipo de firma no es suficiente por sí solo: la clave original de la cuenta también debe retirarse para que no pueda eludir la nueva. Los cambios [planificados para la actualización Bogotá](/roadmap/hegota/#other-scheduled-changes) están diseñados para hacer eso posible. Algunas aplicaciones, como los protocolos DeFi y los puentes, también pueden necesitar sus propias actualizaciones de seguridad.

### Proteger la red {#protecting-the-network}

Los validadores pasarán a firmas resistentes a la computación cuántica. Estas son mucho más grandes que las actuales, y los validadores firman votos constantemente. Para mantener la red funcionando sin problemas, los investigadores están desarrollando una forma de combinar muchas firmas en una pequeña prueba que cualquiera pueda verificar. Hasta que eso esté listo, el plan es que [menos validadores voten a la vez](#timeline).

### Proteger las redes de escalado {#protecting-scaling-networks}

Las redes de [capa 2](/layer-2/) publican datos en Ethereum para que cualquiera pueda verificarlos. El método que utiliza Ethereum para verificar esos datos, los [compromisos KZG](/roadmap/danksharding/#what-is-kzg), podría ser vulnerado por una computadora cuántica, por lo que el plan es reemplazarlo. Cada red de capa 2 también necesitará actualizar sus propios sistemas, como puentes y claves de administrador.

## ¿Cuándo ocurrirán los cambios? {#timeline}

Los cambios llegarán paso a paso, a través de varias actualizaciones de la red. Las actualizaciones planificadas aún pueden cambiar antes de que se implementen.

Hay dos fechas programadas:

- **7 de enero de 2027**: Una pausa temporal en los recortes de atestadores ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)) entra en vigor en la Red principal a las 06:27:35 UTC. Es una precaución que evita que las firmas de validadores falsificadas se utilicen para penalizar a muchos validadores a la vez. Los operadores de nodos y los validadores deben [actualizar sus clientes](/staking/#validator-notice) antes de esa fecha.
- **26 de enero de 2027**: La [actualización Glamsterdam](/roadmap/glamsterdam/) está programada para la Red principal.

Las actualizaciones posteriores a Glamsterdam no tienen fechas confirmadas. Forkcast proyecta el primer trimestre de 2027 para Heze e Izar, pero esa es una estimación de trabajo, no una decisión. A partir de la [llamada de desarrolladores principales del 29 de diciembre de 2026](https://forkcast.org/calls/acde/252/), el orden planificado es:

- **Heze, con un acompañante de la capa de ejecución (fecha abierta)**: Los validadores y los constructores de bloques pueden registrar claves resistentes a ataques cuánticos, conocidas como claves leanXMSS ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)). Esto prepara para el cambio, pero no cambia la forma en que nadie firma. La bifurcación acompañante aún no tiene nombre.
- **Izar (fecha abierta)**: Los validadores pasan a firmas resistentes a ataques cuánticos. Los desarrolladores principales [programaron PQ Orbit para Izar](https://forkcast.org/calls/acdc/194/) el 22 de diciembre de 2026. PQ Orbit ([EIP-8558](https://eips.ethereum.org/EIPS/eip-8558)) es un diseño provisional y todavía es un borrador. Según ese borrador:
  - Los validadores firman con firmas leanXMSS basadas en hash, que no se combinan en una sola prueba. Para mantener los bloques manejables, solo los validadores más grandes y una muestra rotativa del resto votan en cada [época](/glossary/#epoch).
  - Las claves de validadores actuales (BLS) se desactivan. Para mantenerse activo, un validador necesita un registro de clave finalizado o una consolidación válida en otro validador. Los demás son retirados. La fecha límite de registro y las reglas para el registro tardío aún están abiertas.
  - El comité de sincronización, del que dependen los clientes ligeros hoy en día, se elimina. Su reemplazo no se ha decidido.
- **Bogotá (objetivo de trabajo: finales del primer trimestre o principios del segundo trimestre de 2027)**: Las transacciones de marco ([EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)) permiten que las cuentas opten por firmas resistentes a ataques cuánticos. Las cuentas no se mueven automáticamente, y las billeteras deben agregar compatibilidad primero. Los desarrolladores principales mantuvieron este objetivo en la llamada del 29 de diciembre, pero no es una fecha confirmada.

Algunos trabajos aún no están asignados a una actualización:

- **Combinación de firmas**: Una vez que leanVM, el software que combina muchas firmas en una sola prueba, esté listo, el objetivo es que todos los validadores vuelvan a votar en cada época. El equipo que lo está desarrollando estima que leanVM estará listo para fines de julio de 2027, después de la verificación formal y las auditorías. Esa no es una fecha de actualización.
- **Datos y firmas de usuarios**: Los investigadores también planean reemplazar los compromisos KZG con compromisos de datos basados en hash, y combinar las firmas de los usuarios. Estos podrían llegar en diferentes actualizaciones.

**¿Qué significa "primera mitad de 2027"?** Es el [objetivo que Ethlabs ha establecido](https://pq.ethereum.org/plan/) para la transición poscuántica de Ethereum. No es una garantía de que cada parte de la red será resistente a ataques cuánticos para entonces, y no es una fecha límite para los usuarios de billeteras. Las billeteras y aplicaciones adoptarán los nuevos métodos gradualmente, dependiendo de cuándo cada una agregue compatibilidad.

## ¿Qué necesitan hacer los usuarios? {#what-users-need-to-do}

**La mayoría de los titulares no necesitan hacer nada hoy.** Sigue usando tu billetera como de costumbre. Se planean nuevas formas de proteger una cuenta, pero la compatibilidad variará según la billetera. Sigue los anuncios oficiales de tu billetera para saber qué será compatible y cuándo.

Si tienes una cantidad significativa de ETH, o tienes claves de otros, consulta la guía más reciente a continuación antes de cambiar tu configuración. Ten cuidado con cualquier cosa que se venda como una forma de hacer que tu cuenta sea segura contra la computación cuántica ahora.

**Nunca compartas tu frase de recuperación** con nadie que diga que puede hacer que tu billetera sea segura contra la computación cuántica. Eso es una estafa. Ignora a cualquiera que te pida "migrar" o "registrar" las claves de tu billetera, o enviar tus ETH a algún lugar para actualizarlos.

<Card size="lg" title="Sigue el trabajo poscuántico de Ethereum" description="pq.ethereum.org hace un seguimiento del plan, el progreso y la investigación, con guías para titulares, desarrolladores, participantes (stakers) y equipos de infraestructura." ctaLabel="Mira lo que significa para ti" href="https://pq.ethereum.org/for-you/" />

### Si operas un validador {#validators}

Hay actualizaciones de clientes para instalar antes del 7 de enero y el 26 de enero de 2027: [consulta el aviso para validadores](/staking/#validator-notice).

El registro de claves poscuánticas aún no está activo, por lo que no hay nada que registrar hoy. Según el borrador actual de Izar, un validador necesitaría una clave registrada o una consolidación válida para mantenerse activo. [Consulta quién registra una clave y qué sigue abierto](/roadmap/hegota/#registration).

### Si desarrollas en Ethereum {#developers}

- **Audita cada lugar donde tus contratos verifican firmas**, incluyendo `ecrecover`, permisos y verificadores personalizados. [EIP-8151](https://eips.ethereum.org/EIPS/eip-8151), planificada para Bogotá, cambia cómo `ecrecover` trata las cuentas migradas y cuánto cuesta, así que no reenvíes 3000 de gas fijos. No cubre los verificadores de firmas personalizados, los cuales debes revisar por separado.
- **Prueba los permisos de tokens (EIP-2612) y las autorizaciones de transferencia (EIP-3009)** con cuentas migradas.
- **Si tus contratos usan `SELFDESTRUCT`**, revisa la [regla planificada para Bogotá](/roadmap/hegota/#selfdestruct). Según el borrador de la EIP-8141, una cuenta que envía una transacción de marco y se destruye a sí misma mantendría su nonce, código y almacenamiento, mientras que su saldo aún se transfiere. Otros usos seguirían funcionando como lo hacen hoy.

[Guía completa para desarrolladores y equipos de infraestructura](https://pq.ethereum.org/for-you/)

## Conceptos erróneos comunes {#misconceptions}

- **"Las computadoras cuánticas ya pueden robar cripto."** Ninguna computadora cuántica demostrada públicamente puede romper las firmas que protegen las cuentas de Ethereum.
- **"Las computadoras cuánticas romperán todo Ethereum."** Solo parte de su criptografía está en riesgo. No se sabe que las funciones hash que utilizan los nuevos métodos de Ethereum puedan ser rotas por computadoras cuánticas.
- **"Todos deben cambiar de billetera para la primera mitad de 2027".** No. Ese es el [objetivo de Ethlabs para la transición de la red](https://pq.ethereum.org/plan/), no una fecha límite para que las billeteras, aplicaciones o usuarios hagan el cambio. [La mayoría de los titulares no necesitan actuar hoy](https://pq.ethereum.org/for-you/).
- **"Necesito comprar una billetera o token seguro contra la computación cuántica."** No hay nada que necesites comprar. Desconfía de cualquiera que venda uno.
- **"Tendré que mover todos mis tokens a una nueva dirección."** No necesariamente. Las transacciones de marco tienen como objetivo permitir que las cuentas existentes cambien la forma en que están protegidas. Algunas opciones, como ciertas cuentas inteligentes, usan una nueva dirección, así que verifica qué es compatible con tu billetera.

## Preguntas frecuentes {#faq}

<ExpandableCard title="¿Qué pasa con las billeteras inactivas?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

Esta sigue siendo una pregunta abierta. Algunas cuentas no se han utilizado durante años. Es posible que sus propietarios no sepan que necesitan hacer el cambio, o que hayan perdido el acceso. La comunidad de Ethereum aún no ha acordado cómo manejarlas. Si aún controlas una cuenta inactiva, es posible que puedas cambiarla una vez que los nuevos métodos estén disponibles y tu billetera sea compatible con ellos.

</ExpandableCard>

<ExpandableCard title="¿Están algunas cuentas más expuestas que otras?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

Sí. Una futura computadora cuántica necesitaría la clave pública de una cuenta para atacarla, y no todas las cuentas han revelado una.

Recibir ETH no revela la clave pública de una cuenta de Ethereum ordinaria. Solo su dirección es visible. Enviar una transacción revela la clave pública en cadena. Algunas firmas fuera de la cadena, como iniciar sesión en una aplicación o aprobar un permiso de token, también pueden revelarla a quien vea la firma, incluso si la cuenta nunca ha enviado una transacción.

Solo las cuentas cuyas claves públicas nunca han sido reveladas tienen esta protección adicional. No es una solución permanente, porque usar la cuenta revela la clave.

</ExpandableCard>

<ExpandableCard title="¿Cómo sabré cuándo hacer el cambio?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

Sigue los anuncios oficiales de tu billetera. La compatibilidad variará, y no todas las billeteras la agregarán al mismo tiempo. También puedes [seguir el progreso y la guía más reciente en pq.ethereum.org](https://pq.ethereum.org/for-you/). Desconfía de los mensajes inesperados que te insten a actuar rápidamente.

</ExpandableCard>

<ExpandableCard title="¿EIP-7702 hace que mi cuenta sea segura contra la computación cuántica?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

No por sí solo. Una delegación de EIP-7702 agrega código de contrato inteligente a tu cuenta, pero tu clave original aún la controla. Una cuenta segura contra la computación cuántica necesita un nuevo tipo de firma y una forma de retirar la clave antigua.

</ExpandableCard>

<ExpandableCard title="¿Qué pasa con los fondos en aplicaciones DeFi, puentes o redes de capa 2?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

Cambiar tu cuenta protege lo que esa cuenta controla. Las aplicaciones, los puentes y las redes de capa 2 tienen su propia seguridad y la actualizarán por separado. Sigue los propios anuncios de cada proyecto para conocer sus planes.

</ExpandableCard>

## Lecturas adicionales {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_: planes, progreso e investigación sobre el trabajo poscuántico de Ethereum
- [Rastreador de transición PQAI](https://forkcast.org/pqai/) - _Forkcast_: estado de las actualizaciones y propuestas
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_: por qué el trabajo se está realizando ahora
- [Preparando a Ethereum para la IA avanzada](/roadmap/security/ai-resilience/): cómo Ethereum está fortaleciendo su software y criptografía contra los avances en IA
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_: estimaciones de la computadora cuántica necesaria para romper las firmas actuales
