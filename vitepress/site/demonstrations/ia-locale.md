---
outline: [2, 3]
next: false
prev: false
---

# 🤖 Un assistant IA installé sur vos serveurs

Cette démonstration s'appuie sur la [démonstration Données](/demonstrations/donnees). Elle présente un assistant IA installé en local : un modèle de langage open source, que l'on interroge en français depuis un navigateur. Elle se déroule en quatre parties : le modèle de langage, l'assistant, les questions sur les ventes et la recherche dans des documents. La dernière est en préparation.

<div class="demo-actions">
  <VPButton theme="alt" text="Voir le code sur GitHub" href="https://github.com/vbiard/demo-ia-locale" />
</div>

::: tip L'objectif
Profiter d'un assistant IA au quotidien, avec des questions, des réponses et des documents qui restent en local.
:::

## 🧠 1. Modèle de langage

Une fois téléchargé, le modèle de langage fonctionne en local, sans connexion à un service extérieur.

<div class="service-cards">
  <div class="service-card">
    <p class="service-card__title">🔓 Modèle open source</p>
    <p>Qwen3.5, un modèle open source qui comprend et rédige le français. Il peut être remplacé par un modèle plus récent ou plus grand.</p>
  </div>
  <div class="service-card">
    <p class="service-card__title">⚡ Serveur vLLM</p>
    <p>Le modèle est servi par vLLM, un moteur open source conçu pour répondre rapidement à plusieurs utilisateurs à la fois.</p>
  </div>
  <div class="service-card">
    <p class="service-card__title">🖥️ Matériel adapté</p>
    <p>Un processeur suffit pour vérifier l'installation avec un petit modèle. Un GPU NVIDIA permet d'utiliser un modèle plus grand.</p>
  </div>
</div>

## 💬 2. Assistant

L'assistant s'utilise depuis un navigateur, comme les assistants en ligne les plus courants : on pose une question en français et la réponse s'affiche au fur et à mesure. Chaque utilisateur a son compte et retrouve ses conversations.

::: info Open WebUI
L'assistant est construit avec Open WebUI, une interface open source largement utilisée. Il est configuré pour fonctionner sans aucun service extérieur : ni vérification des mises à jour, ni statistiques d'utilisation.
:::

## 📊 3. Questions sur les ventes

L'assistant répond en français aux questions sur les ventes de la démonstration Données, par exemple « Quel article rapporte le plus ? » ou « Combien de cafés ont été vendus à emporter ? ».

<ol class="mission-steps">
  <li>
    <p class="mission-steps__title">Requête</p>
    <p>À partir de la question, le modèle écrit une requête SQL.</p>
  </li>
  <li>
    <p class="mission-steps__title">Exécution</p>
    <p>La requête est exécutée sur la base de données. Si la base la refuse, le modèle lit le message d'erreur, corrige sa requête et réessaie.</p>
  </li>
  <li>
    <p class="mission-steps__title">Réponse</p>
    <p>Le modèle rédige sa réponse à partir du résultat renvoyé par la base.</p>
  </li>
  <li>
    <p class="mission-steps__title">Vérification</p>
    <p>Sous chaque réponse, la requête et le résultat de la base sont affichés : chaque chiffre peut être vérifié.</p>
  </li>
</ol>

<a class="demo-figure" href="/demonstrations/ia-locale-questions-ventes.png" target="_blank" rel="noopener">
  <img src="/demonstrations/ia-locale-questions-ventes.png" alt="Question sur les ventes posée à l'assistant, avec la requête SQL, le résultat renvoyé par la base et la réponse" width="940" height="570" loading="lazy">
</a>

::: info Accès en lecture seule
Le modèle peut seulement lire les ventes : il ne peut ni modifier ni supprimer de données. Cette limite est appliquée par la base de données elle-même.
:::

## 📄 4. Recherche dans des documents <Badge type="info" text="En préparation" />

L'assistant répondra aussi à des questions sur des documents de l'entreprise, rédigés pour la démonstration, en citant les passages utilisés dans chaque réponse.
