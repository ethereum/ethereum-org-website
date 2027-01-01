---
title: "zkEVM pour la vérification de bloc L1"
description: "Découvrez comment les preuves à divulgation nulle de connaissance peuvent vérifier l'exécution des blocs Ethereum, permettant un débit plus élevé et des exigences moindres pour les validateurs."
lang: fr
template: roadmap
---

Le zkEVM est une technologie qui utilise des [preuves à divulgation nulle de connaissance](/zero-knowledge-proofs/) pour vérifier l'exécution des blocs Ethereum. Au lieu d'exiger que chaque [validateur](/glossary/#validator) réexécute toutes les transactions d'un bloc, un seul acteur spécialisé (appelé « prouveur ») exécute le bloc et génère une preuve cryptographique que l'exécution était correcte. N'importe quel nœud peut ensuite vérifier cette preuve, un processus qui est infiniment moins coûteux que de réexécuter toutes les transactions.

<Alert variant="info">
<AlertEmoji text="💡" />
<AlertContent>
<AlertTitle>À ne pas confondre avec les rollups zkEVM</AlertTitle>
<AlertDescription>
Cette page traite de l'utilisation du zkEVM pour vérifier l'exécution des blocs L1 d'Ethereum. Pour les rollups zkEVM qui utilisent des preuves à divulgation nulle de connaissance (ZK) pour mettre à l'échelle Ethereum en tant que solutions de couche 2 (L2), consultez les [rollups à divulgation nulle de connaissance](/developers/docs/scaling/zk-rollups/).
</AlertDescription>
</AlertContent>
</Alert>

## Le problème de la réexécution {#reexecution-problem}

Aujourd'hui, Ethereum utilise un modèle de vérification « N-sur-N » : chaque validateur doit réexécuter indépendamment chaque transaction de chaque bloc pour vérifier que les changements d'état proposés sont corrects. Bien que cette approche soit au maximum sans tiers de confiance, elle crée un goulot d'étranglement fondamental.

Le problème est que le débit d'Ethereum est limité par ce que le validateur moyen peut traiter. Augmenter la [limite de gaz](/glossary/#gas-limit) permettrait d'avoir plus de transactions par bloc, mais cela augmenterait également les exigences matérielles pour les validateurs. Cela menace la décentralisation : si l'exécution d'un validateur nécessite un matériel coûteux, moins de personnes peuvent participer à la sécurisation du réseau.

Le zkEVM offre une issue à ce compromis. En passant de « tout le monde réexécute » à « un seul prouve, tout le monde vérifie », Ethereum peut augmenter la limite de gaz en toute sécurité sans augmenter les exigences matérielles des validateurs.

## Comment fonctionne la vérification zkEVM L1 {#how-it-works}

La vérification zkEVM transforme la validation de bloc en un modèle « 1-sur-N » :

1. **Exécution** : Un prouveur exécute toutes les transactions d'un bloc, en suivant chaque changement d'état
2. **Preuve** : Le prouveur génère une preuve cryptographique (un [SNARK ou STARK](/zero-knowledge-proofs/#types-of-zero-knowledge-proofs)) qui atteste de l'exactitude de l'exécution
3. **Vérification** : Les validateurs finiraient par vérifier la preuve au lieu de réexécuter les transactions, ce qui est considérablement moins cher qu'une réexécution complète

La garantie de sécurité reste la même : si l'exécution était incorrecte, aucune preuve valide ne peut être générée. Au lieu que chaque nœud effectue des calculs coûteux, seul le prouveur le ferait, et la vérification est suffisamment bon marché pour ne pas contraindre la limite de gaz.

### zkEVM de Type 1 {#type-1-zkevm}

Les zkEVM sont classés en types en fonction de leur compatibilité avec Ethereum :

- **Type 1** : Totalement équivalent à Ethereum. Aucune modification de l'EVM, de sorte que n'importe quel bloc Ethereum peut être prouvé exactement tel quel
- **Types 2 à 4** : Font divers compromis, modifiant le comportement de l'EVM pour faciliter la génération de preuves

Pour la vérification L1, le Type 1 est essentiel. Le zkEVM doit être capable de prouver n'importe quel bloc Ethereum valide, y compris les cas particuliers et les blocs historiques. Tout écart par rapport au comportement exact d'Ethereum créerait des problèmes de consensus.

Les recherches de la Fondation Ethereum sur le zkEVM se concentrent sur les implémentations de Type 1 qui sont entièrement compatibles avec l'exécution Ethereum existante.

## Avantages pour Ethereum {#benefits}

### Débit plus élevé {#higher-throughput}

Lorsque la vérification est peu coûteuse, la limite de gaz peut augmenter en toute sécurité. Cela accroît la capacité du réseau et aide à stabiliser les frais pendant les périodes de forte demande. La limite de gaz actuelle est en partie contrainte par le matériel des validateurs ; le zkEVM supprime cette contrainte.

### Décentralisation renforcée {#stronger-decentralization}

Avec la vérification zkEVM, les validateurs n'ont besoin que de vérifier les preuves plutôt que d'exécuter les transactions. Cela réduit considérablement les exigences matérielles pour exécuter un validateur, permettant à plus de personnes de participer à la sécurisation du réseau. Une plus grande diversité de validateurs renforce la résistance à la censure et la résilience d'Ethereum.

Notez que la génération de preuves elle-même nécessite des ressources de calcul importantes, supérieures à celles du matériel actuel des validateurs. Cependant, contrairement à la validation, la génération de preuves n'a pas besoin d'être décentralisée de la même manière : une seule preuve correcte est nécessaire par bloc, et n'importe qui peut la vérifier rapidement. La recherche sur les marchés de prouveurs, l'agrégation de preuves et l'accélération matérielle vise à garantir que la génération de preuves reste compétitive et accessible plutôt que concentrée entre quelques grands opérateurs.

### Finalité prévisible {#predictable-finality}

La vérification des preuves s'opère en temps constant, quelle que soit la complexité du bloc. Cela rend le moment de l'attestation plus prévisible et réduit les attestations manquées qui peuvent survenir lorsque les validateurs peinent à traiter les blocs complexes à temps.

## Défis de la génération de preuves en temps réel {#realtime-proving}

Le principal défi de la vérification zkEVM L1 est la vitesse. Les blocs Ethereum sont produits toutes les 12 secondes, ce qui signifie que les preuves doivent être générées dans un délai similaire pour être utiles au consensus.

La génération de preuves est devenue beaucoup plus rapide : plusieurs prouveurs zkVM suivis sur [Ethproofs](https://ethproofs.org/) ont démontré la capacité de prouver des blocs du Réseau principal en moins de 10 secondes. Cependant, le temps de génération de preuves n'est pas synonyme de préparation pour le consensus. Pour que les preuves soient pertinentes pour le consensus, elles doivent également être produites de manière fiable pour chaque bloc, partagées sur le réseau et vérifiées à temps. La recherche se concentre désormais sur la réduction de cet écart et sur la réduction du coût de la génération de preuves en temps réel, grâce à :

- **Parallélisation** : Répartition du travail de génération de preuves sur plusieurs machines
- **Matériel spécialisé** : Conception de circuits et de matériel optimisés pour la génération de preuves à divulgation nulle de connaissance (ZK)
- **Améliorations algorithmiques** : Systèmes de preuves et conceptions de circuits plus efficaces
- **Génération de preuves incrémentale** : Génération de preuves au fur et à mesure de l'exécution des transactions, plutôt qu'après

## Recherches et implémentations actuelles {#current-research}

L'[équipe zkEVM](https://zkevm.ethereum.foundation/) de la Fondation Ethereum dirige ces travaux. Les principaux axes de recherche comprennent :

- **Génération de preuves en temps réel** : Génération de preuves de blocs complets dans des créneaux de 12 secondes
- **Intégration client** : Standardisation des interfaces entre les clients d'exécution et les prouveurs
- **Incitations économiques** : Conception de marchés de prouveurs et de structures de frais durables

### Preuves d'exécution facultatives {#optional-execution-proofs}

L'équipe zkEVM a proposé l'[EIP-8025](https://eips.ethereum.org/EIPS/eip-8025) (Preuves d'exécution facultatives) comme première étape vers le remplacement de la réexécution par des preuves. Les prouveurs qui choisissent d'y participer génèrent des preuves de l'exécution de chaque bloc et les partagent sur le réseau. Les nœuds qui choisissent de les vérifier peuvent contrôler une preuve sans l'état de la couche d'exécution, mais dans cette phase facultative, ils [réexécutent toujours chaque bloc](https://eips.ethereum.org/EIPS/eip-8025#consensus-layer). Une preuve vérifiée n'est qu'un signal supplémentaire : elle ne détermine pas le choix du fork, et les validateurs ne doivent pas retarder la validation de bloc ou l'attestation en attendant d'en recevoir une. L'EIP-8025 ne modifie pas les règles de validité du consensus. Permettre aux preuves de remplacer la réexécution serait une étape ultérieure nécessitant une proposition distincte.

L'EIP-8025 a été proposé pour la mise à jour Hegotá mais a été refusé pour inclusion, comme indiqué dans l'EIP de planification de Hegotá ([EIP-8081](https://eips.ethereum.org/EIPS/eip-8081)). Il reste à l'état de brouillon et ne fait partie d'aucune mise à jour programmée.

### État de l'implémentation {#implementations}

Le [suivi zkVM de la Fondation Ethereum](https://zkevm.ethereum.foundation/track) répertorie les zkVM qui répondent à ses critères de préparation, qui incluent le fait d'être open source et d'être une machine RISC-V 64 bits qui réussit ses tests de conformité ISA. En décembre 2026, il répertorie :

| Implémentation | Architecture |
|----------------|--------------|
| [LambdaVM](https://github.com/yetanotherco/lambda_vm) | RV64IM_Zicclsm |
| [OpenVM](https://github.com/openvm-org/openvm) | RV64IM_Zicclsm |
| [ZisK](https://github.com/0xPolygonHermez/zisk) | RV64IMFDAC_Zicclsm |

Celles-ci utilisent des machines virtuelles basées sur RISC-V pour exécuter le bytecode EVM, puis génèrent des preuves ZK d'une exécution correcte. Les résultats des tests à jour se trouvent sur le suivi, et les performances de génération de preuves pour ces zkVM et d'autres sont suivies sur [Ethproofs](https://ethproofs.org/).

## Comment le zkEVM s'intègre aux autres mises à niveau {#related-upgrades}

La vérification zkEVM L1 est liée à plusieurs autres éléments de la feuille de route d'Ethereum :

- **Nouvel arbre d'état** : Un arbre binaire partitionné ([EIP-8297](https://eips.ethereum.org/EIPS/eip-8297)), proposé à la place de la conception précédente de l'[arbre de Verkle](/roadmap/verkle-trees/), permettrait d'obtenir des témoins plus petits pour la vérification sans état et est conçu pour être plus facile à prouver
- **[Absence d'état](/roadmap/statelessness/)** : Le zkEVM est un catalyseur clé — avec les preuves d'exécution ZK, les nœuds n'ont pas besoin de l'état complet pour vérifier les blocs
- **[PBS](/roadmap/pbs/)** : Le PBS intégré au protocole ([ePBS](/roadmap/glamsterdam/#epbs)), inclus dans la mise à jour Glamsterdam, restructure le créneau afin que les prouveurs disposent de plus de temps entre la disponibilité d'un bloc et la date limite d'attestation. Les constructeurs de blocs pourraient également intégrer la génération de preuves, ou un marché de prouveurs distinct pourrait émerger
- **[Finalité plus rapide](/roadmap/single-slot-finality/)** : Une génération de preuves plus rapide pourrait permettre une finalité plus rapide avec des garanties cryptographiques

<Alert variant="warning">
<AlertEmoji text="🧪" />
<AlertContent>
<AlertDescription>
La vérification zkEVM L1 fait l'objet de recherches actives et n'est pas encore intégrée dans les clients Ethereum en production. Les preuves d'exécution facultatives (EIP-8025) ont été proposées comme première étape, mais elles ne sont pas programmées pour une mise à jour du réseau.
</AlertDescription>
</AlertContent>
</Alert>

## Complément d'information {#further-reading}

- [Fondation zkEVM](https://zkevm.ethereum.foundation) - Centre de recherche officiel sur le zkEVM de la Fondation Ethereum
- [Ethproofs](https://ethproofs.org/) - Suivez la course pour prouver Ethereum en temps réel
- [EIP-8025 : Preuves d'exécution facultatives](https://eips.ethereum.org/EIPS/eip-8025) - Spécification technique
- [EIP-8025 : apporter des preuves d'exécution facultatives à Hegotá](https://zkevm.ethereum.foundation/blog/eip-8025-optional-execution-proofs-hegota) - Équipe zkEVM de l'EF
- [zkevm.fyi](https://zkevm.fyi) - Livre technique sur le zkEVM pour L1
- [Spécifications zkEVM du PSE](https://github.com/privacy-scaling-explorations/zkevm-specs) - Spécifications techniques
- [The Verge](https://vitalik.eth.limo/general/2024/10/23/futures4.html) - Aperçu de Vitalik sur les améliorations de la vérification
- [Blog zkEVM de l'EF](https://zkevm.ethereum.foundation/blog) - Analyse des performances par l'équipe de la Fondation Ethereum (EF)
