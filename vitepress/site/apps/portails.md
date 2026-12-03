---
title: "Comparer les portails d'applications"
description: "Homepage ou Homarr ? Comparatif des portails d'applications libres que je déploie : licences, fonctionnalités, cas d'usage."
---

# 🧭 Portails d'applications

Le portail d'applications est la page d'accueil de l'intranet : il rassemble les liens vers toutes les applications.

### 👍 Avantages

- Une seule adresse pour accéder à toutes vos applications,
- Les liens des applications ne sont plus éparpillés dans des favoris ou des mails.

### 👎 Inconvénients

- **Aucun !**

## La sélection

| | Licence | Version payante | Description |
| --- | --- | --- | --- |
| **[Homarr](https://homarr.dev/)** | Apache-2.0 | Non | Un portail administré intégralement à la souris, avec une grille personnalisable par glisser-déposer et des comptes utilisateurs avec permissions. |
| **[Homepage](https://gethomepage.dev/)** | GPL-3.0 | Non | Un portail configuré en fichiers YAML, qui affiche en direct l'état et les ressources des services grâce à ses intégrations natives. |

::: tip Choix par défaut
**Homepage**, que je maintiens au fil des ajouts d'applications. Si vous souhaitez modifier la page vous-même depuis une interface web, **Homarr** est prévu pour ça.
:::

::: details Détail des fonctionnalités
| Fonctionnalité | Homarr | Homepage |
| --- | --- | --- |
| Configuration par interface graphique | complète | non (fichiers YAML) |
| Intégrations natives (Docker, Proxmox, Pi-hole…) | nombreuses | très nombreuses |
| Comptes utilisateurs et permissions | oui (groupes, permissions) | non |
| Empreinte mémoire | moyenne | légère |
:::