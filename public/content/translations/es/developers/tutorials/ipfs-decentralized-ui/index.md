---
title: IPFS para interfaces de usuario descentralizadas
description: "Este tutorial enseña al lector cómo usar IPFS para almacenar la interfaz de usuario de una aplicación descentralizada (dapp). Aunque los datos y la lógica de negocio de la aplicación estén descentralizados, sin una interfaz de usuario resistente a la censura, los usuarios podrían perder el acceso a ella de todos modos."
author: Ori Pomerantz
tags:
  - ipfs
  - dapps
  - frontend
skill: beginner
breadcrumb: IPFS para interfaces de usuario de dapps
lang: es
published: 2024-06-29
---

Escribiste una nueva dapp increíble. Incluso has escrito una [interfaz de usuario](/developers/tutorials/creating-a-wagmi-ui-for-your-contract/) para ella. Pero ahora temes que alguien intente censurarla derribando tu interfaz de usuario, que es solo un servidor en la nube. En este tutorial aprenderás cómo evitar la censura subiendo tu interfaz de usuario al **[sistema de archivos interplanetario (IPFS)](https://docs.ipfs.tech/)** para que cualquier persona interesada pueda fijarla en un servidor para su acceso futuro.

Podrías usar un servicio de alojamiento de terceros para hacer todo el trabajo. Este tutorial es para personas que quieren hacer lo suficiente para entender lo que están haciendo, incluso si requiere más trabajo.

## Empezando a nivel local {#getting-started-locally}

Hay múltiples [proveedores de IPFS de terceros](https://docs.ipfs.tech/how-to/work-with-pinning-services/#use-a-third-party-pinning-service), pero es mejor comenzar ejecutando IPFS localmente para realizar pruebas.

1. Instala la [interfaz de usuario de IPFS](https://docs.ipfs.tech/install/ipfs-desktop/#install-instructions).

2. Crea un directorio con tu sitio web. Si estás usando [Vite](https://vite.dev/), compila el sitio con rutas de recursos relativas. Las puertas de enlace sirven tu sitio bajo `/ipfs/<CID>/`, por lo que las rutas absolutas predeterminadas (`/assets/...`) no se cargarían. Ejecuta este comando en tu proyecto de Vite:

   ```sh
   pnpm vite build --base=./
   ```

   El resultado se encuentra en el directorio `dist`. Alternativamente, establece `base: './'` en `vite.config.ts`.

3. En IPFS Desktop, haz clic en **Import > Folder** (Importar > Carpeta) y selecciona el directorio que creaste en el paso anterior.

4. Selecciona la carpeta que acabas de subir y haz clic en **Rename** (Renombrar). Dale un nombre más significativo.

5. Selecciónala de nuevo y haz clic en **Share link** (Compartir enlace). Copia la URL al portapapeles. El enlace será similar a `https://ipfs.io/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`. Las puertas de enlace públicas como `ipfs.io` tienen un límite de tasa y pueden bloquear cierto contenido, así que usa tu puerta de enlace local para realizar pruebas.

6. Haz clic en **Status** (Estado). Expande la pestaña **Advanced** (Avanzado) para ver la dirección de la puerta de enlace. Por ejemplo, en mi sistema la dirección es `http://127.0.0.1:8080`.

7. Combina la ruta del paso del enlace con la dirección de la puerta de enlace para encontrar tu dirección. Por ejemplo, para el ejemplo anterior, la URL es `http://127.0.0.1:8080/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`. Abre esa URL en un navegador para ver tu sitio.

## Subiendo los archivos {#uploading}

Así que ahora puedes usar IPFS para servir archivos localmente, lo cual no es muy emocionante. El siguiente paso es hacerlos disponibles para el mundo cuando estés desconectado.

Hay varios [servicios de fijación (pinning)](https://docs.ipfs.tech/concepts/persistence/#pinning-services) muy conocidos. Elige uno de ellos. Cualquiera que sea el servicio que uses, necesitas crear una cuenta y proporcionarle el **identificador de contenido (CID)** en tu IPFS Desktop.

Personalmente, encontré que [4EVERLAND](https://docs.4everland.org/storage/4ever-pin/guides) es el más fácil de usar. Aquí están las instrucciones para ello:

1. Navega al [panel de control](https://dashboard.4everland.org/overview) e inicia sesión con tu billetera.

2. En la barra lateral izquierda, haz clic en **Storage > 4EVER Pin**.

3. Haz clic en **Upload > Selected CID**. Dale un nombre a tu contenido y proporciona el CID de IPFS Desktop. Un CID es un CID de versión 0, que comienza con `Qm` (por ejemplo, `QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`), o un [CID de versión 1](https://docs.ipfs.tech/concepts/content-addressing/#version-1-v1), que generalmente comienza con `bafy` (por ejemplo, `bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im`).

4. El estado inicial es **Queued** (En cola). Recarga hasta que cambie a **Pinned** (Fijado).

5. Haz clic en tu CID para obtener el enlace. Puedes ver mi aplicación [aquí](https://bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im.ipfs.dweb.link/).

6. Las cuentas gratuitas tienen almacenamiento y duración de fijación limitados. Consulta los [precios de 4EVERLAND](https://docs.4everland.org/get-started/billing-and-pricing) para conocer los términos actuales.

## Uso desde IPFS {#using-from-ipfs}

En este punto tienes un enlace a una puerta de enlace centralizada que sirve tu contenido de IPFS. En resumen, tu interfaz de usuario puede ser un poco más segura, pero aún no es resistente a la censura. Para una verdadera resistencia a la censura, los usuarios necesitan usar IPFS [directamente desde un navegador](https://docs.ipfs.tech/install/ipfs-companion/#prerequisites).

Una vez que tengas eso instalado (y el IPFS de escritorio funcionando), puedes ir a `/ipfs/<CID>` en cualquier puerta de enlace (por ejemplo, `http://127.0.0.1:8080/ipfs/<CID>`) y obtendrás ese contenido, servido de manera descentralizada.

## Inconvenientes {#drawbacks}

No puedes eliminar archivos de IPFS de manera confiable, por lo que mientras estés modificando tu interfaz de usuario, probablemente sea mejor dejarla centralizada o usar el [sistema de nombres interplanetario (IPNS)](https://docs.ipfs.tech/concepts/ipns/#mutability-in-ipfs), un sistema que proporciona mutabilidad sobre IPFS. Por supuesto, cualquier cosa que sea mutable puede ser censurada, en el caso de IPNS presionando a la persona con la clave privada a la que corresponde.

Además, algunos paquetes tienen problemas con IPFS, por lo que si tu sitio web es muy complicado, esa puede no ser una buena solución. Y, por supuesto, cualquier cosa que dependa de la integración del servidor no puede descentralizarse solo por tener el lado del cliente en IPFS.

## Descubrimiento a través de ENS {#discoverability}

Puedes establecer el [hash de contenido](https://docs.ens.domains/ensip/7) de un nombre de ENS (como vitalik.eth) a tu CID de IPFS. Los usuarios pueden entonces acceder a tu sitio a través de una puerta de enlace compatible con ENS como [eth.limo](https://eth.limo/) (por ejemplo, `https://vitalik.eth.limo`), o directamente en navegadores que resuelven nombres de ENS. Recuerda que actualizar el hash de contenido es una transacción en cadena, por lo que cada nueva versión de tu interfaz de usuario necesita una.

## Conclusión {#conclusion}

Al igual que Ethereum te permite descentralizar los aspectos de la base de datos y la lógica de negocio de tu aplicación descentralizada (dapp), IPFS te permite descentralizar la interfaz de usuario. Esto te permite cerrar un vector de ataque más contra tu dapp.

[Mira aquí para ver más de mi trabajo](https://cryptodocguy.pro/).
