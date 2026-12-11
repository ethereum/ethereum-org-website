---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá est la mise à jour d'Ethereum prévue après Glamsterdam. Découvrez les transactions Frame, qui permettent aux comptes d'adopter de nouveaux types de signatures, ainsi que les autres changements programmés jusqu'à présent."
lang: fr
template: upgrade
---

Hegotá est la mise à niveau du réseau [Ethereum](/) qui devrait suivre [Glamsterdam](/roadmap/glamsterdam/). Son nom provient de la combinaison de « Bogotá » (mise à niveau de la couche d'exécution, nommée d'après un précédent lieu de la Devcon) et de « Heze » (mise à niveau de la couche de consensus, nommée d'après une étoile).

Hegotá en est aux premières étapes de sa planification. Quatre changements sont programmés pour être inclus jusqu'à présent, menés par les transactions Frame, mais la portée complète et les dates d'activation n'ont pas encore été décidées.

Dans une [mise à jour du 8 décembre](https://blog.ethereum.org/2026/12/08/pqai-2), la Fondation Ethereum a déclaré qu'elle privilégiait le premier trimestre 2027 pour Hegotá sur le Réseau principal, afin d'apporter des protections post-quantiques à la couche d'exécution d'Ethereum. Une proposition distincte pour une protection post-quantique sur la couche de consensus au cours du même trimestre est toujours en cours de développement. Il s'agit d'objectifs, et non de dates d'activation confirmées.

## Transactions Frame {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Les transactions Frame (EIP-8141) permettent à un [compte](/glossary/#account) de décider par lui-même de ce qui compte comme une transaction valide, au lieu que le protocole n'impose un schéma de signature fixe.

Aujourd'hui, chaque transaction est autorisée de la même manière : une signature, à partir d'une seule clé. Les [comptes de contrats intelligents](/roadmap/account-abstraction/) contournent ce problème en acheminant les transactions via une infrastructure supplémentaire, ce qui coûte du gaz et ajoute des éléments mobiles susceptibles de tomber en panne.

Une transaction Frame déplace la vérification dans le compte lui-même. Le compte exécute sa propre logique de vérification, de sorte que les capacités qui nécessitent actuellement cette infrastructure supplémentaire — la récupération sociale, les limites de dépenses, l'exigence de plusieurs approbations, le fait de laisser quelqu'un d'autre payer le gaz — deviennent des éléments que le protocole prend en charge directement.

Puisque le compte choisit ses propres règles, il peut également choisir un schéma de signature qu'un ordinateur quantique ne pourrait pas casser. Cela en fait une étape vers la [résistance quantique](/roadmap/security/#quantum-resistance) ainsi que vers de meilleurs portefeuilles.

## Autres changements programmés {#other-scheduled-changes}

- **Enregistrement de clé post-quantique (EIP-8483)** : Permet aux [validateurs](/glossary/#validator) et aux constructeurs de blocs d'enregistrer une clé publique résistante aux ordinateurs quantiques en prévision d'un futur passage aux signatures post-quantiques. L'enregistrement d'une clé n'active rien en soi.
- **Aucun nouveau validateur 0x00 (EIP-8365)** : Empêche la création de nouveaux validateurs avec les [identifiants de retrait](/staking/withdrawals/) `0x00` d'origine. Après la mise à jour, un dépôt qui en créerait un ne crée pas de validateur, et les développeurs principaux [ont convenu que ses ETH seraient brûlés](https://forkcast.org/calls/acdc/193/). Les validateurs `0x00` existants continuent de fonctionner et peuvent toujours mettre à jour leurs identifiants.
- **Nettoyage de la chaîne balise (EIP-8015)** : Supprime les anciens champs de dépôt et `eth1data` de la chaîne balise qui ne sont plus nécessaires depuis que les dépôts ont été intégrés au protocole dans [Pectra](/roadmap/pectra/).

## Qu'y a-t-il d'autre dans Hegotá ? {#scope}

La portée complète n'est pas encore décidée. Les développeurs principaux [visent à la finaliser en décembre 2026](https://forkcast.org/calls/acde/250/). Consultez les ressources ci-dessous pour connaître le statut de chaque proposition.

Les propositions actuellement envisagées pour inclusion comprennent EIP-3298, EIP-4758, EIP-5920, EIP-7668, EIP-7709, EIP-7906, EIP-7979, EIP-8077, EIP-8116, EIP-8131, EIP-8148, EIP-8151, EIP-8163, EIP-8250, EIP-8253, EIP-8272, EIP-8279, EIP-8298 et EIP-8360. Être envisagée signifie que les équipes clientes évaluent une proposition, et non qu'elle sera déployée dans Hegotá.

## Fonctionnalité principale : FOCIL {#focil}

Les listes d'inclusion imposées par le choix de fork (FOCIL, ou EIP-7805) ont été proposées comme la fonctionnalité phare de la couche de consensus de Hegotá. Les développeurs principaux [ont refusé FOCIL pour Hegotá le 10 décembre 2026](https://forkcast.org/calls/acdc/193/) après que ses défenseurs ont retiré leur soutien, ce n'est donc plus une partie de cette mise à jour.

FOCIL concerne la [résistance à la censure](/roadmap/security/#censorship-resistance) : s'assurer qu'une transaction valide soit intégrée dans un bloc même si les personnes qui construisent les blocs préféreraient l'omettre. Cela répartirait cette décision entre de nombreux validateurs. Les membres d'un comité proposeraient chacun une liste de transactions qui devraient être incluses, et les règles du protocole obligeraient le constructeur de blocs à honorer ces listes.

## Complément d'information {#further-reading}

- [Forkcast : Hegotá](https://forkcast.org/upgrade/hegota) — statut en direct de chaque proposition
- [Méta EIP Hegotá (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081)
- [Spécification technique de l'EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)
- [Spécification technique de l'EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)
- [Spécification technique de l'EIP-7805](https://eips.ethereum.org/EIPS/eip-7805)
- [Feuille de route d'Ethereum](/roadmap/)
