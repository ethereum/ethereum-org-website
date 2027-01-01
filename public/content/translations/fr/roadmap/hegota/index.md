---
title: "Hegotá : d'une mise à jour à plusieurs"
metaTitle: "Hegotá : le plan révisé de Heze, Izar et Bogota"
description: "Hegotá était le plan initial pour une seule mise à jour d'Ethereum combinant Heze et Bogota. Découvrez pourquoi les développeurs principaux ont séparé le travail, et ce que Heze, Izar et Bogota prévoient d'apporter."
lang: fr
template: upgrade
---

Hegotá était initialement prévue comme une seule mise à jour du réseau [Ethereum](/) combinant Heze et Bogota. Le 29 décembre 2026, les développeurs principaux [ont convenu de séparer l'enregistrement des clés des validateurs des transactions de trame](https://forkcast.org/calls/acde/252/), afin que les validateurs puissent effectuer la transition en premier. Le plan révisé se compose de Heze et d'un compagnon de la couche d'exécution, suivis d'Izar et plus tard de Bogota.

Le nom « Hegotá » combinait « Heze » (la mise à jour de la couche de consensus, nommée d'après une étoile) et « Bogota » (la mise à jour de la couche d'exécution, nommée d'après un précédent lieu de la Devcon). Il décrit désormais le plan initial, et non une activation de réseau à venir. Toutes ces mises à jour interviendraient après [Glamsterdam](/roadmap/glamsterdam/), qui est prévue sur le Réseau principal le 26 janvier 2027.

## Le plan révisé {#stages}

1. **Heze, avec un compagnon de la couche d'exécution** : permet aux validateurs et aux constructeurs de blocs d'[enregistrer des clés post-quantiques](#heze). Le fork compagnon n'a pas encore de nom. Aucune date n'est fixée pour le Réseau principal : [Forkcast](https://forkcast.org/upgrade/heze/) projette le premier trimestre 2027 comme une estimation de travail, et non comme une décision.
2. **Izar** : [fait passer les validateurs aux signatures post-quantiques](/roadmap/security/quantum-resistance/#timeline) avec une conception intermédiaire appelée PQ Orbit. Il est probable que cela ne modifie que la couche de consensus. Aucune date n'est fixée pour le Réseau principal : [Forkcast](https://forkcast.org/upgrade/izar/) projette également le premier trimestre 2027, après Heze, comme une estimation de travail.
3. **Bogota** : apporte les [transactions de trame](#frame-transactions) et les modifications de compte associées à la couche d'exécution. Lors de l'appel du 29 décembre, les développeurs principaux ont conservé un objectif de travail pour la fin du premier trimestre ou le début du deuxième trimestre 2027. Il ne s'agit pas d'une date confirmée. Une mise à jour correspondante de la couche de consensus est attendue, mais son nom et son contenu ne sont pas définis.

## Changements prévus pour Heze et son compagnon {#heze}

L'enregistrement de clé post-quantique (EIP-8483) nécessite des modifications sur les deux couches, et c'est le seul EIP prévu pour le compagnon de la couche d'exécution. Les autres changements concernent la couche de consensus.

- **Enregistrement de clé post-quantique ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483))** : Donne aux [validateurs](/glossary/#validator) et aux constructeurs de blocs un moyen d'enregistrer des clés post-quantiques avant qu'elles ne soient nécessaires. Il s'agit d'une préparation, et non du passage en lui-même : l'enregistrement d'une clé ne modifie pas la façon dont quiconque signe aujourd'hui.
- **Aucun nouveau validateur 0x00 ([EIP-8365](https://eips.ethereum.org/EIPS/eip-8365))** : Empêche les dépôts de créer de nouveaux validateurs avec les [identifiants de retrait](/developers/docs/consensus-mechanisms/pos/withdrawal-credentials/) `0x00` d'origine. La règle s'applique lorsqu'un dépôt est traité, elle couvre donc également les dépôts toujours en attente lors de l'activation de la mise à jour. Selon la spécification actuelle, les ETH d'un dépôt rejeté ne sont pas récupérables. Les validateurs `0x00` existants ne sont pas affectés : ils peuvent continuer à valider, recevoir des recharges et passer aux identifiants de retrait de la couche d'exécution.
- **Nettoyage de la chaîne balise ([EIP-8015](https://eips.ethereum.org/EIPS/eip-8015))** : Supprime les anciens champs de dépôt et `eth1data` de la chaîne balise qui ne sont plus nécessaires depuis que les dépôts ont été intégrés au protocole dans [Pectra](/roadmap/pectra/).

### Qui enregistre une clé {#registration}

Deux rôles sont impliqués, et ils peuvent appartenir à des personnes différentes :

- **L'opérateur** gère le validateur et prépare la nouvelle clé post-quantique.
- **Le contrôleur de l'adresse de retrait** autorise l'enregistrement. Il doit être envoyé depuis l'adresse figurant dans les identifiants de retrait du validateur.

Les validateurs disposant d'identifiants de retrait `0x01` ou `0x02` peuvent s'enregistrer. Les validateurs qui ont encore des identifiants `0x00` doivent d'abord passer aux identifiants de retrait de la couche d'exécution.

Ce qui arrive aux validateurs qui ne s'enregistrent pas est décidé par Izar, et non par Heze. Le [brouillon actuel d'Izar (EIP-8558)](https://eips.ethereum.org/EIPS/eip-8558) ne maintiendrait un validateur actif que s'il a un enregistrement finalisé ou une consolidation valide vers un autre validateur. Les autres seraient retirés. Un validateur retiré avec des identifiants `0x00` n'a pas d'adresse de retrait, ses fonds resteraient donc bloqués. La date limite d'enregistrement et les règles pour les enregistrements tardifs sont encore ouvertes.

L'enregistrement n'est pas encore en ligne. [Consultez l'avis aux validateurs](/staking/#validator-notice).

## Transactions Frame, prévues pour Bogota {#frame-transactions}

<EipTag upgrade="bogota" id={8141} />

Les transactions de trame (EIP-8141) introduisent un type de transaction qui sépare les étapes de vérification de l'autorisation, d'approbation du paiement du gaz et d'exécution des actions demandées.

Aujourd'hui, la plupart des comptes Ethereum s'appuient sur une signature provenant d'une seule clé privée pour soumettre des transactions. L'[abstraction de compte](/roadmap/account-abstraction/) permet déjà aux utilisateurs d'adopter des règles de portefeuille plus flexibles grâce aux contrats intelligents et à d'autres outils. Les transactions de trame s'appuient sur ce travail en permettant aux comptes de définir comment les transactions sont approuvées et comment les frais sont payés au sein du protocole.

Cela donne aux développeurs de portefeuilles plus de flexibilité pour prendre en charge des fonctionnalités telles que la rotation des clés, les approbations multiples, le traitement par lots des actions et le paiement des frais de transaction au nom des utilisateurs. Cela offre également une voie aux comptes pour adopter des schémas de signature conçus pour résister aux attaques quantiques.

Les portefeuilles et les transactions existants ne deviennent pas automatiquement résistants aux ordinateurs quantiques lors de l'activation de Bogota. Les comptes doivent y adhérer, les portefeuilles devront prendre en charge le nouveau type de transaction et les mécanismes de migration, et les applications qui s'appuient sur la signature de compte d'origine pourraient nécessiter des modifications. Pour la transition plus large du réseau, consultez le [plan post-quantique d'Ethereum](https://pq.ethereum.org/plan/).

## Autres changements prévus pour Bogota {#other-scheduled-changes}

L'adoption d'un nouveau type de signature et le retrait de l'ancienne clé sont des étapes distinctes. La clé d'origine d'un compte peut être utilisée dans des transactions et dans des contrats qui vérifient les signatures, et chaque voie a sa propre proposition.

- **Retrait de la clé d'origine d'un compte ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))** : Permet à un compte qui utilise un code de portefeuille délégué de désactiver définitivement le pouvoir de sa clé d'origine d'envoyer des transactions, tout en conservant la possibilité de mettre à jour cette délégation.
- **Restriction de la récupération des anciennes signatures ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))** : Modifie la façon dont la fonction de récupération de signature du protocole (`ecrecover`) traite les comptes migrés, afin que leurs anciennes clés ne puissent pas continuer à autoriser des actions dans les applications qui s'appuient sur elle. Les contrats disposant de leur propre code de vérification de signature ne sont pas couverts et nécessitent une attention particulière.
- **Réservation d'une instruction EVM ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))** : Réserve un code d'instruction pour les extensions utilisées par les réseaux EVM en dehors du réseau principal Ethereum. Cela n'ajoute aucun nouveau comportement au réseau principal.

Une autre proposition, VOUCH ([EIP-8565](https://eips.ethereum.org/EIPS/eip-8565)), permettrait à un compte migré d'approuver des signatures uniques pour les contrats qui n'acceptent que `ecrecover`. Elle est en cours de test sur un réseau de développement, mais n'est pas confirmée pour une mise à jour.

### Que devient SELFDESTRUCT {#selfdestruct}

Ce changement ne supprime pas `SELFDESTRUCT`. Les développeurs principaux [ont abandonné le projet de le désactiver](https://forkcast.org/calls/acde/252/) (EIP-4758) de cette mise à jour. À la place, le [brouillon de l'EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) ajoute une règle plus stricte, qui n'est pas en ligne : si le compte envoyant une transaction de trame appelle `SELFDESTRUCT`, il conserverait son nonce, son code et son stockage, tandis que son solde irait toujours au bénéficiaire. Tous les autres comptes se comporteraient comme ils le font aujourd'hui.

## Décisions sur le périmètre et tests {#scope}

Les sources plus anciennes décrivent toujours Hegotá comme une seule mise à jour, y compris le [Méta EIP d'Hegotá (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081), qui est antérieur à la décision du 29 décembre. Là où elles diffèrent du [plan révisé](#stages), l'appel des développeurs principaux est plus récent. Forkcast suit désormais [Heze](https://forkcast.org/upgrade/heze/), [Izar](https://forkcast.org/upgrade/izar/) et [Bogota](https://forkcast.org/upgrade/bogota/) en tant que mises à jour distinctes.

Lors de l'[appel All Core Devs Execution du 17 décembre 2026](https://forkcast.org/calls/acde/251/), les développeurs principaux ont programmé l'EIP-7851, l'EIP-8151 et l'EIP-8163 et ont refusé la plupart des autres candidats, y compris la proposition de seuil de balayage des validateurs (EIP-8148) et deux modifications de l'EVM issues de l'examen de sécurité de Glamsterdam (EIP-8455 et EIP-8456). Des vérificateurs de signature supplémentaires sont toujours en cours de discussion et ne sont pas inclus par défaut. Les développeurs principaux ont proposé de geler la spécification de Bogota autour d'un atelier du 16 au 18 janvier 2027.

Le premier réseau de développement conjoint de la couche d'exécution et de la couche de consensus (hegota-devnet-0) [a été lancé le 14 décembre 2026](https://forkcast.org/calls/acdt/107/). Il teste les transactions de trame, l'enregistrement de clé post-quantique, le nettoyage de la chaîne balise, le changement de validateur `0x00`, l'EIP-7851 et l'EIP-8151. Un deuxième, [hegota-devnet-1](https://dora.hegota-devnet-1.ethpandaops.io/), a été lancé le 29 décembre 2026. Tous deux ont été nommés avant que le plan ne change.

Les fonctionnalités programmées constituent le plan actuel. Elles peuvent encore changer pendant les tests avant l'activation.

## FOCIL {#focil}

Les listes d'inclusion appliquées par le choix de fork (FOCIL, EIP-7805) avaient été précédemment proposées comme fonctionnalité phare de la couche de consensus d'Hegotá pour améliorer la [résistance à la censure](/roadmap/security/#censorship-resistance). Les développeurs principaux [ont refusé FOCIL pour Hegotá le 10 décembre 2026](https://forkcast.org/calls/acdc/193/) après que ses défenseurs ont retiré leur soutien à son inclusion dans cette mise à jour.

## Complément d'information {#further-reading}

- [Appel All Core Devs Execution n° 252](https://forkcast.org/calls/acde/252/) — la décision du 29 décembre 2026 de séparer les mises à jour
- [Spécification technique de l'EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) — enregistrement de matériel post-quantique
- [Spécification technique de l'EIP-8558](https://eips.ethereum.org/EIPS/eip-8558) — PQ Orbit, le brouillon de conception pour Izar
- [Spécification technique de l'EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) — transactions de trame
- Forkcast : [Heze](https://forkcast.org/upgrade/heze/), [Izar](https://forkcast.org/upgrade/izar/) et [Bogota](https://forkcast.org/upgrade/bogota/) — propositions et étapes de test pour chaque mise à jour
- [Méta EIP d'Hegotá (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) — la portée de la mise à jour combinée initiale
- [La transition post-quantique d'Ethereum](https://pq.ethereum.org/transition/) — le travail prévu pour les futures mises à jour
- [Feuille de route d'Ethereum](/roadmap/)
