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
<AlertTitle size="lg">Tus ETH están seguros hoy. La mayoría de los titulares no necesitan hacer nada todavía.</AlertTitle>
<AlertDescription>

Ninguna computadora cuántica demostrada públicamente puede romper la criptografía de Ethereum. Máquinas más potentes podrían algún día romper parte de ella, por lo que Ethereum se está preparando con mucha antelación.

A diciembre de 2026, el [objetivo en el plan poscuántico de Ethereum](https://pq.ethereum.org/plan/) es la primera mitad de 2027 para una capa base de Ethereum poscuántica. Este es un objetivo para la red, no una fecha límite para los usuarios de billeteras. Las billeteras, aplicaciones y usuarios harán la transición con el tiempo.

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

Una actualización planificada permitirá a las billeteras agregar nuevos tipos de firmas, incluidas las resistentes a ataques cuánticos. El objetivo es que conserves tu cuenta existente y cambies cómo está protegida, en lugar de mover cada token a una nueva dirección. Agregar un nuevo tipo de firma no es suficiente por sí solo: la clave original de la cuenta también debe retirarse para que no pueda eludir la nueva. Los cambios [programados para la actualización Hegotá](/roadmap/hegota/#other-scheduled-changes) están diseñados para hacer eso posible. Algunas aplicaciones, como los protocolos DeFi y los puentes, también pueden necesitar sus propias actualizaciones de seguridad.

### Proteger la red {#protecting-the-network}

Los validadores pasarán a firmas resistentes a la computación cuántica. Estas son mucho más grandes que las actuales, y los validadores firman votos constantemente. Para mantener la red funcionando sin problemas, los investigadores están desarrollando una forma de combinar muchas firmas en una pequeña prueba que cualquiera pueda verificar.

### Proteger las redes de escalado {#protecting-scaling-networks}

Las redes de [capa 2](/layer-2/) publican datos en Ethereum para que cualquiera pueda verificarlos. El método que utiliza Ethereum para verificar esos datos, los [compromisos KZG](/roadmap/danksharding/#what-is-kzg), podría ser vulnerado por una computadora cuántica, por lo que será reemplazado. Cada red de capa 2 también necesitará actualizar sus propios sistemas, como puentes y claves de administrador.

## ¿Cuándo ocurrirán los cambios? {#timeline}

Los cambios llegarán paso a paso, a través de varias actualizaciones de la red. Las actualizaciones planificadas aún pueden cambiar antes de que se implementen.

A partir de diciembre de 2026, [el plan poscuántico de Ethereum](https://pq.ethereum.org/plan/) establece estos pasos:

- **Ahora**: Los equipos de investigación y de clientes están probando los nuevos métodos en redes de prueba.
- **Primer trimestre de 2027 (preferido)**: La [actualización de la red Hegotá](/roadmap/hegota/) está programada para permitir que las cuentas opten por firmas seguras contra la computación cuántica. La Fundación Ethereum prefiere lanzarla en este trimestre, pero los desarrolladores principales no han fijado una fecha. Las billeteras deberán ser compatibles con los nuevos métodos antes de que las personas puedan usarlos.
- **Firmas de validadores (aún no decidido)**: Hegotá está programada para permitir que los validadores registren claves resistentes a ataques cuánticos junto con las actuales ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)). Registrar una clave no cambia nada por sí solo, pero cada validador deberá registrar una antes del cambio. Aún se está decidiendo cómo harán la transición los validadores y si eso sucederá en Izar o en una actualización posterior.
- **Primera mitad de 2027 (objetivo)**: Una capa base de Ethereum poscuántica, el objetivo que Ethlabs estableció el 8 de diciembre de 2026.
- **Después de eso**: Las billeteras, aplicaciones y usuarios pasarán a los nuevos métodos. Esto llevará tiempo y no hay una fecha fija.

Ninguna de estas actualizaciones tiene una fecha confirmada todavía, y ninguna es una fecha límite para los usuarios de billeteras.

## ¿Qué necesitan hacer los usuarios? {#what-users-need-to-do}

**La mayoría de los titulares no necesitan hacer nada hoy.** Sigue usando tu billetera como de costumbre. Cuando los nuevos métodos estén listos, se espera que los proveedores de billeteras expliquen cómo hacer el cambio.

Si tienes una cantidad significativa de ETH, o tienes claves de otros, consulta la guía más reciente a continuación antes de cambiar tu configuración. Ten cuidado con cualquier cosa que se venda como una forma de hacer que tu cuenta sea segura contra la computación cuántica ahora.

**Nunca compartas tu frase de recuperación** con nadie que diga que puede hacer que tu billetera sea segura contra la computación cuántica. Eso es una estafa. Ignora a cualquiera que te pida "migrar" o "registrar" las claves de tu billetera, o enviar tus ETH a algún lugar para actualizarlos.

<Card size="lg" title="Sigue el trabajo poscuántico de Ethereum" description="pq.ethereum.org hace un seguimiento del plan, el progreso y la investigación, con guías para titulares, desarrolladores, participantes (stakers) y equipos de infraestructura." ctaLabel="Mira lo que significa para ti" href="https://pq.ethereum.org/for-you/" />

## Conceptos erróneos comunes {#misconceptions}

- **"Las computadoras cuánticas ya pueden robar cripto."** Ninguna computadora cuántica demostrada públicamente puede romper las firmas que protegen las cuentas de Ethereum.
- **"Las computadoras cuánticas romperán todo Ethereum."** Solo parte de su criptografía está en riesgo. No se sabe que las funciones hash que utilizan los nuevos métodos de Ethereum puedan ser rotas por computadoras cuánticas.
- **"Todos deben cambiar de billetera para la primera mitad de 2027".** No. El [plan poscuántico de Ethereum](https://pq.ethereum.org/plan/) establece un objetivo para la capa base de Ethereum, no una fecha límite para que todas las billeteras, aplicaciones o usuarios hagan el cambio. [La mayoría de los titulares no necesitan actuar hoy](https://pq.ethereum.org/for-you/).
- **"Necesito comprar una billetera o token seguro contra la computación cuántica."** No hay nada que necesites comprar. Desconfía de cualquiera que venda uno.
- **"Tendré que mover todos mis tokens a una nueva dirección."** El plan es permitirte conservar tu cuenta y cambiar la forma en que está protegida.

## Preguntas frecuentes {#faq}

<ExpandableCard title="¿Qué pasa con las billeteras inactivas?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

Esta sigue siendo una pregunta abierta. Algunas cuentas no se han utilizado durante años. Es posible que sus propietarios no sepan que necesitan hacer el cambio, o que hayan perdido el acceso. La comunidad de Ethereum aún no ha acordado cómo manejarlas. Si tienes una cuenta inactiva que aún controlas, podrás cambiarla una vez que los nuevos métodos estén disponibles.

</ExpandableCard>

<ExpandableCard title="¿Están algunas cuentas más expuestas que otras?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

Sí, un poco. Cuando una cuenta envía su primera transacción, su clave pública se vuelve visible en cadena. Una futura computadora cuántica necesitaría esa clave pública para atacar la cuenta. Las cuentas que solo han recibido fondos y nunca han tenido una firma publicada en cadena (como un permiso de token), muestran solo su dirección, lo que brinda cierta protección adicional. Esa protección termina la primera vez que la cuenta envía una transacción. Todas las cuentas aún deberían cambiar a los nuevos métodos una vez que estén disponibles.

</ExpandableCard>

<ExpandableCard title="¿Cómo sabré cuándo hacer el cambio?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

Se espera que tu proveedor de billetera te informe una vez que los nuevos métodos estén disponibles. También puedes [seguir el progreso y la guía más reciente en pq.ethereum.org](https://pq.ethereum.org/for-you/). Desconfía de los mensajes inesperados que te insten a actuar rápidamente.

</ExpandableCard>

<ExpandableCard title="¿EIP-7702 hace que mi cuenta sea segura contra la computación cuántica?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

No por sí solo. Una delegación de EIP-7702 agrega código de contrato inteligente a tu cuenta, pero tu clave original aún la controla. Una cuenta segura contra la computación cuántica necesita un nuevo tipo de firma y una forma de retirar la clave antigua.

</ExpandableCard>

<ExpandableCard title="¿Qué pasa con los fondos en aplicaciones DeFi, puentes o redes de capa 2?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

Cambiar tu cuenta protege lo que esa cuenta controla. Las aplicaciones, los puentes y las redes de capa 2 tienen su propia seguridad y la actualizarán por separado. Sigue los propios anuncios de cada proyecto para conocer sus planes.

</ExpandableCard>

## Lecturas adicionales {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_: planes, progreso e investigación sobre el trabajo poscuántico de Ethereum
- [Rastreador de transición PQAI](https://forkcast.org/pqai/) - _Forkcast_: estado en vivo de cada actualización y propuesta planificada
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_: por qué el trabajo se está realizando ahora
- [Preparando a Ethereum para la IA avanzada](/roadmap/security/ai-resilience/): cómo Ethereum está fortaleciendo su software y criptografía contra los avances en IA
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_: estimaciones de la computadora cuántica necesaria para romper las firmas actuales
