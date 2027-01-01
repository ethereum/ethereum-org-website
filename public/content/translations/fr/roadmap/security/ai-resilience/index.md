---
title: "Préparer Ethereum à l'IA avancée"
description: "Comment les avancées de l'IA modifient la sécurité d'Ethereum, ce qui est menacé ou non, et comment le protocole est renforcé en réponse."
lang: fr
image: /images/roadmap/roadmap-security.png
alt: "Feuille de route d'Ethereum"
template: roadmap
summaryPoints:
  - Les outils d'IA trouvent désormais les bugs logiciels plus rapidement que les humains ne peuvent les examiner, et ils aident autant les attaquants que les défenseurs
  - La réponse d'Ethereum est le renforcement, par le biais d'une cryptographie conservatrice, de la vérification formelle et de nombreuses équipes indépendantes
  - L'IA et l'informatique quantique n'exigent pas de la plupart des détenteurs d'ETH de faire quoi que ce soit aujourd'hui
---

En quelques années seulement, les modèles d'IA sont passés de la simple complétion d'une ligne de code à la découverte de véritables vulnérabilités dans certains des logiciels les plus examinés au monde. Pour un réseau conçu pour protéger de la valeur pendant des décennies, cela change la donne en matière de sécurité. Cette page explique ce que l'IA change pour Ethereum, ce qu'elle ne change pas, et comment le protocole est renforcé en réponse.

La Fondation Ethereum se prépare conjointement à l'IA avancée et à [la menace des ordinateurs quantiques](/roadmap/security/quantum-resistance/), car une grande partie du travail répond aux deux. L'objectif est un Ethereum « post-quantique » et « post-IA » : conçu pour rester sécurisé dans un monde où les deux existent.

<ExpandableCard title="Ethereum est-il menacé par l'IA aujourd'hui ?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked is ethereum at risk from AI today?">

Aucune technique d'IA publiquement connue ne peut casser les signatures qui protègent les comptes Ethereum, et la plupart des détenteurs d'ETH n'ont rien à faire à cause de l'IA. Le risque le plus proche se situe au niveau des logiciels : l'IA facilite la découverte de bugs dans le code, c'est pourquoi les équipes qui développent les clients et les applications d'Ethereum renforcent leur code dès maintenant. Les chercheurs s'attendent également à ce que l'IA accélère la recherche qui pourrait à terme affaiblir les mathématiques derrière les signatures actuelles. Il est prévu que les validateurs passent d'abord à des signatures résistantes aux ordinateurs quantiques. En attendant, les pénalités automatiques pour les votes contradictoires des validateurs sont suspendues à partir du 7 janvier 2027, car une seule signature de groupe falsifiée pourrait être utilisée pour pénaliser de nombreux validateurs à la fois.&#x2060;<sup>[[12]](#further-reading)</sup>

</ExpandableCard>

## Ce que l'IA change {#what-ai-changes}

L'IA affecte la sécurité d'Ethereum de deux manières différentes : elle accélère la recherche de bugs dans les logiciels, et elle pourrait accélérer la recherche sur les mathématiques derrière la [cryptographie](/glossary/#cryptography).

### Trouver des bugs dans les logiciels {#finding-bugs}

Les modèles d'IA trouvent déjà des bugs dans les logiciels en production plus rapidement que les humains ne peuvent les examiner. La Fondation Ethereum note que cela inclut des milliers de bugs dans le noyau Linux, l'une des bases de code les plus scrutées au monde.&#x2060;<sup>[[1]](#further-reading)</sup>

Tout ce qui est construit sur Ethereum est un logiciel : les clients qui font tourner le réseau, les [contrats intelligents](/glossary/#smart-contract) à partir desquels les applications sont construites, et les portefeuilles que les gens utilisent. Les mêmes outils qui aident les attaquants à trouver une faille aident également les défenseurs. Ce qui compte, c'est de savoir qui y arrive en premier, et à quelle vitesse la faille est corrigée.

### Affaiblir les mathématiques derrière la cryptographie {#weakening-the-math}

La cryptographie repose sur des problèmes mathématiques considérés comme très difficiles à résoudre. Les signatures d'Ethereum, par exemple, reposent sur des problèmes impliquant des courbes elliptiques. Les modèles d'IA commencent à améliorer des algorithmes qui ont résisté pendant des décennies, et les chercheurs de la Fondation Ethereum ne s'attendent pas à ce que les mathématiques derrière la cryptographie fassent exception.&#x2060;<sup>[[1]](#further-reading)</sup>

Cela ne signifie pas que l'IA va casser la cryptographie d'Ethereum. Comme l'ont formulé les chercheurs de la Fondation Ethereum :

> Cela n'implique pas immédiatement que l'IA peut ou va briser les hypothèses de robustesse sur lesquelles repose notre cryptographie.

Mais cela ajoute de l'incertitude quant à la durée de validité des hypothèses actuelles. Contrairement à une attaque quantique, un meilleur algorithme ne nécessiterait pas de nouveaux types de matériel : il pourrait s'exécuter sur les ordinateurs non quantiques d'aujourd'hui dès que quelqu'un le trouverait.

Les hypothèses cryptographiques peuvent également s'affaiblir soudainement. En décembre 2026, les chercheurs de la Fondation Ethereum ont averti que BN254, une courbe elliptique utilisée par certaines applications de confidentialité et systèmes de preuve à divulgation nulle de connaissance, « devrait désormais être considérée comme non sécurisée, y compris face à des attaquants classiques, non quantiques ».&#x2060;<sup>[[2]](#further-reading)</sup> L'avertissement ne précisait pas comment la faille avait été découverte. Il est intervenu quelques jours après que les agences de sécurité américaines ont déclaré que des entreprises d'IA avaient divulgué des découvertes affectant certaines cryptographies en cours d'utilisation, tout en estimant qu'il n'y avait pas de menace immédiate et généralisée.&#x2060;<sup>[[3]](#further-reading)</sup> L'avertissement n'affecte pas la sécurité du consensus d'Ethereum ni celle des comptes ordinaires, et les ETH et les jetons dans les portefeuilles ordinaires ne nécessitent aucune action. Les personnes qui utilisent des applications reposant sur BN254 doivent suivre les recommandations de ces applications.

## Comment Ethereum réagit {#how-ethereum-is-responding}

La réponse d'Ethereum à l'IA n'est pas une fonctionnalité unique. C'est un engagement envers le **renforcement** : rendre chaque couche plus difficile à casser, même pour un attaquant disposant de bien meilleurs outils.

### Cryptographie conservatrice {#conservative-cryptography}

La Fondation Ethereum préconise de passer à une **cryptographie basée sur le hash**, qui repose sur certaines des mathématiques les plus conservatrices et les mieux étudiées disponibles. Ethereum dépend déjà de la sécurité des fonctions de hachage. Les nouveaux schémas de signature nécessitent encore un examen minutieux de la manière dont ils utilisent ces fonctions et de la façon dont ils sont implémentés. Les chercheurs de la Fondation Ethereum recommandent la famille de fonctions de hachage Keccak pour l'ensemble de ce travail, y compris Keccak-256, la fonction de hachage qu'Ethereum utilise depuis son lancement, car Keccak a résisté à des années de tentatives de piratage et conserve une large marge de sécurité.&#x2060;<sup>[[4]](#further-reading)</sup>

Cette même évolution protège contre les ordinateurs quantiques, c'est pourquoi les deux menaces partagent un seul et même plan. Les signatures des validateurs, les comptes utilisateurs et les données que les [rollup](/glossary/#rollups) publient basculeraient tous, bien que le schéma de signature que les comptes utiliseront soit encore en cours de décision. [Comment Ethereum se prépare aux ordinateurs quantiques](/roadmap/security/quantum-resistance/#the-plan) explique chaque partie plus en détail.

### Vérification formelle {#formal-verification}

Les tests peuvent montrer que le code fonctionne dans les cas que quelqu'un a pensé à tester. La **vérification formelle** va plus loin : elle utilise des preuves mathématiques pour démontrer que le code se comporte exactement comme l'indique sa spécification, ce qui permet d'écarter des catégories entières de bugs couvertes par la spécification et la preuve. Cela a d'autant plus d'importance lorsque les attaquants peuvent rechercher des bugs à la vitesse d'une machine.

Les chercheurs d'Ethereum souhaitent que les composants de base fassent l'objet d'une vérification formelle. EthLib en est un exemple : une bibliothèque des blocs de construction d'Ethereum, allant des fonctions de hachage et des signatures aux règles de consensus, avec des preuves vérifiées par machine.&#x2060;<sup>[[5]](#further-reading)</sup> La Fondation Ethereum soutient également la vérification formelle des zkEVM, les systèmes qui prouvent que les transactions Ethereum ont été exécutées correctement, ainsi que les systèmes de preuve sur lesquels ils reposent.&#x2060;<sup>[[6]](#further-reading)</sup>

### La sécurité avant les fonctionnalités {#security-before-features}

La Fondation Ethereum a doublé la taille de son équipe de sécurité du protocole et a retiré l'une de ses propres propositions de la [mise à jour Hegotá](/roadmap/hegota/) initialement prévue afin de libérer du temps d'ingénierie pour le renforcement.&#x2060;<sup>[[1]](#further-reading)</sup> En décembre 2026, elle a fait de la sécurité post-quantique et de l'IA la priorité absolue pour l'ensemble de son personnel, « même au détriment des progrès sur d'autres feuilles de route ».&#x2060;<sup>[[7]](#further-reading)</sup>

Un protocole plus simple donne également moins de matière aux attaquants. [Simplifier Ethereum](/roadmap/security/#simpler-and-more-efficient-protocol) et supprimer la dette technique font partie du même effort.

### De nombreuses équipes indépendantes {#independent-teams}

Ethereum fonctionne sur [plusieurs clients développés indépendamment](/developers/docs/nodes-and-clients/client-diversity/), ce qui permet de limiter les dégâts qu'un bug dans l'un d'entre eux pourrait causer. Le [programme de primes aux bugs](/bug-bounty/) récompense quiconque trouve un problème et le signale de manière responsable, et les outils d'IA peuvent aider chacune de ces équipes à trouver et corriger les problèmes plus rapidement.

## Ce que cela signifie pour vous {#what-this-means-for-you}

- **Si vous détenez des ETH :** la plupart des détenteurs n'ont rien à faire aujourd'hui en raison de ces menaces. Si une mise à jour ultérieure vous offre de nouvelles façons de sécuriser votre compte, la prise en charge variera selon le portefeuille, suivez donc les annonces officielles de votre portefeuille. **Aucune mise à jour ne vous demandera jamais d'envoyer vos ETH à qui que ce soit ou de partager votre phrase de récupération.** Attendez-vous à ce que les escrocs utilisent les gros titres sur l'IA et la cryptographie brisée pour créer la panique.
- **Si vous gérez un validateur :** maintenez votre logiciel client à jour et [consultez l'avis actuel pour les validateurs](/staking/#validator-notice).
- **L'IA a également modifié les escroqueries.** Les vidéos deepfake, les voix clonées et les chatbots IA qui redirigent vers de faux sites web sont tous utilisés aujourd'hui. [Apprenez à repérer les escroqueries crypto](/security/scams/).
- **Si vous laissez des agents IA utiliser votre portefeuille :** donnez-leur un compte séparé avec uniquement les fonds dont ils ont besoin, et fixez des limites de dépenses. [Apprenez à gérer les approbations et les délégations](/security/ethereum/#manage-approvals-permits-and-delegations).
- **Si vous construisez sur Ethereum :** partez du principe que les attaquants disposent d'outils d'IA capables de lire votre code plus rapidement que n'importe quel humain. Utilisez des audits, des méthodes formelles et des primes aux bugs, et utilisez les mêmes outils d'IA pour rechercher des problèmes avant les attaquants. Si votre application, rollup ou pont repose sur des preuves BN254, réexaminez ses défenses dès maintenant.

## Calendrier {#timeline}

La résilience à l'IA partage son calendrier avec le [passage à une cryptographie résistante aux ordinateurs quantiques](/roadmap/security/quantum-resistance/#timeline). Il s'agit d'objectifs pour le réseau, et non d'engagements ou de dates limites pour les utilisateurs de portefeuilles, et ils peuvent évoluer.

- **Heze, puis Izar (dates non définies) :** Heze et un compagnon de la couche d'exécution permettent aux validateurs d'enregistrer des clés résistantes aux ordinateurs quantiques. Il est prévu qu'Izar fasse passer les validateurs à ces clés&#x2060;<sup>[[11]](#further-reading)</sup>
- **Bogota (objectif provisoire : fin du premier trimestre ou début du deuxième trimestre 2027) :** cette mise à jour est prévue pour permettre aux comptes d'opter pour des signatures résistantes aux ordinateurs quantiques. Les développeurs principaux ont maintenu cet objectif le 29 décembre 2026, mais ce n'est pas une date confirmée&#x2060;<sup>[[11]](#further-reading)</sup>
- **Premier semestre 2027 (objectif d'Ethlabs) :** l'objectif fixé par Ethlabs le 8 décembre 2026 pour une couche de base Ethereum post-quantique et résiliente à l'IA. Cela ne signifie pas que chaque portefeuille, application et réseau de couche 2 aura migré d'ici là&#x2060;<sup>[[8]](#further-reading)</sup>

<LinkWithArrow href="https://pq.ethereum.org/plan/">Voir les dernières informations sur le plan post-quantique d'Ethereum</LinkWithArrow>

## Foire aux questions {#faq}

<ExpandableCard title="L'IA peut-elle briser la cryptographie d'Ethereum ?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked can AI break ethereum's cryptography?">

Pas à la connaissance de quiconque jusqu'à présent. Aucune technique d'IA n'est publiquement connue pour casser les signatures qui protègent les comptes Ethereum et les validateurs, et de nombreux chercheurs considèrent qu'une rupture soudaine est peu probable. Ils s'y préparent tout de même, car un meilleur algorithme pourrait apparaître à tout moment. Le passage à une cryptographie conservatrice basée sur le hash réduit ce risque.

</ExpandableCard>

<ExpandableCard title="Pourquoi l'IA et l'informatique quantique sont-elles traitées comme un seul problème ?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked why are AI and quantum treated as one problem?">

Les deux pourraient affaiblir les mathématiques sur lesquelles reposent les signatures actuelles, et le remplacement de la cryptographie sur les courbes elliptiques par une cryptographie basée sur le hash résout ce problème pour les deux. Les traiter comme un seul programme évite deux migrations distinctes. Le volet logiciel de la menace de l'IA nécessite sa propre réponse : le renforcement et la vérification formelle. Certains chercheurs considèrent les deux objectifs comme distincts plutôt que complémentaires, et soulignent que la réécriture des logiciels clients pour une nouvelle cryptographie ajoute du nouveau code à sécuriser.&#x2060;<sup>[[9]](#further-reading)</sup>

</ExpandableCard>

<ExpandableCard title="« post-IA » signifie-t-il qu'Ethereum est à l'abri de toute IA future ?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked does post-AI mean safe from any future AI?">

Non. « Post-IA » est un objectif, pas une garantie. Les chercheurs d'Ethlabs à l'origine du plan 2027 le décrivent comme une cryptographie qui repose sur le moins d'hypothèses possible, et des logiciels clients renforcés contre les modèles d'IA qui trouvent des bugs à grande échelle.&#x2060;<sup>[[10]](#further-reading)</sup> Aucun système ne peut être certifié sûr contre toutes les capacités futures. Le but est de rendre Ethereum aussi difficile à casser que possible, et de continuer à l'améliorer.

</ExpandableCard>

## Complément d'information {#further-reading}

1. [PQAI #0 : Préparer Ethereum à un monde post-quantique et post-IA](https://blog.ethereum.org/2026/11/23/pqai-0) - _Fondation Ethereum_
2. [Un avertissement de sécurité concernant la courbe BN254](https://blog.ethereum.org/2026/12/06/bn254-security-warning) - _Fondation Ethereum_
3. [Déclaration conjointe sur les récentes avancées en matière de capacités cryptographiques et de cybersécurité](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) - _CISA, NSA et ONCD_
4. [PQAI #1 : Un hash pour les gouverner tous : Keccak-256 pour l'ère post-quantique et post-IA d'Ethereum](https://blog.ethereum.org/2026/11/24/pqai-1) - _Fondation Ethereum_
5. [EthLib : primitives Ethereum formellement vérifiées](https://github.com/ethereum/EthLib) - _GitHub_
6. [Projet zkEVM vérifié](https://verified-zkevm.org/) - _Fondation Ethereum_
7. [PQAI #2 : Mode de guerre cryptographique](https://blog.ethereum.org/2026/12/08/pqai-2) - _Fondation Ethereum_
8. [Le plan post-quantique d'Ethereum](https://pq.ethereum.org/plan/) - _Fondation Ethereum_
9. [Premières réflexions sur pqai27](https://hackmd.io/@mikeneuder/thoughts-on-pqai27) - _Mike Neuder_
10. [Le point de vue d'Ethlabs sur les calendriers post-quantique et post-IA](https://ethereum-magicians.org/t/an-ethlabs-view-on-post-quantum-and-post-ai-timelines-pqai27/30351) - _Ethlabs_
11. [Appel All Core Devs Execution n° 252, 29 décembre 2026](https://forkcast.org/calls/acde/252/) - _Forkcast_
12. [Mise à jour de la couche de consensus pour le 7 janvier 2027 : suspension temporaire des pénalités automatiques pour les attestateurs](https://blog.ethereum.org/2026/12/29/cl-upgrade-jan727) - _Fondation Ethereum_

- [Préparer Ethereum aux ordinateurs quantiques](/roadmap/security/quantum-resistance/)
- [Pourquoi la sécurité est importante](/security/)
