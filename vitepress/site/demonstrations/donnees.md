---
aside: false
next: false
prev: false
---

# 📊 Reprendre et exploiter vos données

Cette démonstration porte sur un fichier de 10 000 ventes d'un café, issu d'un jeu de données public. Elle se déroule en deux parties : la reprise des données dans une base PostgreSQL, puis leur exploitation dans une application web.

<div class="demo-actions">
  <VPButton theme="brand" text="Accéder à l'application" href="https://appsmith.valentinbiard.fr/app/ventes-du-cafe/tableau-de-bord-6b12f17b309e562a806f58a7" />
  <VPButton theme="alt" text="Voir le code sur GitHub" href="https://github.com/vbiard/demo-reprise-donnees" />
</div>

::: warning Le problème
Le fichier présente les défauts habituels d'un export non contrôlé : valeurs manquantes, erreurs d'export et valeurs inconnues, dans toutes les colonnes (article, quantité, prix, montant, date…). En l'état, il ne peut ni être chargé dans une base, ni servir à calculer des indicateurs fiables.
:::

## 🧹 1. Reprise des données

<ol class="mission-steps">
  <li>
    <p class="mission-steps__title">Audit</p>
    <p>Inventaire des valeurs invalides, colonne par colonne.</p>
  </li>
  <li>
    <p class="mission-steps__title">Nettoyage</p>
    <p>Les valeurs manquantes qui peuvent être déduites d'autres colonnes sont complétées (prix d'après le menu, montant égal à quantité × prix unitaire). Les lignes qui restent incomplètes sont écartées avec le motif du rejet.</p>
  </li>
  <li>
    <p class="mission-steps__title">Import</p>
    <p>Chargement dans PostgreSQL, avec des règles sur les articles, les prix et les montants définies dans la base.</p>
  </li>
  <li>
    <p class="mission-steps__title">Documentation</p>
    <p>Dictionnaire de données et règles qualité.</p>
  </li>
</ol>

### Résultats

<div class="stat-cards">
  <div class="stat-card">
    <p class="stat-card__value">69 %</p>
    <p>des lignes (6 911 sur 10 000) contenaient au moins une valeur invalide</p>
  </div>
  <div class="stat-card">
    <p class="stat-card__value">90,6 %</p>
    <p>des lignes reprises (9 064), contre 3 089 lignes complètes dans la source</p>
  </div>
  <div class="stat-card">
    <p class="stat-card__value">936</p>
    <p>lignes rejetées, chacune avec son motif</p>
  </div>
</div>

::: tip Contrôle du chargement
Le nombre de lignes, le chiffre d'affaires et les quantités sont identiques avant et après le chargement.
:::

## 📈 2. Exploitation des données

Les données reprises sont exploitées dans une application web construite avec Appsmith et connectée directement à la base PostgreSQL. Elle comporte trois écrans :

<div class="service-cards">
  <div class="service-card">
    <p class="service-card__title">📊 Tableau de bord</p>
    <p>Nombre de ventes, chiffre d'affaires, montant moyen d'une vente, articles vendus, et leur répartition par mois, par article, par moyen de paiement et par lieu.</p>
  </div>
  <div class="service-card">
    <p class="service-card__title">📋 Liste des ventes</p>
    <p>Recherche dans les ventes, et formulaire pour modifier une vente.</p>
  </div>
  <div class="service-card">
    <p class="service-card__title">✏️ Saisie d'une vente</p>
    <p>Formulaire de saisie d'une nouvelle vente, qui propose le prix et le montant d'après le menu.</p>
  </div>
</div>

::: info Règles de contrôle
Les règles de contrôle sont appliquées par la base. Une saisie dont le prix ne correspond pas au menu, ou dont le montant n'est pas égal à la quantité multipliée par le prix, est refusée, et l'application en affiche le motif. L'application utilise un compte de base de données qui peut ajouter et modifier des ventes, mais pas en supprimer ni modifier le menu.
:::

::: info Appsmith
Appsmith est open source, sans licence par utilisateur. Les écrans et les requêtes se modifient dans son éditeur visuel, sans développement. L'application est versionnée dans le dépôt et s'installe sur un serveur avec Docker.
:::

<div class="demo-actions">
  <VPButton theme="brand" text="Accéder à l'application de démonstration" href="https://appsmith.valentinbiard.fr/app/ventes-du-cafe/tableau-de-bord-6b12f17b309e562a806f58a7" />
</div>

<p class="demo-note">Les données de l'application sont réinitialisées chaque nuit.</p>
