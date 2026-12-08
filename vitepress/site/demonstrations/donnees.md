---
outline: [2, 3]
next: false
prev: false
---

# 📊 Reprendre, automatiser et sauvegarder vos données

Cette démonstration porte sur les ventes d'un café : un fichier de 10 000 ventes issu d'un jeu de données public, puis les ventes que sa caisse exporte chaque jour. Elle se déroule en quatre parties : la reprise des données dans une base PostgreSQL, leur exploitation dans une application web, l'automatisation des imports et des rapports, et la sauvegarde de la base.

<div class="demo-actions">
  <VPButton theme="brand" text="Accéder à l'application" href="https://appsmith.valentinbiard.fr/app/ventes-du-cafe/tableau-de-bord-6b12f17b309e562a806f58a7" />
  <VPButton theme="alt" text="Voir le code sur GitHub" href="https://github.com/vbiard/demo-donnees" />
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

Les données reprises sont exploitées dans une application web construite avec Appsmith et connectée directement à la base PostgreSQL. Elle comporte trois écrans pour consulter et saisir les ventes :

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

## ⚙️ 3. Automatisation

Chaque nuit, la caisse du café dépose les ventes de la journée dans un fichier, avec les mêmes défauts que le fichier d'origine. Ce fichier est importé automatiquement, et le rapport des ventes est produit chaque mois, sans intervention.

### Import quotidien

<ol class="mission-steps">
  <li>
    <p class="mission-steps__title">Doublons</p>
    <p>Les ventes répétées dans le fichier, ou déjà présentes dans la base, sont écartées.</p>
  </li>
  <li>
    <p class="mission-steps__title">Nettoyage</p>
    <p>Les règles de la reprise complètent les valeurs manquantes quand c'est possible. Les lignes qui restent incomplètes sont écartées avec leur motif.</p>
  </li>
  <li>
    <p class="mission-steps__title">Chargement</p>
    <p>Les lignes valides sont ajoutées aux ventes en une seule fois : si la base en refuse une, aucune n'est chargée et l'import est signalé en échec.</p>
  </li>
  <li>
    <p class="mission-steps__title">Suivi</p>
    <p>Chaque fichier importé et chaque ligne écartée, avec son motif, sont visibles dans la <a href="https://appsmith.valentinbiard.fr/app/ventes-du-cafe/imports-6b16fa28309e562a806f5981" target="_blank" rel="noreferrer">page Imports</a> de l'application.</p>
  </li>
</ol>

Par exemple, le fichier du 6 décembre :

<div class="stat-cards">
  <div class="stat-card">
    <p class="stat-card__value">36</p>
    <p>lignes dans le fichier</p>
  </div>
  <div class="stat-card">
    <p class="stat-card__value">33</p>
    <p>ventes chargées, dont 6 après correction</p>
  </div>
  <div class="stat-card">
    <p class="stat-card__value">3</p>
    <p>lignes écartées : 2 incomplètes et 1 doublon</p>
  </div>
</div>

### Rapport mensuel

Le 1er de chaque mois, le rapport des ventes du mois écoulé est généré automatiquement, en deux fichiers :

<div class="service-cards">
  <div class="service-card">
    <p class="service-card__title">📄 PDF d'une page</p>
    <p>Indicateurs du mois comparés au mois précédent, points clés rédigés à partir des chiffres, chiffre d'affaires par jour et par article.</p>
  </div>
  <div class="service-card">
    <p class="service-card__title">📗 Classeur Excel</p>
    <p>Les mêmes chiffres en tableaux, et la liste des ventes du mois, prête à être filtrée ou réutilisée.</p>
  </div>
  <div class="service-card">
    <p class="service-card__title">✅ Chiffres vérifiés</p>
    <p>Calculés comme ceux du tableau de bord de l'application : additionnés sur l'année, ils redonnent ses totaux.</p>
  </div>
</div>

<a class="demo-figure" href="/demonstrations/rapport-mensuel-novembre-2023.pdf" target="_blank" rel="noopener">
  <img src="/demonstrations/rapport-mensuel-novembre-2023.png" alt="Rapport mensuel des ventes de novembre 2023 : indicateurs, points clés, chiffre d'affaires par jour et par article" width="1406" height="1988" loading="lazy">
</a>

<div class="demo-actions demo-actions--center">
  <VPButton theme="alt" text="Ouvrir le rapport de novembre 2023 (PDF)" href="/demonstrations/rapport-mensuel-novembre-2023.pdf" target="_blank" rel="noopener" />
</div>

## 🛡️ 4. Sauvegardes

La base est sauvegardée automatiquement chaque nuit, et chaque sauvegarde est vérifiée avant d'être conservée.

<ol class="mission-steps">
  <li>
    <p class="mission-steps__title">Sauvegarde</p>
    <p>Copie de la base, chaque nuit. Les historiques des imports et des sauvegardes sont conservés à part : une restauration ne les efface pas.</p>
  </li>
  <li>
    <p class="mission-steps__title">Vérification</p>
    <p>La sauvegarde est restaurée dans une base temporaire, qui doit contenir les mêmes données : nombre de lignes de chaque table, chiffre d'affaires et quantités vendues.</p>
  </li>
  <li>
    <p class="mission-steps__title">Conservation</p>
    <p>Toutes les sauvegardes des 7 derniers jours, puis une par semaine pendant 4 semaines.</p>
  </li>
  <li>
    <p class="mission-steps__title">Suivi</p>
    <p>Chaque sauvegarde et le résultat de sa vérification sont visibles dans la <a href="https://appsmith.valentinbiard.fr/app/ventes-du-cafe/sauvegardes-6b16ee9c309e562a806f590d" target="_blank" rel="noreferrer">page Sauvegardes</a> de l'application.</p>
  </li>
</ol>

::: tip Restauration
Une seule commande restaure une sauvegarde. Elle sauvegarde d'abord l'état actuel de la base, pour pouvoir revenir en arrière. La [procédure de sauvegarde et de restauration](https://github.com/vbiard/demo-donnees/blob/main/docs/sauvegardes.md) est écrite dans le dépôt.
:::

<div class="demo-actions">
  <VPButton theme="brand" text="Accéder à l'application de démonstration" href="https://appsmith.valentinbiard.fr/app/ventes-du-cafe/tableau-de-bord-6b12f17b309e562a806f58a7" />
</div>

<p class="demo-note">Chaque nuit, les données de l'application sont réinitialisées, puis les ventes du jour de la caisse sont importées.</p>
