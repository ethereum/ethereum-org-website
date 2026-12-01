---
title: "Cómo verificar y eliminar una delegación EIP-7702"
description: "Una guía paso a paso sobre las delegaciones EIP-7702: verifica si tu cuenta de Ethereum ejecuta el código de un contrato inteligente, decide si es seguro y elimínala."
lang: es
---

Desde la [actualización Pectra](/roadmap/pectra/) en mayo de 2025, una cuenta de Ethereum común puede ceder su comportamiento a un [contrato inteligente](/glossary/#smart-contract). A esto se le llama una **delegación EIP-7702**. Las billeteras la usan para funciones útiles, como el procesamiento por lotes de varias acciones en una sola transacción o permitir que otra persona pague tu [gas](/glossary/#gas). Pero una sola firma también puede darle a un contrato el control sobre todo en tu cuenta.

Esta guía te muestra cómo verificar si tu cuenta tiene una delegación, cómo decidir si es una que esperas y cómo eliminarla.

## Qué es realmente una delegación {#what-a-delegation-is}

Piénsalo como un poder notarial. Tu cuenta mantiene su dirección, su saldo y su clave privada, pero cada vez que es llamada, o recibe ETH, ejecuta el código del contrato en el que delegaste.

Vale la pena saber tres cosas de antemano:

- **Se mantiene en su lugar.** Una delegación no caduca. Permanece hasta que la reemplaces o la elimines.
- **Puede aplicarse en más de una red.** Algunas delegaciones se firman para funcionar en todas las redes que admiten EIP-7702, no solo en la que estabas usando.
- **Tu clave privada sigue funcionando.** Delegar no te bloquea el acceso. Tu clave aún puede reemplazar o eliminar la delegación, siempre y cuando nadie más la tenga.

## Paso 1: Verifica tu cuenta {#step-1-check-your-account}

1. Busca tu dirección en un explorador de bloques, como [Blockscout](https://eth.blockscout.com/) o [Etherscan](https://etherscan.io/). [Revoke.cash](https://revoke.cash/) también enumera las delegaciones en muchas redes en su pestaña "Delegations" (Delegaciones), pero no puede eliminarlas.
2. En la página de la dirección, busca una línea que muestre una dirección delegada o "EIP-7702". Si está ahí, tu cuenta está delegada, y el nombre o la dirección que se muestra es el contrato que tu cuenta ejecuta ahora.
3. **Repite esto en cada red que uses**, incluidas aquellas donde tu saldo esté vacío en este momento. Una delegación allí puede tomar cualquier cosa que envíes a continuación. Una delegación en una red no se mostrará en el explorador de otra red.

Si no hay delegación, no hay nada que eliminar en esa red.

Si prefieres no depender de las etiquetas de un explorador: el código de una cuenta delegada tiene 23 bytes de longitud, `0xef0100` seguido de la dirección de 20 bytes del contrato en el que delega. Una cuenta normal sin delegación no tiene ningún código. Los desarrolladores pueden leer este código directamente con el método JSON-RPC [`eth_getCode`](/developers/docs/apis/json-rpc/#eth-getcode).

## Paso 2: Decide si es lo que esperas {#step-2-decide-whether-you-expect-it}

Pregúntate:

- **¿Activaste conscientemente una función de "cuenta inteligente" en tu billetera?** Si es así, tu billetera debería reconocer el contrato que configuró.
- **¿El explorador lo nombra igual que tu billetera?** Los exploradores etiquetan los contratos de billeteras comunes por su nombre. Un nombre que coincida con tu billetera es una buena señal. Un contrato sin nombre o sin verificar no lo es. ethereum.org también mantiene una breve lista de [implementaciones conocidas](/roadmap/pectra/7702/#known-implementations) que han sido auditadas.
- **¿Un sitio web te pidió que la firmaras?** Según el estándar EIP-7702, se supone que las aplicaciones no deben pedirte que firmes una delegación, y se supone que las billeteras no deben permitírselo. Un sitio web que solicite una es una señal de alerta.

Toda delegación necesita la firma de tu clave privada. Si no reconoces el contrato y no lo configuraste a través de tu billetera, o bien firmaste algo sin darte cuenta de qué era, o alguien más tiene tu clave. **Si no puedes descartar lo segundo, ve directamente al Paso 4.** Eliminar la delegación no servirá de nada mientras un atacante siga teniendo tu clave.

## Paso 3: Elimina la delegación {#step-3-remove-the-delegation}

Puedes eliminar una delegación firmando una nueva que apunte a la **dirección cero** (`0x0000000000000000000000000000000000000000`). Eso borra el código de tu cuenta y la convierte de nuevo en una cuenta normal.

1. **Usa la opción de tu billetera.** Algunas billeteras la llaman "eliminar delegación", "revocar" o "cambiar a una cuenta estándar". Si la tuya no la ofrece, pregunta a tu proveedor de billetera. Elimina una delegación solo desde dentro de tu billetera: un sitio web que ofrezca hacerlo pidiendo una firma es una estafa.
2. **No recargues una cuenta comprometida para pagar la tarifa.** Un contrato delegado malicioso se ejecuta cada vez que tu cuenta recibe ETH, por lo que puede estar programado para tomar ese ETH de inmediato. Si la cuenta no tiene ETH para la tarifa y no puedes agregar un poco de manera segura, considérala perdida y ve al Paso 4.
3. **Confirma que funcionó.** Busca tu dirección nuevamente. La dirección delegada debería haber desaparecido.
4. **Repite en cada red afectada.**

## Paso 4: Cuando eliminarla no es suficiente {#step-4-when-removing-it-isnt-enough}

Eliminar una delegación solo soluciona la delegación. Mueve tus fondos a una **nueva billetera con una nueva frase de recuperación** si:

- no recuerdas haber firmado nada que configurara esta delegación,
- ingresaste tu frase de recuperación o clave privada en algún sitio web o aplicación,
- los fondos siguen saliendo de tu cuenta después de que la delegación ha desaparecido, o
- no puedes eliminar la delegación.

Luego, verifica también las aprobaciones de tokens en tu cuenta antigua, utilizando nuestra guía sobre [cómo revocar el acceso a contratos inteligentes](/guides/how-to-revoke-token-access/).

## Cómo evitar esto en el futuro {#how-to-avoid-this}

- **Nunca firmes una delegación que solicite un sitio web.** En su lugar, usa las propias funciones de cuenta inteligente de tu billetera.
- **Lee cada solicitud de firma.** Si tu billetera muestra un contrato que no reconoces, o dice que estás cambiando el código de tu cuenta, detente.
- **Usa una billetera de hardware para cualquier cantidad importante.** Las [pautas de billeteras de hardware](/roadmap/pectra/7702/#hardware-wallet-guidelines) de ethereum.org dicen que las billeteras de hardware no deberían exponer delegaciones arbitrarias y deberían usar una lista de contratos delegadores confiables.

<br />

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
<div>¿Quieres aprender más?</div>
<ButtonLink href="/guides/">
Mira nuestras otras guías
</ButtonLink>
</AlertContent>
</Alert>

## Preguntas frecuentes {#frequently-asked-questions}

### ¿Eliminar una delegación cuesta dinero? {#does-removing-a-delegation-cost-money}

Sí, una pequeña tarifa de red, como cualquier transacción. Quien envíe la transacción la paga.

### ¿Eliminar una delegación afectará mis tokens o NFT? {#will-removing-a-delegation-affect-my-assets}

No. Tus activos permanecen en tu cuenta. Solo pierdes las funciones que proporcionaba el contrato delegado.

### Eliminé la delegación. ¿Aún necesito revocar las aprobaciones de tokens? {#do-i-still-need-to-revoke-approvals}

Posiblemente. Una delegación y una aprobación de token son cosas diferentes, así que verifica ambas.

### ¿Alguien puede delegar mi cuenta sin mi firma? {#can-someone-delegate-without-my-signature}

No. Toda delegación debe firmarse con la clave privada de tu cuenta. Si encuentras una que no esperabas, o bien firmaste algo sin darte cuenta de qué era, o tu clave está expuesta.
