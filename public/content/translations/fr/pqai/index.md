---
title: "Comment l'informatique quantique et l'IA pourraient changer la sécurité numérique"
metaTitle: "L'informatique quantique et l'IA, expliquées à l'aide d'un paiement"
description: "Suivez un paiement de votre portefeuille au réseau Ethereum pour voir comment l'informatique quantique et l'IA posent différents défis pour la sécurité numérique."
lang: fr
---

Imaginez envoyer 0,1 ETH à un ami. Derrière ce simple paiement, votre portefeuille prouve que vous l'avez autorisé et Ethereum vérifie qu'il respecte les règles.

L'informatique quantique et l'intelligence artificielle (IA) pourraient affaiblir certaines des hypothèses de sécurité derrière ces deux étapes. Les mêmes questions se posent pour les banques, les navigateurs et d'autres services numériques.

## Qui a autorisé le paiement ? {#authorization}

Votre [portefeuille](/wallets/) utilise une clé privée pour créer une signature numérique pour la transaction. Modifiez le montant ou le destinataire et la signature ne correspond plus. D'autres ordinateurs peuvent la vérifier sans connaître votre clé privée.

Pour la plupart des comptes Ethereum, cela repose sur un calcul facile à effectuer dans un sens et extrêmement difficile à inverser. Un ordinateur quantique suffisamment puissant pourrait récupérer la clé privée à partir d'une clé publique et l'utiliser pour falsifier une signature. La clé publique d'un compte devient visible une fois qu'il envoie une transaction.

Aucun ordinateur quantique publiquement démontré ne peut faire cela aux comptes Ethereum aujourd'hui. La Fondation Ethereum s'attend également à ce que l'IA améliore les méthodes utilisées pour attaquer la cryptographie, mais aucune technique d'IA n'est connue pour casser les signatures d'Ethereum aujourd'hui. Le développement et le test de nouvelles méthodes de signature prennent du temps, c'est pourquoi le travail a déjà commencé.

## Le logiciel a-t-il respecté les règles ? {#software}

Supposons qu'une application divise l'addition d'un dîner. Vous approuvez un paiement et un [contrat intelligent](/smart-contracts/) répartit l'argent entre trois amis. Que se passe-t-il si une erreur d'arrondi laisse de l'argent bloqué dans le contrat ?

Les outils d'IA peuvent aider les gens à rechercher des erreurs de ce type dans des milliers de lignes de code. L'équipe d'une application peut tester des cas inhabituels avant de publier le logiciel. Un attaquant pourrait utiliser des outils similaires pour repérer la même erreur dans une application que les gens utilisent déjà.

Une signature valide indique au réseau que vous avez approuvé la transaction. Elle ne peut pas vous dire si le code fait ce que vous attendiez.

## Pourquoi cela nécessite-t-il de la coordination ? {#coordination}

Lorsque votre portefeuille commence à produire un nouveau type de signature, les ordinateurs qui la vérifient doivent également la comprendre. Ajouter une nouvelle signature ne suffit pas non plus en soi : la clé d'origine du compte doit être retirée afin qu'elle ne puisse plus approuver un paiement.

C'est pourquoi une modification d'Ethereum, une mise à jour du portefeuille et une modification de votre propre compte peuvent se produire à des moments différents.

## En savoir plus {#learn-more}

<Grid balanced={2}>

<Card size="lg" title="Informatique quantique" description="Quelqu'un pourrait-il falsifier la preuve que vous avez approuvé un paiement ?" ctaLabel="En savoir plus sur la résistance quantique" href="/roadmap/security/quantum-resistance/" />

<Card size="lg" title="Intelligence artificielle" description="Quelqu'un pourrait-il trouver une erreur dans le logiciel qui traite votre paiement ?" ctaLabel="En savoir plus sur la résilience face à l'IA" href="/roadmap/security/ai-resilience/" />

</Grid>

Les deux font partie de la [feuille de route de sécurité d'Ethereum](/roadmap/security/).

## Où puis-je suivre les travaux ? {#follow}

La plupart des détenteurs n'ont aucune raison de déplacer des ETH à cause de l'informatique quantique aujourd'hui. Ne partagez jamais votre phrase de récupération avec quiconque proposant une mise à niveau, et [apprenez à repérer les arnaques](/security/scams/).

<Card size="lg" title="Suivre les travaux d'Ethereum sur la sécurité post-quantique et l'IA" description="Retrouvez les dernières recommandations pour votre rôle, le plan de mise en œuvre, les recherches et les réponses aux questions fréquentes sur pq.ethereum.org." ctaLabel="Trouver des recommandations pour votre situation" href="https://pq.ethereum.org/for-you/" />

- [Le plan de mise en œuvre](https://pq.ethereum.org/plan/)
- [Dernières mises à jour](https://pq.ethereum.org/updates/)
- [Questions et réponses](https://pq.ethereum.org/faq/)
