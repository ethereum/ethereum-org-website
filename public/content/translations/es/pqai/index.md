---
title: "Cómo la computación cuántica y la IA podrían cambiar la seguridad digital"
metaTitle: "La computación cuántica y la IA, explicadas con un pago"
description: "Sigue un pago desde tu billetera hasta la red Ethereum para ver cómo la computación cuántica y la IA plantean diferentes desafíos para la seguridad digital."
lang: es
---

Imagina enviar a un amigo 0.1 ETH. Detrás de ese simple pago, tu billetera demuestra que lo autorizaste y Ethereum verifica que sigue las reglas.

La computación cuántica y la inteligencia artificial (IA) podrían debilitar algunas de las suposiciones de seguridad detrás de ambos pasos. Las mismas cuestiones son importantes para bancos, navegadores y otros servicios digitales.

## ¿Quién autorizó el pago? {#authorization}

Tu [billetera](/wallets/) usa una clave privada para crear una firma digital para la transacción. Si cambias el monto o el destinatario, la firma ya no coincidirá. Otras computadoras pueden verificarla sin conocer tu clave privada.

Para la mayoría de las cuentas de Ethereum, esto depende de un cálculo que es fácil de hacer en una dirección y extremadamente difícil de revertir. Una computadora cuántica lo suficientemente potente podría recuperar la clave privada a partir de una clave pública y usarla para falsificar una firma. La clave pública de una cuenta se vuelve visible una vez que envía una transacción.

Ninguna computadora cuántica demostrada públicamente puede hacer esto a las cuentas de Ethereum hoy en día. La Fundación Ethereum también espera que la IA mejore los métodos utilizados para atacar la criptografía, pero actualmente no se conoce ninguna técnica de IA que rompa las firmas de Ethereum. Desarrollar y probar nuevos métodos de firma lleva tiempo, por lo que el trabajo ya ha comenzado.

## ¿El software siguió las reglas? {#software}

Supongamos que una aplicación divide la cuenta de una cena. Apruebas un pago y un [contrato inteligente](/smart-contracts/) divide el dinero entre tres amigos. ¿Qué pasa si un error de redondeo deja algo de dinero atascado en el contrato?

Las herramientas de IA pueden ayudar a las personas a buscar errores como este en miles de líneas de código. El equipo de una aplicación puede probar casos inusuales antes de lanzar el software. Un atacante podría usar herramientas similares para detectar el mismo error en una aplicación que la gente ya usa.

Una firma válida le indica a la red que aprobaste la transacción. No puede decirte si el código hace lo que esperabas.

## ¿Por qué esto requiere coordinación? {#coordination}

Cuando tu billetera comienza a producir un nuevo tipo de firma, las computadoras que la verifican también necesitan entenderla. Agregar una nueva firma tampoco es suficiente por sí solo: la clave original de la cuenta debe retirarse para que no pueda seguir aprobando un pago.

Es por esto que un cambio en Ethereum, una actualización de la billetera y un cambio en tu propia cuenta pueden ocurrir en diferentes momentos.

## Más información {#learn-more}

<Grid balanced={2}>

<Card size="lg" title="Computación cuántica" description="¿Podría alguien falsificar la prueba de que aprobaste un pago?" ctaLabel="Leer sobre la resistencia cuántica" href="/roadmap/security/quantum-resistance/" />

<Card size="lg" title="Inteligencia artificial" description="¿Podría alguien encontrar un error en el software que procesa tu pago?" ctaLabel="Leer sobre la resiliencia ante la IA" href="/roadmap/security/ai-resilience/" />

</Grid>

Ambos son parte de la [hoja de ruta de seguridad de Ethereum](/roadmap/security/).

## ¿Dónde puedo seguir el trabajo? {#follow}

La mayoría de los titulares no tienen motivos para mover sus ETH debido a la computación cuántica hoy en día. Nunca compartas tu frase de recuperación con nadie que ofrezca una actualización y [aprende a detectar estafas](/security/scams/).

<Card size="lg" title="Sigue el trabajo de seguridad poscuántica y de IA de Ethereum" description="Encuentra la guía más reciente para tu rol, el plan de implementación, investigaciones y respuestas a preguntas frecuentes en pq.ethereum.org." ctaLabel="Encontrar orientación para tu situación" href="https://pq.ethereum.org/for-you/" />

- [El plan de implementación](https://pq.ethereum.org/plan/)
- [Últimas actualizaciones](https://pq.ethereum.org/updates/)
- [Preguntas y respuestas](https://pq.ethereum.org/faq/)
