---
title: Desplegando tu primer contrato inteligente
description: "Una introducción al despliegue de tu primer contrato inteligente en una cadena de bloques de Ethereum simulada en Remix"
author: "jdourlens"
tags: ["contratos inteligentes", "Remix", "Solidity", "despliegue"]
skill: beginner
breadcrumb: Desplegar primer contrato
lang: es
published: 2020-04-03
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

Supongo que estás tan emocionado como nosotros por [desplegar](/developers/docs/smart-contracts/deploying/) e interactuar con tu primer [contrato inteligente](/developers/docs/smart-contracts/) en la cadena de bloques de Ethereum.

No te preocupes, como es nuestro primer contrato inteligente, lo desplegaremos en una cadena de bloques simulada que se ejecuta dentro de tu navegador, por lo que no te costará nada desplegarlo y jugar con él todo lo que quieras. No es una [red](/developers/docs/networks/) real: nada de lo que hagas allí se comparte con nadie más.

## Escribiendo nuestro contrato {#writing-our-contract}

El primer paso es [visitar Remix](https://remix.ethereum.org/) y crear un nuevo archivo. En la parte superior izquierda de la interfaz de Remix, añade un nuevo archivo e introduce el nombre de archivo que desees.

![Añadiendo un nuevo archivo en la interfaz de Remix](./remix.png)

En el nuevo archivo, pegaremos el siguiente código.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Counter {

    // Variable pública de tipo unsigned int para mantener el número de conteos
    uint256 public count = 0;

    // Función que incrementa nuestro contador
    function increment() public {
        count += 1;
    }

    // Getter no necesario para obtener el valor del conteo
    function getCount() public view returns (uint256) {
        return count;
    }

}
```

Si estás acostumbrado a programar, puedes adivinar fácilmente lo que hace este programa. Aquí tienes una explicación línea por línea:

- Línea 4: Definimos un contrato con el nombre `Counter`.
- Línea 7: Nuestro contrato almacena un entero sin signo llamado `count` que comienza en 0.
- Línea 10: La primera función modificará el estado del contrato y aplicará `increment()` a nuestra variable `count`.
- Línea 15: La segunda función es solo un getter para poder leer el valor de la variable `count` fuera del contrato inteligente. Ten en cuenta que, como definimos nuestra variable `count` como pública, esto no es necesario, pero se muestra como ejemplo.

Esto es todo para nuestro primer contrato inteligente sencillo. Como sabrás, se parece a una clase de lenguajes de programación orientada a objetos (POO) como Java o C++. Ahora es el momento de jugar con nuestro contrato.

## Desplegando nuestro contrato {#deploying-our-contract}

Como ya escribimos nuestro primer contrato inteligente, ahora lo desplegaremos en la cadena de bloques para poder jugar con él.

[Desplegar el contrato inteligente en la cadena de bloques](/developers/docs/smart-contracts/deploying/) es en realidad solo enviar una transacción que contiene el código del contrato inteligente compilado sin especificar ningún destinatario.

Primero [compilaremos el contrato](/developers/docs/smart-contracts/compiling/) haciendo clic en el icono de compilación en el lado izquierdo:

![El icono de compilación en la barra de herramientas de Remix](./remix-compile-button.png)

Luego haz clic en el botón de compilación:

![El botón de compilación en el compilador de Solidity de Remix](./remix-compile.png)

Puedes elegir seleccionar la opción "Auto compile" para que el contrato siempre se compile cuando guardes el contenido en el editor de texto.

Luego navega a la pantalla "deploy and run transactions":

![El icono de despliegue en la barra de herramientas de Remix](./remix-deploy.png)

Una vez que estés en la pantalla "deploy and run transactions", verifica que aparezca el nombre de tu contrato y haz clic en Deploy. Como puedes ver en la parte superior del panel, el entorno actual es "Remix VM" (seguido del nombre de una actualización de la red, por ejemplo "Remix VM (Fusaka)"). Eso significa que desplegaremos e interactuaremos con nuestro contrato inteligente en una cadena de bloques simulada en tu navegador, para poder probar más rápido y sin ninguna tarifa. Para desplegar en una red real, como una red de prueba, elegirías un entorno diferente, por ejemplo, una billetera de navegador.

![El botón de despliegue en el compilador de Solidity de Remix](./remix-deploy-button.png)

Una vez que hayas hecho clic en el botón "Deploy", verás que tu contrato aparece en la parte inferior. Haz clic en la flecha de la izquierda para expandirlo y así veremos el contenido de nuestro contrato. Esta es nuestra variable `count`, nuestra función `increment()` y el getter `getCount()`.

Si haces clic en el botón `count` o `getCount`, en realidad recuperará el contenido de la variable `count` del contrato y lo mostrará. Como aún no llamamos a la función `increment`, debería mostrar 0.

![El botón de función en el compilador de Solidity de Remix](./remix-function-button.png)

Llamemos ahora a la función `increment` haciendo clic en el botón. Verás que los registros de las transacciones que se realizan aparecen en la parte inferior de la ventana. Verás que los registros son diferentes cuando presionas el botón para recuperar los datos en lugar del botón `increment`. Esto se debe a que leer datos en la cadena de bloques no necesita ninguna transacción (escritura) ni tarifas. Porque solo modificar el estado de la cadena de bloques requiere hacer una transacción:

![Un registro de transacciones](./transaction-log.png)

Después de presionar el botón de incremento que generará una transacción para llamar a nuestra función `increment()`, si volvemos a hacer clic en los botones count o getCount, leeremos el estado recién actualizado de nuestro contrato inteligente con la variable count siendo mayor que 0.

![Estado recién actualizado del contrato inteligente](./updated-state.png)

En el próximo tutorial, cubriremos [cómo puedes añadir eventos a tus contratos inteligentes](/developers/tutorials/logging-events-smart-contracts/). Registrar eventos es una forma conveniente de depurar tu contrato inteligente y entender qué está sucediendo al llamar a una función.
