---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá est la mise à jour d'Ethereum prévue après Glamsterdam. Découvrez les changements prévus pour les portefeuilles, les validateurs et le réseau, et suivez la progression de la mise à jour."
lang: fr
template: upgrade
---

Hegotá est la mise à jour du réseau [Ethereum](/) qui devrait suivre [Glamsterdam](/roadmap/glamsterdam/). Son nom combine « Bogotá » (mise à jour de la couche d'exécution, nommée d'après un précédent lieu de la Devcon) et « Heze » (mise à jour de la couche de consensus, nommée d'après une étoile).

Hegotá se concentre sur la possibilité pour les comptes de passer à une authentification résistante aux ordinateurs quantiques et sur la préparation des validateurs à un changement ultérieur de leurs signatures. Les transactions de trame (frame transactions) sont la principale fonctionnalité prévue pour la mise à jour. Le premier réseau de développement conjoint de la couche d'exécution et de la couche de consensus (hegota-devnet-0) [a été lancé le 14 décembre 2026](https://forkcast.org/calls/acdt/107/). Les tests sont en cours, et certaines parties de la spécification et de la portée sont encore en cours de définition.

Hegotá n'a pas de date d'activation confirmée sur le Réseau principal. Dans sa [mise à jour du 8 décembre 2026](https://blog.ethereum.org/2026/12/08/pqai-2), la Fondation Ethereum a préconisé un lancement au premier trimestre 2027 pour apporter des protections post-quantiques à la couche d'exécution. La [feuille de route](/roadmap/) affiche l'estimation de travail actuelle de [Forkcast](https://forkcast.org/upgrade/hegota/), qui peut différer de cet objectif. Le passage aux signatures de consensus post-quantiques est conçu séparément.

## Transactions Frame {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Les transactions de trame (EIP-8141) introduisent un type de transaction qui sépare les étapes de vérification de l'autorisation, d'approbation du paiement du gaz et d'exécution des actions demandées.

Aujourd'hui, la plupart des comptes Ethereum s'appuient sur une signature provenant d'une seule clé privée pour soumettre des transactions. L'[abstraction de compte](/roadmap/account-abstraction/) permet déjà aux utilisateurs d'adopter des règles de portefeuille plus flexibles grâce aux contrats intelligents et à d'autres outils. Les transactions de trame s'appuient sur ce travail en permettant aux comptes de définir comment les transactions sont approuvées et comment les frais sont payés au sein du protocole.

Cela donne aux développeurs de portefeuilles plus de flexibilité pour prendre en charge des fonctionnalités telles que la rotation des clés, les approbations multiples, le traitement par lots des actions et le paiement des frais de transaction au nom des utilisateurs. Cela offre également une voie aux comptes pour adopter des schémas de signature conçus pour résister aux attaques quantiques.

Les portefeuilles et les transactions existants ne deviennent pas automatiquement résistants aux ordinateurs quantiques lors de l'activation d'Hegotá. Les portefeuilles devront prendre en charge le nouveau type de transaction et les mécanismes de migration, et les applications qui s'appuient sur la signature de compte d'origine pourraient nécessiter des modifications. Pour la transition plus large du réseau, consultez le [plan post-quantique d'Ethereum](https://pq.ethereum.org/plan/).

## Autres changements programmés {#other-scheduled-changes}

- **Enregistrement de clé post-quantique (EIP-8483)** : Permet aux [validateurs](/glossary/#validator) disposant d'identifiants de retrait de la couche d'exécution et aux constructeurs de blocs d'enregistrer du matériel pour l'authentification post-quantique en prévision d'une future mise à jour du consensus. L'enregistrement d'une clé ne modifie pas la façon dont les validateurs ou les constructeurs signent actuellement.
- **Aucun nouveau validateur 0x00 (EIP-8365)** : Empêche la création de nouveaux validateurs avec les `0x00` [identifiants de retrait](/staking/withdrawals/) d'origine. Selon la spécification actuelle, les ETH déposés pour créer un tel validateur ne seraient pas récupérables. Les validateurs `0x00` existants peuvent continuer à valider, recevoir des recharges et mettre à jour leurs identifiants.
- **Nettoyage de la chaîne balise (EIP-8015)** : Supprime les anciens champs de dépôt et `eth1data` de la chaîne balise qui ne sont plus nécessaires depuis que les dépôts ont été intégrés au protocole dans [Pectra](/roadmap/pectra/).
- **Retrait de la clé d'origine d'un compte ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))** : Permet à un compte qui utilise un code de portefeuille délégué de désactiver définitivement le pouvoir de sa clé d'origine d'envoyer des transactions, tout en conservant la possibilité de mettre à jour cette délégation.
- **Restriction de la récupération des anciennes signatures ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))** : Modifie la façon dont la fonction de récupération de signature du protocole (`ecrecover`) traite les comptes migrés, afin que leurs anciennes clés ne puissent pas continuer à autoriser des actions dans les applications à moins que le code du compte n'accepte la signature. Certaines applications qui dépendent de cette fonction pourraient nécessiter des modifications.
- **Réservation d'une instruction EVM ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))** : Réserve un code d'instruction pour les extensions utilisées par les réseaux EVM en dehors du réseau principal Ethereum. Cela n'ajoute aucun nouveau comportement au réseau principal.

[Comment les signatures des validateurs protègent le réseau](/roadmap/security/quantum-resistance/#protecting-the-network)

## Qu'y a-t-il d'autre dans Hegotá ? {#scope}

Lors de l'[appel All Core Devs Execution du 17 décembre 2026](https://forkcast.org/calls/acde/251/), les développeurs principaux ont programmé l'EIP-7851, l'EIP-8151 et l'EIP-8163 et ont refusé la plupart des autres candidats, y compris la proposition de seuil de balayage des validateurs (EIP-8148) et deux modifications de l'EVM issues de l'examen de sécurité de Glamsterdam (EIP-8455 et EIP-8456). Des vérificateurs de signature supplémentaires sont toujours en cours de discussion et ne sont pas inclus par défaut.

Le premier devnet d'Hegotá teste les transactions de trame, l'enregistrement de clé post-quantique, le nettoyage de la chaîne balise, le changement de validateur `0x00`, l'EIP-7851 et l'EIP-8151.

Suivez [Hegotá sur Forkcast](https://forkcast.org/upgrade/hegota/) pour connaître le dernier statut d'inclusion et les étapes de test. Les fonctionnalités programmées constituent le plan actuel ; elles peuvent encore changer pendant les tests avant l'activation.

## FOCIL {#focil}

Les listes d'inclusion appliquées par le choix de fork (FOCIL, EIP-7805) avaient été précédemment proposées comme fonctionnalité phare de la couche de consensus d'Hegotá pour améliorer la [résistance à la censure](/roadmap/security/#censorship-resistance). Les développeurs principaux [ont refusé FOCIL pour Hegotá le 10 décembre 2026](https://forkcast.org/calls/acdc/193/) après que ses défenseurs ont retiré leur soutien à son inclusion dans cette mise à jour.

## Complément d'information {#further-reading}

- [Forkcast : Hegotá](https://forkcast.org/upgrade/hegota/) — statut en direct des propositions et des étapes de test
- [Méta EIP d'Hegotá (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) — la portée technique de la mise à jour
- [Spécification technique de l'EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) — transactions de trame
- [Spécification technique de l'EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) — enregistrement de matériel post-quantique
- [La transition post-quantique d'Ethereum](https://pq.ethereum.org/transition/) — le travail prévu pour les futures mises à jour
- [Feuille de route d'Ethereum](/roadmap/)
