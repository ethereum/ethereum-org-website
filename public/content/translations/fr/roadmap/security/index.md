---
title: "Un Ethereum plus sécurisé"
description: "La feuille de route d'Ethereum renforce aujourd'hui la production de blocs et la résistance à la censure tout en préparant le protocole aux ordinateurs quantiques, aux avancées de l'IA et à des décennies de fonctionnement fiable."
lang: fr
image: /images/roadmap/roadmap-security.png
alt: "Feuille de route d'Ethereum"
template: roadmap
summaryPoints:
  - Des mises à jour de renforcement à court terme, telles que la séparation proposant-constructeur (PBS) intégrée et les listes d'inclusion, sont en développement actif
  - Les chercheurs préparent la cryptographie et les logiciels d'Ethereum pour les ordinateurs quantiques et les avancées de l'IA
  - La simplification du protocole élimine la complexité et réduit la surface d'attaque d'Ethereum
---

Ethereum est déjà une plateforme de [contrats intelligents](/glossary/#smart-contract) très sécurisée et décentralisée. La feuille de route vise à ce qu'elle le reste pendant des décennies en **renforçant le réseau aujourd'hui tout en se préparant aux menaces qui pourraient n'apparaître que dans plusieurs années**. Les mises à jour à court terme sont suivies sur [forkcast.org](https://forkcast.org), et l'ébauche de la feuille de route à plus long terme est publiée sur [strawmap.org](https://strawmap.org).

<ExpandableCard title="Ethereum est-il sécurisé aujourd'hui ?" eventCategory="/roadmap/security" eventName="clicked is ethereum secure today?">

Oui. Ethereum fonctionne en continu depuis 2015 sans interruption. Les améliorations présentées sur cette page rendent un réseau déjà sécurisé plus difficile à attaquer, à censurer ou à perturber.

</ExpandableCard>

## Construction de blocs sans tiers de confiance {#trustless-block-building}

La plupart des blocs Ethereum actuels sont assemblés grâce à une division du travail : des constructeurs spécialisés construisent le bloc le plus rentable possible, et le [validateur](/glossary/#validator) dont c'est le tour propose la meilleure offre. Cela empêche la construction professionnelle de blocs de concentrer la [mise](/glossary/#staking) entre les mains des plus grands opérateurs, mais depuis 2022, cela repose sur des logiciels hors protocole que le réseau ne peut pas vérifier.

**La séparation proposant-constructeur intégrée (ePBS, ou EIP-7732)** déplace cette séparation dans le protocole, éliminant le besoin de faire confiance aux relais, les intermédiaires tiers qui transmettent actuellement les blocs entre les constructeurs et les validateurs. L'ePBS fait partie de la mise à jour [Glamsterdam](/roadmap/glamsterdam/), qui est en ligne sur le réseau de test Sepolia depuis le 6 octobre 2026 et sur le [réseau de test Hoodi](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule) depuis le 15 décembre 2026. [L'activation sur le Réseau principal est prévue pour le 26 janvier 2027](https://forkcast.org/upgrade/glamsterdam).

<ButtonLink variant="outline" href="/roadmap/pbs/">En savoir plus sur la séparation proposant-constructeur</ButtonLink>

## Résistance à la censure {#censorship-resistance}

Un réseau résistant à la censure signifie que personne ne peut empêcher une transaction valide d'atteindre la chaîne. **Les listes d'inclusion appliquées par le choix de fork (FOCIL, ou EIP-7805)** donnent à de nombreux validateurs leur mot à dire sur ce qu'un bloc doit inclure : ils publient des listes de transactions en attente que le constructeur de blocs est tenu d'inclure. Aucun acteur unique ne peut discrètement écarter votre transaction.

FOCIL a été proposé pour [Hegotá](/roadmap/hegota/#focil), la mise à jour combinée initialement prévue après Glamsterdam, mais les développeurs principaux [l'ont refusé pour Hegotá le 10 décembre 2026](https://forkcast.org/calls/acdc/193/). La recherche sur les mempools chiffrés, qui cacheraient le contenu des transactions en attente jusqu'à ce qu'elles soient incluses en toute sécurité dans un bloc, se poursuit.

## Finalité plus rapide {#faster-finality}

Pour les utilisateurs, la [finalité](/glossary/#finality) est le moment où une transaction devient permanente, lorsque son annulation nécessiterait qu'un attaquant contrôle une quantité énorme d'ETH mis en jeu. Aujourd'hui, la finalité prend environ 15 minutes, et **les chercheurs veulent réduire ce délai de manière drastique**. La recherche a exploré plusieurs conceptions, notamment la finalité à créneau unique, la finalité à trois créneaux et Minimmit, un protocole dans lequel un bloc peut être finalisé après un seul tour de vote. En septembre 2026, le groupe EF Protocol a désigné le [« consensus découplé »](https://blog.ethereum.org/2026/09/07/protocol-priorities#fast-finality), qui sépare la finalité de la production de blocs, comme sa direction de conception pour une finalité plus rapide. La sécurité post-quantique a depuis pris la priorité : en décembre 2026, les développeurs principaux ont [écarté le consensus découplé à court terme](https://forkcast.org/calls/acdc/193/) et [ont choisi une modification post-quantique provisoire de la façon dont les validateurs votent](https://forkcast.org/calls/acdc/194/) comme fonctionnalité principale de la prochaine mise à jour Izar. La finalité en quelques secondes reste un objectif à long terme sur la [strawmap](https://strawmap.org/), et aucune mise à jour pour accélérer la finalité n'a été programmée.

Par précaution contre les fausses signatures de validateurs, les sanctions automatiques (réductions) pour les validateurs qui signent des votes contradictoires doivent être suspendues sur le Réseau principal du 7 janvier 2027 jusqu'à ce que la [mise à jour Izar](/roadmap/security/quantum-resistance/#timeline) fasse passer les validateurs à des signatures à résistance quantique ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)). La quantité d'ETH mis en jeu nécessaire pour finaliser des blocs contradictoires ne change pas. Les validateurs peuvent toujours perdre leur mise s'ils proposent deux blocs différents pour le même créneau, et la communauté peut toujours sanctionner un attaquant par le biais d'une mise à jour coordonnée si elle en convient. [Les validateurs doivent mettre à jour leurs clients](/staking/#validator-notice) avant le 7 janvier 2027.

<ButtonLink variant="outline" href="/roadmap/single-slot-finality/">En savoir plus sur la recherche d'une finalité plus rapide</ButtonLink>

## Validateurs résilients {#resilient-validators}

Un validateur est généralement une seule machine détenant une clé de signature. La **technologie de validateur distribué (DVT)** remplace cette machine unique par un comité de machines qui partagent la clé et signent ensemble, de sorte qu'une panne d'ordinateur ou le vol d'une clé ne mette pas le validateur hors service. La DVT est en production et utilisée à grande échelle par les opérateurs de staking. En janvier 2026, Vitalik Buterin a proposé une variante simplifiée au niveau du protocole appelée DVT-lite ; il s'agit d'une proposition préliminaire sans fork programmé.

Le réseau se protège également grâce à la [diversité des clients](/developers/docs/nodes-and-clients/client-diversity/) : Ethereum fonctionne sur plusieurs implémentations logicielles construites indépendamment, de sorte qu'un bug dans un client laisse le reste du réseau opérationnel.

Deux idées de recherche antérieures, le view-merge et l'[élection secrète du leader](/roadmap/secret-leader-election/), ne sont plus des éléments actifs de la feuille de route.

<ButtonLink variant="outline" href="/staking/dvt/">En savoir plus sur la technologie de validateur distribué</ButtonLink>

## Résistance quantique {#quantum-resistance}

Ethereum utilise la [cryptographie](/glossary/#cryptography) pour maintenir la sécurité du réseau et protéger les fonds des utilisateurs. À terme, certaines de ces méthodes cryptographiques seront **vulnérables aux ordinateurs quantiques**, qui peuvent résoudre des problèmes mathématiques spécifiques de manière exponentiellement plus rapide que les machines classiques.

**Aucun ordinateur quantique ne peut briser la cryptographie d'Ethereum aujourd'hui.** Le matériel requis n'existe pas encore à grande échelle. Mais des recherches récentes suggèrent que l'écart se réduit plus rapidement que prévu. En mars 2026, Google Quantum AI a publié un article estimant que briser la cryptographie à courbe elliptique de 256 bits (le type utilisé par Ethereum pour les signatures de compte) pourrait nécessiter environ 1 200 qubits logiques, soit environ 20 fois moins que les estimations précédentes.

Les transitions cryptographiques prennent des années à être planifiées et exécutées en toute sécurité, la préparation a donc lieu dès maintenant, bien avant que le matériel n'existe. Quatre domaines ont été identifiés comme nécessitant des mises à jour post-quantiques : les signatures de consensus des validateurs (BLS), les schémas d'engagement utilisés pour la disponibilité des données (KZG), les signatures de compte (ECDSA) et les systèmes de preuve à divulgation nulle de connaissance utilisés par les [rollups](/glossary/#rollups).

La Fondation Ethereum a formé une **équipe de sécurité post-quantique** dédiée en janvier 2026, et ses travaux sont suivis publiquement sur [pq.ethereum.org](https://pq.ethereum.org). Les travaux actifs incluent des signatures de validateur basées sur des hashs (leanXMSS) associées à une zkVM minimale (leanVM) qui agrège efficacement les signatures plus volumineuses résistantes aux ordinateurs quantiques, et, depuis décembre 2026, plusieurs réseaux de test post-quantiques.

[Les transactions Frame (EIP-8141)](https://eips.ethereum.org/EIPS/eip-8141) sont [prévues pour la mise à jour planifiée Bogota](/roadmap/hegota/#frame-transactions). Elles permettraient aux comptes de choisir comment vérifier les transactions grâce à l'[abstraction de compte](/roadmap/account-abstraction/) native, offrant aux portefeuilles un moyen d'adopter des signatures post-quantiques. Il s'agit d'une étape, et non d'une migration à l'échelle du réseau.

Il est prévu que les validateurs soient les premiers. Avec Heze et un compagnon de la couche d'exécution, ils peuvent enregistrer de nouvelles clés. Dans Izar, ils passeraient à des signatures résistantes aux ordinateurs quantiques. Aucune de ces mises à jour n'a de date confirmée. Les changements activables en option pour les comptes suivront dans Bogota, sur laquelle les développeurs principaux travaillent pour la fin du premier trimestre ou le début du deuxième trimestre 2027. Il ne s'agit pas non plus d'une date confirmée. [Voir le calendrier post-quantique complet](/roadmap/security/quantum-resistance/#timeline).

Ethlabs a fixé un [objectif au premier semestre 2027](https://pq.ethereum.org/plan/) pour la transition plus large. Il ne s'agit pas d'une date limite pour les utilisateurs de portefeuilles, et les portefeuilles, les applications et les réseaux de [couche 2](/layer-2/) adopteront les nouvelles méthodes à leur propre rythme.

<ExpandableCard title="Les ordinateurs quantiques peuvent-ils voler mes ETH aujourd'hui ?" eventCategory="/roadmap/security" eventName="clicked can quantum computers steal my ETH today?">

Non. Aucun ordinateur quantique ne peut aujourd'hui briser la cryptographie d'Ethereum. Personne ne sait quand une machine capable d'y parvenir existera, c'est pourquoi Ethereum s'y prépare bien à l'avance. Pour l'instant, la plupart des détenteurs d'ETH n'ont rien à faire en ce qui concerne l'informatique quantique. De nouvelles façons de sécuriser les comptes sont prévues, mais la prise en charge variera selon le portefeuille, suivez donc les annonces officielles de votre portefeuille. Si vous détenez une quantité importante d'ETH ou si vous détenez des clés pour d'autres personnes, [consultez les dernières directives post-quantiques pour savoir quoi faire dès maintenant](https://pq.ethereum.org/for-you/).

</ExpandableCard>

<ButtonLink variant="outline" href="/roadmap/security/quantum-resistance/">En savoir plus sur la résistance quantique</ButtonLink>

## Résilience à l'IA {#ai-resilience}

Les modèles d'IA trouvent désormais des bugs dans les logiciels en production plus rapidement que les humains ne peuvent les examiner, et ils commencent à améliorer des algorithmes vieux de plusieurs décennies. Cela met sous pression à la fois les logiciels d'Ethereum et les mathématiques qui sous-tendent sa cryptographie. Contrairement à une attaque quantique, un meilleur algorithme ne nécessiterait aucun nouveau type de matériel.

**Aucune technique d'IA publiquement connue ne peut briser les signatures d'Ethereum aujourd'hui.** Mais la Fondation Ethereum considère désormais l'IA comme la plus urgente des deux menaces, et en décembre 2026, elle a fait de la sécurité post-quantique et de l'IA la priorité absolue pour l'ensemble de son personnel. La réponse est le renforcement : un passage à une cryptographie conservatrice basée sur les hashs, la vérification formelle des composants de base, et de nombreuses équipes clientes indépendantes, de sorte qu'un bug dans l'une d'elles ne fasse pas tomber le réseau.

<ButtonLink variant="outline" href="/roadmap/security/ai-resilience/">En savoir plus sur la résilience à l'IA</ButtonLink>

## Protocole plus simple et plus efficace {#simpler-and-more-efficient-protocol}

La complexité crée des opportunités pour les bugs et les vulnérabilités. Une partie de la feuille de route se concentre sur **la simplification d'Ethereum et la suppression de la dette technique** afin que le protocole soit plus facile à maintenir, à auditer et à comprendre. Un protocole plus simple offre également aux attaquants une surface d'attaque réduite.

Livré jusqu'à présent :

- **[Pectra (mai 2025)](/roadmap/pectra/)** : A introduit l'EIP-7702, qui permet aux comptes détenus en externe de déléguer au code d'un contrat intelligent, un tremplin vers une abstraction de compte complète.
- **[Fusaka (décembre 2025)](/roadmap/fusaka/)** : A déployé PeerDAS (EIP-7594), qui distribue la charge de travail de disponibilité des données sur le réseau. A également augmenté les paramètres des blobs, augmentant le débit de données pour les rollups.
- **[Dencun (mars 2024)](/roadmap/dencun/)** : A introduit les transactions de blob (EIP-4844) pour des données de rollup moins chères et a restreint `SELFDESTRUCT` (EIP-6780) pour supprimer une source de complexité de longue date.
- **[Shapella (avril 2023)](/staking/withdrawals/)** : A permis aux validateurs de retirer leurs ETH mis en jeu (EIP-4895), supprimant une contrainte initiale du staking en [preuve d'enjeu (PoS)](/glossary/#pos).
- **London (août 2021)** : A remanié la tarification du gaz avec l'EIP-1559, introduisant des frais de base et un mécanisme de burn pour des coûts de transaction plus prévisibles.

En cours :

- **[Glamsterdam](/roadmap/glamsterdam/) (en ligne sur Sepolia et Hoodi)** : La mise à jour inclut l'ePBS (EIP-7732), les listes d'accès au niveau du bloc (EIP-7928) et des modifications de la tarification du gaz. L'activation sur le Réseau principal est prévue pour le 26 janvier 2027.
- **[Heze, Izar et Bogota](/roadmap/hegota/#stages) (en planification)** : Heze et un compagnon de la couche d'exécution apportent l'enregistrement de clés post-quantiques (EIP-8483). Izar fait passer les validateurs aux signatures post-quantiques. Les transactions Frame (EIP-8141) suivent dans Bogota. Ce travail était initialement prévu comme une seule mise à jour appelée Hegotá. FOCIL (EIP-7805) a été refusé pour Hegotá en décembre 2026.
- **En cours** : Les efforts pour simplifier l'[EVM](/developers/docs/evm/), harmoniser les implémentations des clients et supprimer progressivement les fonctionnalités obsolètes se poursuivent au sein des équipes clientes. Les travaux sur l'[absence d'état](/roadmap/statelessness/) (permettant aux participants de vérifier la chaîne sans stocker toutes ses données) sont en cours de refonte autour d'arbres de hash binaires résistants aux ordinateurs quantiques, qui remplaceraient la conception antérieure de l'[arbre de Verkle](/roadmap/verkle-trees/). L'approche finale reste à confirmer.

## Progrès actuels {#current-progress}

En décembre 2026 :

- **Construction de blocs et résistance à la censure** : L'ePBS et les listes d'accès au niveau du bloc sont en ligne sur les réseaux de test Sepolia et Hoodi dans le cadre de Glamsterdam. FOCIL a été refusé pour Hegotá en décembre 2026.
- **Finalité** : Une finalité plus rapide vient désormais après les travaux post-quantiques. Les développeurs principaux ont écarté le consensus découplé à court terme en décembre 2026, et aucune mise à jour pour accélérer la finalité n'a été programmée.
- **Résistance quantique** : Les travaux sur les signatures de validateur et les preuves de consensus post-quantiques se poursuivent. Découvrez [quand les changements post-quantiques sont censés arriver](/roadmap/security/quantum-resistance/#timeline).
- **Simplification** : Pectra et Fusaka ont été déployées ; Glamsterdam et Heze apportent la prochaine série de nettoyages.

Aucune partie de ce travail n'est terminée, et tous les délais sont des estimations qui peuvent évoluer.

## Lectures complémentaires {#further-reading}

- [Comment l'informatique quantique et l'IA pourraient changer la sécurité numérique](/pqai/)
- [Forkcast : Suivi des mises à jour du réseau Ethereum](https://forkcast.org)
- [Strawmap : une ébauche de la feuille de route L1 d'Ethereum](https://strawmap.org) - _EF Architecture_
- [Ethereum post-quantique](https://pq.ethereum.org) - _Fondation Ethereum_
- [Suivi de la feuille de route Lean Ethereum](https://leanroadmap.org) - _ReamLabs_
- [Preuve d'enjeu (PoS) et finalité](/developers/docs/consensus-mechanisms/pos/#finality)
- [L'EVM](/developers/docs/evm/)
