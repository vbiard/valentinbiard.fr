import { defineConfig } from 'vitepress'

const sidebarServices = [
  {
    items: [
      { 
        text: 'Prestations',
        link: '/prestations',
        // Each service links to its section, with its demonstration nested below
        items: [
          {
            text: '📊 Données',
            link: '/prestations#📊-donnees',
            items: [{ text: 'Démonstration', link: '/demonstrations/donnees' }]
          },
          {
            text: '🤖 IA locale',
            link: '/prestations#🤖-ia-locale',
            items: [{ text: 'Démonstration', link: '/demonstrations/ia-locale' }]
          },
          {
            text: '🗓️ Déroulement d\'une mission',
            link: '/prestations#🗓️-deroulement-d-une-mission'
          }
        ]
      }
    ],
  },
];

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: 'fr-FR',
  title: "Valentin Biard - Ingénieur data à Dijon",
  description: "Freelance ingénieur data à Dijon : reprise, centralisation, automatisation et sauvegarde de données, IA locale avec des modèles de langage installés sur vos serveurs",
  cleanUrls: true,
  sitemap: {
    hostname: 'https://valentinbiard.fr',
    // Pages kept out of search engines (still reachable from the footer)
    transformItems: (items) => items.filter((item) => !item.url.startsWith('mentions-legales'))
  },
  vite: {
    server: {
      host: '0.0.0.0',
      allowedHosts: [
        '.valentinbiard.fr'
      ]
    }
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }],
    ['meta', { name: 'theme-color', content: '#c2410c' }],
    ['meta', { name: 'robots', content: 'noindex, nofollow' }]                                         // A RETIRER AVANT INDEXATION
  ],
  themeConfig: {
    siteTitle: 'Valentin Biard',
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Accueil', link: '/' },
      { text: 'Prestations', link: '/prestations' },
      { text: 'À propos', link: '/parcours' },
      { text: 'Contact', link: '/contact' }
    ],
    outline: {
      label: 'Sur cette page'
    },
    docFooter: {
      prev: 'Page précédente',
      next: 'Page suivante'
    },
    darkModeSwitchLabel: 'Thème',
    lightModeSwitchTitle: 'Passer en thème clair',
    darkModeSwitchTitle: 'Passer en thème sombre',
    sidebar: {
      '/prestations': sidebarServices,
      '/demonstrations/': sidebarServices,
    },

    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/vbiard'
      },
      {
        icon: 'linkedin',
        link: 'https://fr.linkedin.com/in/valentin-biard'
      },
      {
        icon: {
          svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z"/></svg>'
        },
        link: '/contact',
        ariaLabel: 'Me contacter'
      }
    ],

    footer: {
      message: '<a href="/mentions-legales">Mentions légales</a>',
      copyright: 'Copyright © 2026-present Valentin Biard'
    }
  }
})
