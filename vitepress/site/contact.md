---
title: Me contacter
description: "Contactez Valentin Biard, freelance ingénieur data : reprise, centralisation et automatisation de données, IA locale avec des modèles de langage installés sur vos serveurs. Réponse sous 48 heures ouvrées."
sidebar: false
aside: false
prev: false
next: false
head:
  - - script
    - {}
    - window.CAP_CUSTOM_WASM_URL = "https://cap.valentinbiard.fr/assets/cap_wasm_bg.wasm"; window.CAP_CUSTOM_HASHWX_URL = "https://cap.valentinbiard.fr/assets/hashwx.wasm";
  - - script
    - src: https://cap.valentinbiard.fr/assets/widget.js
---

<script setup>
import { ref } from 'vue'
import { VPButton } from 'vitepress/theme'

const CAP_ENDPOINT = 'https://cap.valentinbiard.fr/7719901134/'
const SUBJECT = 'Prise de contact via valentinbiard.fr'

const email = ref(null)
const busy = ref(false)
const failed = ref(false)

const mailto = () => `mailto:${email.value}?subject=${encodeURIComponent(SUBJECT)}`

async function reveal() {
  if (email.value) return true
  if (busy.value) return false
  busy.value = true
  failed.value = false
  try {
    const cap = new window.Cap({ apiEndpoint: CAP_ENDPOINT })
    const { token } = await cap.solve()
    const r = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    })
    if (!r.ok) throw new Error(`contact-api ${r.status}`)
    email.value = (await r.json()).email
    return true
  } catch (err) {
    console.error(err.code ?? err)
    failed.value = true
    return false
  } finally {
    busy.value = false
  }
}

async function contact() {
  if (await reveal()) window.location.href = mailto()
}

const copied = ref(false)

async function copy() {
  try {
    await navigator.clipboard.writeText(email.value)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2000)
  } catch (err) {
    console.error(err)
  }
}
</script>

# Me contacter

Des données à reprendre, centraliser, visualiser ou sauvegarder, un projet d'IA locale, une question sur mes services ?

<div class="contact-card">
  <VPButton
    v-if="email"
    theme="brand" size="big" text="Me contacter par mail"
    :href="mailto()"
  />
  <VPButton
    v-else
    theme="brand" size="big"
    :text="busy ? 'Vérification…' : 'Me contacter par mail'"
    @click="contact"
  />
  <p v-if="failed" class="contact-card__error">La vérification a échoué. Réessayez.</p>

  <div class="contact-card__divider">ou</div>

  <p class="contact-card__alt">
    Vous pouvez aussi écrire directement à
    <span v-if="email" style="position: relative; display: inline-block">
      <strong
        role="button"
        tabindex="0"
        title="Cliquer pour copier l'adresse"
        style="cursor: pointer"
        @click="copy"
        @keydown.enter="copy"
      >{{ email }}</strong>
      <span
        v-if="copied"
        role="status"
        style="position: absolute; bottom: 100%; left: 50%; transform: translate(-50%, -6px); white-space: nowrap; padding: 2px 8px; border-radius: 6px; font-size: 12px; line-height: 20px; background: var(--vp-c-bg-soft); border: 1px solid var(--vp-c-divider); color: var(--vp-c-text-1)"
      >Adresse copiée</span>
    </span>
    <strong
      v-else
      data-nosnippet
      role="button"
      tabindex="0"
      title="Cliquer pour afficher l'adresse mail"
      style="filter: blur(5px); cursor: pointer; user-select: none"
      @click="reveal"
      @keydown.enter="reveal"
    >•••••••@•••••••••••••.••</strong>, ou <span style="white-space: nowrap">passer par <a href="https://fr.linkedin.com/in/valentin-biard" target="_blank" rel="noreferrer">LinkedIn</a>.</span>
  </p>
</div>

Afin que la prise de contact soit fluide, précisez dans votre message :

<div class="service-cards">
  <div class="service-card">
    <p class="service-card__title">🏢 Votre contexte</p>
    <p>Secteur, taille d'équipe.</p>
  </div>
  <div class="service-card">
    <p class="service-card__title">🎯 Votre besoin</p>
    <p>Reprise de données, visualisation, sauvegardes, recherche dans des documents, …</p>
  </div>
  <div class="service-card">
    <p class="service-card__title">⏱️ Vos contraintes</p>
    <p>Délais, outils existants, présentiel souhaité.</p>
  </div>
</div>
