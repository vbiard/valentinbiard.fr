<template>
  <section class="home-services-title">
    <div class="home-services-title__container">
      <h2>🤝&nbsp&nbsp&nbspUn accompagnement adapté à vos besoins</h2>
      <p>Découvrez les <a href="/prestations">prestations proposées</a>.</p>
    </div>
  </section>
</template>

<style scoped>
.home-services-title {
  padding: 0 24px 24px;
}

.home-services-title__container {
  max-width: 1152px;
  margin: 0 auto;
  padding-top: 48px;
  border-top: 1px solid var(--vp-c-divider);
}

.home-services-title h2 {
  margin: 0 0 12px;
  font-size: 28px;
  line-height: 1.3;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.home-services-title p {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 16px;
  line-height: 1.7;
}

.home-services-title a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.home-services-title a:hover {
  color: var(--vp-c-brand-2);
  text-decoration: underline;
  text-underline-offset: 4px;
}

@media (min-width: 640px) {
  .home-services-title {
    padding-left: 48px;
    padding-right: 48px;
  }
}

@media (min-width: 960px) {
  .home-services-title {
    padding-left: 64px;
    padding-right: 64px;
  }
}

@media (max-width: 768px) {
  .home-services-title h2 {
    font-size: 24px;
  }
}
</style>