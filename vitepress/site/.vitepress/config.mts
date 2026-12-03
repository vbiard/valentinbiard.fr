import { defineConfig } from 'vitepress'

const sidebarServices = [
  {
    items: [
      { 
        text: 'Prestations',
        link: '/prestations',
        items: [
          { text: '🧹 Reprendre et centraliser vos données', link: '/prestations#🧹-reprendre-et-centraliser-vos-donnees' },
          { text: '⚙️ Automatiser vos données et vos rapports', link: '/prestations#⚙️-automatiser-vos-donnees-et-vos-rapports' },
          { text: '🛡️ Sécuriser vos données', link: '/prestations#🛡️-securiser-vos-donnees' }
        ]
      },
      {
        text: 'Démonstrations',
        collapsed: true,
        items: [
          { text: '🧹 Reprise et centralisation de données', link: '/demonstrations/reprise-de-donnees' },
          { text: '⚙️ Automatisation des données et génération de rapports / dashboards', link: '/demonstrations/automatisation-de-donnees' },
          { text: '🛡️ Sécurisation des données', link: '/demonstrations/securisation-de-donnees' }
        ]
      }
    ],
  },
];

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: 'fr-FR',
  title: "Valentin Biard - Ingénieur data",
  description: "Freelance ingénieur data : reprise, centralisation, automatisation et sécurisation de données",
  cleanUrls: true,
  sitemap: {
    hostname: 'https://valentinbiard.fr'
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
      '/apps/':
      {
        text: 'Applications',
        items: [
          { text: "Vue d'ensemble", link: '/apps/' },
          { text: '🔐 Authentification et SSO', link: '/apps/sso' },
          { text: "🧭 Portails d'applications", link: '/apps/portails' },
          { text: '📁 Documents et fichiers', link: '/apps/documents' },
          { text: '🗂️ Gestion de projets', link: '/apps/gestion-de-projets' },
          { text: '🗄️ Bases de données', link: '/apps/bases-de-donnees' },
          { text: '💾 Sauvegarde et restauration', link: '/apps/sauvegarde' },
          { text: '📈 Supervision et alerting', link: '/apps/supervision' },
          { text: '🌐 Réseau et accès distant', link: '/apps/reseau' },
        ],
      },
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
