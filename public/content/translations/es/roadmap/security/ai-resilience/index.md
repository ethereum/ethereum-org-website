---
title: Preparando a Ethereum para la IA avanzada
description: "Cómo los avances en IA cambian la seguridad de Ethereum, qué está y qué no está en riesgo, y cómo se está fortaleciendo el protocolo en respuesta."
lang: es
image: /images/roadmap/roadmap-security.png
alt: "Hoja de ruta de Ethereum"
template: roadmap
summaryPoints:
  - Las herramientas de IA ahora encuentran errores de software más rápido de lo que las personas pueden revisarlos, y ayudan tanto a atacantes como a defensores
  - La respuesta de Ethereum es el fortalecimiento, a través de criptografía conservadora, verificación formal y muchos equipos independientes
  - La IA y la computación cuántica no requieren que la mayoría de los titulares de ETH hagan nada hoy
---

En solo unos pocos años, los modelos de IA han pasado de apenas terminar una línea de código a encontrar vulnerabilidades reales en algunos de los softwares más revisados del mundo. Para una red construida para proteger valor durante décadas, eso cambia el panorama de seguridad. Esta página explica qué cambia la IA para Ethereum, qué no cambia y cómo se está fortaleciendo el protocolo en respuesta.

La Fundación Ethereum se está preparando para la IA avanzada y [la amenaza de las computadoras cuánticas](/roadmap/security/quantum-resistance/) en conjunto, porque gran parte del mismo trabajo aborda ambas. El objetivo es un Ethereum que sea "poscuántico" y "pos-IA": construido para mantenerse seguro en un mundo con ambos.

<ExpandableCard title="¿Está Ethereum en riesgo por la IA hoy en día?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked is ethereum at risk from AI today?">

Ninguna técnica de IA conocida públicamente puede romper las firmas que protegen las cuentas de Ethereum, y la mayoría de los titulares de ETH no necesitan hacer nada debido a la IA. El riesgo más cercano está en el software: la IA está facilitando la búsqueda de errores en el código, razón por la cual los equipos que construyen los clientes y aplicaciones de Ethereum están fortaleciendo su código ahora. Los investigadores también esperan que la IA acelere la investigación que eventualmente podría debilitar las matemáticas detrás de las firmas actuales. Está planeado que los validadores pasen primero a firmas resistentes a ataques cuánticos. Hasta que lo hagan, las penalizaciones automáticas por votos conflictivos de los validadores quedan pausadas a partir del 7 de enero de 2027, porque una firma de grupo falsificada podría usarse para penalizar a muchos validadores a la vez.&#x2060;<sup>[[12]](#further-reading)</sup>

</ExpandableCard>

## Qué cambia la IA {#what-ai-changes}

La IA afecta la seguridad de Ethereum de dos maneras diferentes: acelera la búsqueda de errores en el software y puede acelerar la investigación sobre las matemáticas detrás de la [criptografía](/glossary/#cryptography).

### Encontrar errores en el software {#finding-bugs}

Los modelos de IA ya están encontrando errores en el software de producción más rápido de lo que las personas pueden revisarlos. La Fundación Ethereum señala que esto incluye miles de errores en el kernel de Linux, una de las bases de código más escrutadas del mundo.&#x2060;<sup>[[1]](#further-reading)</sup>

Todo lo construido en Ethereum es software: los clientes que ejecutan la red, los [contratos inteligentes](/glossary/#smart-contract) a partir de los cuales se construyen las aplicaciones y las billeteras que usan las personas. Las mismas herramientas que ayudan a los atacantes a encontrar una falla también ayudan a los defensores. Lo que importa es quién llega primero y qué tan rápido se soluciona la falla.

### Debilitar las matemáticas detrás de la criptografía {#weakening-the-math}

La criptografía se basa en problemas matemáticos que se cree que son muy difíciles de resolver. Las firmas de Ethereum, por ejemplo, se basan en problemas que involucran curvas elípticas. Los modelos de IA están comenzando a mejorar algoritmos que han perdurado durante décadas, y los investigadores de la Fundación Ethereum no esperan que las matemáticas detrás de la criptografía sean una excepción.&#x2060;<sup>[[1]](#further-reading)</sup>

Eso no significa que la IA romperá la criptografía de Ethereum. Como lo expresan los investigadores de la Fundación Ethereum:

> Esto no implica inmediatamente que la IA pueda o vaya a romper las suposiciones de dureza en las que se basa nuestra criptografía.

Pero añade incertidumbre sobre cuánto tiempo se mantendrán las suposiciones actuales. A diferencia de un ataque cuántico, un mejor algoritmo no necesitaría nuevos tipos de hardware: podría ejecutarse en las computadoras no cuánticas de hoy tan pronto como alguien lo encontrara.

Las suposiciones criptográficas también pueden debilitarse repentinamente. En diciembre de 2026, los investigadores de la Fundación Ethereum advirtieron que BN254, una curva elíptica utilizada por algunas aplicaciones de privacidad y sistemas de prueba de conocimiento cero, "ahora debe tratarse como insegura, incluso contra atacantes clásicos no cuánticos".&#x2060;<sup>[[2]](#further-reading)</sup> La advertencia no indicó cómo se encontró la debilidad. Se produjo días después de que las agencias de seguridad de EE. UU. dijeran que las empresas de IA habían revelado descubrimientos que afectaban a parte de la criptografía en uso, aunque evaluaron que no había una amenaza inmediata y generalizada.&#x2060;<sup>[[3]](#further-reading)</sup> La advertencia no afecta la seguridad del consenso de Ethereum ni de las cuentas ordinarias, y los ETH y tokens en billeteras ordinarias no requieren ninguna acción. Las personas que usan aplicaciones que dependen de BN254 deben seguir las pautas de esas aplicaciones.

## Cómo está respondiendo Ethereum {#how-ethereum-is-responding}

La respuesta de Ethereum a la IA no es una característica única. Es un compromiso con el **fortalecimiento**: hacer que cada capa sea más difícil de romper, incluso para un atacante con herramientas mucho mejores.

### Criptografía conservadora {#conservative-cryptography}

La Fundación Ethereum aboga por un cambio hacia la **criptografía basada en hash**, que se basa en algunas de las matemáticas más conservadoras y mejor estudiadas disponibles. Ethereum ya depende de la seguridad de las funciones hash. Los nuevos esquemas de firma aún necesitan una revisión cuidadosa de cómo usan esas funciones y de cómo se implementan. Los investigadores de la Fundación Ethereum recomiendan la familia de funciones hash Keccak para todo este trabajo, incluyendo Keccak-256, la función hash que Ethereum ha utilizado desde su lanzamiento, porque Keccak ha resistido años de intentos de romperla y todavía tiene un amplio margen de seguridad.&#x2060;<sup>[[4]](#further-reading)</sup>

El mismo movimiento protege contra las computadoras cuánticas, razón por la cual las dos amenazas comparten un plan. Las firmas de los validadores, las cuentas de usuario y los datos que publican los [rollups](/glossary/#rollups) cambiarían, aunque todavía se está decidiendo qué esquema de firma usarán las cuentas. [Cómo se está preparando Ethereum para las computadoras cuánticas](/roadmap/security/quantum-resistance/#the-plan) explica cada parte con más detalle.

### Verificación formal {#formal-verification}

Las pruebas pueden demostrar que el código funciona en los casos que alguien pensó en probar. La **verificación formal** va más allá: utiliza pruebas matemáticas para demostrar que el código se comporta exactamente como dice su especificación, lo que puede descartar clases enteras de errores que la especificación y la prueba cubren. Eso importa más cuando los atacantes pueden buscar errores a la velocidad de una máquina.

Los investigadores de Ethereum quieren que los componentes principales sean verificados formalmente. EthLib es un ejemplo: una biblioteca de los bloques de construcción de Ethereum, desde funciones hash y firmas hasta reglas de consenso, con pruebas verificadas por máquina.&#x2060;<sup>[[5]](#further-reading)</sup> La Fundación Ethereum también apoya la verificación formal de las zkEVM, los sistemas que prueban que las transacciones de Ethereum se ejecutaron correctamente, junto con los sistemas de prueba en los que se basan.&#x2060;<sup>[[6]](#further-reading)</sup>

### Seguridad antes que características {#security-before-features}

La Fundación Ethereum ha duplicado el tamaño de su equipo de seguridad del protocolo y ha retirado una de sus propias propuestas de la [actualización Hegotá](/roadmap/hegota/) originalmente planeada para liberar tiempo de ingeniería para el fortalecimiento.&#x2060;<sup>[[1]](#further-reading)</sup> En diciembre de 2026, convirtió la seguridad poscuántica y de IA en la máxima prioridad para todo su personal, "incluso a expensas del progreso en otras hojas de ruta".&#x2060;<sup>[[7]](#further-reading)</sup>

Un protocolo más simple también les da a los atacantes menos con qué trabajar. [Simplificar Ethereum](/roadmap/security/#simpler-and-more-efficient-protocol) y eliminar la deuda técnica es parte del mismo esfuerzo.

### Muchos equipos independientes {#independent-teams}

Ethereum se ejecuta en [varios clientes construidos de forma independiente](/developers/docs/nodes-and-clients/client-diversity/), lo que ayuda a limitar el daño que puede causar un error en cualquiera de ellos. El [programa de recompensas por errores](/bug-bounty/) recompensa a cualquiera que encuentre un problema y lo informe de manera responsable, y las herramientas de IA pueden ayudar a cada uno de estos equipos a encontrar y solucionar problemas más rápido.

## Qué significa esto para ti {#what-this-means-for-you}

- **Si tienes ETH:** la mayoría de los titulares no necesitan hacer nada hoy debido a estas amenazas. Si una actualización posterior te ofrece nuevas formas de asegurar tu cuenta, el soporte variará según la billetera, así que sigue los anuncios oficiales de tu billetera. **Ninguna actualización requerirá jamás que envíes tus ETH a nadie ni que compartas tu frase de recuperación.** Espera que los estafadores usen titulares sobre IA y criptografía rota para crear pánico.
- **Si ejecutas un validador:** mantén actualizado el software de tu cliente y [consulta el aviso actual para validadores](/staking/#validator-notice).
- **La IA también ha cambiado las estafas.** Los videos deepfake, las voces clonadas y los chatbots de IA que apuntan a sitios web falsos están en uso hoy en día. [Aprende a detectar estafas cripto](/security/scams/).
- **Si permites que agentes de IA usen tu billetera:** dales una cuenta separada solo con los fondos que necesitan y establece límites de gasto. [Aprende a gestionar aprobaciones y delegaciones](/security/ethereum/#manage-approvals-permits-and-delegations).
- **Si construyes en Ethereum:** asume que los atacantes tienen herramientas de IA que pueden leer tu código más rápido que cualquier humano. Usa auditorías, métodos formales y recompensas por errores, y usa las mismas herramientas de IA para buscar problemas antes de que lo hagan los atacantes. Si tu aplicación, rollup o puente depende de pruebas BN254, reexamina sus defensas ahora.

## Cronograma {#timeline}

La resiliencia a la IA comparte su cronograma con el [cambio a la criptografía segura contra la computación cuántica](/roadmap/security/quantum-resistance/#timeline). Estos son objetivos para la red, no compromisos ni fechas límite para los usuarios de billeteras, y pueden cambiar.

- **Heze, luego Izar (fechas abiertas):** Heze y un complemento de la capa de ejecución permiten a los validadores registrar claves resistentes a ataques cuánticos. Está planeado que Izar cambie a los validadores a ellas&#x2060;<sup>[[11]](#further-reading)</sup>
- **Bogotá (objetivo de trabajo: finales del primer trimestre o principios del segundo trimestre de 2027):** está planeado que esta actualización permita a las cuentas optar por firmas resistentes a ataques cuánticos. Los desarrolladores principales mantuvieron este objetivo el 29 de diciembre de 2026, pero no es una fecha confirmada&#x2060;<sup>[[11]](#further-reading)</sup>
- **Primera mitad de 2027 (objetivo de Ethlabs):** el objetivo que Ethlabs estableció el 8 de diciembre de 2026 para una capa base de Ethereum poscuántica y con resiliencia ante la IA. No significa que todas las billeteras, aplicaciones y redes de capa 2 se habrán trasladado para entonces&#x2060;<sup>[[8]](#further-reading)</sup>

<LinkWithArrow href="https://pq.ethereum.org/plan/">Consulta las últimas novedades sobre el plan poscuántico de Ethereum</LinkWithArrow>

## Preguntas frecuentes {#faq}

<ExpandableCard title="¿Puede la IA romper la criptografía de Ethereum?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked can AI break ethereum's cryptography?">

No hasta donde alguien haya demostrado. No se conoce públicamente ninguna técnica de IA que rompa las firmas que protegen las cuentas y los validadores de Ethereum, y muchos investigadores consideran poco probable una ruptura repentina. Se están preparando de todos modos, porque un mejor algoritmo podría aparecer en cualquier momento. Pasar a una criptografía conservadora basada en hash reduce ese riesgo.

</ExpandableCard>

<ExpandableCard title="¿Por qué la IA y la computación cuántica se tratan como un solo problema?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked why are AI and quantum treated as one problem?">

Ambas podrían debilitar las matemáticas en las que se basan las firmas actuales, y reemplazar la criptografía de curva elíptica con criptografía basada en hash aborda eso para ambas. Tratarlas como un solo programa evita dos migraciones separadas. El lado del software de la amenaza de la IA necesita su propia respuesta: fortalecimiento y verificación formal. Algunos investigadores ven los dos objetivos como separados en lugar de complementarios, y señalan que reescribir el software del cliente para una nueva criptografía añade nuevo código que asegurar.&#x2060;<sup>[[9]](#further-reading)</sup>

</ExpandableCard>

<ExpandableCard title="¿Significa &quot;pos-IA&quot; que Ethereum está a salvo de cualquier IA futura?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked does post-AI mean safe from any future AI?">

No. "Pos-IA" es un objetivo, no una garantía. Los investigadores de Ethlabs detrás del plan de 2027 lo describen como una criptografía que se basa en la menor cantidad de suposiciones posibles, y un software de cliente fortalecido contra modelos de IA que encuentran errores a escala.&#x2060;<sup>[[10]](#further-reading)</sup> Ningún sistema puede certificarse como seguro contra todas las capacidades futuras. El objetivo es hacer que Ethereum sea lo más difícil de romper posible y seguir mejorándolo.

</ExpandableCard>

## Lecturas adicionales {#further-reading}

1. [PQAI #0: Preparando a Ethereum para un mundo poscuántico y pos-IA](https://blog.ethereum.org/2026/11/23/pqai-0) - _Fundación Ethereum_
2. [Una advertencia de seguridad sobre la curva BN254](https://blog.ethereum.org/2026/12/06/bn254-security-warning) - _Fundación Ethereum_
3. [Declaración conjunta sobre los recientes avances en capacidades criptográficas y de ciberseguridad](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) - _CISA, NSA y ONCD_
4. [PQAI #1: Un hash para gobernarlos a todos: Keccak-256 para la era poscuántica y pos-IA de Ethereum](https://blog.ethereum.org/2026/11/24/pqai-1) - _Fundación Ethereum_
5. [EthLib: primitivas de Ethereum verificadas formalmente](https://github.com/ethereum/EthLib) - _GitHub_
6. [Proyecto zkEVM verificado](https://verified-zkevm.org/) - _Fundación Ethereum_
7. [PQAI #2: Modo de guerra criptográfica](https://blog.ethereum.org/2026/12/08/pqai-2) - _Fundación Ethereum_
8. [Plan poscuántico de Ethereum](https://pq.ethereum.org/plan/) - _Fundación Ethereum_
9. [Pensamientos iniciales sobre pqai27](https://hackmd.io/@mikeneuder/thoughts-on-pqai27) - _Mike Neuder_
10. [Una visión de Ethlabs sobre los cronogramas poscuánticos y pos-IA](https://ethereum-magicians.org/t/an-ethlabs-view-on-post-quantum-and-post-ai-timelines-pqai27/30351) - _Ethlabs_
11. [Llamada All Core Devs Execution #252, 29 de diciembre de 2026](https://forkcast.org/calls/acde/252/) - _Forkcast_
12. [Actualización de la capa de consenso para el 7 de enero de 2027: pausa temporal de las penalizaciones automáticas a atestadores](https://blog.ethereum.org/2026/12/29/cl-upgrade-jan727) - _Fundación Ethereum_

- [Preparando a Ethereum para las computadoras cuánticas](/roadmap/security/quantum-resistance/)
- [Por qué importa la seguridad](/security/)
