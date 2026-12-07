<script setup lang="ts">
import { VPButton } from 'vitepress/theme'
</script>

<template>
  <section class="home-contact">
    <div class="home-contact__container">
      <h2>Un projet en tête&nbsp;?</h2>
      <p>
        Données à reprendre ou à centraliser, besoin d'un dashboard automatisé, de sauvegardes ou d'un modèle de langage installé sur vos serveurs : 
        décrivez-moi votre contexte, je vous propose une solution adaptée.
      </p>
      <VPButton
        theme="brand"
        size="medium"
        text="Me contacter"
        href="/contact"
      />
    </div>
  </section>
</template>

<style scoped>
.home-contact {
  padding: 0 24px;
  margin-top: 48px;
}
.home-contact__container {
  max-width: 1152px;
  margin: 0 auto;
  padding-top: 48px;
  border-top: 1px solid var(--vp-c-divider);
  text-align: center;
}
.home-contact__container h2 {
  margin: 0 0 12px;
  font-size: 28px;
  line-height: 1.3;
  font-weight: 600;
  letter-spacing: -0.02em;
}
.home-contact__container p {
  margin: 0 auto 24px;
  max-width: 620px;
  color: var(--vp-c-text-2);
  font-size: 16px;
  line-height: 1.7;
}
@media (min-width: 640px) {
  .home-contact {
    padding-left: 48px;
    padding-right: 48px;
  }
}
@media (min-width: 960px) {
  .home-contact {
    padding-left: 64px;
    padding-right: 64px;
  }
}
@media (max-width: 768px) {
  .home-contact {
    padding-bottom: 48px;
  }
  .home-contact__container h2 {
    font-size: 24px;
  }
}
</style>