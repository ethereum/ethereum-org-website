---
title: Séparation proposant-constructeur
description: "Découvrez comment et pourquoi les validateurs Ethereum séparent la construction de blocs de la proposition de blocs, et comment la PBS intégrée (ePBS) introduit cela dans le protocole."
lang: fr
template: roadmap
---

Dans [Ethereum](/), un validateur est sélectionné pour proposer un bloc dans chaque créneau. Un proposant peut construire le bloc localement ou s'en procurer un auprès d'un constructeur spécialisé. Cette division est appelée **séparation proposant-constructeur (PBS)**. Sur le Réseau principal aujourd'hui, les validateurs peuvent utiliser [MEV-Boost](https://github.com/flashbots/mev-boost) pour recevoir des offres via des relais en dehors du protocole Ethereum.

L'intégration de la PBS dans le protocole (ePBS) est importante pour plusieurs raisons. Premièrement, elle peut fonctionner avec des listes d'inclusion pour résister à la censure des transactions au niveau du protocole. Deuxièmement, elle empêche les validateurs amateurs d'être surpassés par des acteurs institutionnels qui peuvent mieux optimiser la rentabilité de leur construction de blocs. Troisièmement, elle aide à la mise à l'échelle d'Ethereum en permettant les mises à niveau du danksharding.

## PBS et résistance à la censure {#pbs-and-censorship-resistance}

Séparer la construction de blocs de la proposition de blocs n'empêche pas la censure en soi. Les listes d'inclusion sont un moyen de rendre plus difficile pour les constructeurs d'omettre des transactions valides.

Dans le cadre des listes d'inclusion appliquées par le choix de fork ([FOCIL](/roadmap/hegota/#focil), [EIP-7805](https://eips.ethereum.org/EIPS/eip-7805)), un comité de validateurs publie des listes de transactions à partir de leurs pools de transactions locaux. Les validateurs qui attestent vérifient que le bloc inclut les transactions éligibles des listes qu'ils ont reçues à temps. FOCIL a été proposé pour la mise à niveau Hegotá, mais les développeurs principaux l'ont refusé pour Hegotá en décembre 2026.

Les [mempools chiffrées](https://www.youtube.com/watch?v=fHDjgFcha0M&list=PLpktWkixc1gUqkyc1-iE6TT0RWQTBJELe&index=3) pourraient également empêcher les constructeurs et les proposants de savoir quelles transactions ils incluent dans un bloc jusqu'à ce que le bloc ait déjà été diffusé.

<ExpandableCard title="Quels types de censure la PBS résout-elle ?" eventCategory="/roadmap/pbs" eventName="clicked what kinds of censorship does PBS solve?">

Des organisations puissantes peuvent faire pression sur les validateurs pour qu'ils censurent les transactions à destination ou en provenance de certaines adresses. Les validateurs cèdent à cette pression en détectant les adresses sur liste noire dans leur pool de transactions et en les omettant des blocs qu'ils proposent. Après la PBS, cela ne sera plus possible car les proposeurs de blocs ne sauront pas quelles transactions ils diffusent dans leurs blocs. Il peut être important pour certains individus ou applications de se conformer aux règles de censure, par exemple lorsque cela devient une loi dans leur région. Dans ces cas, la conformité se fait au niveau de l'application, tandis que le protocole reste sans permission et libre de toute censure.

</ExpandableCard>

## PBS et MEV {#pbs-and-mev}

La **valeur maximale extractible (MEV)** fait référence aux validateurs qui maximisent leur rentabilité en ordonnant favorablement les transactions. Des exemples courants incluent l'arbitrage d'échanges sur des bourses décentralisées (par exemple, le frontrunning d'une vente ou d'un achat important) ou l'identification d'opportunités pour liquider des positions de finance décentralisée (DeFi). Maximiser la MEV nécessite un savoir-faire technique sophistiqué et des logiciels personnalisés ajoutés aux validateurs normaux, ce qui rend beaucoup plus probable que les opérateurs institutionnels surpassent les individus et les validateurs amateurs dans l'extraction de MEV. Cela signifie que les rendements du staking sont susceptibles d'être plus élevés avec des opérateurs centralisés, créant une force centralisatrice qui décourage le staking à domicile.

La PBS résout ce problème en reconfigurant l'économie de la MEV. Au lieu que le proposeur de bloc effectue sa propre recherche de MEV, il choisit simplement un bloc parmi plusieurs qui lui sont proposés par les constructeurs de blocs. Les constructeurs de blocs peuvent avoir effectué une extraction de MEV sophistiquée, mais la récompense revient au proposeur de bloc. Cela signifie que même si un petit groupe de constructeurs de blocs spécialisés domine l'extraction de MEV, la récompense pourrait aller à n'importe quel validateur sur le réseau, y compris les stakers individuels à domicile.

<ExpandableCard title="Pourquoi est-il acceptable de centraliser la construction de blocs ?" eventCategory="/roadmap/pbs" eventName="clicked why is it OK to centralize block building?">

Les individus pourraient être incités à faire du staking avec des pools plutôt que par eux-mêmes en raison des récompenses améliorées offertes par des stratégies de MEV sophistiquées. Séparer la construction de blocs de la proposition de blocs signifie que la MEV extraite sera distribuée sur un plus grand nombre de validateurs plutôt que de se centraliser avec le chercheur de MEV le plus efficace. En même temps, permettre l'existence de constructeurs de blocs spécialisés soulage les individus du fardeau de la construction de blocs, et empêche également les individus de voler la MEV pour eux-mêmes, tout en maximisant le nombre de validateurs individuels et indépendants qui peuvent vérifier que les blocs sont honnêtes. Le concept important est l'« asymétrie prouveur-vérificateur », qui fait référence à l'idée que la production centralisée de blocs est acceptable tant qu'il existe un réseau robuste et maximalement décentralisé de validateurs capables de prouver que les blocs sont honnêtes. La décentralisation est un moyen, pas un but en soi - ce que nous voulons, ce sont des blocs honnêtes.
</ExpandableCard>

## PBS et danksharding {#pbs-and-danksharding}

Le danksharding est la manière dont Ethereum passera à l'échelle pour atteindre plus de 100 000 transactions par seconde et minimiser les frais pour les utilisateurs de rollups. Il s'appuie sur la PBS car il augmente la charge de travail des constructeurs de blocs, qui devront gérer des quantités beaucoup plus importantes de données de blobs dans chaque créneau. Cela nécessitera probablement des constructeurs spécialisés capables de consacrer un matériel assez conséquent à cette tâche. Cependant, dans la situation actuelle, la construction de blocs pourrait de toute façon devenir de plus en plus centralisée autour d'opérateurs plus sophistiqués et puissants en raison de l'extraction de MEV. La séparation proposant-constructeur est un moyen d'accepter cette réalité et d'empêcher qu'elle n'exerce une force centralisatrice sur la validation de bloc (la partie importante) ou sur la distribution des récompenses de staking. Un avantage secondaire majeur est que les constructeurs de blocs spécialisés sont également disposés et capables de prendre en charge le travail de données supplémentaire requis par le danksharding.

## Progrès actuels {#current-progress}

La séparation proposant-constructeur intégrée (ePBS, [EIP-7732](https://eips.ethereum.org/EIPS/eip-7732)) introduit cette séparation dans le protocole. C'est une fonctionnalité phare de la [mise à niveau Glamsterdam](/roadmap/glamsterdam/#epbs). Consultez la [page Glamsterdam](/roadmap/glamsterdam/) pour connaître le calendrier actuel du réseau de test et du Réseau principal.

## Complément d'information {#further-reading}

- [État de la recherche : résistance à la censure sous PBS](https://notes.ethereum.org/@vbuterin/pbs_censorship_resistance)
- [Conceptions de marché des frais adaptées à la PBS](https://ethresear.ch/t/proposer-block-builder-separation-friendly-fee-market-designs/9725)
- [PBS et résistance à la censure](https://notes.ethereum.org/@fradamt/H1TsYRfJc#Secondary-auctions)
- [Listes d'inclusion](https://notes.ethereum.org/@fradamt/forward-inclusion-lists)
- [EIP-7732 : Séparation proposant-constructeur intégrée](https://eips.ethereum.org/EIPS/eip-7732)
- [EIP-7805 : Listes d'inclusion appliquées par le choix de fork (FOCIL)](https://eips.ethereum.org/EIPS/eip-7805)
