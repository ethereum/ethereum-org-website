---
title: Tokens no fungibles (NFT)
metaTitle: "¿Qué es un NFT? Significado, ejemplos y cómo funcionan los NFT"
description: "Aprende cómo funcionan los tokens no fungibles en Ethereum, qué significa poseer un NFT y cómo verificar el token, sus metadatos y los derechos que lo acompañan."
lang: es
template: use-cases
sidebarDepth: 2
image: /images/infrastructure_transparent.png
alt: "Un logotipo de Eth mostrado a través de un holograma."
summaryPoints:
  - "Un NFT es un token distinto que puede representar un artículo como una entrada o un coleccionable."
  - "Puedes verificar quién posee un token en Ethereum."
  - "Los derechos que acompañan al token dependen de los términos del proyecto."
---

## ¿Qué es un NFT? {#what-are-nfts}

Un NFT (token no fungible) es un token digital que puedes distinguir de otros tokens. Piensa en dos entradas de concierto para el mismo espectáculo. Una te da el asiento A1 y la otra te da el asiento B4. Incluso si cuestan lo mismo, intercambiarlas cambia dónde te sientas.

En comparación, un [ETH](/glossary/#ether) es intercambiable con otro ETH. Esta propiedad se llama **fungibilidad**.

<VideoWatch slug="learn-nfts-and-defi" />

## ¿Qué posees cuando compras un NFT? {#internet-of-assets}

En Ethereum, puedes verificar qué dirección posee un token. Para una entrada, el organizador decide qué tokens otorgan la admisión. Para obras de arte, poseer el token no te otorga automáticamente los derechos de autor o el permiso para vender impresiones. Verifica la licencia antes de usar la obra.

### ¿Qué puedes verificar? {#nft-comparison}

| Pregunta | Dónde verificar |
| --- | --- |
| ¿Qué token ERC-721 es este? | Verifica la red, la dirección del contrato y el ID del token. Diferentes contratos pueden usar el mismo ID. |
| ¿Quién lo emitió? | Compara la dirección del contrato con la publicada por el creador u organizador. Cualquiera puede copiar el nombre de una colección. |
| ¿Dónde está la obra de arte? | Los metadatos del token pueden incluir la imagen o apuntar a un archivo almacenado en otro lugar. Un archivo puede dejar de estar disponible incluso mientras el token permanece en Ethereum. |
| ¿Puedo transferirlo? | Verifica las reglas del contrato y cualquier restricción que el emisor imponga sobre el uso del artículo. |

## ¿Para qué se utilizan los NFT? {#nft-use-cases}

Los NFT se utilizan para muchas cosas, incluyendo:

- demostrar que asististe a un evento
- certificar que completaste un curso
- artículos de propiedad para juegos
- arte digital
- tokenización de [activos del mundo real](/real-world-assets/)
- demostrar tu identidad en línea
- restringir el acceso a contenido
- venta de entradas
- nombres de dominio de internet descentralizados
- colateral en [finanzas descentralizadas (DeFi)](/glossary/#defi)

Tal vez seas un artista que quiere compartir su trabajo usando NFT, sin perder el control y sacrificar sus ganancias a los intermediarios. Puedes crear un nuevo contrato y especificar la cantidad de NFT, sus propiedades y un enlace a una obra de arte específica. Como artista, **puedes programar en el contrato inteligente las regalías** que se te deben pagar (por ejemplo, transferir el 5 % del precio de venta al propietario del contrato cada vez que se transfiere un NFT). También puedes demostrar siempre que creaste los NFT porque eres dueño de la [billetera](/glossary/#wallet) que implementó el contrato. Tus compradores pueden demostrar fácilmente que poseen un **NFT auténtico** de tu colección porque la [dirección](/glossary/#address) de su billetera está asociada con un token en tu contrato inteligente. Pueden usarlo en todo el ecosistema de Ethereum, confiando en su autenticidad.

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
  <div>Explora, compra o crea tu propio arte/coleccionables NFT...</div>
  <ButtonLink href="/apps/categories/collectibles">
    Explorar arte NFT
  </ButtonLink>
</AlertContent>
</Alert>

O considera una entrada para un evento deportivo. Así como el **organizador de un evento puede elegir cuántas entradas vender**, el creador de un NFT puede decidir cuántas réplicas existen. A veces, estas son réplicas exactas, como 5000 entradas de admisión general. A veces se acuñan varias que son muy similares, pero cada una ligeramente diferente, como una entrada con un asiento asignado. Estas se pueden comprar y vender entre pares sin pagar a los gestores de entradas y el comprador siempre tiene la seguridad de la autenticidad de la entrada al verificar la dirección del contrato.

En ethereum.org, **los NFT se utilizan para demostrar que las personas han contribuido significativamente** a nuestro repositorio de GitHub (programado el sitio web, escrito o modificado un artículo...), traducido nuestro contenido o asistido a nuestras llamadas comunitarias, e incluso tenemos nuestro propio nombre de dominio NFT. Si contribuyes a ethereum.org, puedes reclamar un NFT [POAP](/glossary/#poap). Algunas reuniones cripto han utilizado los POAP como entradas. [Más sobre cómo contribuir](/contributing/#poap). También puedes explorar nuestra página de [coleccionables de ethereum.org](/collectibles/) para ver los NFT de logros de la comunidad.

![POAP de ethereum.org](./poap.png)

Este sitio web también tiene un nombre de dominio alternativo impulsado por NFT, **ethereum.eth**. Nuestra dirección `.org` es administrada de forma centralizada por un proveedor de sistema de nombres de dominio (DNS), mientras que ethereum`.eth` está registrado en Ethereum a través del Servicio de Nombres de Ethereum (ENS). Y es de nuestra propiedad y está administrado por nosotros. [Consulta nuestro registro de ENS](https://app.ens.domains/name/ethereum.eth)

[Más sobre ENS](https://app.ens.domains)

<Divider />

## ¿Cómo funcionan los NFT? {#how-nfts-work}

Los NFT, como cualquier artículo digital en la cadena de bloques de Ethereum, se crean a través de un programa informático especial basado en Ethereum llamado "contrato inteligente". Estos contratos siguen ciertas reglas, como los estándares [ERC-721](/glossary/#erc-721) o [ERC-1155](/glossary/#erc-1155), que determinan lo que puede hacer el contrato.

El contrato inteligente de NFT puede hacer algunas cosas clave:

- **Crear NFT:** Puede crear nuevos NFT.
- **Asignar propiedad:** Realiza un seguimiento de quién posee qué NFT vinculándolos a direcciones de Ethereum específicas.
- **Dar a cada NFT un ID:** Cada NFT tiene un número que lo hace único. Además, generalmente hay cierta información (metadatos) adjunta a él, que describe lo que representa el NFT.

Cuando alguien "crea" o "acuña" un NFT, básicamente le está diciendo al contrato inteligente que le dé la propiedad de un NFT en particular. Esta información se almacena de forma segura y pública en la cadena de bloques.

Además, el creador del contrato puede agregar reglas adicionales. Podrían limitar cuántos de un determinado NFT se pueden hacer o decidir que deberían obtener una pequeña tarifa de regalía cada vez que el NFT cambie de manos.

### Seguridad de los NFT {#nft-security}

La seguridad de Ethereum proviene de la [prueba de participación (PoS)](/glossary/#pos). El sistema está diseñado para desincentivar económicamente las acciones maliciosas, lo que hace que Ethereum sea a prueba de manipulaciones. Esto es lo que hace posibles los NFT. Una vez que el [bloque](/glossary/#block) que contiene tu transacción de NFT queda [finalizado](/glossary/#finality), a un atacante le costaría millones de ETH cambiarlo. Cualquiera que ejecute el software de Ethereum podría detectar de inmediato la manipulación deshonesta de un NFT, y el mal actor sería penalizado económicamente y expulsado.

Los problemas de seguridad relacionados con los NFT suelen estar relacionados con estafas de phishing, vulnerabilidades de contratos inteligentes o errores del usuario (como exponer inadvertidamente claves privadas), lo que hace que una buena seguridad de la billetera sea fundamental para los propietarios de NFT.

<ButtonLink href="/security/ethereum/">
  Más sobre seguridad
</ButtonLink>

## Más información {#further-reading}

- [Una guía para principiantes sobre los NFT](https://linda.mirror.xyz/df649d61efb92c910464a4e74ae213c4cab150b9cbcc4b7fb6090fc77881a95d) – _Linda Xie, enero de 2020_
- [Rastreador de NFT de Etherscan](https://etherscan.io/nft-top-contracts)
- [Rastreador de NFT de Blockscout](https://eth.blockscout.com/tokens?type=ERC-721,ERC-1155,ERC-404)
- [Estándar de token ERC-721](/developers/docs/standards/tokens/erc-721/)
- [Estándar de token ERC-1155](/developers/docs/standards/tokens/erc-1155/)
- [Wiki de estándares de NFT](https://nft-standards.gitbook.io/nft-standards-wiki)
## Otros recursos {#other-resources}

- [NFTScan](https://nftscan.com/)

<Divider />

<QuizWidget quizKey="nfts" />
