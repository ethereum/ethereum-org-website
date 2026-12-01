---
title: "Cómo verificar y eliminar una delegación EIP-7702"
description: "Una guía paso a paso sobre las delegaciones EIP-7702: verifique si su cuenta de Ethereum ejecuta el código de un contrato inteligente, decida si es seguro y elimínelo."
lang: es
---

Desde la [actualización Pectra](/roadmap/pectra/) en mayo de 2025, una cuenta de Ethereum común puede ceder su comportamiento a un [contrato inteligente](/glossary/#smart-contract). A esto se le llama una **delegación EIP-7702**. Las billeteras lo usan para funciones útiles, como el procesamiento por lotes de varias acciones en una sola transacción o permitir que otra persona pague su [gas](/glossary/#gas). Pero una sola firma también puede darle a un contrato el control sobre todo en su cuenta.

Esta guía le muestra cómo verificar si su cuenta tiene una delegación, cómo decidir si es una que usted espera y cómo eliminarla.

## Qué es realmente una delegación {#what-a-delegation-is}

Piense en ello como un poder notarial. Su cuenta mantiene su dirección, su saldo y su clave privada, pero cada vez que es llamada, o recibe ETH, ejecuta el código del contrato en el que delegó.

Vale la pena saber tres cosas de antemano:

- **Se mantiene en su lugar.** Una delegación no caduca. Permanece hasta que la reemplace o la elimine.
- **Puede aplicarse en más de una red.** Algunas delegaciones se firman para funcionar en todas las redes que admiten EIP-7702, no solo en la que estaba usando.
- **Su clave privada sigue funcionando.** Delegar no le bloquea el acceso. Su clave aún puede reemplazar o eliminar la delegación, siempre y cuando nadie más la tenga.

## Paso 1: Verifique su cuenta {#step-1-check-your-account}

1. Busque su dirección en un explorador de bloques, como [Blockscout](https://eth.blockscout.com/) o [Etherscan](https://etherscan.io/). [Revoke.cash](https://revoke.cash/) también enumera las delegaciones en muchas redes en su pestaña "Delegations" (Delegaciones), pero no puede eliminarlas.
2. En la página de la dirección, busque una línea que muestre una dirección delegada o "EIP-7702". Si está ahí, su cuenta está delegada, y el nombre o la dirección que se muestra es el contrato que su cuenta ejecuta ahora.
3. **Repita esto en cada red que use**, incluidas aquellas donde su saldo esté vacío en este momento. Una delegación allí puede tomar cualquier cosa que envíe a continuación. Una delegación en una red no se mostrará en el explorador de otra red.

Si no hay delegación, no hay nada que eliminar en esa red.

Si prefiere no depender de las etiquetas de un explorador: el código de una cuenta delegada tiene 23 bytes de longitud, `0xef0100` seguido de la dirección de 20 bytes del contrato en el que delega. Una cuenta normal sin delegación no tiene ningún código. Los desarrolladores pueden leer este código directamente con el método JSON-RPC [`eth_getCode`](/developers/docs/apis/json-rpc/#eth-getcode).

## Paso 2: Decida si es lo que espera {#step-2-decide-whether-you-expect-it}

Pregúntese:

- **¿Activó conscientemente una función de "cuenta inteligente" en su billetera?** Si es así, su billetera debería reconocer el contrato que configuró.
- **¿El explorador lo nombra igual que su billetera?** Los exploradores etiquetan los contratos de billeteras comunes por su nombre. Un nombre que coincida con su billetera es una buena señal. Un contrato sin nombre o sin verificar no lo es. ethereum.org también mantiene una breve lista de [implementaciones conocidas](/roadmap/pectra/7702/#known-implementations) que han sido auditadas.
- **¿Un sitio web le pidió que lo firmara?** Según el estándar EIP-7702, se supone que las aplicaciones no deben pedirle que firme una delegación, y se supone que las billeteras no deben permitírselo. Un sitio web que solicite una es una señal de alerta.

Toda delegación necesita la firma de su clave privada. Si no reconoce el contrato y no lo configuró a través de su billetera, o bien firmó algo sin darse cuenta de qué era, o alguien más tiene su clave. **Si no puede descartar lo segundo, vaya directamente al Paso 4.** Eliminar la delegación no servirá de nada mientras un atacante siga teniendo su clave.

## Paso 3: Elimine la delegación {#step-3-remove-the-delegation}

Puede eliminar una delegación firmando una nueva que apunte a la **dirección cero** (`0x0000000000000000000000000000000000000000`). Eso borra el código de su cuenta y la convierte de nuevo en una cuenta normal.

1. **Use la opción en su billetera.** Algunas billeteras lo llaman "eliminar delegación", "revocar" o "cambiar a una cuenta estándar". Si la suya no lo ofrece, pregunte a su proveedor de billetera. Solo elimine una delegación desde dentro de su billetera: un sitio web que ofrezca hacerlo pidiendo una firma es una estafa.
2. **No recargue una cuenta comprometida para pagar la tarifa.** Un contrato delegado malicioso se ejecuta cada vez que su cuenta recibe ETH, por lo que puede estar programado para tomar ese ETH de inmediato. Si la cuenta no tiene ETH para la tarifa y no puede agregar un poco de manera segura, considérela perdida y vaya al Paso 4.
3. **Confirme que funcionó.** Busque su dirección nuevamente. La dirección delegada debería haber desaparecido.
4. **Repita en cada red afectada.**

## Paso 4: Cuando eliminarla no es suficiente {#step-4-when-removing-it-isnt-enough}

Eliminar una delegación solo soluciona la delegación. Mueva sus fondos a una **nueva billetera con una nueva frase de recuperación** si:

- no recuerda haber firmado nada que configurara esta delegación,
- ingresó su frase de recuperación o clave privada en algún sitio web o aplicación,
- los fondos siguen saliendo de su cuenta después de que la delegación ha desaparecido, o
- no puede eliminar la delegación.

Luego, verifique también las aprobaciones de tokens en su cuenta antigua, utilizando nuestra guía sobre [cómo revocar el acceso a contratos inteligentes](/guides/how-to-revoke-token-access/).

## Cómo evitar esto en el futuro {#how-to-avoid-this}

- **Nunca firme una delegación que solicite un sitio web.** En su lugar, use las propias funciones de cuenta inteligente de su billetera.
- **Lea cada solicitud de firma.** Si su billetera muestra un contrato que no reconoce, o dice que está cambiando el código de su cuenta, deténgase.
- **Use una billetera de hardware para cualquier cantidad importante.** Las [pautas de billeteras de hardware](/roadmap/pectra/7702/#hardware-wallet-guidelines) de ethereum.org dicen que las billeteras de hardware no deberían exponer delegaciones arbitrarias y deberían usar una lista de contratos delegadores confiables.

<br />

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
<div>¿Quiere aprender más?</div>
<ButtonLink href="/guides/">
Vea nuestras otras guías
</ButtonLink>
</AlertContent>
</Alert>

## Preguntas frecuentes {#frequently-asked-questions}

### ¿Eliminar una delegación cuesta dinero? {#does-removing-a-delegation-cost-money}

Sí, una pequeña tarifa de red, como cualquier transacción. Quien envíe la transacción la paga.

### ¿Eliminar una delegación afectará mis tokens o NFT? {#will-removing-a-delegation-affect-my-assets}

No. Sus activos permanecen en su cuenta. Solo pierde las funciones que proporcionaba el contrato delegado.

### Eliminé la delegación. ¿Aún necesito revocar las aprobaciones de tokens? {#do-i-still-need-to-revoke-approvals}

Posiblemente. Una delegación y una aprobación de token son cosas diferentes, así que verifique ambas.

### ¿Alguien puede delegar mi cuenta sin mi firma? {#can-someone-delegate-without-my-signature}

No. Toda delegación debe firmarse con la clave privada de su cuenta. Si encuentra una que no esperaba, o bien firmó algo sin darse cuenta de qué era, o su clave está expuesta.
