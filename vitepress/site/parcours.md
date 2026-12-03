---
aside: false
---

# Mon parcours

Après un master en ingénierie nucléaire et un diplôme d'ingénieur en data science avec une spécialisation en Machine Learning, j'ai rejoint le CEA, au sein d'une équipe de développement chargée de la modernisation de procédés industriels. J'y ai passé mes trois premières années. La particularité de cet environnement : les machines de développement n'avaient aucun accès à Internet.

## Conception d'un jeu de données

Ma première mission a été de constituer un jeu de données destiné à l'entraînement d'un modèle d'IA de reconnaissance d'actions. Concrètement : définir une méthode de récupération des données à partir de situations réelles, tester et comparer plusieurs méthodes selon la qualité des données produites, puis traiter et standardiser ces données pour qu'elles soient exploitables par le modèle.

Cette mission m'a permis de prendre en main les outils fondamentaux du métier d'ingénieur data : Python, Docker, Git et SQL.

Après cette mission, l'équipe projet s'est agrandie. Mais nos postes, toujours isolés d'Internet, ne permettaient pas de travailler ensemble : ni dépôt de code partagé, ni documents centralisés, ni outil de suivi de projet. Il fallait donc construire notre propre réseau de développement interne.

## Conception et déploiement d'un réseau de développement interne

La gestion des données était au cœur du projet : c'est donc à moi qu'ont été confiées la conception et le déploiement de ce réseau. Pour des raisons de confidentialité, il devait, lui aussi, rester isolé d'Internet. Cette isolation a été exigeante, mais formatrice : elle m'a permis d'acquérir de solides compétences en administration systèmes et réseaux — le socle de toute infrastructure qui porte la donnée :

- Conception d'une architecture réseau complète : espace de stockage partagé (NAS), serveur de calcul dédié à l'entraînement de modèles, switches ;
- Installation et configuration des postes de travail, sous Windows et Linux ;
- Mise en place de dépôts locaux pour les distributions Linux et les paquets Python, pour installer et mettre à jour les logiciels sans Internet ;
- Déploiement et administration au quotidien de services centraux comme GitLab ou Nextcloud ;
- Déploiement d'un modèle de langage (LLM) en local sur le serveur de calcul, via vLLM : un assistant IA accessible à l'équipe, sans qu'aucune donnée ne quitte le réseau interne ;
- Mise en place des outils pour exploiter pleinement le LLM tout en étant hors ligne : documentation embarquée via Kiwix, développement agentique assisté par le modèle, automatisation de la correction de bugs via l'accès à GitLab, …
