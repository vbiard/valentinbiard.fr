---
aside: false
next: false
prev: false
---

# 🧹 Reprendre et centraliser vos données

Cette démonstration porte sur un fichier de 10 000 ventes d'un café, issu
d'un jeu de données public. Elle se déroule en deux parties : la reprise des
données dans une base PostgreSQL, puis leur exploitation dans une
application web.

## Le problème

Le fichier présente les défauts habituels d'un export non contrôlé : valeurs
manquantes, erreurs d'export et valeurs inconnues, dans toutes les colonnes
(article, quantité, prix, montant, date…). En l'état, il ne peut ni être
chargé dans une base, ni servir à calculer des indicateurs fiables.

## La solution

### 1. Reprise des données

1. **Audit** : inventaire des valeurs invalides, colonne par colonne.
2. **Nettoyage** : les valeurs manquantes qui peuvent être déduites d'autres
   colonnes sont complétées (prix d'après le menu, montant égal à
   quantité × prix unitaire). Les lignes qui restent incomplètes sont
   écartées avec le motif du rejet.
3. **Import** : chargement dans PostgreSQL, avec des règles sur les
   articles, les prix et les montants définies dans la base.
4. **Documentation** : dictionnaire de données et règles qualité.

### 2. Exploitation des données

Une application web Appsmith connectée à la base, avec des formulaires de
saisie, des tableaux de bord et un écran de modification des données. Les
règles de la base s'appliquent à chaque saisie. Appsmith est open source,
sans licence par utilisateur, et ses écrans se modifient dans un éditeur
visuel.

## Les résultats

### Reprise des données

- 6 911 lignes sur 10 000 (69 %) contenaient au moins une valeur invalide.
- 9 064 lignes ont été reprises (90,6 %), contre 3 089 lignes complètes
  dans la source.
- 936 lignes ont été rejetées, chacune avec son motif.
- Le nombre de lignes, le chiffre d'affaires et les quantités sont
  identiques avant et après le chargement.

[Voir la démonstration sur GitHub](https://github.com/vbiard/demo-reprise-donnees)

## Exploitation des données

Les données reprises sont exploitées dans une application web construite avec Appsmith et connectée directement à la base PostgreSQL. Elle comporte trois écrans :

- un tableau de bord : nombre de ventes, chiffre d'affaires, montant moyen d'une vente, articles vendus, et leur répartition par mois, par article, par moyen de paiement et par lieu ;
- la liste des ventes, avec recherche, et un formulaire pour modifier une vente ;
- un formulaire de saisie d'une nouvelle vente, qui propose le prix et le montant d'après le menu.

Les règles de contrôle sont appliquées par la base. Une saisie dont le prix ne correspond pas au menu, ou dont le montant n'est pas égal à la quantité multipliée par le prix, est refusée, et l'application en affiche le motif. L'application utilise un compte de base de données qui peut ajouter et modifier des ventes, mais pas en supprimer ni modifier le menu.

Appsmith est open source, sans licence par utilisateur. Les écrans et les requêtes se modifient dans son éditeur visuel, sans développement. L'application est versionnée dans le dépôt et s'installe sur un serveur avec Docker.

[Accéder à l'application de démonstration](https://appsmith.valentinbiard.fr/app/ventes-du-cafe/tableau-de-bord-6b12f17b309e562a806f58a7) - les données sont réinitialisées chaque nuit.
