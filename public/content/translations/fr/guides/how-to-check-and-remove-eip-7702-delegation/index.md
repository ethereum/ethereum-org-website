---
title: "Comment vérifier et supprimer une délégation EIP-7702"
description: "Un guide étape par étape sur les délégations EIP-7702 : vérifiez si votre compte Ethereum exécute le code d'un contrat intelligent, déterminez si c'est sûr et supprimez-le."
lang: fr
---

Depuis la mise à jour [Pectra](/roadmap/pectra/) en mai 2025, un compte Ethereum ordinaire peut confier son comportement à un [contrat intelligent](/glossary/#smart-contract). C'est ce qu'on appelle une **délégation EIP-7702**. Les portefeuilles l'utilisent pour des fonctionnalités utiles, comme le traitement par lots de plusieurs actions en une seule transaction ou le fait de laisser quelqu'un d'autre payer votre [gaz](/glossary/#gas). Mais une seule signature peut également donner à un contrat le contrôle de tout ce qui se trouve sur votre compte.

Ce guide vous montre comment vérifier si votre compte a une délégation, comment déterminer si c'est celle à laquelle vous vous attendez, et comment la supprimer.

## Ce qu'est réellement une délégation {#what-a-delegation-is}

Considérez cela comme une procuration. Votre compte conserve son adresse, son solde et sa clé privée, mais chaque fois qu'il est appelé, ou qu'il reçoit de l'ETH, il exécute le code du contrat auquel vous avez délégué.

Trois choses méritent d'être connues d'emblée :

- **Elle reste en place.** Une délégation n'expire pas. Elle demeure jusqu'à ce que vous la remplaciez ou l'effaciez.
- **Elle peut s'appliquer sur plus d'un réseau.** Certaines délégations sont signées pour fonctionner sur tous les réseaux qui prennent en charge l'EIP-7702, et pas seulement celui que vous utilisiez.
- **Votre clé privée fonctionne toujours.** Déléguer ne vous bloque pas l'accès. Votre clé peut toujours remplacer ou effacer la délégation, tant que personne d'autre ne la possède.

## Étape 1 : Vérifiez votre compte {#step-1-check-your-account}

1. Recherchez votre adresse sur un explorateur de blocs, tel que [Blockscout](https://eth.blockscout.com/) ou [Etherscan](https://etherscan.io/). [Revoke.cash](https://revoke.cash/) répertorie également les délégations sur de nombreux réseaux dans son onglet « Delegations », mais il ne peut pas les supprimer.
2. Sur la page de l'adresse, cherchez une ligne indiquant une adresse déléguée ou « EIP-7702 ». Si elle est présente, votre compte est délégué, et le nom ou l'adresse affiché est le contrat que votre compte exécute désormais.
3. **Répétez cette opération sur chaque réseau que vous utilisez**, y compris ceux où votre solde est actuellement vide. Une délégation à cet endroit peut s'emparer de tout ce que vous enverrez par la suite. Une délégation sur un réseau n'apparaîtra pas sur l'explorateur d'un autre réseau.

S'il n'y a pas de délégation, il n'y a rien à supprimer sur ce réseau.

Si vous préférez ne pas vous fier aux étiquettes d'un explorateur : le code d'un compte délégué fait 23 octets de long, `0xef0100` suivi de l'adresse de 20 octets du contrat auquel il délègue. Un compte ordinaire sans délégation n'a aucun code. Les développeurs peuvent lire ce code directement avec la méthode JSON-RPC [`eth_getCode`](/developers/docs/apis/json-rpc/#eth-getcode).

## Étape 2 : Déterminez si vous vous y attendez {#step-2-decide-whether-you-expect-it}

Posez-vous les questions suivantes :

- **Avez-vous sciemment activé une fonctionnalité de « compte intelligent » dans votre portefeuille ?** Si c'est le cas, votre portefeuille devrait reconnaître le contrat qu'il a mis en place.
- **L'explorateur le nomme-t-il d'après votre portefeuille ?** Les explorateurs étiquettent les contrats de portefeuilles courants par leur nom. Un nom qui correspond à votre portefeuille est bon signe. Un contrat sans nom ou non vérifié ne l'est pas. ethereum.org conserve également une courte liste d'[implémentations connues](/roadmap/pectra/7702/#known-implementations) qui ont été auditées.
- **Un site web vous a-t-il demandé de la signer ?** Selon la norme EIP-7702, les applications ne sont pas censées vous demander de signer une délégation, et les portefeuilles ne sont pas censés les laisser faire. Un site web qui en demande une est un signal d'alarme.

Chaque délégation nécessite la signature de votre clé privée. Si vous ne reconnaissez pas le contrat et que vous ne l'avez pas configuré via votre portefeuille, soit vous avez signé quelque chose sans vous rendre compte de ce que c'était, soit quelqu'un d'autre possède votre clé. **Si vous ne pouvez pas exclure la deuxième hypothèse, passez directement à l'Étape 4.** Supprimer la délégation ne servira à rien tant qu'un attaquant possède toujours votre clé.

## Étape 3 : Supprimez la délégation {#step-3-remove-the-delegation}

Vous supprimez une délégation en en signant une nouvelle qui pointe vers l'**adresse zéro** (`0x0000000000000000000000000000000000000000`). Cela efface le code de votre compte et en fait à nouveau un compte ordinaire.

1. **Utilisez l'option dans votre portefeuille.** Certains portefeuilles l'appellent « supprimer la délégation », « révoquer » ou « passer à un compte standard ». Si le vôtre ne le propose pas, demandez à votre fournisseur de portefeuille. Ne supprimez une délégation que depuis l'intérieur de votre portefeuille : un site web qui propose de le faire en demandant une signature est une arnaque.
2. **Ne rechargez pas un compte compromis pour payer les frais.** Un contrat délégué malveillant s'exécute chaque fois que votre compte reçoit de l'ETH, il peut donc être écrit pour s'emparer de cet ETH immédiatement. Si le compte n'a pas d'ETH pour les frais et que vous ne pouvez pas en ajouter en toute sécurité, considérez-le comme perdu et passez à l'Étape 4.
3. **Confirmez que cela a fonctionné.** Recherchez à nouveau votre adresse. L'adresse déléguée devrait avoir disparu.
4. **Répétez l'opération sur chaque réseau concerné.**

## Étape 4 : Quand la supprimer ne suffit pas {#step-4-when-removing-it-isnt-enough}

Supprimer une délégation ne règle que le problème de la délégation. Déplacez vos fonds vers un **nouveau portefeuille avec une nouvelle phrase de récupération** si :

- vous ne vous souvenez pas avoir signé quoi que ce soit qui mettrait en place cette délégation,
- vous avez tapé votre phrase de récupération ou votre clé privée sur un site web ou une application,
- des fonds continuent de quitter votre compte après la disparition de la délégation, ou
- vous ne pouvez pas supprimer la délégation.

Vérifiez ensuite également les approbations de jetons sur votre ancien compte, en utilisant notre guide sur [comment révoquer l'accès aux contrats intelligents](/guides/how-to-revoke-token-access/).

## Comment éviter cela à l'avenir {#how-to-avoid-this}

- **Ne signez jamais une délégation demandée par un site web.** Utilisez plutôt les fonctionnalités de compte intelligent de votre propre portefeuille.
- **Lisez chaque demande de signature.** Si votre portefeuille affiche un contrat que vous ne reconnaissez pas, ou indique que vous modifiez le code de votre compte, arrêtez-vous.
- **Utilisez un portefeuille matériel pour tout montant important.** Les [directives sur les portefeuilles matériels](/roadmap/pectra/7702/#hardware-wallet-guidelines) d'ethereum.org indiquent que les portefeuilles matériels ne devraient pas exposer de délégation arbitraire et devraient utiliser une liste de contrats délégants de confiance.

<br />

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
<div>Vous voulez en savoir plus ?</div>
<ButtonLink href="/guides/">
Consultez nos autres guides
</ButtonLink>
</AlertContent>
</Alert>

## Foire aux questions {#frequently-asked-questions}

### La suppression d'une délégation coûte-t-elle de l'argent ? {#does-removing-a-delegation-cost-money}

Oui, de petits frais de réseau, comme pour toute transaction. Celui qui envoie la transaction les paie.

### La suppression d'une délégation affectera-t-elle mes jetons ou mes NFT ? {#will-removing-a-delegation-affect-my-assets}

Non. Vos actifs restent sur votre compte. Vous perdez uniquement les fonctionnalités que le contrat délégué fournissait.

### J'ai supprimé la délégation. Dois-je quand même révoquer les approbations de jetons ? {#do-i-still-need-to-revoke-approvals}

Peut-être. Une délégation et une approbation de jeton sont des choses différentes, vérifiez donc les deux.

### Quelqu'un peut-il déléguer mon compte sans ma signature ? {#can-someone-delegate-without-my-signature}

Non. Chaque délégation doit être signée avec la clé privée de votre compte. Si vous en trouvez une à laquelle vous ne vous attendiez pas, soit vous avez signé quelque chose sans vous rendre compte de ce que c'était, soit votre clé est exposée.
