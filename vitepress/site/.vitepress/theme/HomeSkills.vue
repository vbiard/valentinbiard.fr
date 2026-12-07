<script setup lang="ts">
const skills = [
  {
    title: 'Data',
    rows: [
      ['Reprise de données', 'Nettoyage', 'Centralisation'],
      ['Automatisation', 'Rapports/Dashboards', 'Sauvegardes de bases de données'],
    ],
  },
  {
    title: 'IA locale',
    rows: [
      ['RAG', 'Agents', 'Extraction de données'],
      ['LLM open source', 'vLLM', 'Machine Learning'],
    ],
  },
  {
    title: 'Stack technique',
    rows: [
      ['Python', 'Linux', 'Docker', 'Git'],
      ['SQL', 'PostgreSQL', 'MySQL', 'MariaDB'],
      ['NoSQL', 'MongoDB', 'Elasticsearch', 'Redis'],
    ],
  },
]
</script>

<template>
  <section class="home-skills">
    <div class="home-skills__container">
      <h2>🛠️&nbsp;&nbsp;&nbsp;Compétences</h2>

      <div class="home-skills__groups">
        <div
          v-for="group in skills"
          :key="group.title"
          class="home-skills__group"
        >
          <h3>{{ group.title }}</h3>

          <div
            v-for="(row, index) in group.rows"
            :key="index"
            class="home-skills__row"
          >
            <Badge
              v-for="skill in row"
              :key="skill"
              type="info"
              :text="skill"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-skills {
  padding: 0 24px;
  margin-top: 48px;
}

.home-skills__container {
  max-width: 1152px;
  margin: 0 auto;
  padding-top: 48px;
  border-top: 0px solid var(--vp-c-divider);
}

.home-skills__container h2 {
  margin: 0 0 12px;
  font-size: 28px;
  line-height: 1.3;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.home-skills__groups {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;
  margin-top: 24px;
}

.home-skills__group {
  position: relative;
  min-width: 0;
  text-align: center;
}

/* Séparateur vertical entre les groupes (desktop) */
.home-skills__group + .home-skills__group::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: -16px; /* moitié du gap de 32px */
  width: 1px;
  background: var(--vp-c-divider);
}

.home-skills__group h3 {
  font-size: 18px;
  line-height: 1.3;
  font-weight: 500;
  letter-spacing: -0.02em;
}

.home-skills__row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 15px;
}

.home-skills__row + .home-skills__row {
  margin-top: 8px;
}

@media (min-width: 640px) {
  .home-skills {
    padding-left: 48px;
    padding-right: 48px;
  }
}

@media (min-width: 960px) {
  .home-skills {
    padding-left: 64px;
    padding-right: 64px;
  }
}

@media (max-width: 768px) {
  .home-skills {
    padding-bottom: 48px;
  }

  .home-skills__container h2 {
    font-size: 24px;
  }

  .home-skills__groups {
    grid-template-columns: 1fr;
  }

  /* En colonne unique, le séparateur devient horizontal */
  .home-skills__group + .home-skills__group::before {
    top: -16px;
    bottom: auto;
    left: 0;
    right: 0;
    width: auto;
    height: 1px;
  }
}
</style>