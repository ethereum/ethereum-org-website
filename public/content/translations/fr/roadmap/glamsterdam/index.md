---
title: Glamsterdam
description: "Glamsterdam est la prochaine mise à jour d'Ethereum après Fusaka. Découvrez comment elle prévoit de mettre à l'échelle la couche 1 avec le traitement parallèle, l'ePBS et une tarification de l'état plus équitable."
lang: fr
template: upgrade
---

<Alert variant="update">
<AlertContent>
<AlertDescription>
La mise à jour Glamsterdam n'est qu'une étape dans les objectifs de développement à long terme d'Ethereum. Apprenez-en plus sur [la feuille de route du protocole](/roadmap/) et [les mises à jour précédentes](/ethereum-forks/).
</AlertDescription>
</AlertContent>
</Alert>

La prochaine mise à jour Glamsterdam [d'Ethereum](/) est conçue pour ouvrir la voie à la prochaine génération de mise à l'échelle. Glamsterdam tire son nom de la combinaison de « Amsterdam » (mise à jour de la couche d'exécution, nommée d'après un précédent lieu de Devconnect) et de « Gloas » (mise à jour de la couche de consensus, nommée d'après une étoile).

Glamsterdam est en ligne sur le réseau de test Sepolia depuis le 6 octobre 2026. L'[annonce de la Fondation Ethereum](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule#glamsterdam-activation) confirme l'activation de Hoodi pour le **15 décembre 2026 à 19:12:24 UTC** (époque 143 616). La limite de gaz des blocs de Hoodi devrait passer à 200 millions à la même époque, s'alignant ainsi sur Sepolia. Les développeurs principaux ont **provisoirement fixé l'activation sur le Réseau principal au 26 janvier 2027**, si la mise à jour Hoodi se déroule sans problème. Suivez le [calendrier de Glamsterdam sur Forkcast](https://forkcast.org/upgrade/glamsterdam) pour suivre l'avancement.

Suite aux progrès réalisés lors de la mise à jour [Fusaka](/roadmap/fusaka/), Glamsterdam se concentre sur la mise à l'échelle de la couche 1 (L1) en réorganisant la façon dont le réseau traite les transactions et gère sa base de données croissante, mettant fondamentalement à jour la façon dont Ethereum crée et vérifie les blocs.

Alors que Fusaka se concentrait sur des améliorations fondamentales, Glamsterdam fait avancer les objectifs « Mettre à l'échelle la L1 » et « Mettre à l'échelle les blobs » en inscrivant la séparation des tâches entre les différents participants du réseau, et en introduisant des moyens plus efficaces de gérer les données pour préparer [l'état](/glossary/#state) à une parallélisation à haut débit.

Ces améliorations garantissent qu'Ethereum reste rapide, abordable et décentralisé à mesure qu'il gère plus d'activité, tout en maintenant des exigences matérielles gérables pour les personnes exécutant des [nœuds](/glossary/#node) à domicile.

<VideoWatch slug="ethereum-evolution-glamsterdam" />

## Améliorations dans Glamsterdam {#improvements-in-glamsterdam}

<Alert variant="info">
<AlertContent>
<AlertDescription>
Cette page couvre une sélection de changements de Glamsterdam, y compris l'[augmentation prévue de la taille maximale des contrats (EIP-7954)](https://eips.ethereum.org/EIPS/eip-7954). Pour l'ensemble complet des changements prévus et des propositions de soutien, consultez la [méta EIP de Glamsterdam](https://eips.ethereum.org/EIPS/eip-7773) et le [suivi des EIP de Forkcast](https://forkcast.org/upgrade/glamsterdam).
</AlertDescription>
</AlertContent>
</Alert>

La mise à jour Glamsterdam se concentre sur trois objectifs principaux :

- Accélérer le traitement (parallélisation) : Réorganiser la façon dont le réseau enregistre les dépendances de données, afin qu'il puisse traiter en toute sécurité de nombreuses transactions en même temps au lieu d'une séquence lente, une par une.
- Augmenter la capacité : Répartir le gros du travail de création et de vérification des blocs, donnant au réseau plus de temps pour propager de plus grandes quantités de données sans ralentir.
- Prévenir l'engorgement de la base de données (durabilité) : Ajuster les frais du réseau pour refléter avec précision le coût matériel à long terme du stockage de nouvelles données, débloquant les futures augmentations de la limite de gaz tout en empêchant la dégradation des performances matérielles.

En bref, Glamsterdam introduira des changements structurels pour garantir qu'à mesure que le réseau augmente sa capacité, il reste durable et que les performances restent élevées.

## Mettre à l'échelle la L1 et traitement parallèle {#scale-l1}

Une mise à l'échelle significative de la couche 1 (L1) nécessite de s'éloigner des hypothèses de confiance hors protocole et des contraintes d'exécution en série. Glamsterdam résout ce problème en inscrivant la séparation de certaines tâches de construction de blocs et en introduisant de nouvelles structures de données qui permettent au réseau de se préparer au traitement parallèle.

### Tête d'affiche : Séparation proposant-constructeur inscrite (ePBS) {#epbs}

<EipTag upgrade="glamsterdam" id={7732} />

- Supprime les hypothèses de confiance hors protocole et la dépendance aux relais tiers
- Prend en charge la mise à l'échelle de la L1 en autorisant des charges utiles beaucoup plus importantes grâce à des fenêtres de propagation étendues
- Introduit des paiements de constructeur sans tiers de confiance directement dans le protocole 
- Nécessite des mises à jour architecturales pour les pools de staking afin de permettre une surveillance sans tiers de confiance, bien que l'expérience utilisateur globale du staking soit améliorée par un processus de sélection de constructeur affiné

Actuellement, le processus de proposition et de construction de blocs comprend un transfert entre les proposants de blocs et les constructeurs de blocs. La relation entre les proposants et les constructeurs ne fait pas partie du protocole Ethereum de base, elle repose donc sur des intergiciels tiers de confiance, des logiciels (relais) et une confiance hors protocole entre les entités.

La relation hors protocole entre les proposants et les constructeurs crée également un « chemin critique » (hot path) lors de la validation de bloc qui force les [validateurs](/glossary/#validator) à se précipiter dans la diffusion et l'exécution des transactions dans une fenêtre étroite de 2 secondes, limitant la quantité de données que le réseau peut gérer.

**La séparation proposant-constructeur inscrite (ePBS, ou EIP-7732)** sépare formellement le travail du proposant (qui sélectionne le bloc de consensus) de celui du constructeur (qui assemble la charge utile d'exécution), inscrivant ce transfert directement dans le protocole. 

L'intégration de l'échange sans tiers de confiance d'une charge utile de bloc contre un paiement directement dans le protocole supprime le besoin d'intergiciels tiers (comme MEV-Boost). Cependant, les constructeurs et les proposants pourraient toujours choisir d'utiliser des relais ou des intergiciels hors protocole pour des fonctionnalités complexes qui ne font pas encore partie du protocole de base. 

Pour résoudre le goulot d'étranglement du « chemin critique », l'ePBS introduit également le comité de ponctualité de la charge utile (PTC) et une logique à double échéance, permettant aux validateurs d'attester séparément du bloc de consensus et de la ponctualité de la charge utile d'exécution afin de maximiser le débit.

<VideoWatch slug="proposer-builder-separation" />

La séparation des rôles de proposant et de constructeur au niveau du protocole étend la fenêtre de propagation (ou le temps disponible pour diffuser les données sur le réseau) de 2 secondes à environ 9 secondes.

En remplaçant les intergiciels et les relais hors protocole par des mécanismes intégrés au protocole, l'ePBS réduit les dépendances de confiance et permet à Ethereum de traiter en toute sécurité des quantités de données beaucoup plus importantes (comme plus de blobs pour les [couches 2 (L2)](/glossary/#layer-2)) sans surcharger le réseau.

**Ressources** : [Spécification technique de l'EIP-7732](https://eips.ethereum.org/EIPS/eip-7732)

### Tête d'affiche : Listes d'accès au niveau du bloc (BAL) {#bals}

<EipTag upgrade="glamsterdam" id={7928} />

- Élimine les goulots d'étranglement du traitement séquentiel en fournissant une carte préalable de toutes les dépendances de transaction, préparant le terrain pour que les validateurs traitent de nombreuses transactions en parallèle au lieu d'une par une
- Permet aux nœuds de mettre à jour leurs enregistrements en lisant les résultats finaux sans avoir besoin de rejouer chaque transaction (synchronisation sans exécution), ce qui rend la synchronisation d'un nœud au réseau beaucoup plus rapide
- Élimine les conjectures, permettant aux validateurs de précharger toutes les données nécessaires en une seule fois au lieu de les découvrir étape par étape, ce qui rend la validation beaucoup plus rapide

L'Ethereum d'aujourd'hui est comme une route à voie unique ; parce que le réseau ne sait pas de quelles données une transaction aura besoin ou ce qu'elle modifiera (comme les comptes qu'une transaction touchera) jusqu'à ce qu'une transaction ait été exécutée, les validateurs doivent traiter les transactions une par une dans une ligne stricte et séquentielle. S'ils essayaient de traiter les transactions toutes en même temps, sans connaître ces dépendances, deux transactions pourraient accidentellement essayer de modifier exactement les mêmes données en même temps, provoquant des erreurs.

**Les listes d'accès au niveau du bloc (BAL, ou EIP-7928)** fonctionnent comme une carte pour le réseau, détaillant quelles parties de la base de données seront consultées avant le début du travail. La couche d'exécution stocke la liste complète d'accès au bloc, y compris chaque modification de compte que les transactions toucheront, ainsi que les résultats finaux de ces modifications (tous les accès à l'état et les valeurs post-exécution). Pour garder les blocs légers, l'en-tête de bloc contient un nouveau champ avec une empreinte numérique unique (l'enregistrement de hash) de cette liste.

Parce qu'elles donnent une visibilité instantanée sur les transactions qui ne se chevauchent pas, les BAL permettent aux nœuds d'effectuer des lectures de disque parallèles, récupérant des informations pour de nombreuses transactions simultanément. Le réseau peut regrouper en toute sécurité des transactions non liées et les traiter en parallèle.

Comme la BAL inclut les résultats finaux des transactions (les valeurs post-exécution), lorsque les nœuds du réseau ont besoin de se synchroniser avec l'état actuel du réseau, ils peuvent copier ces résultats finaux pour mettre à jour leurs enregistrements. Les validateurs n'ont plus à rejouer toutes les transactions compliquées depuis le début pour savoir ce qui s'est passé, ce qui rend l'intégration de nouveaux nœuds au réseau plus rapide et plus facile.

Les lectures de disque parallèles permises par les BAL constitueront une étape importante vers un avenir où Ethereum pourra traiter de nombreuses transactions à la fois, augmentant considérablement la vitesse du réseau.

#### Échange de liste d'accès au bloc eth/71 {#bale}

<EipTag upgrade="glamsterdam" id={8159} />

L'échange de liste d'accès au bloc (eth/71 ou EIP-8159) est le compagnon réseau direct des listes d'accès au niveau du bloc. Alors que les BAL débloquent l'exécution parallèle, eth/71 met à niveau le protocole pair à pair pour permettre aux nœuds de partager réellement ces listes sur le réseau. Désormais requis pour tous les clients de la couche d'exécution, l'échange de liste d'accès au bloc permettra une synchronisation plus rapide et permettra aux nœuds d'effectuer des mises à jour d'état sans exécution.

**Ressources** :

- [Spécification technique de l'EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)
- [Spécification technique de l'EIP-8159](https://eips.ethereum.org/EIPS/eip-8159)

## Durabilité du réseau {#network-sustainability}

À mesure que le réseau Ethereum se développe plus rapidement, il est important de s'assurer que le coût de son utilisation correspond à l'usure du matériel qui exécute Ethereum. Le réseau doit augmenter ses limites de capacité globales afin de se mettre à l'échelle en toute sécurité et de traiter plus de transactions.

### Augmentation du coût en gaz de la création d'état {#state-creation-gas-cost-increase}

<EipTag upgrade="glamsterdam" id={8037} />

- Garantit que les frais de création de nouveaux comptes ou de contrats intelligents reflètent avec précision la charge à long terme qu'ils imposent à la base de données d'Ethereum
- Établit un **coût par octet d'état (CPSB)** fixe à l'aide d'un modèle qui cible 120 Gio de croissance d'état par an à une limite de gaz de bloc de 150 millions et une utilisation attendue
- Mesure la création d'état séparément de l'exécution dans une seule limite de gaz de transaction

L'ajout de nouveaux comptes, jetons et [contrats intelligents](/glossary/#smart-contract) crée des données permanentes (connues sous le nom d'« état ») que chaque ordinateur exécutant le réseau doit stocker indéfiniment. Les frais actuels pour ajouter ou lire ces données sont incohérents et ne reflètent pas nécessairement la charge de stockage réelle à long terme qu'ils imposent au matériel du réseau.

Certaines actions qui créent un état sur Ethereum, comme la création de nouveaux comptes ou le déploiement de grands contrats intelligents, ont été relativement peu coûteuses par rapport à l'espace de stockage permanent qu'elles occupent sur les nœuds du réseau, par exemple, le déploiement de contrat est nettement moins cher par octet que la création d'emplacements de stockage.

À mesure qu'Ethereum augmente la limite de gaz de bloc, une création d'état sous-évaluée pourrait faire croître la base de données plus rapidement que les opérateurs de nœuds ne peuvent suivre.

**L'augmentation du coût en gaz de la création d'état (EIP-8037)** fait en sorte que le coût de création de données permanentes reflète plus fidèlement la quantité de données ajoutée par une opération. L'objectif de croissance modélisé n'est pas un plafond de stockage ou une prédiction pour chaque limite de gaz. La limite de 200 millions annoncée pour Hoodi est un paramètre de réseau de test, pas un minimum du Réseau principal. Après avoir examiné comment la réévaluation affecte les contrats existants, les développeurs principaux ont décidé de procéder sans modifier les règles du protocole.

Une transaction a toujours une seule limite de gaz. L'EIP-8037 comptabilise l'exécution et le nouvel état séparément : la création d'état puise d'abord dans une partie réservée du gaz de la transaction, tandis que l'exécution a son propre plafond. L'augmentation de la taille maximale des contrats provient de l'[EIP-7954](https://eips.ethereum.org/EIPS/eip-7954), et non de la réserve de gaz.

Tarifer le stockage de données de manière plus précise et prévisible aidera Ethereum à augmenter en toute sécurité sa vitesse et sa capacité sans engorger la base de données. Cette durabilité permettra aux opérateurs de nœuds de continuer à utiliser du matériel (relativement) abordable pour les années à venir, gardant le staking à domicile accessible pour maintenir la décentralisation du réseau.

**Ressources** : [Spécification technique de l'EIP-8037](https://eips.ethereum.org/EIPS/eip-8037)

### Mise à jour du coût en gaz de l'accès à l'état {#state-access-gas-cost-update}

<EipTag upgrade="glamsterdam" id={8038} />

- Augmente les coûts en gaz lorsque les applications lisent ou mettent à jour des informations stockées de manière permanente sur Ethereum (codes d'opération d'accès à l'état) pour correspondre avec précision au travail de calcul que ces commandes nécessitent
- Renforce la résilience du réseau en empêchant les attaques par déni de service qui exploitent des opérations de lecture de données artificiellement bon marché

À mesure que l'état d'Ethereum s'est développé, l'acte de rechercher et de lire d'anciennes données (« accès à l'état ») est devenu plus lourd et plus lent à traiter pour les nœuds. Les frais pour ces actions sont restés les mêmes même s'il est désormais légèrement plus coûteux de rechercher des informations (en termes de puissance de calcul).

En conséquence, certaines commandes spécifiques sont actuellement sous-évaluées par rapport au travail qu'elles forcent un nœud à effectuer. `EXTCODESIZE` et `EXTCODECOPY` sont sous-évalués, par exemple, car ils nécessitent deux lectures de base de données distinctes : une pour l'objet de compte, et une seconde pour la taille réelle du code ou le bytecode.

**La mise à jour du coût en gaz de l'accès à l'état (ou EIP-8038)** augmente les constantes de gaz pour les codes d'opération d'accès à l'état, comme la recherche de données de compte et de contrat, pour s'aligner sur les performances du matériel moderne et la taille de l'état.

L'alignement du coût de l'accès à l'état contribue également à rendre Ethereum plus résilient. Parce que ces lourdes actions de lecture de données sont artificiellement bon marché, un attaquant malveillant pourrait spammer le réseau avec des milliers de requêtes de données complexes dans un seul bloc avant d'atteindre la limite de frais du réseau, ce qui pourrait potentiellement bloquer ou faire planter le réseau (une attaque par déni de service). Même sans intention malveillante, les développeurs ne sont pas économiquement encouragés à créer des applications efficaces si la lecture des données du réseau est trop bon marché.

En tarifant les actions d'accès à l'état de manière plus précise, Ethereum peut être plus résilient face aux ralentissements accidentels ou intentionnels, tandis que l'alignement des coûts du réseau sur la charge matérielle s'avère être une base plus durable pour les futures augmentations de la limite de gaz.

**Ressources** : [Spécification technique de l'EIP-8038](https://eips.ethereum.org/EIPS/eip-8038)

## Résilience du réseau {#network-resilience}

Les améliorations apportées aux tâches des validateurs et aux processus de sortie garantissent la stabilité du réseau lors d'événements de réduction (slashing) massifs et accélèrent la rapidité avec laquelle les stakers peuvent déplacer leur mise. Ces améliorations rendent le réseau plus stable et garantissent que tous les participants, grands et petits, sont traités équitablement.

### Exclure les validateurs sanctionnés de la proposition {#exclude-slashed-validators}

<EipTag upgrade="glamsterdam" id={8045} />

- Empêche les validateurs pénalisés (sanctionnés) d'être sélectionnés pour proposer de futurs blocs, éliminant ainsi les créneaux (slots) manqués garantis
- Maintient le fonctionnement fluide et fiable d'Ethereum, empêchant les blocages graves en cas d'événement de réduction massif

Actuellement, même si un validateur est sanctionné (pénalisé pour avoir enfreint les règles ou ne pas avoir fonctionné comme prévu), le système pourrait toujours le choisir pour diriger un bloc dans un avenir proche lorsqu'il génère les prévisions des futurs proposants.

Parce que les blocs provenant de proposants sanctionnés sont automatiquement rejetés comme invalides, cela amène le réseau à manquer des créneaux et retarde la récupération du réseau lors d'événements de réduction massifs.

**Exclure les validateurs sanctionnés de la proposition (ou EIP-8045)** filtre simplement les validateurs sanctionnés pour qu'ils ne soient pas sélectionnés pour de futures tâches. Cela améliore la résilience de la chaîne en garantissant que seuls les validateurs sains sont sélectionnés pour proposer des blocs, maintenant la qualité de service lors des perturbations du réseau.

**Ressources** : [Spécification technique de l'EIP-8045](https://eips.ethereum.org/EIPS/eip-8045)

### Augmenter le churn de sortie et de consolidation {#increase-exit-and-consolidation-churn}

<EipTag upgrade="glamsterdam" id={8061} />

- Réduit considérablement les temps de retrait de staking en laissant la capacité de sortie évoluer avec le montant total d'ETH mis en jeu, au lieu d'être plafonnée à un taux fixe
- Donne aux consolidations de validateurs leur propre capacité de file d'attente dédiée, accélérant la transition vers des validateurs plus grands et plus efficaces
- Maintient la sécurité du réseau grâce à des paramètres de sécurité soigneusement analysés

La limite de churn d'Ethereum est une limite de sécurité sur le taux auquel les validateurs peuvent entrer, sortir ou fusionner (consolider) leurs ETH mis en jeu, pour s'assurer que la sécurité du réseau n'est jamais déstabilisée. Aujourd'hui, les sorties et les activations partagent une seule limite plafonnée, de sorte que pendant les périodes de forte demande, les stakers peuvent faire face à de longues attentes pour retirer leurs ETH. Les consolidations, où les validateurs fusionnent en de plus grands avec jusqu'à 2 048 ETH (permises par la [mise à jour Pectra](/roadmap/pectra)), sont également en concurrence pour cette capacité limitée, ce qui signifie que la consolidation de l'ensemble complet des validateurs prendrait des années au rythme actuel.

**Augmenter le churn de sortie et de consolidation (ou EIP-8061)** réorganise ces limites en voies séparées :

- Les activations de validateurs conservent leur limite plafonnée existante, inchangée
- Les sorties ne sont plus plafonnées et évoluent plutôt avec le montant total d'ETH mis en jeu
- Les consolidations obtiennent leur propre capacité dédiée, environ la moitié de la taille de la limite combinée d'activation-sortie

Aux niveaux de staking actuels, cela augmente la capacité de sortie d'environ 4x et la capacité de consolidation d'environ 2x, ce qui signifie que les stakers peuvent retirer leurs ETH beaucoup plus rapidement pendant les périodes de forte demande et que le réseau passe plus rapidement à un ensemble de validateurs plus petit et plus efficace.

Parce que la mise peut entrer et sortir du réseau plus rapidement, le changement réduit de moitié environ le temps qu'un nœud peut rester hors ligne avant d'avoir besoin d'un point de contrôle de confiance récent pour rejoindre le réseau en toute sécurité (la période de subjectivité faible, d'environ 15,7 jours à environ 7 jours). Ce compromis a été soigneusement analysé pour garantir le maintien de la sécurité du réseau.

**Ressources** : [Spécification technique de l'EIP-8061](https://eips.ethereum.org/EIPS/eip-8061)

## Améliorer l'expérience utilisateur et développeur {#improve-user-developer-experience}

La mise à jour Glamsterdam d'Ethereum vise à améliorer l'expérience utilisateur, à renforcer la découvrabilité des données et à gérer l'augmentation de la taille des messages pour éviter les échecs de synchronisation. Cela facilite le suivi de ce qui se passe onchain tout en évitant les problèmes techniques à mesure que le réseau se met à l'échelle.

### Gaz de transaction intrinsèque basé sur les ressources {#reduce-intrinsic-transaction-gas-costs}

<EipTag upgrade="glamsterdam" id={2780} />

- Divise le coût de base fixe de chaque transaction en frais distincts pour le travail que la transaction entraîne réellement
- Maintient un transfert d'ETH standard entre des comptes existants à 21 000 gaz
- Fait en sorte qu'un transfert qui crée un nouveau compte paie pour ce compte, augmentant son coût à environ 204 600 gaz

Aujourd'hui, chaque transaction Ethereum paie le même coût de base fixe de 21 000 gaz, qu'il s'agisse d'un simple paiement ou de la création d'un nouveau compte que chaque nœud doit stocker pour toujours. Le **gaz de transaction intrinsèque basé sur les ressources (ou EIP-2780)** décompose ce coût fixe en plusieurs parties : la vérification de la signature de l'expéditeur et la mise à jour de son compte, l'interaction avec le destinataire et l'écriture du nouveau solde du destinataire. Pour un transfert d'ETH vers un compte existant, ces éléments s'élèvent toujours à 21 000 gaz, de sorte que les paiements quotidiens coûtent le même prix qu'auparavant.

La différence réside dans les transferts qui créent un nouveau compte. L'envoi d'ETH à une adresse qui n'a jamais rien contenu ajoute un nouvel enregistrement permanent à l'état d'Ethereum. Sous l'EIP-2780, ce transfert paie également les [frais de création d'état](#state-creation-gas-cost-increase) définis par l'EIP-8037, actuellement de 183 600 gaz, pour un total d'environ 204 600 gaz, soit environ dix fois un transfert standard. Les frais suivent le coût par octet d'état de l'EIP-8037, ils peuvent donc changer si ce prix est mis à jour.

**Ce que cela signifie pour les portefeuilles et les applications** : les frais de nouveau compte sont appliqués après l'acceptation d'une transaction, et non lors de la vérification qui décide de sa validité. Un transfert vers une nouvelle adresse envoyé avec trop peu de gaz est toujours inclus dans un bloc, mais aucun ETH n'est déplacé et l'expéditeur perd les frais. Les portefeuilles, les échanges et les applications qui utilisent une limite de gaz fixe telle que 21 000, ou qui supposent qu'un transfert miné a toujours réussi, doivent plutôt estimer le gaz pour chaque transfert.

**Ressources** : [Spécification technique de l'EIP-2780](https://eips.ethereum.org/EIPS/eip-2780)

### Prédéploiement d'usine déterministe {#deterministic-factory-predeploy}

<EipTag upgrade="glamsterdam" id={7997} />

- Donne aux développeurs un moyen natif de déployer des applications et des portefeuilles de contrats intelligents à la même adresse exacte sur plusieurs chaînes
- Permet aux utilisateurs d'avoir la même adresse de portefeuille intelligent sur plusieurs réseaux de couche 2 (L2), réduisant la charge cognitive, la confusion et le risque de perte accidentelle de fonds
- Remplace les solutions de contournement que les développeurs utilisent actuellement pour atteindre cette parité, rendant plus facile et plus sûr la création de portefeuilles et d'applications multi-chaînes

Si un utilisateur possède aujourd'hui un portefeuille de contrat intelligent avec des comptes sur plusieurs chaînes compatibles avec la Machine Virtuelle Ethereum (EVM), il se retrouve souvent avec une adresse complètement différente sur différents réseaux. Ce n'est pas seulement déroutant, mais cela peut entraîner une perte accidentelle de fonds.

**Le prédéploiement d'usine déterministe (ou EIP-7997)** donne aux développeurs un moyen natif et intégré de déployer leurs applications décentralisées et leurs portefeuilles de contrats intelligents à la même adresse exacte sur plusieurs chaînes EVM, y compris le réseau principal Ethereum, les réseaux de couche 2 (L2), et plus encore. S'il est adopté, il permettrait à l'utilisateur d'avoir exactement la même adresse sur chaque chaîne participante, réduisant considérablement la charge cognitive et le potentiel d'erreur de l'utilisateur.

Le prédéploiement d'usine déterministe fonctionne en plaçant de manière permanente un programme d'usine minimal et spécialisé à un emplacement identique (plus précisément, l'adresse 0x12) sur chaque chaîne compatible EVM participante. Son objectif est de fournir un contrat d'usine universel et standard qui peut être adopté par n'importe quel réseau compatible EVM ; tant qu'une chaîne EVM participe et adopte cette norme, les développeurs pourront l'utiliser pour déployer leurs contrats intelligents à la même adresse exacte sur ce réseau.

Cette normalisation simplifie la création et la gestion d'applications inter-chaînes pour les développeurs et l'écosystème au sens large. Les développeurs n'ont plus à créer de code personnalisé spécifique à la chaîne pour lier leurs logiciels entre différents réseaux, utilisant plutôt cette usine universelle pour générer exactement la même adresse pour leur application partout. De plus, les explorateurs de blocs, les services de suivi et les portefeuilles peuvent plus facilement identifier et lier ces applications et comptes sur diverses chaînes, créant un environnement multi-chaînes plus unifié et transparent pour tous les participants basés sur Ethereum.

**Ressources** : [Spécification technique de l'EIP-7997](https://eips.ethereum.org/EIPS/eip-7997)

### Les transferts et destructions d'ETH émettent un journal {#eth-transfers-and-burns-emit-a-log}

<EipTag upgrade="glamsterdam" id={7708} />

- Génère automatiquement un enregistrement permanent (journal) chaque fois que de l'ETH est transféré ou détruit (brûlé)
- Corrige un angle mort historique qui permet aux applications, aux échanges et aux ponts de détecter de manière fiable les dépôts des utilisateurs sans outils de traçage ad hoc

Contrairement aux jetons (ERC-20), les transferts réguliers d'ETH entre les contrats intelligents n'émettent pas de reçu clair (journal standard), ce qui les rend difficiles à suivre pour les échanges et les applications.

Les transferts et destructions d'ETH émettent un journal (ou EIP-7708) rend obligatoire pour le réseau d'émettre un événement de journal standard chaque fois qu'une quantité non nulle d'ETH est déplacée ou détruite.

Cela rendra beaucoup plus facile et plus fiable pour les portefeuilles, les échanges et les opérateurs de ponts de suivre avec précision les dépôts et les mouvements sans outils personnalisés.

**Ressources** : [Spécification technique de l'EIP-7708](https://eips.ethereum.org/EIPS/eip-7708)

### Listes partielles de reçus de bloc eth/70 {#eth-70-partial-block-receipt-lists}

<EipTag upgrade="glamsterdam" id={7975} />

À mesure que nous augmentons la quantité de travail qu'Ethereum peut effectuer, les listes de reçus pour ces actions (les enregistrements de données de ces transactions) deviennent si volumineuses qu'elles pourraient potentiellement faire échouer les nœuds du réseau lors de la tentative de synchronisation des données entre eux.

Désormais une exigence pour tous les clients de la couche d'exécution, les listes partielles de reçus de bloc eth/70 (ou EIP-7975) introduisent une nouvelle façon pour les nœuds de communiquer entre eux (eth/70) qui permet de diviser ces grandes listes en morceaux plus petits et plus gérables. eth/70 introduit un système de pagination pour le protocole de communication du réseau qui permet aux nœuds de décomposer les listes de reçus de bloc et de demander en toute sécurité les données en morceaux plus petits et plus gérables.

Ce changement empêcherait les échecs de synchronisation du réseau pendant les périodes de forte activité. En fin de compte, cela ouvre la voie à Ethereum pour augmenter sa capacité de bloc et traiter plus de transactions par bloc à l'avenir, sans surcharger le matériel physique synchronisant la chaîne.

**Ressources** : [Spécification technique de l'EIP-7975](https://eips.ethereum.org/EIPS/eip-7975)

## Lectures complémentaires {#further-reading}

- [Feuille de route d'Ethereum](/roadmap/)
- [Forkcast : Glamsterdam](https://forkcast.org/upgrade/glamsterdam)
- [Méta-EIP Glamsterdam](https://eips.ethereum.org/EIPS/eip-7773)
- [Annonce sur le blog de la mise à jour des priorités du protocole pour 2026](https://blog.ethereum.org/2026/02/18/protocol-priorities-update-2026)
- [Podcast The Daily Gwei Refuel - Ethereum post-quantique, Glamsterdam arrive](https://www.youtube.com/watch?v=qx9sd50uQjQ)

## FAQ {#faq}

### Comment l'ETH peut-il être converti après le hard fork Glamsterdam ? {#how-can-eth-be-converted-after-the-hardfork}

- **Aucune action requise pour vos ETH** : Il n'est pas nécessaire de convertir ou de mettre à niveau vos ETH suite à la mise à jour Glamsterdam. Les soldes de vos comptes resteront les mêmes, et les ETH que vous détenez actuellement resteront accessibles dans leur forme existante après le hard fork.
- **Méfiez-vous des arnaques !** <Emoji text="⚠️" /> **toute personne vous demandant de « mettre à niveau » vos ETH essaie de vous arnaquer.** Vous n'avez rien à faire en relation avec cette mise à jour. Vos actifs resteront totalement inchangés. N'oubliez pas que rester informé est la meilleure défense contre les arnaques.

[En savoir plus sur la reconnaissance et l'évitement des arnaques](/security/scams/)

### La mise à jour Glamsterdam affecte-elle tous les nœuds et validateurs Ethereum ? {#does-the-glamsterdam-upgrade-affect-all-ethereum-nodes-and-validators}

Oui, la mise à jour Glamsterdam nécessite des mises à jour à la fois des [clients d'exécution et des clients de consensus](/developers/docs/nodes-and-clients/). Parce que cette mise à jour introduit la séparation proposant-constructeur inscrite (ePBS), les opérateurs de nœuds devront s'assurer que leurs clients sont mis à jour pour gérer les nouvelles façons dont les blocs sont construits, validés et attestés par le réseau.

Tous les principaux clients Ethereum publieront des versions prenant en charge le hard fork marquées comme haute priorité. Vous pouvez vous tenir au courant de la disponibilité de ces versions dans les dépôts GitHub des clients, leurs [canaux Discord](https://ethstaker.org/support), le [Discord EthStaker](https://dsc.gg/ethstaker), ou en vous abonnant au blog Ethereum pour les mises à jour du protocole.

Pour maintenir la synchronisation avec le réseau Ethereum après la mise à jour, les opérateurs de nœuds doivent s'assurer qu'ils exécutent une version de client prise en charge. Notez que les informations sur les versions des clients sont sensibles au temps, et les utilisateurs doivent se référer aux dernières mises à jour pour les détails les plus récents.

### En tant que staker, que dois-je faire pour la mise à jour Glamsterdam ? {#as-a-staker-what-do-i-need-to-do-for-the-glamsterdam-upgrade}

Si vous faites du staking sur Hoodi, mettez à jour vos clients d'exécution et de consensus avant l'activation. Utilisez les [versions compatibles avec Hoodi et les conseils aux opérateurs](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule#client-releases). Cette annonce concernant le réseau de test ne nécessite aucune action de la part des stakers du Réseau principal. Suivez les [annonces de protocole sur le blog de la Fondation Ethereum](https://blog.ethereum.org/category/protocol) pour l'annonce distincte concernant le Réseau principal.

Pour valider votre configuration avant que Glamsterdam ne soit activé sur le réseau principal, vous pouvez exécuter un validateur sur les réseaux de test. Les forks de réseau de test sont également annoncés dans la liste de diffusion et le blog.

### Quelles améliorations Glamsterdam inclura-t-elle pour la mise à l'échelle de la L1 ? {#what-improvements-will-glamsterdam-include-for-l1-scaling}

La fonctionnalité phare est l'ePBS (EIP-7732), qui sépare la lourde tâche de validation des transactions du réseau de la tâche d'atteindre un consensus. Cela étend la fenêtre de propagation des données de 2 secondes à environ 9 secondes, débloquant la capacité d'Ethereum à gérer en toute sécurité un débit de transaction beaucoup plus élevé et à accueillir plus de blobs de données pour les réseaux de couche 2 (L2).

### Glamsterdam réduira-t-elle les frais sur Ethereum (couche 1) ? {#will-glamsterdam-lower-fees-on-ethereum-layer-1}

Pas directement. Sous le [gaz de transaction intrinsèque basé sur les ressources (EIP-2780)](#reduce-intrinsic-transaction-gas-costs), un transfert d'ETH standard entre des comptes existants coûte toujours 21 000 gaz. Les actions qui créent un nouvel état, comme l'envoi d'ETH à une toute nouvelle adresse, deviennent plus chères, car elles paient désormais pour les données permanentes qu'elles ajoutent.

À plus long terme, Glamsterdam introduit les listes d'accès au niveau du bloc (BAL). Cela permet le traitement parallèle et prépare la L1 à gérer en toute sécurité des limites de gaz globales plus élevées à l'avenir, ce qui réduira probablement les coûts de gaz par transaction à mesure que la capacité augmentera.

### Y aura-t-il des changements à mes contrats intelligents existants après Glamsterdam ? {#will-my-smart-contracts-change}

Glamsterdam modifie les coûts en gaz pour certaines opérations. Les contrats et les outils qui s'appuient sur des allocations de gaz fixes, des limites codées en dur ou des hypothèses sur le gaz restant peuvent nécessiter des modifications. Testez les chemins critiques et l'estimation du gaz sur Sepolia ou sur Hoodi après l'activation. Le [guide d'impact de la réévaluation de Glamsterdam](https://blog.ethereum.org/2026/08/24/glamsterdam-repricing-testing#impact) explique ce qu'il faut vérifier.

La mise à jour comprend également des changements pour les développeurs de contrats :

- L'[EIP-7954](https://eips.ethereum.org/EIPS/eip-7954) augmente la taille maximale du code de contrat déployé de 24 Kio à 64 Kio.
- Le prédéploiement d'usine déterministe (ou EIP-7997) introduit un contrat d'usine universel et intégré. Il permet aux développeurs de déployer leurs applications et leurs portefeuilles de contrats intelligents à la même adresse exacte sur toutes les chaînes EVM participantes.
- Si votre application s'appuie sur un traçage complexe pour trouver les transferts d'ETH, les transferts et destructions d'ETH émettent un journal (ou EIP-7708) vous permettra de passer à l'utilisation de journaux pour une comptabilité plus simple et plus fiable.
- L'augmentation du coût en gaz de la création d'état (ou EIP-8037) et la mise à jour du coût en gaz de l'accès à l'état (ou EIP-8038) introduisent de nouveaux modèles de durabilité qui modifieront certains coûts de déploiement de contrat, car la création de nouveaux comptes ou d'un stockage permanent aura de nouveaux frais fixes standardisés basés sur la taille des données créées.

### Comment Glamsterdam affectera-t-elle le stockage des nœuds et les exigences matérielles ? {#how-will-glamsterdam-affect-node-storage-and-hardware-requirements}

Les changements prévus de Glamsterdam traitent de la croissance de l'état et facilitent la gestion de blocs plus volumineux par les nœuds :

- L'[EIP-8037](#state-creation-gas-cost-increase) augmente le coût d'ajout de données permanentes. Sa tarification est modélisée sur 120 Gio de croissance d'état par an à une limite de gaz de bloc de 150 millions et une utilisation attendue ; la croissance réelle dépend de la limite de gaz et de l'activité du réseau.
- Les listes partielles de reçus de bloc eth/70 (ou EIP-7975) permettent aux nœuds de demander des reçus de bloc paginés, ce qui divise les listes de reçus de bloc lourdes en données en morceaux plus petits pour éviter les plantages et les problèmes de synchronisation à mesure qu'Ethereum se met à l'échelle.
