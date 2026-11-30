import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: 'es-ES',
  title: 'Backup & Disaster Recovery',
  description: 'Manual de Estrategias de Backup y Disaster Recovery: política 3-2-1, copias automáticas y almacenamiento en nube.',

  // Debe coincidir con el nombre del repositorio en GitHub
  base: '/manual-backup-dr/',

  lastUpdated: true,
  cleanUrls: true,

  themeConfig: {
    nav: [
      { text: 'Inicio', link: '/' },
      { text: 'Fundamentos', link: '/fundamentos/politica-3-2-1' },
      { text: 'Práctica', link: '/practica/copias-automaticas' },
      { text: 'Disaster Recovery', link: '/practica/disaster-recovery' }
    ],

    sidebar: [
      {
        text: 'Fundamentos',
        collapsed: false,
        items: [
          { text: 'Introducción', link: '/fundamentos/introduccion' },
          { text: 'Política 3-2-1', link: '/fundamentos/politica-3-2-1' },
          { text: 'Tipos de copia', link: '/fundamentos/tipos-de-copia' }
        ]
      },
      {
        text: 'Implementación práctica',
        collapsed: false,
        items: [
          { text: 'Copias automáticas', link: '/practica/copias-automaticas' },
          { text: 'Almacenamiento en nube', link: '/practica/nube' },
          { text: 'Plan de Disaster Recovery', link: '/practica/disaster-recovery' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/OrtiOrti07/manual-backup-dr' }
    ],

    outline: { level: [2, 3], label: 'En esta página' },
    docFooter: { prev: 'Anterior', next: 'Siguiente' },
    lastUpdated: { text: 'Última actualización' },
    returnToTopLabel: 'Volver arriba',
    sidebarMenuLabel: 'Menú',
    darkModeSwitchLabel: 'Tema',

    search: { provider: 'local' },

    footer: {
      message: 'Proyecto de clase · Juan Ortega Requena (nº 15)',
      copyright: 'Manual de Estrategias de Backup y Disaster Recovery'
    }
  }
})
