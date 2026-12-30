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
<AlertTitle size="lg">La plupart des détenteurs d'ETH n'ont pas besoin de déplacer leurs ETH aujourd'hui à cause de l'informatique quantique</AlertTitle>
<AlertDescription>

Aucun ordinateur quantique publiquement démontré ne peut casser la cryptographie d'Ethereum. Des machines plus puissantes pourraient un jour en casser une partie, c'est pourquoi Ethereum se prépare bien à l'avance.

Il est prévu que les validateurs fassent la transition en premier, et les comptes pourront s'y inscrire plus tard. [Voir l'ordre et les dates prévus](#timeline). Aucune de ces mises à niveau ne constitue une date limite pour les utilisateurs de portefeuilles.

Cela ne concerne que les ordinateurs quantiques. Les arnaques et les vols de phrases de récupération sont un risque aujourd'hui, alors [continuez à protéger votre portefeuille](/security/ethereum/).

</AlertDescription>
</AlertContent>
</Alert>

## Pourquoi la résistance quantique est-elle importante ? {#why-quantum-resistance-matters}

Ethereum utilise la cryptographie pour prouver qui possède quoi. Lorsque vous envoyez une transaction, votre portefeuille la signe avec une clé secrète. N'importe qui peut vérifier la signature, mais seul le propriétaire de la clé peut la créer. Les [validateurs](/glossary/#validator), les ordinateurs qui sécurisent Ethereum, signent leurs votes sur les nouveaux blocs de la même manière.

Un ordinateur quantique suffisamment puissant pourrait déduire une clé secrète à partir d'informations publiques et falsifier ces signatures. Les ordinateurs quantiques d'aujourd'hui sont beaucoup trop petits et font trop d'erreurs pour y parvenir. Personne ne sait quand une machine capable existera, mais [les estimations de la recherche sur la machine nécessaire pour casser les signatures actuelles](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) ne cessent de diminuer.

Mettre à niveau tôt, c'est comme changer les serrures avant que quelqu'un n'ait une clé qui correspond. Cela donne à Ethereum le temps de concevoir, tester et déployer de nouvelles méthodes de sécurité avec soin, au lieu de précipiter un changement sous la pression.

## Comment Ethereum se prépare-t-il ? {#the-plan}

Ethereum prévoit de remplacer les parties à risque par des méthodes basées sur des fonctions de hash. Il s'agit d'un type de cryptographie qu'Ethereum utilise déjà, et qui devrait rester sécurisé face aux ordinateurs quantiques lorsqu'il est utilisé avec des paramètres suffisamment grands. Le travail couvre trois domaines.

### Protéger les comptes {#protecting-accounts}

Une mise à niveau prévue permettra aux portefeuilles d'ajouter de nouveaux types de signatures, y compris celles résistantes aux ordinateurs quantiques. L'un des objectifs est de permettre aux personnes de conserver un compte existant et de changer la façon dont il est sécurisé, au lieu de déplacer chaque jeton vers une nouvelle adresse. La prise en charge variera selon les portefeuilles et les types de comptes. L'ajout d'un nouveau type de signature ne suffit pas à lui seul : la clé d'origine du compte doit également être retirée afin qu'elle ne puisse pas contourner la nouvelle. Les changements [prévus pour la mise à niveau Bogotá](/roadmap/hegota/#other-scheduled-changes) sont conçus pour rendre cela possible. Certaines applications, telles que les protocoles DeFi et les ponts, pourraient également avoir besoin de leurs propres mises à jour de sécurité.

### Protéger le réseau {#protecting-the-network}

Les validateurs passeront à des signatures résistantes aux ordinateurs quantiques. Celles-ci sont beaucoup plus grandes que celles d'aujourd'hui, et les validateurs signent des votes constamment. Pour que le réseau continue de fonctionner de manière fluide, les chercheurs développent un moyen de combiner de nombreuses signatures en une seule petite preuve que n'importe qui peut vérifier. En attendant que cela soit prêt, il est prévu que [moins de validateurs votent en même temps](#timeline).

### Protéger les réseaux de mise à l'échelle {#protecting-scaling-networks}

Les réseaux de [couche 2](/layer-2/) publient des données sur Ethereum afin que n'importe qui puisse les vérifier. La méthode qu'utilise Ethereum pour vérifier ces données, les [engagements KZG](/roadmap/danksharding/#what-is-kzg), pourrait être cassée par un ordinateur quantique, il est donc prévu de la remplacer. Chaque réseau de couche 2 devra également mettre à niveau ses propres systèmes, tels que les ponts et les clés d'administration.

## Quand les changements auront-ils lieu ? {#timeline}

Les changements arriveront étape par étape, à travers plusieurs mises à niveau du réseau. Les mises à niveau prévues peuvent encore changer avant leur mise en ligne.

Deux dates sont prévues :

- **7 janvier 2027** : Une pause temporaire sur les pénalités (slashings) des attestateurs ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)) prend effet sur le Réseau principal à 06:27:35 UTC. Il s'agit d'une précaution qui empêche l'utilisation de signatures de validateurs falsifiées pour pénaliser de nombreux validateurs en même temps. Les opérateurs de nœuds et les validateurs doivent [mettre à jour leurs clients](/staking/#validator-notice) avant cette date.
- **26 janvier 2027** : La [mise à niveau Glamsterdam](/roadmap/glamsterdam/) est prévue sur le Réseau principal.

Les mises à niveau après Glamsterdam n'ont pas de dates confirmées. Forkcast projette le premier trimestre 2027 pour Heze et Izar, mais il s'agit d'une estimation de travail, pas d'une décision. Lors de l'[appel des développeurs principaux du 29 décembre 2026](https://forkcast.org/calls/acde/252/), l'ordre prévu est le suivant :

- **Heze, avec un compagnon sur la couche d'exécution (date ouverte)** : Les validateurs et les constructeurs de blocs peuvent enregistrer des clés résistantes aux ordinateurs quantiques, connues sous le nom de clés leanXMSS ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)). Cela prépare la transition, mais ne change pas la façon dont quiconque signe. Le fork compagnon n'a pas encore de nom.
- **Izar (date ouverte)** : Les validateurs passent à des signatures résistantes aux ordinateurs quantiques. Les développeurs principaux ont [programmé PQ Orbit pour Izar](https://forkcast.org/calls/acdc/194/) le 22 décembre 2026. PQ Orbit ([EIP-8558](https://eips.ethereum.org/EIPS/eip-8558)) est une conception provisoire, et c'est encore un brouillon. Selon ce brouillon :
  - Les validateurs signent avec des signatures leanXMSS basées sur des hash, qui ne sont pas combinées en une seule preuve. Pour que les blocs restent gérables, seuls les plus grands validateurs et un échantillon rotatif des autres votent à chaque [époque](/glossary/#epoch).
  - Les clés de validateurs actuelles (BLS) sont désactivées. Pour rester actif, un validateur a besoin d'un enregistrement de clé finalisé ou d'une consolidation valide vers un autre validateur. Les autres sont retirés. La date limite d'enregistrement et les règles pour les enregistrements tardifs sont encore ouvertes.
  - Le comité de synchronisation, sur lequel s'appuient les clients légers aujourd'hui, est supprimé. Son remplacement n'a pas été décidé.
- **Bogotá (objectif de travail : fin du premier trimestre ou début du deuxième trimestre 2027)** : Les transactions de trame ([EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)) permettent aux comptes d'opter pour des signatures résistantes aux ordinateurs quantiques. Les comptes ne sont pas déplacés automatiquement, et les portefeuilles doivent d'abord ajouter la prise en charge. Les développeurs principaux ont maintenu cet objectif lors de l'appel du 29 décembre, mais ce n'est pas une date confirmée.

Certains travaux ne sont pas encore assignés à une mise à niveau :

- **Combinaison des signatures** : Une fois que leanVM, le logiciel qui combine de nombreuses signatures en une seule preuve, sera prêt, l'objectif est que tous les validateurs votent à nouveau à chaque époque. L'équipe qui le développe estime que leanVM sera prêt d'ici la fin juillet 2027, après la vérification formelle et les audits. Ce n'est pas une date de mise à niveau.
- **Données et signatures des utilisateurs** : Les chercheurs prévoient également de remplacer les engagements KZG par des engagements de données basés sur des hash, et de combiner les signatures des utilisateurs. Ceux-ci pourraient arriver dans différentes mises à niveau.

**Que signifie « premier semestre 2027 » ?** C'est l'[objectif qu'Ethlabs a fixé](https://pq.ethereum.org/plan/) pour la transition post-quantique d'Ethereum. Ce n'est pas une garantie que chaque partie du réseau sera résistante aux ordinateurs quantiques d'ici là, et ce n'est pas une date limite pour les utilisateurs de portefeuilles. Les portefeuilles et les applications adopteront les nouvelles méthodes progressivement, selon le moment où chacun ajoutera la prise en charge.

## Que doivent faire les utilisateurs ? {#what-users-need-to-do}

**La plupart des détenteurs n'ont rien à faire aujourd'hui.** Continuez à utiliser votre portefeuille comme d'habitude. De nouvelles façons de sécuriser un compte sont prévues, mais la prise en charge variera selon les portefeuilles. Suivez les annonces officielles de votre portefeuille pour savoir ce qu'il prendra en charge et quand.

Si vous détenez une quantité importante d'ETH, ou si vous détenez des clés pour d'autres personnes, consultez les dernières directives ci-dessous avant de modifier votre configuration. Soyez prudent avec tout ce qui est vendu comme rendant votre compte résistant aux ordinateurs quantiques dès maintenant.

**Ne partagez jamais votre phrase de récupération** avec quiconque prétend pouvoir rendre votre portefeuille résistant aux ordinateurs quantiques. C'est une arnaque. Ignorez quiconque vous demande de « migrer » ou d'« enregistrer » les clés de votre portefeuille, ou d'envoyer vos ETH quelque part pour les mettre à niveau.

<Card size="lg" title="Suivre les travaux post-quantiques d'Ethereum" description="pq.ethereum.org suit le plan, les progrès et la recherche, avec des guides pour les détenteurs, les développeurs, les stakers et les équipes d'infrastructure." ctaLabel="Découvrez ce que cela signifie pour vous" href="https://pq.ethereum.org/for-you/" />

### Si vous gérez un validateur {#validators}

Il y a des mises à jour de clients à installer avant le 7 janvier et le 26 janvier 2027 : [consultez l'avis aux validateurs](/staking/#validator-notice).

L'enregistrement des clés post-quantiques n'est pas encore en ligne, il n'y a donc rien à enregistrer aujourd'hui. Selon le brouillon actuel d'Izar, un validateur aurait besoin d'une clé enregistrée ou d'une consolidation valide pour rester actif. [Découvrez qui enregistre une clé et ce qui est encore ouvert](/roadmap/hegota/#registration).

### Si vous développez sur Ethereum {#developers}

- **Auditez chaque endroit où vos contrats vérifient des signatures**, y compris `ecrecover`, les autorisations (permits) et les vérificateurs personnalisés. L'[EIP-8151](https://eips.ethereum.org/EIPS/eip-8151), prévu pour Bogotá, modifie la façon dont `ecrecover` traite les comptes migrés et ce que cela coûte, alors ne transférez pas un montant fixe de 3 000 gaz. Il ne couvre pas les vérificateurs de signatures personnalisés, que vous devez examiner séparément.
- **Testez les autorisations de jetons (EIP-2612) et les autorisations de transfert (EIP-3009)** par rapport aux comptes migrés.
- **Si vos contrats utilisent `SELFDESTRUCT`**, vérifiez la [règle prévue pour Bogotá](/roadmap/hegota/#selfdestruct). Selon le brouillon de l'EIP-8141, un compte qui envoie une transaction de trame et se détruit conserverait son nonce, son code et son stockage, tandis que son solde est toujours transféré. Les autres utilisations continueraient de fonctionner comme elles le font aujourd'hui.

[Guide complet pour les développeurs et les équipes d'infrastructure](https://pq.ethereum.org/for-you/)

## Idées reçues courantes {#misconceptions}

- **« Les ordinateurs quantiques peuvent déjà voler des cryptos. »** Aucun ordinateur quantique publiquement démontré ne peut casser les signatures qui protègent les comptes Ethereum.
- **« Les ordinateurs quantiques vont casser tout Ethereum. »** Seule une partie de sa cryptographie est à risque. Les fonctions de hash que les nouvelles méthodes d'Ethereum utilisent ne sont pas connues pour être cassables par des ordinateurs quantiques.
- **« Tout le monde doit changer de portefeuille d'ici le premier semestre 2027. »** Non. C'est l'[objectif d'Ethlabs pour la transition du réseau](https://pq.ethereum.org/plan/), et non une date limite pour que les portefeuilles, les applications ou les utilisateurs fassent la transition. [La plupart des détenteurs n'ont pas besoin d'agir aujourd'hui](https://pq.ethereum.org/for-you/).
- **« Je dois acheter un portefeuille ou un jeton résistant aux ordinateurs quantiques. »** Il n'y a rien que vous deviez acheter. Méfiez-vous de quiconque en vend un.
- **« Je devrai déplacer tous mes jetons vers une nouvelle adresse. »** Pas nécessairement. Les transactions de trame visent à permettre aux comptes existants de changer la façon dont ils sont sécurisés. Certaines options, comme certains comptes intelligents, utilisent une nouvelle adresse, alors vérifiez ce que votre portefeuille prend en charge.

## Foire aux questions {#faq}

<ExpandableCard title="Que se passe-t-il pour les portefeuilles inactifs ?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

C'est encore une question ouverte. Certains comptes n'ont pas été utilisés depuis des années. Leurs propriétaires peuvent ne pas savoir qu'ils doivent faire la transition, ou peuvent avoir perdu l'accès. La communauté Ethereum n'a pas encore convenu de la manière de les gérer. Si vous contrôlez toujours un compte inactif, vous pourrez peut-être le faire passer aux nouvelles méthodes une fois qu'elles seront disponibles et que votre portefeuille les prendra en charge.

</ExpandableCard>

<ExpandableCard title="Certains comptes sont-ils plus exposés que d'autres ?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

Oui. Un futur ordinateur quantique aurait besoin de la clé publique d'un compte pour l'attaquer, et tous les comptes n'en ont pas révélé une.

Recevoir des ETH ne révèle pas la clé publique d'un compte Ethereum ordinaire. Seule son adresse est visible. L'envoi d'une transaction révèle la clé publique onchain. Certaines signatures hors chaîne, comme la connexion à une application ou l'approbation d'une autorisation de jeton, peuvent également la révéler à quiconque voit la signature, même si le compte n'a jamais envoyé de transaction.

Seuls les comptes dont les clés publiques n'ont jamais été révélées bénéficient de cette protection supplémentaire. Ce n'est pas une solution permanente, car l'utilisation du compte révèle la clé.

</ExpandableCard>

<ExpandableCard title="Comment saurai-je quand faire la transition ?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

Suivez les annonces officielles de votre portefeuille. La prise en charge variera, et tous les portefeuilles ne l'ajouteront pas en même temps. Vous pouvez également [suivre les progrès et les dernières directives sur pq.ethereum.org](https://pq.ethereum.org/for-you/). Méfiez-vous des messages inattendus qui vous incitent à agir rapidement.

</ExpandableCard>

<ExpandableCard title="L'EIP-7702 rend-il mon compte résistant aux ordinateurs quantiques ?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

Pas à lui seul. Une délégation EIP-7702 ajoute le code d'un contrat intelligent à votre compte, mais votre clé d'origine le contrôle toujours. Un compte résistant aux ordinateurs quantiques nécessite un nouveau type de signature et un moyen de retirer l'ancienne clé.

</ExpandableCard>

<ExpandableCard title="Qu'en est-il des fonds dans les applications DeFi, les ponts ou les réseaux de couche 2 ?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

Faire la transition de votre compte protège ce que ce compte contrôle. Les applications, les ponts et les réseaux de couche 2 ont leur propre sécurité et la mettront à jour séparément. Suivez les annonces de chaque projet pour connaître ses plans.

</ExpandableCard>

## Lectures complémentaires {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_ : plans, progrès et recherche sur les travaux post-quantiques d'Ethereum
- [Suivi de transition PQAI](https://forkcast.org/pqai/) - _Forkcast_ : statut des mises à niveau et des propositions
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_ : pourquoi ce travail a lieu maintenant
- [Préparer Ethereum à l'IA avancée](/roadmap/security/ai-resilience/) : comment Ethereum renforce ses logiciels et sa cryptographie face aux avancées de l'IA
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_ : estimations de l'ordinateur quantique nécessaire pour casser les signatures actuelles
