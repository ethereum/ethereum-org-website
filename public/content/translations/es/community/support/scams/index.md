---
title: "Fui estafado o perdí fondos"
metaTitle: Ayuda y denuncias de estafas
description: "Qué hacer si ha sido estafado, cómo asegurar sus activos restantes y dónde denunciar el fraude."
lang: es
---

Las estafas con criptomonedas se dirigen a personas de todos los niveles de experiencia, incluidos profesionales en finanzas y tecnología. No está solo, y estar aquí es el primer paso correcto.

<Alert variant="error">
<AlertEmoji text=":rotating_light:"/>
<AlertContent>
<AlertDescription>

**Nadie puede revertir las transacciones de la cadena de bloques.** Si alguien se comunica con usted afirmando que puede recuperar sus fondos a cambio de una tarifa, es casi seguro que se trate de una segunda estafa. Consulte las [estafas de recuperación](#recovery-scams) a continuación.

</AlertDescription>
</AlertContent>
</Alert>

## ¿Qué sucedió? {#what-happened}

- [Envié cripto a un estafador o firmé algo que no debía](#secure-assets)
- [Mi cuenta de intercambio fue hackeada o no puedo retirar mis fondos](#exchanges)
- [Compré un token que no vale nada o que no puedo vender](#worthless-tokens)
- [Compré ETH o tokens de una red de prueba](#testnet-tokens)
- [Alguien me ofrece recuperar mis fondos](#recovery-scams)

## Asegure sus activos restantes {#secure-assets}

Si interactuó con un estafador o sospecha que su billetera está comprometida, siga estos pasos de inmediato. Si su cuenta está vacía, no le envíe ETH para pagar tarifas: una cuenta comprometida puede estar configurada para llevarse al instante cualquier cosa que llegue.

1. **Mueva los fondos restantes** a una nueva billetera con una **nueva frase de recuperación**, creada en un dispositivo en el que confíe. Una nueva cuenta dentro de la misma billetera no es segura
2. **Revoque las aprobaciones de tokens.** Los estafadores a menudo lo engañan para que apruebe un gasto ilimitado de tokens. Revocar estos permisos evita que sigan vaciando su billetera. Si su frase de recuperación o clave privada quedó expuesta, omita este paso: el estafador puede mover sus tokens directamente, así que dé esa cuenta por perdida
3. **Cambie las contraseñas** de cualquier cuenta de intercambio que pueda estar vinculada
4. **Habilite la autenticación de dos factores (2FA)** en todas las cuentas relacionadas con las cripto
5. **Verifique si su cuenta está vinculada al código de otra persona.** Los estafadores pueden engañarlo para que firme una "delegación de cuenta" que les permite controlar su cuenta. [Verifique si hay alguna y elimínela](/guides/how-to-check-and-remove-eip-7702-delegation/) si no la configuró usted mismo. Al igual que revocar, esto solo ayuda si su frase de recuperación aún está segura

Si le están vaciando los fondos en este momento, [SEAL 911](https://securityalliance.org/our-work/seal-911) lo conecta con investigadores de seguridad voluntarios que responden a hackeos activos. Contáctelos solo a través de su sitio web oficial, ya que los estafadores también se hacen pasar por ayudantes de recuperación.

### Cómo revocar las aprobaciones de tokens {#revoke-approvals}

Cuando interactúa con una aplicación descentralizada (dapp) o un contrato inteligente, es posible que le haya otorgado permiso para gastar sus tokens. Si un estafador lo engañó para que aprobara un contrato malicioso, puede continuar vaciando sus tokens incluso después de la estafa inicial.

Use estas herramientas para verificar y revocar aprobaciones:

- [Revoke.cash](https://revoke.cash/): conecte su billetera para ver todas las aprobaciones activas y revocarlas
- [Revokescout](https://eth.blockscout.com/essential-dapps/revoke): verifique y revoque aprobaciones a través de Blockscout
- [Etherscan Token Approval Checker](https://etherscan.io/tokenapprovalchecker): verifique y revoque aprobaciones a través de Etherscan

<DocLink href="/guides/how-to-revoke-token-access/">
  Guía paso a paso: Cómo revocar el acceso a los tokens
</DocLink>

## Si usa un intercambio centralizado {#exchanges}

Los intercambios como Coinbase, Kraken o Binance guardan cripto en su nombre. A diferencia de una billetera que usted controla, a veces pueden congelar o recuperar fondos que aún están dentro de su plataforma, así que contáctelos rápidamente.

- **Si su cuenta de intercambio fue hackeada,** comuníquese con el equipo de soporte del intercambio de inmediato, pero solo a través de su sitio web o aplicación oficial. Las cuentas de soporte falsas en las redes sociales y en los anuncios de búsqueda se dirigen a personas que se encuentran exactamente en esta situación. Luego, cambie su contraseña, vuelva a configurar la autenticación de dos factores y verifique si hay direcciones de retiro, claves API o dispositivos que no reconozca
- **Si envió cripto desde un intercambio a un estafador,** el intercambio no puede revertir el retiro. Denúncielo al intercambio y a las autoridades policiales de todos modos. Si los fondos llegaron a otro intercambio, es posible que ese intercambio pueda congelarlos
- **Si una "plataforma" no le permite retirar** a menos que primero pague una tarifa, impuesto o depósito, es una estafa. Deje de enviar dinero. Los intercambios reales deducen las tarifas de su saldo; nunca le piden que envíe más primero
- **Si un intercambio cierra o congela los retiros,** recuperar el dinero generalmente pasa por un proceso legal oficial, como un reclamo de quiebra. Los estafadores envían correos electrónicos falsos de "reclame sus fondos" que muestran el nombre del intercambio pero provienen de una dirección diferente, así que verifique la dirección de correo electrónico completa del remitente, no solo el nombre, y solo siga los enlaces del sitio web oficial del intercambio o del administrador designado por el tribunal

## Si compró un token que no vale nada {#worthless-tokens}

Cualquiera puede crear un token, darle cualquier nombre y hacer que parezca valioso, incluida una copia de un token real. Si compró uno que se desplomó a cero, no se puede vender o resultó ser falso:

- **No envíe más dinero** ni apruebe nada para "desbloquearlo" o venderlo. Los tokens creados para que solo el creador pueda venderlos son una trampa común
- **Ignore los tokens que no esperaba.** Si uno llegó a su billetera, no visite los enlaces en su nombre ni intente venderlo
- **Verifique la dirección del contrato** con la que aparece en el sitio web oficial del proyecto antes de volver a comprar algo
- **Denuncie la dirección del contrato del token** en Chainabuse o Etherscan para advertir a otros

Las pérdidas por un token que pierde valor generalmente no se pueden recuperar, y los creadores anónimos que abandonan un proyecto con el dinero de los inversores (un "rug pull" o tirón de alfombra) rara vez son atrapados.

<DocLink href="/guides/how-to-id-scam-tokens/">
  Cómo identificar tokens fraudulentos
</DocLink>

## Si compró ETH o tokens de una red de prueba {#testnet-tokens}

Las redes de prueba son redes de práctica para desarrolladores. Su ETH y sus tokens, como Sepolia ETH, están destinados a ser gratuitos y **no tienen valor real**. Si alguien le vendió tokens de una red de prueba como si fueran reales, o le prometió convertirlos en ETH real, fue una estafa.

Si su billetera muestra un saldo que no esperaba, verifique en qué red se encuentra. Los desarrolladores que necesitan ETH de una red de prueba pueden obtenerlo gratis en los [faucets](/developers/docs/networks/#sepolia).

## Denuncie direcciones y sitios web fraudulentos {#report}

Denunciar ayuda a advertir a otros usuarios y puede ayudar en las investigaciones policiales. Documente todo: hashes de transacción, direcciones de billeteras, capturas de pantalla y cualquier comunicación con el estafador.

### Denuncie una dirección fraudulenta {#report-address}

- [Chainabuse](https://www.chainabuse.com/): base de datos de denuncias de estafas y fraudes impulsada por la comunidad. Envíe denuncias y busque direcciones fraudulentas conocidas
- [Denuncia en Etherscan](https://info.etherscan.com/report-address/): marque una dirección en el explorador de bloques de Ethereum más utilizado
- [CryptoScamDB](https://cryptoscamdb.org/): base de datos de código abierto que rastrea estafas con criptomonedas

### Denuncie un sitio web o cuenta de redes sociales fraudulenta {#report-website}

- [PhishTank](https://phishtank.org/): envíe y verifique URL de phishing
- [Navegación segura de Google](https://safebrowsing.google.com/safebrowsing/report_phish/): denuncie sitios de phishing a Google para que se bloqueen en Chrome y otros navegadores
- [Netcraft](https://report.netcraft.com/report): denuncie sitios web maliciosos y fraudulentos
- Denuncie directamente en la plataforma de redes sociales donde ocurrió la estafa (Twitter/X, Discord y Telegram tienen funciones de denuncia)

### Denuncie a las autoridades policiales {#report-law-enforcement}

- **Estados Unidos:** [Centro de Denuncias de Delitos en Internet del FBI (IC3)](https://www.ic3.gov/)
- **Reino Unido:** [Report Fraud](https://www.reportfraud.police.uk/) (Inglaterra, Gales e Irlanda del Norte; en Escocia, llame a Police Scotland al 101)
- **Unión Europea:** [Europol](https://www.europol.europa.eu/report-a-crime)
- **Otros países:** presente una denuncia ante su policía local. El fraude con criptomonedas es un delito en la mayoría de las jurisdicciones

## Analice lo que sucedió {#analyze}

Comprender a dónde fueron sus fondos puede ayudar con las denuncias y puede respaldar los esfuerzos de recuperación si los fondos llegan a un intercambio centralizado.

- [Blockscout](https://eth.blockscout.com/): explorador de bloques de código abierto para buscar cualquier hash de transacción o dirección de billetera para ver a dónde se enviaron los fondos
- [Etherscan](https://etherscan.io/): busque cualquier hash de transacción o dirección de billetera para ver a dónde se enviaron los fondos
- [Búsqueda en Chainabuse](https://www.chainabuse.com/): verifique si una dirección ya ha sido denunciada por otras víctimas
- [MetaSleuth](https://metasleuth.io/) de BlockSec: herramienta visual de seguimiento de transacciones que mapea los flujos de fondos

**Si los fondos se enviaron a un intercambio centralizado** (como Coinbase, Binance, Kraken), comuníquese con su equipo de soporte de inmediato con los detalles de la transacción. Los intercambios a veces pueden congelar las cuentas marcadas por fraude.

## La dura realidad {#hard-truth}

Debido a que Ethereum es descentralizado, ninguna autoridad central puede revertir las transacciones o recuperar los fondos robados. Una vez que una transacción se confirma en la cadena de bloques, es definitiva.

Denunciar sigue siendo valioso. Las denuncias ayudan a las autoridades policiales a rastrear redes de fraude organizado, y marcar direcciones en Chainabuse y Etherscan advierte a futuras víctimas potenciales.

## Tenga cuidado con las estafas de recuperación {#recovery-scams}

Las estafas de recuperación se dirigen específicamente a personas que ya han perdido fondos. Los estafadores monitorean las redes sociales en busca de personas que hablan sobre haber sido estafadas, y luego se comunican haciéndose pasar por "investigadores de la cadena de bloques" o "expertos en recuperación de cripto".

Prometen rastrear y recuperar sus cripto robadas a cambio de una tarifa por adelantado. Después de que usted paga, desaparecen. Algunos se hacen pasar por la policía o agencias gubernamentales, o lo envían a sitios web falsos de denuncia de delitos, así que escriba usted mismo la dirección de un sitio de denuncia oficial en su navegador.

**Ningún servicio legítimo puede revertir las transacciones de la cadena de bloques.** Cualquiera que prometa esto está mintiendo. Esta es una de las estafas de seguimiento más comunes.

## Tipos de estafas a las que debe prestar atención {#scam-types}

Los estafadores reutilizan el mismo puñado de trucos, desde sorteos falsos e imitadores hasta trampas de firmas. Aprender a reconocerlos es la mejor manera de evitar ser un objetivo nuevamente: consulte [cómo detectar estafas de cripto](/security/scams/).
