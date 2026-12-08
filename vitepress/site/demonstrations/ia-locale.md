---
outline: [2, 3]
next: false
prev: false
---

# 🤖 Un assistant IA installé sur vos serveurs

Cette démonstration s'appuie sur la [démonstration Données](/demonstrations/donnees). Elle présente un assistant IA installé en local : un modèle de langage open source, que l'on interroge en français depuis un navigateur. Elle se déroule en quatre parties : le modèle de langage, l'assistant, les questions sur les ventes du café et la recherche dans ses documents. Les deux dernières sont en préparation.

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

## 📊 3. Questions sur les ventes <Badge type="info" text="En préparation" />

L'assistant répondra en français à des questions sur les ventes du café, par exemple « Quel article s'est le mieux vendu en novembre ? ». Pour cela, le modèle interrogera la base de données de la démonstration Données, avec un accès en lecture seule, et la requête SQL utilisée sera affichée avec chaque réponse.

## 📄 4. Recherche dans les documents <Badge type="info" text="En préparation" />

L'assistant répondra à partir des documents du café, en indiquant les passages utilisés avec chaque réponse.
