---
title: "Préparer Ethereum aux ordinateurs quantiques"
description: "Ce que les ordinateurs quantiques pourraient signifier pour Ethereum, comment Ethereum se prépare avec la sécurité post-quantique, quand les changements auront lieu, et si vous devez faire quelque chose."
lang: fr
image: /images/roadmap/roadmap-future.png
alt: "Ethereum roadmap"
template: roadmap
---

<Alert variant="update">
<AlertContent>
<AlertTitle size="lg">Vos ETH sont en sécurité aujourd'hui. La plupart des détenteurs n'ont encore rien à faire.</AlertTitle>
<AlertDescription>

Aucun ordinateur quantique publiquement démontré ne peut casser la cryptographie d'Ethereum. Des machines plus puissantes pourraient un jour en casser une partie, c'est pourquoi Ethereum se prépare bien à l'avance.

En décembre 2026, l'[objectif du plan post-quantique d'Ethereum](https://pq.ethereum.org/plan/) est fixé au premier semestre 2027 pour une couche de base Ethereum post-quantique. Il s'agit d'un objectif pour le réseau, et non d'une date limite pour les utilisateurs de portefeuilles. Les portefeuilles, les applications et les utilisateurs feront la transition au fil du temps.

</AlertDescription>
</AlertContent>
</Alert>

## Pourquoi la résistance quantique est-elle importante ? {#why-quantum-resistance-matters}

Ethereum utilise la cryptographie pour prouver qui possède quoi. Lorsque vous envoyez une transaction, votre portefeuille la signe avec une clé secrète. N'importe qui peut vérifier la signature, mais seul le propriétaire de la clé peut la créer. Les [validateurs](/glossary/#validator), les ordinateurs qui sécurisent Ethereum, signent leurs votes sur les nouveaux blocs de la même manière.

Un ordinateur quantique suffisamment puissant pourrait déduire une clé secrète à partir d'informations publiques et falsifier ces signatures. Les ordinateurs quantiques d'aujourd'hui sont beaucoup trop petits et font trop d'erreurs pour y parvenir. Personne ne sait quand une machine capable existera, mais [les estimations de la recherche sur la machine nécessaire pour casser les signatures actuelles](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) ne cessent de diminuer.

Mettre à niveau tôt, c'est comme changer les serrures avant que quelqu'un n'ait une clé qui correspond. Cela donne à Ethereum le temps de concevoir, tester et déployer de nouvelles méthodes de sécurité avec soin, au lieu de précipiter un changement sous la pression.

## Comment Ethereum se prépare-t-il ? {#the-plan}

Ethereum prévoit de remplacer les parties à risque par des méthodes basées sur des fonctions de hachage. Il s'agit d'un type de cryptographie qu'Ethereum utilise déjà, et qui devrait rester sécurisé face aux ordinateurs quantiques lorsqu'il est utilisé avec des paramètres suffisamment grands. Les travaux couvrent trois domaines.

### Protéger les comptes {#protecting-accounts}

Une mise à niveau prévue permettra aux portefeuilles d'ajouter de nouveaux types de signatures, y compris celles résistantes aux ordinateurs quantiques. L'objectif est que vous conserviez votre compte existant et que vous changiez la façon dont il est sécurisé, au lieu de déplacer chaque jeton vers une nouvelle adresse. L'ajout d'un nouveau type de signature ne suffit pas à lui seul : la clé d'origine du compte doit également être retirée afin qu'elle ne puisse pas contourner la nouvelle. Les changements [prévus pour la mise à niveau Hegotá](/roadmap/hegota/#other-scheduled-changes) sont conçus pour rendre cela possible. Certaines applications, telles que les protocoles DeFi et les ponts, pourraient également avoir besoin de leurs propres mises à jour de sécurité.

### Protéger le réseau {#protecting-the-network}

Les validateurs passeront à des signatures résistantes aux ordinateurs quantiques. Celles-ci sont beaucoup plus grandes que celles d'aujourd'hui, et les validateurs signent des votes constamment. Pour que le réseau continue de fonctionner de manière fluide, les chercheurs développent un moyen de combiner de nombreuses signatures en une seule petite preuve que n'importe qui peut vérifier.

### Protéger les réseaux de mise à l'échelle {#protecting-scaling-networks}

Les réseaux de [couche 2](/layer-2/) publient des données sur Ethereum afin que n'importe qui puisse les vérifier. La méthode qu'utilise Ethereum pour vérifier ces données, les [engagements KZG](/roadmap/danksharding/#what-is-kzg), pourrait être cassée par un ordinateur quantique, elle sera donc remplacée. Chaque réseau de couche 2 devra également mettre à niveau ses propres systèmes, tels que les ponts et les clés d'administration.

## Quand les changements auront-ils lieu ? {#timeline}

Les changements arriveront étape par étape, à travers plusieurs mises à niveau du réseau. Les mises à niveau prévues peuvent encore changer avant leur mise en ligne.

En décembre 2026, le [plan post-quantique d'Ethereum](https://pq.ethereum.org/plan/) définit les étapes suivantes :

- **Maintenant** : Les équipes de recherche et de clients testent les nouvelles méthodes sur des réseaux de test.
- **Premier trimestre 2027 (privilégié)** : La [mise à niveau du réseau Hegotá](/roadmap/hegota/) devrait permettre aux comptes d'opter pour des signatures résistantes aux ordinateurs quantiques. La Fondation Ethereum privilégie un déploiement au cours de ce trimestre, mais les développeurs principaux n'ont pas fixé de date. Les portefeuilles devront prendre en charge les nouvelles méthodes avant que les utilisateurs ne puissent s'en servir.
- **Signatures des validateurs (non encore choisi)** : Hegotá devrait permettre aux validateurs d'enregistrer des clés résistantes aux ordinateurs quantiques en plus de leurs clés actuelles ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)). L'enregistrement d'une clé ne change rien en soi, mais chaque validateur devra en enregistrer une avant la transition. La manière dont les validateurs effectueront ensuite la transition, et si cela se produira dans Izar ou lors d'une mise à niveau ultérieure, est toujours en cours de décision.
- **Premier semestre 2027 (objectif)** : Une couche de base Ethereum post-quantique, l'objectif fixé par Ethlabs le 8 décembre 2026.
- **Après cela** : Les portefeuilles, les applications et les utilisateurs passent aux nouvelles méthodes. Cela prendra du temps, et il n'y a pas de date fixe.

Aucune de ces mises à niveau n'a encore de date confirmée, et aucune ne constitue une date limite pour les utilisateurs de portefeuilles.

## Que doivent faire les utilisateurs ? {#what-users-need-to-do}

**La plupart des détenteurs n'ont rien à faire aujourd'hui.** Continuez à utiliser votre portefeuille comme d'habitude. Lorsque les nouvelles méthodes seront prêtes, les fournisseurs de portefeuilles devraient expliquer comment effectuer la transition.

Si vous détenez une quantité importante d'ETH, ou si vous détenez des clés pour d'autres personnes, consultez les dernières directives ci-dessous avant de modifier votre configuration. Soyez prudent avec tout ce qui est vendu comme rendant votre compte résistant aux ordinateurs quantiques dès maintenant.

**Ne partagez jamais votre phrase de récupération** avec quiconque prétend pouvoir rendre votre portefeuille résistant aux ordinateurs quantiques. C'est une arnaque. Ignorez quiconque vous demande de « migrer » ou d'« enregistrer » les clés de votre portefeuille, ou d'envoyer vos ETH quelque part pour les mettre à niveau.

<Card size="lg" title="Suivre les travaux post-quantiques d'Ethereum" description="pq.ethereum.org suit le plan, les progrès et la recherche, avec des guides pour les détenteurs, les développeurs, les stakers et les équipes d'infrastructure." ctaLabel="Découvrez ce que cela signifie pour vous" href="https://pq.ethereum.org/for-you/" />

## Idées reçues courantes {#misconceptions}

- **« Les ordinateurs quantiques peuvent déjà voler des cryptos. »** Aucun ordinateur quantique publiquement démontré ne peut casser les signatures qui protègent les comptes Ethereum.
- **« Les ordinateurs quantiques vont casser tout Ethereum. »** Seule une partie de sa cryptographie est à risque. Les fonctions de hash que les nouvelles méthodes d'Ethereum utilisent ne sont pas connues pour être cassables par des ordinateurs quantiques.
- **« Tout le monde doit changer de portefeuille d'ici le premier semestre 2027. »** Non. Le [plan post-quantique d'Ethereum](https://pq.ethereum.org/plan/) fixe un objectif pour la couche de base d'Ethereum, et non une date limite pour que tous les portefeuilles, applications ou utilisateurs fassent la transition. [La plupart des détenteurs n'ont pas besoin d'agir aujourd'hui](https://pq.ethereum.org/for-you/).
- **« Je dois acheter un portefeuille ou un jeton résistant aux ordinateurs quantiques. »** Il n'y a rien que vous deviez acheter. Méfiez-vous de quiconque en vend un.
- **« Je devrai déplacer tous mes jetons vers une nouvelle adresse. »** Le plan est de vous laisser conserver votre compte et de changer la façon dont il est sécurisé.

## Foire aux questions {#faq}

<ExpandableCard title="Que se passe-t-il pour les portefeuilles inactifs ?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

C'est encore une question ouverte. Certains comptes n'ont pas été utilisés depuis des années. Leurs propriétaires peuvent ne pas savoir qu'ils doivent faire la transition, ou peuvent avoir perdu l'accès. La communauté Ethereum n'a pas encore convenu de la manière de les gérer. Si vous avez un compte inactif que vous contrôlez toujours, vous pourrez le faire passer aux nouvelles méthodes une fois qu'elles seront disponibles.

</ExpandableCard>

<ExpandableCard title="Certains comptes sont-ils plus exposés que d'autres ?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

Oui, légèrement. Lorsqu'un compte envoie sa première transaction, sa clé publique devient visible onchain. Un futur ordinateur quantique aurait besoin de cette clé publique pour attaquer le compte. Les comptes qui n'ont fait que recevoir des fonds, et qui n'ont jamais eu de signature publiée onchain (comme une autorisation de jeton), ne montrent que leur adresse, ce qui offre une protection supplémentaire. Cette protection prend fin la première fois que le compte envoie une transaction. Tous les comptes devront tout de même passer aux nouvelles méthodes une fois qu'elles seront disponibles.

</ExpandableCard>

<ExpandableCard title="Comment saurai-je quand faire la transition ?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

Votre fournisseur de portefeuille devrait vous informer une fois que les nouvelles méthodes seront disponibles. Vous pouvez également [suivre les progrès et les dernières directives sur pq.ethereum.org](https://pq.ethereum.org/for-you/). Méfiez-vous des messages inattendus qui vous incitent à agir rapidement.

</ExpandableCard>

<ExpandableCard title="L'EIP-7702 rend-il mon compte résistant aux ordinateurs quantiques ?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

Pas à lui seul. Une délégation EIP-7702 ajoute le code d'un contrat intelligent à votre compte, mais votre clé d'origine le contrôle toujours. Un compte résistant aux ordinateurs quantiques nécessite un nouveau type de signature et un moyen de retirer l'ancienne clé.

</ExpandableCard>

<ExpandableCard title="Qu'en est-il des fonds dans les applications DeFi, les ponts ou les réseaux de couche 2 ?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

Faire la transition de votre compte protège ce que ce compte contrôle. Les applications, les ponts et les réseaux de couche 2 ont leur propre sécurité et la mettront à jour séparément. Suivez les annonces de chaque projet pour connaître ses plans.

</ExpandableCard>

## Lectures complémentaires {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_ : plans, progrès et recherche sur les travaux post-quantiques d'Ethereum
- [Suivi de transition PQAI](https://forkcast.org/pqai/) - _Forkcast_ : statut en direct de chaque mise à niveau et proposition prévues
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_ : pourquoi ce travail a lieu maintenant
- [Préparer Ethereum à l'IA avancée](/roadmap/security/ai-resilience/) : comment Ethereum renforce ses logiciels et sa cryptographie face aux avancées de l'IA
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_ : estimations de l'ordinateur quantique nécessaire pour casser les signatures actuelles
