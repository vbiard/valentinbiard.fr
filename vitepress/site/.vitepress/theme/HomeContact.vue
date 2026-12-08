<script setup lang="ts">
import { VPButton } from 'vitepress/theme'
</script>

<template>
  <section class="home-contact">
    <div class="home-contact__container">
      <div class="home-contact__card">
        <h2>✉️&nbsp;&nbsp;&nbsp;Un projet en tête&nbsp;?</h2>
        <p>
          Des données à reprendre, à automatiser ou à sauvegarder, un projet d'IA locale :
          décrivez-moi votre contexte, je vous propose une solution adaptée.
        </p>
        <div class="home-contact__actions">
          <VPButton
            theme="brand"
            size="medium"
            text="Me contacter"
            href="/contact"
          />
          <VPButton
            theme="alt"
            size="medium"
            text="Voir les prestations"
            href="/prestations"
          />
        </div>
        <p class="home-contact__area">
          📍 Basé à Dijon : présentiel possible en Côte-d'Or, et partout en France selon la mission.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-contact {
  padding: 0 24px;
  margin-top: 96px;
}
.home-contact__container {
  max-width: 1152px;
  margin: 0 auto;
}
/* Encadré légèrement teinté de la couleur du site */
.home-contact__card {
  padding: 48px 24px;
  border: 1px solid color-mix(in srgb, var(--vp-c-brand-3) 25%, transparent);
  border-radius: 16px;
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--vp-c-brand-3) 14%, var(--vp-c-bg-soft)),
    var(--vp-c-bg-soft)
  );
  text-align: center;
}
.home-contact__card h2 {
  margin: 0 0 12px;
  font-size: 28px;
  line-height: 1.3;
  font-weight: 600;
  letter-spacing: -0.02em;
}
.home-contact__card p {
  margin: 0 auto 24px;
  max-width: 620px;
  color: var(--vp-c-text-2);
  font-size: 16px;
  line-height: 1.7;
}
.home-contact__card p.home-contact__area {
  margin: 24px auto 0;
  font-size: 14px;
  color: var(--vp-c-text-2);
}
.home-contact__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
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
    margin-top: 64px;
    padding-bottom: 48px;
  }
  .home-contact__card {
    padding: 32px 20px;
  }
  .home-contact__card h2 {
    font-size: 24px;
  }
}
</style>
